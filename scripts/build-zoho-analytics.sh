#!/bin/sh
# Builds zoho/kv-analytics-inline.html from src/js/kv-analytics.js.
# The shop (Zoho Header Code) runs an inline copy of this script, so a push to
# this repo can never change code on shop.kavaru.co by itself.
# After any change to src/js/kv-analytics.js: run this script, commit the result,
# and paste zoho/kv-analytics-inline.html into Zoho Header Code (replacing the old block).
set -e
cd "$(dirname "$0")/.."
src=src/js/kv-analytics.js
out=zoho/kv-analytics-inline.html
if grep -qi '</script' "$src"; then echo "$src contains </script; cannot inline" >&2; exit 1; fi
sum=$(sha256sum "$src" | cut -c1-12)
{
  echo "<!-- Kavaru analytics + cookie notice: inline copy of src/js/kv-analytics.js (sha256 $sum). -->"
  echo "<!-- Do not edit here. Change src/js/kv-analytics.js, run scripts/build-zoho-analytics.sh, paste into Zoho. -->"
  echo "<script>"
  cat "$src"
  echo "</script>"
} > "$out"
echo "wrote $out ($sum)"
