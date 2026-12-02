/* Makes market-snapshot.json, the example markets on the home page (Cloud, AI, Cyber).
   Open https://www.usaspending.gov (not a blank or new-tab page), press F12, paste this whole file into the Console and press Enter.
   For each market it asks USAspending.gov for the largest active contracts in NAICS that mention any of the keywords.
   A keyword alone matches any contract text ("cloud" finds weather satellites), so each example is limited to an industry.
   Then type copy(window.QB_SNAPSHOT) and press Enter, save what that copied as market-snapshot.json in the site root,
   and run: python3 make-tools.py */
(async () => {
  // Industry codes per market, chosen from naics-check.console.js on Dec 2, 2026 (what each code held, with sample contracts):
  //   5415 IT services, 5182 hosting and computing infrastructure, 5112 software publishers, 5417 R&D, 5416 consulting.
  //   Left out because they were mostly noise: satellites and aircraft (3364), simulators (3333), telecom (5171), construction (2362), engineering (5413).
  const MARKETS = [
    { label: 'Cloud', keywords: ['cloud'], what: 'cloud', naics: ['5415', '5182', '5112'], naicsLabel: 'IT, hosting and software' },
    { label: 'AI', keywords: ['artificial intelligence', 'machine learning', 'generative AI'], what: 'AI or machine learning', naics: ['5415', '5417', '5416', '5182', '5112'], naicsLabel: 'technology, R&D and consulting' },
    { label: 'Cyber', keywords: ['cybersecurity', 'cyber security', 'zero trust'], what: 'cybersecurity or zero trust', naics: ['5415', '5416', '5112'], naicsLabel: 'IT, consulting and software' }];
  const PRODUCTS = ['amazon web services', 'microsoft azure', 'google cloud', 'servicenow', 'palo alto networks', 'crowdstrike', 'zscaler', 'okta', 'splunk', 'anthropic', 'openai'];   // check only: who holds the contracts that name these
  const iso = d => d.toISOString().slice(0, 10), end = new Date(), start = new Date(); start.setFullYear(end.getFullYear() - 1);
  const today = iso(new Date()), sleep = ms => new Promise(r => setTimeout(r, ms));
  const fields = ['Award ID','Recipient Name','Awarding Agency','Awarding Sub Agency','Description','Award Amount','End Date','NAICS'];
  const SUFFIX = /,?\s*(L\.?L\.?C\.?|INC\.?|CORP\.?|CORPORATION|INCORPORATED|COMPANY|CO\.?|LTD\.?|L\.?L\.?P\.?|L\.?P\.?|P\.?L\.?L\.?C\.?|LIMITED LIABILITY COMPANY)\.?(?=\s*,|\s*$)/gi;
  const clean = n => String(n || '').toUpperCase().replace(/\s+&\s+/g, ' AND ').replace(SUFFIX, '').trim();
  const fetchAll = async (keywords, naics, pages) => {
    const all = [];
    for (let p = 1; p <= pages; p++) {
      const filters = { time_period: [{ start_date: iso(start), end_date: iso(end) }], award_type_codes: ['A','B','C','D'], keywords };
      if (naics) filters.naics_codes = { require: naics };
      const res = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filters, fields, sort: 'Award Amount', order: 'desc', limit: 100, page: p, subawards: false }) });
      const j = await res.json();
      if (!res.ok) throw new Error(res.status + ' ' + JSON.stringify(j).slice(0, 300));
      all.push(...(j.results || [])); if (!(j.page_metadata && j.page_metadata.hasNext)) break;
      await sleep(250);
    }
    return all;
  };
  const active = all => all.filter(r => r['Award Amount'] > 0 && (!r['End Date'] || String(r['End Date']).slice(0, 10) >= today));
  const tally = (all, key, n) => { const m = {}; for (const r of all) { const k = key(r); if (k) m[k] = (m[k] || 0) + (r['Award Amount'] || 0); } return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n || 6).map(([k, v]) => k + ': $' + Math.round(v / 1e6) + 'M'); };
  const out = { asOf: today, markets: [] }, check = { markets: {}, products: {} };
  for (const m of MARKETS) {
    try {
      const all = await fetchAll(m.keywords, m.naics, 2), act = active(all);
      const rows = act.map(r => { const top = r['Awarding Agency'] || '', sub = r['Awarding Sub Agency'] || '';
        return [/defense/i.test(top) && sub ? sub : top, top, clean(r['Recipient Name']), Math.round(r['Award Amount']), r['End Date'] ? String(r['End Date']).slice(0, 10) : '', sub || top]; });
      let year = 0;                              // what was obligated in the last 12 months on every match, from USAspending's own totals
      try { const res = await fetch('https://api.usaspending.gov/api/v2/search/spending_over_time/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ group: 'fiscal_year', filters: { time_period: [{ start_date: iso(start), end_date: iso(end) }], award_type_codes: ['A','B','C','D'], keywords: m.keywords, naics_codes: { require: m.naics } } }) });
        if (res.ok) year = Math.round(((await res.json()).results || []).reduce((t, r) => t + (r.aggregated_amount || 0), 0)); } catch (e) {}
      out.markets.push({ label: m.label, kw: m.keywords.join(', '), what: m.what, naics: m.naics.join(','), naicsLabel: m.naicsLabel, scanned: all.length, year, rows });
      check.markets[m.label] = { yearM: Math.round(year / 1e6), returned: all.length, active: act.length, totalM: Math.round(act.reduce((t, r) => t + r['Award Amount'], 0) / 1e6),
        topAgencies: tally(act, r => r['Awarding Agency']), topVendors: tally(act, r => r['Recipient Name']), topNaics: tally(act, r => r['NAICS'] && r['NAICS'].code, 4),
        sampleDescriptions: all.slice(0, 5).map(r => String(r['Description'] || '').slice(0, 80)) };
    } catch (e) { check.markets[m.label] = 'FAILED ' + e.message; }
  }
  for (const p of PRODUCTS) {                    // any industry, top 100: who holds contracts that name this product
    try { const act = active(await fetchAll([p], null, 1));
      check.products[p] = { active: act.length, totalM: Math.round(act.reduce((t, r) => t + r['Award Amount'], 0) / 1e6), topVendors: tally(act, r => clean(r['Recipient Name']), 4), sample: String((act[0] || {})['Description'] || '').slice(0, 70) };
    } catch (e) { check.products[p] = 'FAILED ' + e.message; }
    await sleep(250);
  }
  console.log('CHECK (paste this back to Claude):\n' + JSON.stringify(check, null, 1));
  window.QB_SNAPSHOT = JSON.stringify(out);
  console.log('Snapshot ready: ' + out.markets.map(m => m.label + ' ' + m.rows.length).join(', ') + ' contracts, ' + window.QB_SNAPSHOT.length + ' characters. Now type copy(window.QB_SNAPSHOT) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude or save it as market-snapshot.json.');
})();
