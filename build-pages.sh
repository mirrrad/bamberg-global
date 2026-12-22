#!/bin/sh
# Builds the kavaru.co site into dist/ for GitHub Pages.
# Home page = kavaru-index.html. Legacy /pages/* = src/pages/*.
# GitHub Pages has no server redirects, so 404.html sends old store paths
# to shop.kavaru.co and everything else to the home page.
set -e
rm -rf dist && mkdir dist
# Publish only what the public site uses (allowlist). Internal notes, brand
# templates, the brand book and dev logs stay in the repo but are not served.
mkdir -p dist/assets dist/assets/documents dist/src
cp -R assets/images dist/assets/
cp -R src/css src/js src/styles src/pages dist/src/
mkdir -p dist/src/static && for f in src/static/*.css; do case "$f" in *brand-book*) ;; *) cp "$f" dist/src/static/ ;; esac; done
mkdir -p dist/src/feeds && cp src/feeds/*.csv dist/src/feeds/
[ -d favicon ] && cp -R favicon dist/ || true
for f in *.png *.ico *.webmanifest robots.txt sitemap.xml llms.txt; do [ -f "$f" ] && cp "$f" dist/; done
cp assets/images/favicons/favicon.ico dist/favicon.ico
cp kavaru-index.html dist/index.html
cp -R src/pages dist/pages
cp github-pages/404.html dist/404.html
mkdir -p dist/ig && cp github-pages/ig.html dist/ig/index.html
echo "kavaru.co" > dist/CNAME
touch dist/.nojekyll
echo "dist/ ready: $(find dist -type f | wc -l) files"
