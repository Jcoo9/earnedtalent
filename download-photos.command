#!/bin/bash
set -u
cd "$(dirname "$0")"
mkdir -p assets
failed=0
fetch(){
  local name="$1" id="$2" tmp="assets/photo-$1.jpg.part"
  if curl -fL --retry 2 --connect-timeout 15 --max-time 90 "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "$tmp" && file -b "$tmp" | grep -qi 'JPEG image'; then
    mv "$tmp" "assets/photo-$name.jpg"; echo "Saved $name"
  else
    rm -f "$tmp"; echo "Could not download $name" >&2; failed=1
  fi
}
fetch leadership 7433859
fetch search 4343451
fetch recruitment 6248975
fetch succession 7434021
fetch assessment 4344878
fetch coaching 5862274
echo "Upload the assets folder contents and all HTML files after reviewing index.html."
exit "$failed"
