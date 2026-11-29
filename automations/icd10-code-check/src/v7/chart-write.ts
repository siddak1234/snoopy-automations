import { CallbackRefusedError, type Step } from '@autom8x/automation-sdk';

import { chartWriter } from '../v6/chart-write.js';
import { chartNote } from './chart-note.js';
import { NOT_WRITTEN_V7 } from './words.js';

/**
 * v7's `write-chart` (README, "v7", rows 2 and 3): v6's step
 * (`automations/icd10-code-check/src/v6/chart-write.ts`) with v7's note (`chartNote`), and one
 * refusal of the write read as the EHR's answer: the platform's 403 whose reason is
 * `vendor_operation_unsupported` — the connection's vendor does not list `notes.create` (the
 * menu's `vendors[].operations`: eClinicalWorks and athenahealth), so nothing was sent
 * (`snoopy-backend/docs/openapi/connections.yaml`). The visit is not written and says why
 * (`NOT_WRITTEN_V7.notTaken`); the step ends ok, never failed. The refusal does not name the
 * vendor, so the line says "your EHR", as v6's do.
 */

/** Connections' reason, passed on by Runs: the connection's vendor does not offer the operation. */
export const VENDOR_OPERATION_UNSUPPORTED = 'vendor_operation_unsupported';

/** Whether `error` is the platform's 403 saying the connection's vendor does not offer the call. */
export const notOffered = (error: unknown): boolean =>
  error instanceof CallbackRefusedError &&
  error.callback === 'provider' &&
  error.status === 403 &&
  error.reason === VENDOR_OPERATION_UNSUPPORTED;

export const writeChartV7: Step = chartWriter({
  note: chartNote,
  declined: (error) => (notOffered(error) ? NOT_WRITTEN_V7.notTaken : undefined),
});
