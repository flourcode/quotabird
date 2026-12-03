"""Turns the output of sec-numbers.console.js into the SEC_REV table Market Check shows.
Usage: python3 -I sec-rev.py <pasted-output.json>   (prints the JS constant and a summary to stderr)
Per company: the revenue label with the newest period (ties: the larger figure, which is the total), then the newest
period of all. If the newest is a full year (the annual report just came out) show the year, else the quarter.
Growth is against the period ending a year earlier (within 10 days). No year-ago match, or data older than 8 months: left out."""
import json, sys
from datetime import date
d = json.load(open(sys.argv[1])); today = date.fromisoformat(d['at'][:10])
D = date.fromisoformat
REV = ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax', 'RevenueFromContractWithCustomerIncludingAssessedTax', 'SalesRevenueNet']
out, skipped = {}, []
for r in d['results']:
    best = None
    for kind in ('q', 'y'):
        for tag in REV:
            rows = (r['tags'].get(tag) or {}).get(kind) or []
            rows = [x for x in rows if not (kind == 'q' and any(abs(x[2] - y[2]) < 1 and True for y in (r['tags'][tag].get('y') or [])))]   # a "quarter" carrying the full-year figure is a tagging slip
            if not rows: continue
            cur = max(rows, key=lambda x: x[1])
            prev = [x for x in rows if abs((D(cur[1]) - D(x[1])).days - 365) <= 10]
            if not prev: continue
            cand = (cur[1], kind == 'y', cur[2], prev[0][2], kind)      # newest end wins; on the same end date a full year beats its last quarter
            if best is None or cand[:3] > best[:3]: best = cand
    if not best or (today - D(best[0])).days > 245 or best[3] <= 0: skipped.append(r['name']); continue
    out[r['cik']] = [best[2], round((best[2] / best[3] - 1) * 100), best[4], best[0]]
print('const SEC_REV = ' + json.dumps(out, separators=(',', ':')) + ';')
print(len(out), 'of', len(d['results']), 'shown; left out:', skipped, file=sys.stderr)
names = {r['cik']: r['name'] for r in d['results']}
for k, v in out.items(): print(f"  {names[k]:28} {v[0]/1e9:9.2f}B {v[1]:+4d}% {v[2]} {v[3]}", file=sys.stderr)
