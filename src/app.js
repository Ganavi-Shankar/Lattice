/**
 * app.js
 * Responsibility: UI controller — wires all modules together, handles events
 */

import { Poset } from './poset.js';
import { BoundsCalculator } from './bounds.js';
import { checkLattice } from './lattice.js';
import { HasseDiagram } from './hasse.js';

// ── Pre-loaded Examples (VTU BCS405 textbook problems) ──────────
const EXAMPLES = {
  ex1: {
    label: 'D₃₀  A={6,10,15}',
    mode: 'divisibility',
    n: 30,
    subset: ['6', '10', '15'],
    description: 'D₃₀ = {1,2,3,5,6,10,15,30} under divisibility. Subset A = {6,10,15}'
  },
  ex2: {
    label: 'P({1,2,3})  A={{1},{2}}',
    mode: 'powerset',
    set: ['1', '2', '3'],
    subset: ['["1"]', '["2"]'],
    description: 'Power set of {1,2,3} under ⊆. Subset A = {{1},{2}}'
  },
  ex3: {
    label: 'D₁₂  Lattice check',
    mode: 'divisibility',
    n: 12,
    subset: ['4', '6'],
    description: 'D₁₂ = {1,2,3,4,6,12} — classic lattice example. Subset A = {4,6}'
  }
};

class App {
  constructor() {
    this.poset = null;
    this.diagram = new HasseDiagram('hasse-container');
    this.currentMode = 'divisibility';
    this._bindEvents();
    this._loadExample('ex1'); // load default on startup
  }

  _bindEvents() {
    // Mode tabs
    document.querySelectorAll('.mode-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentMode = tab.dataset.mode;
        this._showModePanel(this.currentMode);
      });
    });

    // Build Poset button
    document.getElementById('btn-build').addEventListener('click', () => this._buildPoset());

    // Compute Bounds button
    document.getElementById('btn-compute').addEventListener('click', () => this._computeBounds());

    // Check Lattice button
    document.getElementById('btn-lattice').addEventListener('click', () => this._checkLattice());

    // Example buttons
    document.querySelectorAll('.example-btn').forEach(btn => {
      btn.addEventListener('click', () => this._loadExample(btn.dataset.ex));
    });
  }

  _showModePanel(mode) {
    document.querySelectorAll('.mode-panel').forEach(p => p.style.display = 'none');
    document.getElementById(`panel-${mode}`).style.display = 'block';
  }

  // ── Build Poset from input ─────────────────────────────────────
  _buildPoset() {
    try {
      if (this.currentMode === 'divisibility') {
        const n = parseInt(document.getElementById('input-n').value);
        if (!n || n < 1 || n > 1000) throw new Error('Enter a number between 1 and 1000');
        this.poset = Poset.fromDivisibility(n);
        this._setStatus(`Built D₍${n}₎ with ${this.poset.elements.length} elements`, 'success');

      } else if (this.currentMode === 'powerset') {
        const raw = document.getElementById('input-set').value.trim();
        const setArray = raw.split(',').map(s => s.trim()).filter(Boolean);
        if (setArray.length === 0) throw new Error('Enter at least one element');
        if (setArray.length > 4) throw new Error('Max 4 elements for power set (otherwise too many subsets)');
        this.poset = Poset.fromPowerSet(setArray);
        this._setStatus(`Built P({${setArray.join(',')}}) with ${this.poset.elements.length} subsets`, 'success');

      } else {
        // Custom mode
        const elemRaw = document.getElementById('input-elements').value.trim();
        const pairsRaw = document.getElementById('input-pairs').value.trim();
        const elements = elemRaw.split(',').map(s => s.trim()).filter(Boolean);
        const pairs = pairsRaw.split('\n')
          .map(line => line.trim())
          .filter(Boolean)
          .map(line => {
            const parts = line.split('<=').map(s => s.trim());
            if (parts.length !== 2) throw new Error(`Invalid pair: "${line}". Use format: a<=b`);
            return parts;
          });
        this.poset = Poset.fromCustom(elements, pairs);
        const v = this.poset.validate();
        if (!v.valid) throw new Error(`Invalid Poset: ${v.reason}`);
        this._setStatus(`Custom poset built with ${elements.length} elements — ${v.reason}`, 'success');
      }

      this._renderSubsetCheckboxes();
      this.diagram.render(this.poset, {});
      this._clearResults();

    } catch (e) {
      this._setStatus(e.message, 'error');
    }
  }

  // ── Render checkboxes for subset selection ─────────────────────
  _renderSubsetCheckboxes() {
    const container = document.getElementById('subset-checkboxes');
    container.innerHTML = '';

    for (const e of this.poset.elements) {
      const label = document.createElement('label');
      label.className = 'checkbox-item';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = e;
      cb.id = `cb-${e}`;
      label.appendChild(cb);
      label.appendChild(document.createTextNode(' ' + e));
      container.appendChild(label);
    }

    document.getElementById('subset-section').style.display = 'block';
  }

  // ── Get selected subset ────────────────────────────────────────
  _getSelectedSubset() {
    const checked = document.querySelectorAll('#subset-checkboxes input:checked');
    return Array.from(checked).map(cb => cb.value);
  }

  // ── Compute Bounds ─────────────────────────────────────────────
  _computeBounds() {
    if (!this.poset) { this._setStatus('Please build a poset first', 'error'); return; }
    const subsetA = this._getSelectedSubset();
    if (subsetA.length === 0) { this._setStatus('Please select at least one element for subset A', 'error'); return; }

    const calc = new BoundsCalculator(this.poset);
    const result = calc.compute(subsetA);

    // Update result cards
    this._showCard('upper-bounds-card', result.upperBounds, 'red');
    this._showCard('lower-bounds-card', result.lowerBounds, 'green');
    this._showSingleCard('lub-card', result.lub, 'gold');
    this._showSingleCard('glb-card', result.glb, 'purple');

    // Show steps
    document.getElementById('steps-panel').style.display = 'block';
    document.getElementById('steps-content').textContent = result.steps.join('\n');

    // Re-render diagram with highlights
    this.diagram.render(this.poset, {
      upperBounds: result.upperBounds,
      lowerBounds: result.lowerBounds,
      lub: result.lub,
      glb: result.glb,
      subsetA
    });
  }

  // ── Check Lattice ──────────────────────────────────────────────
  _checkLattice() {
    if (!this.poset) { this._setStatus('Please build a poset first', 'error'); return; }

    const { isLattice, steps } = checkLattice(this.poset);

    const el = document.getElementById('lattice-result');
    el.style.display = 'block';
    el.className = `lattice-result ${isLattice ? 'lattice-yes' : 'lattice-no'}`;
    el.innerHTML = isLattice
      ? '✅ <strong>YES — This is a Lattice!</strong><br>Every pair of elements has both LUB and GLB.'
      : '❌ <strong>NO — This is NOT a Lattice</strong><br>Some pair lacks LUB or GLB.';

    document.getElementById('steps-panel').style.display = 'block';
    document.getElementById('steps-content').textContent = steps.join('\n');
  }

  _showCard(id, values, color) {
    const el = document.getElementById(id);
    el.style.display = 'block';
    const valueEl = el.querySelector('.result-value');
    valueEl.textContent = values.length > 0 ? `{${values.join(', ')}}` : '∅ (none)';
    valueEl.className = `result-value color-${color}`;
  }

  _showSingleCard(id, value, color) {
    const el = document.getElementById(id);
    el.style.display = 'block';
    const valueEl = el.querySelector('.result-value');
    valueEl.textContent = value !== null ? value : 'Does not exist';
    valueEl.className = `result-value color-${color}`;
  }

  _clearResults() {
    ['upper-bounds-card','lower-bounds-card','lub-card','glb-card'].forEach(id => {
      document.getElementById(id).style.display = 'none';
    });
    document.getElementById('steps-panel').style.display = 'none';
    document.getElementById('lattice-result').style.display = 'none';
  }

  _setStatus(msg, type) {
    const el = document.getElementById('status-bar');
    el.textContent = msg;
    el.className = `status-bar status-${type}`;
    el.style.display = 'block';
  }

  // ── Load pre-built example ─────────────────────────────────────
  _loadExample(key) {
    const ex = EXAMPLES[key];
    if (!ex) return;

    // Set mode
    this.currentMode = ex.mode;
    document.querySelectorAll('.mode-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.mode === ex.mode);
    });
    this._showModePanel(ex.mode);

    if (ex.mode === 'divisibility') {
      document.getElementById('input-n').value = ex.n;
      this.poset = Poset.fromDivisibility(ex.n);
    } else {
      document.getElementById('input-set').value = ex.set.join(',');
      this.poset = Poset.fromPowerSet(ex.set);
    }

    this._setStatus(ex.description, 'success');
    this._renderSubsetCheckboxes();

    // Pre-select subset
    setTimeout(() => {
      ex.subset.forEach(val => {
        const cb = document.getElementById(`cb-${val}`);
        if (cb) cb.checked = true;
      });
      this._computeBounds();
    }, 50);
  }
}

// Boot
document.addEventListener('DOMContentLoaded', () => new App());
