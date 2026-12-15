/* ==================================================================
   BINGO BLAST - GAMEPLAY BALANCE CONFIGURATION
   ------------------------------------------------------------------
   This is the one file to edit when tuning balance. It must sit
   next to bingo.html, which loads it automatically.
   Values defined here override the fallbacks inside bingo.html,
   so nothing else needs to change. Reload the page after a save.

   MODIFIERS: number-slot bonuses you bind before a round (see below). They ride along on that
            square for the rest of the game and are shown in the 🎒 inventory strip.

   CURRENCY: points only. There are no coins any more — every cost
   and reward is denominated in the same point balance. Marks and
   bingos add points; buying a square spends them; end-of-round
   rewards add more (see REWARD_MIN / REWARD_MAX).
   ================================================================== */

const GAME_CONFIG = {

  /* ---- grid & rounds ---- */
  MIN_NUM: 0,          // smallest number on any card
  MAX_NUM: 50,         // largest number on any card (inclusive) -> 51 possible values
  GRID: 5,             // board is GRID x GRID; the middle cell is always free
  CALLS_PER_ROUND: 25, // numbers drawn per round
  ROUNDS_TOTAL: 5,     // rounds before the game ends and scores are tallied

  /* ---- pacing ---- */
  BASE_CALL_MS: 700,   // milliseconds between calls at 1x speed
  SPEEDS: [1, 2, 4],   // fast-forward multipliers cycled by the speed button
  BINGO_PAUSE_MS: 2600,// ms the caller is paused after a BINGO so the winning effect can play out

  /* ---- scoring ---- */
  POINTS_PER_MARK: 10,  // awarded when a called number lands on your card (income)
  BINGO_BONUS: 15,     // paid for every newly completed line (see BINGO_PER_LINE below)
  BINGO_PER_LINE: true,// true = each of the 12 lines pays its own bonus | false = only the first line of a round does

  /* ---- economy (all values are POINTS) ---- */
  START_POINTS: 20,     // points you begin a game with — they stay in your balance across rounds
  BUY_DURING_ROUND: true, // squares can be bought mid-round by clicking them; the cost and payout are instant
                          // and only affects the current card. Set false to remove buying.
  BUY_PRICE: 50,        // points spent per square; a purchase can never push you below 0
  MAX_BUY_PER_ROUND: -1,// max buys inside a single round (-1 = unlimited; set 0 to turn buying off)

  /* ---- end-of-round rewards (all values are POINTS) ---- */
  NUM_REWARDS: 3,      // how many reward options are offered at round end
  REWARD_MIN: 20,       // random point amounts within this inclusive range
  REWARD_MAX: 60,      // ...taken without repeats (a wider range gives more varied offers)

  /* ---- board start modes (the "pick your board" screen shown before every round) ---- */
  // Each entry becomes one option on that screen. Add another object here and it shows up.
  //   id       - stable key; also what startRound() is told to use
  //   icon     - emoji badge          name / tag / desc - the text on the card
  //   accent   - border + highlight colour for this option
  //   twinShare - 0..1 share of the numbered squares that get a SECOND copy of their value.
  //               0 = every number unique (fresh). Bigger = more repeats = bigger swings.
  BOARD_MODES: [
    { id: 'fresh', icon: '\ud83c\udf22', name: 'Fresh Draw', tag: 'Low risk \u00b7 Low reward',
      accent: '#4dd0e1', twinShare: 0,
      desc: 'Every square holds its own number, no repeats. Slow but steady scoring.' },
    { id: 'twin', icon: '\ud83d\udc6f', name: 'Twin Draw', tag: 'High risk \u00b7 High reward',
      accent: '#ff6b81', twinShare: 0.2,
      desc: 'About 20% of the numbers appear twice on the card, so one hit can mark two squares and lines build faster.' }
  ],

  /* ---- number slot modifiers -------------------------------------------------
     A modifier is bound to a SQUARE (its grid index), not to its number, and once
     it is bound it stays on that square for the rest of the game. The player binds
     them on the choose-your-board screen before each round starts, then presses Ready.
     Add an entry here and the effect must exist in slotModPlain()/callOne()/checkBingo()
     inside bingo.html; the three effects shipped there are: scoremult, bonuspts, linebonus. */
  MODIFIERS: [
    { id: 'score_x2', icon: '\u26a1', name: '\u00d72 Score', tag: 'Score \u00d72 on hits here', accent: '#ffc857',
      effect: 'scoremult', value: 2,
      desc: 'Every time a called number lands on this square, the points for that hit are doubled.' },
    { id: 'gold_stash', icon: '\ud83d\udcb0', name: 'Gold Stash', tag: '+ pts on every hit here', accent: '#ffd166',
      effect: 'bonuspts', value: 8,
      desc: 'This square pays a flat bonus on top of its points each time it is marked (and again when bought).' },
    { id: 'line_medal', icon: '\ud83c\udf96', name: 'Line Medal', tag: 'Extra pts when this line lands', accent: '#7cc8ff',
      effect: 'linebonus', value: 30,
      desc: 'Pays out once whenever a completed bingo line includes this square \u2014 useful on corner slots.' }
  ],

  /* what the player starts a game with — one of each, in quantity */
  START_MODIFIERS: [ { id: 'score_x2', count: 1 } ],

  /* optional: share of the end-of-round reward offers that hand out a modifier instead of points.
     Set this to 0 to keep every reward a pure point amount. */
  MOD_REWARD_CHANCE: 0.18,

  /* ---- card behaviour ---- */
  CARD_MODE: 'new'     // 'new' = fresh random card each round | 'same' = one card for the whole game
};
