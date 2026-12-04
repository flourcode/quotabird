/* Live check of three changes to Market Check: (1) "Primes that pay" the maker, (2) the acronym fix, (3) grouping by who pays.
   Run it after the site update is deployed.
   HOW TO RUN
   1. Open https://quotabird.com/market/?kw=AWS in Chrome on a desktop and wait for the chart.
   2. Press F12, open the Console, paste this whole file and press Enter. It takes about 15 seconds.
   3. When it prints "CHANGES CHECK DONE", type copy(window.QB_CHANGES) and press Enter, then paste the clipboard to Claude.
   WHAT IT DOES
   It asks USAspending.gov the same questions the page asks, does the arithmetic itself, and compares with what the page shows:
   the total and number of contracts; each agency's figure in the chart, counted by who pays; the contracts the acronym fix
   brought in; and the primes card. It also measures how many contracts have no payer on record (those fall back to the signer)
   and confirms the agency filter now asks for who pays. About 9 requests. It only reads. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const host = document.getElementById('market-app'), app = host && host.shadowRoot;
  if (!app) { console.log('Open https://quotabird.com/market/?kw=AWS first, wait for the chart, then paste this again.'); return; }
  const iso = d => d.toISOString().slice(0, 10), end = new Date(), start = new Date(); start.setFullYear(end.getFullYear() - 1); const today = iso(new Date());
  const money = (n) => { const a = Math.abs(n), t = (v, d) => d ? v.toFixed(d).replace(/\.?0+$/, '') : v.toFixed(0);
    return a >= 9.995e8 ? '$' + t(a / 1e9, a >= 9.995e10 ? 0 : a >= 1e10 ? 1 : 2) + 'B' : a >= 9.995e5 ? '$' + t(a / 1e6, a >= 9.995e7 ? 0 : a >= 1e7 ? 1 : 2) + 'M' : a >= 1e4 ? '$' + Math.round(a / 1e3) + 'K' : '$' + Math.round(a).toLocaleString('en-US'); };
  const IT = ['5415', '5182', '5112', '5132', '5191', '3341'], ACR = /(^|[^A-Za-z0-9])AWS($|[^A-Za-z0-9])/i;
  const FIELDS = ['Award ID', 'Recipient Name', 'Awarding Agency', 'Awarding Sub Agency', 'Funding Agency', 'Funding Sub Agency', 'Awarding Office', 'Description', 'Award Amount', 'End Date', 'NAICS', 'generated_internal_id'];
  const SUB = ['Sub-Award ID', 'Sub-Awardee Name', 'Sub-Award Date', 'Sub-Award Amount', 'Awarding Agency', 'Awarding Sub Agency', 'Prime Award ID', 'Prime Recipient Name'];
  const ask = async (filters, p, sub) => { const res = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filters: Object.assign({ time_period: [{ start_date: iso(start), end_date: iso(end) }], award_type_codes: ['A', 'B', 'C', 'D'] }, filters), fields: sub ? SUB : FIELDS, sort: sub ? 'Sub-Award Amount' : 'Award Amount', order: 'desc', limit: 100, page: p, subawards: !!sub }) });
    if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + (await res.text()).slice(0, 140)); const j = await res.json(); await sleep(200); return { rows: j.results || [], more: !!(j.page_metadata && j.page_metadata.hasNext) }; };
  const pages = async (filters, n, sub) => { const out = []; let more = false; for (let p = 1; p <= n; p++) { const r = await ask(filters, p, sub); out.push(...r.rows); more = r.more; if (!r.more) break; } return { rows: out, more }; };
  const id = r => r.generated_internal_id || String(r.internal_id);
  const hay = r => [r['Description'] || '', r['Recipient Name'] || '', r['NAICS'] ? (r['NAICS'].code || '') + ' ' + (r['NAICS'].description || '') : ''].join(' ');
  const payer = r => { const fa = r['Funding Agency'] || '', top = fa || r['Awarding Agency'] || '', sub = fa ? r['Funding Sub Agency'] || '' : r['Awarding Sub Agency'] || ''; return /defense/i.test(top) && sub ? sub : top; };
  const signer = r => { const top = r['Awarding Agency'] || '', sub = r['Awarding Sub Agency'] || ''; return /defense/i.test(top) && sub ? sub : top; };
  const sum = l => l.reduce((t, r) => t + (r['Award Amount'] || 0), 0);
  const tally = (rows, key) => { const m = {}; for (const r of rows) { const k = key(r) || 'Not reported'; m[k] = (m[k] || 0) + (r['Award Amount'] || 0); } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const out = { at: new Date().toISOString(), url: location.href }, problems = [];
  const text = sel => { const e = app.querySelector(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };

  // wait for the page to finish
  for (let i = 0; i < 60 && (app.querySelector('.skel') || !app.querySelectorAll('.rowwrap').length); i++) await sleep(400);
  await sleep(2500);                                                  // the primes card arrives a moment after the chart
  const flow = [...app.querySelectorAll('#v-chart svg text')].map(t => t.textContent.trim()).filter(Boolean), chart = {};
  for (let i = 0; i < flow.length - 1; i++) if (/^\$[\d.,]+[KMB]?$/.test(flow[i + 1]) && !/^\$/.test(flow[i])) chart[flow[i].replace(/…$/, '')] = flow[i + 1];
  const primesBox = app.getElementById('primes');
  out.page = { total: text('#v-total'), contractsListed: app.querySelectorAll('.rowwrap').length, sub: text('#v-sub').slice(0, 200), saysWhoPays: /pays for it/.test(text('#v-note')), chart,
    primes: primesBox && !primesBox.hidden ? primesBox.innerText.replace(/\n+/g, ' | ').slice(0, 900) : (primesBox ? 'hidden' : 'this build has no primes card') };
  if (!primesBox) problems.push('This build has no "Primes that pay" card: is the update deployed?');
  if (!out.page.saysWhoPays) problems.push('The note under the chart does not say contracts are counted by who pays: the payer change may not be live.');
  if (!/[?&]kw=AWS/i.test(location.search) || /[?&](agency|office)=/.test(location.search)) problems.push('This was run on ' + location.search + ', not a plain AWS search, so the comparisons below may not line up.');

  try {
    // the page's own search: the long name (two pages), then the acronym inside IT codes (two pages), whole word only
    const l = await pages({ keywords: ['amazon web services'] }, 2), a = await pages({ keywords: ['AWS'], naics_codes: { require: IT } }, 2);
    const have = new Set(), all = []; for (const r of l.rows) if (!have.has(id(r))) { have.add(id(r)); all.push(r); }
    const added = []; for (const r of a.rows) if (!have.has(id(r)) && ACR.test(hay(r))) { have.add(id(r)); all.push(r); added.push(r); }
    const act = all.filter(r => !r['End Date'] || String(r['End Date']).slice(0, 10) >= today), addedAct = added.filter(r => act.includes(r));
    const byPayer = tally(act, payer), bySigner = tally(act, signer), noPayer = act.filter(r => !r['Funding Agency']), differs = act.filter(r => r['Funding Agency'] && payer(r) !== signer(r));
    out.check = { contracts: act.length, total: money(sum(act)), acronymFix: { returned: a.rows.length, wholeWord: a.rows.filter(r => ACR.test(hay(r))).length, added: addedAct.length, addedTotal: money(sum(addedAct)), list: addedAct.map(r => (r['Recipient Name'] || '') + ' ' + money(r['Award Amount']) + ' ' + payer(r) + ': ' + String(r['Description'] || '').slice(0, 60)) },
      byPayer: byPayer.slice(0, 10).map(([k, v]) => k + ' ' + money(v)), bySigner: bySigner.slice(0, 10).map(([k, v]) => k + ' ' + money(v)),
      noPayerOnRecord: { contracts: noPayer.length, total: money(sum(noPayer)), share: Math.round(sum(noPayer) / (sum(act) || 1) * 1000) / 10 + '%' }, payerIsNotSigner: { contracts: differs.length, total: money(sum(differs)) } };
    if (out.page.total !== money(sum(act))) problems.push('Total differs. Page: ' + out.page.total + '. Check: ' + money(sum(act)) + ' across ' + act.length + ' contracts.');
    const want = byPayer.slice(0, 6), names = Object.keys(chart);
    for (const [name, v] of want) { const k = names.find(n => name.startsWith(n) || n.startsWith(name)); if (!k) problems.push('The chart has no block for ' + name + ' (' + money(v) + ' by who pays).'); else if (chart[k] !== money(v)) problems.push(name + ': the chart says ' + chart[k] + ', by who pays it should be ' + money(v) + '.'); }
    if (!addedAct.length) problems.push('The acronym fix added nothing in this run (it added 2 contracts, $58.5M, when measured earlier).');
    else for (const r of addedAct.slice(0, 3)) { const nm = String(r['Recipient Name'] || '').split(/[ ,]/)[0].toLowerCase(); if (![...app.querySelectorAll('.rowwrap .who')].some(e => e.textContent.toLowerCase().includes(nm))) problems.push('A contract the acronym fix should bring in is not listed on the page: ' + r['Recipient Name'] + ' ' + money(r['Award Amount']) + ' (it may be below the rows shown; check "Show more").'); }

    // the agency filter asks for who pays
    const navy = { tier: 'subtier', name: 'Department of the Navy', toptier_name: 'Department of Defense' };
    const paid = await ask({ keywords: ['amazon web services'], agencies: [Object.assign({ type: 'funding' }, navy)] }, 1), signed = await ask({ keywords: ['amazon web services'], agencies: [Object.assign({ type: 'awarding' }, navy)] }, 1);
    const wrongPayer = paid.rows.filter(r => r['Funding Sub Agency'] !== 'Department of the Navy');
    out.navy = { paidByNavy: paid.rows.length + ' contracts, ' + money(sum(paid.rows)), signedByNavy: signed.rows.length + ' contracts, ' + money(sum(signed.rows)), paidByNavyButSignedElsewhere: paid.rows.filter(r => r['Awarding Sub Agency'] !== 'Department of the Navy').length, rowsWithAnotherPayer: wrongPayer.length };
    if (wrongPayer.length) problems.push('USAspending returned ' + wrongPayer.length + ' contracts for "paid by the Navy" whose payer is someone else.');

    // primes that pay Amazon Web Services
    const s = await pages({ keywords: ['amazon web services', 'amazon'] }, 2, true), seen = new Set(), m = {}; let total = 0, n = 0;
    for (const r of s.rows) { const amt = +r['Sub-Award Amount'] || 0, sn = String(r['Sub-Awardee Name'] || '').toLowerCase(), pn = r['Prime Recipient Name'] || '';
      if (!(amt > 0) || !pn || !sn.includes('amazon web services')) continue;
      const k = [r['Prime Award ID'], sn, amt, String(r['Sub-Award Date'] || '').slice(0, 10)].join('|'); if (seen.has(k)) continue; seen.add(k);
      total += amt; n++; m[pn] = (m[pn] || 0) + amt; }
    const top = Object.entries(m).sort((x, y) => y[1] - x[1]);
    out.primes = { subcontracts: n, total: money(total), primes: top.length, returned: s.rows.length, duplicatesDropped: s.rows.filter(r => String(r['Sub-Awardee Name'] || '').toLowerCase().includes('amazon web services') && (+r['Sub-Award Amount'] || 0) > 0).length - n, top: top.slice(0, 8).map(([k, v]) => k + ' ' + money(v)) };
    if (n >= 2) { const p = String(out.page.primes);
      if (p === 'hidden') problems.push('The primes card is hidden, but the check finds ' + n + ' subcontracts to Amazon Web Services worth ' + money(total) + '.');
      else { if (!p.includes(money(total) + ' in ' + n + ' subcontracts')) problems.push('Primes card figure differs. Check: ' + money(total) + ' in ' + n + ' subcontracts. Page: ' + p.slice(0, 160));
        if (top[0] && !p.includes(money(top[0][1]))) problems.push('The top prime (' + top[0][0] + ' ' + money(top[0][1]) + ') does not show that figure on the page.'); } }
  } catch (e) { problems.push('The check itself failed: ' + String(e.message || e).slice(0, 200)); }

  out.problems = problems;
  console.log('Page: ' + out.page.total + ', ' + out.page.contractsListed + ' contracts listed.' + (out.check ? ' Check: ' + out.check.total + ', ' + out.check.contracts + ' contracts. Acronym fix added ' + out.check.acronymFix.added + ' (' + out.check.acronymFix.addedTotal + '). No payer on record: ' + out.check.noPayerOnRecord.contracts + ' (' + out.check.noPayerOnRecord.share + ').' : ''));
  if (out.check) { console.log('By who pays:  ' + out.check.byPayer.slice(0, 6).join('; ')); console.log('By who signed: ' + out.check.bySigner.slice(0, 6).join('; ')); }
  if (out.primes) console.log('Primes that pay AWS: ' + out.primes.total + ' in ' + out.primes.subcontracts + ' subcontracts. ' + out.primes.top.slice(0, 4).join('; '));
  console.log(problems.length ? 'PROBLEMS (' + problems.length + '):\n- ' + problems.join('\n- ') : 'No problems found: the page matches the check on all three changes.');
  window.QB_CHANGES = JSON.stringify(out);
  console.log('CHANGES CHECK DONE. Now type copy(window.QB_CHANGES) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
