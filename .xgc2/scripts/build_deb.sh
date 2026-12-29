#!/usr/bin/env bash

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "${script_dir}/../.." && pwd)"
package_name="xgc-media-edge"
package_distribution="${PACKAGE_DISTRIBUTION:-}"
output_dir="${XGC2_MEDIA_EDGE_DEB_OUTPUT_DIR:-${repo_root}/debs}"

if [[ -z "${package_distribution}" && -r /etc/os-release ]]; then
  # shellcheck disable=SC1091
  . /etc/os-release
  package_distribution="${VERSION_CODENAME:-${UBUNTU_CODENAME:-}}"
fi
case "${package_distribution}" in
  bionic|focal|jammy|noble) ;;
  *)
    echo "PACKAGE_DISTRIBUTION must be bionic, focal, jammy, or noble" >&2
    exit 1
    ;;
esac

package_base_version="$(
  awk -F': *' '/^version:/ {print $2; exit}' \
    "${repo_root}/.xgc2/product.yml"
)"
if [[ -z "${package_base_version}" ]]; then
  echo "package version is missing" >&2
  exit 1
fi
version="${PACKAGE_VERSION:-${package_base_version}~${package_distribution}}"
if [[ "$version" != "$package_base_version~$package_distribution" ]]; then
  echo "PACKAGE_VERSION differs from the selected release." >&2
  exit 1
fi

host_arch="$(dpkg --print-architecture)"
arch="${XGC_MEDIA_TARGET_ARCH:-$host_arch}"
executor=()
if [[ "$host_arch" != "$arch" ]]; then
  [[ "$host_arch" = amd64 && "$arch" = arm64 ]] || exit 2
  executor=(qemu-aarch64-static)
fi
case "${arch}" in
  amd64|arm64) ;;
  *)
    echo "unsupported Debian architecture ${arch}" >&2
    exit 1
    ;;
esac

mkdir -p "${repo_root}/.ci" "${output_dir}"
work_dir="$(mktemp -d "${repo_root}/.ci/package.XXXXXX")"
trap 'rm -rf -- "${work_dir}"' EXIT
pkg_root="${work_dir}/pkg/${package_name}"
binary="${work_dir}/xgc-media-edge"
mediamtx_root="${work_dir}/mediamtx"

# The player is architecture-independent and was produced by the maintained
# Noble Web builder with its receipt committed. A target builder only verifies
# those exact bytes and compiles the Go binary for its own libc/arch; the
# legacy target image's Node version never compiles the frontend.
GOOS=linux GOARCH="${arch}" XGC2_MEDIA_EDGE_WEB=verify XGC2_MEDIA_EDGE_OUTPUT="${binary}" \
  "${repo_root}/.xgc2/scripts/build.sh"
"${repo_root}/.xgc2/scripts/fetch_mediamtx.sh" "${arch}" "${mediamtx_root}"

install -d \
  "${pkg_root}/DEBIAN" \
  "${pkg_root}/usr/bin" \
  "${pkg_root}/usr/lib/xgc-media-edge" \
  "${pkg_root}/usr/share/xgc-media-edge/pipelines" \
  "${pkg_root}/usr/share/doc/${package_name}"
install -m 0755 "${binary}" "${pkg_root}/usr/bin/xgc-media-edge"
install -D -m 0644 "${repo_root}/process-definitions/xgc-media-edge.json" \
  "${pkg_root}/usr/share/xgc2/process-definitions/xgc-media-edge.json"
install -m 0755 "${repo_root}/scripts/prepare_runtime.py" "${pkg_root}/usr/lib/xgc-media-edge/prepare-runtime"
install -m 0755 "${mediamtx_root}/mediamtx" \
  "${pkg_root}/usr/lib/xgc-media-edge/mediamtx"
install -m 0644 "${repo_root}"/pipelines/*.json \
  "${pkg_root}/usr/share/xgc-media-edge/pipelines/"
# Minimal Debian images may retain only this canonical documentation path.
copyright="${pkg_root}/usr/share/doc/${package_name}/copyright"
{
  cat "$repo_root/LICENSE"
  printf '\n'
  cat "$repo_root/THIRD_PARTY_NOTICES.md"
  printf '\n## MediaMTX v1.20.0\n\n'
  cat "$mediamtx_root/LICENSE.mediamtx"
} > "$copyright"
chmod 0644 "$copyright"
install -m 0644 "${mediamtx_root}/LICENSE.mediamtx" \
  "${pkg_root}/usr/share/doc/${package_name}/copyright.mediamtx"

cat >"${pkg_root}/DEBIAN/control" <<EOF
Package: ${package_name}
Version: ${version}
Section: net
Priority: optional
Architecture: ${arch}
Maintainer: XGroundControl Maintainers <apt@xgroundcontrol.com>
Depends: ca-certificates, python3
Recommends: gstreamer1.0-tools, gstreamer1.0-plugins-good, gstreamer1.0-plugins-ugly
Description: Target-resident XGC2 media lifecycle and MediaMTX gateway
 Controls co-located ROS, camera, and simulator adapters while pinned MediaMTX
 handles H264/RTP ingest, WHEP/WebRTC fanout, and stream-copy fMP4 recording.
 The wrapper also serves immutable camera calibration snapshots and manifests.
 Pipeline sources run a packaged GStreamer encoder template on demand; the
 recommended packages provide the software x264 encoder they use.
EOF

test -x "${pkg_root}/usr/bin/xgc-media-edge"
test -f "${pkg_root}/usr/share/xgc2/process-definitions/xgc-media-edge.json"
test -x "${pkg_root}/usr/lib/xgc-media-edge/mediamtx"
test -f "${pkg_root}/usr/share/xgc-media-edge/pipelines/x264-ros-image.json"
if [[ "$arch" != "$host_arch" ]]; then
  for f in "${pkg_root}/usr/bin/xgc-media-edge" "${pkg_root}/usr/lib/xgc-media-edge/mediamtx"; do
    readelf -h "$f" | grep -q 'Machine:.*AArch64'
  done
  "${executor[@]}" "${pkg_root}/usr/lib/xgc-media-edge/mediamtx" --version | grep -F '1.20.0'
fi
test "$("${executor[@]}" "${pkg_root}/usr/bin/xgc-media-edge" --version)" = "${package_base_version}"

artifact="${output_dir}/${package_name}_${version}_${arch}.deb"
rm -f -- "${artifact}"
export SOURCE_DATE_EPOCH="${SOURCE_DATE_EPOCH:-$(git -C "$repo_root" log -1 --format=%ct)}"
[[ "$SOURCE_DATE_EPOCH" =~ ^[0-9]+$ ]] || exit 2
find "$pkg_root" -exec touch --no-dereference --date="@$SOURCE_DATE_EPOCH" {} +
fakeroot dpkg-deb --build "${pkg_root}" "${artifact}" >/dev/null
dpkg-deb -I "${artifact}"
echo "Debian artifact written to ${artifact}"
