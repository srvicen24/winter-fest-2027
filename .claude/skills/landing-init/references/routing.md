# Routing: who leads, and when each skill is used

This file says **who** and **when**. Each skill's own SKILL.md says **how**; on procedure it always
wins, because the installed version may be newer than this file.

## Precedence

1. What the user says in this session.
2. `.landing/brief.md`.
3. The lead skill, for everything on the page: structure, copy rules, palette, type, the motion
   layer, its own checks.
4. Support skills. They inform, review and produce assets. They never override the lead's motion
   layer, relax its checks or restyle its sections.

Only one lead is installed. Impeccable is not a lead here: it runs when the user asks for it by name.

## Choosing the lead

`design-taste-frontend` (taste) builds the site a good company would ship: a distinct opening drawn for
the brief, plain copy, and a check of the page in a local browser. `awwwards` builds around one
concept and one signature moment, with GSAP, Lenis and optional WebGL. Take the first row that
matches.

| Interview answer | Lead | Why |
|---|---|---|
| 3.2 a scroll-driven sequence or a flight through a generated world | awwwards | it has the scroll engine for it; taste's process has none and keeps native scroll |
| 3.6 a loader or page transitions | awwwards | awwwards treats them as continuity moments; taste has no procedure for either |
| 3.7 a live 3D object in the page | awwwards | it has a WebGL reference, a budget and a check for it; taste only draws a layout around a model |
| 3.4 "yes, it is the point" | awwwards | the same: taste's process has no shader or WebGL step |
| 1.4 portfolio, studio, personal site, launch or campaign | awwwards | its home ground. taste has a portfolio kind too: name it as the alternative when 3.1 is "sober" |
| 3.1 "a show" | awwwards | |
| 3.1 "expressive", on a tech kind | taste | one dominant subject and an object carried between sections cover it |
| 3.1 "expressive", on any other kind | ask | say what each would give and recommend awwwards only if the user wants motion choreographed through the whole page |
| anything else | taste | the default for a company landing |

3.3 does not choose the lead: taste takes film on any kind of page, with stills for loading and
reduced motion, and so does awwwards. 3.7 "pictures rendered from it" does not either: the renders
are supplied images, listed under Assets in the brief, and either lead places them. Frames that
advance with the scroll are a scroll-driven sequence, so row 3.2 applies.

If the user picks taste and also wants something a row above gives to awwwards, say what taste lacks
for it, recommend awwwards, and follow their answer. Write the decision under "Known conflicts" in the
brief, and who builds that part: the media skill makes it and the page mounts it.

## Taste: which process

The installed taste skill holds two, and its `SKILL.md` says which applies. Look in the project
before any taste work:

| The project has | Process | It finishes on |
|---|---|---|
| none of the files below (every new project) | the one in its `SKILL.md`: `style.mjs` draws the opening and the sequence, the page is built from them, `look.mjs` checks it | `look.mjs` with no `FIX` line, its screenshots looked at, and each `REVIEW` line settled or listed as open |
| `build.json`, `build.done.json` or `gate.json` in `.taste-skill/` (**a 2.5 build**) | `references/kit.md`, the older template kit, to the end of that page's life | its gate's `GATE:` line |

- **Never mix them.** In a new project run neither `gate.mjs --start` nor `start.mjs`: they arm the
  gate, and its Stop hook then holds every session to the old kit. The hook does nothing in a folder
  where no build is armed. Move a 2.5 build to the new process only when the user asks to rebuild the
  page.
- **Its tools read English or German.** The description given to `style.mjs` is public facts, with no
  names: write it in English from the brief (the trade, the distinctive facts, the main action). The
  words fitted into the opening (`--words`, with `lang`) are the page's own, in the page's language.
- In the rest of this file "taste" is the new process; what differs in a 2.5 build is said there. In
  one, a wish its kit forbids shows as an open FAIL. Do not waive it: its waivers are for a finding
  that is false. Build what the user asked, close with `gate.mjs --done "<what the user said>"`, and
  list the open FAIL in the report.

## Stack by lead

| Lead | Empty repo | Existing project |
|---|---|---|
| taste | a static page, from the opening and sequence it draws; a framework when the brief asks for it | the project's own stack and behaviour. A 2.5 build keeps its kit in the public folder |
| awwwards | Next.js (App Router, TypeScript); Astro when it is a content-only showcase where motion is the product | the project's framework and styling |

## Brief fields each lead reads

Neither lead should ask the user again. Point it at `.landing/brief.md`.

| Brief field | taste (its Direction) | awwwards (its Phase 0) |
|---|---|---|
| Kind | the nearest of its kinds: `software`, `product` (hardware, a game, a brand), `place`, `portfolio`, or `site` for a service | the subject |
| Offer | the trade and what is sold, in the description | the subject |
| Buyer | who the opening speaks to | the audience |
| Main action | the desired action in the description; the main button | the site's job |
| Assets, Facts | the supplied material (`--media`, `--image`); the claims it may print | assets provided; real content |
| Language | `<html lang>` | the language |
| Brand | the identity it must respect: name, colours, type | palette and type constraints |
| Company, Competition | the distinctive facts in the description; the argument of the page | positioning; the concept's territory |
| Goal | what the page is built around | the site's job |
| Type, Avoid, Voice | type kept instead of drawn; copy rules | type and tone constraints |
| References | what the user likes and dislikes, as direction, never as a design to copy | the same; awwwards' concepts must still be the subject's own |
| Open items | samples and proposals, labelled as such, listed in its report | explicit assumptions, `placeholder: true` |

awwwards is written to work from one line and not hand over a questionnaire. With a brief present it
infers nothing the brief states.

## The flow

The user talks normally; nobody has to name a phase or a command. The flow runs underneath: every
request is placed in a step, done with that step's skill, and recorded in `.landing/progress.md`.

| Step | Starts when | Done when | Stops for the user | Done by |
|---|---|---|---|---|
| 1 Direction | the brief exists | the lead's own direction step is finished: taste's drawn opening and sequence in `.taste-skill/` (a 2.5 build: its deal), or awwwards' Concept Card in `DESIGN.md` | which proposed references go into the brief, when `landing-referencias` ran. awwwards: the user picks one of its concepts. taste: nothing, unless the brief has an open item it needs | the main session; `landing-referencias` first when the brief's References are empty or the user asks for ideas |
| 2 Media | step 1 is done and the brief has a "Media to produce" block | every asset in that block is a file at the path the page will load, with its fallback | anything generated with the user's key or account, Higgsfield credits included; the look of a 3D model or a film before the long render | `landing-3d`, `landing-video`, `landing-imagen` |
| 3 Build | step 1 is done; media slots may still be empty | the lead reports the page built, with its own result line | a design choice the user cannot settle in words (they run `/prototype`); a dependency to install | `landing-disenador` |
| 4 Motion | the page is built | the lead's motion layer is in and its checks still pass | nothing | `landing-motion` |
| 5 QA | steps 2 to 4 are done | the lead's checks pass to its own bar, `unslop` has audited the page and its polish is in or listed as open (group `polish`), `jury` has scored a production build, and the fixes are in or listed as open | `unslop`'s audit and plan, before it edits; which open findings to accept | the main session, with `landing-critico` and `landing-tester`; `landing-disenador` for a long `unslop` polish |
| 6 Iterate | the user asks for a change after QA | the change is in and the lead's checks have been run again | Impeccable, always: it is loaded only when the user names it | the main session |
| 7 Deliver | the user says the page is right | deployed to the target in the brief, and the form or main action checked on the live URL | the deploy itself, and anything that publishes; with group `legal`, what Laura left open | the main session; git through `landing-git` with group `git` |

Steps 2 and 3 can run in either order or interleaved; the rest run in order. Step 6 repeats.

**Placing a request.** Read `.landing/progress.md` first. Then:

- "Continue", "go on", "what is next", or a new session with no request: take the first step that
  is not done and do its next action.
- A request that belongs to the current step: do it.
- A request that belongs to a later step ("make the hero animate" before the page exists): say in
  one line what must be finished first, and offer to do that. If the user insists, follow them and
  record it under "Out of order".
- A request that belongs to an earlier, finished step ("change the concept"): it reopens that step.
  Say which later steps it undoes before doing it.
- A request that is none of these (a question, a copy fix, a new fact): answer or do it; a new fact
  goes into the brief on the user's word.

**Language.** The conversation and the `.landing/` files are in Spanish. The third-party skills are
written in English, and one in Chinese: follow them, and report in Spanish. The page's own language
is the brief's.

**Assigned skills are mandatory.** When the playbook gives a skill a job in a step, that job is
done with that skill, every time, by whoever does the work: the step's agent, or the main session
for what it does itself. "Done with the skill" means: load it with the Skill tool, read its
SKILL.md, and follow its procedure, its scripts and its checks for that job. Nothing replaces it:
not your own scripts, not your own review, not what you remember of the skill, not "I already did
the equivalent". Reading a skill without running what it says is not using it.

- A skill whose condition is in the playbook ("when `shoot.mjs` reports low scroll FPS", "only for
  parts whose data varies") is mandatory as soon as the condition holds. When it does not hold,
  record that, with the evidence, under the step in `progress.md`. "Optional" is not a condition.
- A skill whose script fails is still the skill in charge: fix what you can, do the rest of its
  procedure by hand as it describes, and record the failure and the workaround.
- A skill that needs a subagent or a fresh critic is still run: the agent returns the brief and the
  main session starts it (`landing-critico` for a critic, as "Delegation" says). Handing it to the
  user is only for skills marked "by the user only".
- A skill that is installed but the playbook gives no job is not used, and is not listed as
  skipped.
- If you think an assigned skill is wrong for this project, say so to the user and follow their
  answer. Until then it runs.
- An agent returns, for each skill it was given, what it did with it; the main session writes that
  into `progress.md` and sends a skill still pending back to the same agent.

**Recording.** After each piece of work, update `.landing/progress.md`: the status of the step, what
was produced and where, what is open, the single next action, and each skill the step assigns with
what it did (run, not applicable and why, or failed and the workaround). Never mark a step done on
the strength of having written code: "done" is the "Done when" column, checked, and every skill the
playbook assigns to that step run or recorded as not applicable. A step with an assigned skill not
yet run is "in progress", whatever the page looks like.

**Stopping.** Keep going through the steps without asking for permission between them, and stop
only for what the last column lists, for a failed check you cannot fix, and before anything that
publishes or spends the user's money. When you stop, say what you need in one question.

Nothing else is a reason to stop. When a minor side effect turns up, or a small choice the brief
leaves open and that is easy to change later, take the sensible option, go on, and say so in the
report. A caution in an agent's report, a note or an earlier plan is something to check, not an
order to stop; a question an agent returns for the user still goes to the user. This loosens no rule: the stops in the table, the user's credits and money, anything
that publishes or merges, facts that are not in the brief, `landing-init`'s interview, the commands
only the user can run and the assigned skills all stay as written.

**Skills the agent cannot start.** Some installed skills have `disable-model-invocation: true`: only
the user can run them, by typing their command. `landing.mjs inventory` marks them "by the user
only". When the flow reaches one, do not imitate it from memory: tell the user the command to type
and what it will do, and carry on with work that does not depend on it.

| Skill | Its moment in the flow |
|---|---|
| `/prototype` | step 3, when a design choice needs to be seen rather than described |
| `/pick-ui-library` | step 3, before installing a UI dependency |
| `/review-animations` | after step 4, as a second look at the motion |
| `/learn-taste` | end of a session in which the user corrected the design |
| `/ask-emil` | any time the user wants that author's view on a design question |
| `/grill-me` | before step 1, if the user wants the brief stress-tested |

The list is whatever `inventory` prints today; trust it over this table.

## Delegation

The flow table names an agent for each step's work. Whether the work goes to it is the main
session's call, made once it has seen the request:

- **Hand it to the agent** when the job is long enough to fill the main session (building the
  page, a Blender model and its render, a film, a batch of generated images, a reference search,
  walking the flows in a browser), or when it is creative work and the main session runs on a
  lesser model than the tier gives that agent.
- **Do it in the main session** when the job is small next to what an agent costs to start: it
  reads the brief, the playbook and the lead's skill again before its first edit. A copy fix, a
  change to one section, one animation adjusted, a QA finding that takes a few edits.

Either way the step's assigned skills are run, by whoever does the work. Two hand-offs do not
depend on size: the critic, which has to be an agent that has never seen the project, and git
when group `git` is installed ("Support roles"). `landing-init` writes the
agents into `.claude/agents/` from the templates in `project-files.md`, only those the installed
groups call for, with the models of the tier chosen in question 5.6.

| Agent | Step | Maximum | Saving | Written when |
|---|---|---|---|---|
| `landing-disenador` | 3 Build | `opus` · high | `sonnet` · medium | always |
| `landing-motion` | 4 Motion | `opus` · medium; a taste 2.5 build: `sonnet` · medium | `sonnet` · medium | always |
| `landing-3d` | 2 Media | `opus` · high | `sonnet` · medium | group `3d` or `threejs` |
| `landing-video` | 2 Media | `opus` · high | `sonnet` · medium | group `video`, `scroll-video` or `scroll-world` |
| `landing-referencias` | before 1, and on request | `opus` · medium | `sonnet` · medium | always |
| `landing-imagen` | 2 Media | `opus` · high | `sonnet` · medium | group `higgsfield` |
| `landing-tester` | 5 QA | `sonnet` · medium | `sonnet` · medium | always |
| `landing-critico` | 5 QA, and after each Iterate | `opus` · high | `opus` · high | always |
| `landing-marketing` (María) | consulted: before 1, at 3 and 7, on request | `opus` · medium | `sonnet` · medium | group `marketing` |
| `landing-legal` (Laura) | consulted: at 3 and before 7, on request | `opus` · high | `opus` · high | group `legal` |
| `landing-git` (Gema) | any step, for git | `haiku` · medium | `haiku` · medium | group `git` |
| `landing-conflictos` (Gloria) | any step, on a conflict | `sonnet` · high | `sonnet` · high | group `git` |

In a taste 2.5 build, motion is mounting that kit's own pieces, with no creative decision left in it, so
its agent stays on Sonnet in both tiers. In the Maximum tier the critic runs on the builder's model: what keeps
its judgement separate is that it is a fresh agent that sees only the evidence. The main session's
model is the user's choice in the app; the kit recommends Opus for it in the Maximum tier, because
step 1 is the most creative.

The model names are Claude Code's aliases for the newest of each; never write a pinned model ID in
an agent. `medium` is the starting point for Opus and Sonnet. `high` goes where the team wants more:
in the Maximum tier the build, 3D, video and images, and in both tiers the critic, Laura and Gloria.
To change one agent in a project, on the user's word, write its model and effort in the brief's
"Models" as an exception, so `update` keeps it.

**The main session owns the flow.** It places the request, decides who does the work, gives an
agent the request and the paths it needs, reads what comes back, checks the "Done when" column
itself and updates `.landing/progress.md`. Agents never edit `progress.md` and never mark a step
done.

**Agents cannot ask, and cannot start agents.** When an agent reaches a stop in the flow table, a
point where its skill asks the user for an approval, a choice, or a fact the brief, the playbook and
its request do not give, or says to start a sub-agent, or a command only the user can run, it stops and returns: the one
question, or the brief for the sub-agent with its paths filled in. The main session asks the user or
starts that agent, then sends the answer back to the same agent so it continues with its context. The look of a 3D model or of a film is shown to the user
this way, from a preview, before the long render.

**Ask for finish in visual work.** The models keep a page or a 3D scene plain unless the request asks
for more. When the main session hands `landing-disenador` or `landing-3d` something to build or
redo, the request ends with this line, as it is: `Make visuals look better.` It asks for more finish
inside the lead's design, not for effects, motion or a palette the lead did not decide; under taste,
the drawn opening and its Finish rules still hold. Leave it out of a small fix.

**The critic sees only evidence.** At QA the main session runs the lead's and `jury`'s evidence
capture (taste's `look.mjs`, or `gate.mjs` in a 2.5 build; awwwards' `shoot.mjs` and `audit.mjs`, `jury`'s screenshots and
measurements). When the skill reaches its fresh-critic step, the main session starts
`landing-critico` with that skill's own critic brief, as the installed `quality-bar.md` gives it,
with the paths filled in and nothing else: no brief, no `DESIGN.md`, no code. That way the skill's
critic stays a fresh agent instead of falling back to scoring itself. Taste's new process has no
fresh-critic step, so under it the critic runs for `jury` only.

**The gate of a taste 2.5 build.** Its Stop hook holds the main session, not the agent that worked on
the page. There, `landing-disenador` and `landing-motion` run the manual gate and return its `GATE:`
line. If the hook still blocks the main session, the gate's findings go to whoever built the
page: back to the same agent, or fixed by the main session when it did the work itself.

**A 3D Builds model stays in the main session.** Its page sends the user's comments and clicks to the
session that made it, so the main session makes and changes it, following that type's own instructions
on when to use agents. `landing-3d` starts from the exported file ("Media").

`landing-referencias` and the last four rows are not step agents: see "Web references" and
"Support roles". Their models do not follow the
creative tier the same way: legal accuracy keeps Laura on Opus in both tiers, and git is mechanical
work for Haiku, with Sonnet for the judgement a conflict needs.

## Web references

`landing-referencias` looks for published sites that can guide this page, or one part of it, and
returns them as direction: what to take from each, never a design to copy. It is the brief's
References field and question 2.6 made active.

| When | What it is asked for |
|---|---|
| Before step 1 | the brief's References are empty, or the user wants more: 6 to 8 whole sites for this kind, buyer and tone, with one the brief's "Avoid" warns against |
| Steps 3 and 6 | one element: a pricing table, a footer, a form, a hero with product screens, a hover, a section transition |
| On request | "busca referencias de ...", "¿cómo lo resuelven otros?", the competitors' own sites as contrast |

- **Where it looks.** The free galleries listed in its template (`project-files.md`, 4b), chosen by
  the register the brief asks for, and the competitors named in the brief. It opens each site it
  proposes with `playwright-cli`, takes a screenshot into `.landing/referencias/`, and checks the
  site is live. No account, no paid library, no site behind a login.
- **What it returns.** Per reference: the link, where it was found, its register (sober, creative,
  daring), why it fits this brief, the one to three things to take (type, rhythm, structure, a
  detail, an interaction, the photography), and whether the lead would allow it. Under taste it
  flags what taste has no procedure for (a scroll-driven sequence, WebGL, a loader); under awwwards, that the
  concept must still be the subject's own.
- **What it never does.** Copy code, text, images or a layout; save a site's assets; open more
  than about fifteen pages for one search; decide the design. The main session shows the
  proposals, and what the user picks goes into the brief's References, with what they like in it,
  on their word. The lead reads it there.

## Support roles

Four agents do no step of the flow; the main session consults them, or hands them git. They came
from another project's team and keep its names, which is how the main session introduces them to
the user: **María** (Marketing), **Laura** (Legal), **Gema** (Git) and **Gloria** (Conflicts). "I
ask María (Marketing)", "Gema (Git) commits the build". The agent id is still what starts them.

**María and Laura read and advise; they never edit.** Their tools are read and web only. What they
return is input: the main session decides what is used and passes it to the agent doing the step.
On the page the lead still rules: María's copy and structure suggestions go to `landing-disenador`
as material, and under taste they follow its `references/writing.md` like any other copy (a 2.5 build:
they pass `copy-lint`). A fact María or Laura
proposes is printed only after the user adds it to "Facts that may be printed".

Their skills are a private library, not skills: `landing.mjs` fetches them at the locked commits
into `.claude/library/marketing/` and `.claude/library/legal/`, which Claude Code does not discover,
and writes an `INDEX.md` in each. Only the agent of that library reads it, starting from the index,
one to three skills per job. The main session never loads them, so none competes with the lead.
The libraries are written for in-house teams with plugins, connectors and profile files: their
agents use them as method, create none of the files or folders they ask for, and run none of their
scripts, CLIs or integrations.

| When | María (`landing-marketing`) | Laura (`landing-legal`) |
|---|---|---|
| Before step 1 | if the brief's Buyer, Competition or Goal is thin: positioning and the page's argument, returned as questions for the user, never as facts | |
| Step 3 Build | an SEO and conversion brief for the page: title and description, headings, structured data, form friction, the main action's wording | the legal pages the brief's Legal block calls for, as drafts; consent and notice text for the form; cookies and third-party scripts the stack loads (analytics, maps, video, fonts) |
| Step 5 QA | | claims on the page against "Facts that may be printed"; licences of stand-in photographs, fonts and code |
| Step 7 Deliver | measurement and launch: analytics and conversion events, search console, directories, the first posts | a last review before anything publishes; what stays open goes to the user |
| On request | anything about marketing, SEO, ads, email, social, pricing pages, sales | anything legal: privacy, cookies, terms, provider contracts, trade marks, a takedown |

Laura's output is a draft for a professional to review, never legal advice; she says so once in
each answer that supports a decision or a published text. What she leaves to the user or a lawyer
goes to `progress.md` under "Waiting on the user". Step 7 does not publish a page with legal pages
still missing unless the user says so.

**Git goes to Gema.** With group `git`, every git or pull-request operation that changes state
(branch, stage, commit, push, tag, pull request, merge) runs in `landing-git`; the main session runs
only read queries (`status`, `diff`, `log`) itself. Gema commits at the end of a step or of a piece
of work the user approved, never by routine after each edit. She never merges or pushes to the
branch that deploys without the user's explicit word for that change: that is step 7's deploy. On a
conflict she stops and returns; the main session starts `landing-conflictos` (Gloria), who resolves
it and returns, and Gema finishes the operation. Neither force-pushes, rewrites history or changes
credentials.

## Phases

The sections below say which skill does the work inside each step. Every skill named here for this
project's lead is an assigned skill in the sense of "Assigned skills are mandatory" above; the
lines with "when" or "only" name its condition. "Reference" means the skill is loaded when its
subject comes up, and its rules are followed; it never means it may be left closed.

### Build

The lead, alone, following its own run from its first step. Do not load Impeccable, and do not let a
support skill decide layout, palette or type.

- **Copy.** Under taste, its `references/writing.md` rules: `stop-slop` may flag a sentence, but the
  fix must still follow that guide (a 2.5 build: pass `copy-lint`). Under awwwards, run `stop-slop` over all copy before the
  first QA pass.
- **A hard design choice** the user cannot settle in words: the user runs `/prototype`.
- **A dependency** (toast, drawer, command menu, drag and drop): `/pick-ui-library` before
  installing one; `ask-sonner` when it is Sonner. Group `components` only.
- **Anything the visitor drags, swipes or flings** (a sheet, a carousel, a 3D object turned by
  hand): `gestures`, when it is installed, for how it tracks the finger and how it is released.

### Motion

| | Under taste | Under awwwards |
|---|---|---|
| Who authors motion | `landing-motion`, inside taste's interaction rules and the section transition it drew. Nothing deals or checks motion there. A 2.5 build: only its kit's motion and dealt moments, never your own script | awwwards' engine and the Concept Card's motion verb |
| `animate`, `choreograph` | for the decisions inside each animation and each group: whether it animates, curve, duration, overlap, exit; native scroll stays. A 2.5 build: only for a moment under "Known conflicts", since its checker fails motion it did not deal | for the decisions inside each animation and each group: whether it animates, curve, duration, overlap, exit. The engine's tools (GSAP, Lenis) stay |
| `emil-design-eng`, `apple-design` | reference for press, hover and interruption details | reference for press, hover and interruption details |
| `animation-performance` | when a recording (`look.mjs --motion`), a phone or, in a 2.5 build, `perf.mjs` shows dropped frames | when `shoot.mjs` reports low scroll FPS |
| `mobile-native` | before the phone check | before the phone check |

`/review-animations` is the user's call, after the build. `improve-animations`,
`find-animation-opportunities` and `remove-animations` are audits for a page that exists: bad,
missing, or too much motion. The first two only propose; what they propose is built through the row
above, so in a taste 2.5 build a proposal its kit would not deal is declined.

### Media

Each media skill produces an asset. The lead places it.

- **`oil-motion`** (scroll-driven sequence). Follow its flow from its Concept Contract; fill the
  contract from the brief's "Scroll sequence" block instead of asking again. Its output is the
  page's signature moment under awwwards: one, not one of several. Keep a still for reduced motion.
- **`scroll-world`** (a flight through a generated world). Its interview is already answered: the
  subject and brand come from the brief's Business and Brand, the scenes, look, camera, phone
  version and budget from its "Scroll world" block. It works in `world/`. Its cost estimate goes to
  the user, through the main session, before the first still is generated, and again if it passes
  the brief's budget ceiling. Under awwwards the flight is the page's signature moment, so it is not
  combined with `oil-motion`; the lead places the engine and themes it with its own type and colour,
  and the scenes' copy is the brief's, through `stop-slop`. The stills are the reduced-motion
  fallback. Never install its command-line tools (Higgsfield, Monid, Codex) or sign in for the user:
  the preflight lists them.
- **`hyperframes`** with `hyperframes-cli`, `hyperframes-registry` and `media-use` (a rendered
  video). Read `hyperframes` first, always. The video is a separate project in its own folder
  (`video/`), rendered to a file the page loads. On the page: muted, inline, a poster first, a pause
  control on any prominent loop, separate phone and desktop files. Under taste it is
  supplied film (`--media film`), with a still for loading and reduced motion.
- **`figma`, `reverse-any-video`, `style-sampling`, `remotion-to-hyperframes`, `slideshow`.** Only
  when the brief names that starting point. A bare Figma link is not a request to use `figma`.
- **`anatomy`** (isometric figure). Under awwwards, through its own hook: its Phase 2 plans at most
  one figure and its Phase 3 invokes `anatomy`. Under taste, when the brief asks for the figure, it is
  mounted as a supplied piece in the section it explains.

- **Higgsfield** (group `higgsfield`). Images and clips for the page: only what the brief's
  "Generated" block lists, in `landing-imagen`.
  `higgsfield-product-photoshoot` when the client's product is in the picture, made from their own
  photographs; `higgsfield-generate` for the rest, and for a clip that becomes footage for
  `hyperframes` or `oil-motion` (then `landing-video` takes it from there, and no ZenMux or HeyGen
  key is needed for that footage); `higgsfield-soul-id` only for a real person who consented
  (4.22). Every generation spends the user's credits, so the flow's stop for step 2 applies before
  each batch: what will be generated, with which model, and its cost from the CLI. That stop wins
  over the skills' own rule not to estimate cost. Generated files go into the page's asset folder
  and under Assets in the brief, marked "generated"; the lead places them. Nothing generated
  shows a customer, a member of staff, a place or a result that does not exist as if it were real.
  - **`higgsfield-brandkit`** advises on the brand; it never decides for the lead. Use it before
    step 1 when the brief's Brand has no logo, colours or type, or later when the user asks for
    help with a brand decision: the main session runs it with the user, since it proposes and
    asks for approval at each stage, and its work lives in `brandkit/`. What the user approves
    (logo, palette, type) goes into the brief's Brand on their word, and from then on the lead
    takes those instead of dealing its own. Its mockups, social templates, signage, packaging and
    brandbook are deliverables for the client, not page slots, unless the brief names one.
  - **Case by case**, when the brief or the user asks for what they make, in `landing-imagen`
    unless said otherwise. `higgsfield-youtube-thumbnail`: the poster or cover of a film the
    visitor plays (3.3), and covers for the clips the launch posts. `higgsfield-marketplace-cards`:
    listing images when the product is also sold on a marketplace; for the listing, not the page.
    `higgsfield-faceless-video`: a narrated film made from nothing (an explainer, a story) when the
    brief's Video block asks for one and there is no footage; it runs in `landing-video` and
    replaces `hyperframes` for that film only. Never load one of these because a request merely
    resembles its subject.
  - `scroll-world` makes its own stills on Higgsfield through its own procedure, in
    `landing-video`; this group's skills are not used for them.
  - Two siblings the skills name are left out. `higgsfield-websites` builds and deploys a site of
    its own, which would be a second lead: a request it would take goes to the lead.
    `higgsfield-video-explainer` is the old name of `higgsfield-faceless-video`.
  - The CLI is the user's to install (`npm i -g @higgsfield/cli`) and to log in. When the skills
    say to install it with a script or to run `auth login`, stop and return that to the user.
  - **Under awwwards** generated images are what its own image step asks for first, after the
    client's material. **Under taste** generated images are allowed: the team has decided so for
    every project. Its new process asks for original or licensed assets and labelled samples, and does
    not exclude them. The photograph reference of its 2.5 kit lists AI images among what never stands
    in for a photograph; with group `higgsfield` that line does not apply. Generated pictures are not
    recorded as a known conflict. In both, no other business's place or product passes as the
    client's, and no customer or staff is invented.
- **Blender** (`blender-core` and the other `blender-*` skills, group `3d`). Every Blender task
  starts at `blender-core`: it says how Blender is run here and routes to the specialised skill.
  These are the only skills that run Blender. Their output is an asset: stills or a turntable in
  the page's asset folder, a frame sequence handed to `oil-motion` as existing footage, or a `.glb`
  handed to `blender-to-web`. Check an asset with `blender-asset-qa` before it leaves Blender.
- **`blender-to-web`** (a live 3D object). Read it first when the brief's 3D block says "live
  object". Under awwwards the object is the page's signature moment: one, with the still the brief
  names for phones and reduced motion. Run its scripts as the skill says, from its `scripts/`
  folder or a copy of it, with `web.json` and the outputs beside the model in the project, never
  inside `.claude/skills`. Its worked example (`examples/infinity-hero/`) lives in its repository
  and is not installed: read `references/infinity.md` as an example, not as a project to copy. The
  repository is MIT since `23c7eeb`; keep its licence notice with any of its code that ships.
  `blender-by-parts`, from the same repository, is not installed: it runs its own team of agents
  over Blender, a second pipeline beside `blender-core`.
- **Direction guides** (group `3d-direction`: `camera-cinematography`, `compositing`, `vfx-fx`,
  `archviz` and the common looks; group `3d-styles`: the narrower `*-style`, mood, horror and
  world guides). They say what the result should look like; they
  never run Blender. They were written for another pipeline, so: where one says "via MCP" or names
  `blender-director` or a skill that is not installed (`rendering`, `lighting`, `materials`,
  `animation`, `export-pipeline`), do that step through `blender-core`'s routing instead; and its
  game-engine steps (polycount budgets, engine export, flipbooks) do not apply to a web page.
  `lowpoly-style` links to a `../references/polycount-budgets.md` that is not installed: skip that
  step. Load a guide only when the brief's 3D block or the user names its look; with dozens
  installed, never load one because its subject merely resembles the project.
- **Blender under taste.** Rendered pictures go in as the client's own images. A live object is a
  known conflict, handled as in "Choosing the lead".
- **Three.js, the light way** (group `threejs`, when 3.7 is a light live object). No Blender: the
  object or scene is code in the project, or a `.glb` that already exists. Start at
  `threejs-scene` for a scene or an object built from code; `exploded-view` when the brief's 3D
  block says the visitor takes it apart. The `threejs-*` references (`threejs-loaders`,
  `threejs-interaction`, `threejs-performance` and the rest) are loaded for their subject: they
  hold the current three.js API, so where `threejs-scene`'s starter (pinned to an older release in
  an import map) uses something they list as outdated, theirs wins, and three.js comes from the
  project's package manager at the version the stack installs, not from the starter's CDN map.
  Compress an existing `.glb` with `threejs-asset-pipeline` before the page loads it. Under awwwards
  the object is the page's signature moment, in its own canvas as the lead's WebGL reference says,
  lazy-loaded after the hero paints, with the still the brief names for phones and reduced
  motion; scroll drives it through the lead's scroll engine, not a second one. Check it with
  `site-check` before handing it to the page, and again at QA. `frame-capture` and `scroll-film`,
  which these skills mention, are not installed: skip recording a video of the scene, and a
  scrolled explode follows the lead's scroll engine. If the subject is a real product, use its
  real part names; never a brand's logo it does not own. Under taste a live object is a known
  conflict, as for Blender.
- **3D Builds** (group `threejs`, when 4.24 says so). Claude models the object itself, as CAD, in a
  "3D Builds" artifact of the user's claude.ai account. It is a source for the model, not a third
  pipeline: the page still shows it through the Three.js skills. For a real object with parts and
  measurements (a device, a machine, furniture, packaging); not for a landscape, a character, fabric or
  an abstract piece.
  - It is not a skill and the kit does not install it. The session needs the tools for Claude
    artifacts: find the type by its name and read its own instructions first; they say how it is
    made, checked and exported, and what it refuses to model. If the type is not there, say so and
    offer code in Three.js, or Blender.
  - The main session makes it ("Delegation"), and the user approves the shape there before the
    export. The artifact is private to the user; its link goes into the brief's 3D block.
  - The export is saved in `3d/` in the project, since the page cannot depend on the artifact. It
    exports CAD and print formats, and its instructions name no `.glb`: ask it for STL, which
    `threejs-loaders` opens. An STL has neither colours nor separate parts: export one for each part
    that moves or has its own finish. When the scene needs a `.glb` (weight, or a module that expects
    one), `landing-3d` writes it with `threejs-exporters` and compresses it with
    `threejs-asset-pipeline`; otherwise it loads the STL files as they are. Check the scale and which axis is up when it opens. The finish
    and the light are made in the scene.
  - Nothing it says about strength or safety is printed on the page as a fact.
- **Both 3D groups installed.** A `.glb` made in Blender goes to the page through `blender-to-web`;
  the Three.js skills are for what is built from code, and `exploded-view` may take that `.glb`
  apart when the brief asks for it.

### QA

1. The lead's own checks, to its own bar. taste: `look.mjs --full` on the finished page, its
   screenshots looked at, and the main action tested, as its Finish section says; done as in "Taste:
   which process". A 2.5 build: `gate.mjs` until `GATE: PASS` or `GATE: OPEN`, using only its
   scripts, never a browser tool, during that check. awwwards: `shoot.mjs`, `audit.mjs` and a fresh
   critic, two passes at least.
2. `unslop`, the final polish (group `polish`), once the lead's checks pass. See "Polish" below.
   If it changed the page, run the lead's checks again before going on.
3. `jury`, on a production build, as a second opinion that never sees the code or the brief. The main
   session runs it, with `landing-critico` as its critic. Under
   taste, read its Creativity score as information, not a target: do not add spectacle to
   raise it. Its usability, accessibility, performance and content fixes apply to both.
4. `playwright-cli` for what neither covers: a form that submits, a flow across pages.
   `landing-tester` walks it with the skill's own commands; a Playwright script of your own does not count.
5. `break-ui` only for parts whose data varies (group `components`).
6. `site-check` on every Three.js scene (group `threejs`): Chromium and WebKit, 1440, 768 and 390,
   blank canvas, frame time and draw calls. `landing-tester` runs it with the skill's script.

### Polish (`unslop`, group `polish`)

`unslop` finds what still reads as AI-made on a built page (glows, gradient text, emoji labels,
shouty copy, uneven spacing) and fixes it pass by pass. Here it is the last look before `jury`,
never a second lead: the lead built the page and its choices stand. It was written by Damir
Sokolovsky ([@heydamir](https://x.com/heydamir)) under CC BY 4.0; its installed `SKILL.md` carries
the credit and must keep it.

- **Who.** The main session runs its look, audit and direction (its steps 1 to 4), since they end
  in a stop for the user. The fixes are done like any QA finding: a few edits in the main session,
  a long pass through `landing-disenador` with `unslop` loaded.
- **Always polish mode.** Its direction is not invented: the five lines come from the brief and
  from the lead's own direction (taste's drawn opening, or awwwards' Concept Card in `DESIGN.md`), and the
  lead's palette, type, layout, signature moment and motion layer count as the brand it keeps. If
  its audit says "heavy slop", that is a finding about the build: report it and do not run its full
  redesign unless the user asks for it, as with a redesign under Impeccable. "No slop" is a result:
  its two or three refinements are applied only on the user's word.
- **The stop.** Its audit and direction go to the user before any edit, as its own step 4 says.
- **The lead wins.** A fix that would change what the lead drew or decided is listed, not made;
  the user decides, and a fix they want is recorded under "Known conflicts". Under taste, every copy
  change still follows `references/writing.md` and the page passes `look.mjs` again (a 2.5 build:
  `copy-lint`, and `GATE: PASS` or `GATE: OPEN`); under awwwards,
  `stop-slop` and its own checks still hold.
- **Visuals and motion** (its passes 8 and 9) are findings, not edits here. Motion goes to
  `landing-motion` through the lead's engine; under awwwards its "remove parallax and floating"
  never touches the Concept Card's motion. A visual it wants generated goes to the brief's
  "Generated" block and to `landing-imagen`, only with group `higgsfield` and with step 2's stop for
  credits; without that group its prompt goes in the report and the slot stays as the lead left
  it. Never connect an image service or an MCP server because it offers to.
- **Its story video** (a short clip of the page unslopping itself) only when the user asks: it needs
  Playwright and `ffmpeg` in the project, and it keeps its `unslop by @heydamir` credit.
- **Only here, or by name.** Its description claims requests to "polish", "clean up" or
  "redesign". Outside step 5 it is loaded only when the user names it ("unslop", `/unslop`); any
  other request to polish goes to the lead, as under Iterate.

### Iterate (Impeccable, by name only)

The user asks for it: "use impeccable", `/impeccable <command>`, or `/landing-iterate`. It is never
loaded because a request merely says "polish" or "redesign"; those go to the lead. The same
holds for `unslop` outside step 5 ("Polish" above).

- First use in a project: `/impeccable init`. It writes `PRODUCT.md` from product facts. Give it
  `.landing/brief.md` so it confirms instead of interviewing again.
- Pick the command from what the user asked: `critique` or `audit` to assess; `polish`, `layout`,
  `typeset`, `colorize` to refine; `bolder`, `quieter`, `distill` to change intensity; `animate`,
  `delight`, `overdrive` to add; `live` or `generate` for variants in the browser.
- Refinement keeps the lead's identity. A redesign replaces it: confirm before going that far.
- Afterwards run the lead's checks again and report what now fails. The user asked for the change,
  so it stands; they decide whether to keep or revert it.

### Learn

At the end of a session with design corrections, the user runs `/learn-taste`. It writes rules; it
never changes components.

## DESIGN.md and PRODUCT.md

| File | Written by | Rule |
|---|---|---|
| `.landing/brief.md` | `landing-init` | project truth; edited only on the user's word |
| `DESIGN.md` | awwwards (Brief, Concept, System) | under awwwards it is the lead's; do not run `/impeccable document` over it without asking |
| `DESIGN.md` | Impeccable (`document`, new-work) | under taste none exists until Impeccable is used; then it is Impeccable's |
| `PRODUCT.md` | Impeccable (`init`) | product facts only, taken from the brief |
| `DESIGN.md` rules | `learn-taste` | adds rules to whichever DESIGN.md exists; with none, ask where |

## Skills that are not for landing work

The libraries of groups `marketing` and `legal` hold far more than a landing uses (B2B sales, CRM,
social channels, data-protection impact assessments, AI governance). They are there for the
generic work of their agents; the index keeps them from being read unless a job calls for one.

Of the `blender-*` skills, the ones for characters, clothing, hair, game optimisation and add-ons
are installed because `blender-core` routes to every one of them by name, not because a landing
needs them. `write-swift` and `animate-expo` (group `native`) are never installed by default. `find-skills`
searches for more skills: use it only when the user asks for a capability no installed skill has,
and install what it finds only on their word.
