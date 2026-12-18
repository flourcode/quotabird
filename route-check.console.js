/* QuotaBird route check. Paste into the Chrome console on https://quotabird.com/ and wait about a minute.
   Question: when contracts don't name a product, can the product's CATEGORY show the likely route into an agency?
   For AWS and Zscaler, at Army, Veterans Affairs and HHS, it compares:
     A. contracts that name the product (what Market Check shows today)
     B. every active contract at that agency in the same product/service codes, named or not (the "likely route")
     C. the same using NAICS codes instead
   It also tries two GSA sources with no key, to learn whether a browser can use them at all:
     D. CALC (GSA schedule labor rates): which companies list labor categories naming the product, and what they hold at each agency
     E. Site Scanning's public download (what federal websites run on)
   One request at a time. To test your own product first run:  window.QB_PRODUCT = { name: 'Splunk', keywords: ['splunk'], skill: 'splunk' }
   When it's done: copy(window.QB_ROUTE) and paste the result back. */
(async () => {
  const RESELLER = /CARAHSOFT|\bCDW\b|\bSHI\b|INSIGHT PUBLIC|DLT SOLUTIONS|IMMIX|THUNDERCAT|WORLD WIDE TECH|IRON BOW|RED RIVER|PRESIDIO|MYTHICS|EPLUS|FOUR POINTS|TD SYNNEX|INGRAM|\bFCN\b|V3GATE|AFFIGENT|GOVPLACE|SWISH DATA|MERLIN INTERNATIONAL|GOVSMART|WESTWIND/i;
  const iso = d => d.toISOString().slice(0, 10), end = new Date(), start = new Date(); start.setFullYear(end.getFullYear() - 1); const today = iso(end);
  const FIELDS = ['Award ID', 'Recipient Name', 'Awarding Agency', 'Awarding Sub Agency', 'Funding Agency', 'Funding Sub Agency', 'Description', 'Award Amount', 'End Date', 'NAICS', 'PSC', 'generated_internal_id'];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const ask = async (filters, page) => { for (let i = 0; i < 3; i++) { try { const t = performance.now();
      const r = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filters: Object.assign({ time_period: [{ start_date: iso(start), end_date: today }], award_type_codes: ['A', 'B', 'C', 'D'] }, filters), fields: FIELDS, sort: 'Award Amount', order: 'desc', limit: 100, page: page || 1, subawards: false }) });
      const j = await r.json(); if (!r.ok) return { error: r.status + ' ' + JSON.stringify(j).slice(0, 200), rows: [] };
      return { ms: Math.round(performance.now() - t), more: !!(j.page_metadata && j.page_metadata.hasNext), rows: (j.results || []).filter(x => !x['End Date'] || x['End Date'] >= today) }; } catch (e) { await sleep(900); } }
    return { error: 'no answer', rows: [] }; };
  const code = v => !v ? '' : typeof v === 'string' ? v.split(' ')[0] : v.code || '';
  const vend = n => String(n || '').toUpperCase().replace(/[.,]/g, '').replace(/\b(INC|LLC|L L C|CORP|CORPORATION|CO|LTD|LP|INCORPORATED|COMPANY)\b/g, '').replace(/\s+/g, ' ').trim();
  const money = n => n >= 9.995e8 ? '$' + (n / 1e9).toFixed(2) + 'B' : n >= 9.995e5 ? '$' + (n / 1e6).toFixed(1) + 'M' : '$' + Math.round(n / 1e3) + 'K';
  const sum = rows => rows.reduce((t, r) => t + (+r['Award Amount'] || 0), 0);
  const holders = rows => { const m = {}; for (const r of rows) { const k = vend(r['Recipient Name']); m[k] = (m[k] || 0) + (+r['Award Amount'] || 0); } return Object.keys(m).sort((a, b) => m[b] - m[a]).map(k => ({ name: k, usd: m[k], reseller: RESELLER.test(k) })); };
  const tally = (rows, f) => { const m = {}; for (const r of rows) { const k = f(r); if (k) m[k] = (m[k] || 0) + (+r['Award Amount'] || 0); } return Object.keys(m).sort((a, b) => m[b] - m[a]).map(k => [k, m[k]]); };
  const AGENCIES = [
    ['Army', { type: 'funding', tier: 'subtier', name: 'Department of the Army', toptier_name: 'Department of Defense' }],
    ['Veterans Affairs', { type: 'funding', tier: 'toptier', name: 'Department of Veterans Affairs' }],
    ['Health and Human Services', { type: 'funding', tier: 'toptier', name: 'Department of Health and Human Services' }]];
  const PRODUCTS = window.QB_PRODUCT ? [window.QB_PRODUCT] : [{ name: 'AWS', keywords: ['amazon web services'], skill: 'AWS' }, { name: 'Zscaler', keywords: ['zscaler'], skill: 'zscaler' }, { name: 'Splunk', keywords: ['splunk'], skill: 'splunk' }];
  /* D. CALC, asked with no key. Each row is one labor category on one company's GSA schedule contract. */
  const calc = async (word) => { const url = 'https://api.gsa.gov/acquisition/calc/v3/api/ceilingrates/?keyword=' + encodeURIComponent(word) + '&page_size=200';
    try { const r = await fetch(url), text = await r.text(); let j = null; try { j = JSON.parse(text); } catch (e) {}
      if (!r.ok || !j) return { ok: false, status: r.status, said: text.slice(0, 160) };
      const hits = ((j.hits || {}).hits || j.results || []).map(h => h._source || h), total = (j.hits && j.hits.total && (j.hits.total.value || j.hits.total)) || hits.length;
      const re = new RegExp('\\b' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'), m = {};
      for (const h of hits) { if (!re.test(h.labor_category || '')) continue; const k = vend(h.vendor_name), o = m[k] || (m[k] = { name: k, raw: h.vendor_name, n: 0, titles: [], piid: h.idv_piid, size: h.business_size }); o.n++; if (o.titles.length < 3) o.titles.push(h.labor_category + ' $' + h.current_price); }
      return { ok: true, status: r.status, rowsBack: hits.length, total, vendors: Object.values(m).sort((a, b) => b.n - a.n) }; }
    catch (e) { return { ok: false, status: 0, said: 'blocked before it answered (no browser access, or no key): ' + e }; } };
  const out = { when: new Date().toISOString(), products: [] };
  for (const P of PRODUCTS) { console.log('QuotaBird route check: ' + P.name + ', every agency...');
    const all = await ask({ keywords: P.keywords }), psc = tally(all.rows, r => code(r.PSC)), naics = tally(all.rows, r => code(r.NAICS).slice(0, 6));
    const top = l => l.slice(0, 3).map(x => x[0]);
    const rec = { product: P.name, named: { contracts: all.rows.length, usd: money(sum(all.rows)), more: all.more, error: all.error }, topProductServiceCodes: psc.slice(0, 5).map(x => x[0] + ' ' + money(x[1])), topNaics: naics.slice(0, 5).map(x => x[0] + ' ' + money(x[1])), agencies: [] };
    for (const [label, ag] of AGENCIES) { console.log('  ...' + P.name + ' at ' + label);
      const A = await ask({ keywords: P.keywords, agencies: [ag] }), B = await ask({ psc_codes: top(psc), agencies: [ag] }), C = await ask({ naics_codes: { require: top(naics) }, agencies: [ag] });
      const hA = holders(A.rows), hB = holders(B.rows), hC = holders(C.rows), namesA = new Set(hA.map(h => h.name));
      const show = (h, n) => h.slice(0, n).map(x => x.name + ' ' + money(x.usd) + (x.reseller ? ' [reseller]' : '') + (namesA.has(x.name) ? ' [also named]' : ''));
      rec.agencies.push({ agency: label,
        A_named: { contracts: A.rows.length, usd: money(sum(A.rows)), holders: show(hA, 6), error: A.error },
        B_sameProductServiceCodes: { codes: top(psc), contracts: B.rows.length + (B.more ? '+ (first 100 only)' : ''), usd: money(sum(B.rows)), holderCount: hB.length, resellersAmongTop10: hB.slice(0, 10).filter(h => h.reseller).length, top10: show(hB, 10), namedHoldersFound: hA.filter(h => hB.some(b => b.name === h.name)).length + ' of ' + hA.length, sample: B.rows.slice(0, 5).map(r => (r['Description'] || '').slice(0, 70)), error: B.error },
        C_sameNaics: { codes: top(naics), contracts: C.rows.length + (C.more ? '+ (first 100 only)' : ''), usd: money(sum(C.rows)), holderCount: hC.length, resellersAmongTop10: hC.slice(0, 10).filter(h => h.reseller).length, top10: show(hC, 10), error: C.error },
        namedShareOfB: sum(B.rows) ? Math.round(sum(A.rows) / sum(B.rows) * 100) + '%' : 'n/a' }); }
    console.log('  ...' + P.name + ' in CALC');
    const cv = await calc(P.skill || P.name);
    rec.D_calc = cv.ok ? { rowsBack: cv.rowsBack, total: cv.total, companiesWithThatSkill: cv.vendors.length, top: cv.vendors.slice(0, 12).map(v => v.raw + ' (' + v.n + (v.size === 'S' ? ', small' : '') + '): ' + v.titles.join('; ')), atAgency: [] } : cv;
    if (cv.ok && cv.vendors.length) for (const [label, ag] of AGENCIES) { const names = cv.vendors.slice(0, 8).map(v => v.name.split(' ').slice(0, 3).join(' '));
      const H = await ask({ recipient_search_text: names, agencies: [ag] }), hh = holders(H.rows).filter(h => cv.vendors.some(v => v.name === h.name || h.name.startsWith(v.name.split(' ').slice(0, 2).join(' '))));
      const named = new Set((rec.agencies.find(x => x.agency === label) || { A_named: { holders: [] } }).A_named.holders.map(t => t.replace(/ \$.*$/, '')));
      rec.D_calc.atAgency.push({ agency: label, asked: names, contractsBack: H.rows.length, skilledCompaniesHoldingContractsThere: hh.slice(0, 8).map(x => x.name + ' ' + money(x.usd) + (named.has(x.name) ? ' [also named]' : ' [NEW: not found by name]')), error: H.error }); }
    out.products.push(rec); }
  /* E. can a browser reach Site Scanning's data with no key? */
  console.log('QuotaBird route check: trying Site Scanning...');
  const probe = async (label, url, init) => { try { const r = await fetch(url, init), t = await r.text(); return { what: label, status: r.status, bytes: t.length, size: r.headers.get('content-range') || r.headers.get('content-length'), starts: t.slice(0, 220) }; } catch (e) { return { what: label, status: 0, said: 'blocked: ' + e }; } };
  out.E_siteScanning = [ await probe('one site through the API, no key', 'https://api.gsa.gov/technology/site-scanning/v1/websites/www.va.gov'),
    await probe('first 3,000 bytes of the public download', 'https://api.gsa.gov/technology/site-scanning/data/site-scanning-live-filtered-latest.csv', { headers: { Range: 'bytes=0-3000' } }) ];
  window.QB_ROUTE = JSON.stringify(out, null, 1); console.log(out); console.log('Done. Now run: copy(window.QB_ROUTE)');
})();
