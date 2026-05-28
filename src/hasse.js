/**
 * hasse.js
 * Responsibility: Render Hasse Diagram using D3.js SVG
 *
 * MATH: Hasse Diagram represents a Poset visually:
 *   - Each element is a node
 *   - An edge from a (lower) to b (upper) means b covers a
 *   - Cover relation: b covers a if a < b and no c with a < c < b exists
 *   - Diagram is drawn bottom-up (smaller elements at bottom)
 */

export class HasseDiagram {
  constructor(containerId) {
    this.containerId = containerId;
    this.width = 420;
    this.height = 380;
    this.nodeRadius = 22;
  }

  /**
   * Main render function
   * @param {Poset} poset
   * @param {object} highlights - { upperBounds:[], lowerBounds:[], lub:null, glb:null, subsetA:[] }
   */
  render(poset, highlights = {}) {
    const container = document.getElementById(this.containerId);
    container.innerHTML = '';

    const covers = poset.getCoverRelations();
    const levels = this._assignLevels(poset);
    const positions = this._assignPositions(poset, levels);

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', this.width);
    svg.setAttribute('height', this.height);
    svg.setAttribute('viewBox', `0 0 ${this.width} ${this.height}`);
    container.appendChild(svg);

    // Draw edges first (so nodes appear on top)
    this._drawEdges(svg, covers, positions);

    // Draw nodes
    this._drawNodes(svg, poset.elements, positions, highlights);
  }

  /**
   * MATH: Assign vertical levels based on the longest chain from bottom
   * Elements with no predecessors (minimal elements) get level 0
   */
  _assignLevels(poset) {
    const levels = {};
    const elements = poset.elements;

    // Initialize all to 0
    elements.forEach(e => levels[e] = 0);

    // Topological level assignment: level[b] = max(level[a] + 1) for all a < b
    let changed = true;
    while (changed) {
      changed = false;
      for (const a of elements) {
        for (const b of elements) {
          if (a !== b && poset.leq(a, b)) {
            if (levels[b] <= levels[a]) {
              levels[b] = levels[a] + 1;
              changed = true;
            }
          }
        }
      }
    }
    return levels;
  }

  /**
   * Assign x,y pixel positions from levels
   * Higher level = higher on screen (bottom-up layout)
   */
  _assignPositions(poset, levels) {
    const maxLevel = Math.max(...Object.values(levels));
    const positions = {};
    const levelGroups = {};

    // Group elements by level
    for (const e of poset.elements) {
      const lv = levels[e];
      if (!levelGroups[lv]) levelGroups[lv] = [];
      levelGroups[lv].push(e);
    }

    const padding = 55;
    const usableH = this.height - padding * 2;
    const usableW = this.width - padding * 2;

    for (const [lv, group] of Object.entries(levelGroups)) {
      const lvNum = Number(lv);
      const y = this.height - padding - (lvNum / (maxLevel || 1)) * usableH;
      group.forEach((e, i) => {
        const x = padding + (i + 1) * (usableW / (group.length + 1));
        positions[e] = { x, y };
      });
    }
    return positions;
  }

  _drawEdges(svg, covers, positions) {
    for (const [a, b] of covers) {
      const pa = positions[a];
      const pb = positions[b];
      if (!pa || !pb) continue;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', pa.x);
      line.setAttribute('y1', pa.y);
      line.setAttribute('x2', pb.x);
      line.setAttribute('y2', pb.y);
      line.setAttribute('stroke', '#4a5568');
      line.setAttribute('stroke-width', '2');
      line.setAttribute('stroke-linecap', 'round');
      svg.appendChild(line);
    }
  }

  _drawNodes(svg, elements, positions, highlights) {
    const { upperBounds = [], lowerBounds = [], lub = null, glb = null, subsetA = [] } = highlights;

    for (const e of elements) {
      const pos = positions[e];
      if (!pos) continue;

      // Determine color priority: LUB > GLB > upperBound > lowerBound > subsetA > default
      let fill = '#2d3748';
      let stroke = '#718096';
      let strokeWidth = 2;
      let textColor = '#e2e8f0';

      if (subsetA.includes(e)) {
        fill = '#2c5282';
        stroke = '#63b3ed';
        strokeWidth = 3;
      }
      if (lowerBounds.includes(e)) {
        fill = '#276749';
        stroke = '#48bb78';
        strokeWidth = 3;
      }
      if (upperBounds.includes(e)) {
        fill = '#9b2c2c';
        stroke = '#fc8181';
        strokeWidth = 3;
      }
      if (glb !== null && e === glb) {
        fill = '#553c9a';
        stroke = '#b794f4';
        strokeWidth = 4;
      }
      if (lub !== null && e === lub) {
        fill = '#975a16';
        stroke = '#f6e05e';
        strokeWidth = 4;
      }

      // Circle
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', pos.x);
      circle.setAttribute('cy', pos.y);
      circle.setAttribute('r', this.nodeRadius);
      circle.setAttribute('fill', fill);
      circle.setAttribute('stroke', stroke);
      circle.setAttribute('stroke-width', strokeWidth);
      svg.appendChild(circle);

      // Label (shorten long set names)
      const label = e.length > 8 ? e.slice(0, 7) + '…' : e;
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', pos.x);
      text.setAttribute('y', pos.y + 5);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', textColor);
      text.setAttribute('font-size', e.length > 5 ? '10' : '13');
      text.setAttribute('font-weight', 'bold');
      text.setAttribute('font-family', 'monospace');
      text.textContent = label;
      svg.appendChild(text);
    }

    // Draw legend
    this._drawLegend(svg);
  }

  _drawLegend(svg) {
    const items = [
      { color: '#63b3ed', label: 'Subset A' },
      { color: '#fc8181', label: 'Upper Bound' },
      { color: '#48bb78', label: 'Lower Bound' },
      { color: '#f6e05e', label: 'LUB' },
      { color: '#b794f4', label: 'GLB' },
    ];
    items.forEach((item, i) => {
      const x = 8;
      const y = 16 + i * 20;

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y - 9);
      rect.setAttribute('width', 12);
      rect.setAttribute('height', 12);
      rect.setAttribute('fill', item.color);
      rect.setAttribute('rx', '2');
      svg.appendChild(rect);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', x + 16);
      text.setAttribute('y', y);
      text.setAttribute('fill', '#a0aec0');
      text.setAttribute('font-size', '10');
      text.setAttribute('font-family', 'sans-serif');
      text.textContent = item.label;
      svg.appendChild(text);
    });
  }
}
