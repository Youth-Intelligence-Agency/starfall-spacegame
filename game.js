const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const statusEl = document.getElementById('status');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('start-btn');

const BOARD_WIDTH = 17;
const BOARD_HEIGHT = 17;
const CELL_SIZE = 28;
const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const keyMap = {
  ArrowUp: DIRECTIONS.up,
  w: DIRECTIONS.up,
  W: DIRECTIONS.up,
  ArrowDown: DIRECTIONS.down,
  s: DIRECTIONS.down,
  S: DIRECTIONS.down,
  ArrowLeft: DIRECTIONS.left,
  a: DIRECTIONS.left,
  A: DIRECTIONS.left,
  ArrowRight: DIRECTIONS.right,
  d: DIRECTIONS.right,
  D: DIRECTIONS.right,
};

const LEVELS = [
  {
    name: 'Level 1',
    walls: [
      [2, 2, 3, 1], [5, 2, 3, 1], [10, 2, 3, 1], [13, 2, 2, 1],
      [2, 4, 1, 5], [5, 4, 1, 5], [8, 4, 1, 4], [11, 4, 1, 4], [14, 4, 1, 5],
      [2, 9, 3, 1], [6, 9, 3, 1], [10, 9, 3, 1], [13, 9, 2, 1],
      [5, 11, 1, 4], [8, 11, 1, 4], [11, 11, 1, 4],
      [2, 13, 4, 1], [7, 13, 3, 1], [11, 13, 4, 1],
    ],
    playerStart: { x: 1, y: 1 },
    ghostStarts: [
      { x: 13, y: 1, color: '#ff5e5e' },
      { x: 13, y: 12, color: '#ffa6d9' },
      { x: 3, y: 13, color: '#70e8ff' },
      { x: 9, y: 8, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 2',
    walls: [
      [1, 1, 2, 4], [4, 1, 3, 1], [8, 1, 3, 1], [12, 1, 3, 4],
      [1, 6, 4, 1], [5, 6, 1, 5], [7, 6, 4, 1], [12, 6, 1, 5],
      [1, 11, 3, 1], [5, 11, 2, 1], [9, 11, 2, 1], [12, 11, 3, 1],
      [3, 13, 2, 1], [7, 13, 3, 1], [12, 13, 2, 1],
      [7, 4, 1, 5], [9, 4, 1, 5],
    ],
    playerStart: { x: 1, y: 14 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 13, y: 14, color: '#ffa6d9' },
      { x: 2, y: 12, color: '#70e8ff' },
      { x: 11, y: 8, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 3',
    walls: [
      [3, 2, 3, 1], [9, 2, 5, 1],
      [2, 4, 1, 3], [6, 4, 1, 4], [11, 4, 1, 3], [14, 4, 1, 4],
      [3, 8, 4, 1], [9, 8, 3, 1], [13, 9, 2, 1],
      [2, 10, 1, 3], [5, 11, 3, 1], [10, 11, 1, 3], [13, 12, 1, 2],
      [3, 14, 3, 1], [8, 14, 4, 1],
    ],
    playerStart: { x: 1, y: 1 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 14, y: 14, color: '#ffa6d9' },
      { x: 2, y: 13, color: '#70e8ff' },
      { x: 9, y: 7, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 4',
    walls: [
      [2, 3, 5, 1], [10, 2, 4, 1],
      [2, 5, 1, 3], [5, 5, 1, 4], [9, 4, 1, 4], [14, 4, 1, 3],
      [3, 9, 4, 1], [10, 9, 5, 1],
      [2, 11, 1, 3], [7, 11, 1, 3], [12, 11, 1, 3],
      [4, 14, 3, 1], [9, 14, 4, 1],
    ],
    playerStart: { x: 1, y: 14 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 13, y: 14, color: '#ffa6d9' },
      { x: 2, y: 2, color: '#70e8ff' },
      { x: 8, y: 7, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 5',
    walls: [
      [4, 2, 2, 1], [11, 2, 3, 1],
      [2, 4, 1, 3], [6, 4, 3, 1], [11, 4, 1, 4], [14, 4, 1, 3],
      [4, 7, 1, 4], [8, 6, 1, 4], [13, 8, 2, 1],
      [2, 9, 2, 1], [6, 10, 4, 1], [10, 11, 1, 3],
      [2, 13, 1, 2], [5, 13, 4, 1], [12, 13, 3, 1],
    ],
    playerStart: { x: 1, y: 1 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 13, y: 14, color: '#ffa6d9' },
      { x: 2, y: 12, color: '#70e8ff' },
      { x: 9, y: 8, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 6',
    walls: [
      [2, 2, 4, 1], [8, 2, 4, 1], [13, 2, 2, 1],
      [3, 4, 1, 3], [7, 4, 1, 3], [11, 4, 1, 3], [14, 4, 1, 3],
      [2, 8, 3, 1], [6, 8, 4, 1], [12, 8, 3, 1],
      [4, 10, 1, 4], [8, 10, 1, 4], [12, 10, 1, 4],
      [2, 14, 3, 1], [6, 14, 3, 1], [10, 14, 4, 1],
    ],
    playerStart: { x: 1, y: 1 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 14, y: 14, color: '#ffa6d9' },
      { x: 2, y: 12, color: '#70e8ff' },
      { x: 9, y: 7, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 7',
    walls: [
      [2, 2, 5, 1], [10, 2, 4, 1],
      [2, 4, 1, 4], [5, 4, 1, 4], [10, 4, 1, 4], [14, 4, 1, 4],
      [7, 5, 1, 3], [12, 5, 1, 3],
      [3, 9, 4, 1], [9, 9, 5, 1],
      [2, 11, 1, 3], [6, 11, 1, 3], [10, 11, 1, 3], [14, 11, 1, 3],
      [3, 14, 3, 1], [8, 13, 4, 1], [13, 14, 2, 1],
    ],
    playerStart: { x: 1, y: 14 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 13, y: 12, color: '#ffa6d9' },
      { x: 3, y: 12, color: '#70e8ff' },
      { x: 9, y: 7, color: '#ffb067' },
    ],
  },
  {
    name: 'Level 8',
    walls: [
      [3, 2, 2, 1], [7, 2, 3, 1], [12, 2, 3, 1],
      [2, 4, 1, 4], [5, 4, 1, 4], [9, 4, 1, 4], [13, 4, 1, 4],
      [3, 8, 4, 1], [8, 8, 4, 1], [12, 9, 3, 1],
      [6, 10, 1, 4], [10, 10, 1, 4], [14, 11, 1, 3],
      [2, 13, 3, 1], [8, 14, 3, 1], [12, 14, 3, 1],
    ],
    playerStart: { x: 1, y: 1 },
    ghostStarts: [
      { x: 14, y: 1, color: '#ff5e5e' },
      { x: 13, y: 13, color: '#ffa6d9' },
      { x: 2, y: 12, color: '#70e8ff' },
      { x: 9, y: 7, color: '#ffb067' },
    ],
  },
];

let board = [];
let pellets = [];
const START_LEVEL = 2;
const PROGRESS_KEY = 'pacman-unlocked-level';
const SAVE_KEY = 'pacman-game-state';

function readSavedGame() {
  try {
    const savedGame = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!savedGame
      || !Number.isInteger(savedGame.level)
      || savedGame.level < START_LEVEL
      || savedGame.level >= LEVELS.length
      || !Number.isFinite(savedGame.score)
      || !Number.isInteger(savedGame.lives)
      || savedGame.lives < 0
      || savedGame.lives > 3
      || !Array.isArray(savedGame.pellets)) {
      return null;
    }
    return savedGame;
  } catch {
    return null;
  }
}

function getSavedLevel() {
  const savedLevel = Number.parseInt(localStorage.getItem(PROGRESS_KEY), 10);
  if (!Number.isInteger(savedLevel)) return START_LEVEL;
  return Math.min(Math.max(savedLevel, START_LEVEL), LEVELS.length - 1);
}

const savedGame = readSavedGame();
let level = savedGame ? savedGame.level : getSavedLevel();
let score = savedGame ? savedGame.score : 0;
let lives = savedGame ? savedGame.lives : 3;
let running = false;
let gameOver = Boolean(savedGame && savedGame.lives === 0);
let hasSavedGame = Boolean(savedGame);
let campaignComplete = false;
let powerTimer = 0;
let lastFrame = 0;
let saveTimer = 0;

const player = {
  x: 1,
  y: 1,
  dir: { x: 1, y: 0 },
  nextDir: { x: 1, y: 0 },
  moveDelay: 120,
  moveCooldown: 0,
};

const ghosts = [];

function buildBoardFromLevel(levelData) {
  const nextBoard = Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill('.'));

  for (let y = 0; y < BOARD_HEIGHT; y += 1) {
    for (let x = 0; x < BOARD_WIDTH; x += 1) {
      if (x === 0 || y === 0 || x === BOARD_WIDTH - 1 || y === BOARD_HEIGHT - 1) {
        nextBoard[y][x] = '#';
      }
    }
  }

  for (const [x, y, w, h] of levelData.walls) {
    for (let yy = y; yy < y + h; yy += 1) {
      for (let xx = x; xx < x + w; xx += 1) {
        if (yy >= 0 && yy < BOARD_HEIGHT && xx >= 0 && xx < BOARD_WIDTH) {
          nextBoard[yy][xx] = '#';
        }
      }
    }
  }

  return nextBoard;
}

function createPelletsForBoard(nextBoard) {
  const nextPellets = [];
  const powerPositions = [
    { x: 1, y: 1 },
    { x: BOARD_WIDTH - 2, y: 1 },
    { x: 1, y: BOARD_HEIGHT - 2 },
    { x: BOARD_WIDTH - 2, y: BOARD_HEIGHT - 2 },
  ];

  for (let y = 1; y < BOARD_HEIGHT - 1; y += 1) {
    for (let x = 1; x < BOARD_WIDTH - 1; x += 1) {
      if (nextBoard[y][x] !== '#') {
        const power = powerPositions.some((pos) => pos.x === x && pos.y === y);
        nextPellets.push({ x, y, power });
      }
    }
  }

  return nextPellets;
}

function loadLevel(levelIndex) {
  const levelData = LEVELS[levelIndex];
  if (!levelData) return;

  board = buildBoardFromLevel(levelData);
  pellets = createPelletsForBoard(board);

  player.x = levelData.playerStart.x;
  player.y = levelData.playerStart.y;
  player.dir = { x: 1, y: 0 };
  player.nextDir = { x: 1, y: 0 };
  player.moveCooldown = 0;

  ghosts.length = 0;
  const ghostMoveDelay = levelIndex === 1 ? 320 : 220;
  for (const ghostData of levelData.ghostStarts) {
    ghosts.push({
      ...ghostData,
      x: ghostData.x,
      y: ghostData.y,
      dir: { x: 0, y: 1 },
      nextDir: { x: 0, y: 1 },
      moveDelay: ghostMoveDelay,
      moveCooldown: 0,
      eaten: false,
      homeX: ghostData.x,
      homeY: ghostData.y,
    });
  }

  powerTimer = 0;
  setStatus(`Level ${levelIndex + 1}`);
}

function saveGameState() {
  if (campaignComplete) return;

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      level,
      score,
      lives,
      pellets,
      player: {
        x: player.x,
        y: player.y,
        dir: player.dir,
        nextDir: player.nextDir,
      },
      ghosts: ghosts.map((ghost) => ({
        x: ghost.x,
        y: ghost.y,
        dir: ghost.dir,
        eaten: ghost.eaten,
      })),
      powerTimer,
    }));
  } catch {
    return;
  }
}

function scheduleGameSave() {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(saveGameState, 250);
}

function restoreSavedGame() {
  if (!savedGame) return;

  const isValidPosition = (position) => Number.isInteger(position?.x)
    && Number.isInteger(position?.y)
    && canMove(position.x, position.y);
  const restoreDirection = (direction, fallback) => Object.values(DIRECTIONS)
    .find((candidate) => candidate.x === direction?.x && candidate.y === direction?.y) || fallback;

  if (isValidPosition(savedGame.player)) {
    player.x = savedGame.player.x;
    player.y = savedGame.player.y;
    player.dir = restoreDirection(savedGame.player.dir, player.dir);
    player.nextDir = restoreDirection(savedGame.player.nextDir, player.dir);
  }

  pellets = savedGame.pellets
    .filter((pellet) => isValidPosition(pellet) && typeof pellet.power === 'boolean')
    .map((pellet) => ({ x: pellet.x, y: pellet.y, power: pellet.power }));

  if (Array.isArray(savedGame.ghosts)) {
    savedGame.ghosts.forEach((savedGhost, index) => {
      const ghost = ghosts[index];
      if (!ghost || !isValidPosition(savedGhost)) return;
      ghost.x = savedGhost.x;
      ghost.y = savedGhost.y;
      ghost.dir = restoreDirection(savedGhost.dir, ghost.dir);
      ghost.eaten = Boolean(savedGhost.eaten);
    });
  }

  powerTimer = Number.isFinite(savedGame.powerTimer)
    ? Math.max(0, Math.min(savedGame.powerTimer, 7000))
    : 0;
  scoreEl.textContent = String(score);
  livesEl.textContent = String(lives);
  if (powerTimer > 0) setStatus('Power Mode');
}

function setStatus(text) {
  statusEl.textContent = text;
}

function canMove(x, y) {
  if (x < 0 || x >= BOARD_WIDTH || y < 0 || y >= BOARD_HEIGHT) {
    return false;
  }
  return board[y][x] !== '#';
}

function resetRound() {
  loadLevel(level);
  scheduleGameSave();
}

function startGame() {
  campaignComplete = false;
  if (gameOver) {
    score = 0;
    lives = 3;
    gameOver = false;
    hasSavedGame = false;
    scoreEl.textContent = String(score);
    livesEl.textContent = String(lives);
    level = getSavedLevel();
    loadLevel(level);
  } else if (hasSavedGame) {
    hasSavedGame = false;
  } else {
    level = getSavedLevel();
    loadLevel(level);
  }

  running = true;
  overlay.classList.remove('visible');
  scheduleGameSave();
}

function nextLevel() {
  if (level < LEVELS.length - 1) {
    level += 1;
    localStorage.setItem(PROGRESS_KEY, String(level));
    loadLevel(level);
    running = true;
    overlay.classList.remove('visible');
    setStatus(`Level ${level + 1}`);
    scheduleGameSave();
  } else {
    winGame();
  }
}

function endGame() {
  running = false;
  gameOver = true;
  saveGameState();
  overlay.classList.add('visible');
  overlay.innerHTML = `
    <div>
      <h1>Game Over</h1>
      <p>Du hast ${score} Punkte erreicht. Klick auf Start für eine neue Runde.</p>
      <button id="start-btn" type="button">Restart</button>
    </div>
  `;
  document.getElementById('start-btn').addEventListener('click', startGame);
}

function winGame() {
  running = false;
  gameOver = true;
  hasSavedGame = false;
  campaignComplete = true;
  localStorage.removeItem(SAVE_KEY);
  overlay.classList.add('visible');
  overlay.innerHTML = `
    <div>
      <h1>Gewonnen!</h1>
      <p>Alle Level geschafft! Endstand: ${score}. Noch eine Runde?</p>
      <button id="start-btn" type="button">Play Again</button>
    </div>
  `;
  document.getElementById('start-btn').addEventListener('click', startGame);
}

function consumePellet() {
  const index = pellets.findIndex((pellet) => pellet.x === player.x && pellet.y === player.y);
  if (index === -1) return;

  const pellet = pellets[index];
  pellets.splice(index, 1);

  if (pellet.power) {
    powerTimer = 7000;
    setStatus('Power Mode');
    score += 50;
  } else {
    score += 10;
  }

  scoreEl.textContent = String(score);

  if (pellets.length === 0) {
    nextLevel();
  }
}

function chooseGhostDirection(ghost) {
  const dirs = Object.values(DIRECTIONS);
  const target = powerTimer > 0 ? { x: 0, y: 0 } : { x: player.x, y: player.y };

  const options = dirs
    .filter((dir) => canMove(ghost.x + dir.x, ghost.y + dir.y))
    .filter((dir) => !(dir.x === -ghost.dir.x && dir.y === -ghost.dir.y));

  if (options.length === 0) {
    return { x: 0, y: 0 };
  }

  let best = options[0];
  let bestDist = Number.POSITIVE_INFINITY;

  for (const dir of options) {
    const nx = ghost.x + dir.x;
    const ny = ghost.y + dir.y;
    const dist = Math.abs(nx - target.x) + Math.abs(ny - target.y);
    const scoreValue = powerTimer > 0 ? -dist : dist;
    if (scoreValue < bestDist) {
      bestDist = scoreValue;
      best = dir;
    }
  }

  return best;
}

function movePlayer() {
  const nextDir = player.nextDir;
  const desired = canMove(player.x + nextDir.x, player.y + nextDir.y) ? nextDir : player.dir;

  if (canMove(player.x + desired.x, player.y + desired.y)) {
    player.dir = desired;
    player.x += desired.x;
    player.y += desired.y;
    consumePellet();
    player.moveCooldown = player.moveDelay;
    scheduleGameSave();
  }
}

function moveGhost(ghost) {
  if (ghost.eaten) {
    if (ghost.x === ghost.homeX && ghost.y === ghost.homeY) {
      ghost.eaten = false;
      ghost.dir = { x: 0, y: 1 };
    } else {
      const dir = chooseGhostDirection(ghost);
      ghost.dir = dir;
      ghost.x += ghost.dir.x;
      ghost.y += ghost.dir.y;
      return;
    }
  }

  const nextDir = chooseGhostDirection(ghost);
  if (nextDir.x === 0 && nextDir.y === 0) {
    ghost.dir = { x: -ghost.dir.x, y: -ghost.dir.y };
    return;
  }

  ghost.dir = nextDir;
  ghost.x += nextDir.x;
  ghost.y += nextDir.y;
}

function checkCollisions() {
  for (const ghost of ghosts) {
    if (ghost.x === player.x && ghost.y === player.y) {
      if (powerTimer > 0) {
        ghost.x = ghost.homeX;
        ghost.y = ghost.homeY;
        ghost.eaten = true;
        score += 200;
        scoreEl.textContent = String(score);
        setStatus('Ghost eaten');
      } else {
        lives -= 1;
        livesEl.textContent = String(lives);
        if (lives <= 0) {
          endGame();
          return;
        }
        setStatus('Hit!');
        resetRound();
      }
    }
  }
}

function updateGame(dt) {
  if (!running) return;

  powerTimer = Math.max(0, powerTimer - dt * 1000);
  if (powerTimer <= 0 && statusEl.textContent === 'Power Mode') {
    setStatus('Running');
  }

  player.moveCooldown -= dt * 1000;
  if (player.moveCooldown <= 0) {
    movePlayer();
  }

  for (const ghost of ghosts) {
    ghost.moveCooldown -= dt * 1000;
    if (ghost.moveCooldown <= 0) {
      moveGhost(ghost);
      ghost.moveCooldown = powerTimer > 0 ? 180 : ghost.moveDelay;
      scheduleGameSave();
    }
  }

  checkCollisions();
}

function drawMaze() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < BOARD_HEIGHT; y += 1) {
    for (let x = 0; x < BOARD_WIDTH; x += 1) {
      const pixelX = x * CELL_SIZE;
      const pixelY = y * CELL_SIZE;

      if (board[y][x] === '#') {
        ctx.fillStyle = '#1d3b73';
        ctx.fillRect(pixelX + 2, pixelY + 2, CELL_SIZE - 4, CELL_SIZE - 4);
        ctx.fillStyle = '#2e5ca9';
        ctx.fillRect(pixelX + 6, pixelY + 6, CELL_SIZE - 12, CELL_SIZE - 12);
      }
    }
  }

  for (const pellet of pellets) {
    const px = pellet.x * CELL_SIZE + CELL_SIZE / 2;
    const py = pellet.y * CELL_SIZE + CELL_SIZE / 2;
    ctx.fillStyle = pellet.power ? '#ffeb7a' : '#ffd93d';
    if (pellet.power) {
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawPlayer() {
  const x = player.x * CELL_SIZE + CELL_SIZE / 2;
  const y = player.y * CELL_SIZE + CELL_SIZE / 2;
  const radius = CELL_SIZE * 0.38;

  ctx.beginPath();
  ctx.fillStyle = '#ffd93d';
  ctx.arc(x, y, radius, 0.2, Math.PI * 1.8);
  ctx.lineTo(x, y);
  ctx.fill();
}

function drawGhost(ghost) {
  const x = ghost.x * CELL_SIZE + CELL_SIZE / 2;
  const y = ghost.y * CELL_SIZE + CELL_SIZE / 2;

  if (ghost.eaten) return;

  ctx.fillStyle = powerTimer > 0 ? '#7cc6ff' : ghost.color;
  ctx.beginPath();
  ctx.arc(x, y - 3, CELL_SIZE * 0.3, Math.PI, 0);
  ctx.lineTo(x + CELL_SIZE * 0.33, y + CELL_SIZE * 0.2);
  ctx.lineTo(x + CELL_SIZE * 0.2, y + CELL_SIZE * 0.34);
  ctx.lineTo(x + CELL_SIZE * 0.08, y + CELL_SIZE * 0.22);
  ctx.lineTo(x - CELL_SIZE * 0.08, y + CELL_SIZE * 0.34);
  ctx.lineTo(x - CELL_SIZE * 0.2, y + CELL_SIZE * 0.22);
  ctx.lineTo(x - CELL_SIZE * 0.33, y + CELL_SIZE * 0.2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - 6, y - 3, 4, 0, Math.PI * 2);
  ctx.arc(x + 6, y - 3, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1b1d25';
  ctx.beginPath();
  ctx.arc(x - 6, y - 3, 2, 0, Math.PI * 2);
  ctx.arc(x + 6, y - 3, 2, 0, Math.PI * 2);
  ctx.fill();
}

function render() {
  drawMaze();
  for (const ghost of ghosts) drawGhost(ghost);
  drawPlayer();
}

function loop(timestamp) {
  const dt = Math.min((timestamp - lastFrame) / 1000 || 0.016, 0.033);
  lastFrame = timestamp;

  updateGame(dt);
  render();
  requestAnimationFrame(loop);
}

window.addEventListener('keydown', (event) => {
  const dir = keyMap[event.key];
  if (dir) {
    event.preventDefault();
    player.nextDir = dir;
    if (canMove(player.x + dir.x, player.y + dir.y)) {
      player.dir = dir;
    }
  }

  if (!running && event.key === 'Enter') {
    startGame();
  }
});

startBtn.addEventListener('click', startGame);

scoreEl.textContent = String(score);
livesEl.textContent = String(lives);
setStatus('Ready');
loadLevel(level);
restoreSavedGame();
if (savedGame && !gameOver) startBtn.textContent = 'Fortsetzen';
if (gameOver) endGame();
window.addEventListener('pagehide', saveGameState);
requestAnimationFrame(loop);
