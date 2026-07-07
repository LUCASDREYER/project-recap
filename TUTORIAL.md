# How to use this board (quick tutorial)

A status board for your projects. One list per project, read from each repo's
`PROJECT.md`. No server, no build — just an HTML file.

---

## 1. Open it

Open `index.html` in a browser. That's it — it renders the last saved snapshot
immediately (the repo ships with a few sample projects to start).

Bookmark the `file://…/project-recap/index.html` URL so it's one click.

---

## 2. Keep it fresh — pick one

**⚡ Live mode (always current, needs a token once):**
- Click **"⚡ go live"** in the header, paste a GitHub **fine-grained token**
  (Settings → Developer settings → Fine-grained tokens; scope = your project
  repos, permission = **Contents: Read-only**).
- Now every reload fetches `PROJECT.md`, the `CLAUDE.md` roadmap, and recent
  commits live from GitHub. Token stays in this browser only; **✕** forgets it.
- Live mode reads each repo's **default branch** — a project shows "⏳ snapshot"
  until its `PROJECT.md` is merged to `main`.

**🖥 Local mode (offline, no token):** with the repos cloned side-by-side,
```bash
node update.js --pull    # git pull each repo, then rebuild the board data
```
then reload the page. (Drop `--pull` to just re-read what's on disk.)

---

## 3. Update where a project stands

Edit that repo's **`PROJECT.md`** — the board is just a view of these files.

```markdown
---
name: Notes App          # display name + pill
status: live             # live | beta | wip  (sets the pill colour)
stack: [react, node]     # chips
live: https://…          # blank if none yet
---

# Notes App
One-line tagline here.

## What's left before release
This first paragraph becomes the "📍 where you are" card.
- **Task title** — detail becomes an "▶ up next" card.
- **Blocked thing** — any bullet containing "blocked" turns into a red ⛔ card.

## What I learned
Optional; shows collapsed at the bottom.
```

Also picked up automatically per repo: the last 6 git commits ("recently
shipped") and, if `CLAUDE.md` has `- [x]`/`- [ ]` checkboxes, a roadmap progress
bar.

**Save → reload the board** (live mode, once merged) or run `node update.js`
(local mode). No board code to touch.

---

## 4. Add a new project

Drop a `PROJECT.md` (same format as above) into any repo cloned next to this one,
add its repo to the token's access list (for live mode), and it appears as a new
list — sorted by the `started:` date.

---

## The one gotcha

The board reads the **default branch** in live mode. After editing a `PROJECT.md`
on a feature branch, **merge it to `main`** or the change won't show live (local
mode sees it right away).
