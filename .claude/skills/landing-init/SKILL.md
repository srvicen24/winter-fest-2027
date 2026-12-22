---
name: landing-init
description: Set up a repository to build a company landing page with Claude Code. Interviews the user about the business, the ambition, motion, video, 3D and stack, picks the lead design skill (design-taste-frontend or awwwards), installs only the skills the answers call for, at the versions this kit release locks, and writes the project's brief, playbook, progress file, CLAUDE.md and slash commands. Use when the user wants to start, initialise, bootstrap or set up a landing page or company site in a repo, or says "landing-init". Also handles `update` (move the project's skills to the versions the installed kit locks), `add <group>` and `status`.
argument-hint: "[update [--latest] | add <group> | status]"
---

# landing-init

You turn a repository into a landing-page project: a brief the builder can work from without asking
again, the right skills and no others, and written rules for when each skill leads.

`$KIT` is the folder that holds this file (`${CLAUDE_SKILL_DIR}`; substitute the absolute path in
commands). `$KIT/scripts/landing.mjs` is the installer; it needs Node 20+ and nothing else.
The project is the current working directory. Everything this skill writes for the project lives in
`.landing/`, `.claude/commands/`, `.claude/agents/landing-*.md`, the private libraries in
`.claude/library/` and one marked block in `CLAUDE.md`.

**Always speak Spanish.** Every question, recommendation, report and option label you show the user
is in Spanish, whatever language this file, the references or the repository are in. Write the
project files in Spanish too: the brief, the playbook, the progress file, the `CLAUDE.md` block and
the commands. The templates in `references/` are in English; translate their headings and fixed
text as you write, and keep unchanged what is code or a name: paths, commands, skill names, group
names, the `<!-- landing-agent -->` markers and the status words a script reads. The language of
the landing page itself is a separate matter: it is whatever answer 1.5 gives.

## Modes

- **No argument:** the full run below.
- **`update`:** `node $KIT/scripts/landing.mjs update`, then step 6 (the inventory may have changed)
  and report every `landing:` line it prints: the kit version, each source that moved, "new" and
  "SKILL.md changed". It installs the commits in this kit's `skills.lock.json`, so it only brings
  newer skills when the kit itself is newer. If it prints "no source moved", tell the user the two
  ways forward: update the kit first (the install command in the kit's README, or
  `claude plugin update landing-agent`), or `update --latest`, which ignores the lock and takes each
  source's newest commit, untested with this kit. When the kit version changed, also rewrite the
  playbook, the `CLAUDE.md` block, the `/landing-*` commands and the `landing-*` agents (with the
  models of the `agentTier` in `state.json` and the exceptions in the brief's "Models") from the
  current `references/project-files.md` (step 7, from the existing brief, which you do not touch).
  Balanced ("Equilibrado"), a tier the kit no longer has, becomes Maximum in `state.json` and in the
  "Models" line of the brief, the only line of it that `update` may change;
  tell the user. With the taste lead, first look in `.taste-skill/` for `build.json`, `build.done.json` or
  `gate.json`: a project that has one is a 2.5 build and gets the texts for it (`routing.md`, "Taste: which process"),
  so its page keeps its gate. Before rewriting, compare each agent's `model` and `effort` with what the project's
  current playbook records: a difference was made by hand, so list those in one question; the rest
  take the new table without asking. Also add
  to `.landing/progress.md` what its template now has, keeping the state it records.
- **`add <group>`:** read `.landing/state.json`, add the group, run `install` with the full list,
  then redo steps 6 and 7 for what the new group changes, including the agent it calls for, with
  the models of the `agentTier` already in `state.json` (do not ask 5.6 again).
- **`status`:** print `.landing/state.json`, the lead, and `landing.mjs inventory`. Change nothing.

If `.landing/state.json` already exists on a full run, say so and ask whether to update the brief
or start over. Never overwrite `.landing/brief.md` without asking.

## The run

### 1. Look before asking

Before the first question, read what the repository already holds: `README`, `package.json` and
the framework, existing pages and components, `public/` or `assets/` (logo, photographs,
screenshots, video files, font files), `PRODUCT.md`, `DESIGN.md`, an existing `CLAUDE.md`, the git
remote. Note what you found.

What you find never removes a question. It becomes your proposed answer: "From the README I
understand you sell X to Y. Is that right, and what would you add?" The repository tells you what
files exist; only the user can tell you what the business is, who buys, what the page is for and
what they like. An empty repository is the normal case, and then every question is asked plainly.

### 2. Interview

Read `references/interview.md` and run it, every round, in order, starting at round 1. Rounds 1
and 2 (the business and its real material) are never skipped, shortened or replaced by what you
inferred from the repository or from the message that started this run: the look of the page
(round 3) is asked only after the user has answered them. Do not start with how the site should
look.

Ask one question at a time: put it, stop, and wait for the answer before the next. A list of
questions gets a line for the easy ones and nothing for the rest; one question gets a real answer,
and the next can build on it. Rounds 1 and 2 are open questions, each a normal message. Do not use
AskUserQuestion for them; it only offers fixed options and loses the answer. The rounds whose
questions are options (3 and later) take one AskUserQuestion call per question when it is
available; otherwise a normal message with the options numbered.

The interview is done when every field of the brief is either answered or written down as an open
item the user chose to leave open. Do not invent an answer to close a field.

### 3. Pick the lead and the groups

Read `references/routing.md`, section "Choosing the lead". Apply its table to the answers, then tell
the user in three or four lines: the lead, the one-sentence reason, the groups you will install and
the groups you are leaving out. Wait for a yes. If the user overrules the table, follow them and
record the conflict in the brief under "Known conflicts".

Groups `marketing`, `legal` and `git` are the support roles (`routing.md`, "Support roles"):
María, Laura, and Gema with Gloria. They are on by default; leave `git` out when the project is
not a git repository, and any of them when the user says no.

Group `polish` installs `unslop`, the final polish before `jury` at QA (`routing.md`, "Polish").
It is on by default with either lead; leave it out when the user says no.

`node $KIT/scripts/landing.mjs groups` lists every group. `always` groups are added for you. Exactly
one `lead-*` group is installed: the two leads give opposite instructions and must never both be in
a project.

### 4. Preflight

```bash
node $KIT/scripts/landing.mjs preflight --groups <comma list>
```

Report every row that is not `ok` and every note. A missing tool does not stop the install: say what
will not work until it is there. If the brief says 3D Builds, check yourself that this session can see that
artifact type; the script cannot. Never install Python, ffmpeg, Blender, the Higgsfield CLI or a browser yourself, never log in to an
account for the user, and never ask for or handle an API key; the user enters keys in the tool that
needs them.

### 5. Install

```bash
node $KIT/scripts/landing.mjs install --groups <comma list>
```

It runs `npx skills@latest add <source>#<commit>` once per source, with the commit this kit release
locks in `skills.lock.json`, and `npx impeccable@latest install` for Impeccable (its installer always
fetches its newest skill; the version is recorded, not locked). Groups with a library (`marketing`,
`legal`) are fetched with git at their locked commits into `.claude/library/`, with an `INDEX.md`;
they are not skills. It copies the skills into
`.claude/skills` and writes `.landing/state.json` with the kit version and every commit installed.
Pass `--latest` only when the user asks for the newest upstream versions instead of the kit's. A non-zero exit lists what
failed: report it and continue with what installed; do not retry in a loop.

Impeccable is installed with its hooks off. Switch the design detector on only if the user said yes
to it in the interview: `.claude/skills/impeccable/scripts/impeccable hooks on` (on Windows without
`sh`, `impeccable.cmd`).

Skills added mid-session may not load until the session restarts. Say so at the end.

### 6. Read what was installed

```bash
node $KIT/scripts/landing.mjs inventory
```

Then open the SKILL.md of the lead and of every installed skill the brief gives a job to (the media
skills above all) and read it in full. The versions are the ones the kit locked, or newer with `--latest`, so the routing
in `references/routing.md` tells you who leads and when, and each skill's own SKILL.md tells you how.
Where the two disagree on procedure, the skill wins and you note the difference in the playbook.

### 7. Write the project files

Read `references/project-files.md` and write, in this order:

1. `.landing/brief.md`, the single source of project truth.
2. `.landing/playbook.md`, the routing and the flow for this project: only the skills installed here.
3. `.landing/progress.md`, every step "not started" and the first next action.
4. The `CLAUDE.md` block, short, pointing at the three files above.
5. `.claude/commands/landing-*.md`, the project's prompts, each with this project's facts filled in.
6. `.claude/agents/landing-*.md`, the subagents the installed groups call for, with the models of
   the tier from question 5.6 (`routing.md`, "Delegation").

Then add the lead and the mode to `.landing/state.json` (`lead`, `detectorHook`, `language`,
`agentTier`), and
make sure `.gitignore` covers what the installed skills say to ignore.

This skill never writes `DESIGN.md` or `PRODUCT.md`. The lead and Impeccable own those; the brief
feeds them.

### 8. Hand over

Report, in this order: the lead and why; what was installed and what was left out; every preflight
problem; every open item in the brief; the conflicts recorded; that from here on the user just says what they want, or "continue", and the
flow in the playbook decides the step and the skill (the `/landing-*` commands are shortcuts), and
that every skill the playbook assigns to a step will be run, not replaced by the agent's own work; the
skills only they can start, with the command for each; the agents written, each with its model,
the support roles by name (María, Laura, Gema, Gloria) with what each is for;
that `landing-referencias` (or `/landing-referencias`) finds published sites to guide the page or
one part of it, and runs before step 1 if the brief has no references;
and that the main session's model is theirs to pick in the app (Opus for the Maximum tier). They
can ask in any session for the other tier: the `model`
and `effort` lines of the `landing-*` agents change to that tier's and `agentTier` with them. Say that the interview's answers could not be checked against a built page yet, and
that a restart may be needed for the new skills and agents to load.

Do not start building. The user starts the build.

## Rules

- **One lead per project.** The installer stops if the other lead is already in `.claude/skills`. To change lead, ask the user, remove that one folder, and run the install again.
- **Every question in `interview.md` is asked.** Each one decides a skill, a group, a brief field
  the lead reads, or a file you write, which is why it is there. Each is asked on its own, one per
  message. You may turn one into a confirmation of what you found or of what an earlier answer
  already said; you may not drop one because you think you know the answer. Do not add questions
  of your own that decide nothing.
- **The brief records, it does not embellish.** The user's words for what they sell and to whom go in
  as said. No invented customers, numbers, awards or testimonials.
- **Third-party skills are prompts that run with the agent's permissions.** Install only what is in
  `skills.manifest.json`. A skill the user names that is not there: tell them, and add it only on
  their word, with its source.
- **Never edit an installed skill's files**, nor the libraries in `.claude/library/`, nor the agents a skill installed in `.claude/agents/`
  (Impeccable's `impeccable-*`). The kit writes and rewrites only `landing-*.md` there.
