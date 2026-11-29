/**
 * v7's own words (`words.md`, section 7, the session's, awaiting the owner): why a visit's chart
 * note was not written to an EHR that takes no notes from apps. Every word of v6 stays
 * (`automations/icd10-code-check/src/v6/words.ts`).
 */
export const NOT_WRITTEN_V7 = {
  /** The connection's vendor does not list `notes.create` (eClinicalWorks, athenahealth). */
  notTaken: "it doesn't take notes from apps",
} as const;
