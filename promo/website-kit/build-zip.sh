#!/usr/bin/env bash
# Rebuilds promo/wildlens-website-kit.zip from the promo files (media isn't duplicated in git).
set -euo pipefail
cd "$(dirname "$0")"
rm -rf showcase ../wildlens-website-kit.zip
mkdir showcase
cp -r ../index.html ../media ../og-image.jpg ../og-image@2x.jpg ../card-square.jpg ../card-square@2x.jpg showcase/
cp ../COPY.md COPY.md
zip -qr ../wildlens-website-kit.zip WEBSITE_PROMPT.md PROJECT_FACTS.md COPY.md CREDITS.md showcase
echo "Built promo/wildlens-website-kit.zip"
