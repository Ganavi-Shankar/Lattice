---
title: Technology Stack
inclusion: always
---

# Technology Stack

## Frontend
- **HTML5** — single index.html entry point
- **CSS3** — custom styles in style.css (no frameworks, pure CSS)
- **Vanilla JavaScript** — all logic in src/ folder (no React, no jQuery)
- **D3.js v7** — loaded via CDN for Hasse diagram SVG rendering

## File Structure
```
lattice-project/
├── index.html          ← main entry point
├── style.css           ← all styles
├── src/
│   ├── poset.js        ← Poset class: validate, build relation
│   ├── bounds.js       ← computeUpperBounds, computeLowerBounds, LUB, GLB
│   ├── lattice.js      ← isLattice checker, find failing pairs
│   ├── hasse.js        ← Hasse diagram renderer using D3.js
│   └── app.js          ← UI controller, event listeners, mode switching
└── .kiro/
    ├── steering/
    ├── specs/
    └── hooks/
```

## Coding Standards
- Use ES6 classes and modules (type="module" in HTML)
- Each src/ file exports exactly one class or a set of pure functions
- All math functions must have a JSDoc comment explaining the algorithm
- Variable names must match mathematical notation: A for subset, P for poset, x for bound element
- No external CSS frameworks — write clean BEM-style CSS

## Browser Support
- Modern Chrome, Firefox, Edge (no IE support needed)
- Mobile responsive layout
