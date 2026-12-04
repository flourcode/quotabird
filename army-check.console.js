/* Why does the Army show so few AWS contracts? Measures three possible causes before anything is changed.
   HOW TO RUN
   1. Open https://quotabird.com/market/ (or any page) in Chrome on a desktop.
   2. Press F12, open the Console, paste this whole file and press Enter. It takes about 20 seconds.
   3. When it prints "ARMY CHECK DONE", type copy(window.QB_ARMY) and press Enter, then paste the clipboard to Claude.
   WHAT IT MEASURES
   A. Today's search, as Market Check and the home page run it: what the Army gets now.
   B. Contracts that say only "AWS": the same acronym search, but limited to IT, hosting and software industry codes
      so the junk can't fill the list. How many real contracts does that add, for the Army and overall?
   C. Whose money it is: contracts the Army PAID for but another office SIGNED (DISA's JWCC orders, GSA and so on).
   D. The size cap: what a third page of the long-name search would add.
   It asks USAspending.gov directly, about 14 requests, spaced out. It only reads. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const iso = d => d.toISOString().slice(0, 10), end = new Date(), start = new Date(); start.setFullYear(end.getFullYear() - 1); const today = iso(new Date());
  const money = (n) => { const a = Math.abs(n), t = (v, d) => d ? v.toFixed(d).replace(/\.?0+$/, '') : v.toFixed(0);
    return a >= 9.995e8 ? '$' + t(a / 1e9, 2) + 'B' : a >= 9.995e5 ? '$' + t(a / 1e6, a >= 9.995e7 ? 0 : a >= 1e7 ? 1 : 2) + 'M' : a >= 1e4 ? '$' + Math.round(a / 1e3) + 'K' : '$' + Math.round(a); };
  const ACR = /(^|[^A-Za-z0-9])AWS($|[^A-Za-z0-9])/i, LONG = /amazon web service/i;
  const IT = ['5415', '5182', '5112', '5132', '5191', '3341'];          // computer services, hosting, software publishers (old and new code), other information services, computer hardware
  const ARMY = { tier: 'subtier', name: 'Department of the Army', toptier_name: 'Department of Defense' };
  const FIELDS = ['Award ID', 'Recipient Name', 'Awarding Agency', 'Awarding Sub Agency', 'Funding Agency', 'Funding Sub Agency', 'Description', 'Award Amount', 'End Date', 'NAICS', 'generated_internal_id'];
  let fields = FIELDS, fundingFields = true; const notes = [];
  const ask = async (filters, p) => {
    const send = () => fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filters: Object.assign({ time_period: [{ start_date: iso(start), end_date: iso(end) }], award_type_codes: ['A', 'B', 'C', 'D'] }, filters), fields, sort: 'Award Amount', order: 'desc', limit: 100, page: p, subawards: false }) });
    let res = await send();
    if (!res.ok && fundingFields && (res.status === 400 || res.status === 422)) { fundingFields = false; fields = FIELDS.filter(f => !/^Funding/.test(f)); notes.push('USAspending.gov refused the funding-agency columns (' + res.status + '); part C falls back to its funding-agency filter only.'); res = await send(); }
    if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + (await res.text()).slice(0, 160));
    const j = await res.json(); await sleep(250); return { rows: j.results || [], more: !!(j.page_metadata && j.page_metadata.hasNext) };
  };
  const pages = async (filters, n) => { const out = []; let more = false; for (let p = 1; p <= n; p++) { const r = await ask(filters, p); out.push(...r.rows); more = r.more; if (!r.more) break; } return { rows: out, more }; };
  const id = r => r.generated_internal_id || String(r.internal_id);
  const active = r => r['Award Amount'] > 0 && (!r['End Date'] || String(r['End Date']).slice(0, 10) >= today);
  const hay = r => [r['Description'] || '', r['Recipient Name'] || '', r['NAICS'] ? (r['NAICS'].code || '') + ' ' + (r['NAICS'].description || '') : ''].join(' ');
  const isArmyAward = r => /army/i.test(r['Awarding Sub Agency'] || ''), isArmyFund = r => /army/i.test(r['Funding Sub Agency'] || '');
  const sum = l => l.reduce((t, r) => t + (r['Award Amount'] || 0), 0);
  const line = r => ({ company: String(r['Recipient Name'] || '').slice(0, 32), signedBy: String(r['Awarding Sub Agency'] || r['Awarding Agency'] || '').slice(0, 30), paidBy: fundingFields ? String(r['Funding Sub Agency'] || r['Funding Agency'] || '').slice(0, 30) : '', amount: money(r['Award Amount']), ends: String(r['End Date'] || '').slice(0, 10), says: String(r['Description'] || '').replace(/\s+/g, ' ').slice(0, 80), id: r['Award ID'] });
  const pack = l => l.slice().sort((a, b) => b['Award Amount'] - a['Award Amount']).map(line);
  const out = { at: new Date().toISOString(), notes };
  const run = async (name, fn) => { try { await fn(); } catch (e) { out[name] = 'FAILED: ' + String(e.message || e).slice(0, 200); console.log(name + ' failed: ' + e.message); } };

  // A. today's search
  let base = [], have = new Set(), longMore = false;
  await run('A_today', async () => {
    const l = await pages({ keywords: ['amazon web services'] }, 2), a = await ask({ keywords: ['AWS'] }, 1); longMore = l.more;
    for (const r of l.rows) if (!have.has(id(r))) { have.add(id(r)); base.push(r); }
    let acrKept = 0; for (const r of a.rows) if (!have.has(id(r)) && ACR.test(hay(r))) { have.add(id(r)); base.push(r); acrKept++; }
    base = base.filter(active);
    const army = base.filter(isArmyAward);
    out.A_today = { contracts: base.length, total: money(sum(base)), acronymPassAdded: acrKept, hitTheCap: longMore, smallestKept: money(Math.min(...base.map(r => r['Award Amount']))), army: { contracts: army.length, total: money(sum(army)), list: pack(army) } };
    console.log('A. Today: ' + base.length + ' contracts, ' + money(sum(base)) + '. Signed by the Army: ' + army.length + ', ' + money(sum(army)) + '. The acronym pass added ' + acrKept + '.');
  });

  // B. the acronym, limited to IT codes
  let acrNew = [];
  await run('B_acronym_in_IT_codes', async () => {
    const a = await pages({ keywords: ['AWS'], naics_codes: { require: IT } }, 2);
    const whole = a.rows.filter(r => ACR.test(hay(r))), junk = a.rows.length - whole.length;
    acrNew = whole.filter(r => !have.has(id(r)) && active(r)); const army = acrNew.filter(isArmyAward);
    const cloudy = acrNew.filter(r => /cloud|hosting|amazon|govcloud|iaas|credits|subscription|migration|marketplace/i.test(hay(r)));
    out.B_acronym_in_IT_codes = { returned: a.rows.length, wholeWord: whole.length, junk, moreBeyondTwoPages: a.more, newContracts: acrNew.length, newTotal: money(sum(acrNew)), newThatMentionCloud: cloudy.length,
      army: { contracts: army.length, total: money(sum(army)), list: pack(army) }, biggestNew: pack(acrNew).slice(0, 25),
      newNotMentioningCloud: pack(acrNew.filter(r => !cloudy.includes(r))).slice(0, 15) };
    console.log('B. "AWS" inside IT codes: ' + a.rows.length + ' returned, ' + whole.length + ' say AWS as a whole word. New and still running: ' + acrNew.length + ', ' + money(sum(acrNew)) + '. Of those, signed by the Army: ' + army.length + ', ' + money(sum(army)) + '.');
    console.table(pack(acrNew).slice(0, 25));
  });

  // C. paid for by the Army, whoever signed
  await run('C_paid_by_army', async () => {
    const f = [Object.assign({ type: 'funding' }, ARMY)], seen = new Set(), got = [];
    const l = await pages({ keywords: ['amazon web services'], agencies: f }, 2), a = await pages({ keywords: ['AWS'], agencies: f }, 2);
    for (const r of l.rows) if (!seen.has(id(r))) { seen.add(id(r)); got.push(r); }
    let acr = 0; for (const r of a.rows) if (!seen.has(id(r)) && ACR.test(hay(r))) { seen.add(id(r)); got.push(r); acr++; }
    const act = got.filter(active), elsewhere = act.filter(r => !isArmyAward(r)), missing = act.filter(r => !have.has(id(r)));
    const by = {}; for (const r of elsewhere) { const k = r['Awarding Sub Agency'] || r['Awarding Agency'] || 'Not reported'; by[k] = (by[k] || 0) + r['Award Amount']; }
    out.C_paid_by_army = { contracts: act.length, total: money(sum(act)), foundOnlyByAcronym: acr, moreBeyondTwoPages: l.more || a.more,
      signedBySomeoneElse: { contracts: elsewhere.length, total: money(sum(elsewhere)), bySigner: Object.entries(by).sort((x, y) => y[1] - x[1]).map(([k, v]) => k + ' ' + money(v)), list: pack(elsewhere).slice(0, 25) },
      notInTodaysSearchAtAll: { contracts: missing.length, total: money(sum(missing)), list: pack(missing).slice(0, 25) }, all: pack(act).slice(0, 40) };
    console.log('C. Paid for by the Army: ' + act.length + ' contracts, ' + money(sum(act)) + '. Of those, ' + elsewhere.length + ' (' + money(sum(elsewhere)) + ') were signed by another office, and ' + missing.length + ' (' + money(sum(missing)) + ') are not in today\'s search at all.');
    console.table(pack(act).slice(0, 25));
    // the same question the other way round: signed by the Army, searched on its own so the 200-largest cap can't hide any
    const s = [Object.assign({ type: 'awarding' }, ARMY)], l2 = await pages({ keywords: ['amazon web services'], agencies: s }, 2), a2 = await pages({ keywords: ['AWS'], agencies: s }, 2), seen2 = new Set(), got2 = [];
    for (const r of l2.rows) if (!seen2.has(id(r))) { seen2.add(id(r)); got2.push(r); }
    for (const r of a2.rows) if (!seen2.has(id(r)) && ACR.test(hay(r))) { seen2.add(id(r)); got2.push(r); }
    const act2 = got2.filter(active), miss2 = act2.filter(r => !have.has(id(r)));
    out.C_signed_by_army_searched_alone = { contracts: act2.length, total: money(sum(act2)), notInTodaysSearch: { contracts: miss2.length, total: money(sum(miss2)), list: pack(miss2).slice(0, 25) }, endedAlready: got2.length - act2.length };
    console.log('   Signed by the Army, searched on its own: ' + act2.length + ' contracts, ' + money(sum(act2)) + ' (' + miss2.length + ' of them, ' + money(sum(miss2)) + ', are missing from today\'s search; ' + (got2.length - act2.length) + ' more have already ended).');
  });

  // D. the size cap
  await run('D_third_page', async () => {
    if (!longMore) { out.D_third_page = 'Today\'s long-name search did not hit its cap, so nothing is cut.'; return; }
    const p3 = (await ask({ keywords: ['amazon web services'] }, 3)).rows.filter(r => !have.has(id(r)) && active(r)), army = p3.filter(isArmyAward);
    out.D_third_page = { contracts: p3.length, total: money(sum(p3)), largest: p3.length ? money(Math.max(...p3.map(r => r['Award Amount']))) : '', army: { contracts: army.length, total: money(sum(army)) } };
    console.log('D. A third page would add ' + p3.length + ' contracts worth ' + money(sum(p3)) + ' in all (Army: ' + army.length + ', ' + money(sum(army)) + ').');
  });

  // who pays, overall: today's contracts grouped by signer and by payer
  if (fundingFields && base.length) { const grp = (key) => { const m = {}; for (const r of base) { const k = key(r) || 'Not reported'; m[k] = (m[k] || 0) + r['Award Amount']; } return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => k + ' ' + money(v)); };
    const sub = (top, s) => /defense/i.test(top || '') && s ? s : top;
    out.todays_contracts_by_signer = grp(r => sub(r['Awarding Agency'], r['Awarding Sub Agency'])); out.todays_contracts_by_payer = grp(r => sub(r['Funding Agency'], r['Funding Sub Agency']));
    out.todays_contracts_where_payer_differs = (() => { const d = base.filter(r => (r['Funding Sub Agency'] || '') && (r['Funding Sub Agency'] !== r['Awarding Sub Agency'])); return { contracts: d.length, total: money(sum(d)), armyPaid: { contracts: d.filter(isArmyFund).length, total: money(sum(d.filter(isArmyFund))) } }; })(); }

  window.QB_ARMY = JSON.stringify(out);
  console.log('ARMY CHECK DONE. Now type copy(window.QB_ARMY) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
