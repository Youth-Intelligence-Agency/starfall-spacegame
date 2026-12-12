const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const overlay = document.getElementById('overlay');
const screenKicker = document.getElementById('screen-kicker');
const screenTitle = document.getElementById('screen-title');
const screenText = document.getElementById('screen-text');
const actionButton = document.getElementById('action-button');
const pauseButton = document.getElementById('pause-button');
const levelReadout = document.getElementById('level-readout');
const scoreReadout = document.getElementById('score-readout');
const bestReadout = document.getElementById('best-readout');
const livesReadout = document.getElementById('lives-readout');
const creditsReadout = document.getElementById('credits-readout');
const marketButton = document.getElementById('market-button');
const marketScreen = document.getElementById('market-screen');
const marketCloseButton = document.getElementById('market-close');
const marketCredits = document.getElementById('market-credits');
const marketMessage = document.getElementById('market-message');

const BEST_SCORE_KEY = 'starfall-best-score';
const PROGRESS_KEY = 'starfall-progress';
const MARKET_KEY = 'starfall-market';
const JETS = [
  {
    id: 'scout',
    name: 'Starfall Scout',
    price: 0,
    speed: 440,
    fireInterval: .2,
    glow: '#8af0c3',
    engineGlow: 'rgba(69, 225, 209, .55)',
    wingDark: '#294b55',
    wing: '#79aab0',
    hullLight: '#f4fff8',
    hull: '#a8f4df',
    hullMid: '#56bdad',
  },
  {
    id: 'audi',
    name: 'Audi Vortex',
    price: 600,
    speed: 500,
    fireInterval: .17,
    glow: '#81bfe4',
    engineGlow: 'rgba(90, 177, 255, .58)',
    wingDark: '#263b56',
    wing: '#739fc5',
    hullLight: '#f3fbff',
    hull: '#a9d8f1',
    hullMid: '#67a3ca',
  },
  {
    id: 'mercedes',
    name: 'Mercedes Aether',
    price: 1200,
    speed: 520,
    fireInterval: .16,
    glow: '#d8edf2',
    engineGlow: 'rgba(202, 232, 238, .62)',
    wingDark: '#34444a',
    wing: '#9fb5ba',
    hullLight: '#f7fcfd',
    hull: '#cbdfe4',
    hullMid: '#718e96',
  },
  {
    id: 'bugatti',
    name: 'Bugatti Hyperion',
    price: 3500,
    speed: 560,
    fireInterval: .14,
    glow: '#edbd67',
    engineGlow: 'rgba(255, 180, 77, .62)',
    wingDark: '#514337',
    wing: '#b28a54',
    hullLight: '#fff4d8',
    hull: '#f2d18a',
    hullMid: '#c88d48',
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini Veloce',
    price: 6500,
    speed: 620,
    fireInterval: .11,
    glow: '#ffce36',
    engineGlow: 'rgba(255, 205, 54, .68)',
    wingDark: '#5c4a12',
    wing: '#d3a91f',
    hullLight: '#fff7c8',
    hull: '#ffd95a',
    hullMid: '#b07c12',
  },
  {
    id: 'gclass',
    name: 'G-Klasse Titan',
    price: 9000,
    speed: 640,
    fireInterval: .105,
    glow: '#aab6a4',
    engineGlow: 'rgba(180, 194, 171, .68)',
    wingDark: '#3e4a3a',
    wing: '#81917c',
    hullLight: '#edf3ea',
    hull: '#bbc8b5',
    hullMid: '#596b55',
  },
  {
    id: 'mclaren',
    name: 'McLaren Stratos',
    price: 12000,
    speed: 680,
    fireInterval: .09,
    glow: '#ff7a18',
    engineGlow: 'rgba(255, 119, 22, .72)',
    wingDark: '#5f2609',
    wing: '#e75f12',
    hullLight: '#fff0d2',
    hull: '#ff9a35',
    hullMid: '#b94a10',
  },
  {
    id: 'porsche',
    name: 'Porsche Phantom',
    price: 16000,
    speed: 720,
    fireInterval: .082,
    glow: '#9bd0c8',
    engineGlow: 'rgba(110, 207, 192, .72)',
    wingDark: '#23423e',
    wing: '#67a79d',
    hullLight: '#effdfa',
    hull: '#94ccc2',
    hullMid: '#3f756d',
  },
  {
    id: 'ferrari',
    name: 'Ferrari Futura',
    price: 21000,
    speed: 760,
    fireInterval: .072,
    glow: '#ff3654',
    engineGlow: 'rgba(255, 42, 73, .76)',
    wingDark: '#671421',
    wing: '#d31935',
    hullLight: '#ffe5e9',
    hull: '#ff5a70',
    hullMid: '#9f1027',
  },
  {
    id: 'royal',
    name: 'Königsklasse Eclipse',
    price: 30000,
    speed: 820,
    fireInterval: .06,
    glow: '#b99cff',
    engineGlow: 'rgba(170, 133, 255, .78)',
    wingDark: '#39275f',
    wing: '#7655b8',
    hullLight: '#f4efff',
    hull: '#baa2f3',
    hullMid: '#604194',
  },
];
const keys = new Set();
const stars = [];
const playerShots = [];
const enemyShots = [];
let enemies = [];
let width = 1;
let height = 1;
let worldHeight = 1;
let cameraY = 0;
let pixelRatio = 1;
let lastFrame = 0;
let elapsed = 0;
let frameInterval = 1000 / 60;
let lastDrawTime = 0;
let enemyShotTimer = 1;
let shotTimer = 0;
let screenAction = () => {};
let pointerHeld = false;
let pointerTarget = null;
let state = 'ready';
const savedProgress = loadProgress();
let level = savedProgress?.level ?? 1;
let score = savedProgress?.score ?? 0;
let lives = 3;
let bestScore = loadBestScore();
let player = { x: 0, y: 0, speed: 440, invulnerable: 0 };
const savedMarket = loadMarket();
let credits = savedMarket.credits;
const ownedJets = new Set(savedMarket.ownedJets);
let equippedJetId = savedMarket.equippedJetId;
let marketReturnState = 'ready';

function loadBestScore() {
  try {
    const savedScore = Number.parseInt(localStorage.getItem(BEST_SCORE_KEY), 10);
    return Number.isFinite(savedScore) && savedScore > 0 ? savedScore : 0;
  } catch {
    return 0;
  }
}

function loadProgress() {
  try {
    const progress = JSON.parse(localStorage.getItem(PROGRESS_KEY));
    if (!progress || !Number.isInteger(progress.level) || progress.level < 1
      || !Number.isFinite(progress.score) || progress.score < 0) return null;
    return progress;
  } catch {
    return null;
  }
}

function loadMarket() {
  try {
    const market = JSON.parse(localStorage.getItem(MARKET_KEY));
    const ownedJets = Array.isArray(market?.ownedJets) ? market.ownedJets : ['scout'];
    const equippedJetId = JETS.some((jet) => jet.id === market?.equippedJetId) ? market.equippedJetId : 'scout';
    return {
      credits: Number.isFinite(market?.credits) ? Math.max(0, Math.floor(market.credits)) : 0,
      ownedJets: ownedJets.includes('scout') ? ownedJets : ['scout', ...ownedJets],
      equippedJetId: ownedJets.includes(equippedJetId) ? equippedJetId : 'scout',
    };
  } catch {
    return { credits: 0, ownedJets: ['scout'], equippedJetId: 'scout' };
  }
}

function saveMarket() {
  try {
    localStorage.setItem(MARKET_KEY, JSON.stringify({
      credits,
      ownedJets: [...ownedJets],
      equippedJetId,
    }));
  } catch {
    // The game remains playable when browser storage is unavailable.
  }
}

function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({ level, score }));
  } catch {
    // The game remains playable when browser storage is unavailable.
  }
}

function saveBestScore() {
  if (score <= bestScore) return;
  bestScore = score;
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
  } catch {
    // The game remains playable when browser storage is unavailable.
  }
}

function formatScore(value) {
  return String(value).padStart(6, '0');
}

function updateHud() {
  levelReadout.textContent = `${String(level).padStart(2, '0')} / ∞`;
  scoreReadout.textContent = formatScore(score);
  bestReadout.textContent = formatScore(bestScore);
  livesReadout.textContent = String(lives).padStart(2, '0');
  creditsReadout.textContent = formatScore(credits);
}

function getEquippedJet() {
  return JETS.find((jet) => jet.id === equippedJetId) || JETS[0];
}

function applyEquippedJet() {
  player.speed = getEquippedJet().speed;
}

function mapExpansion(enemyCount = enemies.length) {
  const levelExpansion = Math.min(Math.log2(level + 1) / 5, 1.4);
  const fleetExpansion = Math.min(enemyCount / 36, 1);
  return Math.min(levelExpansion * .65 + fleetExpansion * .35, 1.4);
}

function playerTopBound() {
  return height * .09;
}

function updateWorldSize() {
  const expansion = mapExpansion(enemies.length);
  worldHeight = height * (1 + expansion * .55);
  cameraY = Math.max(0, Math.min(cameraY, worldHeight - height));
}

function resizeCanvas() {
  const bounds = canvas.getBoundingClientRect();
  width = Math.max(bounds.width, 1);
  height = Math.max(bounds.height, 1);
  pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  updateWorldSize();
  player.x = Math.min(Math.max(player.x || width / 2, 28), width - 28);
  player.y = Math.min(Math.max(player.y || worldHeight - 90, playerTopBound()), worldHeight - 45);
  stars.length = 0;
  for (let index = 0; index < Math.min(70, Math.floor(width * height / 6500)); index += 1) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: .4 + Math.random() * 1.5,
      speed: 12 + Math.random() * 42,
      alpha: .2 + Math.random() * .65,
      tint: Math.random() > .83 ? '#ffb378' : '#c8f5e5',
    });
  }
  if (enemies.length) positionEnemies();
}

function positionEnemies() {
  const expansion = mapExpansion(enemies.length);
  const columns = Math.min(16, Math.max(8, 8 + Math.floor(enemies.length / 5)), enemies.length);
  const rows = Math.ceil(enemies.length / columns);
  const sideMargin = Math.max(18, width * (.12 - expansion * .055));
  const top = worldHeight * (.12 - expansion * .08);
  const bottom = worldHeight * (.58 - expansion * .08);
  const span = Math.max(width - sideMargin * 2, 1);
  const columnGap = columns > 1 ? span / (columns - 1) : 0;
  const rowGap = rows > 1 ? (bottom - top) / (rows - 1) : 0;

  enemies.forEach((enemy, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    enemy.homeX = width / 2 - columnGap * (columns - 1) / 2 + columnGap * column;
    enemy.x = enemy.homeX;
    enemy.homeY = top + row * rowGap;
  });
}

function showScreen(kicker, title, text, label, action) {
  screenKicker.textContent = kicker;
  screenTitle.textContent = title;
  screenText.textContent = text;
  actionButton.textContent = label;
  screenAction = action;
  overlay.classList.add('visible');
}

function hideScreen() {
  overlay.classList.remove('visible');
}

function syncPauseButton() {
  pauseButton.disabled = state !== 'playing' && state !== 'paused';
  pauseButton.textContent = state === 'paused' ? 'Weiter' : 'Pause';
}

function spawnEnemies() {
  const count = Math.min(6 + level * 2, 36);
  const health = 1 + Math.floor((level - 1) / 3);
  enemies = Array.from({ length: count }, (_, index) => ({
    x: 0,
    homeX: 0,
    homeY: 0,
    phase: Math.random() * Math.PI * 2,
    drift: 12 + Math.random() * 14 + Math.min(level * 1.5, 60),
    hp: health,
    maxHp: health,
    color: ['#ff755d', '#ffbd69', '#85d8b5'][index % 3],
    size: index % 5 === 0 ? 20 : 16,
    type: index % 3,
  }));
  positionEnemies();
  playerShots.length = 0;
  enemyShots.length = 0;
  enemyShotTimer = 1.2;
  shotTimer = 0;
}

function startMission() {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // Starting a new mission should still work when browser storage is unavailable.
  }
  level = 1;
  updateWorldSize();
  score = 0;
  lives = 3;
  player.invulnerable = 0;
  player.x = width / 2;
  player.y = worldHeight - 76;
  elapsed = 0;
  spawnEnemies();
  state = 'playing';
  syncPauseButton();
  updateHud();
  hideScreen();
}

function startSector() {
  updateWorldSize();
  player.x = width / 2;
  player.y = worldHeight - 76;
  player.invulnerable = 1.3;
  spawnEnemies();
  saveProgress();
  state = 'playing';
  syncPauseButton();
  updateHud();
  hideScreen();
}

function completeSector() {
  playerShots.length = 0;
  enemyShots.length = 0;
  const livesBefore = lives;
  lives = Math.min(3, lives + 3);
  level += 1;
  saveProgress();
  state = 'between';
  syncPauseButton();
  updateHud();
  const lifeText = lives > livesBefore ? `+${lives - livesBefore} Leben` : 'Leben bleiben voll';
  showScreen(`SEKTOR ${String(level).padStart(2, '0')} // EINFLUG`, 'Weiter ins Gefecht', `Neue Feindformation im Anflug. ${lifeText}. Bereitmachen zum Start.`, 'Weiterfliegen', startSector);
}

function endMission() {
  saveBestScore();
  saveProgress();
  state = 'gameover';
  syncPauseButton();
  updateHud();
  showScreen('FLUGPROTOKOLL // SEKTOR VERLOREN', 'Jet verloren', `Du hast ${formatScore(score)} Punkte erreicht. Sektor ${String(level).padStart(2, '0')} bleibt offen.`, 'Sektor erneut', retrySector);
}

function retrySector() {
  lives = 3;
  player.invulnerable = 1.3;
  playerShots.length = 0;
  enemyShots.length = 0;
  startSector();
}

function continueMission() {
  lives = 3;
  player.invulnerable = 1.3;
  startSector();
}

function pauseMission() {
  if (state === 'playing') {
    state = 'paused';
    syncPauseButton();
    showScreen(`SEKTOR ${String(level).padStart(2, '0')}`, 'Pause', 'Dein Flug wird hier angehalten.', 'Weiterfliegen', resumeMission);
  } else if (state === 'paused') {
    resumeMission();
  }
}

function resumeMission() {
  state = 'playing';
  syncPauseButton();
  hideScreen();
}

function loseLife() {
  if (player.invulnerable > 0 || state !== 'playing') return;
  lives -= 1;
  player.invulnerable = 1.3;
  enemyShots.length = 0;
  updateHud();
  if (lives <= 0) endMission();
}

function addPlayerShots() {
  const spread = level >= 4 ? 12 : 7;
  playerShots.push(
    { x: player.x - spread, y: player.y - 20, speed: 620 },
    { x: player.x + spread, y: player.y - 20, speed: 620 },
  );
}

function isColliding(a, b, xRadius, yRadius) {
  return Math.abs(a.x - b.x) < xRadius && Math.abs(a.y - b.y) < yRadius;
}

function update(dt) {
  elapsed += dt;
  stars.forEach((star) => {
    star.y += star.speed * dt;
    if (star.y > height) {
      star.y = 0;
      star.x = Math.random() * width;
    }
  });
  if (state !== 'playing') return;

  player.invulnerable = Math.max(0, player.invulnerable - dt);
  shotTimer = Math.max(0, shotTimer - dt);
  if (pointerHeld && pointerTarget) {
    player.x += (pointerTarget.x - player.x) * Math.min(1, dt * 12);
    player.y += (pointerTarget.y - player.y) * Math.min(1, dt * 12);
  } else {
    const horizontal = Number(keys.has('ArrowRight') || keys.has('KeyD')) - Number(keys.has('ArrowLeft') || keys.has('KeyA'));
    const vertical = Number(keys.has('ArrowDown') || keys.has('KeyS')) - Number(keys.has('ArrowUp') || keys.has('KeyW'));
    const magnitude = Math.hypot(horizontal, vertical) || 1;
    player.x += horizontal / magnitude * player.speed * dt;
    player.y += vertical / magnitude * player.speed * dt;
  }
  player.x = Math.max(25, Math.min(width - 25, player.x));
  player.y = Math.max(playerTopBound(), Math.min(worldHeight - 38, player.y));
  const cameraTarget = Math.max(0, Math.min(worldHeight - height, player.y - height * .62));
  cameraY += (cameraTarget - cameraY) * Math.min(1, dt * 4);

  if ((keys.has('Space') || pointerHeld) && shotTimer <= 0) {
    addPlayerShots();
    shotTimer = getEquippedJet().fireInterval;
  }

  enemies.forEach((enemy) => {
    if (!enemy || !Number.isFinite(enemy.homeX) || !Number.isFinite(enemy.homeY)) return;
    const horizontalDrift = enemy.homeX + Math.sin(elapsed * (.8 + level * .025) + enemy.phase) * enemy.drift * (1 + level * .025);
    enemy.x = Math.max(enemy.size, Math.min(width - enemy.size, horizontalDrift));
    enemy.y = enemy.homeY + Math.sin(elapsed * (1.3 + level * .015) + enemy.phase) * 7;
    enemy.y = Math.min(enemy.y, worldHeight * .58);
  });
  enemyShotTimer -= dt;
  if (enemyShotTimer <= 0 && enemies.length) {
    const aliveEnemies = enemies.filter((enemy) => enemy && Number.isFinite(enemy.x) && Number.isFinite(enemy.y));
    if (aliveEnemies.length === 0) {
      enemyShotTimer = .5;
      return;
    }
    const shooter = aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
    enemyShots.push({ x: shooter.x, y: shooter.y + 16, speed: 190 + level * 14 });
    enemyShotTimer = Math.max(.18, 1.25 - level * .035);
  }

  for (let index = playerShots.length - 1; index >= 0; index -= 1) {
    const shot = playerShots[index];
    if (!shot || !Number.isFinite(shot.y)) {
      playerShots.splice(index, 1);
      continue;
    }
    shot.y -= shot.speed * dt;
    if (shot.y < -20) playerShots.splice(index, 1);
  }
  for (let index = enemyShots.length - 1; index >= 0; index -= 1) {
    const shot = enemyShots[index];
    if (!shot || !Number.isFinite(shot.y)) {
      enemyShots.splice(index, 1);
      continue;
    }
    shot.y += shot.speed * dt;
    if (shot.y > height + 20) {
      enemyShots.splice(index, 1);
    } else if (isColliding(shot, player, 18, 19)) {
      enemyShots.splice(index, 1);
      loseLife();
    }
  }

  for (let shotIndex = playerShots.length - 1; shotIndex >= 0; shotIndex -= 1) {
    const shot = playerShots[shotIndex];
    for (let enemyIndex = enemies.length - 1; enemyIndex >= 0; enemyIndex -= 1) {
      const enemy = enemies[enemyIndex];
      if (!isColliding(shot, enemy, enemy.size, enemy.size)) continue;
      playerShots.splice(shotIndex, 1);
      enemy.hp -= 1;
      if (enemy.hp <= 0) {
        enemies.splice(enemyIndex, 1);
        score += 100 * level;
        credits += 25 * level;
        saveProgress();
        saveMarket();
        updateHud();
      }
      break;
    }
  }

  if (enemies.length === 0 && state === 'playing') completeSector();
}

function drawBackground() {
  const background = ctx.createLinearGradient(0, 0, width * .7, height);
  background.addColorStop(0, '#0b191a');
  background.addColorStop(.52, '#091114');
  background.addColorStop(1, '#101419');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  const planetX = width * .78;
  const planetY = height * .34;
  const planetRadius = Math.min(width, height) * .16;
  const glow = ctx.createRadialGradient(planetX, planetY, planetRadius * .25, planetX, planetY, planetRadius * 2.5);
  glow.addColorStop(0, 'rgba(77, 161, 130, .14)');
  glow.addColorStop(1, 'rgba(77, 161, 130, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(planetX - planetRadius * 2.5, planetY - planetRadius * 2.5, planetRadius * 5, planetRadius * 5);
  ctx.beginPath();
  ctx.arc(planetX, planetY, planetRadius, 0, Math.PI * 2);
  const planet = ctx.createLinearGradient(planetX - planetRadius, planetY - planetRadius, planetX + planetRadius, planetY + planetRadius);
  planet.addColorStop(0, 'rgba(68, 131, 109, .26)');
  planet.addColorStop(1, 'rgba(13, 35, 38, .08)');
  ctx.fillStyle = planet;
  ctx.fill();

  stars.forEach((star) => {
    ctx.globalAlpha = star.alpha;
    ctx.fillStyle = star.tint;
    ctx.fillRect(star.x, star.y, star.size, star.size * 2.4);
  });
  ctx.globalAlpha = 1;
}

function drawPlayer() {
  if (player.invulnerable > 0 && Math.floor(elapsed * 14) % 2 === 0) return;
  ctx.save();
  ctx.translate(player.x, player.y - cameraY);
  const equippedJet = getEquippedJet();
  const engineGlow = ctx.createRadialGradient(0, 20, 1, 0, 20, 18);
  engineGlow.addColorStop(0, 'rgba(255, 227, 139, .95)');
  engineGlow.addColorStop(.35, equippedJet.engineGlow);
  engineGlow.addColorStop(1, 'rgba(69, 225, 209, 0)');
  ctx.fillStyle = engineGlow;
  ctx.beginPath();
  ctx.ellipse(0, 21, 12, 19 + Math.sin(elapsed * 30) * 2, 0, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();

  const wing = ctx.createLinearGradient(-28, -8, 28, 15);
  wing.addColorStop(0, equippedJet.wingDark);
  wing.addColorStop(.45, equippedJet.wing);
  wing.addColorStop(1, '#1b343e');
  ctx.fillStyle = wing;
  ctx.strokeStyle = '#d1fff1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -23);
  ctx.lineTo(8, -8);
  ctx.lineTo(29, 5);
  ctx.lineTo(25, 15);
  ctx.lineTo(9, 12);
  ctx.lineTo(6, 21);
  ctx.lineTo(-6, 21);
  ctx.lineTo(-9, 12);
  ctx.lineTo(-25, 15);
  ctx.lineTo(-29, 5);
  ctx.lineTo(-8, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const hull = ctx.createLinearGradient(-10, -26, 10, 23);
  hull.addColorStop(0, equippedJet.hullLight);
  hull.addColorStop(.28, equippedJet.hull);
  hull.addColorStop(.68, equippedJet.hullMid);
  hull.addColorStop(1, '#244f5a');
  ctx.fillStyle = hull;
  ctx.shadowColor = '#75f4d0';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(0, -29);
  ctx.lineTo(6, -13);
  ctx.lineTo(8, 3);
  ctx.lineTo(5, 22);
  ctx.lineTo(-5, 22);
  ctx.lineTo(-8, 3);
  ctx.lineTo(-6, -13);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#173b4c';
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(4, -10);
  ctx.lineTo(3, -3);
  ctx.lineTo(0, 0);
  ctx.lineTo(-3, -3);
  ctx.lineTo(-4, -10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(192, 255, 246, .8)';
  ctx.fillRect(-1, -17, 2, 7);
  ctx.strokeStyle = 'rgba(225, 255, 242, .78)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-17, 8);
  ctx.lineTo(-10, 5);
  ctx.moveTo(17, 8);
  ctx.lineTo(10, 5);
  ctx.stroke();
  ctx.restore();
}

function openMarket() {
  marketReturnState = state;
  if (state === 'playing') state = 'paused';
  syncPauseButton();
  marketScreen.classList.add('visible');
  marketScreen.style.display = 'grid';
  marketScreen.style.opacity = '1';
  marketScreen.style.visibility = 'visible';
  marketScreen.style.pointerEvents = 'auto';
  marketScreen.setAttribute('aria-hidden', 'false');
  updateMarket();
}

function closeMarket() {
  marketScreen.classList.remove('visible');
  marketScreen.style.removeProperty('display');
  marketScreen.style.removeProperty('opacity');
  marketScreen.style.removeProperty('visibility');
  marketScreen.style.removeProperty('pointer-events');
  marketScreen.setAttribute('aria-hidden', 'true');
  if (marketReturnState === 'playing') state = 'playing';
  syncPauseButton();
}

function updateMarket() {
  marketCredits.textContent = formatScore(credits);
  document.querySelectorAll('[data-jet-card]').forEach((card) => {
    card.classList.toggle('is-equipped', card.dataset.jetCard === equippedJetId);
  });
  document.querySelectorAll('[data-jet-action]').forEach((button) => {
    const jet = JETS.find((candidate) => candidate.id === button.dataset.jetAction);
    if (!jet) return;
    if (jet.id === equippedJetId) {
      button.textContent = 'Ausgerüstet';
      button.classList.remove('jet-action-buy');
      button.disabled = true;
    } else if (ownedJets.has(jet.id)) {
      button.textContent = 'Ausrüsten';
      button.classList.remove('jet-action-buy');
      button.disabled = false;
    } else {
      button.innerHTML = `<span>Kaufen</span><small>${formatScore(jet.price).replace(/^0+(?=\d)/, '')} CR</small>`;
      button.classList.add('jet-action-buy');
      button.disabled = false;
    }
  });
}

function handleJetAction(event) {
  const button = event.target.closest('[data-jet-action]');
  if (!button) return;
  const jet = JETS.find((candidate) => candidate.id === button.dataset.jetAction);
  if (!jet) return;

  if (ownedJets.has(jet.id)) {
    equippedJetId = jet.id;
    applyEquippedJet();
    saveMarket();
    marketMessage.classList.remove('is-error');
    marketMessage.textContent = `${jet.name} wurde ausgerüstet.`;
  } else if (credits >= jet.price) {
    credits -= jet.price;
    ownedJets.add(jet.id);
    equippedJetId = jet.id;
    applyEquippedJet();
    saveMarket();
    updateHud();
    marketMessage.classList.remove('is-error');
    marketMessage.textContent = `${jet.name} gekauft und ausgerüstet.`;
  } else {
    marketMessage.classList.add('is-error');
    marketMessage.textContent = `Nicht genug Credits. Noch ${formatScore(jet.price - credits)} CR nötig.`;
  }
  updateMarket();
}

function drawEnemy(enemy) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y - cameraY);
  ctx.shadowColor = enemy.color;
  ctx.shadowBlur = 5;
  const hull = ctx.createLinearGradient(0, -18, 0, 20);
  hull.addColorStop(0, '#f5fff8');
  hull.addColorStop(.22, enemy.color);
  hull.addColorStop(1, '#27343e');
  ctx.fillStyle = hull;
  ctx.strokeStyle = 'rgba(245, 255, 248, .82)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (enemy.type === 0) {
    ctx.moveTo(0, 20);
    ctx.lineTo(-7, 9);
    ctx.lineTo(-25, 15);
    ctx.lineTo(-17, 2);
    ctx.lineTo(-12, -13);
    ctx.lineTo(-5, -8);
    ctx.lineTo(0, -15);
    ctx.lineTo(5, -8);
    ctx.lineTo(12, -13);
    ctx.lineTo(17, 2);
    ctx.lineTo(25, 15);
    ctx.lineTo(7, 9);
  } else if (enemy.type === 1) {
    ctx.moveTo(0, 19);
    ctx.lineTo(-11, 12);
    ctx.lineTo(-22, 13);
    ctx.lineTo(-16, 1);
    ctx.lineTo(-18, -8);
    ctx.lineTo(-7, -5);
    ctx.lineTo(0, -16);
    ctx.lineTo(7, -5);
    ctx.lineTo(18, -8);
    ctx.lineTo(16, 1);
    ctx.lineTo(22, 13);
    ctx.lineTo(11, 12);
  } else {
    ctx.moveTo(0, 21);
    ctx.lineTo(-5, 10);
    ctx.lineTo(-27, 8);
    ctx.lineTo(-14, -2);
    ctx.lineTo(-12, -14);
    ctx.lineTo(0, -9);
    ctx.lineTo(12, -14);
    ctx.lineTo(14, -2);
    ctx.lineTo(27, 8);
    ctx.lineTo(5, 10);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#182a35';
  ctx.beginPath();
  ctx.moveTo(-5, -8);
  ctx.lineTo(0, -12);
  ctx.lineTo(5, -8);
  ctx.lineTo(3, -2);
  ctx.lineTo(-3, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(222, 255, 245, .8)';
  ctx.fillRect(-1, -8, 2, 5);
  ctx.strokeStyle = 'rgba(245, 255, 248, .7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-17, 4);
  ctx.lineTo(-9, 7);
  ctx.moveTo(17, 4);
  ctx.lineTo(9, 7);
  ctx.stroke();
  if (enemy.maxHp > 1) {
    ctx.fillStyle = 'rgba(239, 248, 238, .65)';
    ctx.fillRect(-enemy.size, -enemy.size - 7, enemy.size * 2, 2);
    ctx.fillStyle = '#d7ff64';
    ctx.fillRect(-enemy.size, -enemy.size - 7, enemy.size * 2 * enemy.hp / enemy.maxHp, 2);
  }
  ctx.restore();
}

function drawProjectiles() {
  ctx.save();
  ctx.lineCap = 'round';
  playerShots.forEach((shot) => {
    ctx.strokeStyle = '#d7ff64';
    ctx.shadowColor = '#d7ff64';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(shot.x, shot.y - cameraY + 6);
    ctx.lineTo(shot.x, shot.y - cameraY - 7);
    ctx.stroke();
  });
  enemyShots.forEach((shot) => {
    ctx.strokeStyle = '#ff755d';
    ctx.shadowColor = '#ff755d';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(shot.x, shot.y - cameraY - 5);
    ctx.lineTo(shot.x, shot.y - cameraY + 6);
    ctx.stroke();
  });
  ctx.restore();
}

function draw() {
  drawBackground();
  enemies.forEach(drawEnemy);
  drawProjectiles();
  if (state !== 'ready' && state !== 'between' && state !== 'won' && state !== 'gameover') drawPlayer();
}

function frame(timestamp) {
  requestAnimationFrame(frame);
  if (timestamp - lastDrawTime < frameInterval) return;
  const dt = Math.min((timestamp - lastFrame) / 1000 || 0, .04);
  lastFrame = timestamp;
  lastDrawTime = timestamp;
  update(dt);
  draw();
}

function pointerPosition(event) {
  const bounds = canvas.getBoundingClientRect();
  return { x: event.clientX - bounds.left, y: event.clientY - bounds.top + cameraY };
}

actionButton.addEventListener('click', () => screenAction());
pauseButton.addEventListener('click', pauseMission);
marketButton.addEventListener('click', openMarket);
marketCloseButton.addEventListener('click', closeMarket);
document.getElementById('jet-list').addEventListener('click', handleJetAction);
marketScreen.addEventListener('click', (event) => {
  if (event.target === marketScreen) closeMarket();
});
window.addEventListener('resize', resizeCanvas);
window.addEventListener('keydown', (event) => {
  const code = event.code;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) event.preventDefault();
  keys.add(code);
  if (code === 'KeyP') pauseMission();
  if (code === 'Enter' && (state === 'ready' || state === 'gameover' || state === 'won')) screenAction();
});
window.addEventListener('keyup', (event) => keys.delete(event.code));
window.addEventListener('blur', () => {
  keys.clear();
  pointerHeld = false;
  pointerTarget = null;
  if (state === 'playing') pauseMission();
});
canvas.addEventListener('pointerdown', (event) => {
  pointerHeld = true;
  pointerTarget = pointerPosition(event);
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointermove', (event) => {
  if (pointerHeld) pointerTarget = pointerPosition(event);
});
canvas.addEventListener('pointerup', () => {
  pointerHeld = false;
  pointerTarget = null;
});
canvas.addEventListener('pointercancel', () => {
  pointerHeld = false;
  pointerTarget = null;
});

resizeCanvas();
applyEquippedJet();
updateHud();
syncPauseButton();
if (savedProgress) {
  spawnEnemies();
  state = 'ready';
  showScreen('MISSION GESPEICHERT', `Weiter bei Sektor ${String(level).padStart(2, '0')}`, `Dein Punktestand von ${formatScore(score)} bleibt erhalten.`, 'Fortsetzen', continueMission);
} else {
  spawnEnemies();
  state = 'ready';
  screenAction = startMission;
}
window.addEventListener('pagehide', saveProgress);
requestAnimationFrame(frame);