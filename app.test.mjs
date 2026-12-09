import assert from 'node:assert/strict';
import { test } from 'node:test';
import { equivalentSlope, sampleRamp, unwrapDegrees, wrapDegrees } from './app.mjs';

test('wrapping and unwrapping work across both cut directions', () => {
  assert.equal(wrapDegrees(-181), 179);
  assert.equal(wrapDegrees(180), -180);
  assert.deepEqual(unwrapDegrees([0, 150, -60, 90]), [0, 150, 300, 450]);
  assert.deepEqual(unwrapDegrees([0, -150, 60, -90]), [0, -150, -300, -450]);
});

test('recoverable ramps match the original and aliased ramps can reverse apparent slope', () => {
  assert.ok(sampleRamp(105, 1.25).every(point => point.original === point.estimate));
  const aliased = sampleRamp(185, 1.75);
  assert.equal(aliased[1].original, 323.75);
  assert.equal(aliased[1].estimate, -36.25);
  assert.ok(aliased.every(point => wrapDegrees(point.estimate) === point.wrapped));
});

test('half-turn spacing follows a deterministic tie rule without removing ambiguity', () => {
  assert.deepEqual(unwrapDegrees([0, -180, 0]), [0, -180, -360]);
  assert.throws(() => sampleRamp(90, 0), RangeError);
  assert.throws(() => unwrapDegrees([0, NaN]), RangeError);
});

test('degree reduction preserves tiny angles and reduces large angles before shifting', () => {
  assert.equal(wrapDegrees(1e20), -80);
  assert.equal(wrapDegrees(-1e20), 80);
  assert.equal(wrapDegrees(1e-15), 1e-15);
});

test('one additional turn per sample leaves all wrapped samples unchanged', () => {
  for (const turns of [-1, 1]) {
    const original = sampleRamp(105, 1.25);
    const alias = sampleRamp(equivalentSlope(105, 1.25, turns), 1.25);
    assert.deepEqual(alias.map(point => point.wrapped), original.map(point => point.wrapped));
  }
});
