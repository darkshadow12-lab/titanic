#!/bin/bash
# kullanim: tools/people_preview.sh elias nora ...
B="/c/Program Files/Blender Foundation/Blender 5.3/blender.exe"
for w in "$@"; do ( "$B" -b --factory-startup -P tools/people.py -- $w preview $MODE > assets/ch_$w.log 2>&1; grep -E "Error|line [0-9]|VERT" assets/ch_$w.log | grep -v HIP; python tools/sheet.py ch_$w ) & done; wait
