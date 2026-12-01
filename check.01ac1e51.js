/* check.js: the five-question engine behind the checks (Rep, Partner, Territory, OLR, Brief).
   Each page passes a config: five questions, weights, a verdict function,
   attack lines and moves per pillar, a DM template and a hand-off.
   Deal Check and Pipeline Check keep their own scripts. See HANDOFF.md §16. */
'use strict';
(function () {
  const track = (n) => { if (typeof window.qbTrack === 'function') window.qbTrack(n); else (window.qbTrackQ = window.qbTrackQ || []).push(n); };
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const el = () => document.getElementById('screen');
  const show = (html) => { const e = el(); e.classList.remove('enter'); e.innerHTML = html; void e.offsetWidth; e.classList.add('enter'); focusScreen(e); window.scrollTo({ top: 0 }); };
  const VAL = { yes: 92, sort: 50, no: 8 };
  const CODE = { yes: 'y', sort: 's', no: 'n' }, UNCODE = { y: 'yes', s: 'sort', n: 'no' };
  const WORD = { yes: 'Yes', sort: 'Sort of', no: 'No' };
  const clearHash = () => { try { history.replaceState(history.state, '', location.pathname); } catch {} };
  /* ── shared behaviors: history, focus, native share, menu ── */
  let restoring = false;
  // Each screen is a history entry, so the phone's back gesture steps back a screen instead of leaving.
  function nav(st) {
    if (restoring) return;
    const cur = history.state && history.state.sc;
    const same = cur && JSON.stringify(cur) === JSON.stringify(st);
    try { (same ? history.replaceState : history.pushState).call(history, { sc: st }, '', location.href); } catch {}
  }
  // Focus the new screen's heading so keyboard and screen-reader users land where the content is.
  function focusScreen(e) {
    const f = e.querySelector('.question') || e.querySelector('.question-lg') || e.querySelector('.verdict') || e.querySelector('h1');
    if (f) { f.setAttribute('tabindex', '-1'); try { f.focus({ preventScroll: true }); } catch {} }
  }
  // On a phone, Share opens the share sheet (Slack, Teams, Messages). Elsewhere it copies.
  const askLink = (seed) => '/ask-mark/#ask=' + encodeURIComponent(String(seed || '').slice(0, 2400));
  function shareOut(btn, block, title) {
    const lines = block.split('\n'); const url = lines[lines.length - 1]; const text = lines.slice(0, -1).join('\n').trim();
    const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    const copy = () => copyText(block).then(() => { btn.textContent = 'Copied ✓'; }).catch(() => { btn.textContent = "Couldn't copy"; });
    if (navigator.share && touch) {
      navigator.share({ title, text, url }).then(() => { btn.textContent = 'Shared ✓'; }).catch((e) => { if (!e || e.name !== 'AbortError') copy(); });
    } else copy();
  }
  document.addEventListener('click', (e) => { document.querySelectorAll('details.menu[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('details.menu[open]').forEach(d => { d.open = false; d.querySelector('summary').focus(); }); });
  

  function copyText(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
      document.body.appendChild(ta);
      if (/iP(hone|ad|od)/.test(navigator.userAgent)) {
        ta.contentEditable = 'true'; ta.readOnly = false;
        const r = document.createRange(); r.selectNodeContents(ta);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        ta.setSelectionRange(0, text.length);
      } else { ta.select(); }
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) return Promise.resolve();
    } catch (e) {}
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return Promise.reject(new Error('no clipboard'));
  }


  /* Sticky start: once the start button scrolls out of view, a copy rides at the bottom of the screen.
     It disappears when the check starts and while the booking section is on screen. */
  function stickyStart() {
    const screen = document.getElementById('screen'); if (!screen || !('IntersectionObserver' in window)) return;
    const bar = document.createElement('div'); bar.className = 'startbar'; bar.hidden = true;
    bar.innerHTML = '<button class="btn btn-primary btn-lg" type="button"></button>';
    document.body.appendChild(bar);
    const btn = bar.querySelector('button');
    let prepOut = false, aboutIn = false, footIn = false;
    const update = () => { const prep = document.getElementById('prep'); if (prep) btn.textContent = prep.textContent; bar.hidden = !(prep && prepOut && !aboutIn && !footIn); };
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.target.id === 'prep') prepOut = !e.isIntersecting && e.boundingClientRect.top < 0; else if (e.target.id === 'about') aboutIn = e.isIntersecting; else footIn = e.isIntersecting; });
      update();
    });
    const watch = () => { io.disconnect(); prepOut = false; const prep = document.getElementById('prep'), about = document.getElementById('about'), foot = document.querySelector('.sitefoot');
      if (prep) io.observe(prep); if (about) io.observe(about); if (foot) io.observe(foot); update(); };
    new MutationObserver(watch).observe(screen, { childList: true });
    watch();
    btn.onclick = () => { window.scrollTo({ top: 0 }); const prep = document.getElementById('prep'); if (prep) prep.click(); };
  }

  /* The scoring itself, with no page attached. CheckTool uses it, and Ask QuotaBird loads the same
     function to score a check's five answers, so the two can never disagree. */
  function scoreWith(cfg, a) {
    const P = cfg.questions;
    let total = 0, wsum = 0;
    P.forEach(p => { total += VAL[a[p.k]] * cfg.weights[p.k]; wsum += cfg.weights[p.k]; });
    total = Math.round(total / wsum);
    if (cfg.capOnNo !== false && P.some(p => a[p.k] === 'no')) total = Math.min(total, 74);
    const ranked = P.slice().sort((x, y) => (VAL[a[x.k]] - VAL[a[y.k]]) || (cfg.weights[y.k] - cfg.weights[x.k]));
    const weak = ranked[0];
    const v = cfg.verdict(a, total, weak);
    const moves = ranked.filter(p => a[p.k] !== 'yes').slice(0, 3).map(p => cfg.moves[p.k]);
    // The literal count: yes is one, sort of is a half. This is the number people see.
    const proven = P.reduce((n, p) => n + (a[p.k] === 'yes' ? 1 : a[p.k] === 'sort' ? .5 : 0), 0);
    const provenText = (proven % 1 ? Math.floor(proven) + '½' : String(proven)) + ' of ' + P.length + ' ' + (cfg.countNoun || 'proven');
    const meta = (cfg.count === false ? '' : provenText + '. ') + 'Weakest: ' + weak.n.toLowerCase() + '.';
    return Object.assign({ total, weak, moves, answers: a, proven, provenText, meta }, v);
  }
  window.QBCheckScore = scoreWith;

  window.CheckTool = function (cfg) {
    const answerOf = (s) => (cfg.answers && cfg.answers[s.label]) || s.label;   // the verdict, worded as an answer to the tool's question
    const P = cfg.questions;
    let answers = {}, lastScore = null, shared = false;
    const INTRO_HTML = el().innerHTML;

    const score = (a) => scoreWith(cfg, a);
    const encode = () => P.map(p => CODE[answers[p.k]]).join('');
    function readHash() {
      const h = (location.hash || '').replace(/^#/, '');
      if (!/^[ysn]{5}$/.test(h)) return false;
      answers = {}; P.forEach((p, i) => answers[p.k] = UNCODE[h[i]]); return true;
    }
    const shareLink = () => (location.origin && location.origin !== 'null' ? location.origin + location.pathname : cfg.url) + '#' + encode();
    // The hand-off to Ask Mark: the verdict and the five answers as the person's own first message. It travels in
    // the URL fragment, which never reaches the server or analytics, and the chat drops it on arrival.
    const sent = (t) => { t = String(t || '').trim(); return !t ? '' : /[.!?]$/.test(t) ? t : t + '.'; };
    const askSeed = (s, firstMove) => [`I just ran your ${cfg.name}. It says: ` + [answerOf(s), s.meta, s.attack].map(sent).filter(Boolean).join(' '),
      'My answers:\n' + P.map(p => `${p.n[0] + p.n.slice(1).toLowerCase()}: ${WORD[answers[p.k]] || ''}`).join('\n'),
      firstMove ? `The page says to do this first: ${firstMove}` : '',
      'What would you do with this?'].filter(Boolean).join('\n\n');
    function shareBlock(s) {
      const dots = { yes: '●', sort: '◐', no: '○' };
      return `${cfg.name} · ${answerOf(s)}\n${s.meta}\n` + P.map(p => dots[answers[p.k]]).join(' ') + '\n' + P.map(p => p.n).join(' · ')
        + `\n\n${s.attack}\n${shareLink()}`;
    }

    function intro() { show(INTRO_HTML); bind(); }
    function home() { nav(['h']); answers = {}; clearHash(); intro(); }
    function bind() { const b = document.getElementById('prep'); if (b) b.onclick = () => { track(cfg.slug + '_start'); ask(0); }; }


    // Context above every question: the tool and the question the user tapped on the shelf, in their words.
    const CTX_TOOL = ((document.querySelector('.tool-name') || {}).textContent || '').trim();
    const CTX_H = ((document.querySelector('#screen h1') || {}).textContent || '').trim();
    const ctx = (i) => !CTX_H ? '' : i === 0
      ? `<div class="ctx ctx-lead"><span class="ctx-tool">${esc(CTX_TOOL)}</span><h1 class="ctx-h">${esc(CTX_H)}</h1><p class="ctx-sub">Five questions, about a minute.</p></div>`
      : `<div class="ctx"><span class="ctx-tool">${esc(CTX_TOOL)}</span> · ${esc(CTX_H)}</div>`;
    function ask(i) {
      nav(['q', i]);
      const p = P[i];
      show(`${ctx(i)}
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${P.length}" aria-valuenow="${i + 1}">${P.map((_, j) => `<i class="${j <= i ? 'done' : ''}"></i>`).join('')}</div>
    <span class="overline">${p.n} · question ${i + 1} of ${P.length}</span>
    <div class="question">${esc(p.q)}</div>
    <div class="choice-group" role="group" aria-label="${esc(p.q)}">
      <button class="choice" data-v="yes" type="button">Yes</button>
      <button class="choice" data-v="sort" type="button">Sort of</button>
      <button class="choice" data-v="no" type="button">No</button>
    </div>
    ${i > 0 ? '<button class="btn btn-text" id="back" type="button">← Back</button>' : ''}`);
      el().querySelectorAll('.choice').forEach(b => b.onclick = () => {
        answers[p.k] = b.dataset.v;
        if (navigator.vibrate) navigator.vibrate(8);
        setTimeout(() => (i + 1 < P.length ? ask(i + 1) : result(false)), 120);
      });
      const back = document.getElementById('back'); if (back) back.onclick = () => history.back();
    }

    document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[data-aside]'); if (a) track(cfg.slug + '_fedhoo'); });
    function result(isShared) {
      const s = score(answers); lastScore = s;
      nav(['r']);
      if (!restoring) track(cfg.slug + (isShared ? '_verdict_shared' : '_verdict'));   // a back/forward restore is not a new verdict
      const firstMove = s.moves[0] || cfg.noMove;
      show(`
    ${isShared ? `<div class="banner">Someone sent you this verdict. <button id="runMine" type="button">Run your own →</button></div>` : ''}
    <div class="verdict verdict-${s.cls}">
      <div class="verdict-word">${esc(answerOf(s))}</div>
      <div class="verdict-meta">${esc(s.meta)}</div>
      <div class="verdict-attack">${esc(s.attack)}</div>
      ${s.sub ? `<div class="verdict-sub">${esc(s.sub)}</div>` : ''}
    </div>
    <div class="list" aria-label="Your answers">
      ${P.map(p => `<div class="list-item compact"><span class="headline">${p.n}</span><span class="trailing${answers[p.k] === 'no' ? ' v-no' : ''}">${WORD[answers[p.k]]}</span></div>`).join('')}
    </div>
    <div class="card">
      <span class="overline">${esc(cfg.askedBy)}</span>
      <p class="lede">“${esc(cfg.grill[s.weak.k])}”</p>
      <span class="overline" style="margin-top:16px;">Do this first</span>
      <p class="lede">${esc(firstMove)}</p>
    </div>
    ${cfg.grillSet ? `<button class="btn btn-tonal btn-lg btn-full" id="grill" type="button" style="margin-top:16px;">${esc(cfg.grillLabel || 'Grill me')}</button>` : ''}
    
    <div class="card mark-card" style="margin-top:20px;">
      <h3>${esc(cfg.mark.title(s))}</h3>
      <p>${esc(cfg.mark.body)}</p>
      <a class="btn btn-primary btn-lg btn-full" id="askMarkBtn" href="${askLink(askSeed(s, firstMove))}" style="margin-top:14px;">Ask Mark about this</a>
      <p class="fine ask-fine">Want the blunt version? The AI version of me, with your answers already in.</p>
      <a class="btn btn-tonal btn-full" id="bookBtn" href="https://calendly.com/markflournoy/chat-with-mark?utm_source=quotabird&utm_medium=${cfg.slug}&utm_content=after_score&a1=${encodeURIComponent(cfg.name + ': ' + s.label.toLowerCase() + '. ' + s.meta)}" target="_blank" rel="noopener">Grab 20 minutes with the real Mark</a>
      <p class="dm-alt"><button class="linkbtn" id="dmBtn" type="button">or message me on LinkedIn</button></p>
      <p class="fine" style="text-align:center;margin:8px 0 0;">Free. If I can't help, I'll say so. The LinkedIn link copies a note you can paste.</p>
      ${(() => { const o = cfg.offer && cfg.offer(s); return o ? `<p class="offer-line">${esc(o.text)} <a href="${o.href}">${esc(o.label)} →</a></p>` : ''; })()}
    </div>
    ${(() => { const h = typeof cfg.handoff === 'function' ? cfg.handoff(s, answers) : cfg.handoff; return h ? `<div class="card card-accent">
      <span class="overline">${esc(h.overline)}</span>
      <p class="lede">${esc(h.text)}</p>
      <a class="btn btn-tonal btn-full" href="${h.href}" style="margin-top:14px;">${esc(h.label)}</a>
    </div>` : ''; })()}
    ${(() => { const a = typeof cfg.aside === 'function' ? cfg.aside(s, answers) : null; return a ? `<p class="aside-link">${esc(a.text)} <a href="${a.href}" target="_blank" rel="noopener" data-aside="1">${esc(a.label)} ↗</a></p>` : ''; })()}
        <div class="btn-row center" style="margin-top:14px;">
      <button class="btn btn-text" id="brief" type="button">Copy the brief</button>
      <button class="btn btn-text" id="printBtn" type="button">Print</button>
      <button class="btn btn-text" id="copy" type="button">Share</button>
      <button class="btn btn-text" id="again" type="button">Start over</button>
    </div>`);
      const rm = document.getElementById('runMine'); if (rm) rm.onclick = () => { answers = {}; clearHash(); ask(0); };
      const bk = document.getElementById('bookBtn'); if (bk) bk.addEventListener('click', () => track(cfg.slug + '_book'));
      const am = document.getElementById('askMarkBtn'); if (am) am.addEventListener('click', () => track(cfg.slug + '_ask_mark'));
      const g = document.getElementById('grill'); if (g) g.onclick = () => { track(cfg.slug + '_grill'); grillStep = 0; grillOuch = 0; shark = null; if (cfg.sharks) pickShark(); else grill(); };
      document.getElementById('again').onclick = () => { answers = {}; clearHash(); ask(0); };
      document.getElementById('copy').onclick = (e) => {
        const btn = e.currentTarget; track(cfg.slug + '_share');
        try { history.replaceState(history.state, '', '#' + encode()); } catch {}
        shareOut(btn, shareBlock(s), cfg.name);
      };
      { const bf = document.getElementById('brief'); if (bf) bf.onclick = () => { track(cfg.slug + '_brief'); copyText(shareBlock(s)).then(() => { bf.textContent = 'Copied \u2713'; }).catch(() => { bf.textContent = "Couldn't copy"; }); };
        const pr = document.getElementById('printBtn'); if (pr) pr.onclick = () => { track(cfg.slug + '_print'); const h = document.documentElement; h.classList.add('print-brief'); const done = () => { h.classList.remove('print-brief'); removeEventListener('afterprint', done); }; addEventListener('afterprint', done); window.print(); }; }
      document.getElementById('dmBtn').onclick = (e) => {
        const btn = e.currentTarget; track(cfg.slug + '_dm_copy');
        copyText(cfg.dm(s)).then(() => { btn.textContent = 'Copied ✓'; window.open('https://www.linkedin.com/in/markflournoy/', '_blank', 'noopener'); })
          .catch(() => { btn.textContent = "Couldn't copy"; });
      };
    }

    /* Grill: the room asks three questions about the weakest pillar */
    let grillStep = 0, grillOuch = 0, shark = null;
    function pickShark() {
      nav(['sh']);
      const s = lastScore;
      show(`
    <span class="overline">${esc(cfg.grillBy || 'The room')}</span>
    <div class="question">${esc(cfg.sharkPrompt || "Who's in the room?")}</div>
    <div class="choice-group" role="group" aria-label="Who is in the room">
      ${Object.keys(cfg.sharks).map(id => `<button class="choice" data-shark="${id}" type="button">${esc(cfg.sharks[id].name)}</button>`).join('')}
    </div>
    <button class="btn btn-text" id="back" type="button">← The verdict</button>`);
      el().querySelectorAll('[data-shark]').forEach(b => b.onclick = () => { shark = b.dataset.shark; track(cfg.slug + '_shark'); grillStep = 0; grillOuch = 0; grill(); });
      document.getElementById('back').onclick = () => result(false);
    }
    function grill() {
      const s = lastScore;
      const qs = (shark && cfg.sharks[shark].qs[s.weak.k]) || cfg.grillSet[s.weak.k];
      if (grillStep >= 3) return grillDone();
      nav(['g', grillStep, grillOuch, shark]);
      show(`
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${grillStep + 1}">${[0,1,2].map(j => `<i class="${j <= grillStep ? 'done' : ''}"></i>`).join('')}</div>
    <span class="overline">${esc(shark ? cfg.sharks[shark].name : (cfg.grillBy || 'The room'))} · question ${grillStep + 1} of 3</span>
    <div class="question-lg">“${esc(qs[grillStep])}”</div>
    <div class="choice-group" role="group" aria-label="Can you answer this?">
      <button class="choice" data-v="ok" type="button">I can answer that</button>
      <button class="choice" data-v="ouch" type="button">Ouch</button>
    </div>`);
      el().querySelectorAll('.choice').forEach(b => b.onclick = () => {
        if (b.dataset.v === 'ouch') grillOuch++;
        if (navigator.vibrate) navigator.vibrate(8);
        grillStep++; setTimeout(grill, 120);
      });
    }
    function grillDone() {
      nav(['gd', grillOuch, shark]);
      const s = lastScore, w = s.weak;
      const L = cfg.grillLines || {};
      const verdict = grillOuch === 0 ? (L.clean || 'You would survive.') : grillOuch === 1 ? (L.one || 'You would mostly survive. One hole left.') : (L.bad || 'You wouldn\'t survive.');
      const who = shark ? cfg.sharks[shark].name : (cfg.grillBy || 'The room');
      const line = grillOuch === 0 ? (L.cleanSub || `Three ${w.n.toLowerCase()} questions, three answers. Bring the proof anyway.`)
                 : `You couldn't answer ${grillOuch} of 3 from ${who.startsWith('The ') ? who[0].toLowerCase() + who.slice(1) : who}. The one you can't bluff is ${w.n.toLowerCase()}.`;
      show(`
    <span class="overline">Verdict</span>
    <h1 style="margin-top:8px;">${esc(verdict)}</h1>
    <p class="dek">${esc(line)}</p>
    <div class="card"><span class="overline">${esc(cfg.fixLabel || 'Before the room')}</span>
      <p class="lede">${esc(cfg.fix[w.k])}</p></div>
    <div class="btn-row center" style="margin-top:8px;">
      <button class="btn btn-text" id="back2" type="button">← The verdict</button>
    </div>
    <div class="card mark-card" style="margin-top:20px;">
      <h3>${esc(cfg.mark.title(s))}</h3>
      <p>${esc(cfg.mark.body)}</p>
      <a class="btn btn-primary btn-lg btn-full" id="askMarkBtn" href="${askLink(askSeed(s, s.moves[0] || cfg.noMove))}" style="margin-top:14px;">Ask Mark about this</a>
      <p class="fine ask-fine">Want the blunt version? The AI version of me, with your answers already in.</p>
      <a class="btn btn-tonal btn-full" id="bookBtn" href="https://calendly.com/markflournoy/chat-with-mark?utm_source=quotabird&utm_medium=${cfg.slug}&utm_content=after_grill&a1=${encodeURIComponent(cfg.name + ': ' + s.label.toLowerCase() + '. ' + s.meta)}" target="_blank" rel="noopener">Grab 20 minutes with the real Mark</a>
      <p class="dm-alt"><button class="linkbtn" id="dmBtn" type="button">or message me on LinkedIn</button></p>
      <p class="fine" style="text-align:center;margin:8px 0 0;">Free. If I can't help, I'll say so. The LinkedIn link copies a note you can paste.</p>
    </div>`);
      document.getElementById('back2').onclick = () => result(false);
      { const bk = document.getElementById('bookBtn'); if (bk) bk.addEventListener('click', () => track(cfg.slug + '_book_after_grill')); }
      { const am = document.getElementById('askMarkBtn'); if (am) am.addEventListener('click', () => track(cfg.slug + '_ask_mark_after_grill')); }
      const text = cfg.dmGrill ? cfg.dmGrill(s, grillOuch) : cfg.dm(s);
      document.getElementById('dmBtn').onclick = (e) => { const btn = e.currentTarget; track(cfg.slug + '_dm_copy');
        copyText(text).then(() => { btn.textContent = 'Copied ✓'; window.open('https://www.linkedin.com/in/markflournoy/', '_blank', 'noopener'); }).catch(() => { btn.textContent = "Couldn't copy"; }); };
    }

    /* Boot */
    const lh = document.getElementById('logoHome'); if (lh) lh.onclick = home;
    stickyStart();
    bind();
    try { history.replaceState({ sc: ['h'] }, '', location.href); } catch {}
    if (readHash()) result(true);
    else if (location.hash === '#start') { clearHash(); const b = document.getElementById('prep'); if (b) b.click(); }   // the home page's front door lands on question 1
    window.addEventListener('popstate', (e) => {
      const st = e.state && e.state.sc; restoring = true;
      const complete = P.every(p => answers[p.k]);
      try {
        if (!st || st[0] === 'h') intro();
        else if (st[0] === 'q') ask(st[1]);
        else if (st[0] === 'r' && complete) result(false);
        else if (st[0] === 'sh' && lastScore) pickShark();
        else if (st[0] === 'g' && lastScore) { grillStep = st[1]; grillOuch = st[2]; shark = st[3]; grill(); }
        else if (st[0] === 'gd' && lastScore) { grillStep = 3; grillOuch = st[1]; shark = st[2]; grillDone(); }
        else intro();
      } finally { restoring = false; }
    });
    window.addEventListener('hashchange', () => { if (readHash()) result(true); });
    window.QB_TEST = { score, P };
  };
})();
