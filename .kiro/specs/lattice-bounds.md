# Spec: Lattice Bounds Visualizer

## Feature Description
Build a complete interactive Lattice Bounds calculator and visualizer for VTU BCS405 students.

---

## Requirements

### REQ-1: Poset Input Modes
- WHEN user selects "Divisibility" mode AND enters a number n
  THEN the system SHALL generate Dₙ (all divisors of n) and build the divisibility relation
- WHEN user selects "Power Set" mode AND enters a set like {a,b,c}
  THEN the system SHALL generate all subsets and build the ⊆ relation
- WHEN user selects "Custom" mode
  THEN the system SHALL allow manual input of elements and ordered pairs

### REQ-2: Subset Selection
- WHEN a valid poset is loaded
  THEN the system SHALL show all elements as checkboxes
- WHEN user selects a subset A
  THEN the system SHALL compute all bounds immediately

### REQ-3: Bounds Computation
- The system SHALL compute and display all Upper Bounds of subset A
- The system SHALL compute and display all Lower Bounds of subset A
- The system SHALL compute and display the LUB (if it exists)
- The system SHALL compute and display the GLB (if it exists)
- The system SHALL show a step-by-step explanation for each result

### REQ-4: Lattice Check
- WHEN user clicks "Check Lattice"
  THEN the system SHALL verify every pair (a,b) in P has both LUB and GLB
- WHEN it IS a lattice THEN display green "✓ This is a Lattice"
- WHEN it is NOT a lattice THEN display the failing pair and reason

### REQ-5: Hasse Diagram
- The system SHALL render a Hasse diagram using D3.js SVG
- Upper bound nodes SHALL be highlighted red
- Lower bound nodes SHALL be highlighted green
- LUB node SHALL be highlighted gold
- GLB node SHALL be highlighted purple
- Selected subset A nodes SHALL have a bold border

### REQ-6: Solved Examples
- The system SHALL include 3 pre-loaded examples:
  1. D₃₀ with A = {6, 10, 15}
  2. P({1,2,3}) with A = {{1},{2}}
  3. Custom 5-element lattice {a,b,c,d,e}

---

## Design

### Architecture
```
index.html
  └── app.js (controller)
        ├── poset.js      → class Poset
        ├── bounds.js     → class BoundsCalculator
        ├── lattice.js    → function isLattice()
        └── hasse.js      → class HasseDiagram
```

### Data Flow
1. User input → Poset object created
2. Poset + subset A → BoundsCalculator → result object
3. Result object → UI panels updated + HasseDiagram re-rendered

### Poset Internal Representation
```js
{
  elements: ['1','2','3','6'],
  relation: Set of "a≤b" strings e.g. new Set(['1≤2','1≤3','2≤6','3≤6','1≤6'])
}
```

---

## Tasks

- [ ] Task 1: Create index.html with 3-panel layout (input | diagram | results)
- [ ] Task 2: Create style.css with dark navy theme, responsive layout
- [ ] Task 3: Create poset.js — Poset class with divisibility and power set builders
- [ ] Task 4: Create bounds.js — BoundsCalculator with upper/lower/LUB/GLB + steps
- [ ] Task 5: Create lattice.js — isLattice() checker
- [ ] Task 6: Create hasse.js — D3.js Hasse diagram with color-coded nodes
- [ ] Task 7: Create app.js — wire all modules, handle UI events
- [ ] Task 8: Add 3 pre-loaded example buttons
- [ ] Task 9: Test all 3 modes with VTU textbook examples
