/**
 * lattice.js
 * Responsibility: Check whether a Poset is a Lattice
 *
 * MATH: A Poset (L, ≤) is a Lattice if and only if
 *   for EVERY pair of elements a, b ∈ L,
 *   both LUB(a,b) and GLB(a,b) exist in L.
 */

import { BoundsCalculator } from './bounds.js';

/**
 * MATH: Lattice Check
 * Algorithm:
 *   For every pair (a, b) in P × P:
 *     Compute LUB({a,b}) — must exist
 *     Compute GLB({a,b}) — must exist
 *   If any pair fails → not a lattice
 *
 * @param {Poset} poset
 * @returns {{ isLattice: boolean, failingPairs: [], steps: [] }}
 */
export function checkLattice(poset) {
  const calc = new BoundsCalculator(poset);
  const failingPairs = [];
  const steps = [];

  steps.push('🔍 Checking Lattice condition:');
  steps.push('   Every pair (a,b) must have both LUB and GLB in P');
  steps.push('');

  for (const a of poset.elements) {
    for (const b of poset.elements) {
      if (a >= b) continue; // avoid duplicates (check each unordered pair once)
      const subset = [a, b];
      const lub = calc.computeLUB(subset);
      const glb = calc.computeGLB(subset);

      const lubOk = lub !== null;
      const glbOk = glb !== null;

      const line = `  Pair (${a}, ${b}): LUB=${lubOk ? lub : '✗ none'}  GLB=${glbOk ? glb : '✗ none'}`;
      steps.push(line);

      if (!lubOk || !glbOk) {
        failingPairs.push({
          a, b,
          lubMissing: !lubOk,
          glbMissing: !glbOk,
        });
      }
    }
  }

  const isLattice = failingPairs.length === 0;

  steps.push('');
  if (isLattice) {
    steps.push('✅ RESULT: This IS a Lattice — every pair has unique LUB and GLB');
  } else {
    steps.push('❌ RESULT: This is NOT a Lattice');
    for (const fp of failingPairs) {
      const issues = [];
      if (fp.lubMissing) issues.push('LUB missing');
      if (fp.glbMissing) issues.push('GLB missing');
      steps.push(`   Failing pair: (${fp.a}, ${fp.b}) — ${issues.join(', ')}`);
    }
  }

  return { isLattice, failingPairs, steps };
}
