/**
 * bounds.js
 * Responsibility: Compute Upper Bounds, Lower Bounds, LUB, and GLB for a subset A in a Poset P
 *
 * MATH DEFINITIONS:
 *   Upper Bound of A: element x ∈ P such that a ≤ x for every a ∈ A
 *   Lower Bound of A: element x ∈ P such that x ≤ a for every a ∈ A
 *   LUB (Least Upper Bound / Join): smallest element among all upper bounds
 *   GLB (Greatest Lower Bound / Meet): largest element among all lower bounds
 */

export class BoundsCalculator {
  constructor(poset) {
    this.poset = poset;
  }

  /**
   * MATH: Upper Bound
   * x is an upper bound of A if  a ≤ x  for every a ∈ A
   * Algorithm: for each x in P, check all a in A satisfy poset.leq(a, x)
   */
  computeUpperBounds(subsetA) {
    const P = this.poset;
    return P.elements.filter(x =>
      subsetA.every(a => P.leq(a, x))
    );
  }

  /**
   * MATH: Lower Bound
   * x is a lower bound of A if  x ≤ a  for every a ∈ A
   * Algorithm: for each x in P, check all a in A satisfy poset.leq(x, a)
   */
  computeLowerBounds(subsetA) {
    const P = this.poset;
    return P.elements.filter(x =>
      subsetA.every(a => P.leq(x, a))
    );
  }

  /**
   * MATH: LUB (Least Upper Bound / Supremum / Join)
   * LUB is the unique element u in upperBounds such that u ≤ y for every y in upperBounds
   * i.e., the minimum of the set of upper bounds
   */
  computeLUB(subsetA) {
    const upperBounds = this.computeUpperBounds(subsetA);
    if (upperBounds.length === 0) return null;
    const P = this.poset;
    // Find element u in upperBounds such that u ≤ every other upper bound
    const lub = upperBounds.find(u =>
      upperBounds.every(y => P.leq(u, y))
    );
    return lub || null;
  }

  /**
   * MATH: GLB (Greatest Lower Bound / Infimum / Meet)
   * GLB is the unique element l in lowerBounds such that y ≤ l for every y in lowerBounds
   * i.e., the maximum of the set of lower bounds
   */
  computeGLB(subsetA) {
    const lowerBounds = this.computeLowerBounds(subsetA);
    if (lowerBounds.length === 0) return null;
    const P = this.poset;
    // Find element l in lowerBounds such that every other lower bound ≤ l
    const glb = lowerBounds.find(l =>
      lowerBounds.every(y => P.leq(y, l))
    );
    return glb || null;
  }

  /**
   * Full computation: returns all results + step-by-step explanation
   * @param {string[]} subsetA - subset of poset elements
   * @returns {{ upperBounds, lowerBounds, lub, glb, steps }}
   */
  compute(subsetA) {
    const upperBounds = this.computeUpperBounds(subsetA);
    const lowerBounds = this.computeLowerBounds(subsetA);
    const lub = this.computeLUB(subsetA);
    const glb = this.computeGLB(subsetA);

    const steps = this._buildSteps(subsetA, upperBounds, lowerBounds, lub, glb);

    return { upperBounds, lowerBounds, lub, glb, steps };
  }

  /**
   * Build human-readable step-by-step solution
   */
  _buildSteps(A, upperBounds, lowerBounds, lub, glb) {
    const steps = [];
    const Astr = `{${A.join(', ')}}`;

    steps.push(`📌 Given subset A = ${Astr}`);
    steps.push(`📌 Poset P = {${this.poset.elements.join(', ')}}`);
    steps.push('');

    // Upper bounds explanation
    steps.push(`🔴 UPPER BOUNDS — Find all x ∈ P such that a ≤ x for every a ∈ A`);
    for (const x of this.poset.elements) {
      const checks = A.map(a => `${a}≤${x}:${this.poset.leq(a, x) ? '✓' : '✗'}`).join('  ');
      const isUB = A.every(a => this.poset.leq(a, x));
      steps.push(`  x = ${x}: [${checks}] → ${isUB ? '✓ Upper Bound' : '✗ Not upper bound'}`);
    }
    steps.push(`  → Upper Bounds = {${upperBounds.join(', ') || 'none'}}`);
    steps.push('');

    // Lower bounds explanation
    steps.push(`🟢 LOWER BOUNDS — Find all x ∈ P such that x ≤ a for every a ∈ A`);
    for (const x of this.poset.elements) {
      const checks = A.map(a => `${x}≤${a}:${this.poset.leq(x, a) ? '✓' : '✗'}`).join('  ');
      const isLB = A.every(a => this.poset.leq(x, a));
      steps.push(`  x = ${x}: [${checks}] → ${isLB ? '✓ Lower Bound' : '✗ Not lower bound'}`);
    }
    steps.push(`  → Lower Bounds = {${lowerBounds.join(', ') || 'none'}}`);
    steps.push('');

    // LUB
    steps.push(`🟡 LUB (Least Upper Bound / Join)`);
    if (upperBounds.length === 0) {
      steps.push(`  No upper bounds exist → LUB does not exist`);
    } else {
      steps.push(`  Upper bounds = {${upperBounds.join(', ')}}`);
      steps.push(`  Find smallest: element u such that u ≤ every other upper bound`);
      steps.push(`  → LUB = ${lub !== null ? lub : 'does not exist (no unique minimum)'}`);
    }
    steps.push('');

    // GLB
    steps.push(`🟣 GLB (Greatest Lower Bound / Meet)`);
    if (lowerBounds.length === 0) {
      steps.push(`  No lower bounds exist → GLB does not exist`);
    } else {
      steps.push(`  Lower bounds = {${lowerBounds.join(', ')}}`);
      steps.push(`  Find largest: element l such that every other lower bound ≤ l`);
      steps.push(`  → GLB = ${glb !== null ? glb : 'does not exist (no unique maximum)'}`);
    }

    return steps;
  }
}
