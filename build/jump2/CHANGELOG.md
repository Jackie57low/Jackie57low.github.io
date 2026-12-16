# Changelog

## v0.1.0 — 2026-12-16
First checkpoint. Complete 2D side-scrolling platformer, playable via
platformer.html (loads game-config.js + game-text.js).

### Added
- WASD movement, jump, and Shift dash with cooldown bar; dash damages enemies
- Fixed-patrol enemies (spawn from config, turn at edges), kill particles + screen shake
- Floating platforms over a void; falling into the void or enemy contact costs 1 heart
- 3-heart HUD, checkpoint respawns, invulnerability frames + knockback
- Countdown timer (warning ticks in final 10 s, red flash under 15 s); timeout = loss
- Goal post endgoal with pulsing highlight; win/lose overlays with restart (R)
- Star rating per level: finish within time limit, no damage taken, collect bonus star
- Medieval dusk world: parallax castles, torches, moon, stars, void fog
- WebAudio SFX (jump, dash, hurt, kill, checkpoint, tick, fanfare, defeat), M to mute
- "DASH TO KILL ENEMY!" tutorial banner
- Debug overlay (press 0): player state, platform count, hearts, dash cooldown

### Config / Technical
- All tunables externalized in game-config.js with ?? / || fallbacks — no rebuild needed
- Separation of concerns: game-text.js for strings, config for numbers, single HTML for engine
- Fixed 60 Hz timestep with clamped deltaTime; state reset on restart
