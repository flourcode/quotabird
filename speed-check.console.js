/* QuotaBird speed check 2. Paste into the Chrome console on https://quotabird.com/ and leave it for up to 3 minutes.
   It asks USAspending for the AWS chart's four requests 1, 2, 3 and 4 at a time, three rounds each, and counts how often one gets held up.
   That tells us whether the site can safely ask two at a time (faster) or must stay at one.
   When it's done: copy(window.QB_SPEED) and paste the result back. */
(async () => {
  const iso = d => d.toISOString().slice(0, 10), end = new Date(), start = new Date(); start.setFullYear(end.getFullYear() - 1);
  const IT = ['5415', '5182', '5112', '5132', '5191', '3341'];
  const four = [[['amazon web services'], 1], [['amazon web services'], 2], [['AWS'], 1, IT], [['AWS'], 2, IT]];
  const req = ([keywords, page, naics]) => { const t = performance.now();
    return fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filters: Object.assign({ time_period: [{ start_date: iso(start), end_date: iso(end) }], award_type_codes: ['A', 'B', 'C', 'D'], keywords }, naics ? { naics_codes: { require: naics } } : {}),
        fields: ['Award ID', 'Recipient Name', 'Awarding Agency', 'Awarding Sub Agency', 'Funding Agency', 'Funding Sub Agency', 'Description', 'Start Date', 'Award Amount', 'End Date', 'NAICS', 'generated_internal_id'], sort: 'Award Amount', order: 'desc', limit: 100, page, subawards: false }) })
      .then(r => r.json()).then(() => Math.round(performance.now() - t), () => -1); };
  const out = { when: new Date().toISOString(), page: location.href, atOnce: {} };
  for (const n of [1, 2, 3, 4]) { const rounds = [];
    for (let k = 0; k < 3; k++) { console.log('QuotaBird speed check: ' + n + ' at a time, round ' + (k + 1) + ' of 3...');
      const t = performance.now(), times = []; for (let i = 0; i < 4; i += n) times.push(...await Promise.all(four.slice(i, i + n).map(req)));
      rounds.push({ allFourMs: Math.round(performance.now() - t), each: times }); await new Promise(r => setTimeout(r, 1500)); }
    const all = rounds.flatMap(r => r.each);
    out.atOnce[n] = { rounds, heldUp: all.filter(ms => ms > 2000 || ms < 0).length + ' of ' + all.length, typicalAllFourMs: rounds.map(r => r.allFourMs).sort((a, b) => a - b)[1] }; }
  const safe = [4, 3, 2, 1].find(n => out.atOnce[n].heldUp.startsWith('0 ')) || 1;
  out.verdict = 'Most that can be asked at once with none held up: ' + safe + '. All four then take about ' + out.atOnce[safe].typicalAllFourMs + ' ms (one at a time: ' + out.atOnce[1].typicalAllFourMs + ' ms).';
  window.QB_SPEED = JSON.stringify(out, null, 1); console.log(out); console.log(out.verdict); console.log('Done. Now run: copy(window.QB_SPEED)');
})();
