/* Market Check search sweep: runs about 70 real searches through the live page and reports what broke.
   HOW TO RUN
   1. Open https://quotabird.com/market/ in Chrome on a desktop. Allow pop-ups for quotabird.com if Chrome asks.
   2. Press F12, open the Console, paste this whole file and press Enter.
   3. A second window opens and steps through the searches by itself. Leave both windows alone for about 6 minutes.
   4. When the Console prints "SWEEP DONE", type copy(window.QB_SWEEP) and press Enter, then paste the clipboard to Claude.
   WHAT IT DOES
   It drives the real page (not a copy of its logic): each case is opened by its own link, the script waits for the results, then reads the
   page: how many awards, the total, whether the results look like what was asked for, error notes, "NaN" or "undefined" on screen,
   sideways scrolling, and whether "Read the report" opens. It only reads; it saves nothing and changes none of your accounts.
   It makes roughly 250 requests to USAspending.gov, spaced out.
   To rerun only some cases later: type window.QB_SWEEP_ONLY = /aws|gdit/ and press Enter, then paste this file again. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const BASE = location.origin + '/market/';
  const keep = ['fs.filters', 'fs.viz2'].map(k => [k, localStorage.getItem(k)]);       // the page remembers its last search; put yours back afterwards
  const w = window.open('about:blank', 'qbsweep', 'width=1300,height=950');
  if (!w) { console.log('The pop-up was blocked. Allow pop-ups for this site (the icon at the right of the address bar), then paste the script again.'); return; }

  const AWS = /amazon|aws/i, AI = /artificial intelligence|machine learning|\bA\.?I\b|generative/i;
  const CASES = [
    // short names that are also letters inside other words
    { n: 'aws', q: { kw: 'aws' }, rel: AWS, rep: true },
    { n: 'AWS (capitals, spaces)', q: { kw: '  AWS  ' }, rel: AWS },
    { n: 'amazon web services', q: { kw: 'amazon web services' }, rel: AWS },
    { n: 'azure', q: { kw: 'azure' }, rel: /azure|microsoft/i },
    { n: 'gcp', q: { kw: 'gcp' }, rel: /google/i },
    { n: 'google cloud', q: { kw: 'google cloud' }, rel: /google/i },
    { n: 'oci', q: { kw: 'oci' }, rel: /oracle/i },
    { n: 'sap', q: { kw: 'sap' }, rel: /\bSAP\b/i },
    { n: 'pan', q: { kw: 'pan' }, rel: /palo alto|prisma|cortex/i },
    { n: 'palo alto networks', q: { kw: 'palo alto networks' }, rel: /palo alto|prisma|cortex/i },
    { n: 'ai', q: { kw: 'ai' }, rel: AI, rep: true },
    { n: 'it (too short: should say so)', q: { kw: 'it' }, expect: 'any', note: /Left out/ },
    { n: 'siem', q: { kw: 'siem' }, rel: /siem|security information|splunk|sentinel|elastic|qradar/i },
    { n: 'zscaler', q: { kw: 'zscaler' }, rel: /zscaler/i, rep: true },
    { n: 'crowdstrike', q: { kw: 'crowdstrike' }, rel: /crowdstrike/i },
    { n: 'okta', q: { kw: 'okta' }, rel: /okta/i },
    { n: 'splunk', q: { kw: 'splunk' }, rel: /splunk/i },
    { n: 'servicenow', q: { kw: 'servicenow' }, rel: /servicenow|service now/i, rep: true },
    { n: 'salesforce', q: { kw: 'salesforce' }, rel: /salesforce/i },
    { n: 'anthropic (small result)', q: { kw: 'anthropic' }, rel: /anthropic|claude/i, expect: 'any', rep: true },
    { n: 'openai (small result)', q: { kw: 'openai' }, rel: /openai|chatgpt/i, expect: 'any' },
    { n: 'palantir', q: { kw: 'palantir' }, rel: /palantir/i },
    // companies, typed the ways people type them
    { n: 'gdit', q: { kw: 'gdit' }, who: /general dynamics|gdit/i, rep: true },
    { n: 'general dynamics information technology', q: { kw: 'general dynamics information technology' }, who: /general dynamics|gdit/i },
    { n: 'saic', q: { kw: 'saic' }, who: /saic|science applications/i },
    { n: 'booz', q: { kw: 'booz' }, who: /booz/i },
    { n: 'booz allen hamilton', q: { kw: 'booz allen hamilton' }, who: /booz/i },
    { n: 'leidos', q: { kw: 'leidos' }, who: /leidos/i },
    { n: 'carahsoft', q: { kw: 'carahsoft' }, who: /carahsoft/i },
    { n: 'four points', q: { kw: 'four points' }, who: /four points/i },
    { n: 'caci', q: { kw: 'caci' }, who: /caci/i },
    { n: 'accenture federal', q: { kw: 'accenture federal' }, who: /accenture/i },
    { n: 'link by company (?company=Leidos)', q: { company: 'Leidos' }, who: /leidos/i, rep: true },
    { n: 'company with legal suffix', q: { kw: 'Amazon Web Services, Inc.' }, rel: AWS },
    // agencies, and combinations
    { n: 'nasa (should be the agency)', q: { kw: 'nasa' }, expect: 'some', rep: true, note: /Agency: National Aeronautics/ },
    { n: 'va (should be the agency)', q: { kw: 'va' }, expect: 'some', note: /Agency: Department of Veterans Affairs/ },
    { n: 'dhs (should be the agency)', q: { kw: 'dhs' }, expect: 'some', note: /Agency: Department of Homeland Security/ },
    { n: 'disa (should be the office)', q: { kw: 'disa' }, expect: 'some', note: /Office: Defense Information Systems Agency/ },
    { n: 'cms (should be the office)', q: { kw: 'cms' }, expect: 'some', note: /Office: Centers for Medicare/ },
    { n: 'splunk AND disa', q: { kw: 'splunk AND disa' }, rel: /splunk/i, expect: 'any', note: /Office: Defense Information Systems Agency/ },
    { n: 'zscaler at Defense (territory)', q: { kw: 'zscaler', agency: 't:dod' }, rel: /zscaler/i, expect: 'any' },
    { n: 'aws at Veterans Affairs', q: { kw: 'aws', agency: 'Department of Veterans Affairs' }, rel: AWS, expect: 'any', drill: true },
    { n: 'cloud, three industries (home page link)', q: { kw: 'cloud', naics: '5415,5182,5112' }, rel: /cloud/i, rep: true, drill: true },
    { n: 'AI, five industries (home page link)', q: { kw: 'artificial intelligence, machine learning, generative AI', naics: '5415,5417,5416,5182,5112' }, rel: AI },
    { n: 'cyber, three industries (home page link)', q: { kw: 'cybersecurity, cyber security, zero trust', naics: '5415,5416,5112' }, rel: /cyber|zero trust/i },
    { n: 'two terms with a comma', q: { kw: 'zero trust, cybersecurity' }, rel: /zero trust|cyber/i },
    { n: 'AND narrows (chart must match the list)', q: { kw: 'cloud AND migration' }, rel: /migration/i, expect: 'any', sumCheck: true },
    { n: 'an industry code typed in', q: { kw: '541512' }, expect: 'some' },
    // views and award types
    { n: 'no search at all (the default view)', q: {}, expect: 'some', rep: true, drill: true },
    { n: 'Defense, no keyword', q: { agency: 't:dod' }, expect: 'some' },
    { n: 'very broad: services', q: { kw: 'services' }, expect: 'some' },
    { n: 'very broad: software', q: { kw: 'software' }, expect: 'some', rep: true },
    { n: '$100M or more', q: { min: '100000000' }, expect: 'some' },
    { n: 'ending in 6 months', q: { mode: 'ending', horizon: '6', sort: 'date', kw: 'cloud' }, expect: 'some', rep: true },
    { n: 'new this month', q: { mode: 'new', window: '30', kw: 'cloud' }, expect: 'any', rep: true },
    { n: 'small business in Virginia', q: { rtype: 'small_business', state: 'VA', kw: 'cybersecurity' }, expect: 'any' },
    { n: 'grants', q: { kind: 'grants', kw: 'cancer' }, expect: 'some', rep: true },
    { n: 'loans', q: { kind: 'loans' }, expect: 'any' },
    { n: 'IDVs', q: { kind: 'idvs', kw: 'cloud' }, expect: 'any' },
    { n: 'subcontracts (no report button expected)', q: { kind: 'subs', kw: 'cloud' }, expect: 'any', noReport: true },
    { n: 'report link (&report=1)', q: { kw: 'servicenow', report: '1' }, rel: /servicenow|service now/i, deep: true },
    // things people shouldn't type but will
    { n: 'nonsense word', q: { kw: 'qzxvbnmasdfgh' }, expect: 'none' },
    { n: 'one letter', q: { kw: 'a' }, expect: 'any' },
    { n: 'ampersand: at&t', q: { kw: 'at&t' }, expect: 'any' },
    { n: 'l3harris', q: { kw: 'l3harris' }, who: /l3|harris/i, expect: 'any' },
    { n: 'quoted phrase', q: { kw: '"zero trust"' }, rel: /zero trust/i, expect: 'any' },
    { n: 'symbols: c++ (too short: should say so)', q: { kw: 'c++' }, expect: 'any', note: /Left out/ },
    { n: 'trailing comma', q: { kw: 'cloud,' }, expect: 'any' },
    { n: 'only punctuation', q: { kw: ',,, ;;' }, expect: 'any' },
    { n: 'very long text', q: { kw: 'enterprise cloud migration and modernization support services for the department including cybersecurity zero trust architecture artificial intelligence machine learning data analytics and program management' }, expect: 'any' },
    { n: 'markup in the box', q: { kw: '<img src=x onerror="window.__xss=1">cloud' }, expect: 'any' },
    { n: 'emoji', q: { kw: 'cloud ☁️' }, expect: 'any' },
    // the same page on a narrow window
    { n: 'narrow: aws', q: { kw: 'aws' }, rel: AWS, narrow: true, rep: true },
    { n: 'narrow: default view', q: {}, expect: 'some', narrow: true, rep: true },
    { n: 'narrow: cloud ending soon', q: { mode: 'ending', horizon: '12', kw: 'cloud' }, expect: 'any', narrow: true },
  ];

  const dollars = t => { const m = /\$([\d.,]+)\s*([KMBT])?/.exec(t || ''); return m ? parseFloat(m[1].replace(/,/g, '')) * ({ K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[m[2]] || 1) : null; };
  const BAD = /\bNaN\b|undefined|Infinity|\[object /;
  const urlOf = q => { const p = new URLSearchParams(q).toString(); return BASE + (p ? '?' + p : ''); };
  const appOf = () => { try { const h = w.document.getElementById('market-app'); return h && h.shadowRoot; } catch (e) { return null; } };

  async function open(url) {                       // a fresh page per case, so nothing carries over from the one before
    try { w.__old = true; } catch (e) {}
    w.location.href = url;
    for (let i = 0; i < 120; i++) { await sleep(250);
      try { if (!w.__old && w.document.readyState === 'complete' && appOf() && appOf().getElementById('f-kw')) return true; } catch (e) {} }
    return false;
  }
  async function settle(max) {                     // done when the loading rows are gone and the count holds still
    const t0 = performance.now(); let last = -1, same = 0;
    await sleep(500);
    while (performance.now() - t0 < max) {
      const app = appOf(); if (!app) return false;
      const n = app.querySelectorAll('.rowwrap').length, busy = !!app.querySelector('.skel'), note = !!app.querySelector('.note');
      if (!busy && (n || note)) { same = n === last ? same + 1 : 0; if (same >= 2) return true; } else same = 0;
      last = n; await sleep(350);
    }
    return false;
  }
  const read = (app) => {
    const main = app.querySelector('main') || app, $ = id => app.getElementById(id), shown = id => { const e = $(id); return !!e && !e.hidden; };
    const rows = [...app.querySelectorAll('.rowwrap .row')].slice(0, 100).map(r => ({ who: (r.querySelector('.who') || {}).firstChild ? r.querySelector('.who').firstChild.textContent : '', all: r.innerText.replace(/\s+/g, ' ') }));
    const tags = [...app.querySelectorAll('.tag')].map(t => t.textContent), hid = tags.find(t => /^Hid /.test(t)) || '';
    const err = app.querySelector('.note.err'), note = app.querySelector('.note');
    return { tags: tags.filter(t => !/^Hid /.test(t)).join(' | ').slice(0, 200), listSum: [...app.querySelectorAll('.rowwrap .c-amt')].reduce((t, e) => t + (dollars(e.textContent) || 0), 0), rows, n: rows.length, market: shown('market'), total: shown('market') ? $('v-total').textContent : '', sub: shown('market') ? $('v-sub').textContent.slice(0, 170) : '',
      year: shown('v-year') ? $('v-year').textContent.slice(0, 60) : '', hid: hid.slice(0, 60), error: err ? err.innerText.replace(/\s+/g, ' ').slice(0, 200) : '',
      note: !err && note ? note.innerText.replace(/\s+/g, ' ').slice(0, 120) : '', filters: ($('filt-sum') || {}).textContent || '',
      holds: shown('chan') ? [...$('chan').querySelectorAll('.who')].slice(0, 3).map(b => b.textContent) : null,
      bad: (BAD.exec(main.innerText) || [''])[0], wide: w.document.documentElement.scrollWidth > w.innerWidth + 1, tiles: app.querySelectorAll('#v-chart .tile').length, chart: app.querySelector('#v-chart svg') ? 'flow' : app.querySelector('#v-chart .tile') ? 'treemap' : '' };
  };
  async function report(app) {
    const btn = app.getElementById('v-report'); if (!btn) return { missing: 'this build has no report button' };
    if (btn.hidden || app.getElementById('market').hidden) return { hidden: true };       // no chart means no button on screen
    btn.click(); await sleep(800);
    const dlg = app.getElementById('report'); if (!dlg || !dlg.open) return { opened: false };
    for (let i = 0; i < 8; i++) { await sleep(450); if ([...dlg.querySelectorAll('h2')].some(h => /flows down/.test(h.textContent))) break; }       // subcontracts arrive a moment later
    const out = { opened: true, title: app.getElementById('r-title').textContent, heads: [...dlg.querySelectorAll('#r-body section:not([hidden]) h2')].map(h => h.textContent),
      bad: (BAD.exec(dlg.innerText) || [''])[0], wide: dlg.scrollWidth > dlg.clientWidth + 1, chart: !!dlg.querySelector('.rflow svg') };
    app.getElementById('r-close').click(); await sleep(200);
    return out;
  }

  const results = [], t00 = Date.now();
  const only = window.QB_SWEEP_ONLY;                  // to rerun a few: set window.QB_SWEEP_ONLY = /aws|gdit/ first, then paste the script
  console.log('Sweep started: ' + (only ? CASES.filter(c => only.test(c.n)).length : CASES.length) + ' searches. Leave both windows alone.');
  for (let i = 0; i < CASES.length; i++) {
    if (only && !only.test(CASES[i].n)) continue;
    const c = CASES[i], flags = [], r = { i: i + 1, name: c.n, url: urlOf(c.q) };
    try {
      try { w.resizeTo(c.narrow ? 420 : 1300, 950); } catch (e) {}
      const t0 = performance.now();
      if (!(await open(r.url))) { flags.push('FAIL: the page did not start'); r.status = 'FAIL'; r.flags = flags; results.push(r); continue; }
      const errs = []; try { w.addEventListener('error', e => errs.push(String(e.message).slice(0, 120))); w.addEventListener('unhandledrejection', e => errs.push('promise: ' + String(e.reason).slice(0, 120))); } catch (e) {}
      { const a0 = appOf(), terr = a0 && a0.getElementById('terr');       // with a saved account and no search in the link, the page opens on Accounts, by design
        if (terr && !terr.hidden) { const ta = performance.now(); await sleep(1500); while (terr.querySelector('.skel') && performance.now() - ta < 25000) await sleep(400);
          const secs = Math.round((performance.now() - ta) / 100) / 10; r.openedOn = 'your accounts: loaded in ' + secs + 's, ' + terr.querySelectorAll('.rowwrap').length + ' awards listed, starts "' + terr.innerText.replace(/\s+/g, ' ').slice(0, 90) + '"';
          if (terr.querySelector('.skel')) flags.push('FAIL: the Accounts page was still loading after 25 seconds'); else if (secs > 12) flags.push('SLOW: the Accounts page took ' + secs + ' seconds');
          const t = terr.innerText; if (BAD.test(t)) flags.push('FAIL: "' + BAD.exec(t)[0] + '" is on the Accounts page'); if (terr.querySelector('.note.err')) flags.push('FAIL: error on the Accounts page: ' + terr.querySelector('.note.err').innerText.slice(0, 160));
          if (w.document.documentElement.scrollWidth > w.innerWidth + 1) flags.push('FAIL: the Accounts page scrolls sideways at ' + w.innerWidth + 'px');
          a0.getElementById('nav-search').click(); } }                         // then test the search view like the other cases
      const ok = await settle(30000); r.ms = Math.round(performance.now() - t0);
      const app = appOf(); if (!app) { flags.push('FAIL: the page went away'); r.status = 'FAIL'; r.flags = flags; results.push(r); continue; }
      if (ok && !c.deep) for (let k = 0; k < 6 && app.getElementById('v-year') && app.getElementById('v-year').hidden && !app.getElementById('market').hidden; k++) await sleep(400);     // the 12-month figure is a separate request
      const s = read(app); Object.assign(r, { width: w.innerWidth, awards: s.n, total: s.total, year: s.year, hid: s.hid, notes: s.tags, chart: s.chart, filters: s.filters.slice(0, 90), holds: s.holds, sub: s.sub });
      if (!ok) flags.push('FAIL: still loading after 30 seconds');
      if (s.error) flags.push('FAIL: error shown: ' + s.error);
      if (s.bad) flags.push('FAIL: "' + s.bad + '" is on the page');
      if (s.wide) flags.push('FAIL: the page scrolls sideways at ' + w.innerWidth + 'px');
      if (errs.length) flags.push('FAIL: script error: ' + errs[0]);
      try { if (w.__xss) flags.push('FAIL: typed markup was run as code'); } catch (e) {}
      const expect = c.expect || 'some';
      if (c.note && !c.note.test(s.tags)) flags.push('FAIL: expected a note matching ' + c.note + ', saw: ' + (s.tags || 'none'));
      if (c.sumCheck && s.market && s.n && s.n < 100 && Math.abs(dollars(s.total) - s.listSum) > Math.max(s.listSum * .05, 1e5)) flags.push('FAIL: the chart total ' + s.total + ' does not match the ' + s.n + ' awards listed');
      if (s.hid && s.year) flags.push('FAIL: a 12-month figure is shown while matches are hidden (it would count the hidden ones)');
      if (expect === 'some' && !s.n) flags.push('FAIL: no results, and there should be some' + (s.note ? ' (' + s.note + ')' : ''));
      if (expect === 'none' && s.n) flags.push('SUSPECT: ' + s.n + ' results for a nonsense word');
      if (s.n && !s.market) flags.push('SUSPECT: awards listed but no chart');
      if (s.market && s.n >= 3 && !s.tiles && !app.querySelector('#v-chart svg')) flags.push('FAIL: the chart is empty');
      if (s.market && dollars(s.total) === null) flags.push('FAIL: the total is not a dollar figure: ' + s.total);
      for (const [key, label] of [['rel', 'mention it'], ['who', 'are that company']]) if (c[key] && s.n) {
        const hit = s.rows.filter(x => c[key].test(key === 'who' ? x.who : x.all)), share = hit.length / s.n; r[key === 'rel' ? 'relevant' : 'sameCompany'] = Math.round(share * 100) + '%';
        if (share < (key === 'who' ? .9 : .7)) { flags.push('SUSPECT: only ' + Math.round(share * 100) + '% of the awards listed ' + label);
          r.offTopic = s.rows.filter(x => !c[key].test(key === 'who' ? x.who : x.all)).slice(0, 3).map(x => x.all.slice(0, 130)); }
      }
      if (c.deep) { await sleep(2500); const d = app.getElementById('report'); if (!d || !d.open) flags.push('FAIL: the report link did not open the report'); else r.report = { opened: true, title: app.getElementById('r-title').textContent }; }
      else if (c.rep || c.noReport) {
        const rp = await report(app); r.report = rp;
        if (rp.missing) flags.push('NOTE: ' + rp.missing);
        else if (c.noReport) { if (!rp.hidden) flags.push('FAIL: the report button shows on subcontracts'); }
        else if (rp.hidden) { if (s.market && s.n >= 3) flags.push('SUSPECT: the report button is hidden with ' + s.n + ' awards'); }
        else if (!rp.opened) flags.push('FAIL: the report did not open');
        else { if (rp.bad) flags.push('FAIL: "' + rp.bad + '" is in the report'); if (rp.wide) flags.push('FAIL: the report scrolls sideways'); if (!rp.chart) flags.push('FAIL: the report has no flow chart');
          if (rp.heads.length < 3) flags.push('SUSPECT: the report has only ' + rp.heads.length + ' sections'); if (BAD.test(rp.title)) flags.push('FAIL: report title: ' + rp.title); }
      }
      if (c.drill && s.market) {                    // tap into the biggest block: the total should not grow, and the page should still work
        const tile = app.querySelector('#v-chart .tile:not(.other):not([disabled]), #v-chart .nd[role="button"]');      // a treemap block, or the first agency in the money flow
        if (tile) { const before = dollars(s.total); tile.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); const ok2 = await settle(25000), a2 = appOf(), s2 = a2 ? read(a2) : null;
          r.drill = s2 ? { awards: s2.n, total: s2.total, filters: s2.filters.slice(0, 90) } : null;
          if (!ok2 || !s2) flags.push('FAIL: tapping a block never finished loading');
          else { if (s2.error) flags.push('FAIL: after tapping a block: ' + s2.error); if (s2.bad) flags.push('FAIL: "' + s2.bad + '" after tapping a block');
            if (!s2.n) flags.push('SUSPECT: tapping a block left no awards'); if (before && dollars(s2.total) > before * 1.02) flags.push('SUSPECT: the total grew after narrowing (' + s.total + ' to ' + s2.total + ')'); } }
      }
      if (r.ms > 12000) flags.push('SLOW: ' + Math.round(r.ms / 1000) + ' seconds');
      if (!s.n && expect !== 'some' && !flags.length) r.empty = s.note || 'no results';
    } catch (e) { flags.push('FAIL: the sweep itself hit an error on this case: ' + String(e && e.message || e).slice(0, 160)); }
    r.flags = flags; r.status = flags.some(f => /^FAIL/.test(f)) ? 'FAIL' : flags.some(f => /^SUSPECT/.test(f)) ? 'SUSPECT' : flags.some(f => /^SLOW/.test(f)) ? 'SLOW' : r.empty ? 'EMPTY' : 'OK';
    results.push(r);
    console.log((i + 1) + '/' + CASES.length + ' ' + r.status + '  ' + c.n + (flags.length ? '  >>  ' + flags.join(' | ') : ''));
    await sleep(600);
  }
  for (const [k, v] of keep) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  try { w.close(); } catch (e) {}

  const count = s => results.filter(r => r.status === s).length;
  const summary = { ran: results.length, minutes: Math.round((Date.now() - t00) / 6000) / 10, OK: count('OK'), EMPTY: count('EMPTY'), SLOW: count('SLOW'), SUSPECT: count('SUSPECT'), FAIL: count('FAIL'), at: new Date().toISOString(), page: BASE, browser: navigator.userAgent.replace(/^.*(Chrome\/[\d.]+).*$/, '$1') };
  console.table(results.map(r => ({ '#': r.i, search: r.name, status: r.status, awards: r.awards, total: r.total, seconds: r.ms ? Math.round(r.ms / 100) / 10 : '', relevant: r.relevant || r.sameCompany || '', flags: (r.flags || []).join(' | ').slice(0, 140) })));
  window.QB_SWEEP = JSON.stringify({ summary, problems: results.filter(r => r.status !== 'OK' && r.status !== 'EMPTY'), all: results.map(r => ({ i: r.i, name: r.name, status: r.status, awards: r.awards, total: r.total, year: r.year, ms: r.ms, width: r.width, notes: r.notes, chart: r.chart, drill: r.drill, relevant: r.relevant, sameCompany: r.sameCompany, hid: r.hid, openedOn: r.openedOn, holds: r.holds, filters: r.filters, report: r.report && (r.report.heads ? r.report.heads.length + ' sections' : JSON.stringify(r.report)), empty: r.empty })) }, null, 1);
  console.log('SWEEP DONE: ' + JSON.stringify(summary) + '\nNow type copy(window.QB_SWEEP) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
