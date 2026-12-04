/* Is the Army's AWS money hiding inside system integrators' contracts (SAIC, GDIT and the like)?
   HOW TO RUN
   1. Open https://quotabird.com/market/ (or any page) in Chrome on a desktop.
   2. Press F12, open the Console, paste this whole file and press Enter. It takes about 20 seconds.
   3. When it prints "SI CHECK DONE", type copy(window.QB_SI) and press Enter, then paste the clipboard to Claude.
   WHAT IT LOOKS FOR
   1. Subcontracts where Amazon Web Services is the subcontractor: which primes pay AWS, under which agency's contracts.
      Looked at over the past 12 months and the past 3 years, for every agency and for the Army alone.
   2. The Army's own cloud contracts held by integrators, whatever cloud they use: the contracts where AWS could be inside
      without being named. Listed with their descriptions so you can say which ones you know are AWS.
   Primes only report some subcontracts, and a reseller buying cloud capacity often isn't reported as one, so part 1 is a floor.
   It asks USAspending.gov directly, about 12 requests, spaced out. It only reads. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const iso = d => d.toISOString().slice(0, 10), today = iso(new Date());
  const since = (years) => { const s = new Date(); s.setFullYear(s.getFullYear() - years); return [{ start_date: iso(s), end_date: today }]; };
  const money = (n) => { const a = Math.abs(n), t = (v, d) => d ? v.toFixed(d).replace(/\.?0+$/, '') : v.toFixed(0);
    return a >= 9.995e8 ? '$' + t(a / 1e9, 2) + 'B' : a >= 9.995e5 ? '$' + t(a / 1e6, a >= 9.995e7 ? 0 : a >= 1e7 ? 1 : 2) + 'M' : a >= 1e4 ? '$' + Math.round(a / 1e3) + 'K' : '$' + Math.round(a); };
  const ARMY = [{ type: 'awarding', tier: 'subtier', name: 'Department of the Army', toptier_name: 'Department of Defense' }];
  const SUB = ['Sub-Award ID', 'Sub-Awardee Name', 'Sub-Award Date', 'Sub-Award Amount', 'Sub-Award Description', 'Awarding Agency', 'Awarding Sub Agency', 'Prime Award ID', 'Prime Recipient Name', 'prime_award_generated_internal_id'];
  const PRIME = ['Award ID', 'Recipient Name', 'Awarding Agency', 'Awarding Sub Agency', 'Description', 'Award Amount', 'End Date', 'NAICS', 'generated_internal_id'];
  const ask = async (filters, sub, p) => { const res = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filters: Object.assign({ award_type_codes: ['A', 'B', 'C', 'D'] }, filters), fields: sub ? SUB : PRIME, sort: sub ? 'Sub-Award Amount' : 'Award Amount', order: 'desc', limit: 100, page: p, subawards: sub }) });
    if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + (await res.text()).slice(0, 160));
    const j = await res.json(); await sleep(250); return { rows: j.results || [], more: !!(j.page_metadata && j.page_metadata.hasNext) }; };
  const pages = async (filters, sub, n) => { const out = []; let more = false; for (let p = 1; p <= n; p++) { const r = await ask(filters, sub, p); out.push(...r.rows); more = r.more; if (!r.more) break; } return { rows: out, more }; };
  const AWS = /amazon web services|^aws\b|\baws,? (inc|llc)/i;
  const out = { at: new Date().toISOString() };
  const run = async (name, fn) => { try { await fn(); } catch (e) { out[name] = 'FAILED: ' + String(e.message || e).slice(0, 200); console.log(name + ' failed: ' + e.message); } };
  const tally = (rows, key, amt) => { const m = {}; for (const r of rows) { const k = key(r) || 'Not reported'; m[k] = m[k] || { v: 0, n: 0 }; m[k].v += +r[amt] || 0; m[k].n++; } return Object.entries(m).sort((a, b) => b[1].v - a[1].v).map(([k, o]) => k + ' ' + money(o.v) + ' (' + o.n + ')'); };
  const subLine = r => ({ prime: String(r['Prime Recipient Name'] || '').slice(0, 34), sub: String(r['Sub-Awardee Name'] || '').slice(0, 26), agency: String(r['Awarding Sub Agency'] || r['Awarding Agency'] || '').slice(0, 28), amount: money(+r['Sub-Award Amount'] || 0), date: String(r['Sub-Award Date'] || '').slice(0, 10), says: String(r['Sub-Award Description'] || '').replace(/\s+/g, ' ').slice(0, 70), primeAward: r['Prime Award ID'] });

  // 1. AWS as the subcontractor
  for (const [label, years] of [['past_12_months', 1], ['past_3_years', 3]]) for (const [who, ag] of [['all_agencies', null], ['army', ARMY]]) {
    const name = 'subs_to_AWS_' + label + '_' + who;
    await run(name, async () => {
      const f = { time_period: since(years), keywords: ['amazon web services'] }; if (ag) f.agencies = ag;
      const got = await pages(f, true, 2), toAws = got.rows.filter(r => AWS.test(r['Sub-Awardee Name'] || '') && (+r['Sub-Award Amount'] || 0) > 0), mention = got.rows.length - toAws.length;
      const sum = toAws.reduce((t, r) => t + (+r['Sub-Award Amount'] || 0), 0);
      out[name] = { returned: got.rows.length, moreBeyondTwoPages: got.more, paidToAWS: { subcontracts: toAws.length, total: money(sum) }, onlyMentionAWS: mention,
        byPrime: tally(toAws, r => r['Prime Recipient Name'], 'Sub-Award Amount').slice(0, 15), byAgency: tally(toAws, r => r['Awarding Sub Agency'] || r['Awarding Agency'], 'Sub-Award Amount').slice(0, 15),
        largest: toAws.slice(0, who === 'army' ? 30 : 15).map(subLine), othersThatMentionIt: got.rows.filter(r => !toAws.includes(r)).slice(0, 8).map(subLine) };
      console.log('1. Subcontracts paid to AWS, ' + label.replace(/_/g, ' ') + ', ' + who.replace(/_/g, ' ') + ': ' + toAws.length + ' worth ' + money(sum) + (toAws.length ? '. Top primes: ' + out[name].byPrime.slice(0, 4).join('; ') : ''));
      if (who === 'army' && toAws.length) console.table(toAws.slice(0, 20).map(subLine));
    });
  }

  // 2. the Army's cloud contracts held by integrators, AWS named or not
  await run('army_cloud_contracts', async () => {
    const got = await pages({ time_period: since(1), keywords: ['cloud', 'cARMY', 'hosting'], agencies: ARMY }, false, 2);
    const act = got.rows.filter(r => r['Award Amount'] > 0 && (!r['End Date'] || String(r['End Date']).slice(0, 10) >= today));
    const real = act.filter(r => /cloud|carmy|hosting/i.test(r['Description'] || '')), named = real.filter(r => /amazon web service|(^|[^A-Za-z0-9])AWS($|[^A-Za-z0-9])/i.test((r['Description'] || '') + ' ' + (r['Recipient Name'] || '')));
    const line = r => ({ company: String(r['Recipient Name'] || '').slice(0, 36), amount: money(r['Award Amount']), ends: String(r['End Date'] || '').slice(0, 10), namesAWS: named.includes(r) ? 'yes' : '', says: String(r['Description'] || '').replace(/\s+/g, ' ').slice(0, 110), id: r['Award ID'] });
    const sum = l => l.reduce((t, r) => t + r['Award Amount'], 0);
    out.army_cloud_contracts = { returned: got.rows.length, stillRunning: act.length, sayCloudOrHosting: real.length, total: money(sum(real)), ofWhichNameAWS: { contracts: named.length, total: money(sum(named)) },
      byCompany: tally(real, r => r['Recipient Name'], 'Award Amount').slice(0, 20), largest: real.slice(0, 40).map(line) };
    console.log('2. Army contracts still running that say cloud or hosting: ' + real.length + ' worth ' + money(sum(real)) + '. Only ' + named.length + ' (' + money(sum(named)) + ') name AWS. The 40 largest:');
    console.table(real.slice(0, 40).map(line));
  });

  window.QB_SI = JSON.stringify(out);
  console.log('SI CHECK DONE. Now type copy(window.QB_SI) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
