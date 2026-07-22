#!/usr/bin/env bash
#
# Build the light and dark variants of the Palettab extension and site into
# dist/. Each is a self-contained, ready-to-load / ready-to-deploy folder.
#
#   dist/extension-dark   dist/extension-light   (load-unpacked / zip for stores)
#   dist/site-dark        dist/site-light         (static site)
#
set -euo pipefail
cd "$(dirname "$0")/.."

SASS="npx --yes sass@1.62.1 --no-source-map --style=expanded"

echo "» Compiling CSS (dark + light, app + site)…"
$SASS app/scss/dark.scss   app/css/styles.css
$SASS app/scss/light.scss  app/css/styles.light.css
$SASS site/scss/dark.scss  site/css/styles.css
$SASS site/scss/light.scss site/css/styles.light.css

patch_manifest() { # <file> <name> <gecko-id>
  python3 - "$1" "$2" "$3" <<'PY'
import json, sys
path, name, gid = sys.argv[1], sys.argv[2], sys.argv[3]
m = json.load(open(path))
m["name"] = name
m["browser_specific_settings"]["gecko"]["id"] = gid
with open(path, "w") as f:
    json.dump(m, f, indent=2)
    f.write("\n")
PY
}

build_ext() { # <variant> <css-source> <name> <gecko-id>
  local out="dist/extension-$1"
  rm -rf "$out"; mkdir -p "$out/css"
  cp app/index.html app/manifest.json "$out/"
  cp -R app/js app/img "$out/"
  cp "app/$2" "$out/css/styles.css"
  patch_manifest "$out/manifest.json" "$3" "$4"
}

build_site() { # <variant> <css-source>
  local out="dist/site-$1"
  rm -rf "$out"; mkdir -p "$out/css"
  cp site/index.html site/favicon.ico "$out/"
  cp -R site/js site/img "$out/"
  cp "site/$2" "$out/css/styles.css"
}

rm -rf dist
echo "» Packaging extension…"
build_ext dark  css/styles.css       "Palettab (Dark)" "@palettab-newtab-dark"
build_ext light css/styles.light.css "Palettab"        "@palettab-newtab"
echo "» Packaging site…"
build_site dark  css/styles.css
build_site light css/styles.light.css

echo "» Done → dist/extension-{dark,light}, dist/site-{dark,light}"
