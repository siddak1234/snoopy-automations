import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { JsonObject, RunResult } from '@autom8x/automation-sdk';
import { refusalFixture } from '@autom8x/automation-sdk/testing';

import { flow } from './fixtures.js';
import { ehr, ehrCalls, output, reviewedVisit, visitNote, type Ran } from './v6-fixtures.js';

/**
 * v7's upload with the EHR picked (README, "v7", rows 2 and 3): v6's run, its chart note as the
 * EHRs that take one ask (`snoopy-backend/providers/ehr/oracle-health.md` and `epic.md`, sections
 * 4 and 5), and an EHR whose vendor takes no note — the platform's 403
 * `vendor_operation_unsupported` — said so, never a failure. Every patient and id is made up.
 */

const note = (ran: Ran): JsonObject =>
  ehrCalls(ran.platform).find((call) => call.operation === 'notes.create')!.input;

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

test("v7's note: v6's, then docStatus final, and its date and the visit's period end, each with its time; never an author", async () => {
  const v6 = (await reviewedVisit(ehr(), visitNote(), undefined, 6)).done;
  const before = new Date().toISOString();
  const v7 = (await reviewedVisit(ehr(), visitNote(), undefined, 7)).done;
  const after = new Date().toISOString();
  const { docStatus, date, context, ...rest } = note(v7);
  const { context: context6, ...rest6 } = note(v6);
  assert.deepEqual(rest, rest6, "v6's other fields, its status and its charset, unchanged");
  assert.equal(docStatus, 'final');
  assert.match(String(date), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/u);
  assert.ok(before <= String(date) && String(date) <= after, 'written as the run writes it');
  assert.deepEqual(context, { ...(context6 as JsonObject), period: { end: date } });
  assert.ok(!('author' in note(v7)), 'the platform sets the author from the signed-in user');
  assert.deepEqual(output(v7.result).chartNote, { outcome: 'written' });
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
