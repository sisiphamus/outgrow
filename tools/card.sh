#!/bin/bash
# tools/card.sh <command...> : waits for a place in the laptop's shared graphics card line, then runs the command there
Q=$HOME/Projects/aaaa-cyberpunk/tools; [ -x $Q/heavy.sh ] || exec "$@"; exec $Q/heavy.sh python3 $Q/card-slot.py -- "$@"
