# Istanbul Design System & PR — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extract Rumeli Konak design system, regenerate DESIGN.md, open `feature/istanbul` PR with screenshots, run reviews, update TOOLS.md changelog.

**Architecture:** Consolidate `--rk-*` tokens and rk-* CSS/components into `design-system/rumeli-konak/`; refresh `docs/DESIGN.md` with DESIGN.md spec (YAML frontmatter + 6 sections) and `.impeccable/design.json` sidecar; branch, commit, PR with visual proof.

**Tech Stack:** Express/EJS, impeccable scripts, Puppeteer screenshots, GitHub MCP, Cursor subagents (code-reviewer, bugbot, security-review)

## Global Constraints

- OKLCH tokens only (`--rk-*`) — no navy-gold ui-ux-pro-max palette
- Register: brand (Rumeli Konak, Direction C)
- Do not overwrite without merging — refresh from implemented code
- PR body must include screenshots from `docs/screenshots/`
- Subagents review against `docs/PRODUCT.md` + `docs/DESIGN.md`

---

### Task 1: Extract design system

**Files:**
- Create: `design-system/rumeli-konak/README.md`, `tokens.md`, `patterns.md`, `components/*.md`
- Modify: `design-system/istanbul-hotel/MASTER.md` (deprecate)

- [x] Document tokens from `public/css/tokens.css`
- [x] Extract buttons, booking, nav, typography components
- [x] Deprecate rejected MASTER.md

### Task 2: Document (impeccable document)

**Files:**
- Modify: `docs/DESIGN.md`
- Create: `.impeccable/design.json`

- [x] YAML frontmatter with colors, typography, components
- [x] Six sections: Overview, Colors, Typography, Elevation, Components, Do's and Don'ts
- [x] Sidecar with tonal ramps, motion, component HTML/CSS snippets

### Task 3: Screenshots for PR

**Files:**
- Create: `docs/screenshots/*.png`

- [x] Capture `/tr`, `/en`, `/tr/odalar`, `/tr/odalar/bogaz-suit`, `/ar` at 1440×900

### Task 4: Git branch & PR

**Files:** all Istanbul rebrand changes

- [ ] Create branch `feature/istanbul`
- [ ] Stage and commit Rumeli Konak work
- [ ] Push and open PR via GitHub MCP with screenshot markdown in body

### Task 5: Subagent reviews

- [ ] code-reviewer vs PRODUCT.md + DESIGN.md
- [ ] bugbot on branch diff
- [ ] security-review on branch diff

### Task 6: TOOLS.md changelog

**Files:**
- Modify: `docs/TOOLS.md`

- [ ] Log impeccable extract/document, superpowers plans, subagents, screenshots, PR

---

**Verification:**
```bash
node .cursor/skills/impeccable/scripts/detect.mjs "http://localhost:3847/tr"
npm run test:e2e
npm run qa:security:max
```
