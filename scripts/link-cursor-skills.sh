#!/usr/bin/env bash
# Link every .agents/skills/* → .cursor/skills/* (idempotent)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$ROOT/.cursor/skills"
for d in "$ROOT/.agents/skills"/*/; do
  name=$(basename "$d")
  target="$ROOT/.cursor/skills/$name"
  if [ -L "$target" ]; then
    echo "  ok  $name (symlink exists)"
  elif [ -e "$target" ]; then
    echo "  skip $name (non-symlink path exists)"
  else
    ln -s "../../.agents/skills/$name" "$target"
    echo "  link $name"
  fi
done
echo "Done. Reload Cursor window."
