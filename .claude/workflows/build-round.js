export const meta = {
  name: 'build-round',
  description:
    'Build one round across up to three repository clones: design, the standards check, lanes, one review pass, land, and hygiene always last (ENGINEERING-STANDARD (i)).',
  whenToUse:
    "A round of work with a task and one to three lanes, each a repository clone; pass args { session, task, lanes: [{ repo, clone, mechanical }], roles?, backend?, gateLock? }, session the session's scratch folder, roles the role agents (ENGINEERING-STANDARD (g)) the session's agent list holds. Briefs, sheets, summaries and verdicts travel inline; nothing is written outside the clones. Without backend (a flow developer with only snoopy-automations) hygiene reports the kit's quick-hygiene facts.",
  phases: [
    { title: 'Design', detail: 'the plan and one brief per lane, returned' },
    { title: 'Standards', detail: "role agents' sheets: the backend's first, one round each way" },
    { title: 'Lanes', detail: 'at most three builders; one heavy gate at a time' },
    { title: 'Review', detail: "one pass per lane: its repository's role agent, or the reviewer" },
    { title: 'Land', detail: 'push, the PR, the required check' },
    { title: 'Hygiene', detail: 'hygiene --clean, then --strict (the run only, no backend); last' },
  ],
};

// ENGINEERING-STANDARD (i) is this file's one description (stages, agents, failures, the result
// channel). Nothing is written outside the repository copies (BUILD-PLAN 30.17); each lane's
// verdict and land are recorded by lane index as each stage finishes. Hygiene runs last (A4).
const MAX_AGENTS = 3;
const input = args ?? {};
const { session, backend, task } = input;
const lanes = Array.isArray(input.lanes) ? input.lanes : [];
if (!session || !task || lanes.length === 0) {
  throw new Error(
    'build-round needs args { session, task, lanes: [{ repo, clone }], backend? }: session, the ' +
      "session's scratch folder (hygiene's --session), replaced runDir; briefs, summaries and " +
      'verdicts travel inline (BUILD-PLAN 30.17)',
  );
}
const INSTALLED_LOCK = '~/.claude/autom8x/gate-lock.mjs';
/** Every stage's result, in its reply; nothing is written outside a repository copy (guard #10). */
const summary =
  'Return in your reply a summary of 2 KB or less: what you did, the gates with their counts, ' +
  'and the leftovers list (what you started and stopped, and anything left). Write no summary, ' +
  'note or log file anywhere: files only inside a repository copy (the owner, 2026-11-14).';
/** A short one-line form of an agent's text, for a gap or a log line. */
const clip = (text) => `${text ?? ''}`.replace(/\s+/gu, ' ').slice(0, 200);
const between = (gate) =>
  `run only between \`${gate} acquire <label>\` and \`${gate} release <label>\`; always release`;
// local-ci takes the gate lock itself, so no step wraps it (one wrapped waited 90 minutes, #353).
const LOCAL_CI =
  " The backend's `node scripts/local-ci.mjs` takes the gate lock itself: run it without " +
  'acquiring, never inside an acquire.';
const heavy =
  (input.gateLock
    ? `Heavy steps (npm ci, verify, a whole test run, Docker) ${between(input.gateLock)}.`
    : `Heavy steps (npm ci, verify, a whole test run, Docker): if ${INSTALLED_LOCK} ` +
      `exists, they ${between(`node ${INSTALLED_LOCK}`)}; if it does not, run one heavy step at ` +
      `a time in this lane.`) + LOCAL_CI;
/** Each repository's change-aware gate, run at land before any push ((i); §12.1 #357). */
const LAND_GATES = {
  'snoopy-backend':
    "`node scripts/ci-classify.mjs --plan --run` (records: ci.yml's light steps; anything " +
    'else `CI=true npm run verify`)',
  snoopy:
    'the change audit (.claude/agents/change-auditor.md) and ' +
    '`node scripts/audit/record-pass.mjs`, then the push, whose pre-push hook runs ' +
    '`node scripts/change-class.mjs` (the change-aware gate)',
  'snoopy-mobile': '`node scripts/change-class.mjs --run` (its pre-push hook runs the same set)',
  'snoopy-automations': '`npm run verify`',
};
const landGate = (repo) => LAND_GATES[repo] ?? '`npm run verify`';
/** Each repository's role agent (ENGINEERING-STANDARD (g); claude-install.mjs's ROLE_AGENTS). */
const ROLES = {
  'snoopy-backend': 'backend',
  snoopy: 'web-frontend',
  'snoopy-mobile': 'mobile-frontend',
  'snoopy-automations': 'flows',
};
/** A lane's role agent when the session holds it (`roles`), else null: the reviewer reviews it. */
const roleOf = (lane) =>
  Array.isArray(input.roles) && input.roles.includes(ROLES[lane.repo]) ? ROLES[lane.repo] : null;
const OPUS_HIGH = { model: 'opus', effort: 'high' };
const [str, bool] = [{ type: 'string' }, { type: 'boolean' }];
const listOf = (items) => ({ type: 'array', items });
const shape = (properties) => ({ type: 'object', properties, required: Object.keys(properties) });
/** A design's answer: whether the task is a build, the plan (or why not), one brief per lane. */
const DESIGN = shape({ build: bool, plan: str, briefs: listOf(shape({ repo: str, brief: str })) });
const VERDICT = shape({
  verdict: { type: 'string', enum: ['PASS', 'FAIL', 'UNKNOWN'] },
  findings: str,
  fixes: { type: 'number' },
});
/** A role agent's sheet (its job (a)), and its answers on the way back. */
const SHEET = shape({ sheet: str, breaks: listOf(str), asks: listOf(shape({ to: str, q: str })) });
const ANSWERS = shape({ answers: str, open: listOf(str) });
const gaps = [];
const message = (error) => String(error?.message ?? error).slice(0, 200);
/** One call; a throw is a failure, never the end of the run. */
async function attempt(run, extra) {
  try {
    return { out: await run(extra) };
  } catch (error) {
    return { out: null, why: `it threw (${message(error)})` };
  }
}
/** A retry's first words: the failure named and, for a step not safe to repeat, what to read first. */
const retryText = (why, resume) =>
  resume
    ? `An earlier attempt at this step failed (${why}) and may already have done part of it. ` +
      `Before anything else, ${resume}; continue from what it did and never redo it. `
    : `An earlier attempt at this step failed (${why}). `;
/** One run, then one more with the failure named, then a named gap; `resume` reads what it did. */
async function once(label, run, resume) {
  const first = await attempt(run, '');
  if (first.out) return first.out;
  const why = first.why ?? (first.out === null ? 'it ended with an error' : 'it returned nothing');
  log(`${label}: ${why}; one retry${resume ? ', resuming from what the first attempt did' : ''}`);
  const second = await attempt(run, retryText(why, resume));
  if (second.out) return second.out;
  const why2 =
    second.why ?? (second.out === null ? 'it ended with an error' : 'it returned nothing');
  gaps.push(`${label}: failed twice (${why}; then ${why2})`);
  return null;
}
/** Each item through `stages`, MAX_AGENTS at a time; each stage records its own result. */
async function inBatches(items, ...stages) {
  for (let i = 0; i < items.length; i += MAX_AGENTS) {
    await pipeline(items.slice(i, i + MAX_AGENTS), ...stages);
  }
}
/** The brief the design returned for a lane, or null. */
const briefOf = (lane) =>
  designed?.briefs?.find(
    (b) => b?.repo === lane.repo && typeof b.brief === 'string' && b.brief.trim() !== '',
  )?.brief ?? null;
const build = (lane, extra = '') =>
  once(
    `lane ${lane.repo}`,
    (retry) =>
      agent(
        `${retry}You are the lane for ${lane.repo} in ${lane.clone}. Your brief:\n${briefOf(lane)}\n` +
          `${sheetFor(lane)}Read only docs/MAP.md and the files the brief names. ${heavy} Run ` +
          `only what your change touches — its tests, format and types — never the full gate ` +
          `(verify, browser suites, local-ci): it runs once per pull request, at the land step ` +
          `(the owner's 2026-10-26 speed-up 1). Commit with the docs in the same commit; do not ` +
          `push. ${extra}List every process, container, worktree and temp folder you started ` +
          `and stop or remove each. ${summary}`,
        {
          label: `lane ${lane.repo}`,
          phase: 'Lanes',
          agentType: 'builder',
          model: lane.mechanical ? 'sonnet' : 'opus',
          effort: 'medium',
        },
      ),
    `read \`git -C ${lane.clone} log --oneline origin/main..HEAD\` and \`git -C ${lane.clone} ` +
      `status --short\` (what it committed and what it left uncommitted); never commit a change twice`,
  );
const JOB_B =
  "Your job (b), the one review of this pull request: the reviewer's checks and your area's " +
  'standards (ENGINEERING-STANDARD (g)). ';
const review = (lane) =>
  once(`review ${lane.repo}`, (retry) =>
    agent(
      `${retry}${roleOf(lane) ? JOB_B : ''}Review ${lane.clone} in one pass: \`git diff ` +
        `origin/main..HEAD\` against its brief:\n${briefOf(lane)}\n${sheetFor(lane)}Run ` +
        `\`npm run check:docs\`; check the leftovers in the lane's report against ps, docker ` +
        `ps and git worktree list. The lane's report:\n` +
        `${reports[lanes.indexOf(lane)] ?? '(none)'}\nReturn PASS, FAIL, or UNKNOWN — <why> for a ` +
        `check you could not make (never PASS for a check not made), with 10 findings or fewer ` +
        `(file:line — problem — fix) as the findings, and how many fixes it needs. Write no file.`,
      {
        label: `review ${lane.repo}`,
        phase: 'Review',
        agentType: roleOf(lane) ?? 'reviewer',
        ...OPUS_HIGH,
        schema: VERDICT,
      },
    ),
  );
/** By lane index, each role agent's sheet; and every answer given on the way back. */
const sheets = [];
const answered = [];
const sheetFor = (lane, own = sheets[lanes.indexOf(lane)]) =>
  own ? `Its role agent's sheet:\n${own.sheet}\n${answered.join('\n')}\n` : '';
const SHEET_ASK =
  "Return your area's sheet (2 KB or less): what the change needs in this repository and each " +
  'standard that applies, as path:line of its one home; breaks: each thing in the plan that ' +
  'breaks one, path:line (none: empty); questions: each one for another area that yours cannot ' +
  'settle, to: its repository, q: the question.';
const ANSWER_ASK =
  "The way back: answer each question the other areas asked you from this repository's code " +
  'and standards (path:line); open: each one you cannot settle (none: empty). The questions:';
/** A role agent's job (a) for one lane; it writes nothing, so it retries plainly. */
const check = (lane, label, ask, schema) =>
  once(label, (retry) =>
    agent(
      `${retry}Your job (a), the design check (ENGINEERING-STANDARD (g)), for ${lane.repo} at ` +
        `${lane.clone}. The round's plan:\n${designed.plan}\nThis lane's brief:\n` +
        `${briefOf(lane)}\n${ask} Never guess. Write no file.`,
      { label, phase: 'Standards', agentType: roleOf(lane), ...OPUS_HIGH, schema },
    ),
  );
// The standards check: the backend's sheet first, then each other lane's agent checks it; on the
// way back each area asked answers once. A break, an unanswerable question, an open answer: gaps.
async function standards(briefed) {
  const checked = briefed.filter((lane) => roleOf(lane) !== null);
  const at = (lane) => lanes.indexOf(lane);
  const sheetOf = async (lane, given) =>
    (sheets[at(lane)] = await check(lane, `standards ${lane.repo}`, given + SHEET_ASK, SHEET));
  const first = checked.find((lane) => lane.repo === 'snoopy-backend');
  if (first && !(await sheetOf(first, ''))) return; // its gap is recorded: no sheet to check
  const given = first ? `The backend's sheet, to check:\n${sheets[at(first)].sheet}\n` : '';
  const others = checked.filter((lane) => lane !== first);
  await inBatches(others, (lane) => sheetOf(lane, given));
  const asked = checked.flatMap((l) => (sheets[at(l)]?.asks ?? []).map((q) => ({ ...q, from: l })));
  const answerer = (to) => checked.find((lane) => lane.repo === to || ROLES[lane.repo] === to);
  for (const q of asked.filter((q) => !answerer(q.to)))
    gaps.push(`standards ${q.from.repo}: asks ${q.to}, no role agent in this round: ${clip(q.q)}`);
  const askedOf = (lane) => asked.filter((q) => answerer(q.to) === lane);
  const askedLanes = checked.filter((lane) => askedOf(lane).length > 0);
  await inBatches(askedLanes, async (lane) => {
    const qs = askedOf(lane).map((q) => `- from ${q.from.repo}: ${q.q}`);
    const ask = `Your sheet:\n${sheets[at(lane)]?.sheet}\n${ANSWER_ASK}\n${qs.join('\n')}\n`;
    const got = await check(lane, `standards ${lane.repo} answers`, ask, ANSWERS);
    if (got) answered.push(`${lane.repo} answered: ${got.answers}`);
    for (const open of got?.open ?? []) gaps.push(`standards ${lane.repo}: open: ${clip(open)}`);
  });
  for (const lane of checked)
    for (const b of sheets[at(lane)]?.breaks ?? [])
      gaps.push(`standards ${lane.repo}: the plan breaks ${clip(b)}`);
}

let designed = null;
/** No lane runs: the design said NOT-A-BUILD, or the standards check left something open. */
let noLanes = false;
/** By lane index: the lane's own report (its summary and leftovers), as it returned it. */
const reports = [];
/** By lane index: { verdict } once the review stage finishes, plus `landed` once land does. */
const record = [];
let hygiene = null;
let thrown = null;
try {
  phase('Design');
  designed = await once('design', (retry) =>
    agent(
      `${retry}Design this round: ${task}. Lanes: ${lanes.map((l) => `${l.repo} at ${l.clone}`).join('; ')}. ` +
        `First decide whether the task is a build (a change to make). If it is not — a question, ` +
        `a list, a status read — return build false, the reason (2 KB or less) as the plan, and ` +
        `no briefs. Otherwise return build true, the plan (2 KB or less), and one brief per lane ` +
        `with its repo (the files it may open, the tests that must bite, the gate). Write no file: ` +
        `the plan and the briefs travel in your answer (the owner, 2026-11-14).`,
      { label: 'design', phase: 'Design', agentType: 'builder', ...OPUS_HIGH, schema: DESIGN },
    ),
  );
  // A task that is not a build runs no lane; the gap says so and hygiene still runs (Round 21, j).
  noLanes = designed?.build === false;
  if (noLanes) {
    gaps.push(
      `design: NOT-A-BUILD (${clip(designed.plan)}); the task is not a build, so no lane ran`,
    );
  } else if (designed) {
    // A lane with no brief is not guessed at: it does not run, and is a gap.
    const briefed = lanes.filter((lane) => briefOf(lane) !== null);
    for (const lane of lanes.filter((l) => !briefed.includes(l))) {
      record[lanes.indexOf(lane)] = { verdict: null };
      gaps.push(`design: no brief for ${lane.repo}; that lane did not run`);
    }
    const before = gaps.length;
    phase('Standards');
    await standards(briefed);
    noLanes = gaps.length > before;
    if (noLanes) gaps.push(`standards: ${gaps.length - before} open, each a gap; no lane ran`);
    await inBatches(
      noLanes ? [] : briefed,
      async (lane) => {
        const built = await build(lane);
        reports[lanes.indexOf(lane)] = built;
        return { lane, built };
      },
      async ({ lane, built }) => {
        if (!built) {
          record[lanes.indexOf(lane)] = { verdict: null };
          return { lane, verdict: null };
        }
        let verdict = await review(lane);
        // Six fixes or fewer are made by hand; more go back to the lane once.
        if (verdict?.verdict === 'FAIL') {
          const extra =
            `Apply every finding of the review${verdict.fixes > 6 ? ' (one return to the lane)' : ', by hand, nothing else'}:\n` +
            `${verdict.findings}\n`;
          const fixed = await build(lane, extra);
          if (fixed) {
            reports[lanes.indexOf(lane)] = fixed;
            verdict = await review(lane);
          }
        }
        if (verdict?.verdict === 'UNKNOWN')
          gaps.push(
            `review ${lane.repo}: UNKNOWN, a check could not be made (${clip(verdict.findings)}); not landed`,
          );
        if (verdict?.verdict === 'FAIL')
          gaps.push(
            `review ${lane.repo}: FAIL after the one return (${clip(verdict.findings)}); not landed`,
          );
        record[lanes.indexOf(lane)] = { verdict };
        return { lane, verdict };
      },
      async ({ lane, verdict }) => {
        if (verdict?.verdict !== 'PASS') return { lane, landed: null, verdict };
        const result = await once(
          `land ${lane.repo}`,
          (retry) =>
            agent(
              `${retry}Land ${lane.clone}: BEFORE any push, the repository's change-aware local ` +
                `gate once, on the committed tree: ${landGate(lane.repo)}. ${heavy} Put the HEAD ` +
                `sha and the gate's pass, fail and skipped counts in the summary, and push only ` +
                `when it is green for that same HEAD (a moved HEAD runs it again). Then a normal ` +
                `push (never --no-verify), one PR whose body ends with ` +
                `"🤖 Generated with [Claude Code](https://claude.com/claude-code)", then the required ` +
                `check. Mark it ready only when it is green on the head. ${summary}`,
              {
                label: `land ${lane.repo}`,
                phase: 'Land',
                agentType: 'builder',
                model: 'sonnet',
                effort: 'low',
              },
            ),
          `in ${lane.clone}, read \`git status -sb\` (whether the branch is pushed) and ` +
            `\`gh pr list --head "$(git branch --show-current)" --state all\` (its PR, draft or ` +
            `ready); one PR per branch, never a second`,
        );
        record[lanes.indexOf(lane)].landed = result;
        return { lane, landed: result, verdict };
      },
    );
  }
} catch (error) {
  // A throw outside an agent call: a gap and the error in the return, never thrown again.
  thrown = error;
  gaps.push(`run: a step threw (${message(error)})`);
} finally {
  phase('Hygiene');
  const leftovers = lanes
    .map((lane, i) => `${lane.repo}: ${reports[i] ?? '(the lane reported nothing)'}`)
    .join('\n');
  const sweep = backend
    ? `In ${backend}, run \`npm run hygiene -- --clean --session ${session}\`, then ` +
      `\`npm run hygiene -- --strict\`, and report both last lines verbatim with every owner: ` +
      `line. Never run --execute.`
    : `There is no backend checkout. In ${lanes[0].clone}, run \`node --input-type=module -e ` +
      `"const m = await import('./.claude/hooks/lib/quick-hygiene.mjs'); ` +
      `const l = m.looseFiles('${session}'); ` +
      `console.log([...m.quickSummary(), 'loose files ' + m.counted(l), ...l.paths].join('\\n'))"\` ` +
      `and report its hygiene: and loose files lines verbatim. Stop or remove only what this run ` +
      `started — each leftover the lanes reported, below — and never anything else; the ` +
      `machine-wide hygiene --strict is the owner's, at round close. The lanes' reports:\n${leftovers}\n`;
  hygiene = await once('hygiene', (retry) =>
    agent(`${retry}${sweep} ${summary}`, {
      label: 'hygiene',
      phase: 'Hygiene',
      agentType: 'builder',
      model: 'haiku',
      effort: 'low',
    }),
  );
}

// The session reads the return value, not the log (ENGINEERING-STANDARD (i)): an entry per lane.
log(
  `design ${designed ? clip(designed.plan) : 'did not finish'}; hygiene ${hygiene ? clip(hygiene) : 'did not finish'}`,
);
lanes.forEach((lane, i) => {
  const item = record[i];
  const read =
    `read \`git -C ${lane.clone} status -sb\` and \`gh pr list --head ` +
    `"$(git -C ${lane.clone} branch --show-current)" --state all\` before any rerun`;
  if (designed && !noLanes && !item)
    gaps.push(`${lane.repo}: not known: no stage reported; ${read}`);
  else if (item?.verdict?.verdict === 'PASS' && item.landed === undefined)
    gaps.push(`${lane.repo}: land not known: no stage reported after its PASS; ${read}`);
  log(
    `${lane.repo}: ${item?.verdict?.verdict ?? 'no verdict'}, landed ${item?.landed ? clip(item.landed) : 'no'}`,
  );
});
for (const g of gaps) log(`gap: ${g}`);
const closing = `build-round: ${gaps.length ? `stopped with ${gaps.length} gap(s), each logged above` : 'done, no gaps'}`;
log(closing);
return {
  stopped: gaps.length > 0,
  closing,
  gaps,
  error: thrown ? message(thrown) : null,
  design: designed?.plan ?? null,
  lanes: lanes.map((lane, i) => ({
    repo: lane.repo,
    report: reports[i] ?? null,
    verdict: record[i]?.verdict?.verdict ?? null,
    findings: record[i]?.verdict?.findings ?? null,
    landed: record[i]?.landed ?? null,
    reviewer: roleOf(lane) ?? 'reviewer',
    sheet: sheets[i]?.sheet ?? null,
  })),
  hygiene,
};
