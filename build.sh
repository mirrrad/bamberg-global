#!/bin/sh
# Builds the kavaru.co site into dist/ for Cloudflare.
# Home page = kavaru-index.html. Legacy /pages/* = src/pages/*.
set -e
rm -rf dist && mkdir dist
cp -R assets src dist/
[ -d favicon ] && cp -R favicon dist/ || true
for f in *.png *.ico *.webmanifest robots.txt sitemap.xml; do [ -f "$f" ] && cp "$f" dist/; done
cp kavaru-index.html dist/index.html
cp -R src/pages dist/pages
cp cloudflare/_redirects cloudflare/_headers dist/
echo "dist/ ready: $(find dist -type f | wc -l) files"
