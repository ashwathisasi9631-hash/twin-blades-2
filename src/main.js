import { InputManager, Camera2D, rectsOverlap   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} from './engine.js';
import { VFXManager   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} from './vfx.js';
import { Player   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} from './player.js';
import { World2D   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} from './world.js';
import { Enemy   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} from './enemies.js';
import { Collectible   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} from './collectibles.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const loadingScreen = document.getElementById('loading-screen');
const loadingBar = document.getElementById('loading-bar');
const loadingStatus = document.getElementById('loading-status');
const titleScreen = document.getElementById('title-screen');
const hud = document.getElementById('hud');
const modalScreen = document.getElementById('modal-screen');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const resumeBtn = document.getElementById('resume-btn');
const restartBtn = document.getElementById('restart-btn');
const startBtn = document.getElementById('start-btn');
const instructionsBtn = document.getElementById('instructions-btn');
const settingsBtn = document.getElementById('settings-btn');
const exitBtn = document.getElementById('exit-btn');
const instructionsScreen = document.getElementById('instructions-screen');
const settingsScreen = document.getElementById('settings-screen');
const instructionsBackBtn = document.getElementById('instructions-back-btn');
const settingsBackBtn = document.getElementById('settings-back-btn');
const settingShake = document.getElementById('setting-shake');
const settingTouch = document.getElementById('setting-touch');
const settingDifficulty = document.getElementById('setting-difficulty');
const pauseBtn = document.getElementById('pause-btn');
const touchControls = document.getElementById('touch-controls');

const hpBar = document.getElementById('hp-bar');
const hpText = document.getElementById('hp-text');
const mpBar = document.getElementById('mp-bar');
const mpText = document.getElementById('mp-text');
const waveText = document.getElementById('wave-text');
const levelStatusBar = document.getElementById('level-status-bar');
const scoreText = document.getElementById('score-text');
const coinsText = document.getElementById('coins-text');
const killsText = document.getElementById('kills-text');
const weaponText = document.getElementById('weapon-text');
const comboBox = document.getElementById('combo-box');
const comboCount = document.getElementById('combo-count');

const input = new InputManager();
const world = new World2D(2400);
let camera = new Camera2D(world.width);
let vfx = new VFXManager();
let player = new Player(220, 200);
let enemies = [];
let collectibles = [];
let obstacles = [];
let unlockedLevels = [true, false, false, false, false];
let completedLevels = [false, false, false, false, false];

let state = 'loading'; // loading | title | playing | paused | gameover | victory
let score = 0;
let coins = 0;
let kills = 0;
let requiredCoins = 5;
let combo = 0;
let comboTimer = 0;
let wave = 1;
let totalTime = 0;
let lastTime = performance.now();

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Show touch controls on touch-capable devices
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  touchControls.classList.remove('hidden');
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function spawnWave(waveNum) {
  enemies = [];
  collectibles = [];
  obstacles = [];
  platforms = [];
  const groundY = window.innerHeight - 96;
  requiredCoins = waveNum * 5;

  if (waveNum === 3) {
    // Level 3: Cursed Kingdom platform sections
    platforms.push({ x: 380, y: groundY - 95, w: 150, h: 14   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
    platforms.push({ x: 640, y: groundY - 165, w: 160, h: 14   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
    platforms.push({ x: 920, y: groundY - 110, w: 150, h: 14   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  if (waveNum === 2) {
    // Haunted Ruin obstacles (cursed stone spikes to jump over)
    obstacles.push({ x: 520, y: groundY - 34, w: 36, h: 34   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
    obstacles.push({ x: 960, y: groundY - 42, w: 40, h: 42   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
    obstacles.push({ x: 1420, y: groundY - 34, w: 36, h: 34   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Spawn coins, weapon pickups, and hidden relics
  for (let c = 0; c < 4; c++) {
    collectibles.push(new Collectible(360 + c * 190, groundY - 40 - (c % 2) * 55, 'coin'));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
  if (waveNum <= 3) {
    collectibles.push(new Collectible(player.x + 320, groundY - 120, 'weapon', waveNum));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
  collectibles.push(new Collectible(world.width - 220, groundY - 110, 'relic'));

  if (waveNum === 1) {
    enemies.push(new Enemy(player.x + 420, groundY - 60, 'stalker'));
    enemies.push(new Enemy(player.x + 620, groundY - 60, 'stalker'));
    enemies.push(new Enemy(player.x + 800, groundY - 60, 'ronin'));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else if (waveNum === 2) {
    enemies.push(new Enemy(Math.max(100, player.x - 360), groundY - 60, 'ronin'));
    enemies.push(new Enemy(player.x + 380, groundY - 160, 'wisp'));
    enemies.push(new Enemy(player.x + 560, groundY - 60, 'ronin'));
    enemies.push(new Enemy(player.x + 720, groundY - 180, 'wisp'));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else if (waveNum === 3) {
    enemies.push(new Enemy(player.x + 380, groundY - 70, 'knight'));
    enemies.push(new Enemy(player.x + 560, groundY - 170, 'wisp'));
    enemies.push(new Enemy(player.x + 760, groundY - 90, 'ronin'));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else if (waveNum === 4) {
    enemies.push(new Enemy(player.x + 360, groundY - 70, 'knight'));
    enemies.push(new Enemy(player.x + 540, groundY - 170, 'wisp'));
    enemies.push(new Enemy(player.x + 720, groundY - 70, 'knight'));
    enemies.push(new Enemy(Math.max(100, player.x - 300), groundY - 160, 'wisp'));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else {
    enemies.push(new Enemy(player.x + 380, groundY - 70, 'knight'));
    enemies.push(new Enemy(player.x + 560, groundY - 170, 'wisp'));
    enemies.push(new Enemy(player.x + 760, groundY - 90, 'boss'));
    enemies.push(new Enemy(Math.max(100, player.x - 320), groundY - 60, 'knight'));
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Apply difficulty scaling per level
  const baseMult = settingDifficulty.value === 'hard' ? 1.4 : 1.0;
  const levelScale = [1, 1.0, 1.2, 1.35, 1.55, 1.8][waveNum] || 1.0;
  const mult = baseMult * levelScale;
  for (const e of enemies) {
    e.maxHp = Math.round(e.maxHp * mult);
    e.hp = e.maxHp;
    e.damage = Math.round(e.damage * mult);
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  const levelNames = {
    1: 'LEVEL 1 · FOREST',
    2: 'LEVEL 2 · ANCIENT TEMPLE',
    3: 'LEVEL 3 · CURSED KINGDOM',
    4: 'LEVEL 4 · FROZEN TUNDRA',
    5: 'LEVEL 5 · SCORCHED DESERT',
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
};
  waveText.textContent = levelNames[waveNum] || `LEVEL ${waveNum  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}`;
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function startNewGame() {
  score = 0;
  coins = 0;
  kills = 0;
  combo = 0;
  comboTimer = 0;
  wave = 1;
  vfx = new VFXManager();
  camera = new Camera2D(world.width);
  player = new Player(260, window.innerHeight - 160);
  spawnWave(1);

  titleScreen.classList.remove('active');
  modalScreen.classList.remove('active');
  hud.classList.remove('hidden');
  state = 'playing';
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function showModal(title, desc, canResume) {
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  resumeBtn.classList.toggle('hidden', !canResume);
  modalScreen.classList.add('active');
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

startBtn.addEventListener('click', startNewGame);
restartBtn.addEventListener('click', startNewGame);

instructionsBtn.addEventListener('click', () => {
  titleScreen.classList.remove('active');
  instructionsScreen.classList.add('active');
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});

instructionsBackBtn.addEventListener('click', () => {
  instructionsScreen.classList.remove('active');
  titleScreen.classList.add('active');
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});

settingsBtn.addEventListener('click', () => {
  titleScreen.classList.remove('active');
  settingsScreen.classList.add('active');
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});

settingsBackBtn.addEventListener('click', () => {
  touchControls.classList.toggle('hidden', !settingTouch.checked);
  settingsScreen.classList.remove('active');
  titleScreen.classList.add('active');
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});

exitBtn.addEventListener('click', () => {
  titleScreen.classList.remove('active');
  showModal('FAREWELL, BLADE DANCER', 'You have exited the Crimson Eclipse. Click Restart to return.', false);
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
resumeBtn.addEventListener('click', () => {
  if (state === 'paused') {
    modalScreen.classList.remove('active');
    state = 'playing';
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});
pauseBtn.addEventListener('click', () => {
  if (state === 'playing') {
    state = 'paused';
    showModal('PAUSED', 'Take a breath, blade dancer.', true);
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
});

// Loading Screen Sequence
function runLoadingSequence() {
  const steps = [
    { pct: 25, msg: 'Sharpening Twin Blades... 25%'   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
},
    { pct: 55, msg: 'Aligning Crimson Eclipse... 55%'   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
},
    { pct: 85, msg: 'Summoning Shadow Foes... 85%'   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
},
    { pct: 100, msg: 'Ready! 100%'   // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
},
  ];
  let idx = 0;
  const timer = setInterval(() => {
    const s = steps[idx];
    loadingBar.style.width = `${s.pct  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}%`;
    loadingStatus.textContent = s.msg;
    idx++;
    if (idx >= steps.length) {
      clearInterval(timer);
      setTimeout(() => {
        loadingScreen.classList.remove('active');
        titleScreen.classList.add('active');
        state = 'title';
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}, 280);
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}, 240);
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function updateHUD() {
  hpBar.style.width = `${(player.hp / player.maxHp) * 100  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}%`;
  hpText.textContent = `${Math.ceil(player.hp)  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} / ${player.maxHp  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}`;
  mpBar.style.width = `${(player.mp / player.maxMp) * 100  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}%`;
  mpText.textContent = `${Math.floor(player.mp)  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} / ${player.maxMp  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}`;
  scoreText.textContent = String(score).padStart(6, '0');
  coinsText.textContent = `${coins  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} / ${requiredCoins  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}`;
  killsText.textContent = kills;
  weaponText.textContent = player.weapons[player.weaponIndex].name;

  if (combo > 1) {
    comboBox.classList.remove('hidden');
    comboCount.textContent = combo;
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else {
    comboBox.classList.add('hidden');
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function update(dt) {
  totalTime += dt;

  if (input.consumePress('pause')) {
    if (state === 'playing') {
      state = 'paused';
      showModal('PAUSED', 'Take a breath, blade dancer.', true);
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else if (state === 'paused') {
      modalScreen.classList.remove('active');
      state = 'playing';
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  if (state !== 'playing') {
    input.endFrame();
    return;
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  const viewW = window.innerWidth;
  const viewH = window.innerHeight;
  const groundY = viewH - 96;

  player.update(dt, input, groundY, world.width, vfx, platforms);
  camera.update(dt, player.x, viewW);
  vfx.update(dt);

  if (comboTimer > 0) {
    comboTimer -= dt;
    if (comboTimer <= 0) combo = 0;
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Update enemies & combat collisions
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    const finishedDefeat = e.update(dt, player, groundY);
    if (finishedDefeat) {
      enemies.splice(i, 1);
      continue;
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

    if (e.state === 'defeated') continue;

    // Player hitting enemy
    if (player.activeHitbox && !player.hitTargets.has(e) && rectsOverlap(player.activeHitbox, e)) {
      player.hitTargets.add(e);
      const knockDir = e.x >= player.x ? 1 : -1;
      const killed = e.takeDamage(player.activeHitbox.damage, knockDir, vfx);
      camera.shake(7, 0.14);
      combo += 1;
      comboTimer = 2.4;
      player.mp = Math.min(player.maxMp, player.mp + (player.weaponIndex === 3 ? 12 : 6));

      if (killed) {
        kills += 1;
        score += e.score + combo * 15;
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

    // Enemy attack hitbox hitting player
    const enemyHitbox = e.getAttackHitbox();
    if (enemyHitbox && rectsOverlap(player, enemyHitbox)) {
      e.hasStruck = true;
      const knockDir = player.x >= e.x ? 1 : -1;
      if (player.takeDamage(e.damage, knockDir, vfx)) {
        camera.shake(10, 0.2);
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Obstacle collisions (Haunted Ruin spikes)
  for (const obs of obstacles) {
    if (rectsOverlap(player, obs)) {
      const knockDir = player.x < obs.x ? -1 : 1;
      if (player.takeDamage(10, knockDir, vfx)) {
        camera.shake(6, 0.14);
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Update collectibles (coins, weapon pickups, hidden relics)
  for (let i = collectibles.length - 1; i >= 0; i--) {
    const item = collectibles[i];
    item.update(dt);
    if (rectsOverlap(player, item)) {
      if (item.kind === 'coin') {
        coins += 1;
        score += 50;
        vfx.spawnText(item.x, item.y - 10, '+1 COIN', '#ffd166');
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else if (item.kind === 'weapon') {
        player.unlockedWeapons[item.weaponIndex] = true;
        player.weaponIndex = item.weaponIndex;
        const wName = player.weapons[item.weaponIndex].name;
        vfx.spawnText(item.x, item.y - 14, `UNLOCKED: ${wName  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}!`, '#38e8ff');
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else {
        score += 500;
        player.hp = Math.min(player.maxHp, player.hp + 30);
        vfx.spawnText(item.x, item.y - 14, 'HIDDEN RELIC +500!', '#c084fc');
        // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
      vfx.spawnSparks(item.x + item.w / 2, item.y + item.h / 2, '#ffd166', 10);
      collectibles.splice(i, 1);
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Check wave progression (finish level OR collect required coins)
  if (enemies.length === 0 || coins >= requiredCoins) {
    completedLevels[wave - 1] = true;
    if (wave < 5) {
      unlockedLevels[wave] = true;
      wave += 1;
      // Level Complete Rewards
      score += 300;
      player.hp = Math.min(player.maxHp, player.hp + 25);
      player.mp = Math.min(player.maxMp, player.mp + 40);
      spawnWave(wave);
      vfx.spawnText(player.x + player.w / 2, player.y - 34, `LEVEL COMPLETE! +300 PTS`, '#ffd166');
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
} else {
      state = 'victory';
      showModal('ECLIPSE CONQUERED!', `Final Score: ${score  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}. You mastered the Twin Blades!`, false);
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  // Check Game Over
  if (player.hp <= 0) {
    state = 'gameover';
    showModal('FALLEN IN BATTLE', `Final Score: ${score  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}. Rise again, blade dancer.`, false);
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

  updateHUD();
  input.endFrame();
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function render() {
  const viewW = window.innerWidth;
  const viewH = window.innerHeight;
  const groundY = world.draw(ctx, viewW, viewH, camera.x, totalTime, wave);

  if (state === 'playing' || state === 'paused' || state === 'gameover' || state === 'victory') {
    const offset = camera.getOffset();
    ctx.save();
    ctx.translate(offset.x, offset.y);
    for (const p of platforms) {
      ctx.fillStyle = '#241436';
      ctx.strokeStyle = '#ff3366';
      ctx.lineWidth = 2;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeRect(p.x, p.y, p.w, p.h);
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    for (const obs of obstacles) {
      ctx.fillStyle = '#1f2937';
      ctx.strokeStyle = '#38e8ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(obs.x, obs.y + obs.h);
      ctx.lineTo(obs.x + obs.w / 2, obs.y);
      ctx.lineTo(obs.x + obs.w, obs.y + obs.h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
    for (const item of collectibles) item.draw(ctx);
    for (const e of enemies) e.draw(ctx);
    player.draw(ctx);
    vfx.draw(ctx);
    ctx.restore();
    // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  render();
  requestAnimationFrame(gameLoop);
  // Level & completion status pills
  levelStatusBar.innerHTML = [1, 2, 3, 4, 5]
    .map((lvl) => {
      const idx = lvl - 1;
      if (completedLevels[idx]) return `<span class="lvl-pill done">L${lvl} ✓</span>`;
      if (lvl === wave) return `<span class="lvl-pill current">L${lvl} ▶</span>`;
      if (unlockedLevels[idx]) return `<span class="lvl-pill">L${lvl}</span>`;
      return `<span class="lvl-pill">L${lvl} 🔒</span>`;
    })
    .join('');
}

runLoadingSequence();
requestAnimationFrame(gameLoop);
