# HANDOVER — "Bingo Blast"

> Paste this whole file into a fresh session (or point the new agent at it:
> read `HANDOVER.md` in the working directory). It contains everything needed to
> finish or recover this game.

---

## 0. TL;DR for the next agent

- Single-page vanilla-JS game: **`bingo.html`** + **`game-config.js`** (all balance numbers live in the config file, no build step, no dependencies).
- The user has been iterating on it across a long session (coin currency removed → points economy; board-type picker with preview; left-rail slot-modifier inventory; modifiers bound before each round).
- **`bingo.html` is currently CORRUPTED.** One bad find/replace deleted ~750 of ~1400 lines. It is not "almost fixed" — do not try to patch it blindly.
- The user was offered three recovery options and has not yet picked one (most recent turn). If they haven't already restored a copy, the default path is **rebuild** from the surviving CSS + markup + partial JS (plan in §5).

---

## 1. Environment / working directory

- OS: Windows. Working dir is the agent sandbox cwd (persists across turns). All paths below are relative to it.
- Files present:
  | File | State |
  |------|-------|
  | `bingo.html` | **652 lines, broken** (see §3) |
  | `game-config.js` | **intact, 5.6 KB** — the single source of truth for balance |
  | `transcript-<id>.md` | line-numbered dumps of earlier file versions (see caveat below) |
  | `bingo_full.txt`, `_s.js`, `_s.txt`, `c1.txt` | **old snapshots — do NOT use.** Checked: none contain `boardpick`, `slotMods`, or the rail. `bingo_full.txt` is from the coin era. |
- No git repo, no backup folder, no `.zip`. Nothing else survives.
- ⚠️ Caveat on the transcript: it holds dumps of *older* versions with different line numbering (the layout was restructured mid-session — overlays were moved around and the rail was added). Line numbers in the transcript do **not** map to the current file, so use them only as a hint that some code once existed.

---

## 2. The game: accumulated requirements

These were requested incrementally. The later refinements supersede the earlier ones — treat this list as the current spec.

### Core loop (v1)
- "Start Round" deals a random **5×5 card** with random numbers, center cell always free (`GRID`, `MIN_NUM`–`MAX_NUM`).
- Each round draws **25 calls** one by one; each called number that is on the card gets marked.
- Marked number = points (was 5 pts/coin era; now `POINTS_PER_MARK`). Completed bingo line = extra bonus (`BINGO_BONUS`, per-line vs once-per-round via `BINGO_PER_LINE`).
- Fast-forward button cycles **1× / 2× / 4×** (`SPEEDS`). Sound toggle.
- After `ROUNDS_TOTAL` rounds the game ends and shows the final total + breakdown.

### Economy (v2 — coins removed)
- User explicitly asked to **completely remove coin currency**: buying squares and rewards are denominated in **points**, same balance as scoring. Don't reintroduce coins.
- End of round: conversion step → then a screen offering **3 rewards** the player picks from; taking one is optional (skip). Rewards were random point amounts at the time (`REWARD_MIN/MAX`, no repeats); `MOD_REWARD_CHANCE` was added so some offers can hand out a modifier instead.
- Mid-round buying: click an unmarked square to buy it (`BUY_DURING_ROUND`, `BUY_PRICE`, `MAX_BUY_PER_ROUND`). User said they'd tune precise numbers themselves — don't "fix" config values unless asked.

### v3 board picker (before every round)
Two options on a screen, plus a **small live preview of the actual card** you'll get so the player can see what's coming:
1. `fresh` — all 25 numbers unique (low risk / low reward).
2. `twin` — ~30% of numbers appear twice (high risk / high reward) → `twinShare: 0.3`.

### v4 slot modifiers + inventory rail
- A **number-slot modifier** system: a modifier is bound to a **grid index**, not a number, and once bound it stays on that square for the rest of the game.
- Player starts with one `score_x2` (`START_MODIFIERS`). Three effects exist in the config: `scoremult`, `bonuspts`, `linebonus`.
- Flow order the user asked for: **Select start round → choose board type → (bind a modifier to a square until pressing "Ready") → start calling**.
- ⚠️ Two bugs the user reported that were fixed and must not regress:
  1. Modifiers were being applied to the *preview* card only — they must apply to the **actual playing board**, and the binding is **committed at "Ready"**, not while the player fiddles.
  2. The round pips (`` `id="pips"` ``) didn't update when `ROUNDS_TOTAL` was changed — `updatePips()` must read it from config every call. Pips are built in JS; keep that div empty in markup.

### Layout decisions the user made
- Slot modifiers moved to the **left rail, column design** (`<aside class="rail">`). Everything you own is listed there for the whole game, with per-modifier counts and which square each bound one currently sits on. Clicking a chip picks it up — only meaningful on the set-up screen.

---

## 3. Current state of `bingo.html` — exact damage report

Verified facts (so you don't have to re-derive them):

| Region | Status |
|--------|--------|
| `<head>`, `<meta>`, title, whole `<style>` block (18,686 chars) | ✅ intact, all CSS survives |
| Header markup + `.layout` + left rail (`#invRow`, `#placedRow`, `#invHint`) | ✅ intact, through line 407 |
| Game column markup: `#roundLabel`, `#pips`, `#speedBtn`, `#soundBtn`, `#total`, `#roundScore`, `#buyCostStat`, `#board`, `#startBtn`, `#mainProceed`, `#current`, `#calledList`, `#log` | ✅ intact |
| `<div class="bingotoast">` toast | ❌ **truncated at line 411** and spliced into JS |
| Overlay markup: `#boardpick`, `#prep`, `#results`, `#shop`, `#overlay` | ❌ **entirely gone** (0 occurrences of `class="overlay"`) |
| `<script>` opening tag | ❌ **gone** — script text is orphaned directly in the body, so nothing runs |
| Script: `dealCard`, `makeCard`, board modes, all inventory/binding logic, `startRound`, `callOne`, `checkBingo`, `renderBoard` … | ❌ gone |

CSS selectors that still exist and therefore tell you what markup is expected:
`.overlay .show .overcard .pickshell .pickopt .pickprevwrap #pickPrev #prepGrid .msq .invrow .railttl .bingotoast .rewardrow .shopcard .convline #board .cell .pip …` (56 selectors total — read the `<style>` block for the full list; it's your layout reference).

**How it broke, so you can avoid repeating it:** an edit to repair a stray placeholder string used `find()`/index searches whose end-boundary matched the *wrong* place in the file, so the delete spanned ~750 lines instead of 3. Lesson: before any script-driven bulk edit, snapshot the file, and assert the matched span length before writing.

---

## 4. Recovery options (put to the user)

1. **User restores their own copy** (IDE local history, another folder) → then it's a 1-line fix. By far the safest; ask first.
2. **Rebuild** the missing overlays + script from the surviving CSS/markup/partial JS. The game becomes playable again, but modifier-binding logic is re-implemented rather than restored — flag this explicitly and get buy-in before starting.
3. **Partial restore**: rebuild only `checkBingo` + overlay wiring and leave gaps documented.

---

## 5. Rebuild plan (if option 2)

Order that minimizes risk — each step is independently checkable in a browser:

1. **Wrap the script.** Restore `<script>` tag(s) around the orphaned JS, move it after `</div><!-- /.layout -->`, keep `</body></html>`.
2. **Recreate markup** for: `.bingotoast` completion (`#bingoSub`, title, sub), and the four overlays + final overlay — with the exact ids below so the surviving code works unchanged.
3. **Rebuild the engine functions.** These are called by surviving code but not defined in it:
   `freshState, log, randInt, shuffle, renderBoard, setScores, updateRoundScore, roundGain, scheduleCall, setRoundPaused, callOne (with mark/buy logic), bingoLines, modAt, slotClick + binding helpers (armMod/toggleMod/placedRow/fillInv/renderPrep/closeBoardPicker/openBoardPicker/confirmPick/renderPick/boardModes/proceedFromMain), refreshBuyState, fanfare, startRound, proceedFromMain`
   Note `modAt(i)` and `lineMedal()` are load-bearing: `lineMedal` survives in a truncated form (line 648) and must be re-completed.
4. **Wiring:** `startBtn` → open board picker; picker confirm → prep screen; "Ready" → commits bindings, calls `startRound(mode)`; end of round → results/reward/shop screens → `leaveShop()` → next round or `showFinal()`.
5. **Verify** (see §6) before handing anything back.

DOM ids the surviving JS expects — recreate all of these:
```
bingoSub bingoToast board breakdown calledList convLine current finalTotal fx log mainProceed overlay
pips pointSummary rating results resultsPoints rewardRow roundLabel shop shopPoints shopTitle soundBtn speedBtn startBtn
```
Config keys used by code vs. declared in config: code reads `BINGO_BONUS, BINGO_PAUSE_MS, CALLS_PER_ROUND, NUM_REWARDS, REWARD_MAX, REWARD_MIN, ROUNDS_TOTAL`. The rebuild should read **all** of `MIN_NUM/MAX_NUM/GRID/CARD_MODE/SPEEDS/POINTS_PER_MARK/START_POINTS/BUY_*/MODIFIERS/START_MODIFIERS/MOD_REWARD_CHANCE` so a future config edit actually takes effect (the pip bug was this class of mistake).

---

## 6. Verification checklist before delivering

```cmd
copy bingo.html backup_bingo_%RANDOM%.html        :: ALWAYS snapshot before bulk edits
```
- Extract the script and syntax-check it (`node --check` if available; otherwise strip tags in Python and run a JS parser). Never check `bingo.html` as HTML — the file is not valid HTML until step 1 of §5 is done.
- Open in a browser and play a full game end-to-end. Watch for: numbers absent from the main board before Start (expected until a round begins), pips count matching `ROUNDS_TOTAL`, modifiers visible on the rail, bindings applying to the **real** board not the preview.
- Then change two config values (e.g. `ROUNDS_TOTAL`, `BUY_PRICE`) and confirm the UI follows.

---

## 7. Style conventions already established

- Vanilla ES6+, no framework, single file + one config file; config is a global `GAME_CONFIG` referenced as `CONFIG` in code (alias set in `bingo.html`).
- Comments explain *why* and are inline next to the thing they tune.
- Dark neon UI, emoji labels, CSS variables in `:root` (`--bg --line --txt --dim --green --gold --pink`).
- All money/points wording says "pts", never "coins".

---

## 8. Open questions to ask the user on pickup

1. Do they still have a working copy of `bingo.html` anywhere? (option 1 wins — it's one line.)
2. If rebuilding: OK to reconstruct the modifier-binding logic from scratch, knowing behaviour won't be byte-identical?
3. Which modifiers/reward types should come next (config comment says different reward types are for later)?
