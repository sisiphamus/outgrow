#!/bin/bash
# tools/card.sh <command...> : waits for a place in the laptop's shared graphics card line, then runs the command there.
# Also steps aside while the arena game is being measured (its session asked, 24 December). Keep each run under five minutes.
Q=$HOME/Projects/aaaa-cyberpunk/tools; [ -x $Q/heavy.sh ] || exec "$@"
flock /tmp/show-measure.want true; exec flock -s /tmp/show-measure.lock $Q/heavy.sh python3 $Q/card-slot.py -- "$@"
