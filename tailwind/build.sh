#!/bin/sh
# Builds app.css from src/app.css with the Tailwind v4 standalone CLI (no Node.js needed).
# Get the CLI from https://github.com/tailwindlabs/tailwindcss/releases (tailwindcss-<os>-<arch>),
# then put it on PATH or point TAILWIND at it:
#   TAILWIND=/path/to/tailwindcss-linux-x64 ./build.sh          one build
#   TAILWIND=/path/to/tailwindcss-linux-x64 ./build.sh --watch  rebuild on change
# daisyUI is loaded from vendor/ (the release's daisyui.mjs and daisyui-theme.mjs).
cd "$(dirname "$0")" || exit 1
exec "${TAILWIND:-tailwindcss}" -i src/app.css -o app.css --minify "$@"
