import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { JsonObject, RunResult } from '@autom8x/automation-sdk';
import { refusalFixture } from '@autom8x/automation-sdk/testing';

import { chartNote, notePeriod } from '../src/v7/chart-note.js';
import { flow } from './fixtures.js';
import {
  ehr,
  ehrCalls,
  encounter,
  output,
  patient,
  reviewedVisit,
  runAgain,
  visitNote,
  type Ran,
} from './v6-fixtures.js';

/**
 * v7's upload with the EHR picked (README, "v7", rows 2 and 3): v6's run, its chart note as the
 * EHRs that take one ask (`snoopy-backend/providers/ehr/oracle-health.md` and `epic.md`, sections
 * 4 and 5), the same on every attempt of one continuation, and an EHR whose vendor takes no note —
 * the platform's 403 `vendor_operation_unsupported` — said so, never a failure. Every patient and
 * id is made up.
 */

const create = (ran: Ran) =>
  ehrCalls(ran.platform).find((call) => call.operation === 'notes.create')!;
const note = (ran: Ran): JsonObject => create(ran).input;
const decidedAt = (ran: Ran): string => ran.request.continuation!.decidedAt!;

/** The platform's 403 of a call, as Runs passes it on: `vendor_operation_unsupported`, or another. */
const refused =
  (reason: string, operation = 'notes.create') =>
  () => {
    throw refusalFixture('provider', {
      status: 403,
      code: 'FORBIDDEN',
      detail: 'The provider request was refused',
      details: { reason, providerId: 'ehr-fhir', operation },
    });
  };

const lastBlock = (result: RunResult): unknown =>
  (result as Extract<RunResult, { outcome: 'success' }>).blocks?.at(-1);

test("v7's note: v6's, then docStatus final, its date the review's approval, and the visit's period, its end the approval's when it has none; never an author", async () => {
  const v6 = (await reviewedVisit(ehr(), visitNote(), undefined, 6)).done;
  const v7 = (await reviewedVisit(ehr(), visitNote(), undefined, 7)).done;
  const { docStatus, date, context, ...rest } = note(v7);
  const { context: context6, ...rest6 } = note(v6);
  assert.deepEqual(rest, rest6, "v6's other fields, its status and its charset, unchanged");
  assert.equal(docStatus, 'final');
  assert.match(decidedAt(v7), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/u);
  assert.equal(date, decidedAt(v7), 'when the review was approved, with its time');
  assert.deepEqual(context, { ...(context6 as JsonObject), period: { end: decidedAt(v7) } });
  assert.ok(!('author' in note(v7)), 'the platform sets the author from the signed-in user');
  assert.deepEqual(output(v7.result).chartNote, { outcome: 'written' });
});

test('every attempt of one continuation sends the same note, byte for byte, under the same key', async () => {
  const visit = { ...encounter('e1'), period: { start: '2026-10-12T09:00:00-05:00' } };
  const answers = ehr([patient('p1')], [visit]);
  const first = (await reviewedVisit(answers, visitNote(), undefined, 7)).done;
  await new Promise((resolve) => setTimeout(resolve, 5));
  const again = await runAgain(first, answers);
  assert.equal(JSON.stringify(note(again)), JSON.stringify(note(first)));
  assert.equal(create(again).idempotencyKey, create(first).idempotencyKey);
  assert.deepEqual((note(first).context as JsonObject).period, {
    start: '2026-10-12T09:00:00-05:00',
    end: decidedAt(first),
  });
});

test("the note's period: the visit's, each date only with its time, its end else the approval's, a start after the end left out; never the clock", () => {
  const at = '2026-10-12T16:30:00.000Z';
  const period = (value: unknown) =>
    notePeriod({ ...encounter('e1'), ...(value === undefined ? {} : { period: value }) }, at);
  const visit = { start: '2026-10-12T09:00:00-05:00', end: '2026-10-12T09:40:00-05:00' };
  assert.deepEqual(period(visit), visit, "the visit's own, as the EHR has it");
  assert.deepEqual(period({ start: visit.start }), { start: visit.start, end: at }, 'still open');
  assert.deepEqual(period(undefined), { end: at }, 'no period');
  assert.deepEqual(period({ start: '2026-10-12', end: '2026-10-12' }), { end: at }, 'dates alone');
  assert.deepEqual(period({ start: '2026-10-12T17:00:00Z' }), { end: at }, 'starts after it ends');
  const open = { ...encounter('e1'), period: { start: visit.start } };
  assert.deepEqual(notePeriod(open, undefined), { start: visit.start }, 'no approval time');
  assert.equal(notePeriod(encounter('e1'), undefined), undefined, 'no approval time, no period');
  const written = chartNote('p1', 'e1', [], { visit: encounter('e1'), decidedAt: undefined });
  assert.ok(!('date' in written) && !('period' in (written.context as JsonObject)));
});

test('an EHR that takes no notes from apps: not written, the visit says so, and the run ends well', async () => {
  const { done } = await reviewedVisit(
    { ...ehr(), 'notes.create': refused('vendor_operation_unsupported') },
    visitNote(),
    undefined,
    7,
  );
  const line = "Not added to your EHR: it doesn't take notes from apps";
  assert.equal(done.result.outcome, 'success', 'the codes are saved all the same');
  assert.deepEqual(output(done.result).chartNote, {
    outcome: 'not written',
    reason: "it doesn't take notes from apps",
  });
  const step = done.platform.steps.at(-1)!;
  assert.deepEqual([step.stepId, step.outcome, step.summary], ['write-chart', 'ok', line]);
  assert.deepEqual(lastBlock(done.result), { type: 'text', text: line });
  // Which EHRs those are, as the menu lists each vendor's operations.
  const menu = JSON.parse(
    readFileSync(join(flow, '..', '..', 'contract', 'schemas', 'platform-menu.json'), 'utf8'),
  ) as { providers: { id: string; vendors?: { label: string; operations: string[] }[] }[] };
  const vendors = menu.providers.find((provider) => provider.id === 'ehr-fhir')!.vendors!;
  assert.deepEqual(
    vendors.filter((one) => !one.operations.includes('notes.create')).map((one) => one.label),
    [
      'eClinicalWorks (test system)',
      'eClinicalWorks',
      'athenahealth (test system)',
      'athenahealth',
    ],
  );
});

test("any other refusal, v7's of a search too, and v6's of the note stay v6's: refused, the step failed", async () => {
  for (const [version, reason, operation] of [
    [7, 'operation_not_declared', 'notes.create'],
    [7, 'vendor_operation_unsupported', 'patients.search'],
    [6, 'vendor_operation_unsupported', 'notes.create'],
  ] as const) {
    const answers = { ...ehr(), [operation]: refused(reason, operation) };
    const { done } = await reviewedVisit(answers, visitNote(), undefined, version);
    assert.equal(done.result.outcome, 'success', `v${version}`);
    assert.deepEqual(output(done.result).chartNote, {
      outcome: 'not written',
      reason: 'your EHR refused it',
    });
    assert.equal(done.platform.steps.at(-1)!.outcome, 'failed', `v${version}`);
  }
});
