#!/usr/bin/env node
/**
 * update.js — refresh the project board's data from the sibling repos.
 *
 * Zero dependencies. Run from anywhere:
 *
 *     node update.js
 *
 * It scans the PARENT directory of this repo for checkouts that contain a
 * PROJECT.md (the per-repo context file: YAML-ish frontmatter + a
 * "What's left before release" section), pulls each repo's recent git log
 * and CLAUDE.md roadmap checkboxes, and writes everything to
 * data/projects.js — which index.html loads with a plain <script> tag
 * (so the board works over file:// with no server and no build step).
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const HERE = __dirname;
const PARENT = path.dirname(HERE);
const OUT = path.join(HERE, 'data', 'projects.js');

// ---------- PROJECT.md parsing ----------

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w[\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean);
    }
    meta[kv[1]] = value;
  }
  return meta;
}

function sections(text) {
  // body after frontmatter, split on "## " headings
  const body = text.replace(/^---\n[\s\S]*?\n---\n?/, '');
  const out = {};
  const parts = body.split(/^## +/m);
  out._intro = parts[0] || '';
  for (const part of parts.slice(1)) {
    const nl = part.indexOf('\n');
    const title = (nl === -1 ? part : part.slice(0, nl)).trim();
    out[title.toLowerCase()] = nl === -1 ? '' : part.slice(nl + 1).trim();
  }
  return out;
}

function findSection(secs, patterns) {
  for (const key of Object.keys(secs)) {
    if (patterns.some((p) => p.test(key))) return secs[key];
  }
  return '';
}

/** Split a section into { summary, items } where items are "- " bullets
 *  (multi-line bullets supported: indented continuation lines are joined). */
function parseTasks(sectionText) {
  const lines = sectionText.split('\n');
  const summaryLines = [];
  const items = [];
  let current = null;
  for (const line of lines) {
    if (/^- /.test(line)) {
      if (current) items.push(current);
      current = line.slice(2);
    } else if (current !== null && /^\s+\S/.test(line)) {
      current += ' ' + line.trim();
    } else if (current === null) {
      summaryLines.push(line);
    } else if (line.trim() === '') {
      // blank line inside/after the list — keep the current bullet open
    } else {
      items.push(current);
      current = null;
      summaryLines.push(line);
    }
  }
  if (current) items.push(current);

  const parsed = items.map((raw) => {
    const text = raw.replace(/\s+/g, ' ').trim();
    const bold = text.match(/^\*\*(.+?)\*\*\s*[—–:-]?\s*([\s\S]*)$/);
    return {
      title: bold ? bold[1].trim() : text,
      detail: bold ? bold[2].trim() : '',
      blocked: /blocked/i.test(text),
    };
  });

  return {
    summary: summaryLines.join('\n').replace(/\s+/g, ' ').trim(),
    items: parsed,
  };
}

// ---------- repo signals ----------

function gitLog(dir, n = 6) {
  try {
    const raw = execFileSync(
      'git',
      ['log', `--format=%ad%x09%s`, '--date=short', `-${n}`],
      { cwd: dir, encoding: 'utf8' },
    );
    return raw
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const [date, msg] = l.split('\t');
        return { date, msg };
      });
  } catch {
    return [];
  }
}

function roadmapProgress(dir) {
  // Count "- [x]" vs "- [ ]" checkboxes in CLAUDE.md, if the repo keeps a roadmap there.
  try {
    const text = fs.readFileSync(path.join(dir, 'CLAUDE.md'), 'utf8');
    const done = (text.match(/^\s*- \[x\]/gim) || []).length;
    const open = (text.match(/^\s*- \[ \]/gm) || []).length;
    if (done + open === 0) return null;
    return { done, total: done + open };
  } catch {
    return null;
  }
}

// ---------- main ----------

const PULL = process.argv.includes('--pull');

function collect() {
  const projects = [];
  for (const entry of fs.readdirSync(PARENT, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(PARENT, entry.name);
    if (dir === HERE) continue;
    const pm = path.join(dir, 'PROJECT.md');
    if (!fs.existsSync(pm)) continue;

    if (PULL) {
      try {
        execFileSync('git', ['pull', '--ff-only'], { cwd: dir, stdio: 'pipe' });
        console.log(`pulled ${entry.name}`);
      } catch {
        console.warn(`(!) could not pull ${entry.name} — using local state`);
      }
    }

    const text = fs.readFileSync(pm, 'utf8');
    const meta = parseFrontmatter(text);
    const secs = sections(text);
    const left = findSection(secs, [/what'?s left/, /^next\b/, /roadmap/, /todo/]);
    const learned = findSection(secs, [/what i learned/, /learnings/]);
    const { summary, items } = parseTasks(left);

    // tagline = first paragraph after the H1 in the intro
    const tagline = (secs._intro.replace(/^# .*$/m, '').trim().split(/\n\s*\n/)[0] || '')
      .replace(/\s+/g, ' ')
      .trim();

    projects.push({
      name: meta.name || entry.name,
      slug: meta.slug || entry.name,
      status: meta.status || 'wip',
      stack: Array.isArray(meta.stack) ? meta.stack : [],
      started: meta.started || '',
      repo: meta.repo || '',
      live: meta.live || '',
      tagline,
      learned: learned.replace(/\s+/g, ' ').trim(),
      summary,
      items,
      progress: roadmapProgress(dir),
      commits: gitLog(dir),
    });
  }
  projects.sort((a, b) => (a.started || '').localeCompare(b.started || ''));
  return projects;
}

const data = {
  generatedAt: new Date().toISOString(),
  projects: collect(),
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, 'window.PROJECTS_DATA = ' + JSON.stringify(data, null, 2) + ';\n');

console.log(
  `Wrote ${path.relative(process.cwd(), OUT)} — ${data.projects.length} project(s): ` +
    data.projects.map((p) => p.name).join(', '),
);
