#!/usr/bin/env bash
# Download Aguilera Lawn Service before/after job photos into ./images
# Run on a machine with normal internet access:
#   cd aguileras-lawn-care && bash download-images.sh
# NOTE: filenames on the GoDaddy CDN contain spaces; if any 404, open
# https://aguileralawnservice.com in a browser and save the gallery images manually.
set -euo pipefail
DEST="$(cd "$(dirname "$0")" && pwd)/images"
mkdir -p "$DEST"
BASE="https://img1.wsimg.com/isteam/ip/66f5cd76-08e7-4c83-a8ec-02db38e80e66"

dl () { # remote-filename  local-filename
  local enc; enc=$(printf '%s' "$1" | sed 's/ /%20/g')
  echo "Fetching $2"
  curl -fL --retry 3 -o "$DEST/$2" "$BASE/$enc" && file "$DEST/$2" | grep -qiE 'image|JPEG|PNG' \
    && echo "  OK" || { echo "  FAILED: $1"; rm -f "$DEST/$2"; }
}

dl "before speaks st.jpg"      "speaks-st-before.jpg"
dl "after speaks st.jpg"       "speaks-st-after.jpg"
dl "speer bridge before.jpg"   "speer-bridge-before.jpg"
dl "speer bridge after.jpg"    "speer-bridge-after.jpg"
dl "harris before.jpg"         "harris-before.jpg"
dl "harris after.jpg"          "harris-after.jpg"
dl "pauling front before.jpg"  "pauling-front-before.jpg"
dl "pauling front after.jpg"   "pauling-front-after.jpg"
dl "pauling back before.jpg"   "pauling-back-before.jpg"
dl "pauling back after.jpg"    "pauling-back-after.jpg"
dl "pauling side before.jpg"   "pauling-side-before.jpg"
dl "pauling side after.jpg"    "pauling-side-after.jpg"
dl "pauling shed before.jpg"   "pauling-shed-before.jpg"
dl "pauling shed after.jpg"    "pauling-shed-after.jpg"
dl "pauling corner before.jpg" "pauling-corner-before.jpg"
dl "pauling corner after.jpg"  "pauling-corner-after.jpg"
dl "3295BC30-B169-4304-B1DC-15DCF74350B6.jpeg" "lawn-brick-home.jpg"
dl "2C41A7E3-533F-4170-A0EA-F104E3528143.jpeg" "lawn-manicured.jpg"

echo "---- Done. Files in $DEST"
ls -la "$DEST"
