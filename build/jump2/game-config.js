// ============================================================
//  game-config.js  —  EDIT NUMBERS HERE, then just refresh the
//  game in your browser. No rebuild needed!
// ============================================================

const CONFIG = {

  // ---------- Canvas / World ----------
  canvasWidth:  960,
  canvasHeight: 540,
  levelEnd:     3800,   // camera stops here
  voidY:        600,    // fall below this Y = void death (canvas height + ~60)

  // ---------- Player physics ----------
  gravity:    0.55,
  moveSpeed:  5.2,
  jumpPower:  -12.5,    // negative = upward
  maxFallSpeed: 15,

  // ---------- Dash ----------
  dashSpeed:     13,
  dashDuration:  10,    // frames the dash lasts
  dashCooldown:  50,    // frames before dash is ready again

  // ---------- DASH METER (small bar that follows the player) ----------
  dashMeter: {
    offsetY: 28,   // px above the player's head
    width: 64,     // bar width in px
    height: 8,     // bar height in px
    frame: "#6b4a2f",
    bg: "#221a2c",
    fill: "#3d7f8a",   // while recharging
  },

  // ---------- Hearts / Timer ----------
  maxHearts: 3,
  timeLimit: 90,        // countdown seconds — 0 = game over

  // ---------- Player size ----------
  player: { w: 28, h: 40 },

  // ---------- Enemy size (shared by all enemies) ----------
  // h = hitbox height (the goblin sprite art is always ~36px tall; a bigger
  // h just makes the hitbox grow equally above and below the sprite)
  enemySize: { w: 36, h: 72 },

  // ---------- Invulnerability after taking a hit (frames) ----------
  invulnFrames: 90,

  // ---------- SUPER DASH (triggered by killing an enemy with a dash) ----------
  // Launches you a huge horizontal distance — required to cross the wide gaps!
  superDash: {
    speed:     26,   // pixels per frame (26 × 18 frames ≈ 468px launch)
    duration:  18,   // frames the super dash lasts
    invuln:    30,   // frames of invulnerability while dashing
    allowJump: true, // pressing W/SPACE during the launch cancels it into a jump
  },

  // ---------- Star rating (shown on the victory screen) ----------
  starRating: {
    timeSeconds: 45,                    // star 1: finish under this time
    collectStar: { x: 3460, y: 210 },   // star 3: bonus pickup, floats above the sky platform
  },

  // ---------- Goal post ----------
  goal: { x: 3700, y: 330, w: 16, h: 90 },

  // ---------- Hint sign (before the first goblin) ----------
  // x = world position, y = platform top it stands on (launch pad before gap 1),
  // range = how close the player must be for the hint text to appear
  sign: {
    x: 1150,
    y: 380,
    range: 180,
    // text moved to game-text.js (key: signHint)
  },

  // ---------- Checkpoints (respawn points after void fall) ----------
  // NOTE: every checkpoint must sit above a real platform!
  checkpoints: [
    { x: 60,   y: 410 },   // start ground
    { x: 1800, y: 370 },   // island after gap 1
    { x: 2550, y: 380 },   // island after gap 2
  ],

  // ---------- Platforms ----------
  // type: 'ground' or 'float'  (float = glowing platform over the void)
  // The 3 old enemy grounds are GONE — each is now a wide void gap
  // guarded by a hovering goblin. Dash-kill it for the super dash!
  platforms: [
    { x: 0,    y: 460, w: 340, h: 110,  type: 'ground' },  // start
    { x: 480,  y: 400, w: 160, h: 24,  type: 'float' },
    { x: 800,  y: 410, w: 140, h: 24,  type: 'float' },
    { x: 1080, y: 380, w: 150, h: 24,  type: 'float' },   // launch pad before gap 1
    // ---- GAP 1 (~560px wide) — goblin 1 hovers in the middle ----
    { x: 1750, y: 420, w: 260, h: 120, type: 'ground' },
    // ---- GAP 2 (~490px wide) — goblin 2 hovers in the middle ----
    { x: 2500, y: 430, w: 280, h: 110, type: 'ground' },
    // ---- GAP 3 (~470px wide) — goblin 3 guards the goal island ----
    // Showcase sky platform: float above the dash flight line; reach it by
    // jump-canceling mid super-dash, then drop onto the goal island.
    { x: 3400, y: 240, w: 130, h: 24, type: 'float' },
    { x: 3450, y: 420, w: 330, h: 120, type: 'ground' },  // goal island
  ],

  // ---------- Enemies (floating, vertical patrol) ----------
  // x, y = hover position; minY/maxY = vertical patrol bounds;
  // speed = vertical pixels per frame. They STAY DEAD once killed.
  enemies: [
    { x: 1350, y: 310, minY: 290, maxY: 320, speed: 1.05 },
    { x: 2200, y: 300, minY: 230, maxY: 410, speed: 1.5 },
    { x: 3000, y: 330, minY: 300, maxY: 400, speed: 1.6 },  // minY 300: keeps kills below the sky platform's side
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
