#!/usr/bin/env bash

set -euo pipefail

version="v1.20.0"
architecture="${1:-}"
output_dir="${2:-}"

case "${architecture}" in
  amd64)
    binary_sha256="25947caac403f37ec881c9be213af2cad67e344a6c7098905b0d31c17f40e336"
    checksum="952d5f7d31d1b448ab4da4509550594c511d42636db9d7bb175d377f4ede81df"
    ;;
  arm64)
    binary_sha256="2da379972ba86627632aa7e3f779c680ba04a5ee26ef2a20dc61cefcc24f73b8"
    checksum="6aa3c03da7b6477f1e110c8e18e819cf9ef121e8981b52b8f8219982dae35f2f"
    ;;
  *)
    echo "usage: $0 {amd64|arm64} OUTPUT_DIR" >&2
    exit 1
    ;;
esac
if [[ -z "${output_dir}" || "${output_dir}" != /* ]]; then
  echo "MediaMTX output directory must be absolute" >&2
  exit 1
fi

work_dir="$(mktemp -d)"
trap 'rm -rf -- "${work_dir}"' EXIT
archive="${work_dir}/mediamtx.tar.gz"
source_archive="${XGC2_MEDIAMTX_ARCHIVE:-}"
# An offline SDK may carry the exact two files installed by this package.
# The archive path still verifies the full original download before extraction.
payload="${XGC2_MEDIAMTX_PAYLOAD_DIR:-}"
license_sha256="ecae73b0a23185a35a1222edc0aae5245bb9739420bad0125b0c42e935301a80"
if [[ -n "${payload}" ]]; then
  if [[ -n "${source_archive}" || "${payload}" != /* || ! -d "${payload}" || -L "${payload}" ]]; then
    echo "Select one MediaMTX input: archive or absolute payload directory." >&2
    exit 1
  fi
  for name in mediamtx LICENSE.mediamtx; do
    if [[ ! -f "${payload}/${name}" || -L "${payload}/${name}" ]]; then
      echo "Missing or unsafe MediaMTX input: ${name}" >&2
      exit 1
    fi
  done
  install -m 0755 "${payload}/mediamtx" "${work_dir}/mediamtx"
  install -m 0644 "${payload}/LICENSE.mediamtx" "${work_dir}/LICENSE"
else
  if [[ -n "${source_archive}" ]]; then
    if [[ ! -f "${source_archive}" ]]; then
      echo "XGC2_MEDIAMTX_ARCHIVE does not exist: ${source_archive}" >&2
      exit 1
    fi
    cp -- "${source_archive}" "${archive}"
  else
    curl \
      --fail \
      --location \
      --retry 4 \
      --retry-connrefused \
      --silent \
      --show-error \
      --output "${archive}" \
      "https://github.com/bluenviron/mediamtx/releases/download/${version}/mediamtx_${version}_linux_${architecture}.tar.gz"
  fi
  printf '%s  %s\n' "${checksum}" "${archive}" | sha256sum --check --status

  tar \
    --extract \
    --gzip \
    --file "${archive}" \
    --directory "${work_dir}" \
    --no-same-owner \
    --no-same-permissions \
    mediamtx LICENSE
fi
(
  cd "${work_dir}"
  printf '%s  %s\n' "${binary_sha256}" mediamtx "${license_sha256}" LICENSE | sha256sum --check --strict
)
test -x "${work_dir}/mediamtx"
test -f "${work_dir}/LICENSE"

install -d -m 0755 "${output_dir}"
install -m 0755 "${work_dir}/mediamtx" "${output_dir}/mediamtx"
install -m 0644 "${work_dir}/LICENSE" "${output_dir}/LICENSE.mediamtx"
echo "Fetched MediaMTX ${version} (${architecture}) with verified SHA-256."
