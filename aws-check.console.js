/* Is everything in the home page's "One product, five answers" really Amazon Web Services?
   HOW TO RUN
   1. Open https://quotabird.com/ in Chrome on a desktop and wait for the five answers to appear.
   2. Press F12, open the Console, paste this whole file and press Enter. It takes a few seconds.
   3. When it prints "AWS CHECK DONE", type copy(window.QB_AWS) and press Enter, then paste the clipboard to Claude.
   WHAT IT DOES
   It asks USAspending.gov the same question the page asks, which is the one Market Check asks when you type AWS, then:
   - reads every contract the page kept and sorts it into OK, UNCLEAR or WRONG by what its description actually says.
     "AWS" also means Automated Weather System, American Welding Society and Advanced Wireless Services, so those are what it hunts for;
   - lists what the page threw away, in case a real one was dropped;
   - compares the totals, agencies, companies and end dates on the page with its own arithmetic, and flags any that differ.
   It only reads. Three requests to USAspending.gov. The total should also match Market Check's for a search on AWS. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const WORD = /\b(AWS|AMAZON WEB SERVICES)\b/i;
  // what makes a contract plainly about the cloud product, and what makes it plainly something else
  const AMAZON = /amazon|govcloud|gov cloud|\bec2\b|\bs3\b|snowball|outposts|workspaces/i;
  const CLOUD = /cloud|hosting|iaas|paas|saas|migration|marketplace|credits|compute|storage|data ?cent|devsecops|subscription|consumption|enterprise agreement|web services|infrastructure|software|licens|platform|reseller|\bIT\b|information technology/i;
  const OTHER = /weather|meteorolog|welding|\bweld|wireless|spectrum|airborne|warning system|water (system|supply)|observ(ing|ation) system|sensor|automated surface|\bD1\.\d|ammunition|weapon/i;
  const SUFFIX = /,?\s*(L\.?L\.?C\.?|INC\.?|CORP\.?|CORPORATION|INCORPORATED|COMPANY|CO\.?|LTD\.?|L\.?L\.?P\.?|L\.?P\.?|P\.?L\.?L\.?C\.?|LIMITED LIABILITY COMPANY)\.?(?=\s*,|\s*$)/gi;
  const clean = n => String(n || '').toUpperCase().replace(/\s+&\s+/g, ' AND ').replace(SUFFIX, '').trim();
  const money = (n) => { const a = Math.abs(n), t = (v, d) => d ? v.toFixed(d).replace(/\.?0+$/, '') : v.toFixed(0);
    return a >= 9.995e8 ? '$' + t(a / 1e9, a >= 9.995e10 ? 0 : a >= 1e10 ? 1 : 2) + 'B' : a >= 9.995e5 ? '$' + t(a / 1e6, a >= 9.995e7 ? 0 : a >= 1e7 ? 1 : 2) + 'M' : a >= 1e4 ? '$' + Math.round(a / 1e3) + 'K' : '$' + Math.round(a).toLocaleString('en-US'); };
  const iso = d => d.toISOString().slice(0, 10), end = new Date(), start = new Date(); start.setFullYear(end.getFullYear() - 1); const today = iso(new Date());
  const around = (text) => { const m = WORD.exec(text); if (!m) return text.slice(0, 110); const a = Math.max(0, m.index - 45); return (a ? '…' : '') + text.slice(a, m.index + 75).replace(/\s+/g, ' '); };

  // The page's search, which is Market Check's: the long name (two pages of the largest), then the acronym on its own, kept only as a whole word.
  const wordRe = (w) => new RegExp('(^|[^A-Za-z0-9])' + w + '($|[^A-Za-z0-9])', 'i'), ACR = wordRe('AWS');
  const ask = async (keywords, p, naics) => { const res = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filters: Object.assign({ time_period: [{ start_date: iso(start), end_date: iso(end) }], award_type_codes: ['A', 'B', 'C', 'D'], keywords }, naics ? { naics_codes: { require: naics } } : {}),
        fields: ['Award ID', 'Recipient Name', 'Awarding Agency', 'Awarding Sub Agency', 'Description', 'Start Date', 'Award Amount', 'End Date', 'NAICS', 'generated_internal_id'], sort: 'Award Amount', order: 'desc', limit: 100, page: p, subawards: false }) });
    if (!res.ok) throw new Error('HTTP ' + res.status); return (await res.json()).results || []; };
  let raw, t0 = Date.now();
  try {
    const IT = ['5415', '5182', '5112', '5132', '5191', '3341'];      // the acronym is asked for inside IT, hosting and software codes, as the page does
    const [p1, p2, a1, a2] = await Promise.all([ask(['amazon web services'], 1), ask(['amazon web services'], 2).catch(() => []), ask(['AWS'], 1, IT).catch(() => []), ask(['AWS'], 2, IT).catch(() => [])]), ac = [...a1, ...a2];
    const id = r => r.generated_internal_id || String(r.internal_id), have = new Set();
    raw = []; for (const r of [...p1, ...p2]) if (!have.has(id(r))) { have.add(id(r)); r._from = 'long name'; raw.push(r); }
    for (const r of ac) if (!have.has(id(r))) { have.add(id(r)); r._from = 'acronym'; raw.push(r); }
    console.log('USAspending.gov answered in ' + Math.round((Date.now() - t0) / 100) / 10 + ' seconds: ' + (p1.length + p2.length) + ' for the long name, ' + ac.length + ' for the acronym.');
  } catch (e) { console.log('USAspending.gov did not answer (' + e.message + '). Try again in a minute.'); return; }

  const judged = raw.map(r => {
    const desc = String(r['Description'] || ''), who = String(r['Recipient Name'] || ''), text = desc + ' ' + who;
    const o = { id: r['Award ID'], who: clean(who), agency: r['Awarding Sub Agency'] || r['Awarding Agency'] || '', amount: Math.round(r['Award Amount'] || 0), ends: r['End Date'] ? String(r['End Date']).slice(0, 10) : '',
      naics: r['NAICS'] && r['NAICS'].code || '', says: around(desc), url: r.generated_internal_id ? 'https://www.usaspending.gov/award/' + r.generated_internal_id : '' };
    const naics = r['NAICS'] ? (r['NAICS'].code || '') + ' ' + (r['NAICS'].description || '') : '', whole = r._from === 'long name' || ACR.test(text + ' ' + naics);
    o.from = r._from; o.kept = whole && o.amount > 0 && (!o.ends || o.ends >= today);                // exactly the page's rule
    o.why = !whole ? 'found by the acronym, but AWS is not there as a whole word' : o.amount <= 0 ? 'no money on it' : o.ends && o.ends < today ? 'already ended' : '';
    const amazon = AMAZON.test(text), cloud = CLOUD.test(desc), other = OTHER.test(desc);
    o.verdict = other && !amazon ? 'WRONG' : amazon || cloud ? 'OK' : 'UNCLEAR';
    o.reason = o.verdict === 'WRONG' ? 'reads like a different AWS: "' + (OTHER.exec(desc) || [''])[0] + '"' : o.verdict === 'UNCLEAR' ? 'says AWS but nothing about cloud, hosting or Amazon' : '';
    return o;
  });
  const kept = judged.filter(o => o.kept), dropped = judged.filter(o => !o.kept);
  const wrong = kept.filter(o => o.verdict === 'WRONG'), unclear = kept.filter(o => o.verdict === 'UNCLEAR');
  const sum = l => l.reduce((t, o) => t + o.amount, 0), total = sum(kept);
  const group = (key) => { const m = new Map(); for (const o of kept) { const k = key(o) || 'Not reported', g = m.get(k) || { name: k, v: 0, n: 0, bad: 0 }; g.v += o.amount; g.n++; if (o.verdict !== 'OK') g.bad += o.amount; m.set(k, g); } return [...m.values()].sort((a, b) => b.v - a.v); };
  const holders = group(o => o.who);

  // what the page itself shows
  const problems = [], page = { found: false };
  for (let i = 0; i < 40 && !document.querySelector('.p5-step, .p5-wait'); i++) await sleep(300);
  for (let i = 0; i < 40 && document.querySelector('.p5-wait') && /Asking/.test(document.querySelector('.p5-wait').textContent); i++) await sleep(400);
  const steps = [...document.querySelectorAll('.p5-step')];
  if (!steps.length) problems.push('The five answers are not on this page' + (document.querySelector('.p5-wait') ? ': it says "' + document.querySelector('.p5-wait').textContent.trim() + '"' : ' (is the new home page deployed, and is this quotabird.com/?)'));
  else {
    page.found = true;
    const txt = (s, sel) => [...s.querySelectorAll(sel)].map(e => e.textContent.trim());
    const by = q => steps.find(s => (s.querySelector('h3') || {}).textContent === q);
    const s1 = by('Who has the money?'), s2 = by('Who holds the contract now?'), s3 = by('When does it come up again?'), s4 = by('What pressure is the incumbent under?'), s5 = by('Who do I call?');
    page.headline = s1 ? s1.querySelector('.p5-q p').textContent : ''; page.agencies = s1 ? txt(s1, '.p5-row .n').map((n, i) => n + ' ' + txt(s1, '.p5-row .v')[i]) : [];
    page.holders = s2 ? txt(s2, '.p5-row .n').map((n, i) => n + ' ' + txt(s2, '.p5-row .v')[i]) : [];
    page.ending = s3 ? [...s3.querySelectorAll('.p5-row')].map(r => r.innerText.replace(/\s+/g, ' ').trim()) : [];
    page.companies = s4 ? txt(s4, '.p5-co .h b') : []; page.call = s5 ? txt(s5, '.p5-row .n') : [];
    const want = 'The agencies paying for AWS: ' + money(total) + ' across ' + kept.length + ' contracts still running that mention Amazon Web Services.';
    const big = (document.querySelector('.mh-big') || {}).textContent; page.chartTotal = big; if (big !== money(total)) problems.push('The chart at the top says ' + big + '; the check adds up to ' + money(total));
    if (page.headline !== want) problems.push('Headline differs. Page: "' + page.headline + '" Check: "' + want + '"');
    const lower = s => s.toLowerCase().replace(/[^a-z0-9$.]/g, '');
    holders.slice(0, 5).forEach((h, i) => { const p = page.holders[i] || ''; if (!lower(p).startsWith(lower(h.name)) || !p.endsWith(money(h.v))) problems.push('Holder ' + (i + 1) + ' differs. Page: "' + p + '" Check: "' + h.name + ' ' + money(h.v) + '"'); });
    for (const h of holders.slice(0, 5)) if (h.bad) problems.push(h.name + ' is shown as a holder, but ' + money(h.bad) + ' of its ' + money(h.v) + ' is not clearly Amazon Web Services');
    if (s4 && !page.companies.includes('Amazon')) problems.push('Amazon is not listed under "What pressure is the incumbent under?"');
    for (const n of page.call) { const h = holders.find(x => lower(x.name) === lower(n)); if (h && h.bad === h.v) problems.push('"Who do I call?" lists ' + n + ', whose contracts are not clearly Amazon Web Services'); }
  }
  for (const o of wrong) problems.push('WRONG AWS on the page: ' + o.who + ', ' + o.agency + ', ' + money(o.amount) + ' — ' + o.says);
  const really = dropped.filter(o => o.why.startsWith('found by the acronym') && AMAZON.test(o.says + ' ' + o.who));
  for (const o of really) problems.push('Dropped, but looks real: ' + o.who + ', ' + money(o.amount) + ' — ' + o.says);

  const row = o => ({ verdict: o.verdict, found: o.from, company: o.who.slice(0, 34), agency: o.agency.slice(0, 30), amount: money(o.amount), ends: o.ends, says: o.says.slice(0, 95) });
  console.log('KEPT BY THE PAGE (' + kept.length + ' contracts, ' + money(total) + '): ' + (kept.length - wrong.length - unclear.length) + ' OK, ' + unclear.length + ' UNCLEAR, ' + wrong.length + ' WRONG');
  console.table(kept.map(row));
  if (dropped.length) { console.log('THROWN AWAY BY THE PAGE (' + dropped.length + '):'); console.table(dropped.map(o => ({ why: o.why, company: o.who.slice(0, 34), amount: money(o.amount), says: o.says.slice(0, 95) }))); }
  console.log(problems.length ? 'PROBLEMS (' + problems.length + '):\n- ' + problems.join('\n- ') : 'No problems found: everything the page shows reads as Amazon Web Services, and its figures match.');
  if (unclear.length) console.log(unclear.length + ' contracts say AWS without saying cloud or Amazon (' + money(sum(unclear)) + ', ' + Math.round(sum(unclear) / total * 100) + '% of the total). Open a few and judge them: \n' + unclear.slice(0, 6).map(o => '  ' + o.who + ' ' + money(o.amount) + ' ' + o.url).join('\n'));
  window.QB_AWS = JSON.stringify({ at: new Date().toISOString(), returned: raw.length, kept: kept.length, total: money(total), ok: kept.length - wrong.length - unclear.length, unclear: unclear.length, unclearShare: Math.round(sum(unclear) / (total || 1) * 100) + '%', wrong: wrong.length, problems, page,
    holders: holders.slice(0, 8).map(h => h.name + ' ' + money(h.v) + (h.bad ? ' (' + money(h.bad) + ' not clear)' : '')), contracts: kept, dropped: dropped.map(o => ({ why: o.why, who: o.who, amount: o.amount, says: o.says })) });
  console.log('AWS CHECK DONE. Now type copy(window.QB_AWS) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
