#!/usr/bin/env node
// Landing agent installer. No dependencies; Node 20+.
//
//   landing.mjs groups                       list every group in the manifest
//   landing.mjs plan --groups a,b            print what would be installed, as JSON
//   landing.mjs preflight --groups a,b       check the tools those groups need
//   landing.mjs install --groups a,b         install those groups at the commits in skills.lock.json
//   landing.mjs update                       reinstall the groups recorded in .landing/state.json
//   landing.mjs inventory                    table of the skills installed in this project
//   landing.mjs version                      kit version and the locked commit of every source
//
// Kit maintenance (run in the kit's own repository):
//   landing.mjs lock                         point skills.lock.json at each source's newest commit
//   landing.mjs release [patch|minor|major]  lock, then raise the kit version (default: patch)
//   landing.mjs tag [--no-fetch]             publish a GitHub release (and tag) v<version> for every version
//                                            on origin/main without one; run by the post-merge hook in .githooks/
//
// Options: --dry-run (print the commands, run nothing), --dir <project> (default: cwd),
// --latest (install/update: ignore the lock and take each source's newest commit),
// --new (lock/release: pin only the sources the lock does not have yet; the others stay).
// `always` groups are added to every --groups list. Exactly one lead-* group is required.
//
// A group's `library` is not installed as skills: its files are fetched with git at the locked
// commit into .claude/library/<folder>/, which Claude Code does not discover, and read only by
// the agent the group belongs to, starting from the INDEX.md written there.

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const MANIFEST = JSON.parse(readFileSync(join(HERE, '..', 'skills.manifest.json'), 'utf8'));
const LOCK_PATH = join(HERE, '..', 'skills.lock.json');
const PLUGIN_PATH = join(HERE, '..', '..', '..', '.claude-plugin', 'plugin.json');
const LOCK = existsSync(LOCK_PATH) ? JSON.parse(readFileSync(LOCK_PATH, 'utf8')) : { kit: '0.0.0', sources: {} };
const SAFE = /^[A-Za-z0-9._/-]+$/;
const SHA = /^[0-9a-f]{40}$/;

const argv = process.argv.slice(2);
const command = argv[0];
const flag = (name) => argv.includes(`--${name}`);
const option = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i > -1 ? argv[i + 1] : undefined;
};
const project = resolve(option('dir') ?? process.cwd());
const statePath = join(project, '.landing', 'state.json');
const dryRun = flag('dry-run');
const latest = flag('latest');
const onlyNew = flag('new');

function fail(message) {
  console.error(`landing: ${message}`);
  process.exit(1);
}

function resolveGroups(list) {
  const asked = (list ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const unknown = asked.filter((g) => !MANIFEST.groups[g]);
  if (unknown.length) fail(`unknown group(s): ${unknown.join(', ')}. Run "groups" to list them.`);
  const always = Object.keys(MANIFEST.groups).filter((g) => MANIFEST.groups[g].mode === 'always');
  const groups = [...new Set([...always, ...asked])];
  const leads = groups.filter((g) => MANIFEST.groups[g].mode === 'lead');
  for (const [g, needed] of Object.entries(NEEDS)) {
    if (groups.includes(g) && !groups.includes(needed)) fail(`group ${g} needs group ${needed}: its skills only guide the ones in ${needed}.`);
  }
  if (leads.length !== 1) fail(`pick exactly one lead group (got ${leads.length}): lead-taste or lead-awwwards.`);
  return groups;
}

function manifestSources() {
  const out = new Set();
  for (const def of Object.values(MANIFEST.groups)) {
    for (const s of def.skills) if (s.source) out.add(s.source);
    for (const part of def.library?.parts ?? []) out.add(part.source);
  }
  for (const source of out) if (!SAFE.test(source)) fail(`unsafe manifest source: ${source}`);
  return [...out];
}

// The newest commit of a source's default branch.
function head(source) {
  const r = spawnSync(`git ls-remote https://github.com/${source}.git HEAD`, { shell: true, encoding: 'utf8' });
  const sha = r.status === 0 ? r.stdout.split(/\s/)[0] : '';
  if (!SHA.test(sha)) fail(`could not read the newest commit of ${source}: ${(r.stderr || '').trim() || 'no HEAD'}`);
  return sha;
}

// The commit each source is installed at: the kit's lock, or the newest one with --latest.
function commitFor(source) {
  if (latest) return head(source);
  const sha = LOCK.sources[source];
  if (!sha || !SHA.test(sha)) fail(`${source} has no commit in skills.lock.json. Run "landing.mjs lock" in the kit, or pass --latest.`);
  return sha;
}

function buildPlan(groups) {
  const bySource = new Map();
  const installers = [];
  const names = [];
  for (const g of groups) {
    for (const skill of MANIFEST.groups[g].skills) {
      if (!SAFE.test(skill.name) || (skill.source && !SAFE.test(skill.source))) fail(`unsafe manifest entry: ${JSON.stringify(skill)}`);
      names.push(skill.name);
      if (skill.installer) installers.push(skill.installer);
      else bySource.set(skill.source, [...(bySource.get(skill.source) ?? []), skill.name]);
    }
  }
  const commands = [];
  const sources = {};
  for (const [source, skills] of bySource) {
    sources[source] = commitFor(source);
    // --copy: real files in .claude/skills, so the project has no absolute symlinks and works after a clone.
    commands.push(['npx', '--yes', 'skills@latest', 'add', `${source}#${sources[source]}`, '--skill', ...skills, '--agent', 'claude-code', '--copy', '--yes']);
  }
  if (installers.includes('impeccable')) {
    // Hooks stay off: the detector is switched on later, only if the user asked for it.
    // Impeccable's installer downloads its newest skill whatever npm version runs it, so it cannot be locked.
    commands.push(['npx', '--yes', 'impeccable@latest', 'install', '--yes', '--project', '--providers=claude', '--no-hooks', '--force']);
  }
  const libraries = [];
  for (const g of groups) {
    const lib = MANIFEST.groups[g].library;
    if (!lib) continue;
    if (!SAFE.test(lib.folder)) fail(`unsafe library folder in group ${g}: ${lib.folder}`);
    for (const part of lib.parts) {
      for (const p of [part.source, part.into, ...part.paths, ...(part.exclude ?? [])]) {
        if (!/^[A-Za-z0-9._/*-]+$/.test(p) || p.split('/').includes('..')) fail(`unsafe library entry in group ${g}: ${p}`);
      }
      sources[part.source] ??= commitFor(part.source);
      libraries.push({ group: g, folder: lib.folder, ...part, commit: sources[part.source] });
    }
  }
  const requires = [...new Set([...groups.flatMap((g) => MANIFEST.groups[g].requires ?? []), ...(libraries.length ? ['git'] : [])])];
  return { kit: LOCK.kit, mode: latest ? 'latest' : 'locked', groups, skills: names, libraries, sources, commands, requires };
}

const LIBRARY_ROOT = join('.claude', 'library');

// A glob in a library's `exclude`: `*` stands for one path segment.
function excluder(patterns) {
  const res = patterns.map((p) => new RegExp(`^${p.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]+')}(/|$)`));
  return (rel) => res.some((re) => re.test(rel));
}

// Instruction files inside a library would load as instructions when the agent reads near them.
const RENAME = { 'CLAUDE.md': 'plugin-guide.md', 'AGENTS.md': 'plugin-guide.md' };
const renamed = (rel) => rel.split('/').map((seg, i, all) => (i === all.length - 1 && RENAME[seg]) || seg).join('/');

// Fetch one library part at its commit and copy its paths into .claude/library/<folder>/<into>/.
function installLibraryPart(part) {
  const url = `https://github.com/${part.source}.git`;
  const dest = join(project, LIBRARY_ROOT, part.folder, part.into);
  console.log(`\n$ git fetch --depth 1 ${url} ${part.commit}  ->  ${relative(project, dest).split(sep).join('/')}/ (${part.paths.join(', ')})`);
  if (dryRun) return [];
  const tmp = mkdtempSync(join(tmpdir(), 'landing-lib-'));
  try {
    for (const args of [['init', '-q'], ['fetch', '-q', '--depth', '1', url, part.commit], ['checkout', '-q', 'FETCH_HEAD']]) {
      const r = spawnSync('git', args, { cwd: tmp, encoding: 'utf8' });
      if (r.status !== 0) throw new Error(`git ${args[0]}: ${(r.stderr || '').trim()}`);
    }
    rmSync(dest, { recursive: true, force: true });
    const skip = excluder(part.exclude ?? []);
    const absent = [];
    for (const path of part.paths) {
      const from = join(tmp, path);
      if (!existsSync(from)) { absent.push(path); continue; }
      const copy = (src, rel) => {
        if (skip(rel)) return;
        if (statSync(src).isDirectory()) {
          for (const name of readdirSync(src)) copy(join(src, name), `${rel}/${name}`);
        } else {
          const to = join(dest, renamed(rel));
          mkdirSync(dirname(to), { recursive: true });
          cpSync(src, to);
        }
      };
      copy(from, path);
    }
    return absent.map((p) => `${part.source}:${p}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

function findSkills(dir, base = dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...findSkills(full, base));
    else if (name === 'SKILL.md') out.push(relative(base, full).split(sep).join('/'));
  }
  return out;
}

// INDEX.md of one library folder, from the frontmatter of the SKILL.md files that landed.
function writeLibraryIndex(folder, parts) {
  const root = join(project, LIBRARY_ROOT, folder);
  if (!existsSync(root)) return 0;
  const lines = [
    `# Library: ${folder}`,
    '',
    '<!-- Written by landing.mjs from each SKILL.md. Rewritten on every install or update; do not edit. -->',
    '',
    'Paths are relative to this folder. Read only the SKILL.md of the skills the task needs, and only the references it points to.',
  ];
  let count = 0;
  for (const part of parts) {
    const skills = findSkills(join(root, part.into));
    count += skills.length;
    lines.push('', `## ${part.into} (${part.source}@${part.commit.slice(0, 7)})`, '', '| Skill | Path | What it is for |', '|---|---|---|');
    for (const rel of skills) {
      const fm = frontmatter(join(root, part.into, rel));
      const what = (fm.description ?? '').replace(/\s+/g, ' ').replace(/\|/g, '/');
      const short = what.length > 160 ? `${what.slice(0, 157).trimEnd()}…` : what;
      lines.push(`| ${fm.name ?? rel.split('/').slice(-2, -1)[0]} | \`${part.into}/${rel}\` | ${short} |`);
    }
  }
  writeFileSync(join(root, 'INDEX.md'), lines.join('\n') + '\n');
  return count;
}

function run(cmd) {
  console.log(`\n$ ${cmd.join(' ')}`);
  if (dryRun) return 0;
  const result = spawnSync(cmd.join(' '), { cwd: project, stdio: 'inherit', shell: true });
  return result.status ?? 1;
}

function probe(bin, args = ['--version']) {
  const r = spawnSync(`${bin} ${args.join(' ')}`, { shell: true, encoding: 'utf8' });
  return r.status === 0 ? (r.stdout || r.stderr).split('\n')[0].trim() : null;
}

// Blender is often installed without being on PATH, above all on Windows.
function findBlender() {
  const onPath = probe('blender');
  if (onPath) return onPath;
  const roots = process.platform === 'win32'
    ? [join(process.env.ProgramFiles ?? 'C:\\Program Files', 'Blender Foundation')]
    : process.platform === 'darwin' ? ['/Applications'] : [];
  for (const root of roots) {
    if (!existsSync(root)) continue;
    const hit = readdirSync(root).filter((name) => /^Blender/i.test(name)).sort().pop();
    if (hit) return `${hit} (in ${root}, not on PATH)`;
  }
  return null;
}

function preflight(plan) {
  const rows = [];
  const major = Number(process.versions.node.split('.')[0]);
  const needs22 = plan.groups.includes('lead-taste');
  rows.push({ tool: 'node', found: process.versions.node, ok: needs22 ? major >= 22 : major >= 20, need: needs22 ? '22+ (design-taste-frontend)' : '20+' });
  if (plan.requires.some((r) => r.startsWith('python'))) {
    const v = probe('python3') ?? probe('python');
    const m = v?.match(/(\d+)\.(\d+)/);
    const needs310 = plan.groups.includes('scroll-video');
    const users = [needs310 ? 'oil-motion' : null, plan.groups.includes('scroll-world') ? 'scroll-world, with Pillow' : null, plan.groups.includes('higgsfield') ? 'higgsfield-brandkit, higgsfield-faceless-video' : null, plan.groups.includes('threejs') ? 'site-check, with Playwright and Pillow' : null].filter(Boolean).join('; ');
    rows.push({ tool: 'python', found: v, ok: !!m && (Number(m[1]) > 3 || !needs310 || Number(m[2]) >= 10), need: `${needs310 ? '3.10+' : '3'} (${users})` });
  }
  if (plan.requires.includes('git')) {
    const v = probe('git');
    rows.push({ tool: 'git', found: v, ok: !!v, need: 'the private libraries (marketing, legal)' });
  }
  for (const bin of ['ffmpeg', 'ffprobe']) {
    if (plan.requires.includes(bin)) {
      const v = probe(bin, ['-version']);
      rows.push({ tool: bin, found: v?.slice(0, 40) ?? null, ok: !!v, need: plan.groups.filter((g) => g === 'scroll-video' || g === 'scroll-world').map((g) => (g === 'scroll-video' ? 'oil-motion' : 'scroll-world')).join(', ') });
    }
  }
  if (plan.requires.includes('higgsfield')) {
    const v = probe('higgsfield');
    const users = [plan.groups.includes('scroll-world') ? 'scroll-world (the scene stills)' : null, plan.groups.includes('higgsfield') ? 'the higgsfield-* skills' : null].filter(Boolean).join('; ');
    rows.push({ tool: 'higgsfield', found: v, ok: !!v, need: `${users} (npm i -g @higgsfield/cli)` });
  }
  if (plan.requires.some((r) => r.startsWith('blender'))) {
    const found = findBlender();
    const m = found?.match(/(\d+)\.(\d+)/);
    rows.push({ tool: 'blender', found, ok: !!m && (Number(m[1]) > 5 || (Number(m[1]) === 5 && Number(m[2]) >= 2)), need: '5.2 LTS+ (the blender-* skills)' });
  }
  const notes = [];
  if (plan.groups.includes('higgsfield')) notes.push('Higgsfield generates with the user\'s own account and credits: the user runs `higgsfield auth login` and `higgsfield workspace set <id>` themselves. Its skills install the CLI with a curl script when it is missing; the kit does not, the user installs it with npm.');
  if (plan.groups.includes('higgsfield')) notes.push('higgsfield-faceless-video also needs ffmpeg and ffprobe, and faster-whisper in Python for subtitles; higgsfield-brandkit needs ImageMagick, rsvg-convert and LibreOffice only for logo export and the PDF or PPTX brandbook. The skills check these before the stage that needs them.');
  if (plan.groups.includes('3d')) notes.push('The blender-* skills run Blender in the background from the command line; no MCP server is needed. A live 3D object needs a WebGL 2 browser.');
  if (plan.groups.includes('3d')) notes.push('blender-to-web is MIT: keep its licence notice with any of its code that ships in a client site.');
  if (plan.groups.includes('threejs')) notes.push('site-check needs `pip install playwright pillow` and `python3 -m playwright install chromium webkit`; the user runs them. The Three.js skills need no Blender, only a WebGL 2 browser. Moh4696/open-3d-skills and cloudai-x/threejs-skills are MIT: keep the licence notice with any of their code that ships.');
  if (plan.groups.includes('lead-taste')) notes.push('design-taste-frontend checks pages in Chrome, Edge or Chromium: one must be installed.');
  if (plan.groups.includes('scroll-video')) notes.push('oil-motion generates keyframes and video through ZenMux; the user enters that key themselves. Existing footage needs no key.');
  if (plan.groups.includes('scroll-world')) notes.push('scroll-world generates paid stills on Higgsfield and the video chain on Monid by default (about 27 USD for six scenes at 1080p). The user installs both CLIs and signs in themselves (higgsfield auth login, a Monid key); it shows its estimate before generating. It does not use Blender.');
  if (plan.groups.includes('video')) notes.push('HyperFrames asks before sending a usage note; HeyGen is only needed for avatars, voice and generated video.');
  return { ok: rows.every((r) => r.ok), rows, notes };
}

function frontmatter(file) {
  const text = readFileSync(file, 'utf8');
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!block) return {};
  const out = {};
  const lines = block[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^([A-Za-z-]+):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (/^[>|][+-]?$/.test(value) || value === '') {
      const parts = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) parts.push(lines[++i].trim());
      value = parts.join(' ');
    }
    out[m[1]] = value.replace(/^["']|["']$/g, '');
  }
  return out;
}

function inventory() {
  const dir = join(project, '.claude', 'skills');
  if (!existsSync(dir)) return [];
  const group = {};
  for (const [g, def] of Object.entries(MANIFEST.groups)) for (const s of def.skills) group[s.name] = g;
  return readdirSync(dir)
    .filter((name) => existsSync(join(dir, name, 'SKILL.md')))
    .map((name) => {
      const fm = frontmatter(join(dir, name, 'SKILL.md'));
      return {
        name,
        group: group[name] ?? 'not in manifest',
        invoked: fm['disable-model-invocation'] === 'true' ? 'by the user only' : 'by the agent or the user',
        description: (fm.description ?? '').replace(/\s+/g, ' ').slice(0, 220),
      };
    });
}

const NEEDS = { '3d-direction': '3d', '3d-styles': '3d' };

const LEAD_FOLDER = { 'lead-taste': 'design-taste-frontend', 'lead-awwwards': 'awwwards' };

function fingerprints(names) {
  const out = {};
  for (const name of names) {
    const file = join(project, '.claude', 'skills', name, 'SKILL.md');
    if (existsSync(file)) out[name] = createHash('sha1').update(readFileSync(file)).digest('hex');
  }
  return out;
}

function writeLock(kit) {
  const sources = {};
  for (const source of manifestSources().sort()) {
    const was = LOCK.sources[source];
    if (onlyNew && was) {
      sources[source] = was;
      console.log(`${source.padEnd(28)} kept (--new)`);
      continue;
    }
    sources[source] = head(source);
    console.log(`${source.padEnd(28)} ${was === sources[source] ? 'unchanged' : `${was ? was.slice(0, 7) : 'new'} -> ${sources[source].slice(0, 7)}`}`);
  }
  if (dryRun) return console.log('\ndry run: skills.lock.json was not written.');
  writeFileSync(LOCK_PATH, JSON.stringify({ kit, lockedAt: new Date().toISOString().slice(0, 10), sources }, null, 2) + '\n');
  if (existsSync(PLUGIN_PATH)) {
    const plugin = JSON.parse(readFileSync(PLUGIN_PATH, 'utf8'));
    writeFileSync(PLUGIN_PATH, JSON.stringify({ ...plugin, version: kit }, null, 2) + '\n');
  }
  console.log(`\nlanding: kit ${kit}, ${Object.keys(sources).length} sources locked.`);
}

// For each first-parent commit of origin/main where plugin.json's version changed, publish a GitHub
// release v<version> at that commit, with that version's CHANGELOG.md section as its notes, unless
// the release exists. gh creates the tag too, lightweight, so GitHub shows the merge commit's
// signature (Verified). A tag that exists is kept and the release goes on it. Only origin/main counts,
// so a release that has not been merged is not published. Without gh, only the tags are pushed.
function tagReleases() {
  const repo = join(HERE, '..', '..', '..');
  const git = (args, quiet = false) => {
    const r = spawnSync('git', args, { cwd: repo, encoding: 'utf8' });
    if (r.status !== 0 && !quiet) fail(`git ${args.join(' ')}: ${(r.stderr || r.stdout).trim()}`);
    return r.status === 0 ? r.stdout.trim() : undefined;
  };
  // fetch and push reach the remote: they keep the terminal so ssh can ask for a key's passphrase.
  const remote = (args) => {
    const r = spawnSync('git', args, { cwd: repo, stdio: 'inherit' });
    if (r.status !== 0) fail(`git ${args.join(' ')} failed. With an SSH key that has a passphrase, load it first: eval "$(ssh-agent -s)" && ssh-add`);
  };
  // The post-merge hook passes --no-fetch: the pull has just fetched origin/main.
  if (!flag('no-fetch')) remote(['fetch', '--quiet', 'origin', 'main', '--tags']);

  const hasGh = spawnSync('gh', ['--version'], { encoding: 'utf8' }).status === 0;
  let releases;
  if (hasGh) {
    const r = spawnSync('gh', ['api', 'repos/{owner}/{repo}/releases?per_page=100', '--paginate', '--jq', '.[].tag_name'], { cwd: repo, encoding: 'utf8' });
    if (r.status !== 0) fail(`gh api releases: ${(r.stderr || r.stdout).trim()} (run "gh auth login" first)`);
    releases = new Set(r.stdout.split('\n').filter(Boolean));
  } else console.log('gh not found: pushing tags only. Install gh (and run "gh auth login") to publish releases with notes.');

  const changelog = existsSync(join(repo, 'CHANGELOG.md')) ? readFileSync(join(repo, 'CHANGELOG.md'), 'utf8') : '';
  const notesFor = (version) => {
    const start = changelog.indexOf(`## [${version}]`);
    if (start < 0) return `Release ${version}.`;
    const body = changelog.slice(changelog.indexOf('\n', start) + 1);
    const end = body.search(/^## \[/m);
    return (end < 0 ? body : body.slice(0, end)).trim() || `Release ${version}.`;
  };

  const plugin = '.claude-plugin/plugin.json';
  const commits = git(['rev-list', '--first-parent', '--reverse', 'origin/main', '--', plugin]).split('\n').filter(Boolean);
  const versions = [];
  for (const commit of commits) {
    const { version } = JSON.parse(git(['show', `${commit}:${plugin}`]));
    if (versions.at(-1)?.version !== version) versions.push({ version, commit });
  }
  const newest = versions.at(-1)?.version;
  const pushed = [];
  const failed = [];
  let done = 0;
  for (const { version, commit } of versions) {
    const tag = `v${version}`;
    const at = git(['rev-parse', '-q', '--verify', `refs/tags/${tag}^{commit}`], true);
    if (hasGh ? releases.has(tag) : at) {
      console.log(`${tag} already has its ${hasGh ? 'release' : 'tag'}`);
      continue;
    }
    console.log(`${tag} -> ${commit.slice(0, 7)} ${git(['show', '-s', '--format=%s', commit])}${at ? ' (tag exists)' : ''}`);
    done++;
    if (dryRun) continue;
    if (!hasGh) {
      git(['tag', tag, commit]);
      pushed.push(tag);
      continue;
    }
    const dir = mkdtempSync(join(tmpdir(), 'landing-notes-'));
    const notes = join(dir, 'notes.md');
    writeFileSync(notes, notesFor(version) + '\n');
    const args = ['release', 'create', tag, '--title', tag, '--notes-file', notes, `--latest=${version === newest}`];
    args.push(...(at ? ['--verify-tag'] : ['--target', commit]));
    const r = spawnSync('gh', args, { cwd: repo, stdio: 'inherit' });
    rmSync(dir, { recursive: true, force: true });
    // One failed release (one already there as a draft, say) does not stop the others.
    if (r.status !== 0) failed.push(tag);
  }
  if (pushed.length) remote(['push', 'origin', ...pushed.map((t) => `refs/tags/${t}`)]);
  if (!done) console.log(`every version on origin/main has its ${hasGh ? 'release' : 'tag'}`);
  if (failed.length) fail(`gh release create failed for ${failed.join(', ')}; see the error above each one. A release that is a draft on GitHub counts as existing: publish or delete it there.`);
}

function bump(version, part) {
  const [major, minor, patch] = version.split('.').map(Number);
  if (part === 'major') return `${major + 1}.0.0`;
  if (part === 'minor') return `${major}.${minor + 1}.0`;
  if (part === 'patch') return `${major}.${minor}.${patch + 1}`;
  return fail(`release takes patch, minor or major (got "${part}").`);
}

function install(groups) {
  if (existsSync(PLUGIN_PATH) && JSON.parse(readFileSync(PLUGIN_PATH, 'utf8')).version !== LOCK.kit) {
    fail('plugin.json and skills.lock.json disagree on the kit version. Run "landing.mjs release".');
  }
  const plan = buildPlan(groups);
  for (const [group, folder] of Object.entries(LEAD_FOLDER)) {
    if (!groups.includes(group) && existsSync(join(project, '.claude', 'skills', folder))) {
      fail(`the other lead is installed (.claude/skills/${folder}). A project has one lead: remove that folder first.`);
    }
  }
  const before = fingerprints(plan.skills);
  const failed = plan.commands.filter((cmd) => run(cmd) !== 0).map((cmd) => cmd.join(' '));
  const absent = [];
  for (const part of plan.libraries) {
    try {
      absent.push(...installLibraryPart(part));
    } catch (err) {
      failed.push(`library ${part.folder}/${part.into} from ${part.source}@${part.commit.slice(0, 7)}: ${err.message}`);
    }
  }
  if (dryRun) return console.log('\ndry run: nothing was installed.');
  const libraries = {};
  for (const folder of [...new Set(plan.libraries.map((p) => p.folder))]) {
    const parts = plan.libraries.filter((p) => p.folder === folder);
    libraries[folder] = { path: `${LIBRARY_ROOT.split(sep).join('/')}/${folder}`, skills: writeLibraryIndex(folder, parts) };
  }
  const missing = [
    ...plan.skills.filter((name) => !existsSync(join(project, '.claude', 'skills', name, 'SKILL.md'))),
    ...absent,
    ...Object.entries(libraries).filter(([, l]) => !l.skills).map(([folder]) => `library ${folder} (no SKILL.md)`),
  ];
  mkdirSync(dirname(statePath), { recursive: true });
  const previous = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : {};
  const impeccableFile = join(project, '.claude', 'skills', 'impeccable', 'SKILL.md');
  const impeccable = plan.skills.includes('impeccable') && existsSync(impeccableFile) ? frontmatter(impeccableFile).version ?? 'unknown' : undefined;
  writeFileSync(statePath, JSON.stringify({ ...previous, kit: plan.kit, mode: plan.mode, groups: plan.groups, skills: plan.skills, libraries, sources: plan.sources, impeccable, missing, installedAt: new Date().toISOString() }, null, 2) + '\n');
  const after = fingerprints(plan.skills);
  const added = plan.skills.filter((n) => after[n] && !before[n]);
  const changed = plan.skills.filter((n) => before[n] && after[n] && before[n] !== after[n]);
  console.log(`\nlanding: kit ${plan.kit}, ${plan.mode === 'latest' ? 'newest commits (--latest)' : `commits locked ${LOCK.lockedAt ?? 'never'}`}`);
  const skillsMissing = missing.filter((m) => plan.skills.includes(m)).length;
  console.log(`landing: ${plan.skills.length - skillsMissing}/${plan.skills.length} skills in .claude/skills`);
  for (const [folder, l] of Object.entries(libraries)) console.log(`landing: library ${folder}: ${l.skills} skills in ${l.path} (read only by its agent)`);
  const moved = Object.entries(plan.sources).filter(([s, sha]) => previous.sources?.[s] && previous.sources[s] !== sha);
  for (const [s, sha] of moved) console.log(`landing: ${s}: ${previous.sources[s].slice(0, 7)} -> ${sha.slice(0, 7)}`);
  if (previous.sources && !moved.length) console.log('landing: no source moved. Newer skills come with a newer kit, or with --latest.');
  if (impeccable) console.log(`landing: impeccable ${impeccable} (always its newest; it cannot be locked)`);
  console.log(`landing: new: ${added.join(', ') || 'none'}`);
  console.log(`landing: SKILL.md changed: ${changed.join(', ') || 'none'}`);
  if (failed.length) console.error(`landing: these commands failed:\n  ${failed.join('\n  ')}`);
  if (missing.length) console.error(`landing: not installed: ${missing.join(', ')}`);
  if (failed.length || missing.length) process.exit(1);
}

switch (command) {
  case 'groups':
    for (const [name, def] of Object.entries(MANIFEST.groups)) {
      const lib = def.library ? `library ${def.library.folder}: ${def.library.parts.map((p) => p.source).join(', ')}` : '';
      const what = [def.skills.map((s) => s.name).join(', '), lib].filter(Boolean).join('; ') || '(agents only)';
      console.log(`${name.padEnd(15)} ${def.mode.padEnd(11)} ${what}\n${' '.repeat(27)} ${def.why}`);
    }
    break;
  case 'plan':
    console.log(JSON.stringify(buildPlan(resolveGroups(option('groups'))), null, 2));
    break;
  case 'preflight': {
    const report = preflight(buildPlan(resolveGroups(option('groups'))));
    console.log(JSON.stringify(report, null, 2));
    break;
  }
  case 'install':
    install(resolveGroups(option('groups')));
    break;
  case 'update': {
    if (!existsSync(statePath)) fail(`no ${statePath}: run landing-init in this project first.`);
    install(resolveGroups(JSON.parse(readFileSync(statePath, 'utf8')).groups.join(',')));
    break;
  }
  case 'version':
    console.log(`kit ${LOCK.kit}, locked ${LOCK.lockedAt ?? 'never'}`);
    for (const [source, sha] of Object.entries(LOCK.sources)) console.log(`${source.padEnd(28)} ${sha}`);
    break;
  case 'lock':
    writeLock(LOCK.kit);
    break;
  case 'release': {
    const kit = bump(LOCK.kit, argv[1] && !argv[1].startsWith('--') ? argv[1] : 'patch');
    writeLock(kit);
    if (!dryRun) console.log(`Next: add ${kit} to CHANGELOG.md, then git commit -am "Release ${kit}" and merge it into main; pulling main tags v${kit} (post-merge hook, or landing.mjs tag)`);
    break;
  }
  case 'tag':
    tagReleases();
    break;
  case 'inventory': {
    const rows = inventory();
    if (flag('json')) console.log(JSON.stringify(rows, null, 2));
    else {
      console.log('| Skill | Group | Invoked | What it is for |\n|---|---|---|---|');
      for (const r of rows) console.log(`| \`${r.name}\` | ${r.group} | ${r.invoked} | ${r.description.replace(/\|/g, '/')} |`);
      const libs = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')).libraries ?? {} : {};
      for (const [folder, l] of Object.entries(libs)) console.log(`\nLibrary \`${folder}\`: ${l.skills} skills in \`${l.path}/\`, index \`${l.path}/INDEX.md\`. Read only by its agent; not loaded as skills.`);
    }
    break;
  }
  default:
    fail('usage: landing.mjs <groups|plan|preflight|install|update|inventory|version|lock|release|tag> [--groups a,b] [--dir <project>] [--dry-run] [--latest] [--new]');
}
