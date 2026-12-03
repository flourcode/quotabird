/* Live check of the company features in Market Check: "What they tell their investors" (revenue, trend arrows, SEC, stock and
   news links) and the People and Jobs links on LinkedIn. Run it after the site update is deployed.
   HOW TO RUN
   1. Open https://quotabird.com/market/ in Chrome on a desktop. Allow pop-ups for quotabird.com if Chrome asks.
   2. Press F12, open the Console, paste this whole file and press Enter.
   3. A second window opens and steps through about 20 searches by itself. Leave both windows alone for about 2 minutes.
   4. When the Console prints "COMPANY CHECK DONE", type copy(window.QB_COMPANY) and press Enter, then paste the clipboard to Claude.
   WHAT IT DOES
   It drives the real page with real searches and reads what the page shows: which companies appear and why, whether a company
   that should be there is missing or one that shouldn't be is present, the revenue sentence and its arrow, every link's address,
   stray words like "null", sideways scrolling, the report and the award detail panel. It only reads, and it saves nothing.
   It can't follow the links to SEC.gov, Yahoo or LinkedIn (browsers don't allow that), so at the end it prints six for you to click.
   To rerun only some cases: type window.QB_COMPANY_ONLY = /splunk|leidos/ and press Enter, then paste this file again. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const BASE = location.origin + '/market/';
  const keep = ['fs.filters', 'fs.viz2'].map(k => [k, localStorage.getItem(k)]);       // the page remembers its last search; put yours back afterwards
  const w = window.open('about:blank', 'qbcompany', 'width=1300,height=950');
  if (!w) { console.log('The pop-up was blocked. Allow pop-ups for this site (the icon at the right of the address bar), then paste the script again.'); return; }

  // has: companies that must be listed. not: must not be. why: text expected beside a company. term: what the LinkedIn links should add. sec: false = the section must be hidden.
  const CASES = [
    { n: 'zscaler', q: { kw: 'zscaler' }, has: ['Zscaler'], why: { Zscaler: /makes it/ }, term: 'zscaler', rep: true, drawer: true },
    { n: 'splunk (now inside Cisco)', q: { kw: 'splunk' }, has: ['Cisco Systems'], why: { 'Cisco Systems': /owns Splunk/i }, not: ['Splunk'], term: 'splunk' },
    { n: 'confluent (now inside IBM)', q: { kw: 'confluent' }, has: ['IBM'], why: { IBM: /owns Confluent/i }, term: 'confluent' },
    { n: 'servicenow', q: { kw: 'servicenow' }, has: ['ServiceNow'], term: 'servicenow', rep: true },
    { n: 'aws', q: { kw: 'aws' }, has: ['Amazon'] },
    { n: 'azure', q: { kw: 'azure' }, has: ['Microsoft'] },
    { n: 'palantir', q: { kw: 'palantir' }, has: ['Palantir'], term: 'palantir' },
    { n: 'pure storage (renamed Everpure)', q: { kw: 'pure storage' }, has: ['Everpure'], why: { Everpure: /formerly Pure Storage/ }, term: 'pure storage' },
    { n: 'crowdstrike', q: { kw: 'crowdstrike' }, has: ['CrowdStrike'] },
    { n: 'cloud (a plain word)', q: { kw: 'cloud' }, any: true, term: 'cloud', rep: true },
    { n: 'cybersecurity', q: { kw: 'cybersecurity' }, any: true },
    { n: 'company: Leidos', q: { company: 'Leidos' }, has: ['Leidos'], solo: true, rep: true, drawer: true },
    { n: 'company: Booz Allen Hamilton', q: { company: 'Booz Allen Hamilton' }, has: ['Booz Allen Hamilton'], solo: true },
    { n: 'company: General Dynamics Information Technology', q: { company: 'General Dynamics Information Technology' }, has: ['General Dynamics'], solo: true },
    { n: 'company: Carahsoft (private)', q: { company: 'Carahsoft' }, sec: false, solo: true, drawer: true },
    { n: 'company: Deloitte (private; an old matcher once said Mastercard)', q: { company: 'Deloitte' }, sec: false, solo: true },
    { n: 'company: Peraton (private)', q: { company: 'Peraton' }, sec: false, solo: true },
    { n: 'zscaler at Veterans Affairs', q: { kw: 'zscaler', agency: 'Department of Veterans Affairs' }, any: true, term: 'zscaler' },
    { n: 'Veterans Affairs, no keyword (agency is the LinkedIn term)', q: { agency: 'Department of Veterans Affairs' }, any: true, peopleTerm: 'Veterans Affairs' },
    { n: 'subcontracts (section should be hidden)', q: { kind: 'subs', kw: 'cloud' }, sec: false },
    { n: 'grants (section should be hidden)', q: { kind: 'grants', kw: 'cancer' }, sec: false },
    { n: 'narrow: zscaler', q: { kw: 'zscaler' }, has: ['Zscaler'], narrow: true },
    { n: 'narrow: company Leidos', q: { company: 'Leidos' }, has: ['Leidos'], solo: true, narrow: true },
  ];

  const BAD = /\bNaN\b|undefined|Infinity|\[object |\bnull\b/;
  const LEGAL = /\b(INC|LLC|L\.L\.C|CORP|CORPORATION|LTD|L\.P|LLP)\b\.?/i;
  const urlOf = q => { const p = new URLSearchParams(q).toString(); return BASE + (p ? '?' + p : ''); };
  const appOf = () => { try { const h = w.document.getElementById('market-app'); return h && h.shadowRoot; } catch (e) { return null; } };
  const kwOf = href => { try { return new URL(href).searchParams.get('keywords') || new URL(href).searchParams.get('q') || ''; } catch (e) { return ''; } };
  async function open(url) {
    try { w.__old = true; } catch (e) {}
    w.location.href = url;
    for (let i = 0; i < 120; i++) { await sleep(250);
      try { if (!w.__old && w.document.readyState === 'complete' && appOf() && appOf().getElementById('f-kw')) return true; } catch (e) {} }
    return false;
  }
  async function settle(max) {
    const t0 = performance.now(); let last = -1, same = 0; await sleep(500);
    while (performance.now() - t0 < max) {
      const app = appOf(); if (!app) return false;
      const n = app.querySelectorAll('.rowwrap').length, busy = !!app.querySelector('.skel'), note = !!app.querySelector('.note');
      if (!busy && (n || note)) { same = n === last ? same + 1 : 0; if (same >= 2) return true; } else same = 0;
      last = n; await sleep(350);
    }
    return false;
  }
  const rgb = el => (w.getComputedStyle(el).color.match(/\d+/g) || []).map(Number);

  function readSec(app, flags) {                   // every company in "What they tell their investors"
    const box = app.getElementById('sec'); if (!box) { flags.push('FAIL: this build has no SEC section (is the update deployed?)'); return null; }
    if (box.hidden) return [];
    const out = [];
    for (const li of box.querySelectorAll('.seclist > li')) {
      const name = (li.querySelector('.secname b') || {}).textContent || '', tag = li.querySelector('.secname .tag'), why = (li.querySelector('.secwhy') || {}).textContent || '';
      const line = (li.querySelector('.secfye') || {}).textContent || '', trend = li.querySelector('.trend'), links = [...li.querySelectorAll('.seclinks a')];
      const c = { name, ticker: tag ? tag.textContent : '', why, line }; out.push(c);
      const m = /^Revenue \$([\d.]+)([MBT]) in the (quarter|year) to ([A-Z][a-z]+) (\d{1,2}), (20\d\d), (.?)(up (\d+)%|down (\d+)%|flat) on a year earlier\./.exec(line);
      if (!line) flags.push('SUSPECT: ' + name + ' has no revenue line');
      else if (!m) flags.push('FAIL: ' + name + ' revenue line reads oddly: "' + line.slice(0, 110) + '"');
      else {
        const dir = /^up/.test(m[8]) ? 'up' : /^down/.test(m[8]) ? 'down' : 'flat', pct = +(m[9] || m[10] || 0);
        if (dir === 'flat' ? trend : !trend) flags.push('FAIL: ' + name + ' arrow ' + (trend ? 'shown for flat' : 'missing'));
        else if (trend) { const [r, g] = rgb(trend), up = trend.textContent === '▲';
          if (up !== (dir === 'up')) flags.push('FAIL: ' + name + ' arrow points ' + (up ? 'up' : 'down') + ' but the words say ' + dir);
          if (dir === 'up' ? !(g > r + 30) : !(r > g + 30)) flags.push('FAIL: ' + name + ' arrow colour is rgb(' + rgb(trend).join(',') + '), expected ' + (dir === 'up' ? 'green' : 'red')); }
        if (pct > 150) flags.push('SUSPECT: ' + name + ' revenue ' + m[8] + ' (worth a look)');
        const age = (Date.now() - new Date(m[4] + ' ' + m[5] + ', ' + m[6])) / 864e5; if (age > 250 || age < 0) flags.push('SUSPECT: ' + name + ' revenue period ends ' + m[4] + ' ' + m[5] + ', ' + m[6]);
      }
      if (!/Fiscal year ends in [A-Z][a-z]+\./.test(line)) flags.push('SUSPECT: ' + name + ' has no fiscal year end');
      if (!tag || !/^https:\/\/finance\.yahoo\.com\/quote\/[A-Z.\-]+$/.test(tag.href || '')) flags.push('FAIL: ' + name + ' stock link: ' + (tag ? tag.href : 'missing'));
      const by = t => links.find(a => a.textContent.trim() === t), sec = links.filter(a => /sec\.gov/.test(a.href));
      if (sec.length < 2) flags.push('FAIL: ' + name + ' has ' + sec.length + ' SEC links');
      for (const a of sec) if (!/^https:\/\/www\.sec\.gov\/cgi-bin\/browse-edgar\?action=getcompany&CIK=\d{10}&type=(10-K|10-Q|8-K|20-F|40-F|6-K)&/.test(a.href)) flags.push('FAIL: ' + name + ' SEC link: ' + a.href.slice(0, 120));
      for (const t of ['Earnings call', 'News', 'People', 'Jobs']) { const a = by(t);
        if (!a) flags.push('FAIL: ' + name + ' has no "' + t + '" link'); else if (!kwOf(a.href).includes('"' + name + '"')) flags.push('FAIL: ' + name + ' "' + t + '" link does not search the company name: ' + kwOf(a.href)); }
      c.people = by('People') ? kwOf(by('People').href) : ''; c.jobs = by('Jobs') ? kwOf(by('Jobs').href) : '';
      c.links = Object.fromEntries(links.map(a => [a.textContent.trim(), a.href])); if (tag) c.links.stock = tag.href;
    }
    if (BAD.test(box.innerText)) flags.push('FAIL: "' + BAD.exec(box.innerText)[0] + '" is in the SEC section');
    const names = out.map(c => c.name); if (new Set(names).size !== names.length) flags.push('FAIL: a company is listed twice: ' + names.join(', '));
    if (out.length > 5) flags.push('FAIL: ' + out.length + ' companies listed (five is the limit)');
    return out;
  }
  function readChan(app, flags, c) {                // People and Jobs on every row of "Who holds contracts"
    const box = app.getElementById('chan'); if (!box || box.hidden) return null;
    const out = [];
    for (const li of box.querySelectorAll('ol > li')) {
      const who = (li.querySelector('.who') || {}).textContent || '', a = [...li.querySelectorAll('.li a')], p = a.find(x => x.textContent === 'People'), j = a.find(x => x.textContent === 'Jobs');
      const row = { who, people: p ? kwOf(p.href) : '', jobs: j ? kwOf(j.href) : '' }; out.push(row);
      if (!p || !j) { flags.push('FAIL: "' + who + '" has no People or Jobs link'); continue; }
      if (!/^https:\/\/www\.linkedin\.com\/search\/results\/people\/\?keywords=/.test(p.href) || !/^https:\/\/www\.linkedin\.com\/jobs\/search\/\?keywords=/.test(j.href)) flags.push('FAIL: "' + who + '" LinkedIn address looks wrong: ' + p.href.slice(0, 90));
      const short = who.replace(/ (USG|Enterprises|Government Services|Marketing|Holdings)$/i, '');
      if (!row.people.startsWith('"' + short + '"') || !row.jobs.startsWith('"' + short + '"')) flags.push('FAIL: "' + who + '" links search for something else: ' + row.people + ' / ' + row.jobs);
      if (LEGAL.test(who)) flags.push('SUSPECT: "' + who + '" still carries its legal ending, so LinkedIn will find fewer people');
      const inName = t => who.toLowerCase().includes(t.toLowerCase());
      if (c.term && !inName(c.term)) { if (!row.people.toLowerCase().includes('"' + c.term + '"')) flags.push('FAIL: People for "' + who + '" should add ' + c.term + ': ' + row.people);
        if (!row.jobs.toLowerCase().endsWith(' ' + (/\s/.test(c.term) ? '"' + c.term + '"' : c.term))) flags.push('FAIL: Jobs for "' + who + '" should add ' + c.term + ': ' + row.jobs); }
      if (c.peopleTerm) { if (!row.people.includes('"' + c.peopleTerm + '"')) flags.push('FAIL: People for "' + who + '" should add ' + c.peopleTerm + ': ' + row.people);
        if (row.jobs !== '"' + who + '"') flags.push('FAIL: Jobs for "' + who + '" should be the company alone: ' + row.jobs); }
    }
    if (BAD.test(box.innerText)) flags.push('FAIL: "' + BAD.exec(box.innerText)[0] + '" is in "Who holds contracts"');
    return out;
  }
  async function report(app, flags, secShown) {
    const btn = app.getElementById('v-report'); if (!btn || btn.hidden || app.getElementById('market').hidden) return { hidden: true };
    btn.click(); await sleep(1200);
    const dlg = app.getElementById('report'); if (!dlg || !dlg.open) { flags.push('FAIL: the report did not open'); return { opened: false }; }
    const sec = [...dlg.querySelectorAll('#r-body section')].find(s => /What they tell their investors/.test((s.querySelector('h2') || {}).textContent || ''));
    const out = { opened: true, section: !!sec, text: sec ? sec.innerText.replace(/\s+/g, ' ').slice(0, 260) : '' };
    if (secShown && !sec) flags.push('FAIL: the page lists public companies but the report has no investor section');
    if (!secShown && sec) flags.push('FAIL: the report has an investor section but the page does not');
    if (sec) { if (!/Revenue \$/.test(sec.innerText)) flags.push('SUSPECT: the report section has no revenue figure'); if (sec.querySelectorAll('a[href*="sec.gov"]').length < 2) flags.push('FAIL: the report section has no SEC links');
      if (BAD.test(sec.innerText)) flags.push('FAIL: "' + BAD.exec(sec.innerText)[0] + '" is in the report section'); }
    app.getElementById('r-close').click(); await sleep(250);
    return out;
  }
  async function drawer(app, flags) {
    const row = app.querySelector('.rowwrap .row'); if (!row) return null;
    row.click(); await sleep(900);
    const d = app.getElementById('drawer'); if (!d || !d.open) { flags.push('SUSPECT: the award detail panel did not open'); return null; }
    const a = [...d.querySelectorAll('.links a')], p = a.find(x => /People on LinkedIn/.test(x.textContent)), j = a.find(x => /Jobs on LinkedIn/.test(x.textContent));
    if (!p || !j) flags.push('FAIL: the award detail panel has no LinkedIn links'); else if (LEGAL.test(kwOf(p.href))) flags.push('SUSPECT: the award panel searches LinkedIn for the legal name: ' + kwOf(p.href));
    const out = { people: p ? kwOf(p.href) : '', jobs: j ? kwOf(j.href) : '' };
    try { d.close(); } catch (e) {} await sleep(150);
    return out;
  }

  const results = [], samples = {}, t00 = Date.now(), only = window.QB_COMPANY_ONLY;
  console.log('Company check started: ' + (only ? CASES.filter(c => only.test(c.n)).length : CASES.length) + ' searches. Leave both windows alone.');
  for (let i = 0; i < CASES.length; i++) {
    if (only && !only.test(CASES[i].n)) continue;
    const c = CASES[i], flags = [], r = { i: i + 1, name: c.n, url: urlOf(c.q) };
    try {
      try { w.resizeTo(c.narrow ? 420 : 1300, 950); } catch (e) {}
      if (!(await open(r.url))) { flags.push('FAIL: the page did not start'); r.status = 'FAIL'; r.flags = flags; results.push(r); continue; }
      const errs = []; try { w.addEventListener('error', e => errs.push(String(e.message).slice(0, 120))); } catch (e) {}
      const a0 = appOf(), terr = a0 && a0.getElementById('terr'); if (terr && !terr.hidden && a0.getElementById('nav-search')) a0.getElementById('nav-search').click();
      const ok = await settle(30000), app = appOf();
      if (!app) { flags.push('FAIL: the page went away'); r.status = 'FAIL'; r.flags = flags; results.push(r); continue; }
      if (!ok) flags.push('FAIL: still loading after 30 seconds');
      await sleep(400);
      r.awards = app.querySelectorAll('.rowwrap').length; r.width = w.innerWidth;
      const sec = readSec(app, flags), chan = readChan(app, flags, c);
      r.sec = sec && sec.map(x => ({ name: x.name, ticker: x.ticker, why: x.why, line: x.line.slice(0, 120), people: x.people, jobs: x.jobs }));
      r.holders = chan;                                                           // every holder row, so a public company the matcher missed can be spotted by eye
      r.topRecipients = [...new Set([...app.querySelectorAll('.rowwrap .row .who')].map(e => e.firstChild ? e.firstChild.textContent : e.textContent))].slice(0, 12);
      if (sec) {
        const names = sec.map(x => x.name);
        if (c.sec === false && sec.length) flags.push('FAIL: the section should be hidden here but lists ' + names.join(', '));
        if (c.sec !== false && !r.awards) flags.push('SUSPECT: no awards came back, so nothing could be checked');
        for (const h of c.has || []) if (!names.includes(h)) flags.push((r.awards ? 'FAIL' : 'SUSPECT') + ': ' + h + ' should be listed; saw ' + (names.join(', ') || 'nothing'));
        for (const x of c.not || []) if (names.includes(x)) flags.push('FAIL: ' + x + ' should not be listed on its own');
        for (const [k, re] of Object.entries(c.why || {})) { const x = sec.find(y => y.name === k); if (x && !re.test(x.why)) flags.push('FAIL: ' + k + ' should say ' + re + ' beside it; says "' + x.why + '"'); }
        if (c.solo && sec.length > 1) flags.push('SUSPECT: a one-company view lists ' + sec.length + ' companies: ' + names.join(', '));
        for (const x of sec) if (x.links && !samples[x.name]) samples[x.name] = x.links;
      }
      if (c.solo && chan) flags.push('NOTE: "Who holds contracts" shows on a one-company view');
      if (!c.solo && c.sec !== false && r.awards >= 3 && !chan && c.q.kw) flags.push('SUSPECT: "Who holds contracts" is hidden with ' + r.awards + ' awards');
      if (w.document.documentElement.scrollWidth > w.innerWidth + 1) flags.push('FAIL: the page scrolls sideways at ' + w.innerWidth + 'px');
      for (const id of ['sec', 'chan']) { const b = app.getElementById(id); if (b && !b.hidden && b.scrollWidth > b.clientWidth + 1) flags.push('FAIL: the ' + id + ' box overflows sideways at ' + w.innerWidth + 'px'); }
      if (errs.length) flags.push('FAIL: script error: ' + errs[0]);
      if (c.rep) r.report = await report(app, flags, !!(sec && sec.length));
      if (c.drawer) r.drawer = await drawer(app, flags);
    } catch (e) { flags.push('FAIL: the check itself hit an error on this case: ' + String(e && e.message || e).slice(0, 160)); }
    r.flags = flags; r.status = flags.some(f => /^FAIL/.test(f)) ? 'FAIL' : flags.some(f => /^SUSPECT/.test(f)) ? 'SUSPECT' : 'OK';
    results.push(r);
    console.log((i + 1) + '/' + CASES.length + ' ' + r.status + '  ' + c.n + (flags.length ? '  >>  ' + flags.join(' | ') : ''));
    await sleep(600);
  }
  for (const [k, v] of keep) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  try { w.close(); } catch (e) {}

  const count = s => results.filter(r => r.status === s).length;
  const summary = { ran: results.length, minutes: Math.round((Date.now() - t00) / 6000) / 10, OK: count('OK'), SUSPECT: count('SUSPECT'), FAIL: count('FAIL'), at: new Date().toISOString(), page: BASE };
  console.table(results.map(r => ({ '#': r.i, search: r.name, status: r.status, awards: r.awards, companies: (r.sec || []).map(x => x.name).join(', '), flags: (r.flags || []).join(' | ').slice(0, 160) })));
  window.QB_COMPANY = JSON.stringify({ summary, results });
  const first = Object.entries(samples)[0];
  if (first) { const [co, l] = first; console.log('Six links to click yourself for ' + co + ' (the script cannot follow them). Each should land on the right company:\n' +
    ['10-K annual report', '8-K news and earnings', 'stock', 'News', 'People', 'Jobs'].filter(k => l[k]).map(k => '  ' + k + ': ' + l[k]).join('\n')); }
  console.log('COMPANY CHECK DONE: ' + JSON.stringify(summary) + '\nNow type copy(window.QB_COMPANY) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
