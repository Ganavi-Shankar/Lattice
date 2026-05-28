# Requirements Document

## Introduction

The Lattice Bounds Visualizer is an interactive web application for VTU 4th semester BCS405A (Discrete Mathematical Structures) students. It enables students to build Partially Ordered Sets (Posets) from divisibility relations, power sets, or custom inputs, select subsets, compute Upper Bounds, Lower Bounds, LUB (Join), and GLB (Meet), visualize results on a color-coded Hasse Diagram, and verify whether a Poset is a Lattice — all with step-by-step explanations matching textbook methodology.

Technology: Plain HTML5, CSS3, Vanilla JavaScript (ES6 modules), and D3.js v7 via CDN. All source files reside in a `src/` folder.

## Glossary

- **Visualizer**: The Lattice Bounds Visualizer web application
- **Poset**: A Partially Ordered Set (P, ≤) — a set P with a binary relation ≤ that is reflexive, antisymmetric, and transitive
- **Divisibility_Poset**: The poset Dₙ consisting of all positive divisors of n ordered by the divides relation (a | b)
- **Power_Set_Poset**: The poset P(S) consisting of all subsets of a set S ordered by the subset relation (⊆)
- **Custom_Poset**: A user-defined poset where elements and order pairs are entered manually
- **Subset_A**: A user-selected subset of the poset elements for which bounds are computed
- **Upper_Bound**: An element x ∈ P such that a ≤ x for every a ∈ A
- **Lower_Bound**: An element x ∈ P such that x ≤ a for every a ∈ A
- **LUB**: Least Upper Bound (Join / Supremum) — the smallest element among all upper bounds of A
- **GLB**: Greatest Lower Bound (Meet / Infimum) — the largest element among all lower bounds of A
- **Lattice**: A Poset where every pair of elements has both a unique LUB and a unique GLB
- **Hasse_Diagram**: An SVG graph representing a Poset where nodes are elements and edges represent cover relations (direct ordering without transitive shortcuts)
- **Cover_Relation**: Element b covers element a if a < b and no intermediate element c exists with a < c < b
- **Input_Panel**: The left panel of the UI where users select poset mode and configure inputs
- **Diagram_Panel**: The center panel displaying the Hasse Diagram SVG
- **Results_Panel**: The right panel displaying computed bounds and step-by-step solutions
- **Mode_Tab**: A tab button that switches between Divisibility, Power Set, and Custom input modes

## Requirements

### Requirement 1: Divisibility Poset Construction

**User Story:** As a VTU BCS405A student, I want to enter a number n and have the app generate the divisibility poset Dₙ, so that I can study divisibility lattices from my textbook.

#### Acceptance Criteria

1. WHEN the user selects the Divisibility mode tab and enters a positive integer n between 1 and 1000, THE Visualizer SHALL compute all positive divisors of n and construct the divisibility relation (a | b where b mod a = 0)
2. WHEN the user clicks the "Build Poset" button in Divisibility mode, THE Visualizer SHALL display all elements of Dₙ as selectable checkboxes in the Input_Panel
3. WHEN the user enters a value for n that is less than 1 or greater than 1000, THE Visualizer SHALL display an error message stating the valid range
4. WHEN the user enters a non-numeric value for n, THE Visualizer SHALL display an error message requesting a valid positive integer

### Requirement 2: Power Set Poset Construction

**User Story:** As a VTU BCS405A student, I want to enter a set of elements and have the app generate the power set poset P(S) under ⊆, so that I can visualize subset lattices.

#### Acceptance Criteria

1. WHEN the user selects the Power Set mode tab and enters a comma-separated list of elements (maximum 4 elements), THE Visualizer SHALL generate all 2ⁿ subsets and construct the subset inclusion relation (A ⊆ B)
2. WHEN the user clicks the "Build Poset" button in Power Set mode, THE Visualizer SHALL display all subsets as selectable checkboxes in the Input_Panel
3. WHEN the user enters more than 4 elements, THE Visualizer SHALL display an error message explaining the maximum limit of 4 elements
4. WHEN the user enters an empty set, THE Visualizer SHALL display an error message requesting at least one element

### Requirement 3: Custom Poset Construction

**User Story:** As a VTU BCS405A student, I want to manually enter elements and ordering pairs to build a custom poset, so that I can verify textbook exercises with arbitrary posets.

#### Acceptance Criteria

1. WHEN the user selects the Custom mode tab and enters elements and order pairs (format: a<=b, one per line), THE Visualizer SHALL automatically add reflexive pairs (a<=a) for all elements
2. WHEN the user clicks "Build Poset" in Custom mode, THE Visualizer SHALL validate that the resulting relation is a valid Poset (reflexive, antisymmetric, and transitive)
3. IF the custom relation is not reflexive, THEN THE Visualizer SHALL display an error message identifying the reflexivity violation
4. IF the custom relation is not antisymmetric, THEN THE Visualizer SHALL display an error message identifying the antisymmetry violation
5. IF the custom relation is not transitive, THEN THE Visualizer SHALL display an error message identifying the transitivity violation
6. WHEN validation succeeds, THE Visualizer SHALL display all elements as selectable checkboxes in the Input_Panel

### Requirement 4: Subset Selection

**User Story:** As a VTU BCS405A student, I want to select a subset A from the poset elements using checkboxes, so that I can compute bounds for any subset of my choice.

#### Acceptance Criteria

1. WHEN a valid Poset is built, THE Visualizer SHALL render each element as a labeled checkbox in a grid layout within the Input_Panel
2. WHEN the user attempts to compute bounds without selecting any element, THE Visualizer SHALL display an error message requesting at least one element for Subset_A
3. THE Visualizer SHALL allow the user to select any combination of one or more elements as Subset_A

### Requirement 5: Upper Bounds Computation

**User Story:** As a VTU BCS405A student, I want to see all upper bounds of my selected subset A, so that I can verify my manual calculations.

#### Acceptance Criteria

1. WHEN the user clicks "Compute Bounds" with a valid Subset_A selected, THE Visualizer SHALL compute all elements x ∈ P where a ≤ x holds for every a ∈ A
2. WHEN upper bounds exist, THE Visualizer SHALL display them as a set in the Results_Panel with red color coding
3. WHEN no upper bounds exist, THE Visualizer SHALL display "∅ (none)" in the upper bounds result card

### Requirement 6: Lower Bounds Computation

**User Story:** As a VTU BCS405A student, I want to see all lower bounds of my selected subset A, so that I can verify my manual calculations.

#### Acceptance Criteria

1. WHEN the user clicks "Compute Bounds" with a valid Subset_A selected, THE Visualizer SHALL compute all elements x ∈ P where x ≤ a holds for every a ∈ A
2. WHEN lower bounds exist, THE Visualizer SHALL display them as a set in the Results_Panel with green color coding
3. WHEN no lower bounds exist, THE Visualizer SHALL display "∅ (none)" in the lower bounds result card

### Requirement 7: LUB (Join) Computation

**User Story:** As a VTU BCS405A student, I want to see the Least Upper Bound of my selected subset, so that I can understand the Join operation.

#### Acceptance Criteria

1. WHEN upper bounds of Subset_A are computed, THE Visualizer SHALL identify the LUB as the unique element u among upper bounds such that u ≤ y for every other upper bound y
2. WHEN a unique LUB exists, THE Visualizer SHALL display it in the Results_Panel with gold color coding
3. WHEN no upper bounds exist, THE Visualizer SHALL display "Does not exist" for the LUB
4. WHEN upper bounds exist but no unique minimum exists among them, THE Visualizer SHALL display "Does not exist" for the LUB

### Requirement 8: GLB (Meet) Computation

**User Story:** As a VTU BCS405A student, I want to see the Greatest Lower Bound of my selected subset, so that I can understand the Meet operation.

#### Acceptance Criteria

1. WHEN lower bounds of Subset_A are computed, THE Visualizer SHALL identify the GLB as the unique element l among lower bounds such that y ≤ l for every other lower bound y
2. WHEN a unique GLB exists, THE Visualizer SHALL display it in the Results_Panel with purple color coding
3. WHEN no lower bounds exist, THE Visualizer SHALL display "Does not exist" for the GLB
4. WHEN lower bounds exist but no unique maximum exists among them, THE Visualizer SHALL display "Does not exist" for the GLB

### Requirement 9: Hasse Diagram Rendering

**User Story:** As a VTU BCS405A student, I want to see a Hasse Diagram of the poset with color-coded nodes, so that I can visually understand the ordering and bound relationships.

#### Acceptance Criteria

1. WHEN a valid Poset is built, THE Visualizer SHALL render a Hasse Diagram as an SVG in the Diagram_Panel using D3.js v7
2. THE Visualizer SHALL compute cover relations by removing transitive edges (displaying only direct covers where no intermediate element exists)
3. THE Visualizer SHALL position nodes vertically by level (minimal elements at bottom, maximal elements at top) based on longest chain length
4. WHEN bounds are computed, THE Visualizer SHALL color Subset_A nodes with blue stroke (#63b3ed)
5. WHEN bounds are computed, THE Visualizer SHALL color Upper_Bound nodes with red stroke (#fc8181)
6. WHEN bounds are computed, THE Visualizer SHALL color Lower_Bound nodes with green stroke (#48bb78)
7. WHEN bounds are computed, THE Visualizer SHALL color the LUB node with gold stroke (#f6e05e)
8. WHEN bounds are computed, THE Visualizer SHALL color the GLB node with purple stroke (#b794f4)
9. THE Visualizer SHALL display a color legend within the Hasse Diagram SVG

### Requirement 10: Lattice Verification

**User Story:** As a VTU BCS405A student, I want to check whether my poset is a lattice, so that I can answer exam questions about lattice identification.

#### Acceptance Criteria

1. WHEN the user clicks "Check Lattice", THE Visualizer SHALL verify that every unordered pair (a, b) in P has both a unique LUB and a unique GLB
2. WHEN the Poset is a Lattice, THE Visualizer SHALL display a green confirmation message stating "This IS a Lattice — every pair has unique LUB and GLB"
3. WHEN the Poset is not a Lattice, THE Visualizer SHALL display a red message identifying at least one failing pair and whether LUB or GLB is missing
4. IF no Poset has been built when the user clicks "Check Lattice", THEN THE Visualizer SHALL display an error message requesting the user to build a poset first

### Requirement 11: Step-by-Step Solution Display

**User Story:** As a VTU BCS405A student, I want to see a detailed step-by-step explanation of how bounds are computed, so that I can learn the methodology for exams.

#### Acceptance Criteria

1. WHEN bounds are computed, THE Visualizer SHALL display a step-by-step solution showing each element tested against every element of Subset_A with pass/fail indicators (✓/✗)
2. THE Visualizer SHALL show the upper bounds derivation by listing each candidate x and whether a ≤ x holds for all a ∈ A
3. THE Visualizer SHALL show the lower bounds derivation by listing each candidate x and whether x ≤ a holds for all a ∈ A
4. THE Visualizer SHALL show the LUB derivation by identifying the smallest element among upper bounds
5. THE Visualizer SHALL show the GLB derivation by identifying the largest element among lower bounds
6. WHEN the lattice check is performed, THE Visualizer SHALL display step-by-step results for each pair tested

### Requirement 12: Pre-loaded Examples

**User Story:** As a VTU BCS405A student, I want quick-access example buttons for common textbook problems, so that I can immediately see how the tool works without manual input.

#### Acceptance Criteria

1. THE Visualizer SHALL provide at least 3 pre-loaded example buttons in the header area
2. WHEN the user clicks the D₃₀ example button, THE Visualizer SHALL load Divisibility mode with n=30 and pre-select Subset_A = {6, 10, 15}
3. WHEN the user clicks the P({1,2,3}) example button, THE Visualizer SHALL load Power Set mode with set {1,2,3} and pre-select a subset
4. WHEN the user clicks the D₁₂ example button, THE Visualizer SHALL load Divisibility mode with n=12 and pre-select Subset_A = {4, 6}
5. WHEN any example button is clicked, THE Visualizer SHALL automatically build the poset, select the subset, and compute bounds without additional user interaction

### Requirement 13: Three-Panel Responsive Layout

**User Story:** As a VTU BCS405A student, I want a clear three-panel layout (input, diagram, results) that works on my laptop, so that I can use the tool during study sessions.

#### Acceptance Criteria

1. THE Visualizer SHALL display a three-panel horizontal layout: Input_Panel (left), Diagram_Panel (center), and Results_Panel (right)
2. THE Visualizer SHALL use a dark navy theme with high-contrast text for readability
3. THE Visualizer SHALL use BEM-style CSS classes without external CSS frameworks
4. THE Visualizer SHALL render correctly on modern Chrome, Firefox, and Edge browsers
5. THE Visualizer SHALL include a header showing the application title and course reference (BCS405A — Discrete Mathematical Structures)

### Requirement 14: Mode Switching

**User Story:** As a VTU BCS405A student, I want to switch between Divisibility, Power Set, and Custom modes using tabs, so that I can work with different types of posets in one session.

#### Acceptance Criteria

1. THE Visualizer SHALL display three mode tabs (Divisibility, Power Set, Custom) in the Input_Panel
2. WHEN the user clicks a mode tab, THE Visualizer SHALL show only the input fields relevant to that mode and hide other mode panels
3. WHEN the user clicks a mode tab, THE Visualizer SHALL visually indicate the active tab with distinct styling
4. WHEN the user switches modes, THE Visualizer SHALL clear previous results and diagram from the display

### Requirement 15: Input Validation and Error Feedback

**User Story:** As a VTU BCS405A student, I want clear error messages when I enter invalid input, so that I can correct my mistakes without confusion.

#### Acceptance Criteria

1. IF the user provides invalid input in any mode, THEN THE Visualizer SHALL display a descriptive error message in a visible status bar
2. WHEN a successful operation completes, THE Visualizer SHALL display a green success message in the status bar describing the result
3. WHEN an error occurs, THE Visualizer SHALL display a red error message in the status bar describing the problem
4. THE Visualizer SHALL validate all inputs before attempting poset construction

### Requirement 16: ES6 Module Architecture

**User Story:** As a developer maintaining this application, I want clean ES6 module separation, so that each file has a single responsibility and is independently testable.

#### Acceptance Criteria

1. THE Visualizer SHALL load the main script with type="module" in the HTML script tag
2. THE Visualizer SHALL organize source code into separate ES6 modules: poset.js (Poset class), bounds.js (BoundsCalculator class), lattice.js (checkLattice function), hasse.js (HasseDiagram class), and app.js (UI controller)
3. THE Visualizer SHALL ensure each module exports exactly one class or a set of pure functions
4. THE Visualizer SHALL include JSDoc comments on all mathematical functions explaining the algorithm
