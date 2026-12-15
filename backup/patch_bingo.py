# -*- coding: utf-8 -*-
"""Repairs checkBingo(): the log() call lost its opening line to a failed edit
and one of its continuation lines held a stray placeholder instead of JS.
Rebuilds those four lines, guarantees the lineMedal() helper exists, and runs
node --check on the extracted <script> block if node is available."""
import re, subprocess, sys

src = 'bingo.html'
Q, D = chr(39), chr(34)          # apostrophe / double-quote, so no nesting pain
body = open(src, encoding='utf-8').read()
L = body.split('\n')

start = next((i for i, s in enumerate(L) if s.lstrip().startswith('(pay')), None)
if start is None:
    sys.exit('fragment not found')
end = next((i for i in range(start, len(L)) if 'lines done' in L[i]), None)
if end is None:
    sys.exit('end of fragment not found')
print('replacing lines %d-%d:' % (start + 1, end + 1))
for s in L[start:end + 1]:
    print('   ', repr(s)[:60])

PARTY, MEDAL = '\U0001F389', '\U0001F396'
new = [
    '    log(' + Q + PARTY + ' <b class=' + D + 'bingo' + D + '>BINGO!</b> ' + Q + " + name +",
    '        (pay ? ' + Q + ' \u00b7 +' + Q + ' + pay + ' + Q + ' bonus pts' + Q
        + ' : ' + Q + ' \u00b7 extra line, no extra bonus' + Q + ') +',
    '        (medal ? ' + Q + ' \u00b7 ' + MEDAL + ' +' + Q
        + ' + medal + ' + Q + ' pts' + Q + ' : ' + Q + Q + ') +',
    '        ' + Q + ' \u00b7 <b>' + Q
        + " + state.bingoLines.length + " + Q + '</b>/' + Q
        + " + bingoLines().length + " + Q + ' lines done);',
]
L[start:end + 1] = new
body = '\n'.join(L)

# the helper used above must actually exist
if 'function lineMedal(' not in body:
    helper = (
        "\n// extra points from a line-medal slot modifier on the winning line\n"
        "function lineMedal(cells){\n"
        "  let v = 0;\n"
        "  cells.forEach(i => { const m = modAt(i); if (m && m.effect === 'linebonus')"
        " v += Math.max(0, Number(m.value) || 0); });\n"
        "  return v;\n}\n"
    )
    m = re.search(r'\nfunction slotBonusPts', body)
    pos = m.start() if m else len(body) - 1
    body = body[:pos] + helper + body[pos:]
    print('added lineMedal() helper')

open(src, 'w', encoding='utf-8').write(body)

js = '\n\n'.join(re.findall(r'<script>(.*?)</script>', body, re.S))
open('_bingo_check.js', 'w', encoding='utf-8').write(js)
for exe in ('node', 'node.exe'):
    r = subprocess.run([exe, '--check', '_bingo_check.js'], capture_output=True, text=True)
    if r.returncode == 0:
        print('syntax OK (%d script block/s checked)' % len(re.findall(r'<script>', body)))
        break
else:
    print('node not found - skipped syntax check')