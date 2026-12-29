#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-XGC-NonCommercial-1.0
// Deterministic zero-dependency packer from a pure-text vendored UI directory to an npm-compatible .tgz.
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

function parseArgs(argv) {
  let src = null;
  let out = null;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--src' && argv[i + 1]) {
      src = resolve(argv[++i]);
    } else if (argv[i] === '--out' && argv[i + 1]) {
      out = resolve(argv[++i]);
    } else if (argv[i] === '--help' || argv[i] === '-h') {
      process.stdout.write('Usage: node pack_vendored_ui.mjs --src <vendor-dir> --out <target.tgz>\n');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${argv[i]}`);
    }
  }
  if (!src || !out) {
    throw new Error('Both --src and --out are required');
  }
  return { src, out };
}

async function collectFiles(root, prefix = '') {
  const entries = await readdir(join(root, prefix), { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const files = [];
  for (const entry of entries) {
    if (entry.isSymbolicLink()) {
      throw new Error(`Symlink forbidden in vendored UI tree: ${prefix}${entry.name}`);
    }
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(root, rel)));
    } else if (entry.isFile()) {
      files.push(rel);
    } else {
      throw new Error(`Unsupported file type in vendored UI tree: ${rel}`);
    }
  }
  return files;
}

function writeOctal(buf, offset, length, value) {
  const oct = value.toString(8).padStart(length - 1, '0');
  if (oct.length >= length) {
    throw new Error(`Tar header field overflow: ${value}`);
  }
  buf.write(oct, offset, length - 1, 'ascii');
  buf[offset + length - 1] = 0;
}

function tarHeader(tarPath, size, mode) {
  const header = Buffer.alloc(512, 0);
  const nameBytes = Buffer.from(tarPath, 'utf8');
  if (nameBytes.length <= 100) {
    nameBytes.copy(header, 0);
  } else {
    const slash = tarPath.lastIndexOf('/');
    const prefix = slash > 0 ? tarPath.slice(0, slash) : '';
    const base = slash > 0 ? tarPath.slice(slash + 1) : tarPath;
    if (Buffer.byteLength(base) > 100 || Buffer.byteLength(prefix) > 155) {
      throw new Error(`Tar path too long for USTAR: ${tarPath}`);
    }
    header.write(base, 0, 'utf8');
    header.write(prefix, 345, 'utf8');
  }
  writeOctal(header, 100, 8, mode);
  writeOctal(header, 108, 8, 0); // uid
  writeOctal(header, 116, 8, 0); // gid
  writeOctal(header, 124, 12, size);
  writeOctal(header, 136, 12, 0); // mtime
  header.fill(0x20, 148, 156); // chksum placeholder
  header[156] = 0x30; // regular file '0'
  header.write('ustar\0', 257, 6, 'ascii');
  header.write('00', 263, 2, 'ascii');
  let sum = 0;
  for (let i = 0; i < 512; i += 1) {
    sum += header[i];
  }
  const chk = sum.toString(8).padStart(6, '0');
  header.write(chk, 148, 6, 'ascii');
  header[154] = 0;
  header[155] = 0x20;
  return header;
}

function sha256Hex(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function sriSha512(buf) {
  return `sha512-${createHash('sha512').update(buf).digest('base64')}`;
}

async function main() {
  const { src, out } = parseArgs(process.argv.slice(2));
  const st = await stat(src);
  if (!st.isDirectory()) {
    throw new Error(`--src is not a directory: ${src}`);
  }
  const relFiles = (await collectFiles(src)).sort();
  if (!relFiles.includes('package.json') || !relFiles.includes('LICENSE')) {
    throw new Error('Vendored UI directory must contain package.json and LICENSE');
  }
  const pkg = JSON.parse(await readFile(join(src, 'package.json'), 'utf8'));
  const binPaths = new Set();
  if (typeof pkg.bin === 'string') {
    binPaths.add(pkg.bin.replace(/^\.\//, ''));
  } else if (pkg.bin && typeof pkg.bin === 'object') {
    for (const target of Object.values(pkg.bin)) {
      if (typeof target === 'string') binPaths.add(target.replace(/^\.\//, ''));
    }
  }

  const chunks = [];
  const fileRecords = [];
  for (const rel of relFiles) {
    const data = await readFile(join(src, rel));
    if (data.includes(0)) {
      throw new Error(`NUL byte forbidden in pure-text vendored UI file: ${rel}`);
    }
    const mode = binPaths.has(rel) ? 0o755 : 0o644;
    chunks.push(tarHeader(`package/${rel}`, data.length, mode));
    chunks.push(data);
    const pad = (512 - (data.length % 512)) % 512;
    if (pad > 0) chunks.push(Buffer.alloc(pad, 0));
    fileRecords.push({ path: rel, sha256: sha256Hex(data) });
  }
  chunks.push(Buffer.alloc(1024, 0)); // EOF blocks
  const tarBuf = Buffer.concat(chunks);
  const gzBuf = Buffer.from(gzipSync(tarBuf, { level: 9 }));
  // Normalize gzip header mtime (bytes 4..7) and OS byte (byte 9 = Unix 3) for cross-platform determinism.
  gzBuf[4] = 0;
  gzBuf[5] = 0;
  gzBuf[6] = 0;
  gzBuf[7] = 0;
  gzBuf[9] = 3;

  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, gzBuf);

  const installedFilesSha256 = sha256Hex(Buffer.from(JSON.stringify(fileRecords), 'utf8'));
  process.stdout.write(JSON.stringify({
    name: pkg.name,
    version: pkg.version,
    license: pkg.license ?? null,
    out,
    bytes: gzBuf.length,
    sha256: sha256Hex(gzBuf),
    integrity: sriSha512(gzBuf),
    installedFilesSha256,
    fileCount: fileRecords.length,
  }, null, 2) + '\n');
}

main().catch((err) => {
  process.stderr.write(`pack_vendored_ui failed: ${err.message}\n`);
  process.exit(1);
});
