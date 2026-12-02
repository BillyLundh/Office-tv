#!/bin/sh
set -eu

gradle_cache=/home/node/.gradle
mkdir -p "$gradle_cache"

# Named volumes can be initialized as root even when the image path belongs to node.
# Repair existing volumes once, then run all build work as the non-root node identity.
if [ "$(stat -c '%u:%g' "$gradle_cache")" != "1000:1000" ]; then
    chown -R 1000:1000 "$gradle_cache"
fi

export HOME=/home/node
exec setpriv --reuid=1000 --regid=1000 --init-groups "$@"
