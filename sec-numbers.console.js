/* Tests whether the SEC's own data is clean enough to show each company's revenue (and growth, and backlog) in Market Check.
   Nothing is built on this yet: the result decides whether it's worth building.
   1. Open https://data.sec.gov/submissions/CIK0000320193.json in Chrome.
   2. Press F12, open the Console, paste this whole file and press Enter. It takes about a minute and a half.
   3. When it prints "SEC NUMBERS DONE", type copy(window.QB_SECNUM) and press Enter, then paste the clipboard to Claude.
   Per company it asks for five reported figures (four ways companies label revenue, plus work under contract not yet billed),
   and keeps the last two years of quarterly and annual values. About 425 small requests, spaced out. It changes nothing. */
(async () => {
  const CO = [["0001467373","Accenture"],["0000796343","Adobe"],["0000868857","AECOM"],["0001368622","AeroVironment"],["0001086222","Akamai"],["0001652044","Alphabet"],["0001018724","Amazon"],["0000002488","AMD"],["0002011286","Amentum"],["0001441683","Appian"],["0001596532","Arista Networks"],["0000732717","AT&T"],["0001650372","Atlassian"],["0000012927","Boeing"],["0001443646","Booz Allen Hamilton"],["0001372612","Box"],["0001730168","Broadcom"],["0001486957","BWX Technologies"],["0000016058","CACI International"],["0001402057","CDW"],["0000858877","Cisco Systems"],["0001477333","Cloudflare"],["0001058290","Cognizant"],["0001535527","CrowdStrike"],["0000026324","Curtiss-Wright"],["0001561550","Datadog"],["0001571996","Dell Technologies"],["0001261333","DocuSign"],["0001467623","Dropbox"],["0001688568","DXC Technology"],["0001707753","Elastic"],["0001048695","F5"],["0001262039","Fortinet"],["0000040545","GE"],["0001932393","GE HealthCare"],["0001996810","GE Vernova"],["0000040533","General Dynamics"],["0001645590","Hewlett Packard Enterprise"],["0000773840","Honeywell"],["0000047217","HP Inc"],["0001501585","Huntington Ingalls"],["0000051143","IBM"],["0001362004","ICF International"],["0000050863","Intel"],["0000052988","Jacobs Solutions"],["0001800667","JFrog"],["0001357615","KBR"],["0001069258","Kratos Defense"],["0000202058","L3Harris Technologies"],["0001336920","Leidos"],["0000936468","Lockheed Martin"],["0001032220","Maximus"],["0001049521","Mercury Systems"],["0000789019","Microsoft"],["0001441816","MongoDB"],["0000068505","Motorola Solutions"],["0001002047","NetApp"],["0001133421","Northrop Grumman"],["0001045810","Nvidia"],["0001660134","Okta"],["0001341439","Oracle"],["0001321655","Palantir"],["0001327567","Palo Alto Networks"],["0000275880","Parsons"],["0001050377","PC Connection"],["0001474432","Everpure"],["0001107843","Qualys"],["0001560327","Rapid7"],["0000101829","RTX Corp"],["0001571123","SAIC"],["0002030781","SailPoint"],["0001108524","Salesforce"],["0001583708","SentinelOne"],["0001373715","ServiceNow"],["0001640147","Snowflake"],["0001094285","Teledyne"],["0001660280","Tenable"],["0000831641","Tetra Tech"],["0000217346","Textron"],["0000860731","Tyler Technologies"],["0001601548","V2X"],["0001393052","Veeva Systems"],["0000732712","Verizon"],["0001327811","Workday"],["0001713683","Zscaler"]];
  const TAGS = ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax', 'RevenueFromContractWithCustomerIncludingAssessedTax', 'SalesRevenueNet', 'RevenueRemainingPerformanceObligation'];
  const sleep = ms => new Promise(r => setTimeout(r, ms)), days = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const out = [];
  for (const [cik, name] of CO) {
    const r = { cik, name, tags: {} };
    for (const tag of TAGS) {
      try {
        const res = await fetch('https://data.sec.gov/api/xbrl/companyconcept/CIK' + cik + '/us-gaap/' + tag + '.json');
        if (res.status === 404) { await sleep(120); continue; }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const d = await res.json(), u = (d.units && (d.units.USD || Object.values(d.units)[0])) || [];
        const seen = new Map();                                   // one value per period: the latest filing wins (restatements)
        for (const x of u) { const k = (x.start || '') + '>' + x.end; if (!seen.has(k) || x.filed > seen.get(k).filed) seen.set(k, x); }
        const all = [...seen.values()].filter(x => x.end >= '2024-06-01');
        const pick = (lo, hi) => all.filter(x => x.start && days(x.start, x.end) >= lo && days(x.start, x.end) <= hi).sort((a, b) => a.end < b.end ? 1 : -1).slice(0, 9).map(x => [x.start, x.end, x.val, x.form, x.filed]);
        const point = all.filter(x => !x.start).sort((a, b) => a.end < b.end ? 1 : -1).slice(0, 6).map(x => [x.end, x.val, x.form, x.filed]);
        const t = { q: pick(80, 100), y: pick(350, 380) }; if (point.length) t.p = point;
        if (t.q.length || t.y.length || point.length) r.tags[tag] = t;
      } catch (e) { r.tags[tag] = { error: String(e && e.message || e).slice(0, 60) }; }
      await sleep(120);
    }
    out.push(r);
    if (out.length % 10 === 0) console.log(out.length + ' of ' + CO.length + '...');
  }
  const has = t => out.filter(r => Object.keys(r.tags).some(k => k !== 'RevenueRemainingPerformanceObligation' && r.tags[k].q && r.tags[k].q.length)).length;
  window.QB_SECNUM = JSON.stringify({ at: new Date().toISOString(), companies: out.length, results: out });
  console.log('SEC NUMBERS DONE: ' + out.length + ' companies, ' + has() + ' with recent quarterly revenue. Now type copy(window.QB_SECNUM) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude. It is a big paste; a file is fine too.');
})();
