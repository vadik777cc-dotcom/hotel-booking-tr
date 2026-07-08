#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Cursor skills для pamyat-qr"

if ! command -v uipro >/dev/null 2>&1; then
  echo "    Installing ui-ux-pro-max-cli..."
  npm install -g ui-ux-pro-max-cli
fi
uipro init --ai cursor --force

if [ ! -d .cursor/skills/excalidraw-diagram ]; then
  echo "    Installing excalidraw-diagram skill..."
  TMP=$(mktemp -d)
  git clone --depth 1 https://github.com/coleam00/excalidraw-diagram-skill.git "$TMP/excalidraw"
  cp -R "$TMP/excalidraw" .cursor/skills/excalidraw-diagram
  rm -rf "$TMP"
fi

echo "    Installing 21st-registry skill..."
npx -y @21st-dev/registry install-skill

echo ""
echo "==> Design skills (Emil Kowalski, Taste Skill, Impeccable)"
bash "$ROOT/scripts/setup-design-skills.sh"

echo ""
echo "==> Cursor plugins (user scope, через npx plugins)"
for spec in \
  "vercel/vercel-plugin" \
  "supabase-community/cursor-plugin" \
  "obra/superpowers"; do
  echo "    Installing $spec..."
  npx -y plugins add "$spec" -t cursor -y || echo "    WARN: не удалось установить $spec"
done

MCP_DEST="$ROOT/.cursor/mcp.json"
if [ ! -f "$MCP_DEST" ]; then
  cp "$ROOT/.cursor/mcp.json.example" "$MCP_DEST"
  echo "    Created $MCP_DEST"
else
  echo "    $MCP_DEST уже есть — MCP не перезаписываем (см. .cursor/mcp.json.example для stitch/supabase)."
fi

echo ""
echo "==> Опциональные CLI (не для pamyat-qr prod, но полезны для экспериментов)"
if ! command -v vercel >/dev/null 2>&1; then
  echo "    vercel CLI: npm install -g vercel  (или через plugin /deploy)"
fi
if ! command -v supabase >/dev/null 2>&1; then
  echo "    supabase CLI: brew install supabase/tap/supabase"
fi

echo ""
echo "==> MoneyPrinterV2 (локально, tools/)"
MP="$ROOT/tools/MoneyPrinterV2"
if [ ! -d "$MP" ]; then
  git clone --depth 1 https://github.com/FujiwaraChoki/MoneyPrinterV2.git "$MP"
fi
echo "    Клон: $MP"
echo "    Полная установка: cd tools/MoneyPrinterV2 && bash scripts/setup_local.sh"
echo "    Нужны: Python 3.12, Ollama, Firefox, ImageMagick"

echo ""
echo "==> Ключи для MCP (в .cursor/mcp.json или Customize → MCP)"
echo "    Stitch:  https://stitch.withgoogle.com  → STITCH_API_KEY"
echo "    Supabase: OAuth при первом подключении в Cursor (read_only в example)"
echo "    Firecrawl: опционально https://firecrawl.dev/app"

echo ""
echo "==> SaaS без установки (только аккаунты в браузере)"
echo "    VidRush, motionsites.ai, Kite, CRAZYUI, Lovart, Hedra, MiniMax — см. docs/EXTERNAL_SAAS.md"

echo ""
echo "Готово. Перезапустите Cursor (Developer: Reload Window)."
