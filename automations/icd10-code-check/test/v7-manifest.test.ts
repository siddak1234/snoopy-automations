import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { SERVED_VERSIONS } from '../src/automation.js';
import { flow, manifests } from './fixtures.js';

/**
 * v7's manifest (README, "v7", row 1): v6's, byte for byte, but its version and its own origin and
 * service account; what v7 changes is its chart note and an EHR that takes none
 * (`v7-upload.test.ts`). This image serves v7 alone; v6's file stays in `manifests/` while v6 may
 * be served, and git keeps v1 to v5's (`retiredFile`).
 */

const manifestsDir = join(flow, '..', '..', 'manifests');
const text = (version: number): string =>
  readFileSync(join(manifestsDir, `icd10-code-check.v${version}.json`), 'utf8');

/** A manifest's text with its version and its service's names made the same. */
const unversioned = (version: number): string =>
  text(version)
    .replace(`"version": ${version},`, '"version": N,')
    .replaceAll(`icd10-code-check-v${version}`, 'icd10-code-check-vN');

test("v7 is v6's manifest, byte for byte, but its version, its own origin and service account", () => {
  assert.equal(unversioned(7), unversioned(6));
  const v7 = JSON.parse(text(7)) as Record<string, any>;
  assert.equal(v7.version, 7);
  assert.equal(v7.dataProtection, 'hipaa');
  assert.equal(v7.service.origin, 'http://icd10-code-check-v7.autom8x.internal:8080');
  assert.equal(v7.service.serviceAccount, 'icd10-code-check-v7@autom8x.iam.gserviceaccount.com');
});

test("this image serves v7 alone; v6's file stays while it may be served, and git keeps v1 to v5's", () => {
  assert.deepEqual(SERVED_VERSIONS, [7]);
  const dockerfile = readFileSync(join(flow, 'Dockerfile'), 'utf8');
  assert.match(dockerfile, /^COPY --chown=node:node manifests\/icd10-code-check\.v7\.json /mu);
  assert.deepEqual(
    readdirSync(manifestsDir).filter((file) => file.startsWith('icd10-code-check.')),
    ['icd10-code-check.v6.json', 'icd10-code-check.v7.json'],
  );
  assert.deepEqual(
    manifests.map((each) => each.version),
    [1, 2, 3, 4, 5, 6, 7],
  );
});
