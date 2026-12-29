# Media Edge

Media Edge accepts local H.264/RTP streams and uses MediaMTX to serve
WebRTC viewers. Each source can share its encoder across viewers, snapshots
and recordings.

## Install and run

With the XGroundControl APT repository configured, run

~~~sh
sudo apt update
sudo apt install xgc-media-edge
xgc-media-edge --version
~~~

Configure the local capture sources before starting the gateway. See the
[example roster](examples/two-sources.json), [source protocol](contracts/source-control-v1.md)
and [operating guide](docs/operation.md). The HTTP listener defaults to
127.0.0.1 on port 18090. Restrict access to trusted clients.

## Build

Use Go 1.26.2 or later and Node 22.12 or later. The UI inputs are included.
The build checks both local npm archives against the lock file.

~~~sh
npm --prefix web run prepare:ui
npm --prefix web ci --ignore-scripts
npm --prefix web run check:ui-policy
npm --prefix web run build
npm --prefix web run verify:build
go test ./...
./.xgc2/scripts/build.sh
~~~

For Debian packaging, select bionic, focal, jammy or noble.

~~~sh
PACKAGE_DISTRIBUTION=noble ./.xgc2/scripts/build_deb.sh
~~~

The Debian build verifies the committed player and fetches a checksum-pinned
MediaMTX archive. It can also use a verified local archive supplied through
XGC2_MEDIAMTX_ARCHIVE.

## Licensing

The gateway retains its [BSD 3-Clause license](LICENSE). The included UI
components have separate noncommercial terms. See the
[component notices](THIRD_PARTY_NOTICES.md) before redistributing the player.
