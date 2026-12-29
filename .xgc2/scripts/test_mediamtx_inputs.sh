#!/usr/bin/env bash
set -euo pipefail

fetch="$(dirname "$0")/fetch_mediamtx.sh"
work="$(mktemp -d)"
trap 'rm -rf -- "$work"' EXIT
export XGC2_MEDIAMTX_PAYLOAD_DIR="$work/payload"
unset XGC2_MEDIAMTX_ARCHIVE
mkdir "$work/payload"
reject() {
  if bash "$fetch" "$1" "$work/out" >"$work/log" 2>&1 || [[ -e "$work/out" ]]; then
    echo "Unexpected acceptance of unverified MediaMTX inputs" >&2
    exit 1
  fi
}
reject amd64
printf 'fixture' >"$work/payload/mediamtx"
printf 'fixture' >"$work/payload/LICENSE.mediamtx"
reject amd64
grep -q 'mediamtx: FAILED' "$work/log"
grep -q 'LICENSE: FAILED' "$work/log"
reject arm64
ln -sf -- mediamtx "$work/payload/LICENSE.mediamtx"
reject amd64
grep -q 'unsafe' "$work/log"
export XGC2_MEDIAMTX_ARCHIVE="$work/payload/mediamtx"
reject amd64
grep -q 'Select one' "$work/log"
unset XGC2_MEDIAMTX_PAYLOAD_DIR
reject amd64
