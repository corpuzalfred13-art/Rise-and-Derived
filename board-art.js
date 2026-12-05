// Board illustrations are separate from the numbered tiles so snakes and
// ladders read as continuous game pieces while tile movement rules stay intact.
(() => {
    const board = document.getElementById('gameBoard');
    if (!board) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.classList.add('board-art');
    svg.setAttribute('viewBox', '0 0 600 500');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');

    const pointForTile = number => {
        const tile = document.getElementById(`tile-${number}`);
        const rowFromBottom = Math.floor((number - 1) / 6);
        const positionInRow = (number - 1) % 6;
        const column = rowFromBottom % 2 === 0 ? positionInRow : 5 - positionInRow;
        const row = 4 - rowFromBottom;
        return { x: (column + .5) * 100, y: (row + .5) * 100, tile };
    };

    function addPath(d, className, attrs = {}) {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('class', className);
        Object.entries(attrs).forEach(([key, value]) => path.setAttribute(key, value));
        svg.appendChild(path);
        return path;
    }

    // Snakes use long, alternating bends between their actual head and tail.
    const snakes = [
        { head: 14, tail: 5, color: '#8757d9', belly: '#dfc4ff', seed: 1 },
        { head: 22, tail: 10, color: '#ee704f', belly: '#ffd28a', seed: -1 },
        { head: 27, tail: 18, color: '#d64b72', belly: '#ffc1db', seed: 1 }
    ];

    snakes.forEach(({ head, tail, color, belly, seed }) => {
        const start = pointForTile(head), end = pointForTile(tail);
        const dx = end.x - start.x, dy = end.y - start.y;
        const length = Math.hypot(dx, dy) || 1;
        const nx = -dy / length, ny = dx / length;
        const points = [start];
        for (let i = 1; i <= 5; i++) {
            const t = i / 6;
            const wave = Math.sin(t * Math.PI * 3) * (40 + (i % 2) * 8) * seed;
            points.push({ x: start.x + dx * t + nx * wave, y: start.y + dy * t + ny * wave });
        }
        points.push(end);
        let d = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            const previous = points[i - 1], current = points[i];
            const midX = (previous.x + current.x) / 2;
            const midY = (previous.y + current.y) / 2;
            d += ` Q ${previous.x} ${previous.y} ${midX} ${midY}`;
        }
        d += ` T ${end.x} ${end.y}`;

        addPath(d, 'snake-shadow');
        addPath(d, 'snake-body', { stroke: color });
        addPath(d, 'snake-belly', { stroke: belly });

        const headGroup = document.createElementNS(svgNS, 'g');
        headGroup.setAttribute('class', 'snake-head');
        headGroup.setAttribute('transform', `translate(${start.x} ${start.y})`);
        const headShape = document.createElementNS(svgNS, 'ellipse');
        headShape.setAttribute('rx', '20'); headShape.setAttribute('ry', '15');
        headShape.setAttribute('fill', color); headShape.setAttribute('stroke', '#24412b');
        headShape.setAttribute('stroke-width', '4');
        const eye = document.createElementNS(svgNS, 'circle');
        eye.setAttribute('cx', '-5'); eye.setAttribute('cy', '-5'); eye.setAttribute('r', '4');
        eye.setAttribute('fill', '#fff9d9');
        const pupil = document.createElementNS(svgNS, 'circle');
        pupil.setAttribute('cx', '-4'); pupil.setAttribute('cy', '-5'); pupil.setAttribute('r', '2');
        pupil.setAttribute('fill', '#202d31');
        const tongue = document.createElementNS(svgNS, 'path');
        tongue.setAttribute('d', 'M 18 2 l 14 4 m -14 -4 l 13 -3');
        tongue.setAttribute('class', 'snake-tongue');
        tongue.setAttribute('fill', 'none'); tongue.setAttribute('stroke', '#f64e68');
        tongue.setAttribute('stroke-width', '3'); tongue.setAttribute('stroke-linecap', 'round');
        headGroup.append(headShape, eye, pupil, tongue);
        svg.appendChild(headGroup);
    });

    // Draw actual runged ladders from the current gameplay mappings.
    const ladders = [[3, 11], [8, 16], [15, 25], [20, 29]];
    ladders.forEach(([bottom, top], index) => {
        const a = pointForTile(bottom), b = pointForTile(top);
        const dx = b.x - a.x, dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len * 12, ny = dx / len * 12;
        const group = document.createElementNS(svgNS, 'g');
        group.setAttribute('class', `board-ladder ladder-${index + 1}`);
        const p1 = { x: a.x - nx, y: a.y - ny };
        const p2 = { x: a.x + nx, y: a.y + ny };
        const q1 = { x: b.x - nx, y: b.y - ny };
        const q2 = { x: b.x + nx, y: b.y + ny };
        [ [p1, q1], [p2, q2] ].forEach(([from, to]) => {
            const rail = document.createElementNS(svgNS, 'path');
            rail.setAttribute('d', `M ${from.x} ${from.y} L ${to.x} ${to.y}`);
            rail.setAttribute('class', 'ladder-rail'); group.appendChild(rail);
        });
        const count = Math.max(3, Math.floor(len / 25));
        for (let rung = 1; rung < count; rung++) {
            const t = rung / count;
            const x = a.x + dx * t, y = a.y + dy * t;
            const bar = document.createElementNS(svgNS, 'path');
            bar.setAttribute('d', `M ${x - nx} ${y - ny} L ${x + nx} ${y + ny}`);
            bar.setAttribute('class', 'ladder-rung'); group.appendChild(bar);
        }
        svg.appendChild(group);
    });

    // Replace tile emoji with clean labels. The artwork now spans the board.
    board.querySelectorAll('.board-tile').forEach(tile => {
        const number = tile.textContent.match(/^\s*\d+/)?.[0]?.trim();
        const pieces = tile.querySelector('.player-pieces');
        tile.replaceChildren();
        const label = document.createElement('span');
        label.className = 'tile-number'; label.textContent = number || '';
        tile.append(label);
        if (pieces) tile.append(pieces);
    });

    board.prepend(svg);
})();
