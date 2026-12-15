/* ==================================================================
   BINGO BLAST - GAMEPLAY BALANCE CONFIGURATION
   ------------------------------------------------------------------
   This is the one file to edit when tuning balance. It must sit
   next to bingo.html, which loads it automatically.
   Values defined here override the fallbacks inside bingo.html,
   so nothing else needs to change. Reload the page after a save.
   ================================================================== */

const GAME_CONFIG = {

  /* ---- grid & rounds ---- */
  MIN_NUM: 0,          // smallest number on any card
  MAX_NUM: 50,         // largest number on any card (inclusive) -> 51 possible values
  GRID: 5,             // board is GRID x GRID; the middle cell is always free
  CALLS_PER_ROUND: 20, // numbers drawn per round
  ROUNDS_TOTAL: 3,     // rounds before the game ends and scores are tallied

  /* ---- pacing ---- */
  BASE_CALL_MS: 700,   // milliseconds between calls at 1x speed
  SPEEDS: [1, 2, 4],   // fast-forward multipliers cycled by the speed button
  BINGO_PAUSE_MS: 2600, // ms the caller is paused after a BINGO so the winning effect can play out

  /* ---- scoring ---- */
  POINTS_PER_MARK: 5,  // awarded when a called number lands on your card
  BINGO_BONUS: 15,     // paid for every newly completed line (see BINGO_PER_LINE below)
  BINGO_PER_LINE: true, // true = each of the 12 lines pays its own bonus | false = only the first line of a round does

  /* ---- economy ---- */
  START_COINS: 5,      // coins you begin a game with
  POINTS_PER_COIN: 15, // conversion rate applied at the end of every round
  BUY_DURING_ROUND: true, // squares can be bought mid-round by clicking them; the payout is instant
                          // and only affects the current card. Set false to remove buying.
  BUY_PRICE: 3,        // coins spent to buy one square during a round
  MAX_BUY_PER_ROUND: -1, // max buys inside a single round (-1 = unlimited; set 0 to turn buying off)

  /* ---- end-of-round rewards ---- */
  NUM_REWARDS: 3,      // how many reward options are offered at round end
  REWARD_MIN: 2,       // coin amounts are random within this inclusive range
  REWARD_MAX: 6,       // coin amounts are drawn from REWARD_MIN..REWARD_MAX without repeats
                        // (a wider range gives more varied offers)

  /* ---- card behaviour ---- */
  CARD_MODE: 'new'     // 'new' = fresh random card each round | 'same' = one card for the whole game
};
