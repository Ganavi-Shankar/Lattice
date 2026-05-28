/**
 * poset.js
 * Responsibility: Create and validate Partially Ordered Sets (Posets)
 * 
 * MATH: A Poset (P, ≤) is a set P with binary relation ≤ that is:
 *   - Reflexive:     a ≤ a  for all a ∈ P
 *   - Antisymmetric: a ≤ b and b ≤ a  implies  a = b
 *   - Transitive:    a ≤ b and b ≤ c  implies  a ≤ c
 */

export class Poset {
  constructor(elements, relation) {
    // elements: array of strings e.g. ['1','2','3','6']
    // relation: array of [a, b] pairs meaning a ≤ b
    this.elements = elements;
    this.relationPairs = relation; // raw pairs
    this.relationSet = new Set(relation.map(([a, b]) => `${a}≤${b}`));
  }

  /**
   * MATH: Check if a ≤ b in this poset
   */
  leq(a, b) {
    return this.relationSet.has(`${a}≤${b}`);
  }

  /**
   * MATH: Reflexive check — a ≤ a must hold for all a ∈ P
   */
  isReflexive() {
    return this.elements.every(a => this.leq(a, a));
  }

  /**
   * MATH: Antisymmetric check — a ≤ b AND b ≤ a implies a = b
   */
  isAntisymmetric() {
    for (const a of this.elements) {
      for (const b of this.elements) {
        if (a !== b && this.leq(a, b) && this.leq(b, a)) return false;
      }
    }
    return true;
  }

  /**
   * MATH: Transitive check — a ≤ b AND b ≤ c implies a ≤ c
   */
  isTransitive() {
    for (const a of this.elements) {
      for (const b of this.elements) {
        for (const c of this.elements) {
          if (this.leq(a, b) && this.leq(b, c) && !this.leq(a, c)) return false;
        }
      }
    }
    return true;
  }

  /**
   * Validate all three Poset properties
   * Returns { valid, reason }
   */
  validate() {
    if (!this.isReflexive())     return { valid: false, reason: 'Not Reflexive: some element a does not satisfy a ≤ a' };
    if (!this.isAntisymmetric()) return { valid: false, reason: 'Not Antisymmetric: found a ≤ b and b ≤ a but a ≠ b' };
    if (!this.isTransitive())    return { valid: false, reason: 'Not Transitive: found a ≤ b and b ≤ c but not a ≤ c' };
    return { valid: true, reason: 'Valid Poset (Reflexive + Antisymmetric + Transitive ✓)' };
  }

  // ─── Static Builders ──────────────────────────────────────────

  /**
   * MATH: Build divisibility poset (Dₙ, |)
   * Elements: all positive divisors of n
   * Relation: a | b  (a divides b)  ⟺  b % a === 0
   * Also includes reflexive pairs (a | a)
   */
  static fromDivisibility(n) {
    const elements = [];
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) elements.push(String(i));
    }
    const relation = [];
    for (const a of elements) {
      for (const b of elements) {
        if (Number(b) % Number(a) === 0) {
          relation.push([a, b]);
        }
      }
    }
    return new Poset(elements, relation);
  }

  /**
   * MATH: Build power set poset (P(S), ⊆)
   * Elements: all subsets of S
   * Relation: A ⊆ B  (every element of A is in B)
   */
  static fromPowerSet(setArray) {
    const subsets = Poset._getAllSubsets(setArray);
    const elements = subsets.map(s => JSON.stringify(s.sort()));

    const relation = [];
    for (const a of subsets) {
      for (const b of subsets) {
        if (a.every(x => b.includes(x))) {
          relation.push([JSON.stringify(a.sort()), JSON.stringify(b.sort())]);
        }
      }
    }
    return new Poset(elements, relation);
  }

  /**
   * Build all subsets of an array (power set)
   */
  static _getAllSubsets(arr) {
    const result = [[]];
    for (const x of arr) {
      const newSubsets = result.map(s => [...s, x]);
      result.push(...newSubsets);
    }
    return result;
  }

  /**
   * Build from custom pairs entered by the user
   * elements: ['a','b','c']
   * pairs: [['a','b'],['a','c'],['b','c']] — user provides only non-reflexive pairs
   * We auto-add reflexive pairs
   */
  static fromCustom(elements, pairs) {
    const allPairs = [...pairs];
    // Add reflexive pairs
    for (const e of elements) {
      if (!allPairs.some(([a, b]) => a === e && b === e)) {
        allPairs.push([e, e]);
      }
    }
    return new Poset(elements, allPairs);
  }

  /**
   * Get cover relations for Hasse diagram
   * MATH: b covers a if a < b and there is no c with a < c < b
   * (remove transitive shortcuts — only direct covers)
   */
  getCoverRelations() {
    const covers = [];
    for (const a of this.elements) {
      for (const b of this.elements) {
        if (a === b) continue;
        if (!this.leq(a, b)) continue;
        // Check no intermediate c exists
        const hasIntermediate = this.elements.some(c =>
          c !== a && c !== b && this.leq(a, c) && this.leq(c, b)
        );
        if (!hasIntermediate) covers.push([a, b]);
      }
    }
    return covers;
  }
}
