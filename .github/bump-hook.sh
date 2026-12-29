#!/usr/bin/env bash
set -euo pipefail

PLATFORM_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SPEC="$PLATFORM_DIR/package/cirrus-browser.spec"
METAINFO="$PLATFORM_DIR/package/io.github.warnasooriyapasan-ai.cirrus.metainfo.xml"
VERSION="${1:?usage: bump-hook.sh <version>}"
TODAY="$(date -u +%Y-%m-%d)"

sed -i "s/^%define version .*/%define version ${VERSION}/" "$SPEC"
sed -i "s|<release version=\"[^\"]*\" date=\"[^\"]*\" />|<release version=\"${VERSION}\" date=\"${TODAY}\" />|" "$METAINFO"
