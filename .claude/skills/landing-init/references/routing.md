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

`design-taste-frontend` (taste) builds the site a good company would ship, and it enforces that with
a checker and a finish gate. `awwwards` builds around one concept and one signature moment, with
GSAP, Lenis and optional WebGL. Take the first row that matches.

| Interview answer | Lead | Why |
|---|---|---|
| 3.2 a scroll-driven sequence or a flight through a generated world | awwwards | taste forbids a scroll scrub outside its own dealt moment and mounts motion only from its kit |
| 3.6 a loader or page transitions | awwwards | taste has neither; awwwards treats them as continuity moments |
| 3.7 a live 3D object in the page | awwwards | taste shows a product in 3D only with its own product-render builder and mounts nothing from your own script; awwwards uses Three.js for real 3D |
| 3.3 a background video, and the kind (1.4) is not software, a game or hardware | awwwards | taste allows video only on tech pages, in the hero or one visual frame; elsewhere it is a still that opens the film on a click |
| 3.4 "yes, it is the point", and the kind is a place, service or non-tech product | awwwards | taste keeps shader and WebGL off those pages |
| 1.4 portfolio, studio, personal site, launch or campaign | awwwards | its home ground |
| 3.1 "a show" | awwwards | |
| 3.1 "expressive", on a tech kind | taste | taste deals one effect and one or two moments on tech pages; that covers it |
| 3.1 "expressive", on any other kind | ask | say what each would give and recommend awwwards only if the user wants motion taste will not deal |
| anything else | taste | the default for a company landing |

3.7 "pictures rendered from it" does not choose the lead: the renders are supplied images, listed
under Assets in the brief, and either lead places them. Frames that advance with the scroll are a
scroll-driven sequence, so row 3.2 applies.

If the user picks taste and also wants something a row above gives to awwwards, say which taste rule
it breaks, recommend awwwards, and follow their answer. Under taste that feature will show as an
open FAIL in its gate. Do not waive it: taste's waivers are for a finding that is false, and more
than five fail the page. Build what the user asked, close the gate with
`gate.mjs --done "<what the user said>"`, and list the open FAIL in the report. Write the decision
under "Known conflicts" in the brief.

## Stack by lead

| Lead | Empty repo | Existing project |
|---|---|---|
| taste | a static page from its starter; Next.js only as a static export if the brief asks for it | the project's own stack, with the kit in its public folder |
| awwwards | Next.js (App Router, TypeScript); Astro when it is a content-only showcase where motion is the product | the project's framework and styling |

## Brief fields each lead reads

Neither lead should ask the user again. Point it at `.landing/brief.md`.

| Brief field | taste (its step 1) | awwwards (its Phase 0) |
|---|---|---|
| Kind | the kind, page type and site-kind | the subject |
| Offer | what is sold, `--category` | the subject |
| Buyer | who buys it | the audience |
| Main action | the one main action, `--primary` | the site's job |
| Assets, Facts | the real material; client slots | assets provided; real content |
| Language | `<html lang>` | the language |
| Brand | `start.mjs brand` instead of a dealt palette | palette and type constraints |
| Company, Competition | the argument of the page; copy | positioning; the concept's territory |
| Goal | what the page is built around | the site's job |
| Type, Avoid, Voice | type taken instead of dealt; copy rules | type and tone constraints |
| References | what the user likes and dislikes, as direction, never as a design to copy | the same; awwwards' concepts must still be the subject's own |
| Open items | stand-ins and assumed facts, listed in its report | explicit assumptions, `placeholder: true` |

awwwards is written to work from one line and not hand over a questionnaire. With a brief present it
infers nothing the brief states.

## The flow

The user talks normally; nobody has to name a phase or a command. The flow runs underneath: every
request is placed in a step, done with that step's skill, and recorded in `.landing/progress.md`.

| Step | Starts when | Done when | Stops for the user | Done by |
|---|---|---|---|---|
| 1 Direction | the brief exists | the lead's own direction step is finished: taste's deal, or awwwards' Concept Card in `DESIGN.md` | which proposed references go into the brief, when `landing-referencias` ran. awwwards: the user picks one of its concepts. taste: nothing, unless the brief has an open item it needs | the main session; `landing-referencias` first when the brief's References are empty or the user asks for ideas |
| 2 Media | step 1 is done and the brief has a "Media to produce" block | every asset in that block is a file at the path the page will load, with its fallback | anything generated with the user's key or account, Higgsfield credits included; the look of a 3D model or a film before the long render | `landing-3d`, `landing-video`, `landing-imagen` |
| 3 Build | step 1 is done; media slots may still be empty | the lead reports the page built, with its own result line | a design choice the user cannot settle in words (they run `/prototype`); a dependency to install | `landing-disenador` |
| 4 Motion | the page is built | the lead's motion layer is in and its checks still pass | nothing | `landing-motion` |
| 5 QA | steps 2 to 4 are done | the lead's checks pass to its own bar, `jury` has scored a production build, and the fixes are in or listed as open | which open findings to accept | the main session, with `landing-critico` and `landing-tester` |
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

Each step's work runs in the subagent the flow table names, so a long build or a Blender render
does not fill the main session and each job gets the model it needs. `landing-init` writes the
agents into `.claude/agents/` from the templates in `project-files.md`, only those the installed
groups call for, with the models of the tier chosen in question 5.6.

| Agent | Step | Maximum | Balanced | Saving | Written when |
|---|---|---|---|---|---|
| `landing-disenador` | 3 Build | `fable` · high | `opus` · high | `sonnet` · high | always |
| `landing-motion` | 4 Motion | awwwards: `fable` · high; taste: `sonnet` · medium | awwwards: `opus` · high; taste: `sonnet` · medium | `sonnet` · medium | always |
| `landing-3d` | 2 Media | `fable` · high | `opus` · high | `sonnet` · high | group `3d` |
| `landing-video` | 2 Media | `fable` · high | `opus` · high | `sonnet` · high | group `video`, `scroll-video` or `scroll-world` |
| `landing-referencias` | before 1, and on request | `opus` · high | `sonnet` · high | `sonnet` · medium | always |
| `landing-imagen` | 2 Media | `fable` · high | `opus` · high | `sonnet` · high | group `higgsfield` |
| `landing-tester` | 5 QA | `sonnet` · medium | `sonnet` · medium | `sonnet` · medium | always |
| `landing-critico` | 5 QA, and after each Iterate | `opus` · high | `opus` · high | `opus` · high | always |
| `landing-marketing` (María) | consulted: before 1, at 3 and 7, on request | `opus` · high | `sonnet` · high | `sonnet` · high | group `marketing` |
| `landing-legal` (Laura) | consulted: at 3 and before 7, on request | `opus` · high | `opus` · high | `opus` · high | group `legal` |
| `landing-git` (Gema) | any step, for git | `haiku` · medium | `haiku` · medium | `haiku` · medium | group `git` |
| `landing-conflictos` (Gloria) | any step, on a conflict | `sonnet` · high | `sonnet` · high | `sonnet` · high | group `git` |

Under taste, motion is mounting taste's own kit, with no creative decision left in it, so its agent
stays on Sonnet in every tier. The critic is never the builder's model in the Maximum tier: a judge
that shares the builder's blind spots finds less. The main session's model is the user's choice in
the app; the kit recommends Fable for it in the Maximum tier, because step 1 is the most creative.

**The main session owns the flow.** It places the request, hands the step's work to the agent with
the request and the paths it needs, reads what comes back, checks the "Done when" column itself and
updates `.landing/progress.md`. Agents never edit `progress.md` and never mark a step done. A small
request (a copy fix, a question, a new fact) the main session does itself.

**Agents cannot ask, and cannot start agents.** When an agent reaches a stop in the flow table, a
point where its skill says to ask the user or to start a sub-agent, or a command only the user can
run, it stops and returns: the one question, or the brief for the sub-agent with its paths filled
in. The main session asks the user or starts that agent, then sends the answer back to the same
agent so it continues with its context. The look of a 3D model or of a film is shown to the user
this way, from a preview, before the long render.

**The critic sees only evidence.** At QA the main session runs the lead's and `jury`'s evidence
capture (taste's `gate.mjs`, awwwards' `shoot.mjs` and `audit.mjs`, `jury`'s screenshots and
measurements). When the skill reaches its fresh-critic step, the main session starts
`landing-critico` with that skill's own critic brief, as the installed `quality-bar.md` gives it,
with the paths filled in and nothing else: no brief, no `DESIGN.md`, no code. That way the skill's
critic stays a fresh agent instead of falling back to scoring itself.

**Taste's gate.** The gate's Stop hook holds the main session, not the agent that armed the build.
Under taste, `landing-disenador` and `landing-motion` run the manual gate and return its `GATE:`
line. If the hook still blocks the main session, it sends the gate's findings back to the same
agent instead of fixing the page itself.

`landing-referencias` and the last four rows are not step agents: see "Web references" and
"Support roles". Their models do not follow the
creative tier the same way: legal accuracy keeps Laura on Opus in every tier, and git is mechanical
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
  flags what taste would not deal (a scroll scrub, WebGL, a loader); under awwwards, that the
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
as material, and under taste they must pass `copy-lint` like any other copy. A fact María or Laura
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

- **Copy.** Under taste, its copy layer and `copy-lint` rule: `stop-slop` may flag a sentence, but
  the fix must still pass `copy-lint`. Under awwwards, run `stop-slop` over all copy before the
  first QA pass.
- **A hard design choice** the user cannot settle in words: the user runs `/prototype`.
- **A dependency** (toast, drawer, command menu, drag and drop): `/pick-ui-library` before
  installing one; `ask-sonner` when it is Sonner. Group `components` only.
- **Anything the visitor drags, swipes or flings** (a sheet, a carousel, a 3D object turned by
  hand): `gestures`, when it is installed, for how it tracks the finger and how it is released.

### Motion

| | Under taste | Under awwwards |
|---|---|---|
| Who authors motion | taste's motion layer and dealt moments, mounted as its references say, never from your own script | awwwards' engine and the Concept Card's motion verb |
| `animate`, `choreograph` | not for adding motion: taste's checker fails motion it did not deal. Use them only for a moment recorded under "Known conflicts" in the brief | for the decisions inside each animation and each group: whether it animates, curve, duration, overlap, exit. The engine's tools (GSAP, Lenis) stay |
| `emil-design-eng`, `apple-design` | reference only | reference for press, hover and interruption details |
| `animation-performance` | when `perf.mjs` or a phone shows dropped frames | when `shoot.mjs` reports low scroll FPS |
| `mobile-native` | before the phone check | before the phone check |

`/review-animations` is the user's call, after the build. `improve-animations`,
`find-animation-opportunities` and `remove-animations` are audits for a page that exists: bad,
missing, or too much motion. The first two only propose; what they propose is built through the row
above, so under taste a proposal taste would not deal is declined.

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
  control on any prominent loop, separate phone and desktop files. Under taste on a tech page it is
  the page's one effect or a client slot; on any other kind it is a still that opens the film.
- **`figma`, `reverse-any-video`, `style-sampling`, `remotion-to-hyperframes`, `slideshow`.** Only
  when the brief names that starting point. A bare Figma link is not a request to use `figma`.
- **`anatomy`** (isometric figure). Under awwwards, through its own hook: its Phase 2 plans at most
  one figure and its Phase 3 invokes `anatomy`. Under taste it is outside the kit: use taste's
  diagram cards unless the brief asks for the figure; then it is a known conflict, handled as above.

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
    every project. taste's photograph reference lists AI images among what never stands in for a
    photograph; with group `higgsfield` that line does not apply. Generated pictures fill the
    slots taste would fill with stand-in photographs, and they are not recorded as a known
    conflict. The rest of taste's photograph rules still hold (no other business's place or
    product as the client's, no invented customer or staff), and footage for a video still
    follows taste's video rule.
- **Blender** (`blender-core` and the other `blender-*` skills, group `3d`). Every Blender task
  starts at `blender-core`: it says how Blender is run here and routes to the specialised skill.
  These are the only skills that run Blender. Their output is an asset: stills or a turntable in
  the page's asset folder, a frame sequence handed to `oil-motion` as existing footage, or a `.glb`
  handed to `blender-to-web`. Check an asset with `blender-asset-qa` before it leaves Blender.
- **`blender-to-web`** (a live 3D object). Read it first when the brief's 3D block says "live
  object". Under awwwards the object is the page's signature moment: one, with the still the brief
  names for phones and reduced motion. Start a new project with its own copy script, never by
  editing files under `.claude/skills`. Its repository has no licence: its reference project is
  read as an example, and none of its code or assets ships in a client site unless the user decides
  so.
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
- **Blender under taste.** Rendered pictures go in as the client's own images. They do not replace
  taste's product-render builder unless the brief names them as the product's pictures. A live
  object is a known conflict, handled as above.

### QA

1. The lead's own checks, to its own bar: taste's `gate.mjs` until `GATE: PASS` or `GATE: OPEN`;
   awwwards' `shoot.mjs`, `audit.mjs` and a fresh critic, two passes at least. During taste's check
   step use only its scripts, never a browser tool.
2. `jury`, on a production build, as a second opinion that never sees the code or the brief. The main
   session runs it, with `landing-critico` as its critic. Under
   taste, read its Creativity score as information, not a target: do not add spectacle taste would
   not deal to raise it. Its usability, accessibility, performance and content fixes apply to both.
3. `playwright-cli` for what neither covers: a form that submits, a flow across pages.
   `landing-tester` walks it with the skill's own commands; a Playwright script of your own does not count.
4. `break-ui` only for parts whose data varies (group `components`).

### Iterate (Impeccable, by name only)

The user asks for it: "use impeccable", `/impeccable <command>`, or `/landing-iterate`. It is never
loaded because a request merely says "polish" or "redesign"; those go to the lead.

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
