(function () {
    'use strict';

    const WIDTH = 12;
    const HEIGHT = 12;
    const MINES = 20;

    const FLAG_ICON = '<svg class="cell__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/><path d="M7 4l10 3-10 4z" fill="#e53935"/></svg>';
    const BOMB_ICON = '<svg class="cell__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="14" r="6" fill="#fff"/><path d="M14.5 9l1.5-2M16 7l2 .8M18 6l.5-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';

    const boardEl = document.getElementById('board');
    const counterEl = document.getElementById('mine-counter');
    const statusEl = document.getElementById('game-status');
    const restartButton = document.getElementById('restart');

    const state = {
        cells: [],
        mines: [],
        numbers: [],
        started: false,
        finished: false,
        flags: 0,
        opened: 0,
        cursorX: 0,
        cursorY: 0
    };

    function emit(name, detail) {
        document.dispatchEvent(new CustomEvent(name, { detail: detail }));
    }

    function cellLabel(x, y) {
        return 'Клетка ' + (y + 1) + ', ' + (x + 1);
    }

    function buildBoard() {
        for (let y = 0; y < HEIGHT; y++) {
            const row = [];
            state.mines.push(Array(WIDTH).fill(false));
            state.numbers.push(Array(WIDTH).fill(0));

            for (let x = 0; x < WIDTH; x++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.x = x;
                cell.dataset.y = y;
                cell.setAttribute('role', 'gridcell');
                cell.setAttribute('aria-label', cellLabel(x, y));
                boardEl.append(cell);
                row.push(cell);
            }

            state.cells.push(row);
        }
    }

    function updateCounter() {
        counterEl.textContent = 'Осталось мин: ' + (MINES - state.flags);
    }

    function updateCursor() {
        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                state.cells[y][x].classList.remove('cell--cursor');
            }
        }

        state.cells[state.cursorY][state.cursorX].classList.add('cell--cursor');
    }

    function setCursor(x, y) {
        state.cursorX = Math.max(0, Math.min(WIDTH - 1, x));
        state.cursorY = Math.max(0, Math.min(HEIGHT - 1, y));
        updateCursor();
    }

    function setStatus(text, kind) {
        statusEl.textContent = text;
        statusEl.className = 'game__status' + (kind ? ' game__status--' + kind : '');
    }

    function reset() {
        state.started = false;
        state.finished = false;
        state.flags = 0;
        state.opened = 0;
        state.cursorX = 0;
        state.cursorY = 0;
        state.mines = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill(false));
        state.numbers = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill(0));

        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                const cell = state.cells[y][x];
                cell.className = 'cell';
                cell.textContent = '';
                cell.setAttribute('aria-label', cellLabel(x, y));
            }
        }

        setStatus('', '');
        updateCounter();
        updateCursor();
    }

    function placeMines(safeX, safeY) {
        let placed = 0;

        while (placed < MINES) {
            const x = Math.floor(Math.random() * WIDTH);
            const y = Math.floor(Math.random() * HEIGHT);

            if ((x === safeX && y === safeY) || state.mines[y][x]) {
                continue;
            }

            state.mines[y][x] = true;
            placed++;
        }

        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                if (state.mines[y][x]) {
                    continue;
                }

                let count = 0;

                for (let dy = -1; dy <= 1; dy++) {
                    for (let dx = -1; dx <= 1; dx++) {
                        if (dx === 0 && dy === 0) {
                            continue;
                        }

                        const nx = x + dx;
                        const ny = y + dy;

                        if (nx >= 0 && nx < WIDTH && ny >= 0 && ny < HEIGHT && state.mines[ny][nx]) {
                            count++;
                        }
                    }
                }

                state.numbers[y][x] = count;
            }
        }
    }

    function revealArea(startX, startY) {
        const stack = [[startX, startY]];

        while (stack.length > 0) {
            const [x, y] = stack.pop();
            const cell = state.cells[y][x];

            if (state.mines[y][x] ||
                cell.classList.contains('cell--open') ||
                cell.classList.contains('cell--flagged')) {
                continue;
            }

            cell.classList.add('cell--open');
            state.opened++;

            const number = state.numbers[y][x];

            if (number > 0) {
                cell.textContent = number;
                cell.setAttribute('aria-label', 'Открыто, рядом мин: ' + number);
                continue;
            }

            cell.setAttribute('aria-label', 'Открыто, пусто');

            for (let dy = -1; dy <= 1; dy++) {
                for (let dx = -1; dx <= 1; dx++) {
                    if (dx === 0 && dy === 0) {
                        continue;
                    }

                    const nx = x + dx;
                    const ny = y + dy;

                    if (nx >= 0 && nx < WIDTH && ny >= 0 && ny < HEIGHT) {
                        stack.push([nx, ny]);
                    }
                }
            }
        }
    }

    function toggleFlag(x, y) {
        if (state.finished) {
            return;
        }

        const cell = state.cells[y][x];

        if (cell.classList.contains('cell--open')) {
            return;
        }

        if (cell.classList.contains('cell--flagged')) {
            cell.classList.remove('cell--flagged');
            cell.textContent = '';
            cell.setAttribute('aria-label', cellLabel(x, y));
            state.flags--;
        } else {
            if (state.flags >= MINES) {
                return;
            }

            cell.classList.add('cell--flagged');
            cell.textContent = '';
            cell.innerHTML = FLAG_ICON;
            cell.setAttribute('aria-label', 'Флаг');
            state.flags++;
        }

        updateCounter();
    }

    function finishWin() {
        state.finished = true;

        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                if (!state.mines[y][x]) {
                    continue;
                }

                const cell = state.cells[y][x];

                if (cell.classList.contains('cell--flagged')) {
                    continue;
                }

                cell.classList.add('cell--flagged');
                cell.textContent = '';
                cell.innerHTML = FLAG_ICON;
                cell.setAttribute('aria-label', 'Флаг');
                state.flags++;
            }
        }

        updateCounter();
        setStatus('Вы победили!', 'win');
    }

    function finishLose() {
        state.finished = true;

        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                if (!state.mines[y][x]) {
                    continue;
                }

                const cell = state.cells[y][x];

                if (cell.classList.contains('cell--flagged')) {
                    continue;
                }

                cell.classList.add('cell--open', 'cell--mine');
                cell.textContent = '';
                cell.innerHTML = BOMB_ICON;
                cell.setAttribute('aria-label', 'Мина');
            }
        }

        setStatus('Вы проиграли!', 'lose');
    }

    function handleOpen(x, y) {
        if (state.finished) {
            return;
        }

        const cell = state.cells[y][x];

        if (cell.classList.contains('cell--open') || cell.classList.contains('cell--flagged')) {
            return;
        }

        if (state.mines[y][x]) {
            emit('mine.end', { result: 'lose', x: x, y: y });
            return;
        }

        revealArea(x, y);

        if (state.opened === WIDTH * HEIGHT - MINES) {
            emit('mine.end', { result: 'win' });
        }
    }

    document.addEventListener('mine.start', function (event) {
        if (state.started || state.finished) {
            return;
        }

        const detail = event.detail || {};
        const x = Number(detail.x);
        const y = Number(detail.y);

        if (!state.cells[y] || !state.cells[y][x]) {
            return;
        }

        state.started = true;
        placeMines(x, y);
    });

    document.addEventListener('mine.step', function (event) {
        if (state.finished) {
            return;
        }

        const detail = event.detail || {};
        const x = Number(detail.x);
        const y = Number(detail.y);

        if (!state.cells[y] || !state.cells[y][x]) {
            return;
        }

        if (detail.action === 'flag') {
            toggleFlag(x, y);
            return;
        }

        if (!state.started) {
            emit('mine.start', { x: x, y: y });
        }

        handleOpen(x, y);
    });

    document.addEventListener('mine.end', function (event) {
        if (state.finished) {
            return;
        }

        const result = event.detail && event.detail.result;

        if (result === 'win') {
            finishWin();
        } else {
            finishLose();
        }
    });

    document.addEventListener('mine.reset', function () {
        reset();
        boardEl.focus({ preventScroll: true });
    });

    boardEl.addEventListener('click', function (event) {
        const cell = event.target.closest('.cell');

        if (!cell) {
            return;
        }

        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);

        setCursor(x, y);
        emit('mine.step', { x: x, y: y, action: 'open' });
        boardEl.focus({ preventScroll: true });
    });

    boardEl.addEventListener('contextmenu', function (event) {
        const cell = event.target.closest('.cell');

        if (!cell) {
            return;
        }

        event.preventDefault();

        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);

        setCursor(x, y);
        emit('mine.step', { x: x, y: y, action: 'flag' });
        boardEl.focus({ preventScroll: true });
    });

    restartButton.addEventListener('click', function () {
        emit('mine.reset', {});
    });

    document.addEventListener('keydown', function (event) {
        const target = event.target;

        if (target instanceof Element && target.closest('button, input, textarea, select')) {
            return;
        }

        const moves = {
            ArrowUp: [0, -1],
            ArrowDown: [0, 1],
            ArrowLeft: [-1, 0],
            ArrowRight: [1, 0]
        };

        const move = moves[event.key];

        if (move) {
            event.preventDefault();
            setCursor(state.cursorX + move[0], state.cursorY + move[1]);
            return;
        }

        if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();

            emit('mine.step', {
                x: state.cursorX,
                y: state.cursorY,
                action: event.ctrlKey ? 'flag' : 'open'
            });
        }
    });

    buildBoard();
    reset();
})();
