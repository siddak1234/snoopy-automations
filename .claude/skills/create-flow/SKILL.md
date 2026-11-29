---
name: create-flow
description: Use when the owner or a developer brings an idea for a new flow, in any form. One command from the idea to a live flow, reading only this repository - the idea checked against the menu (up to three pull requests, or stop), at most five decisions, a research brief, the screens and one words list the owner approves at once, one builder and one review a pull request, a merge that is the deploy, and what the pilot taught.
---

# create-flow

The owner writes an idea; this command takes it to a live flow. A flow is one automation with one
job: its own AI steps, schemas and integrations, built from the SDK and the kit, and what a person
reads of its runs sent as blocks. v4 (Round 21) reads **only this repository**: the platform sends
it **the menu**, `contract/schemas/platform-menu.json`, everything a flow may use with each
provider's operations and no secret, so it reads no `snoopy-backend` file, no client design file
(the clients draw blocks, so a flow applies no design of theirs) and no MASTER-PLAN. A flow is up
to three pull requests, listed at stage 1: the backend's provider file first when the menu lacks a
provider, an SDK change next when it needs one, then its own `snoopy-automations` one; one builder
and one review each; the flow's merge is the deploy (ADR-0047). Here since 2026-10-25 (29.0.5).

**Who does what.** The session runs the stages, writes the brief and the records. The `flows` agent ([.claude/agents/flows.md](../../agents/flows.md), this repository's role agent, ENGINEERING-STANDARD (g)) checks the spec (stage 2, job (a)) and reviews each pull request once (stage 5, job (b)) against [templates/review.md](templates/review.md). One lane agent (`builder`, through the `build-round` workflow) builds each `snoopy-automations` pull request (the SDK's and the flow's) in a scratch clone. At most three agents at once, one heavy gate at a time (the gate lock). The owner approves the brief, the screens and the words at once (stage 2), merges every pull request, and says go for each step that publishes or touches production.

## Inputs

- The owner's idea, in whatever form: text, a document, a diagram, screenshots, or a workflow exported from n8n on the owner's Mac ([tools/n8n](../../../tools/n8n/README.md); read, never served or committed). If the command came
  with nothing, ask once: "What should the flow do?" — then start.
- A customer's file is read, never committed: `snoopy-automations` is public.

## Stages

1. **Intake** (the session alone). In a fresh scratch clone of this repository (`git clone` into
   the session scratchpad; never under `~/Desktop` or iCloud Drive), where every file this command writes but the session's memory lands (the owner, 2026-11-14: files only inside a repository copy), read [templates/spec.md](templates/spec.md);
   `contract/README.md`, "What the platform refuses beyond the schema"; **the menu**,
   `contract/schemas/platform-menu.json` — the blocks, the page parts, the question forms, the
   setup, run-input and item-field controls, the triggers, the capabilities, each provider with its
   operations, its `icon` and `category`, each EHR vendor's `id`, `label`, `icon`, `test`, `operations` and `events`, and the limits; the blocks' shapes (`contract/schemas/automation-run-result.json`,
   its `$defs.emittedBlock`); and the newest filled spec (`automations/*/README.md`) and its
   manifest. **Check the idea against the menu** ([templates/order.md](templates/order.md), "The
   check"): tell the owner in one line — 1, 2 or 3 pull requests, or stop — each listed up front.
   The department and each gap: [spec.md](templates/spec.md) §1, §10; a named integration or 1b's "to add": order.md.

   **The face** (its one home: `snoopy-backend/providers/README.md`, "The face"; this command reads it only as the menu's fields above): a connection is drawn by its vendor's mark, then its name. A flow names each connection as the menu names it (`displayName`; `test/menu.test.ts`); a flow that needs an EHR operation not in all four vendors' `operations` says which vendors it serves (spec section 3) and ends clearly on the others; a new logo is never invented in a flow: it stops the flow and is a platform round (the backend, both clients and an app build), as a new icon is ([templates/order.md](templates/order.md), "The check").

   Then list at most five decisions, each with a recommended default — only what the idea leaves
   open and changes the build (a field's choices, file types, who may act, what a result shows).
   Two are always asked: the spec's section 2 row "Who and how many". Record the owner's answers
   verbatim, with the time, in the session's memory.

   **1b. Research** (the session alone; its brief is approved at stage 2), in
   [research-stage.md](research-stage.md): the `flow-research` workflow (four `researcher` lenses,
   one researcher per integration adoption ranks, one synthesis, one skeptic), its checksum checked
   by `research-render.mjs`, which renders research.md from research.json (where each lands: research-stage.md, "The run" and "The steps"). No spec from a stopped run; nothing registered from an unapproved brief.

2. **The spec and the words list** (the session; the owner approves). Copy the spec template to
   `snoopy-automations/automations/<name>/README.md` and [templates/words.md](templates/words.md)
   beside it as `words.md`; fill both from the idea, the answers and the brief (`research.md`: the
   Domain section, a source id on every domain fact). Nothing the idea does not say:
   each gap is a section 11 question with its default; a provider the platform has not goes in
   section 10, never written as if it existed. The words list is every word either client shows,
   one set for both (two clients built from one plan wrote different refusals for the same screen:
   Round 19, the website's review, finding 9). Check every word against the plain-words rules: the fewest questions, nothing a connected app knows, titles only, no jargon;
   "flow" and "department", never "automation", "team" or "project". Show the owner the brief, the
   screens and the words together, as screens, for one approval (the ICD-10 pilot: six approval
   rounds; the words waited 3 h 14 min); write the date and the owner's words at the spec's top.
   Before the owner sees them, the `flows` agent's job (a) checks the spec, the words and the plan — with a provider file (stage 3), the `backend` agent's sheet first, then `flows` checks it (ENGINEERING-STANDARD (g)); each break or open question is settled before the owner's approval.
   **Nothing is registered before this**: a registered manifest is immutable (a change is v2). A
   word changed after the approval goes back to the owner with a dated note at the spec's top
   (Round 19, the flow's review, finding 2).
3. **The provider file, only when the menu lacks one**: the session fills
   [templates/provider-pr.md](templates/provider-pr.md) from section 3 — the file with only the
   operations the spec names, the menu re-emitted, every console step for the owner at once — and a
   `snoopy-backend` session builds it on the owner's word. It merges first; the flow's pull request
   re-pins `contract/` to its merge. No provider file: no stage 3.
4. **The build** (one lane agent): this repository's `build-round` workflow
   ([.claude/workflows/build-round.js](../../workflows/build-round.js), by `scriptPath`, the
   platform's byte for byte) with `{ session, task, lanes: [{ repo: 'snoopy-automations', clone }], roles: ['flows'] }`,
   `session` the folder holding the session's scratchpad, `/private/tmp/claude-<uid>/<project>/<session>` (hygiene's `--session`) — no `backend` clone, and without `~/.claude/autom8x/gate-lock.mjs` one heavy step at a time. The
   task, inline text, names the spec, the words list, [templates/lane-brief.md](templates/lane-brief.md) (the design returns it filled) and
   [templates/review.md](templates/review.md); the brief, the lane's summary and the verdict travel inline, never in a file; the reviewer reads only the brief and the diff. The
   lane writes the manifest from sections 1–3, 5–7, runs `npm run scaffold -- <name>` (the
   repository README, "Build a flow"), then the steps on `defineFlow`, the prompts (section 4), the
   blocks through `boundedBlocks` (section 7) and the tests (section 9). It never edits another
   repository: a shape the menu lacks is a finding, and the round stops (stage 1). An SDK change
   is its own lane first ([templates/order.md](templates/order.md), step 2).
5. **One review** (the `flows` agent's job (b), run by the workflow as the lane ends; the `reviewer` where the session's agents lack it) against [templates/review.md](templates/review.md), its fixed checklist; CI's review rows answer what a machine can. Six fixes or fewer are made by hand; more go back to the lane once.
6. **The merge** (the session prepares, the owner merges): in [templates/order.md](templates/order.md)'s
   order — the provider file's, then the SDK's, each when there is one, then the flow's — each link
   given once its required check is green on the head, with its hold for the pilot. The merge is the
   deploy: the session reads the Deploy job's summary and the Flow CD run; no pin or release follows.
7. **The screens** (the session; the owner's phone): once deployed, the website and the app read as
   the spec and the words list do — the catalog card, the questions, the steps, a run's blocks, the
   email. The app on one headless simulator only with the owner's OK, or the owner's own TestFlight
   test. The owner's feedback from that test goes through the `feedback-intake` skill; each wording
   rule it settles is written into [templates/words.md](templates/words.md) or the spec template in
   the fix's own pull request, so every later flow reads it at stage 1 and its reviews check it.
8. **What the pilot taught** (the session; kept for every flow): every place this skill or its
   templates were unclear or wrong, fixed in them in the round's own `snoopy-automations` pull request,
   each fix citing its evidence in one clause, and listed in the round's records; each pilot failure added to [evals/research.md](evals/research.md).

## Stop when

- research.json failed its checksum twice: no spec is written.
- The owner has not approved the brief, the screens and the words: nothing is registered.
- The idea needs a new block, page part, question form, target or connection logo, or anything else the menu does not offer but a provider file: a platform change, never built inside a flow.
- A new vendor or operation needs its provider file, and the owner has not done its console steps or said to build it.
- A step needs an edit outside the flow's lane: that is a finding, not an edit.
- A merge, a publish or a production step without the owner's go: give the owner the link or the line, and wait.

## Output

- The approved spec, its words list and its research brief (`research.md`) at `snoopy-automations/automations/<name>/`; the flow's pull
  request, the provider file's and the SDK's when there are (the former's spec from provider-pr.md, in the reply and the round's records); the order (written out in the reply at stage 1, filled in through stage 6, and kept in the round's records); the round's
  records; this skill corrected (stage 8).

## Docs

`docs/docs-map.json` rule `claude`: a change under `.claude/` needs CLAUDE.md in the same range.
The workspace links this folder (`snoopy-backend/scripts/claude-install.mjs --workspace`), so a
merged change reaches it with a `git pull` of the workspace copy, no reinstall.
