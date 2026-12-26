#!/bin/bash
# tools/soft.sh <command...> : for when someone is playing. Draws in software on three cores at the lowest priority; never touches the graphics card.
exec systemd-run --user --scope --quiet --collect --slice=app-agents.slice -p MemoryMax=5G -p CPUWeight=20 -- nice -n 19 taskset -c 0-2 "$@"
