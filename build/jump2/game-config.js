// ============================================================
//  game-config.js  —  EDIT NUMBERS HERE, then just refresh the
//  game in your browser. No rebuild needed!
// ============================================================

const CONFIG = {

  // ---------- Canvas / World ----------
  canvasWidth:  960,
  canvasHeight: 540,
  levelEnd:     3480,   // camera stops here
  voidY:        600,    // fall below this Y = void death (canvas height + ~60)

  // ---------- Player physics ----------
  gravity:    0.55,
  moveSpeed:  4.2,
  jumpPower:  -12.5,    // negative = upward
  maxFallSpeed: 15,

  // ---------- Dash ----------
  dashSpeed:     13,
  dashDuration:  10,    // frames the dash lasts
  dashCooldown:  50,    // frames before dash is ready again

  // ---------- Hearts / Timer ----------
  maxHearts: 3,
  timeLimit: 90,        // countdown seconds — 0 = game over

  // ---------- Player size ----------
  player: { w: 28, h: 40 },

  // ---------- Enemy size (shared by all enemies) ----------
  enemySize: { w: 36, h: 36 },

  // ---------- Invulnerability after taking a hit (frames) ----------
  invulnFrames: 90,

  // ---------- Goal post ----------
  goal: { x: 3330, y: 330, w: 16, h: 90 },

  // ---------- Checkpoints (respawn points after void fall) ----------
  checkpoints: [
    { x: 60,   y: 410 },
    { x: 1330, y: 380 },
    { x: 2370, y: 390 },
  ],

  // ---------- Platforms ----------
  // type: 'ground' or 'float'  (float = glowing platform over the void)
  platforms: [
    { x: 0,    y: 460, w: 340, h: 110,  type: 'ground' },
    { x: 420,  y: 400, w: 140, h: 24,  type: 'float' },
    { x: 640,  y: 350, w: 120, h: 24,  type: 'float' },
    { x: 840,  y: 410, w: 160, h: 24,  type: 'float' },
    { x: 1080, y: 330, w: 110, h: 24,  type: 'float' },
    { x: 1280, y: 430, w: 300, h: 110, type: 'ground' },
    { x: 1680, y: 370, w: 130, h: 24,  type: 'float' },
    { x: 1890, y: 300, w: 120, h: 24,  type: 'float' },
    { x: 2090, y: 380, w: 150, h: 24,  type: 'float' },
    { x: 2320, y: 440, w: 260, h: 100, type: 'ground' },
    { x: 2670, y: 390, w: 130, h: 24,  type: 'float' },
    { x: 2870, y: 340, w: 120, h: 24,  type: 'float' },
    { x: 3060, y: 420, w: 420, h: 120, type: 'ground' },
  ],

  // ---------- Enemies ----------
  // x, y = spawn position; minPatrol/maxPatrol = patrol bounds; speed = walk speed
  enemies: [
    { x: 1350, y: 394, minPatrol: 1290, maxPatrol: 1560, speed: 1.6 },
    { x: 2380, y: 404, minPatrol: 2330, maxPatrol: 2560, speed: 1.8 },
    { x: 3150, y: 384, minPatrol: 3070, maxPatrol: 3260, speed: 2.0 },
  ],

  // ---------- Audio (all sound is generated live in the browser) ----------
  // No audio files needed. Press M in-game to mute/unmute.
  audio: {
    masterVolume: 0.70,   // 0..1 overall loudness
    musicVolume:  0.50,   // 0..1 background music loudness
    sfxVolume:    0.80,   // 0..1 sound effects loudness
    bpm:          100,    // background music tempo
    musicOn:      true,
    sfxOn:        true,
  },
};
