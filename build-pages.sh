#!/bin/sh
# Builds the kavaru.co site into dist/ for GitHub Pages.
# Home page = kavaru-index.html. Legacy /pages/* = src/pages/*.
# GitHub Pages has no server redirects, so 404.html sends old store paths
# to shop.kavaru.co and everything else to the home page.
set -e
rm -rf dist && mkdir dist
cp -R assets src dist/
[ -d favicon ] && cp -R favicon dist/ || true
for f in *.png *.ico *.webmanifest robots.txt sitemap.xml; do [ -f "$f" ] && cp "$f" dist/; done
cp assets/images/favicons/favicon.ico dist/favicon.ico
cp kavaru-index.html dist/index.html
cp -R src/pages dist/pages
cp github-pages/404.html dist/404.html
echo "kavaru.co" > dist/CNAME
touch dist/.nojekyll
echo "dist/ ready: $(find dist -type f | wc -l) files"
