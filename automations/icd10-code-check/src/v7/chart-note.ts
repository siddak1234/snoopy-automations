import { isObject, type JsonObject } from '@autom8x/automation-sdk';

import { chartNote as chartNoteV6 } from '../v6/chart-note.js';
import type { NoteFound } from '../v6/chart-write.js';
import type { DiagnosisCode } from '../v6/codes.js';

/**
 * v7's chart note (README, "v7", row 2): v6's DocumentReference
 * (`automations/icd10-code-check/src/v6/chart-note.ts`) with what the vendors that take a note ask
 * of it, read in `snoopy-backend/providers/ehr/oracle-health.md` (sections 4, 5 and 8: "Only
 * `final` is supported for provider access." of `docStatus`, `status` `current`, `context` with
 * `context.period.end`, every date with a time, a `contentType` with its charset) and
 * `snoopy-backend/providers/ehr/epic.md` (sections 4 and 5: a plain-text note). v6's note already
 * has the status and the charset. Never `author`: the platform sets it from the signed-in user and
 * refuses a body that names it.
 *
 * **Nothing in it is the clock's**, so every attempt of one continuation sends the same note, byte
 * for byte: the step keeps one idempotency key for every attempt, and Connections refuses the same
 * key with another body 409 `idempotency_key_reused`
 * (`snoopy-backend/apps/connections/src/routes-operations.ts`), which would read as the EHR's
 * refusal of a note the first attempt may have written. `date` is when the review was approved
 * (`NoteFound.decidedAt`); `context.period` is the visit's, its Encounter's `period` (FHIR: the
 * time of the service the note is about) — `notePeriod` says what of it is taken.
 */

/** The note's state: final, the one Oracle Health takes from a clinician's app. */
export const NOTE_DOC_STATUS = 'final';

/**
 * A FHIR `dateTime` with its time, which FHIR gives seconds and a zone: Oracle Health takes no date
 * of a note without its time.
 */
export const WITH_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/u;

const timed = (value: unknown): string | undefined =>
  typeof value === 'string' && WITH_TIME.test(value) ? value : undefined;

/**
 * The note's `context.period` (the session's choices): the visit's `start` and `end`, each only
 * with its time; a visit with no such end (one still open, or a date alone) ends when the review was
 * approved, as Oracle Health requires `context.period.end`; a `start` later than that end is left
 * out, as FHIR's Period never ends before it starts. With neither end, the visit's start alone, or
 * no period: never the clock.
 */
export function notePeriod(
  visit: JsonObject,
  decidedAt: string | undefined,
): JsonObject | undefined {
  const period = isObject(visit.period) ? visit.period : {};
  const end = timed(period.end) ?? timed(decidedAt);
  const start = timed(period.start);
  const kept = start !== undefined && (end === undefined || Date.parse(start) <= Date.parse(end));
  const chosen = { ...(kept ? { start } : {}), ...(end === undefined ? {} : { end }) };
  return Object.keys(chosen).length === 0 ? undefined : chosen;
}

/** The DocumentReference v7's `notes.create` sends: v6's, with `docStatus`, `date`, the period. */
export function chartNote(
  patientId: string,
  encounterId: string,
  codes: readonly DiagnosisCode[],
  found: NoteFound,
): JsonObject {
  const note = chartNoteV6(patientId, encounterId, codes);
  const date = timed(found.decidedAt);
  const period = notePeriod(found.visit, found.decidedAt);
  return {
    ...note,
    docStatus: NOTE_DOC_STATUS,
    ...(date === undefined ? {} : { date }),
    context: { ...(note.context as JsonObject), ...(period === undefined ? {} : { period }) },
  };
}
