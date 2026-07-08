#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Design agent skills (Emil + Taste + Impeccable)"

npx skills@latest add emilkowalski/skills --yes
npx skills@latest add Leonxlnx/taste-skill --yes
npx impeccable install --providers=cursor --scope=project --yes

echo "==> Link .agents/skills → .cursor/skills"
bash scripts/link-cursor-skills.sh

echo ""
echo "Готово. Reload Cursor. Команды: /impeccable, emil-design-eng, design-taste-frontend, redesign-existing-projects"
