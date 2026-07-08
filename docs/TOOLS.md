# Agent Tools & Skills — Rumeli Konak

## Changelog

### 2026-07-08 — Istanbul rebrand (`feature/istanbul`)

| Tool / skill | Used for |
|--------------|----------|
| **superpowers:writing-plans** | `docs/superpowers/plans/2026-07-08-istanbul-design-system.md` |
| **superpowers:executing-plans** | Batch execution: extract → document → PR → reviews |
| **/impeccable extract design-system** | `design-system/rumeli-konak/` — tokens, components, patterns |
| **/impeccable document** | Regenerated `docs/DESIGN.md` (YAML frontmatter + 6 sections) + `.impeccable/design.json` |
| **impeccable detect** | `detect.mjs` — 0 findings on `/tr` |
| **Puppeteer** | PR screenshots → `docs/screenshots/*.png` |
| **Playwright e2e** | `npm run test:e2e` — 4/4 booking flow |
| **qa:security:max** | Rate limit, session, bcrypt audit |
| **qa:visual:max** | Visual asset + page checks |
| **agent:night** | Full nightly gate |
| **GitHub MCP** | `create_branch feature/istanbul`, `create_pull_request` |
| **Subagents** | `code-reviewer` (vs PRODUCT+DESIGN), `bugbot`, `security-review` (branch diff) |
| **cursor-ide-browser** | Visual QA during polish passes |

---

## Quick health check

```bash
npm run tools:doctor
```

Fixes most auto-repairable issues:

```bash
npm run tools:link-skills   # symlink .agents/skills → .cursor/skills
npm install                 # puppeteer for impeccable detect
```

---

## Installed skills

Installer: `bash scripts/setup-design-skills.sh`

| Skill | Purpose |
|-------|---------|
| `impeccable` | craft, shape, audit, detect, **live** browser iteration |
| `design-taste-frontend` | Anti-slop layout, typography dials |
| `emil-design-eng` | Easing, micro-interactions |
| `review-animations` | Motion QA |
| `image-to-code` | **Reference PNG → analyze → implement** |
| `redesign-existing-projects` | Structured redesign passes |
| `high-end-visual-design` | Premium visual direction |

All must appear in `.cursor/skills/` (symlinks). If missing → `npm run tools:link-skills` then **Reload Cursor**.

---

## MCP servers

| Server | Auto-fixed? | Status / action |
|--------|-------------|-----------------|
| **cursor-ide-browser** | — | ✅ Built into Cursor — visual QA |
| **GitHub** | — | ✅ PR, issues |
| **Firecrawl CLI** | partial | ✅ `firecrawl login` — scrape to `.firecrawl/` |
| **Firecrawl MCP** | **you** | Enable in Cursor Settings → MCP → add from `.cursor/mcp.json` |
| **Stitch** | **you** | ❌ Replace `YOUR_STITCH_API_KEY` in `.cursor/mcp.json` |
| **Excalidraw MCP** | **you** | Optional — enable in Cursor MCP if needed |
| **Figma MCP** | — | ✅ Plugin — needs Figma file for pixel refs |
| **Supabase / Vercel** | — | Optional (project uses SQLite locally) |

### Fix Stitch (manual)

1. Get API key: [Google Stitch](https://stitch.withgoogle.com/) → settings / API
2. Edit `.cursor/mcp.json`:
   ```json
   "STITCH_API_KEY": "your-real-key-here"
   ```
3. Cursor → Settings → MCP → Restart servers

### Fix Firecrawl MCP (manual)

1. Cursor → Settings → MCP
2. Ensure `firecrawl` from `.cursor/mcp.json` is **enabled**
3. Authenticate if prompted (same account as CLI)

---

## Impeccable commands (agent must use for UI)

```bash
# Project context (reads docs/PRODUCT.md + docs/DESIGN.md)
node .cursor/skills/impeccable/scripts/context.mjs

# Anti-pattern scan (needs puppeteer + running server)
node .cursor/skills/impeccable/scripts/detect.mjs "http://localhost:3847/tr?v=13"

# Live iteration (3 hero variants in browser)
node .cursor/skills/impeccable/scripts/live.mjs --target src/views/pages/home.ejs
node .cursor/skills/impeccable/scripts/live-server.mjs   # separate terminal
node .cursor/skills/impeccable/scripts/live-poll.mjs     # poll for generate/accept
```

Read before UI work:
- `.cursor/skills/impeccable/reference/craft.md`
- `.cursor/skills/impeccable/reference/layout.md`
- `.cursor/skills/image-to-code/SKILL.md` when matching a reference image

---

## Hooks (`.cursor/hooks.json`)

| Hook | Role |
|------|------|
| `sessionStart` | Injects Deniz Konağı design brief |
| `preToolUse` | Impeccable design detector on UI edits |
| `afterShellExecution` | Playwright / QA follow-up |

---

## Canonical docs (no conflicting briefs)

| File | Content |
|------|---------|
| `docs/PRODUCT.md` | Rumeli Konak brand, Direction C, agent workflow |
| `docs/DESIGN.md` | OKLCH tokens, DESIGN.md spec, hero + book layout |
| `design-system/rumeli-konak/` | Extracted tokens, components, patterns |
| `docs/REFERENCES_DESIGN.md` | Reference links + pattern notes |

---

## Recommended UI workflow

1. User picks reference # from `docs/REFERENCES_DESIGN.md`
2. Agent reads reference PNG (user attachment or Firecrawl)
3. `image-to-code` analysis → implement
4. Impeccable **Live** OR manual screenshot diff vs reference
5. `detect.mjs` + `npm run test:e2e`

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Agent ignores reference layout | Update `docs/PRODUCT.md`; run `context.mjs`; use `image-to-code` |
| `detect.mjs` puppeteer error | `npm install` |
| Skills not found | `npm run tools:link-skills` + Reload Cursor |
| Stitch / Firecrawl MCP dead | See manual steps above |
| Session mentions wrong project | Hook + docs now say **Rumeli Konak** |
