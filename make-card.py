#!/usr/bin/env python3
"""OpenGraph share cards (1200x630) and the LinkedIn banner, in Option A: a white page, the tool's question as a
chunky headline, and a result card in its verdict tint (green / yellow / red), exactly as the page shows it.
  python3 make-card.py quota      -> card-quota.jpg        python3 make-card.py home   -> card.jpg
  python3 make-card.py banner     -> linkedin-banner.jpg   python3 make-card.py kit    -> card-kit.jpg
Run from the web root. Needs pillow, fonttools, brotli. Uses inter.woff2 and logo.png so the cards match the pages."""
import io, os, sys
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

CARDS = {
  'home': dict(out='card.jpg', wordmark='QuotaBird',
    headline=["You sure that's", 'enough pipeline?'],
    dek='Put in your win rate and find out.',
    foot='', url='quotabird.com',
    pillars=['TARGET', 'PIPELINE', 'WIN RATE', 'THE GAP']),
  'deal': dict(out='card-deal.jpg', wordmark='FEDERAL DEAL CHECK',
    headline=['Is it real,', 'or is it hopium?'],
    dek='Ask these questions before your manager does.',
    foot='', url='quotabird.com/deal',
    pillars=['CUSTOMER', 'MONEY', 'POWER', 'PATH', 'NOW']),
  'rep': dict(out='card-rep.jpg', wordmark='REP CHECK',
    headline=['Is it the rep,', 'or the territory?'],
    dek='Is it the rep, the territory, a skill gap, or an effort gap?',
    foot='', url='quotabird.com/rep',
    pillars=['TERRITORY', 'CUSTOMERS', 'PIPELINE', 'CRAFT', 'WILL']),
  'pipeline': dict(out='card-pipeline.jpg', wordmark='PIPELINE CHECK', headline=["You sure that's", 'enough pipeline?'], dek='3X is a rule of thumb. Put in your win rate and see what you really need.',
    foot='', url='quotabird.com/pipeline', pillars=['TARGET', 'PIPELINE', 'WIN RATE', 'THE GAP']),
  'quota-case': dict(out='card-quota-case.jpg', wordmark='QUOTA CASE', headline=['Build the case', 'against a crazy quota.'], tagline='Last year. Run rate. Pipeline. Win rate.', dek='Last year. Run rate. Pipeline. Win rate.',
    foot='', url='quotabird.com/quota-case', pillars=['LAST YEAR', 'RUN RATE', 'PIPELINE', 'THE GAP']),
  'quota': dict(out='card-quota.jpg', wordmark='QUOTA CHECK', headline=['Is your quota crazy?', ''], dek='Your number against your on-target earnings, and what it asks of your territory.',
    foot='', url='quotabird.com/quota', pillars=['OTE', 'MULTIPLE', 'VARIABLE', 'GROWTH']),
  'discount': dict(out='card-discount.jpg', wordmark='DISCOUNT CHECK', headline=['How much discount', 'is too much?'], dek='What it costs you in commission, and the company in margin, before you say yes.',
    foot='', url='quotabird.com/discount', pillars=['PRICE', 'DISCOUNT', 'MARGIN', 'YOUR CUT']),
  'commission': dict(out='card-commission.jpg', wordmark='COMMISSION CHECK', headline=['It closed.', "What do you actually keep?"], dek='A planning estimate of the check after withholding, in about ten seconds.',
    foot='Not tax advice.', url='quotabird.com/commission', pillars=['DEAL', 'RATE', 'WITHHELD', 'TAKE-HOME']),
  'pay': dict(out='card-pay.jpg', wordmark='PAY CHECK', headline=['What does this plan', 'actually pay?'], tagline='Base. Variable. Accelerator. Cap.', dek='Base. Variable. Accelerator. Cap.', foot='', url='quotabird.com/pay', pillars=['BASE', 'VARIABLE', 'ACCELERATOR', 'CAP']),
  'offer': dict(out='card-offer.jpg', wordmark='OFFER CHECK', headline=['Is this offer', 'worth the jump?'], tagline='Your job now vs. the offer, ramp and all.', dek='Your job now. The offer. The ramp. What you leave.', foot='', url='quotabird.com/offer', pillars=['NOW', 'OFFER', 'RAMP', 'CATCH-UP']),
  'commit': dict(out='card-commit.jpg', wordmark='COMMIT CHECK', headline=['Will they burn', 'the commit?'], tagline='Commit. Term. Spend so far. Pace.', dek='Commit. Term. Spent so far. Monthly spend.', foot='', url='quotabird.com/commit', pillars=['COMMIT', 'TERM', 'SPENT', 'PACE']),
}

KITCARDS = {
  'seller': dict(out='card-seller.jpg', dir='seller', title=["The Seller's", 'Field Kit'], sub=['Useful things for the weeks when', 'the deal, the number, or both', 'are giving you trouble.'], foot='', url='quotabird.com/seller'),
  'kit': dict(out='card-kit.jpg', dir='kit', title=["The Manager's", 'Field Kit'], sub=['Useful things for the weeks when', 'the number, the team, or both', 'are giving you trouble.'], foot='', url='quotabird.com/kit'),
  'leader': dict(out='card-leader.jpg', dir='leader', title=['The Leadership', 'Field Kit'], sub=['For managers who want to', 'become the person other leaders', 'call when something matters.'], foot='', url='quotabird.com/leader'),
}

# What the result card shows: the page's own default answer (calculators) or a real verdict word (question tools).
TINT = {'green': ('#AAD576', '#0B1215'), 'yellow': ('#FCEC60', '#0B1215'), 'red': ('#FF7F50', '#0B1215'), 'grey': ('#EEF2F8', '#0B1215')}   # Bold: the word is always ink
RESULTS = {   # each result is worded as the answer to the tool's question, exactly as the page says it
  'home':        ('68×', "Yes. It's crazy.", 'Your quota is 68× your OTE. The working range is 15 to 30.', 'red'),   # a warm, believable result makes people check their own
  'quota':       ('47×', "Close. It's aggressive.", 'Well above the 15 to 30 working range for cloud run rate.', 'yellow'),
  'quota-case':  ('$1.8M', "You've got a gap.", 'At your win rate, you need another $7.2M of qualified pipeline to close it.', 'yellow'),
  'discount':    ('$6K', 'This much needs a trade.', 'What 15% off costs you in commission.', 'yellow'),
  'commission':  ('$28K', "That's your take-home.", 'About 70 cents of every commission dollar.', 'green'),
  'pipeline':    ('3.2X', "Not really. You're at risk.", 'A 20% win rate says you need 5X.', 'yellow'),
  'deal':        ('Hopium.', None, 'Weakest: power.', 'red'),
  'rep':         ('The territory.', None, 'Good rep, bad situation.', 'yellow'),
  'pay':         ('+$98K', 'Yes, it pays for beating the number.', 'What 150% of quota pays over 100% on a $280K OTE.', 'green'),
  'offer':       ('+$17K', 'Yes, after a dip.', 'Year one pays $14K less with the ramp. You catch up around month 22.', 'yellow'),
  'commit':      ('81%', 'Not at this pace.', 'They need $95K a month from here, up from $70K.', 'yellow'),
}
WHITE, INK, MUT = (255, 255, 255), (0x0B, 0x12, 0x15), (0x4F, 0x5B, 0x66)
_WOFF = open('inter.woff2', 'rb').read(); _cache = {}
def font(w, size):
    key = (w, size)
    if key not in _cache:
        inst = instancer.instantiateVariableFont(TTFont(io.BytesIO(_WOFF)), {'wght': w}, inplace=False)
        inst.flavor = None; buf = io.BytesIO(); inst.save(buf); buf.seek(0); _cache[key] = ImageFont.truetype(buf, size)
    return _cache[key]
def hexc(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= width or not cur: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines
def fit(d, text, weight, start, width, max_lines, floor=40):
    s = start
    while s > floor:
        f = font(weight, s); lines = wrap(d, text, f, width)
        if len(lines) <= max_lines and all(d.textlength(l, font=f) <= width for l in lines): return f, lines, s
        s -= 2
    f = font(weight, floor); return f, wrap(d, text, f, width), floor
def brand(im, d, x, y, h=48):
    bird = Image.open('logo.png').convert('RGBA'); bw = int(bird.width * h / bird.height); bird = bird.resize((bw, h), Image.LANCZOS)
    im.paste(bird, (x, y), bird); d.text((x + bw + 14, y + int(h * .12)), 'QuotaBird', font=font(700, int(h * .6)), fill=INK)
def result_card(im, d, box, big, word, line, tint, big_lines=2, scale=1.0):
    bg, dark = TINT[tint]; x0, y0, x1, y1 = box; d.rounded_rectangle(box, radius=int(34 * scale), fill=hexc(bg))
    pad = int(38 * scale); w = x1 - x0 - 2 * pad
    f, lines, s = fit(d, big, 900, int((170 if len(big) <= 5 else 104) * scale), w, big_lines, int(56 * scale))
    lf = font(500, int(26 * scale)); wf = font(800, int(40 * scale)); body = wrap(d, line, lf, w)[:4]
    wlines, wf2, ws = ([], None, 0)
    if word:
        wf2, wlines, ws = fit(d, word, 850, int(46 * scale), w, 1, int(36 * scale))       # one line if it fits at a readable size
        if len(wlines) > 1 or d.textlength(wlines[0], font=wf2) > w: wf2, wlines, ws = fit(d, word, 850, int(46 * scale), w, 2, int(30 * scale))
    hgt = len(lines) * int(s * .98) + int(14 * scale) + len(wlines) * int(ws * 1.12) + (int(10 * scale) if word else 0) + len(body) * int(36 * scale)
    y = y0 + (y1 - y0 - hgt) // 2 - int(8 * scale)          # the result sits in the middle of its card
    for l in lines: d.text((x0 + pad - 4, y), l, font=f, fill=INK); y += int(s * .98)
    y += int(14 * scale)
    for l in wlines: d.text((x0 + pad, y), l, font=wf2, fill=INK); y += int(ws * 1.12)
    if word: y += int(10 * scale)
    for l in body: d.text((x0 + pad, y), l, font=lf, fill=INK); y += int(36 * scale)
def save(im, out):
    im.save(out, quality=90, optimize=True, subsampling=0); print(out, os.path.getsize(out), 'bytes')

arg = sys.argv[1] if len(sys.argv) > 1 else 'home'

# Ask Mark: the same white page and chunky headline, but the right-hand card is a two-turn chat, the way the
# page looks after the first answer. The exchange is real Mark voice, picked for the person who's had the week.
ASKCARDS = {
  'home': dict(out='card.jpg', wordmark='HELPING FEDERAL SELLERS FOLLOW THE MONEY',
    headline="Manage up\nbefore you're\nmanaged out.",
    dek="Preflight your hard conversations: the forecast call, a slipped deal, your quota pushback.",
    url='quotabird.com',
    you='My manager wants to know what I can pull forward.',
    mark="Tell him what's real first. Pulling in a deal the customer isn't ready for just moves the slip to next quarter."),
  'home-b': dict(out='card-home-b.jpg', wordmark='HELPING FEDERAL SELLERS FOLLOW THE MONEY',
    headline='Got a sales\nproblem?\nAsk Mark.',
    dek="Twenty years of federal sales in a chatbot. He'll tell you what he thinks. Free.",
    url='quotabird.com',
    you='My boss hates me. Every forecast call is a public execution.',
    mark="He doesn't hate you. He's getting grilled by his own VP. Bring him the ugly deals before he finds them."),
  'ask-mark': dict(out='card-ask-mark.jpg', wordmark='ASK MARK',
    headline='Got a sales\nproblem?\nAsk Mark.',
    dek="The AI version of Mark. Twenty years of federal sales, no sugarcoating, free.",
    url='quotabird.com/ask-mark',
    you='My boss hates me. Every forecast call is a public execution.',
    mark="He doesn't hate you. He's getting grilled by his own VP. Bring him the ugly deals before he finds them."),
  'ask-mark-b': dict(out='card-ask-mark-b.jpg', wordmark='ASK MARK',
    headline='Hope is not evidence.',
    dek='Tell the AI version of Mark about the deal. He\'ll say what your manager is about to.',
    url='quotabird.com/ask-mark',
    you="My champion says it'll close this quarter.",
    mark="Your champion may believe it. Until procurement moves, you've got enthusiasm, not a close. Who has to touch this next?"),
  'partner': dict(out='card-partner.jpg', wordmark='PARTNER CHECK',
    headline='Is this partner\ndoing anything?',
    dek="Tell the AI version of Mark about the partner. He'll tell you if it's real, and what to ask for.",
    url='quotabird.com/partner',
    you="Eight months with this SI. Lots of meetings, a joint deck, no deals.",
    mark="That's a partnership on paper. Give them one account and one date. Their answer is the diagnosis."),
  'federal-readiness': dict(out='card-federal-readiness.jpg', wordmark='FEDERAL READINESS CHECK',
    headline='Is there a\nfederal business\nhere?',
    dek="The AI version of Mark asks what a federal buyer would.",
    url='quotabird.com/federal-readiness',
    you="DHS loved our demo and wants to find a way to buy it.",
    mark="Liking it isn't buying it. Whose budget, on what vehicle, by when? Find out before you hire a federal team."),
}
def chat_card(im, d, box, you, mark):
    x0, y0, x1, y1 = box; d.rounded_rectangle(box, radius=34, fill=hexc(TINT['grey'][0]))
    pad = 30; w = x1 - x0 - 2 * pad
    uf = font(500, 25); mf = font(500, 25); lh = 33
    ulines = wrap(d, you, uf, int(w * .84) - 32); mlines = wrap(d, mark, mf, w - 72)
    uh = len(ulines) * lh + 26; mh = len(mlines) * lh
    total = uh + 22 + max(mh, 56)
    y = y0 + (y1 - y0 - total) // 2
    # the person's bubble, right-aligned, in the page's tint
    bw = max(d.textlength(l, font=uf) for l in ulines) + 32; bx1 = x1 - pad; bx0 = bx1 - bw
    d.rounded_rectangle((bx0, y, bx1, y + uh), radius=22, fill=(0xDC, 0xE6, 0xF5)); d.rounded_rectangle((bx1 - 22, y + uh - 22, bx1, y + uh), radius=4, fill=(0xDC, 0xE6, 0xF5))
    ty = y + 13
    for l in ulines: d.text((bx0 + 16, ty), l, font=uf, fill=INK); ty += lh
    y += uh + 22
    # Mark: face and plain text, as on the page
    face = Image.open('mark.jpg').convert('RGB').resize((56, 56), Image.LANCZOS)
    mask = Image.new('L', (56, 56), 0); ImageDraw.Draw(mask).ellipse((0, 0, 55, 55), fill=255)
    im.paste(face, (x0 + pad, y), mask)
    ty = y + 2
    for l in mlines: d.text((x0 + pad + 72, ty), l, font=mf, fill=INK); ty += lh
    d.text((x0 + pad + 72, ty + 8), 'AI, not the real Mark.', font=font(500, 17), fill=MUT)

if arg in ASKCARDS:
    A = ASKCARDS[arg]; W, H, M = 1200, 630, 64
    im = Image.new('RGB', (W, H), WHITE); d = ImageDraw.Draw(im); brand(im, d, M, M - 6)
    LW = 560; y = 150
    d.text((M, y), A['wordmark'], font=font(700, 22), fill=MUT); y += 44
    if '\n' in A['headline']:   # an explicit break: size the type so the widest line fits
        lines = A['headline'].split('\n'); s = 84 if len(lines) < 3 else 78
        while s > 44 and max(d.textlength(l, font=font(900, s)) for l in lines) > LW: s -= 2
        f = font(900, s)
    else: f, lines, s = fit(d, A['headline'], 900, 76, LW, 3, 44)
    for l in lines: d.text((M - 3, y), l, font=f, fill=INK); y += int(s * (0.98 if len(lines) > 2 else 1.02))
    ty = y + 18
    for ds in (26, 24, 22):   # step the type down before ever cutting a line, so the whole sentence shows
        df = font(500, ds); lh = round(ds * 1.3); dek = wrap(d, A['dek'], df, LW)[:3]
        if ty + len(dek) * lh <= H - M - 44: break
    while ty + len(dek) * lh > H - M - 44 and len(dek) > 1: dek = dek[:-1]   # never over the URL
    for tl in dek: d.text((M, ty), tl, font=df, fill=MUT); ty += lh
    d.text((M, H - M - 28), A['url'], font=font(700, 28), fill=INK)
    chat_card(im, d, (W - M - 470, M + 20, W - M, H - M - 20), A['you'], A['mark'])
    save(im, A['out']); sys.exit(0)

# Market Check: the same white page and chunky headline, with a treemap where the other cards carry a result.
# The blocks are sized from market-snapshot.json (cloud, by department). No dollar figures: they'd be stale by the time the link is shared.
if arg == 'market':
    import json
    W, H, M = 1200, 630, 64
    im = Image.new('RGB', (W, H), WHITE); d = ImageDraw.Draw(im); brand(im, d, M, M - 6)
    LW = 560; y = 150
    d.text((M, y), 'MARKET CHECK', font=font(700, 22), fill=MUT); y += 44
    lines = ["Who's buying", 'what you sell?']; s = 84
    while s > 44 and max(d.textlength(l, font=font(900, s)) for l in lines) > LW: s -= 2
    for l in lines: d.text((M - 3, y), l, font=font(900, s), fill=INK); y += int(s * 1.02)
    ty = y + 18; df = font(500, 26)
    for tl in wrap(d, 'Type a product, a partner or an agency. Live federal contract data.', df, LW)[:3]: d.text((M, ty), tl, font=df, fill=MUT); ty += 34
    d.text((M, H - M - 28), 'quotabird.com/market', font=font(700, 28), fill=INK)
    SHORT = {'Department of Health and Human Services': 'HHS', 'Department of Veterans Affairs': 'VA', 'Department of Commerce': 'Commerce', 'Department of Defense': 'Defense', 'Department of Agriculture': 'USDA',
             'Department of the Treasury': 'Treasury', 'General Services Administration': 'GSA', 'Department of State': 'State', 'National Aeronautics and Space Administration': 'NASA', 'Department of Energy': 'Energy',
             'Department of Homeland Security': 'DHS', 'Department of Labor': 'Labor', 'Department of Justice': 'Justice', 'Department of the Interior': 'Interior', 'Social Security Administration': 'SSA'}
    rows = next(m for m in json.load(open('market-snapshot.json'))['markets'] if m['label'] == 'Cloud')['rows']
    tot = {}
    for r in rows: tot[r[1]] = tot.get(r[1], 0) + r[3]
    items = sorted(tot.items(), key=lambda kv: -kv[1]); top = items[:9]; top.append(('Other', sum(v for _, v in items[9:])))
    box = (W - M - 470, M + 20, W - M, H - M - 20); d.rounded_rectangle(box, radius=34, fill=hexc('#EEF2F8'))
    pad = 22; x, y0, w, h = box[0] + pad, box[1] + pad, box[2] - box[0] - 2 * pad, box[3] - box[1] - 2 * pad
    total = sum(v for _, v in top); rest = [(k, v * w * h / total) for k, v in top]; out = []
    while rest:                                    # squarified treemap, the same layout the page draws
        side = min(w, h)
        def worst(r):
            sm = sum(a for _, a in r); return max(side * side * max(a for _, a in r) / (sm * sm), sm * sm / (side * side * min(a for _, a in r)))
        k = 1
        while k < len(rest) and worst(rest[:k + 1]) <= worst(rest[:k]): k += 1
        row, sm = rest[:k], sum(a for _, a in rest[:k])
        if w >= h:
            rw = sm / h; p = y0
            for name, a in row: out.append((name, x, p, rw, a / rw)); p += a / rw
            x += rw; w -= rw
        else:
            rh = sm / w; p = x
            for name, a in row: out.append((name, p, y0, a / rh, rh)); p += a / rh
            y0 += rh; h -= rh
        rest = rest[k:]
    PAL = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647', '#3aa0b8']
    for i, (name, tx, ty2, tw, th) in enumerate(out):
        col = '#9AA6A0' if name == 'Other' else PAL[i % len(PAL)]
        d.rounded_rectangle((tx + 3, ty2 + 3, tx + tw - 3, ty2 + th - 3), radius=10, fill=hexc(col))
        lab = SHORT.get(name, name); fs = int(max(18, min(40, (tw * th) ** .5 / 5.2)))
        while fs > 16 and d.textlength(lab, font=font(800, fs)) > tw - 26: fs -= 2
        if d.textlength(lab, font=font(800, fs)) <= tw - 22 and th >= fs + 22: d.text((tx + 15, ty2 + 12), lab, font=font(800, fs), fill=WHITE)
    save(im, 'card-market.jpg'); sys.exit(0)

if arg == 'banner':
    for sc, out in ((1, 'linkedin-banner.jpg'), (2, 'linkedin-banner@2x.jpg')):
        W, H = 1584 * sc, 396 * sc; im = Image.new('RGB', (W, H), WHITE); d = ImageDraw.Draw(im)
        X = 420 * sc                                   # clear of LinkedIn's profile photo, which covers the lower left
        brand(im, d, X, 58 * sc, 44 * sc)
        f, lines, s = fit(d, 'Is your quota crazy?', 900, 80 * sc, 560 * sc, 2)
        y = 128 * sc
        for l in lines: d.text((X - 2 * sc, y), l, font=f, fill=INK); y += int(s * 1.0)
        d.text((X, y + 10 * sc), "Maybe. Let's do the math.  quotabird.com", font=font(500, 28 * sc), fill=MUT)
        result_card(im, d, (W - 72 * sc - 470 * sc, 42 * sc, W - 72 * sc, H - 42 * sc), '21×', 'Standard', 'Inside the 15 to 30 I usually see.', 'green', scale=sc * .82)
        save(im, out)
    sys.exit(0)

W, H, M = 1200, 630, 64
im = Image.new('RGB', (W, H), WHITE); d = ImageDraw.Draw(im)
brand(im, d, M, M - 6)
LW = 590
if arg in KITCARDS:
    K = KITCARDS[arg]; title = ' '.join(K['title']); label = 'FREE PRINTABLE'; url = K['url']
    pages = {'seller': '8', 'kit': '11', 'leader': '3'}[arg]
    card = (pages + ' pages', 'Free to print', ' '.join(K['sub']), 'grey')
else:
    C = CARDS[arg]; title = ' '.join(x for x in C['headline'] if x).replace("  ", " "); url = C['url']
    label = '' if arg == 'home' else C['wordmark']
    card = RESULTS[arg]
if arg in ('home', 'quota'): title = 'Is your quota crazy?'
y = 150
if label: d.text((M, y), label, font=font(700, 22), fill=MUT); y += 44
f, lines, s = fit(d, title, 900, 84, LW, 3, 48)
for l in lines: d.text((M - 3, y), l, font=f, fill=INK); y += int(s * 1.02)
if arg in ('home', 'quota'): d.text((M, y + 14), "Maybe. Let's do the math.", font=font(500, 30), fill=MUT)
elif arg in CARDS and CARDS[arg].get('tagline'):   # inputs line: what goes in, wrapped inside the left column
    tf = font(500, 30); ty = y + 14
    for tl in wrap(d, CARDS[arg]['tagline'], tf, LW): d.text((M, ty), tl, font=tf, fill=MUT); ty += 38
d.text((M, H - M - 28), url, font=font(700, 28), fill=INK)
result_card(im, d, (W - M - 440, M + 20, W - M, H - M - 20), *card, big_lines=1 if arg in KITCARDS else 2)
out = KITCARDS[arg]['out'] if arg in KITCARDS else C['out']
save(im, out)
