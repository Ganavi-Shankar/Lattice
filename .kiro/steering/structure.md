---
title: Project Structure
inclusion: always
---

# Project Structure & Conventions

## Module Responsibilities
- `poset.js`   → Only handles Poset creation and validation (RAT properties)
- `bounds.js`  → Only handles bound computation (upper, lower, LUB, GLB)
- `lattice.js` → Only handles lattice checking logic
- `hasse.js`   → Only handles SVG diagram rendering via D3
- `app.js`     → Only handles DOM events and wiring modules together

## Naming Conventions
- Classes: PascalCase → `class Poset`, `class BoundsCalculator`
- Functions: camelCase → `computeUpperBounds()`, `isLattice()`
- Math variables: single-letter matching notation → `P`, `A`, `x`, `a`, `b`
- DOM IDs: kebab-case → `#poset-input`, `#result-panel`, `#hasse-container`

## Math Comment Format
Every math function must start with a comment block like:
```
/**
 * MATH: Upper Bound Definition
 * x is an upper bound of A if a ≤ x for every a ∈ A
 * Algorithm: for each x in P, check if every a in A satisfies relation(a, x)
 */
```

## Output Format
All result functions must return a plain object:
```js
{ upperBounds: [], lowerBounds: [], lub: null, glb: null, steps: [] }
```
The `steps` array contains human-readable strings for the explanation panel.
