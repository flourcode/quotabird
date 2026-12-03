/* Checks the public-company table behind Market Check's "What they tell their investors" section against the SEC's own records.
   The SEC doesn't let another website read its data, so this has to run on an SEC page:
   1. Open https://data.sec.gov/submissions/CIK0000320193.json in Chrome (a page of raw data; that's expected).
   2. Press F12, open the Console, paste this whole file and press Enter. It takes about 20 seconds.
   3. When it prints "EDGAR CHECK DONE", type copy(window.QB_EDGAR) and press Enter, then paste the clipboard to Claude.
   For each company it reads: the name the SEC has for that number (to catch a wrong number), the tickers, the month the fiscal year ends,
   and the date of the latest annual and quarterly report. It makes one request per company (88), spaced out, and changes nothing. */
(async () => {
  const CO = [["0001467373","Accenture","ACN"],["0000796343","Adobe","ADBE"],["0000868857","AECOM","AECOM"],["0001368622","AeroVironment","AVAV"],["0001086222","Akamai","AKAM"],["0001652044","Alphabet","GOOGL"],["0001018724","Amazon","AMZN"],["0000002488","AMD","AMD"],["0002011286","Amentum","AMTM"],["0001441683","Appian","APPN"],["0001596532","Arista Networks","ANET"],["0000732717","AT&T","T"],["0001650372","Atlassian","TEAM"],["0000895564","BAE Systems","BAESY"],["0000012927","Boeing","BA"],["0001443646","Booz Allen Hamilton","BAH"],["0001372612","Box","BOX"],["0001730168","Broadcom","AVGO"],["0001486957","BWX Technologies","BWXT"],["0000016058","CACI International","CACI"],["0001402057","CDW","CDW"],["0000858877","Cisco Systems","CSCO"],["0001477333","Cloudflare","NET"],["0001058290","Cognizant","CTSH"],["0001699838","Confluent","CFLT"],["0001535527","CrowdStrike","CRWD"],["0000026324","Curtiss-Wright","CW"],["0001561550","Datadog","DDOG"],["0001571996","Dell Technologies","DELL"],["0001261333","DocuSign","DOCU"],["0001467623","Dropbox","DBX"],["0001688568","DXC Technology","DXC"],["0001707753","Elastic","ESTC"],["0001048695","F5 Networks","FFIV"],["0001262039","Fortinet","FTNT"],["0000040545","GE","GE"],["0001932393","GE HealthCare","GEHC"],["0001996810","GE Vernova","GEV"],["0000040533","General Dynamics","GD"],["0001645590","Hewlett Packard Enterprise","HPE"],["0000773840","Honeywell","HON"],["0000047217","HP Inc","HPQ"],["0001501585","Huntington Ingalls","HII"],["0000051143","IBM","IBM"],["0001362004","ICF International","ICFI"],["0000050863","Intel","INTC"],["0000052988","Jacobs Solutions","J"],["0001800667","JFrog","FROG"],["0001357615","KBR","KBR"],["0001069258","Kratos Defense","KTOS"],["0000202058","L3Harris Technologies","LHX"],["0001336920","Leidos","LDOS"],["0000936468","Lockheed Martin","LMT"],["0001032220","Maximus","MMS"],["0001049521","Mercury Systems","MRCY"],["0000789019","Microsoft","MSFT"],["0001441816","MongoDB","MDB"],["0000068505","Motorola Solutions","MSI"],["0001002047","NetApp","NTAP"],["0001133421","Northrop Grumman","NOC"],["0001045810","Nvidia","NVDA"],["0001660134","Okta","OKTA"],["0001341439","Oracle","ORCL"],["0001321655","Palantir","PLTR"],["0001327567","Palo Alto Networks","PANW"],["0000275880","Parsons","PSN"],["0001050377","PC Connection","CNXN"],["0001474432","Pure Storage","PSTG"],["0001107843","Qualys","QLYS"],["0001560327","Rapid7","RPD"],["0000101829","RTX Corp","RTX"],["0001571123","SAIC","SAIC"],["0002030781","SailPoint","SAIL"],["0001108524","Salesforce","CRM"],["0001583708","SentinelOne","S"],["0001373715","ServiceNow","NOW"],["0001640147","Snowflake","SNOW"],["0001353283","Splunk","SPLK"],["0001094285","Teledyne","TDY"],["0001660280","Tenable","TENB"],["0000831641","Tetra Tech","TTEK"],["0000217346","Textron","TXT"],["0000860731","Tyler Technologies","TYL"],["0001601548","V2X","V2X"],["0001393052","Veeva Systems","VEEV"],["0000732712","Verizon","VZ"],["0001327811","Workday","WDAY"],["0001713683","Zscaler","ZS"]];
  const sleep = ms => new Promise(r => setTimeout(r, ms)), norm = t => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const out = [], bad = [];
  for (const [cik, display, ticker] of CO) {
    const r = { cik, expect: display, ticker };
    try {
      const res = await fetch('https://data.sec.gov/submissions/CIK' + cik + '.json'); if (!res.ok) throw new Error('HTTP ' + res.status);
      const d = await res.json(), f = (d.filings && d.filings.recent) || { form: [], filingDate: [] };
      const latest = form => { const i = f.form.indexOf(form); return i < 0 ? '' : f.filingDate[i]; };
      r.name = d.name; r.tickers = d.tickers || []; r.fye = d.fiscalYearEnd || ''; r.k10 = latest('10-K'); r.q10 = latest('10-Q'); r.k8 = latest('8-K'); r.f20 = latest('20-F'); r.f40 = latest('40-F');
      r.lastFiling = f.filingDate[0] || '';
      const a = norm(display).slice(0, 5), nameOk = norm(d.name).includes(a) || (d.formerNames || []).some(x => norm(x.name).includes(a)), tickOk = !ticker || r.tickers.includes(ticker);
      if (!nameOk && !tickOk) r.problem = 'the SEC has this number as "' + d.name + '" (' + r.tickers.join(', ') + ')';
      else if (!tickOk) r.note = 'ticker is now ' + (r.tickers.join(', ') || 'none');
      if (!r.k10 && !r.f20 && !r.f40) r.note = (r.note ? r.note + '; ' : '') + 'no annual report among recent filings';
    } catch (e) { r.problem = 'could not read: ' + String(e && e.message || e).slice(0, 80); }
    out.push(r); if (r.problem) bad.push(r);
    await sleep(160);
  }
  console.table(out.map(r => ({ company: r.expect, secName: r.name, tickers: (r.tickers || []).join(','), fye: r.fye, annual: r.k10 || r.f20 || r.f40, problem: r.problem || r.note || '' })));
  window.QB_EDGAR = JSON.stringify({ at: new Date().toISOString(), checked: out.length, problems: bad.length, results: out });
  console.log('EDGAR CHECK DONE: ' + out.length + ' companies, ' + bad.length + ' problems. Now type copy(window.QB_EDGAR) and press Enter (it prints "undefined", that is normal), then paste the clipboard to Claude.');
})();
