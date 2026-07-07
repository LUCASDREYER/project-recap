# Project Recap — a project status board

A single-file, Trello-style status board for all your projects. Open
`index.html` in a browser (straight from disk works — no server, no build, no
dependencies) and it shows one list per project: where it stands, what's
blocked, what's next, and what shipped recently.

> **New here?** Read [`TUTORIAL.md`](TUTORIAL.md) — the short version of how to
> open, refresh, and update the board.

The repo ships with a few **sample projects** so the board renders something on
first open. Point it at your own repos (below) to replace them.

## How it works

Each project repo carries a **`PROJECT.md`** context file — frontmatter plus a
"What's left before release" section. This repo's `update.js` (plain Node, zero
dependencies) reads those files from the **sibling checkouts**, adds each repo's
recent `git log` and its `CLAUDE.md` roadmap checkbox count, and writes the
result to `data/projects.js`, which `index.html` renders.

```
~/code/
├── project-recap/              ← this repo (the board)
├── notes-app/PROJECT.md        ← Notes App
├── weather-dashboard/PROJECT.md   ← Weather Dashboard
└── recipe-finder/PROJECT.md    ← Recipe Finder
```

## Using it day-to-day

There are two ways to keep the board current.

### ⚡ Live mode — no clones, no refresh step

Click **"⚡ go live"** in the board header and paste a GitHub **fine-grained
personal access token** (github.com → Settings → Developer settings →
Fine-grained tokens):

- **Repository access:** only your project repos
- **Permissions:** Contents → **Read-only**

The page then fetches every repo's `PROJECT.md`, `CLAUDE.md` (for the roadmap
meter) and latest commits **straight from the GitHub API in the browser** —
always current, works from any machine, even with nothing cloned. The token is
stored only in that browser's `localStorage` (✕ forgets it); since it's
read-only and repo-scoped, worst case someone with your laptop could *read*
those repos. Live mode reads the **default branch**, so a repo shows "⏳
snapshot data" until its `PROJECT.md` is merged.

This is handy when your project repos are **private** — a GitHub Pages site
built from a private repo would be public, so the token-in-the-browser approach
keeps the data private to you.

Bookmark the local file (`file:///…/project-recap/index.html`) and it's a
one-click, always-fresh dashboard.

### 🖥 Local mode — offline, no token

```bash
node update.js          # re-read sibling PROJECT.md files + git log
node update.js --pull   # same, but git pull --ff-only each repo first
# then reload index.html
```

Handy alias: `alias board='cd ~/code/project-recap && node update.js --pull; open index.html'`
(`xdg-open` on Linux, `start` on Windows).

The generated `data/projects.js` is committed, so a fresh clone renders the
last snapshot immediately; live mode replaces it on load when a token is set.

## PROJECT.md format

```markdown
---
name: Notes App                  # display name
slug: notes-app                  # repo folder name
status: beta                     # live | beta | wip → colored pill
stack: [react, node]             # chips
started: 2026-01-05
repo: https://github.com/your-username/notes-app
live: https://notes.example.com  # leave empty if none yet
---

# Name

One-line tagline paragraph (shown under the title).

## What I learned
Free text — shown collapsed at the bottom of the list.

## What's left before release
An intro paragraph = the "where you are" card.
- **Task title** — detail. A bullet containing the word "blocked"
  gets the red ⛔ label; everything else is a yellow "up next" card.
```

Extra signals picked up automatically per repo:

- **Recently shipped** — the last 6 `git log` subjects.
- **Roadmap meter** — if the repo's `CLAUDE.md` contains `- [x]` / `- [ ]`
  checkboxes, the list header shows a progress bar.

## Adding a project

Drop a `PROJECT.md` into any repo cloned next to this one and run
`node update.js` — it appears as a new list, sorted by `started` date.

## License

[MIT](LICENSE).
