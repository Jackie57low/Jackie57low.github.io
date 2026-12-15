s = open('bingo.html', encoding='utf-8').read()
anchors = [
    "  BINGO_BONUS: 15   // awarded once per round, when a line is first completed",
    "totalPoints: 0, roundScores: [], roundStats: [], bingoGiven: false,",
    "state.bingoGiven = false;",
    "checkBingo();             // re-check after each call: a fresh mark can complete a line",
    "$('bingoSub').textContent = '+' + CONFIG.BINGO_BONUS + ' bonus points · next call paused';",
]
for a in anchors:
    print(s.count(a), a[:52])