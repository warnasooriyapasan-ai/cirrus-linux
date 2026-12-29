#!/bin/sh
# Copyright 2025 The Helium Authors
# Copyright 2026 The Cirrus Authors
# You can use, redistribute, and/or modify this source code under
# the terms of the GPL-3.0 license that can be found in the LICENSE file.

# Replace when packaging, so that we can easily determine which
# distro the user is using if they open a bug report.
export CHROME_VERSION_EXTRA="custom"

# Let the wrapped binary know that it has been run through the wrapper.
CHROME_WRAPPER="$(readlink -f "$0")"
HERE="$(dirname "$CHROME_WRAPPER")"

export CHROME_WRAPPER
export LD_LIBRARY_PATH="$HERE:$HERE/lib:$HERE/lib.target${LD_LIBRARY_PATH:+:${LD_LIBRARY_PATH}}"

# Load bundled Cirrus Start Page unless user opted out or passed --load-extension
START_PAGE_DIR="$HERE/safari-start-page"
HAS_LOAD_EXT=0
for arg in "$@"; do
    case "$arg" in
        --load-extension|--load-extension=*) HAS_LOAD_EXT=1 ;;
    esac
done

if [ "${CIRRUS_NO_START_PAGE:-0}" != "1" ] \
    && [ "$HAS_LOAD_EXT" = "0" ] \
    && [ ! -f "${XDG_CONFIG_HOME:-$HOME/.config}/cirrus/.no-start-page" ] \
    && [ -d "$START_PAGE_DIR" ]; then
    exec "$HERE/cirrus" "--load-extension=$START_PAGE_DIR" "$@"
fi

exec "$HERE/cirrus" "$@"
