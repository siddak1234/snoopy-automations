# The wire contract, vendored

`schemas/` is a byte-for-byte copy of the platform repository's `schemas/` directory
(`snoopy-backend`, private) at snoopy-backend f387149 (#309), the platform's `main` after its #309
squash-merged Round 22's four EHR vendors (its ADR-0055), merged 2026-11-29 07:13:00Z and deployed
(its cd.yml run 46236966940, a success); first copied at its branch head `49e0217`, whose tree
f387149's is (`66da230`); all eleven files `cmp`-equal to both (2026-11-29, "Refreshed 2026-11-29,
the four EHR vendors" below). Before it, snoopy-backend 3b14d58 (#306), the platform's `main` after its #306
squash-merged Round 22's ways to start (ADR-0053, on its `main` ed61fe2, #305, ADR-0054), merged
2026-11-25 11:36:43Z and deployed (its cd.yml run 45606053366, a success); first copied at its
branch head `6cc381f`, whose tree 3b14d58's is; all eleven files `cmp`-equal to both (2026-11-25,
"Refreshed 2026-11-25, ways to start" below). Before it, `926321f` (#283), the platform's `main`
after its #283 squash-merged Round 22's limits before breadth (its BUILD-PLAN 30.2: ADR-0051
decision 2, ADR-0049 Amendment 3), merged and deployed 2026-11-14; all eleven files `cmp`-equal to
it (2026-11-14, "Refreshed 2026-11-14, a connection's operations" below). Before it, `50a24f7`, the
head of its branch `round-21/stage-2-platform` (#266, Round 21's Stage 2 contract, ADR-0049 and
ADR-0050; merged as `7793134`; all eleven files `cmp`-equal to `50a24f7`, `7793134` and the
platform's `64770b8`, #282; 2026-11-04, "Refreshed 2026-11-04, Stage 2" below). Before it, `0973082` (snoopy-backend 0973082 (#265),
the platform's `main` after its #265
squash-merged Round 21's Stage 1 contract (ADR-0048 amendment 5; first copied at its branch head
`7ae5d92`; all eleven files `cmp`-equal to both; 2026-11-04, "Refreshed 2026-11-03, Stage 1" below)). Before it,
`d9297bc` (snoopy-backend d9297bc (#259), the platform's `main`
after its #259 squash-merged Round 21's manifest byte limit, its §12.1 #319; all eleven files
`cmp`-equal to it; 2026-11-02, "Refreshed 2026-11-02, the manifest byte limit" below). Before it,
`10b5fae` (snoopy-backend 10b5fae (#256), the platform's `main` after its #256
squash-merged Round 21's platform round 2, ADR-0048 amendments 3 and 4; first copied at its branch
head `d9f7fe2`, all eleven files `cmp`-equal to both; 2026-11-01, "Refreshed 2026-11-01, platform
round 2" below). Before it, `27c3051` (snoopy-backend 27c3051 (#255), the platform's
`main` after its #255 squash-merged; first copied at its branch head `3fd5cea`, tree-identical),
Round 21's select control and review of each change (ADR-0048 amendment 2; 2026-10-28,
"Refreshed 2026-10-28, the review" below; all nine files `cmp`-equal to `27c3051`). Before it,
`130e513`, the platform's `main` after its #254
squash-merged Round 21's self-contained flows PR 1 (2026-10-28, "Refreshed 2026-10-28, the menu"
below; first copied at its branch head `38a2a80`, all nine files `cmp`-equal to `130e513`). Before it,
`71d8e1b`, the platform's `main` after its #252
squash-merged Round 21's switch, block set v2 (its ADR-0048 amendment 1; 2026-10-27, "Refreshed
2026-10-27, block set v2" below). Before it, `388891e`, the platform's `main` after its #250
squash-merged Round 21's blocks and a flow's pages (its ADR-0048; 2026-10-26, "Refreshed
2026-10-26, blocks" below). Before it, `d0e4201`, the platform's
`main` after its #242 squash-merged Round 19's build 28 contract, verdict words and a run's
verdict (2026-10-25; "Refreshed 2026-10-24, build 28" below). Before it, `2d93d99`, the platform's `main` after
its #239 squash-merged Round 19's contract, a flow's items (2026-10-24; its ADR-0046; "Refreshed
2026-10-24" below). Before it,
`d371251`, the platform's `main` after its #231 squash-merged Round 18's 27.2 (2026-10-21):
`display.documentWords` ("Re-pinned 2026-10-21" below). Before it,
`708ed6e`, the platform's `main` after its #222
squash-merged Build 24 (2026-10-20): `RunDocument.source` (the file, and its pages when told)
and `RunDocumentRecord.accountName`, both optional (the platform's ADR-0045). First pinned at
`84ed9bc` of its `round-17/b24` branch; `708ed6e`'s tree is that pull request's head's (`3f59de5`,
`be5e0bc`), so all eight files are byte-identical (each checked with `cmp` against `708ed6e`)
and only the commit moved. Before it, `32b33ae`,
the platform's `main` after its #215 squash-merged its Build 22 (below). The platform emits them with
`npm run schemas:emit` and verifies the committed files against its TypeScript types byte for
byte, so this copy is the
contract it publishes to external automation authors. To refresh: copy the directory again
and update the commit above in the same change.

They are copied rather than fetched because a public repository's CI cannot read a
private one, and copied rather than imported because the boundary is the **wire
format, not a package** — an automation written anywhere else would have exactly
this and nothing more.

## What changed at this pin

Session 2 and 3 here filed six disagreements between the published schemas and the
platform's runtime; the platform resolved them in its Round 10 sessions B2 through A2,
and this copy carries the result:

- `automation-step-report.json` **requires** `runId`, which the platform's handler
  always required and this SDK always sent.
- `automation-run-result.json` admits `runId` on every branch; the platform binds it to
  the run token when sent.
- `retryState` and `continuation.kind: 'retry'` are **withdrawn** (platform §12.1 #84):
  nothing ever read them. A failed run is re-run as a fresh run.
- `automation-manifest.json` admits `http` on a non-routable host — `localhost`,
  `127.0.0.1`, `::1`, `*.internal`, `*.localhost` — exactly as the validator always did
  (platform §12.1 #83) — `http://<templateId>-v<n>.autom8x.internal:8080`, the shape the
  platform's ADR-0020 chose for every automation: the container carries the name as a
  network alias, so it is reachable only on the compose network by construction.
- `pricing.monthlyPriceUsd` carries `multipleOf: 0.01`; `requiredConnections` and
  `requiredCapabilities` carry `uniqueItems` (platform §12.1 #86).

Refreshed 2026-10-03 at `db66611` (the deployed `a82c870` carries the same bytes): since
`e85f903` only `automation-manifest.json` had moved, additively — `trigger.input[]`, up to
16 fields a trigger may collect (platform `280b06a`), and `email` among the setup controls
(platform `d866aa0`). The other six files are byte-identical to the previous pin.

Refreshed 2026-10-08 at `867d0ee` (Round 16's close; the platform's `main` at Round 17's
open, `949dc8d`, carries the same blobs): **all seven files are byte-identical to
`db66611`** — nothing moved. What did change is what the platform SERVES without emitting:
the sixth callback, `POST /v1/automations/callbacks/mail` (its ADR-0021: the platform is
the only sender). Its `AutomationMailRequest` is exported from the platform's contracts
package and `snoopy-backend/docs/openapi.yaml`'s callback enum names `mail`, but `schemas/` carries no
`automation-mail-request.json`, and the split `snoopy-backend/docs/openapi/automations.yaml` still
names five messages. So the SDK's `MailRequest` is copied from the handler's allow-list —
`to`, `subject`, `body`, `idempotencyKey` (`runId` optional there and never sent) — and
`packages/automation-sdk/test/contract.test.ts` holds it to that list by name. It is the
one message here with no vendored schema to validate against; filed for the platform as a
finding with this refresh.

Refreshed 2026-10-09 at `e0d58d4`: **eight files**. `automation-mail-request.json` arrived — the
platform emits it since `ccc10e4` (#179, its BUILD-PLAN 25.3.7), and its split
`snoopy-backend/docs/openapi/automations.yaml` names `mail` among the callbacks — so the finding above is
answered, and `packages/automation-sdk/test/contract.test.ts` validates `MailRequest` against the
schema as it does every other message. The other seven files are byte-identical to `867d0ee`'s.

Refreshed 2026-10-09, later, at `dcb8ddb` — the head of the platform's branch
`round-17/openrouter-v2`, not yet merged — for its BUILD-PLAN 25.2.16:
`automation-model-request.json` gains the optional `models`, one to three distinct model
ids (the primary, then its fallbacks), each held to the platform's one model-id rule as a
`pattern`. The other seven files are byte-identical to `e0d58d4`'s (each checked with
`cmp`). Taken from the branch because this repository's half of 25.2.16 — `ModelRequest.models`
and `packages/automation-sdk/src/model-request.ts`, held to this file by
`packages/automation-sdk/test/contract.test.ts` — is built beside the platform's, and the
platform's `main` and its live deployment answer `models` with a 400 until that pull
request merges and is promoted. When it lands (squash-merged, so under another commit),
this copy is refreshed to the merge commit, its bytes unchanged unless the review changed
them.

Refreshed 2026-10-09, later still, at `94794c7` — the same branch after its pull request's
second review, which changed them: `automation-model-request.json`'s `pattern` now holds a
model id to OpenRouter's lowercase set and refuses OpenRouter's own `openrouter/…` routers.
The other seven files are byte-identical to `dcb8ddb`'s (each checked with `cmp`). The note
above still holds: re-pinned to the merge commit when it lands.

Re-pinned 2026-10-09 at `1e5ab5b`, the platform's `main` after #190 squash-merged that branch:
its tree is `94794c7`'s (`c2e0713`), so all eight files are byte-identical (each checked with
`cmp` against `1e5ab5b`) and only the commit above moves.

Refreshed 2026-10-09, later still, at `49c9fac` — the platform's `main` after its #193 (its
BUILD-PLAN 25.2.17, 25.2.19 and 25.2.20): `automation-model-request.json`'s `pattern` now also
refuses OpenRouter's `:nitro` and `:floor` variants, the owner's cost guard. The other seven
files are byte-identical to `1e5ab5b`'s (each checked with `cmp` against `49c9fac`).

Refreshed 2026-10-10 at `1137ac9` — the head of the platform's branch
`round-17/model-path-invoice` (its #195, which carries #194), not yet merged — for its
BUILD-PLAN 25.2.21 and 25.2.18. `automation-manifest.json` gains the optional `artifacts`
block the platform's validator has always read (1–32 media types, each held to its
`MEDIA_TYPE_PATTERN`, and `maximumSizeBytes` from 1 to 100 MiB): until it, the schema closed
the manifest without it, so a manifest declaring its files failed this copy.
`automation-model-request.json` gains the optional `artifactId`, the run's file the model
reads, held to the platform's `ARTIFACT_ID_PATTERN`. The other six files are byte-identical
to `49c9fac`'s (each checked with `cmp` against `1137ac9`). Taken from the branch for the
same reason as `dcb8ddb` above: this repository's half — `ModelRequest.artifactId` and
`artifactIdProblem` in `packages/automation-sdk/src/model-request.ts`, held to this file by
`packages/automation-sdk/test/contract-model-request.test.ts` — is built beside the platform's, which
answers `artifactId` with a 400 until that pull request merges and is promoted. Re-pinned
to the merge commit when it lands.

Re-pinned 2026-10-10 at `4875579`, the platform's `main` after #195 squash-merged that branch:
its tree is `1137ac9`'s (`00713ed`), so all eight files are byte-identical (each checked with
`cmp` against `4875579`) and only the commit above moves. The platform serves `artifactId` once
a promotion carries `4875579`; until then its live deployment answers it with a 400.

Refreshed 2026-10-10, later, from two of the platform's branches, neither yet merged — as
`dcb8ddb` and `1137ac9` were above, this repository's half built beside the platform's:

- `automation-model-request.json` from `e25fd74`, the head of `round-17/model-author-exclusion`
  (its BUILD-PLAN 25.2.29), gains the optional `excludeModelAuthors`: one to three distinct
  model makers, each 1–128 lowercase letters, digits and `. _ -`, the part of a model id
  before its `/`. The SDK's copy of the rule (`excludeModelAuthorsProblem`, `modelAuthor` in
  `packages/automation-sdk/src/model-request.ts`) is held to it by
  `packages/automation-sdk/test/contract-model-request.test.ts`, with the platform's samples.
- `automation-manifest.json` from `550663f`, the head of `round-17/upload-file-measurement`
  (its BUILD-PLAN 25.2.28): the `artifacts` block gains the optional `maximumPdfPages` (1 to
  1,000) and `maximumImageSidePixels` (1 to 20,000), held by
  `packages/automation-sdk/test/contract.test.ts` with the platform's samples. They are the
  limits ~~`manifests/invoice-processing.v1.json`~~ now declares (10 and 8,000): the platform
  measures an upload's pages and pixels only for a manifest declaring one, and without the
  measurements `receive` refuses every file.

The other six files are byte-identical to `4875579`'s (each checked with `cmp` against both
branches, and each branch's copy of the other's file is `4875579`'s). Until those pull requests
merge and are promoted, the live platform answers `excludeModelAuthors` with a 400 and the
schema at its `main` refuses a manifest declaring either limit; each file is re-pinned to its
merge commit then, its bytes unchanged unless a review changed them.

Re-pinned 2026-10-11 at `7086e5e`, the platform's `main` after #197 squash-merged
`round-17/upload-file-measurement` (its BUILD-PLAN 25.2.28): `automation-manifest.json` is
`cmp`-equal to `7086e5e`'s, so the bytes copied from `550663f` are the merged ones and only the
commit above moves; the other six files the platform's `main` carries are `cmp`-equal too, and
its `snoopy-backend/test/wire-schema.test.ts` samples and `manifest-validation.ts` did not change between
`550663f` and `7086e5e`. `automation-model-request.json` stays as copied from `e25fd74`: the
branch `round-17/model-author-exclusion` was rebased onto `7086e5e`, and its head `2482a2c`
(its BUILD-PLAN 25.2.29 and 25.2.30) carries the same bytes (`cmp`-equal) and the same rule and
samples; it is re-pinned to the merge commit when that pull request merges. Until then and a
promotion, the live platform answers `excludeModelAuthors` with a 400.

Re-pinned 2026-10-11 at `df4bbad`, the platform's `main` after #198 squash-merged
`round-17/model-author-exclusion` as `c2d6c6b` (its BUILD-PLAN 25.2.29 and 25.2.30) and #199
squash-merged `round-17/quickbooks-writes` (25.2.31): all eight files are `cmp`-equal to
`df4bbad`'s, so `automation-model-request.json`, copied from `e25fd74`, is the merged one and
only the commit above moves. Between `7086e5e` and `df4bbad` only that file changed; the
platform's `snoopy-backend/test/wire-schema.test.ts` and `manifest-validation.ts` did not. Until a promotion
carries `c2d6c6b`, the live platform answers `excludeModelAuthors` with a 400.

Refreshed 2026-10-14 at `9516c0e` — the head of the platform's branch
`round-17/ip-update-platform` (its #210, the Invoice Processing update's PR 1: BUILD-PLAN
25.4.13–25.4.26, ADR-0036 and ADR-0037), not yet merged — as `dcb8ddb` and `1137ac9` were above,
this repository's half built beside the platform's. Two files moved, additively:

- `automation-manifest.json`: `display.category` is one of the sixteen team kinds (ADR-0036 —
  a flow goes to the team of its category; `templates/automation/example.v1.json` moves from
  "Examples" to "Operations"); `requiredConnections[].optional`; the setup control
  `connection`; `pipeline[].group` and the manifest's `groups` (2–6, each an id, a title of
  1–40 and a description of 1–120 characters).
- `automation-run-result.json`: the success branch's optional `details`, 1–20 lines, each a
  `label` of 1–40 and a `value` of 1–200 characters, nothing else. The SDK's
  `boundedDetails` (`packages/automation-sdk/src/details.ts`) bounds what an automation
  returns to it and sends none when there are none.

The other six files are byte-identical to `df4bbad`'s; all eight are `cmp`-equal to
`9516c0e`'s. The rules the schema cannot say are below, and `test/manifest-rules.test.ts`
holds every manifest here to them. Until #210 merges and a promotion carries it, the live
platform refuses a manifest declaring any of these, and v2 of `invoice-processing` cannot be
registered; this copy is re-pinned to the merge commit then, its bytes unchanged unless a
review changed them.

Refreshed 2026-10-16 from the contract of the platform's Build 21 (its BUILD-PLAN 25.4.27–25.4.30,
ADR-0039 and ADR-0040; the branch `round-17/b21-platform`, not yet merged), with the owner's
corrections of 2026-10-15 applied (AM1 and AM7: "no limits other than size"; every document
carries its number, the label printed beside it and its other references) — as `dcb8ddb` and
`1137ac9` were above, this repository's half built beside the platform's. Three files moved,
additively for every automation here:

- `automation-run-result.json`: the success and the held branches' optional `documents` — at
  least one `RunDocument` when sent, with no maximum: `index` (from 1), `status`, `statusText`,
  `type`, `vendor`, `number`, `numberLabel`, `references`, `date`, `time`, `currency`,
  `lineItems`, `lineItemsComplete`, the amounts as decimal strings, `payment`, `recordedIn` and
  `details` (each a `RunDetailLine`). No count and no length is bounded but a detail line's.
- `automation-mail-request.json`: now `oneOf` — the plain mail, unchanged, or the run's results
  (`to`, `template: "run-results"`, `summary`, `documents`, `idempotencyKey`), which the platform
  renders in its one email standard. The SDK sends the plain form alone: the platform mails each
  run's results itself, to the people it picks (the owner's AM3).
- `automation-manifest.json`: a setup field's optional `providers` (1–16 distinct provider ids)
  and `group` (a step group's id) — one connection field per step that uses a connection.

The other five files are byte-identical to `9516c0e`'s; all eight are byte-identical to that
branch's `schemas/` at its `a90a772` (2026-10-17), and still at its `9afdd98` (the same day). Until that branch merges and a promotion
carries it, the live platform refuses `documents` and a manifest declaring `providers` or a
setup `group`; this copy is re-vendored from the merge commit then, its bytes unchanged unless a
review changed them, and `invoice-processing` v3 waits for it.

Re-pinned 2026-10-17 at `69b8d97`, the platform's `main` after #213 squash-merged
`round-17/b21-platform` (2026-10-17 06:50Z): its tree is `9afdd98`'s (`c0b311e`), so all eight
files are byte-identical (each checked with `cmp` against `69b8d97`'s, read from the platform's
API) and only the commit above moves. #210, from which two files came at `9516c0e`, had merged
before it as `57eac70` (2026-10-14). Until a promotion carries `69b8d97`, the live platform
refuses `documents` and a manifest declaring `providers` or a setup `group`; `invoice-processing`
v3 is registered by the platform's pin change once this repository's `main` publishes its image.

Refreshed 2026-10-17, later, from the contract of the platform's Build 22 (the session's spec of
2026-10-17, §1: its BUILD-PLAN 25.4.47–25.4.61 and ADR-0041, built on its branch
`round-17/b22-platform` from `2b9a40b`, not yet merged) — as `dcb8ddb` and `1137ac9` were above,
this repository's half built beside the platform's. Three files moved:

- `automation-manifest.json`: a step group's optional `titleByConnection` — `field`, the id of a
  connection setup field, and `titles`, 1–16 of `{ providerId, title }`, each title 1–40
  characters: the step's title when the flow chose that provider — and `platform`, whose one value
  is `email`: the platform's own step, which mails each run's results. Additive.
- `automation-run-result.json` (16 places) and `automation-mail-request.json` (8): an amount or a
  quantity is `^-?(0|[1-9][0-9]*)(\.[0-9]+)?$` — any number of whole digits and decimals, where
  it was 12 and 4 (the platform's P6; AM1, AM7: no limit but size). It admits more than before.
  The SDK's `RUN_DOCUMENT_DECIMAL_PATTERN` is that pattern, and
  `packages/automation-sdk/test/documents.test.ts` holds it to every place in both files.

The other five files are byte-identical to `69b8d97`'s; all eight are byte-identical to the
session's contract copy for Build 22 (its `b22-contract`, each file's sha256 as its spec's §1.1
lists it). Until that branch merges and a promotion carries it, the live platform refuses a
manifest declaring `titleByConnection` or `platform`, so `invoice-processing` v4 waits for it;
this copy is re-vendored from the merge commit then, its bytes unchanged unless a review changed
them.

Re-pinned 2026-10-18 at `32b33ae`, the platform's `main` after #215 squash-merged
`round-17/b22-platform` (2026-10-18 00:58Z): its tree is the branch head `ec5c2e3`'s (`203781b`),
and all eight files are byte-identical to the copy above (each checked with `cmp` against
`32b33ae`'s, read with `git show`), so only the commit above moves. Its `manifest-validation.ts`
gives the ADR-0041 refusals below in the words quoted there: `test/manifest-rules.test.ts`'s
cases, run against the merged validator, each find the same refusal. The one word that differed,
older than Build 22 — more than six groups, "must contain at most 6 entries", where the port said
"must hold at most 6 items" — is aligned and bitten. `invoice-processing` v1 to v4 each pass the
merged schema and the merged `validateManifest`. The platform's `snoopy-backend/manifests/README.md` still words
the old rule ("group '<id>' has no step"); its validator is quoted here. Until a promotion carries
`32b33ae`, the live platform refuses a manifest declaring `titleByConnection` or `platform`;
`invoice-processing` v4 is registered by the platform's pin change once this repository's `main`
publishes its image.

Refreshed 2026-10-21 from the head of the platform's branch `round-18/backend` (its BUILD-PLAN
27.2.1, Round 18), not yet merged — as `dcb8ddb` and `1137ac9` were above, this repository's half
built beside the platform's. One file moved, additively: `automation-manifest.json`'s `display` gains
the optional `documentWords`, `{ singular, plural }`, each 1–40 characters — what a flow calls one
of the documents its runs return, and many, which the platform publishes on the catalog entry and
both clients and the run package print ("Invoice 1 of 3"; a flow that declares none, "Document 1 of
3"). ~~`manifests/invoice-processing.v7.json`~~ declares "Invoice" and "Invoices" (27.3.2). The other
seven files are byte-identical to `708ed6e`'s (each checked with `cmp`). Until that branch merges
and a promotion carries it, the live platform refuses a manifest declaring `documentWords`, so v7
is registered only by the platform's pin change after both; this copy is re-pinned to the merge
commit then, its bytes unchanged unless a review changed them.

Re-pinned 2026-10-21 at `d371251`, the platform's `main` after #231 squash-merged `round-18/backend`
(23:02:39Z): all eight files are byte-identical to it (each checked with `cmp` against
`git show d371251:schemas/<file>`), so only the commit above moves. The live platform accepts
`documentWords` once a promotion carries `d371251` — the pin that serves v7 (its BUILD-PLAN 27.4.1).

Refreshed 2026-10-24 from the head of the platform's branch `round-19/items`, `7a4baa6` (Round
19's contract: its ADR-0046, a flow's items), not yet merged — as `dcb8ddb` and `1137ac9` were
above, this repository's half built beside the platform's. Three files moved, additively:

- `automation-manifest.json`: the optional `items` block — `words` and `runWords`
  (`{ singular, plural }`, each 1–40 characters); `titleField` and the optional `groupField`,
  field keys; `fields`, 1–4, each a `key`, a `title`, an optional `description`, `required` and a
  `control`: `text`, with an optional `maxLength` of 1–200, or `select`, with 1–32 unique `options`
  of 1–40 characters, an optional `allowOther` and an optional `defaultValue`; `file` (`key`,
  `title`, `description`); `pipeline`, the item run's 1–8 steps (`id`, `title`, `description`);
  and `outputSchema`, the reading's, an object schema. ~~`manifests/candidate-reviewer.v1.json`~~
  declares one.
- `automation-invoke-request.json`: the optional `item` — `id`, `fields` (each a string) and
  `reading` (an object, or null on the item run itself) — and `readsItem`, whose one value is
  `true`, sent only on the item run. The SDK's `InvokeRequest` reads both
  (`packages/automation-sdk/src/item.ts`), and its runner runs `items.pipeline` on an item run.
- `automation-run-result.json`: the success branch's optional `title` (1–80 characters), `score`
  (an integer from 0 to 100) and `sections` (1–12, each a `title` of 1–40 characters and 1–40
  `entries`: a `title` of 1–120, and optionally a `subtitle` of 1–120, a `text` of 1–600 and a
  `url` of at most 2,048 starting `http://` or `https://` in either case). The platform also
  refuses a url a URL parser does not read as `http:` or `https:`, which a schema cannot say. The
  SDK's `boundedTitle`, `boundedScore` and `boundedSections`
  (`packages/automation-sdk/src/sections.ts`) bound what an automation returns to all of it.

The other five files are byte-identical to `d371251`'s, and all eight to `7a4baa6`'s (each checked
with `cmp`). **Re-pinned 2026-10-24** to `2d93d99`, the platform's `main` after #239 squash-merged that
branch: all eight byte-identical to it (`cmp`), and its validator's items refusals unchanged (only two
helpers' parameter types widened). Until that branch merges and a promotion carries it, the live platform refuses a
manifest declaring `items` and a result carrying `title`, `score` or `sections`, so
`candidate-reviewer` v1 is registered only by the platform's pin change after both; this copy is
re-pinned to the merge commit then, its bytes unchanged unless a review changed them.

Refreshed 2026-10-24, build 28, from the head of the platform's branch `round-19/feedback-b28`,
`cf17dbb` (Round 19's build 28 contract), not yet merged — as `7a4baa6` was above, this
repository's half built beside the platform's. Two files moved, additively:

- `automation-manifest.json`: `items` gains the optional `verdictWords`, `{ positive, negative }`,
  each 1–40 characters — what a run's verdict is called, which the platform publishes on the
  catalog's items and both clients print. ~~`manifests/candidate-reviewer.v2.json`~~ declares "Advance"
  and "Decline".
- `automation-run-result.json`: the success branch's optional `verdict`, `positive` or `negative`,
  which the platform keeps with the run and counts on its item. Beyond the schema, the result
  callback answers 400 with `details.field: verdict` when the run's pinned version declares no
  `items.verdictWords`, and on an item run (the platform's `snoopy-backend/docs/openapi/automations.yaml`).
  The SDK's `boundedVerdict` (`packages/automation-sdk/src/sections.ts`) keeps a verdict only when
  it is one of the two; `candidate-reviewer` v2 gives one on a candidate's run and never on a
  job's.

The other six files are byte-identical to `2d93d99`'s, and all eight to `cf17dbb`'s (each checked
with `cmp`). Re-pinned 2026-10-25 to `d0e4201`, #242's merge: all eight byte-identical to it
(`cmp`), the review between them having changed only the OpenAPI's words. Until a promotion
carries it, the live platform refuses a manifest declaring `verdictWords` and a result carrying
`verdict`, so `candidate-reviewer` v2 is registered only by the platform's pin change after it.

Refreshed 2026-10-26, blocks, from the platform's `main` after its #250 squash-merged, `388891e`
(Round 21, its BUILD-PLAN 29.1.1–29.1.2 and ADR-0048: ten blocks, and the pages a flow's manifest
orders). First copied from #250's head, `1e01827`, beside the platform's half, as `cf17dbb` was
above; the merge commit's tree is that head's (`dd74a58`), so only the commit moved. Two files
moved, additively:

- `automation-run-result.json`: the success and held branches' optional `blocks` (`$defs`), 1 to 60
  of the nine types an automation may send — `text`, `metric`, `badge`, `table`, `list`,
  `section` (one level deep: its 1–40 `blocks` are `$defs.emittedLeaf`, every type but a section),
  `file` (by `fileId`, an artifact id), `link` and `timeline`; never `questions` and never `open`,
  which are the platform's. Each string's length, and the characters it may hold, is the schema's,
  but a url's: the schema gives a url only its length and a pattern (`https://`, no whitespace), so
  the characters it may hold beyond that pattern are checked by the validator only. The SDK's types
  are `packages/automation-sdk/src/block-types.ts`, and its `boundedBlocks`
  (`packages/automation-sdk/src/blocks.ts`) holds what an automation returns to the rules below,
  which `packages/automation-sdk/test/blocks-bounds.test.ts` bites one by one.
- `automation-manifest.json`: `display` gains the optional `pages` — `flow`, `item`, `run` and
  `file`, each an ordered list of distinct parts from its closed set (flow: dashboard, steps,
  items; item: tiles, file, add, runs; run: files, outcome, result; file: viewer, reading). The SDK
  types it (`ManifestPages`, `PAGE_PARTS` in `packages/automation-sdk/src/manifest.ts`). No manifest
  here declares one: the platform draws today's flows in their default order (its ADR-0048 §7), so
  Invoice Processing and Resume Screening keep their versions.

The other six files are byte-identical to `d0e4201`'s, and all eight to `388891e`'s (each checked
with `cmp`). #250's merge was its deploy (ADR-0047), so the live platform takes a result carrying
`blocks` and a manifest declaring `pages`.

Refreshed 2026-10-27, block set v2, from the platform's `main` after its #252 squash-merged,
`71d8e1b` (Round 21, its BUILD-PLAN 29.1.15, the switch, and ADR-0048 amendment 1, point 9; this
copy and the SDK's are 29.1.16). Its #251 (`1746f4c`, block set v2's platform half) left all eight
files byte-identical; #252 moved two, additively:

- `automation-run-result.json`: the blocks an automation may send are twelve — the nine above and
  `image` (`{type, fileId, alt}`: one of the job's own files by its artifact id, and an `alt` of 1
  to 200 characters on one line; no url), `chart` (`{type, kind, title, points}`: a `bar` of 1 to
  24 points, none below 0, or a `line` of 2 to 60, each `{label, value, text?}`, a value at most
  1e15 in size) and `group` (`{type, title, sections}`: 1 to 12 sections, top level only, each a
  section of 1 to 40 leaves). `$defs.emittedLeaf` gains `image` and `chart`, so a section, and a
  group's section, may hold them. The SDK's types, `BLOCK_LIMITS` and `boundedBlocks` follow
  (`packages/automation-sdk/src/block-types.ts`, `packages/automation-sdk/src/blocks-limits.ts`,
  `packages/automation-sdk/src/blocks.ts`), bitten one by one in
  `packages/automation-sdk/test/blocks-bounds-v2.test.ts`, and the platform's emitted example of
  all twelve (`snoopy-backend/test/fixtures/emitted-all-twelve.json`, copied byte for byte into
  `packages/automation-sdk/test/fixtures/blocks/`) passes through `boundedBlocks` unchanged.
- `automation-manifest.json`: the item page's parts gain `scores`, the item's runs by score as a
  bar chart, which is opt-in (`PAGE_PARTS` in `packages/automation-sdk/src/manifest.ts`).

The other six files are byte-identical to `388891e`'s, and all eight to `71d8e1b`'s (each checked
with `cmp`). #252's merge was its deploy (ADR-0047), so the live platform takes all twelve types
and `scores`. No manifest here declares a page, and no flow sends a new type yet, so every
automation keeps its version.

Refreshed 2026-10-28, the menu, from the platform's `130e513` (its `main` after #254, Round 21's
self-contained flows PR 1; first copied at that branch's `38a2a80`). Nine files now, two moved:

- `platform-menu.json`, new, and not a JSON Schema: **the menu**, what a flow may use, emitted by
  the platform's `schemas:emit` from each part's one home there — the twelve `blocks`, the page
  parts (`pageParts`), the question forms, the setup, run-input and item-field controls, the
  triggers, the capabilities, the connection kinds (required or optional) and the providers' auth
  types; every provider the platform has a file for, with its id, display name, auth type, scopes
  and each operation's name, method and scopes (no URL and no secret); and its `limits` — the
  manifest's (`limits.manifest`), a model answer's token cap (`limits.modelAnswerTokens`), the
  models a call may name (`limits.models`), a version's slot (`limits.slot`) and the versions served
  (`limits.servedVersions`) — read there, never restated here.
  `/create-flow` reads it in place of the platform's files, `test/menu.test.ts` holds every flow's
  integrations and operation literals to it, and CI's review rows read it (README, "Build a flow").
  A flow that needs a provider or an operation it lacks is two pull requests: the platform's
  provider file first, then this copy re-pinned to its merge with the flow.
- `automation-model-request.json`: `maxOutputTokens`, optional, a whole number from 1 to the
  menu's `limits.modelAnswerTokens` — the most an answer may be; the platform sends the smaller of it and the owner's cap, and without
  it the cap. The SDK's `ModelRequest`, `MODEL_REQUEST_LIMITS.maxOutputTokens` and
  `maxOutputTokensProblem` follow (`packages/automation-sdk/src/model-request.ts`), held to the
  schema by `packages/automation-sdk/test/contract-model-request.test.ts`.

The other seven files are byte-identical to `71d8e1b`'s (each checked with `cmp`). The same pull
request makes the platform convert an enum value written in another case to the schema's spelling
for every flow (README, "Model calls"), which the SDK's `RecordingPlatform` copies.

Refreshed 2026-10-28, the review, from the platform's `3fd5cea` (PR #255's head), re-pinned to
snoopy-backend 27c3051 (#255), its squash merge, tree-identical, all nine files `cmp`-equal (ADR-0048
amendment 2, its BUILD-PLAN 29.4.2). Four files moved:

- `automation-manifest.json`: `select` joins the setup controls, with `options` (1 to 32, each 1 to
  80 characters, none twice) and `multiple`, a boolean; never a run input control.
- `automation-run-result.json`: `held.decisions`, optional, 1 to 40 `{id, label, detail?}` — the
  review of each change (`label` 1 to 120 characters, `detail` 1 to 200).
- `automation-invoke-request.json`: `continuation.decisions`, 1 to 40 `{id, decision}`, each
  `accepted` or `denied` — the answers to a saved review, which always continues, approved.
- `platform-menu.json`: the question form `review`, the setup control `select` and
  `limits.manifest.setupOptionLength` (80).

The other five files are byte-identical to `130e513`'s (each checked with `cmp`). The SDK's
`held({ decisions })`, `boundedDecisions`, `DECISION_LIMITS`, `answersOf` and the `select` control
(`packages/automation-sdk/src/review.ts`, `manifest.ts`) follow, held to these schemas by
`packages/automation-sdk/test/contract-review.test.ts`. PR #255 merged as `27c3051` and was
deployed 2026-10-28 23:26Z, so the live platform accepts a manifest declaring a `select` and a held
result carrying `decisions`.

Refreshed 2026-11-01, platform round 2, from snoopy-backend 10b5fae (#256; first
copied at its branch head `d9f7fe2`), the platform's ADR-0048 amendments 3 and 4 (its BUILD-PLAN 29.4.4). Eleven files now, two
new and five moved; all eleven `cmp`-equal to `10b5fae`:

- `automation-memory-get-request.json` and `automation-memory-put-request.json`, new: a flow's
  memory per workspace, `{key}` and `{key, value}` (a key `^[a-z0-9-]{1,64}$`); the callbacks answer
  `{value}` (null when absent) and `{keys}`, and a `null` value removes the key.
- `automation-manifest.json`: `display.category` gains `Healthcare`; a `select`'s `options` up to
  1,000, all strings or all `{value, label, group?}`; a run-input field's `multiple` and `maxFiles`
  (1 to 200); the capability `memory`; the run page's part `batch`; and `batch: {pipeline (1 to 8
steps), unitWords: {singular, plural}}`.
- `automation-invoke-request.json`: `batch: true` on a batch run and `unit: {parentRunId, index,
label, artifacts, data}` on its child; `continuation.decisions` up to 400.
- `automation-model-request.json`: `pages: {from, to}`.
- `automation-run-result.json`: a success's `units` (1 to 500 of `{label, artifacts, data}`); a held
  decision's `group` (1 to 120), up to 400 decisions.
- `platform-menu.json`: the provider auth type `none` and the provider `nppes` (the NPI Registry,
  `npi.lookup`), the capability `memory`, the page part `batch`, and `limits.batch`,
  `limits.memory`, `limits.runInput` and the setup option bounds.

The other four files are byte-identical to `27c3051`'s (each checked with `cmp`). The SDK follows
(`README.md`, "What an automation looks like", "Platform round 2"): `batch.ts`, `memory.ts`,
`SelectOption`, `artifactIdsOf` and `maxFilesOf` in `manifest.ts`, a decision's `group`, and the
recording double's answers in `testing-batch.ts` — held to these schemas and the menu's limits by
the SDK's `contract-v2.test.ts`. A flow pulls these in only after the platform's
merge and both clients ship (amendment 3's "Keeps").

Refreshed 2026-11-02, the manifest byte limit, from snoopy-backend d9297bc (#259, its §12.1 #319),
the platform's `main`, merged and live (the merge is the deploy). One file moved; all eleven are
`cmp`-equal to `d9297bc` (each copied with `git show d9297bc:schemas/<file>`):

- `platform-menu.json`: `limits.manifest.bytes`, 262144; what it bounds and the refusal's words are
  in "What the platform refuses beyond the schema", **Size, before the validator**.

The other ten files are byte-identical to `10b5fae`'s. `test/conformance.test.ts` holds every
`manifests/*.json`, as committed, to the menu's `limits.manifest.bytes`, read from this copy, and
`/create-flow`'s spec and review templates name the limit.

Refreshed 2026-11-03, Stage 1, from the head of the platform's branch `round-21/stage-1-platform`,
`7ae5d92` (its ADR-0048 amendment 5; not yet merged, so not live). Four files moved; all eleven are
`cmp`-equal to `7ae5d92` (each copied from a snapshot clone at that commit):

- `automation-manifest.json`: a setup field's `example` (1 to 40 characters, a text box's
  placeholder in place of "Optional") and `sectionId`; the manifest's `setupSections`, 2 to 6
  `{id, title}` (a title of 1 to 40), in place of the four fixed sections when declared.
- `automation-run-result.json`: the block `links` (1 to 8 `{label, url, brand?}`, a label of 1 to
  40, a url `http://` or `https://`, a brand one of `linkedin`, `github`, `huggingface`, `x`,
  `site`), at the top level and in a section; a held decision's `options`, 1 to 3 `{value, label}`
  of 1 to 120 characters each.
- `automation-invoke-request.json`: each of `continuation.decisions` is `{id, decision}` or
  `{id, other}`, `other` 1 to 120 characters — one of its change's offered values.
- `platform-menu.json`: the block type `links`, and `limits.manifest.setupExample` (40),
  `setupSections` (6) and `setupSectionTitle` (40).

The other seven files are byte-identical to `d9297bc`'s. The SDK follows: the `links` block
(`block-types.ts`, `blocks.ts`, `BLOCK_LIMITS.linksItems`), held to these schemas by
`packages/automation-sdk/test/blocks.test.ts` with the platform's `emitted-all-twelve` fixture as
of `7ae5d92` (a `links` block added, its name kept) copied in; and a change's `options` and the
answer `{id, other}` (`review.ts`: `DecisionOption`, `boundedDecisions`, `othersOf`;
`answerReview`), held to them by `packages/automation-sdk/test/contract-review.test.ts`. Until the platform's branch merges,
is deployed and both clients draw these, no served flow sends them; a flow that does waits for
that merge, and this copy is re-pinned to it first.

Refreshed 2026-11-04, Stage 2, from the head of the platform's branch `round-21/stage-2-platform`,
`50a24f7` (#266; its ADR-0049, health data, and ADR-0050, the EHR standard; not yet merged, so not
live). Two files moved; all eleven are `cmp`-equal to `50a24f7` (each copied from a snapshot of
that commit):

- `automation-manifest.json`: the optional top-level `dataProtection`, one of `hipaa` (its words in
  "What the platform refuses beyond the schema", below).
- `platform-menu.json`: `dataProtections` (`hipaa`); the provider auth type `smart-backend`; and the
  provider `ehr-fhir`, "EHR", `smart-backend`, its operations `binary.read`, `capability.read`,
  `conditions.search`, `encounter.read`, `notes.read` and `notes.search`, each but `capability.read`
  with its FHIR scope.

The other nine files are byte-identical to `0973082`'s. ICD-10 Code Check v4 declares
`dataProtection: 'hipaa'`; no flow here calls `ehr-fhir` yet. Until the platform's branch merges
and is deployed, an older platform registers a manifest declaring the field, ignores it and sends
its calls to OpenRouter (its `validateManifest` refuses no unknown top-level key), so v4 merges only
after it.

Refreshed 2026-11-14, a connection's operations, from snoopy-backend 926321f (#283, Round 22's
BUILD-PLAN 30.2), the platform's `main`, merged and deployed. Two files moved; all eleven are
`cmp`-equal to `926321f` (each copied with `git show 926321f:schemas/<file>`):

- `automation-manifest.json`: a connection's optional `operations`, 1 to 64 unique names of at
  most 60 characters, each one or more dotted names (its words in "What the platform refuses
  beyond the schema", **`requiredConnections`**, below).
- `platform-menu.json`: `limits.operationsPerConnection` (64) and `limits.operationLength` (60).

The other nine files are byte-identical to `50a24f7`'s. No flow here lists `operations` yet: a
connection listing none keeps the platform's check of the provider file alone. The platform's
build-43 pull request (#285, merged as `ee72d96`; its BUILD-PLAN 30.13.1, a file field may be
required) changes no schema file: all eleven are `cmp`-equal to `ee72d96`'s too; its words are in
"`trigger`", below.

Refreshed 2026-11-25, ways to start, from the head of the platform's branch `round-22/triggers`,
`6cc381f` (#306; its ADR-0053, on its `main` ed61fe2, #305, its ADR-0054), squash-merged the same
day as `3b14d58`, whose tree is `6cc381f`'s, and deployed. Three files moved; all eleven are
`cmp`-equal to `6cc381f` (each copied from its clone at that commit, and checked with
`git show 6cc381f:schemas/<file>`) and to `3b14d58` (each read from GitHub at that commit, after
the merge):

- `automation-manifest.json`: `triggers`, 1 to 4 ways to start, each the trigger object, the
  manifest declaring exactly one of `trigger` and `triggers` (a top-level `oneOf`); a way's
  `event`, one of `patient-view`, `order-select`, `order-sign` (its words in "`trigger`, or
  `triggers`", below).
- `automation-invoke-request.json`: `startedBy`, one of `schedule`, `webhook`, `manual`,
  `provider-event`: which way started the run (absent on a run made before).
- `platform-menu.json`: `limits.triggers` (4); `providerEvents` (`ehr-fhir`: the three hooks); the
  trigger `provider-event`; the provider auth type `smart-launch`; and `ehr-fhir` as a clinic user's
  sign-in (ADR-0054): `smart-launch`, SMART v1 `user/` scopes in place of `system/` ones with
  `openid`, `fhirUser` and `offline_access`, and the operations `diagnoses.search`,
  `encounters.search`, `patients.search` and the one write, `notes.create`.

The other eight files are byte-identical to `926321f`'s. ICD-10 Code Check v6 declares `triggers`
and calls the EHR (its README's "v6"); the SDK's `InvokeRequest` does not type `startedBy` yet, and
the flow reads it from the request whole (`automations/icd10-code-check/src/v6/paths.ts`). Ajv's
`strictRequired` refuses the manifest schema's `oneOf` (each branch's `required` names a property
only the top level defines), so this repository's three validators of it turn that one rule off
(`packages/automation-sdk/test/published-schemas.ts` says why). Production has served `3b14d58`
since its deploy (`/health/live` names the commit, and its three contract hashes are those of
`3b14d58`'s `snoopy-backend/docs/openapi.yaml`, `snoopy-backend/docs/openapi/automations.yaml` and
`snoopy-backend/docs/openapi/connections.yaml`, read 2026-11-25), so a check that reads the
deployed contract passes; v6 merges after it, as it had to.

Refreshed 2026-11-29, the four EHR vendors, from the head of the platform's branch
`round-22/four-ehrs`, `49e0217` (#309, its ADR-0055), squash-merged the same day as `f387149`,
whose tree is `49e0217`'s, and deployed (its cd.yml run 46236966940). One file moved; all eleven
are `cmp`-equal to `49e0217` (each copied with `git show 49e0217:schemas/<file>`) and to `f387149`
(each checked with `cmp` against a clone at that commit, after the merge):

- `platform-menu.json`: each provider's `icon` and `category`; `ehr-fhir`'s vendors, eight, each
  with its `id`, `label`, `icon`, `test` (the test systems), `operations` and `events`;
  `connectionMarks`, the brand marks a connection is drawn with, and `connectionMarkExceptions`,
  each provider whose own icon is no brand mark, with its reason (`ehr-fhir`'s: its vendors' are
  drawn). `ehr-fhir` keeps its `displayName` "EHR" and gains a read pair for every resource the
  four vendors' test systems read, and `diagnoses.create`.

The other ten files are byte-identical to `3b14d58`'s. How a connection is drawn has one home,
`snoopy-backend/providers/README.md`, "The face"; `test/menu.test.ts` holds each flow's connection
to the menu's name and marks. A vendor does only what it lists: a call it does not list is refused
403 `vendor_operation_unsupported` before anything is sent (`snoopy-backend/docs/openapi/connections.yaml`),
and `notes.create` is Epic's and Oracle Health's alone (ICD-10 Code Check's README, "v7"). The
platform names the author of a note from the signed-in user and refuses a body naming `author`.
`f387149` was deployed by its cd.yml run 46236966940 (a success, ended 2026-11-29 07:21:53Z, read
from GitHub). ICD-10 Code Check v7's note's author and the refusal its write reads are
#309's, so v7 merges after #309 is deployed (the session's order), as it was on 2026-11-29.

`test/architecture.test.ts` validates every file in `manifests/` against
`automation-manifest.json` verbatim; `test/conformance.test.ts` validates the template
directory's example manifest the same way.

## What the platform refuses beyond the schema

The schema says everything a JSON Schema can. The platform's `validateManifest`
enforces these further rules at registration, and its result callback those for a result's
blocks, quoted in its own refusal words so a refusal is read here before it is received. This
section is vendored from the platform's `snoopy-backend/manifests/README.md` (ADR-0020 §2); bounds
named as "N" are its `LIMITS`. "A flow's pages" and "A result's blocks" are copied from its README
at `71d8e1b`, the `select` words in "`setup[]`" and "A held result's `decisions`" at `27c3051`,
amendments 3 and 4's words (`setup[]`'s options, `trigger`'s `multiple` and `maxFiles`, `batch`, a
decision's `group`, the `memory` capability) at `10b5fae`, "Size, before the validator" at
`d9297bc`, and amendment 5's words (`setup[]`'s `example` and `setupSections`, the `links` block, a
decision's `options` and an `other` answer) at `7ae5d92`, and `dataProtection`'s at `50a24f7`
(its registration rule from `snoopy-backend/packages/contracts/src/data-protection.ts`), a connection's
`operations` and the `ehr-fhir` new-version rule at `926321f`, the required `artifact` field at
`ee72d96` (#285, the platform's build-43 pull request), and "`trigger`, or `triggers`" at
`6cc381f` (#306, ADR-0053), its file paths written from `snoopy-backend/`.

**Size, before the validator** — a deploy's `flow-up` takes at most `limits.manifest.bytes`
of the committed file, counted as committed (pretty-printed JSON, its
whitespace included), and refuses more with "the manifest is over 256 KiB" before the
validator runs. The one home is `FLOW_MANIFEST_BYTES` in `snoopy-backend/deploy/host-deploy.sh`;
`schemas/platform-menu.json` publishes it (snoopy-backend §12.1 #319).

**Identifiers** — `templateId`, `requiredConnections[].providerId`, `pipeline[].id`:
"must be lowercase letters, digits, and hyphens, starting with a letter", within the id
length. `setup[].key`: "must be camelCase, starting with a lowercase letter".

**Text** — every display string: "must not be empty", "must be at most N characters"
(`displayName` and provider `operation` are shorter).

**`pricing.monthlyPriceUsd`** — "must be a non-negative number"; "must not have sub-cent
precision".

**`display.category`** — "must be one of: HR, Accounting, Finance, …" — one of the sixteen team
kinds, spelt exactly (ADR-0036): a flow added from the catalog goes to the workspace's team of its
category. The schema says it as an `enum`.

**`dataProtection`** (ADR-0049, C1) — optional; "must be one of: hipaa" (the schema's `enum`,
`DATA_PROTECTIONS`), in any department. `hipaa` says the flow's runs carry health data: their
model calls go only to the BAA gateway, their emails and pushes say only that a result is
ready, and the workspace accepts the health data agreement before the flow is added or run.
The validator checks its value and nothing more — a stored Healthcare manifest without it,
ICD-10 Code Check v1–v3, still reads. A NEW version of a Healthcare flow without it is refused
when it registers: "dataProtection: is required for a Healthcare flow, whose runs carry health
data". **A new version only** (`newVersionProblems`, at registration; ADR-0049 Amendment 3, at
`926321f`): a flow that connects `ehr-fhir` is refused without `hipaa` — "must be hipaa for a flow
that connects ehr-fhir, whose runs carry health data" — and without that connection's
`operations` — "is required of a flow that connects ehr-fhir: name each operation it calls". A
version registered before the rule is never re-judged.

**`requiredConnections`** — a `providerId` "is declared more than once" is refused; the
schema's `uniqueItems` compares whole entries, the validator compares `providerId`
alone, which is stricter. Its **`operations`** (ADR-0051 decision 2, at `926321f`) — optional on
each connection: absent, the flow may call every operation the provider's file declares, as
before; present, only these, and Runs refuses any other call 403 `operation_not_declared`.
Refused: an empty list, "must name at least one operation"; over 64, "must contain at most 64
entries"; a name over 60 characters, "must be at most 60 characters"; a name outside the provider
file's pattern for an operation, "must be one or more names joined by dots, each starting a-z and
continuing a-z, A-Z or 0-9, e.g. chat.postMessage"; a repeat, "is declared more than once".
`flow-up` refuses a name the provider file lacks: "requiredConnections[<i>].operations[<j>]: <op>
is not an operation snoopy-backend's providers/<id>.json declares". **`requiredCapabilities`** — each "is declared more than
once" refused; here `uniqueItems` is exact.

**`service.origin`** — "must be an absolute URL"; "must use https, or http only for a
non-routable host"; "must not embed credentials"; "must be an origin with no path";
"must not carry a query string"; "must not carry a fragment"; "must be exactly an
origin" — the text you wrote, minus one trailing slash, must equal the origin a URL
parser derives from it, so uppercase, percent-encoding and a port outside 0–65535 are
refused.

**`service.serviceAccount`** — "must be a service account address ending in
.iam.gserviceaccount.com".

**`setup[]`** — a `key` "is declared more than once" refused; `required` "must be a
boolean"; `defaultValue` "must be a `<type>` for a `<control>` control" and, for
`money`, "must not be negative". A `select` (ADR-0048 amendment 2) "must declare at least 1
option", at most `ITEM_LIMITS.options`, each within `LIMITS.setupOptionLength`, none "declared
more than once"; `multiple` "must be a boolean"; on any other control `options` and `multiple`
are each "only meaningful on a 'select' control". Its options (amendment 3) are all strings, each
within `LIMITS.setupOptionLength`, or all `{value, label, group?}` objects, at most
`LIMITS.setupOptions` (1,000) — one mixed in "must be an object, as the other options are";
another key "is not an option property"; `value` within `LIMITS.setupOptionValueLength` and "must
be printable ASCII characters"; `label` and `group` within their `LIMITS`; `group` "must be on
every option or on none". Its default names values, never labels: "must be one of the field's
options", or with `multiple` "must be a list of the field's options", "must not name an option
more than once" and "must name at least 1 option". A saved value takes the same words, and a
required one saved as `[]` "is required by the manifest". An `example` (ADR-0048 Amendment
5, a text box's placeholder) is within `LIMITS.setupExample` and "is only meaningful on a
'text' control". **`setupSections`** (Amendment 5), optional, are checked both ways:
declared, they "must declare at least 2 sections", at most `LIMITS.setupSections`, each
`{id, title}` — another key "is not a property", an `id` "is declared more than once"
refused, a `title` within `LIMITS.setupSectionTitle` — and one no field names "holds no
setting"; every field then "needs a sectionId when setupSections are declared" and its
`sectionId` "must name a declared section". Undeclared, a field's `sectionId` "is only
meaningful when setupSections are declared", and the fields keep today's four sections.

**`trigger`, or `triggers`** (ADR-0053, at `6cc381f`) — a manifest declares one of the two:
`triggers` "is declared with trigger: a manifest declares one or the other", and "must declare at
least 1 way to start", at most `limits.triggers` (4); each entry takes `trigger`'s keys and no
other ("is not a trigger property"), and an entry "is the kind of another entry: at most one of
each kind" but a `provider-event` one, which "names the connection and event of another entry"
only when both repeat. Each way: `connection` "is only meaningful when kind is 'provider-event'";
`everySeconds` "is only meaningful when kind is 'schedule'" and must lie within the
platform's schedule bounds; a `provider-event` way cannot name a connection the manifest does
not declare, "must name a provider whose events the platform receives" (the menu's
`providerEvents`), and its `event` "is required when kind is 'provider-event' and must be one of"
its provider's events, an `event` elsewhere "is only meaningful when kind is 'provider-event'"; it
"must name a required, not optional, connection" only when the optional connection's events are
the flow's only ways to start (beside another way, it is on only for a flow whose setup chose the
connection); a trigger kind the platform does not implement is refused at registration. A
subscription's `triggerKind` is its FIRST way's kind, and the run's `startedBy` says which way
started it. `input` (ADR-0030) "is only meaningful when kind is 'manual'" — the manual way's; each field takes the
setup field's properties except `section` and `notifies` — anything else "is not a run input
property" — and its `control` is `text`, `money`, `toggle`, `email` or `artifact` (never `select`); an `email`
value "must be an email address for an email control"; an `artifact` field may be `required`
(ADR-0030, 2026-11-14, at `ee72d96`, #285, its BUILD-PLAN 30.13.1: the run start
refuses a run without it, 422) and a default "is not meaningful for an artifact control" — a file
is uploaded, never shared; its `multiple` (amendment 3; since amendment 4 every
file goes into ONE run, its value a list of 1 to `maxFiles` upload ids) "must be a boolean" and on
any other control "is only meaningful on an 'artifact' control"; its `maxFiles` (amendment 4: 1 to
200, default 50, Runs refuses a longer list) "is only meaningful on a field with multiple"; a key
"is declared more than once" refused.

**`batch`** (ADR-0048 amendment 4) — optional; its manual run is a batch run, which runs
`batch.pipeline` and may answer `units` (1 to 500, each a one-line label of 1 to 120, 1 to 50 of
the run's files with an optional PDF page range, data of at most 8 KiB), each queued as a waiting
child run of `pipeline`, invoked with `unit`. `batch` "needs a trigger of kind 'manual': a person
starts a batch run" (a `manual` way among the ways, at `6cc381f`; a run another way starts is one
plain run), "needs an artifacts block: a unit names the run's files" and "is not declared with
items: a first run is an item run or a batch run"; `batch.pipeline` "must declare at least 1 step"
(at most 8), each step its own ("is a pipeline step id: a batch run reports its own steps");
`unitWords` `{singular, plural}`, 1 to 40 each. The run page then holds the `batch` part ("must
hold batch: no flow can leave it out"); any other flow's "needs batch: the flow declares none".
`requiredCapabilities` may name `memory` (amendment 3), a platform capability that asks no AI
consent; the model route refuses it.

**`pipeline`** — "must declare at least the trigger step"; a step `id` "is declared more
than once" refused; "only the first step may be a TRIGGER".

**Optional connections and the vendor choice** (ADR-0037, from `9516c0e`) —
`requiredConnections[].optional` "must be a boolean"; a `connection` setup field "must be
'connections' for a connection control" (its `section`), "must be false for a connection
control" (`required`) and "must be 'none' for a connection control" (`defaultValue`); a
choice "is only meaningful when requiredConnections has an optional entry"; a manifest with an
optional connection and setup fields but none of them a choice: "an optional connection needs
one setup field with control 'connection'"; a `provider-event` trigger "must name a required,
not optional, connection".

**One connection per step** (ADR-0040, Build 21) — "only one setup field may have control
'connection'" is gone: a manifest may declare one connection field per step that uses one. A
field's `providers` "is only meaningful on a connection control", "must name 1 to 16
providers", each "must name optional connections only" and none "is declared more than once";
with two or more connection fields, each "with more than one connection field, each must name
its providers", and none "names <id>, which another connection field names"; every optional
connection is chosen by one field — "optional connection '<id>' is chosen by no connection
field" — or by a manifest's one field that names none, which chooses among them all. A setup
field's `group` "must name a declared group", and without `groups`, "group is only meaningful
when groups are declared". A flow's choice "must be 'none' or one of this field's providers".

**Step groups** (ADR-0037, from `9516c0e`) — `groups` "must declare at least 2 groups", an
id "is declared more than once" refused, a key besides `id`, `title`, `description`,
`titleByConnection` and `platform` "is not a group property"; each step's `group`: "every step
needs a group when groups are declared", "must name a declared group", "the trigger step belongs
to the first group", and without `groups`, "group is only meaningful when groups are declared".
Steps may come back to a group — v2's `verify-read` follows `check-document`.

**A step that is a setting, the platform's step, a title by connection** (ADR-0041, Build 22;
its `manifest-validation.ts` at `32b33ae`, in its words) — a group no pipeline step names is
a step that is a setting, named by at least one setup field's `group`, or the platform's: else
"group '<id>' has no step and no setting" (it was "group '<id>' has no step"). A group's
`platform` "must be email"; "only one group may be the platform's"; "the platform's step is the
last group"; "no pipeline step may be in the platform's step"; "no setting may be in the
platform's step". A `titleByConnection`'s `field` "must name a connection field"; each of its
`titles[].providerId` "must be one of that field's providers" — its `providers`, or every optional
connection for a manifest's one field naming none — and none "is declared more than once"; 1–16
titles of 1–40 characters, as the schema says. Groups stay at most 6: "must contain at most 6
entries". `test/manifest-rules.ts` ports every rule in this section, and
`test/manifest-rules.test.ts` holds every manifest here to them, each refusal bitten.

**`artifacts`** — media types "must be a media type, optionally with a \* subtype"; an
empty list "must declare at least one media type — omit `artifacts` entirely to accept no
files"; `maximumSizeBytes` "must be a positive integer" and at most 100 MiB. In the schema
as well since the platform's 25.2.21 (2026-10-10), from the same constants: until then a
manifest declaring `artifacts` passed the validator and failed this copy of the schema.
Since its 25.2.28 (2026-10-10, merged 2026-10-11 as `7086e5e`) two optional limits, measured from the file's
bytes when its upload is sealed: `maximumPdfPages` and `maximumImageSidePixels` each "must
be an integer from 1 to N" (1,000 and 20,000); beside either, every accepted type "must be
application/pdf, image/jpeg or image/png when a page or pixel limit is declared" (the types
the platform measures, which the schema cannot say); and any other key "is not an artifacts
property", as the schema's `additionalProperties: false` already refused it.

**A flow's items** (ADR-0046, Round 19; its `manifest-validation.ts` at `2d93d99`, in its
words — `snoopy-backend/manifests/README.md` names them since its #239) — `items` "needs
trigger.kind 'manual': a person makes an item and starts its runs" and "needs an artifacts block:
an item is made from a file"; a key the schema does not name "is not an items property" (and so
in a field, the file, a step and the words); a field's `key` camelCase, none "is declared more
than once"; `options`, `allowOther` and `defaultValue` each "is only meaningful on a 'select'
field", and `maxLength` "is only meaningful on a 'text' field"; a select "must declare at least 1
option", none "is declared more than once", and its `defaultValue` "must be one of options";
`titleField` "must name a field of items.fields" and "must name a required field: its value names
the item"; `groupField` "must name a 'select' field of items.fields"; `file.key` "must not be a key
of items.fields" and "must not be a key of trigger.input"; an item step's `id` shaped as a step
id, none "is declared more than once", and none "is a pipeline step id: an item run reports its
own steps"; `outputSchema.type` "must be 'object': the reading is an object", every keyword in it
one the platform holds an output to — else "uses <keyword>, which the platform cannot hold an
output to" — nested at most 32 levels. A manifest accepting a type outside PDF, JPEG and PNG
declares no page or pixel limit (`artifacts`, below). Since `cf17dbb` (build 28), `verdictWords`
"must be an object", a key besides `positive` and `negative` "is not a verdict word", and each word
is a display string of at most 40 characters ("Text", above); of these only a blank word, "must not
be empty", is one the schema cannot say. `test/manifest-items.ts` ports the rules here the schema
cannot say, `test/manifest-rules.ts` the `artifact` field's one rule above (no default), and
`test/manifest-items.test.ts` bites each.

**A flow's pages** (ADR-0048 decision 5; `pagesProblem` in `snoopy-backend/packages/contracts/src/pages.ts`) —
optional; each refusal names its path under `display.pages`. `display.pages` "must be an object";
a key besides `flow`, `item`, `run` and `file`, at `display.pages.<key>`, "is not a page: flow,
item, run, file". A page sent, at `display.pages.<page>`, "must list at least one part"; each part,
at `display.pages.<page>[n]`, "must be one of:" that page's parts (`PAGE_PARTS`) and none "is listed
more than once" — the schema says these as well (`PAGES_SCHEMA`). The item page's parts are
`tiles`, `file`, `add`, `runs` and, since the switch (ADR-0048 amendment 1, point 3b; BUILD-PLAN
29.1.15), `scores`, a bar chart of its runs by score, which is opt-in: a page left out never gets it.
Beyond the schema, at the part: any part of the item page, `scores` among them, and the flow page's
`items`, "needs items: the flow declares none"; `tiles` "needs items.verdictWords: no tile could be
named". At the page: the run page "must
hold outcome: no flow can leave it out" and `result` likewise; the item page `add` and `runs`
likewise. A page left out is given today's order (`resolvePages`), which the Catalog publishes as
`Subscription.pages`.

**A result's blocks** (ADR-0048 decision 3; `emittedBlocksProblem` in
`snoopy-backend/packages/contracts/src/blocks-validation.ts`, the bounds its `BLOCK_LIMITS`) — refused by the
result callback with a 400 whose `field` is the path and whose sentence starts with it,
`blocks[2].items[0].url must be an https URL`; a refused result stores nothing. At `blocks`: "must
list 1 to 60", "must hold at most 300 blocks in all" (a section's blocks counted, and a group, each
of its sections and their blocks), "must hold at most 20 images in all" (those in a section and in
a group's section counted) and "must be at most 98304 bytes as JSON" (96 KiB of UTF-8). A block, a
section's block, a group's section, a row, an item, a point, a column or a badge "must be an
object"; a `type` "must be one of: text, metric, badge, table, list, section, file, link, timeline,
image, chart, group, links" (image, chart and group since the switch, ADR-0048 amendment 1, point 9; links since amendment 5); a
`type` of `questions`, at any depth, and a key `questions` or `open` on any object "is the
platform's"; a section's block whose `type` is a section "must not be a section: sections are one
level deep", and one whose `type` is a group "must not be a group: groups are top level only"; any
other key "is not an accepted field" (an image's `url`, and a list's `searchable` or a row's
`valueTone`, which only the platform sets, among them), and a required one missing "is required".
**An image** is `{type, fileId, alt}`: `fileId` "must be an artifact id", one of the run's own
files (a file the run does not hold is drawn as "This file isn't available."), and `alt` 1 to 200
characters on one line. **A chart** is `{type, kind, title, points}`: `kind` "must be one of: bar,
line"; `points` "must list 1 to 24" on a bar and "must list 2 to 60" on a line, each `{label, value,
text?}` with a `label` and a `text` of 1 to 40; a `value` "must be a finite number", "must be at
most 1e15 in size" and, on a bar, "must not be below 0 on a bar chart". **A group** is `{type, title,
sections}`, top level only: `sections` "must list 1 to 12", each one "must be a section" and is held
as a top-level section is (1 to 40 leaves, an image or a chart among them). **A links block**
(amendment 5) is `{type, items}`: `items` "must list 1 to 8", each `{label, url, brand?}` with a
`label` of 1 to 40 on one line, a `brand` that "must be one of: linkedin, github, huggingface, x,
site", and a `url` held as any url is, except that it may be `http://` — "must be an http or https
URL" — which the platform upgrades to `https://`. Lists, each "must list N to M": a section's `blocks` 1 to 40, a
metric's `items` 1 to 4, a table's `columns` 2 to 3 and `rows` 1 to 200, a list's `items` 0 to 100
and a timeline's `items` 1 to 50; a row's `cells` "must hold N cells, one per column". Strings
"must be 1 to N characters": a text's `text` 2,000 and a list item's `text` 600, line breaks kept;
a title 120; a subtitle, a note, the first cell, a list's `empty` and a timeline item's `sub` 200;
a label, a value, a `valueLabel`, a badge's `text` and a lead 40. A row's later cells may be empty,
"must be at most 200 characters". Every string: "must not contain a NUL character or half of a
surrogate pair", "must not contain a control character" (a tab and a line break aside), "must be
one line" except a text's and a list item's `text`, and "must not contain anything shaped like an
HTML tag" (`<` then a letter, `!`, `/` or `?`). A `url`, 1 to 2,048 characters: "must be an https
URL" (parsed, `https:`, a host, and written `https://` in any case), "must not contain white
space" — both as the schema's pattern refuses them, where the parser would trim, strip or encode
white space and add a missing "//" (its SYSTEM-MANIFEST §12.1 #312) — and "must not name a user or a password". A `fileId` "must be an artifact id"; a `tone`, `style`, `align` or `state` "must be one
of:" its values; a `muted`, `strong` or `divided` "must be true or false". The schema
(`automation-run-result.json`, from its `blocks-schema.ts`) cannot say the 300, the 20 images, the bytes, the cells
per column, that only the first cell must be non-empty, a half surrogate, a tag, a NUL or a control
character in a url, the url's parse or its user. The route itself (`snoopy-backend/apps/runs/src/routes-callbacks.ts`,
at `blocks`): "blocks is not allowed with sections: send one or the other", the same with
`details`, and "blocks is not allowed when the outcome is failed". The SDK refuses blocks beside `sections` or `details` before sending, in
those words, and `boundedBlocks` cuts or leaves out the rest (`README.md`, "What an automation
looks like").

**A held result's `decisions`** (ADR-0048 amendment 2; `heldDecisionsProblem` in
`snoopy-backend/packages/contracts/src/held-decisions.ts`) — `held.decisions` "must list 1 to 400"
(40 before amendment 3); each is `{id, label, detail?, group?}`, anything else "is not an accepted
field"; an `id` "must be
lowercase letters, digits and hyphens, starting with a letter" and one "is listed more than once"
is refused; `label` "must be 1 to 120 characters", `detail` "must be 1 to 200 characters" and
`group` (amendment 3, the heading a client draws the change under, in the order sent) "must be 1
to 120 characters", each one line with nothing shaped like a tag; a `group` "must be on every
change or on none". A change may offer `options` (amendment 5, values a person may pick in its
place): they "must list 1 to 3", each `{value, label}` — another key "is not an accepted field" —
each "must be 1 to 120 characters" on one line, and a `value` "is listed more than once" is
refused. The decision route then takes one answer per change:
"decisions must answer every change once"; each answer "must hold exactly one of decision and
other", and an `other` names one of its change's offered values (`unofferedOther`). The SDK's
`boundedDecisions` holds a flow's list to these before sending (`packages/automation-sdk/src/review.ts`).

**Arrays** — connections, capabilities, setup fields, run input fields, pipeline steps,
scopes per connection and operations per connection each "must contain at most N entries".

**At registration** — the filename must match `templateId` and `version`; a registered
version is immutable; `service.origin` and `service.serviceAccount` are unique across
registered versions.
