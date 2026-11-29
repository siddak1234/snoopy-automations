import type { JsonObject } from '@autom8x/automation-sdk';

import { chartNote as chartNoteV6 } from '../v6/chart-note.js';
import type { DiagnosisCode } from '../v6/codes.js';

/**
 * v7's chart note (README, "v7", row 2): v6's DocumentReference
 * (`automations/icd10-code-check/src/v6/chart-note.ts`) with what the vendors that take a note ask
 * of it, read in `snoopy-backend/providers/ehr/oracle-health.md` (sections 4, 5 and 8: "Only
 * `final` is supported for provider access." of `docStatus`, `status` `current`, `context` with
 * `context.period.end`, every date with a time, a `contentType` with its charset) and
 * `snoopy-backend/providers/ehr/epic.md` (sections 4 and 5: a plain-text note). v6's note already
 * has the status and the charset. Never `author`: the platform sets it from the signed-in user and
 * refuses a body that names it. `date` and `context.period.end` are the time the note is written,
 * the session's choice: the visit's own time is not on the note.
 */

/** The note's state: final, the one Oracle Health takes from a clinician's app. */
export const NOTE_DOC_STATUS = 'final';

/** The DocumentReference v7's `notes.create` sends: v6's, with `docStatus`, `date`, the period. */
export function chartNote(
  patientId: string,
  encounterId: string,
  codes: readonly DiagnosisCode[],
  now: string = new Date().toISOString(),
): JsonObject {
  const note = chartNoteV6(patientId, encounterId, codes);
  return {
    ...note,
    docStatus: NOTE_DOC_STATUS,
    date: now,
    context: { ...(note.context as JsonObject), period: { end: now } },
  };
}
