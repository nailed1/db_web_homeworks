(function () {
    'use strict';

    const COLS = 9;
    const ROWS = 6;
    const TILE = 50;
    const TOTAL = COLS * ROWS;

    const pool = document.getElementById('pool');
    const board = document.getElementById('board');
    const progressEl = document.getElementById('progress');
    const statusEl = document.getElementById('status');
    const shuffleButton = document.getElementById('shuffle');

    const tiles = [];
    const cells = [];
    let dragTile = null;
    let hoverCell = null;
    let zCounter = 0;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function buildTiles() {
        for (let i = 0; i < TOTAL; i++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.draggable = true;
            tile.dataset.index = i;
            tile.setAttribute('aria-label', 'Фрагмент ' + (i + 1));

            const col = i % COLS;
            const row = Math.floor(i / COLS);
            tile.style.backgroundPosition = (-col * TILE) + 'px ' + (-row * TILE) + 'px';

            pool.append(tile);
            tiles.push(tile);
        }
    }

    function buildBoard() {
        for (let i = 0; i < TOTAL; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.index = i;
            board.append(cell);
            cells.push(cell);
        }
    }

    function scatterTiles() {
        const width = pool.clientWidth || 640;
        const height = pool.clientHeight || 800;
        const padding = 30;

        const cols = Math.max(4, Math.min(9, Math.floor((width - padding * 2) / 58)));
        const rows = Math.ceil(TOTAL / cols);

        const availW = Math.max(0, width - padding * 2 - TILE);
        const availH = Math.max(0, height - padding * 2 - TILE);
        const stepX = cols > 1 ? availW / (cols - 1) : 0;
        const stepY = rows > 1 ? Math.min(availH / (rows - 1), 110) : 0;

        const offsetX = padding + (availW - stepX * (cols - 1)) / 2;
        const offsetY = padding + (availH - stepY * (rows - 1)) / 2;

        const slots = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                slots.push([offsetX + c * stepX, offsetY + r * stepY]);
            }
        }

        for (let i = slots.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [slots[i], slots[j]] = [slots[j], slots[i]];
        }

        const spacing = Math.min(stepX || TILE, stepY || TILE);
        const jitter = Math.max(0, Math.min(5, (spacing - TILE) / 2));

        slots.slice(0, TOTAL).forEach((slot, index) => {
            const tile = tiles[index];
            tile.style.left = clamp(slot[0] + (Math.random() * 2 - 1) * jitter, 0, width - TILE) + 'px';
            tile.style.top = clamp(slot[1] + (Math.random() * 2 - 1) * jitter, 0, height - TILE) + 'px';
            tile.style.zIndex = '';
        });
    }

    function moveToPool(tile, left, top) {
        const width = pool.clientWidth || 640;
        const height = pool.clientHeight || 800;

        tile.classList.remove('tile--dragging');
        tile.style.left = clamp(left, 0, Math.max(0, width - TILE)) + 'px';
        tile.style.top = clamp(top, 0, Math.max(0, height - TILE)) + 'px';
        tile.style.zIndex = String(++zCounter);
        pool.append(tile);
    }

    function placeInCell(tile, cell) {
        const existing = cell.querySelector('.tile');

        if (existing === tile) {
            return;
        }

        const originCell = tile.closest('.cell');

        if (existing) {
            if (originCell) {
                originCell.append(existing);
            } else {
                moveToPool(existing, parseFloat(tile.style.left) || 0, parseFloat(tile.style.top) || 0);
            }
        }

        cell.append(tile);
        tile.style.left = '';
        tile.style.top = '';
        tile.style.zIndex = '';
        tile.classList.remove('tile--dragging');
        updateProgress();
    }

    function dropToPool(tile, clientX, clientY) {
        const rect = pool.getBoundingClientRect();
        let left = parseFloat(tile.style.left) || 30;
        let top = parseFloat(tile.style.top) || 30;

        if (rect.width > 0 && Number.isFinite(clientX) && Number.isFinite(clientY)) {
            left = clientX - rect.left - TILE / 2;
            top = clientY - rect.top - TILE / 2;
        }

        moveToPool(tile, left, top);
        updateProgress();
    }

    function updateProgress() {
        let correct = 0;

        cells.forEach((cell) => {
            const tile = cell.querySelector('.tile');

            if (tile && tile.dataset.index === cell.dataset.index) {
                correct++;
            }
        });

        progressEl.textContent = 'Собрано: ' + correct + ' из ' + TOTAL;

        if (correct === TOTAL) {
            statusEl.textContent = 'Пазл собран!';
            statusEl.className = 'status status--win';
            board.classList.add('board--solved');
        } else {
            statusEl.textContent = '';
            statusEl.className = 'status';
            board.classList.remove('board--solved');
        }
    }

    document.addEventListener('dragstart', (event) => {
        const tile = event.target.closest ? event.target.closest('.tile') : null;

        if (!tile) {
            return;
        }

        dragTile = tile;

        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', tile.dataset.index);
        }

        tile.classList.add('tile--dragging');
    });

    document.addEventListener('dragend', () => {
        if (dragTile) {
            dragTile.classList.remove('tile--dragging');
        }

        dragTile = null;

        if (hoverCell) {
            hoverCell.classList.remove('cell--over');
            hoverCell = null;
        }

        pool.classList.remove('pool--over');
    });

    board.addEventListener('dragenter', (event) => {
        if (dragTile && event.target.closest && event.target.closest('.cell')) {
            event.preventDefault();
        }
    });

    board.addEventListener('dragover', (event) => {
        const cell = event.target.closest ? event.target.closest('.cell') : null;

        if (!cell || !dragTile) {
            return;
        }

        event.preventDefault();

        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = 'move';
        }

        if (hoverCell !== cell) {
            if (hoverCell) {
                hoverCell.classList.remove('cell--over');
            }

            hoverCell = cell;
            cell.classList.add('cell--over');
        }
    });

    board.addEventListener('dragleave', (event) => {
        if (hoverCell && (!event.relatedTarget || !board.contains(event.relatedTarget))) {
            hoverCell.classList.remove('cell--over');
            hoverCell = null;
        }
    });

    board.addEventListener('drop', (event) => {
        const cell = event.target.closest ? event.target.closest('.cell') : null;

        if (!cell || !dragTile) {
            return;
        }

        event.preventDefault();

        if (hoverCell) {
            hoverCell.classList.remove('cell--over');
            hoverCell = null;
        }

        placeInCell(dragTile, cell);
    });

    pool.addEventListener('dragenter', (event) => {
        if (dragTile) {
            event.preventDefault();
        }
    });

    pool.addEventListener('dragover', (event) => {
        if (!dragTile) {
            return;
        }

        event.preventDefault();

        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = 'move';
        }

        pool.classList.add('pool--over');
    });

    pool.addEventListener('dragleave', (event) => {
        if (!event.relatedTarget || !pool.contains(event.relatedTarget)) {
            pool.classList.remove('pool--over');
        }
    });

    pool.addEventListener('drop', (event) => {
        if (!dragTile) {
            return;
        }

        event.preventDefault();
        pool.classList.remove('pool--over');
        dropToPool(dragTile, event.clientX, event.clientY);
    });

    shuffleButton.addEventListener('click', () => {
        tiles.forEach((tile) => {
            tile.classList.remove('tile--dragging');
            tile.style.left = '';
            tile.style.top = '';
            tile.style.zIndex = '';
            pool.append(tile);
        });

        dragTile = null;

        if (hoverCell) {
            hoverCell.classList.remove('cell--over');
            hoverCell = null;
        }

        pool.classList.remove('pool--over');
        scatterTiles();
        updateProgress();
    });

    let resizeTimer = null;

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (board.querySelectorAll('.tile').length === 0) {
                scatterTiles();
            }
        }, 150);
    });

    buildTiles();
    buildBoard();
    scatterTiles();
    updateProgress();
})();
