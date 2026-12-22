'use strict';
/* The reading screen: texts on the left, the job on the right. Everything a case, the check or training asks happens here. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const curly = (t) => String(t ?? '').replace(/(\d) (am|pm)\b/g, '$1\u00a0$2').replace(/(^|[\s(“‘[|…])'/g, '$1‘').replace(/'/g, '’').replace(/(^|[\s(|])"/g, '$1“').replace(/"/g, '”');
const esc = (t) => curly(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/"/g, '&quot;');
const plain = (t) => t.replace(/\[(.+?)::.+?\]/g, '$1').replace(/^~/, '');
const paras = (T, v) => T.text || T[v] || T.steady;
const lines = (T, v) => paras(T, v).flatMap((p) => p.split('|').map(plain));
function shuffled(list, seed) { // the same order every time this step is drawn, a different one for each person
  let h = 7; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const a = [...list]; for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 16) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a;
}

let R = null; // { mode, texts, run, ids, on, marks }
function paper(id) {
  const T = R.texts[id], v = R.run.vers?.[id] || 'steady';
  const html = paras(T, v).map((para, i) => `<p class="${para.startsWith('~') ? 'tiny' : ''}">` + para.split('|').map((s, j) => {
    const key = `${id}:${i}:${j}`, body = s.replace(/^~/, '').split(/(\[.+?::.+?\])/).map((x) => { const m = x.match(/^\[(.+?)::(.+?)\]$/); return m ? `<button class="gloss" data-gloss="${esc(m[2])}">${esc(m[1])}</button>` : esc(x); }).join('');
    return `<span class="s${R.marks.has(key) ? ' hl' : ''}" data-s="${key}">${body}</span>`;
  }).join(' ') + '</p>').join('');
  return `<article class="paper p-${T.kind}">${T.head ? `<h3>${esc(T.head)}</h3>` : ''}${html}</article>`;
}
function drawTexts() {
  const box = $('.texts'); if (!box) return;
  box.innerHTML = (R.ids.length > 1 ? `<div class="tabs" role="tablist">${R.ids.map((id) => `<button role="tab" aria-selected="${id === R.on}" data-tab="${id}">${esc(R.texts[id].title)}</button>`).join('')}</div>` : `<div class="tabs one">${esc(R.texts[R.ids[0]].title)}</div>`) + `<div class="sheet">${paper(R.on)}</div>`;
  $$('[data-tab]', box).forEach((b) => b.onclick = () => { R.on = b.dataset.tab; drawTexts(); });
  $$('.gloss', box).forEach((b) => b.onclick = (e) => { e.stopPropagation(); toast(`${b.textContent}: ${b.dataset.gloss}`); });
  const sheet = $('.sheet', box); sheet.classList.toggle('proving', !!R.prove);
  $$('.s', box).forEach((s) => {
    const k = s.dataset.s; if (R.good?.has(k)) s.classList.add('good'); if (R.bad?.has(k)) s.classList.add('miss');
    if (R.prove) { s.tabIndex = 0; s.setAttribute('role', 'button'); s.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); R.prove(k, s); } }; }
    s.onclick = () => { if (R.prove) return R.prove(k, s); R.marks.has(k) ? R.marks.delete(k) : R.marks.add(k); s.classList.toggle('hl'); };
  });
}
function showTexts(ids) {
  // A text keeps the version it was first shown in, so it never changes in the middle of a case.
  R.run.vers ||= {}; for (const id of ids) R.run.vers[id] ||= R.texts[id].full && levelOf(R.texts[id].skill) >= 1 ? 'full' : 'steady';
  R.ids = ids; R.on = ids[0]; R.prove = R.good = R.bad = null;
}
function frame(side, wide) {
  const pct = Math.round(R.i / R.steps.length * 100);
  $('#screen').innerHTML = `<div class="top framed"><button class="btn quiet" data-go="map">Back to the map</button><h3>${esc(R.title)}</h3><span class="grow"></span>${R.files ? '<button class="btn quiet" data-book>Notebook</button>' : ''}<span class="trail" role="progressbar" aria-label="Progress" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></span></div>
    <div class="read${wide ? ' wide' : ''}">${wide ? '' : '<section class="texts" aria-label="Texts"></section>'}<section class="job" aria-live="polite">${side}</section></div>`;
  screen = 'read'; if (!wide) drawTexts();
}
const say = (who, mood, text, cls = '') => `<div class="say ${cls}">${personSVG(who, { mood })}<p>${esc(text)}</p></div>`;
const sentence = (k) => { const [id, i, j] = k.split(':'); return plain(paras(R.texts[id], R.run.vers[id])[i].split('|')[j]); };
const fits = (k, group) => group.some((x) => curly(sentence(k)).includes(curly(x)));
function keysFor(group) { const out = []; for (const id of R.ids) paras(R.texts[id], R.run.vers[id]).forEach((p, i) => p.split('|').forEach((_, j) => { const k = `${id}:${i}:${j}`; if (fits(k, group)) out.push(k); })); return out; }

/* Choose an answer, then tap the line that proves it. */
function askQuestion(st, next, mode = 'practice') {
  showTexts(st.texts);
  const first = st.opts[0], opts = shuffled(st.opts, (S.name || 'x') + st.id + (R.run.again || ''));
  let tries = 0, given = first[0], code = null, misses = 0; const gone = new Set();
  const teach = mode === 'practice';
  const draw = (msg = '') => {
    frame(`<h2>${esc(st.ask)}</h2>${msg}<div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}" ${gone.has(i) ? 'disabled' : ''}>${esc(o[0])}</button>`).join('')}</div>`);
    $$('.opt').forEach((b) => b.onclick = () => pick(+b.dataset.i));
  };
  const pick = (i) => {
    const o = opts[i];
    if (o === first) return st.proof ? prove() : done(true);
    if (!tries++) { given = o[0]; code = o[1]; }
    if (teach && tries < 2) { gone.add(i); return draw(say('chief', 'calm', st.hint || 'Look again. Where does it say that?', 'hint')); }
    done(false);
  };
  const prove = () => {
    const left = [...st.proof], good = new Set(), bad = new Set(), many = left.length > 1;
    R.good = good; R.bad = bad;
    const panel = (msg = '') => { $('.job').innerHTML = `<h2>${esc(st.ask)}</h2><p class="picked">${esc(first[0])}</p>${msg}${say('chief', 'calm', st.ask2 || 'Where does it say that? Tap the line that proves it.')}<p class="count">${many ? `${good.size} of ${st.proof.length} lines found` : ''}</p>`; };
    R.prove = (k) => {
      if (good.has(k) || bad.has(k)) return;
      const g = left.findIndex((x) => fits(k, x));
      if (g >= 0) { left.splice(g, 1); good.add(k); if (!left.length) { R.prove = null; drawTexts(); return done(true); } panel(); if (R.ids.length > 1) { const nextId = left.length && keysFor(left[0])[0]?.split(':')[0]; if (nextId && teach && nextId !== R.on) panel(`<p class="nudge">Good. Now look in the other text.</p>`); } return drawTexts(); }
      misses++; bad.add(k);
      if (misses >= 3) { for (const x of left) keysFor(x).slice(0, 1).forEach((q) => good.add(q)); R.on = [...good].at(-1).split(':')[0]; R.prove = null; drawTexts(); return done(true); }
      const near = st.proof.some((x) => fits(k, x));
      panel(`<p class="nudge">${near ? 'You already have a line that shows that. Find the other half.' : misses === 1 ? 'That line is in the text, but it doesn’t prove this answer. Try another.' : 'Not that one either. One more try, then I’ll show you.'}</p>`); drawTexts();
    };
    panel(); drawTexts();
  };
  const done = (chosen) => {
    const right = chosen && !tries && misses < 2, proof = R.good?.size ? [...R.good].map(sentence).join(' … ') : (st.proof || []).map((g) => keysFor(g)[0]).filter(Boolean).map(sentence).join(' … ');
    if (!chosen && st.proof) { R.good = new Set(st.proof.map((g) => keysFor(g)[0]).filter(Boolean)); if (teach) { R.on = [...R.good][0]?.split(':')[0] || R.on; } else if (mode === 'check') R.good = null; }
    if (mode !== 'replay') answered({ skill: st.skill, mode: mode === 'again' ? 'practice' : mode, correct: right, hint: chosen && !right, question: st.ask, given: tries ? given : misses > 1 ? `${first[0]} (chose the wrong lines as proof)` : first[0], expected: first[0], proof, slip: tries ? code : 'proof' });
    if (right) R.run.right = (R.run.right || 0) + 1;
    const cheer = right ? 'Exactly right.' : chosen ? 'Got there.' : 'Not this time.';
    const text = mode === 'check' ? (chosen ? 'Noted. Next one.' : 'Noted. That was a tricky one.') : `${cheer} ${chosen ? '' : `The answer is “${first[0]}”. `}${st.why || ''}`;
    R.prove = null; drawTexts();
    $('.job').innerHTML = `<h2>${esc(st.ask)}</h2>${chosen || mode !== 'check' ? `<p class="picked">${esc(first[0])}</p>` : ''}${say(mode === 'practice' ? 'pip' : 'chief', right ? 'happy' : 'calm', text)}<button class="btn" data-next>Next</button>`;
    $('[data-next]').onclick = next; $('[data-next]').focus({ preventScroll: true });
  };
  draw();
}

const STEP = {
  talk(st, next) { frame('', true); talk({ title: R.title, lines: st.lines }, next); },
  q(st, next) { askQuestion(st, next, st.mode || R.mode); },

  /* The notebook holds three facts for each stop. */
  notes(st, next) {
    showTexts(st.texts); const all = shuffled([...st.keep, ...st.leave], (S.name || 'x') + st.id), on = new Set(); let tries = 0, firstPick = '';
    const draw = (msg) => {
      frame(`<h2>Your notebook has room for three facts.</h2><p>All six are true. Keep the three that help us most.</p>${msg || ''}<div class="opts facts">${all.map((f, i) => `<button class="opt" aria-pressed="${on.has(f)}" data-i="${i}">${esc(f)}</button>`).join('')}</div><button class="btn" data-keep ${on.size === 3 ? '' : 'disabled'}>Write these down</button>`);
      $$('.opt').forEach((b) => b.onclick = () => { const f = all[b.dataset.i]; on.has(f) ? on.delete(f) : on.size < 3 && on.add(f); $$('.opt').forEach((x) => x.setAttribute('aria-pressed', on.has(all[x.dataset.i]))); $('[data-keep]').disabled = on.size !== 3; });
      $('[data-keep]').onclick = () => {
        const good = [...on].filter((f) => st.keep.includes(f)).length; if (!tries++) firstPick = [...on].join(' / ');
        if (good < 3 && tries < 2) return draw(say('chief', 'calm', `${['None', 'One', 'Two'][good]} of those would help us catch somebody. Cross each one out in your head. Which would you miss?`, 'hint'));
        if (R.mode !== 'replay') answered({ skill: 'key-ideas', mode: 'practice', correct: good === 3 && tries === 1, hint: good === 3, question: 'Keep the three facts that help the case most.', given: firstPick, expected: st.keep.join(' / '), slip: 'D' });
        R.run.notes = [...(R.run.notes || []), ...st.keep];
        $('.job').innerHTML = `<h2>In the notebook</h2><ul class="kept">${st.keep.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>${say('pip', 'happy', good === 3 ? 'Those are the ones. I wrote down the cocoa as well. I can’t help it.' : 'These three do the work. The others are true, but nobody would miss them.')}<button class="btn" data-next>Next</button>`;
        $('[data-next]').onclick = next;
      };
    };
    draw();
  },

  /* Choose where to go. A wrong city is a short, silly trip and then another look at the clue. */
  city(st, next) {
    const names = Object.keys(st.cities), order = shuffled(names, (S.name || 'x') + st.id), been = new Set(R.run.been?.[st.id] || []);
    showTexts(st.texts); let given = null;
    const draw = (msg = '') => {
      frame(`<h2>${esc(st.ask)}</h2>${msg}<div class="opts">${order.map((id) => `<button class="opt" data-c="${id}" ${been.has(id) ? 'disabled' : ''}>${PLACES[id][0]}</button>`).join('')}</div>`);
      $$('.opt').forEach((b) => b.onclick = () => go(b.dataset.c));
    };
    const go = (id) => {
      if (id === st.right) return prove();
      given ||= PLACES[id][0]; been.add(id); ((R.run.been ||= {})[st.id] ||= []).push(id); save();
      travel(st.from, id, () => talk({ title: PLACES[id][0], lines: st.cities[id] }, () => { showTexts(st.texts); draw(say('chief', 'calm', st.hint, 'hint')); }));
    };
    const prove = () => {
      const wrong = been.size > 0;
      const q = { ...st, opts: [[PLACES[st.right][0]]], proof: st.proof };
      let misses = 0; const good = new Set(), bad = new Set(); R.good = good; R.bad = bad;
      const panel = (m = '') => { $('.job').innerHTML = `<h2>${esc(st.ask)}</h2><p class="picked">${esc(q.opts[0][0])}</p>${m}${say('chief', 'calm', st.ask2)}`; };
      R.prove = (k) => {
        if (fits(k, st.proof[0])) good.add(k); else { bad.add(k); misses++; if (misses < 3) { panel('<p class="nudge">True, but that line doesn’t settle it. Try another.</p>'); return drawTexts(); } keysFor(st.proof[0]).slice(0, 1).forEach((x) => good.add(x)); }
        R.on = [...good][0].split(':')[0]; R.prove = null; drawTexts();
        const right = !wrong && misses < 2;
        if (R.mode !== 'replay') answered({ skill: st.skill, mode: 'practice', correct: right, hint: !right, question: st.ask, given: given || (R.run.been?.[st.id]?.[0] && PLACES[R.run.been[st.id][0]][0]) || (misses > 1 ? `${PLACES[st.right][0]} (chose the wrong lines as proof)` : PLACES[st.right][0]), expected: PLACES[st.right][0], proof: sentence([...good][0]), slip: wrong ? 'P' : 'proof' });
        $('.job').innerHTML = `<h2>${esc(st.ask)}</h2><p class="picked">${esc(PLACES[st.right][0])}</p>${say('chief', 'happy', st.why)}<button class="btn" data-next>Travel to ${PLACES[st.right][0]}</button>`;
        $('[data-next]').onclick = () => travel(st.from, st.right, () => { R.run.route = [...(R.run.route || [st.from]), st.right]; R.run.breather = 1; next(); });
      };
      panel(); drawTexts();
    };
    draw();
  },

  /* Name the culprit, then attach the three lines that prove it. */
  warrant(st, next) {
    let wrong = null; const ruled = new Set(), lead = `<h2>Who took the clock?</h2>`;
    const cards = (msg = '') => {
      frame(`${lead}<p>The notebook says the culprit is left-handed, afraid of heights and allergic to cats. Read all four files.</p>${msg}<div class="suspects">${R.files.map((f) => `<button class="suspect" data-w="${f.who}" ${ruled.has(f.who) ? 'disabled' : ''}>${personSVG(f.who)}<h3>${esc(f.name)}</h3><p>${f.text[0].split('|').map(esc).join(' ')}</p></button>`).join('')}</div>`, true);
      $$('.suspect').forEach((b) => b.onclick = () => { const w = b.dataset.w; if (w === st.answer) return attach(); wrong ||= R.files.find((f) => f.who === w).name; ruled.add(w); cards(say('chief', 'calm', st.wrong[w], 'hint')); });
    };
    const attach = () => {
      const on = new Set(), all = shuffled(st.proofs, (S.name || 'x') + st.id); let misses = 0;
      const draw = (msg = '') => {
        frame(`<h2>The judge wants proof.</h2><p>Attach three pieces of evidence: one for her left hand, one for the heights and one for the cats.</p>${msg}<div class="opts facts">${all.map((p, i) => `<button class="opt" aria-pressed="${on.has(i)}" data-i="${i}">${esc(p[0])}</button>`).join('')}</div><button class="btn" data-send ${on.size === 3 ? '' : 'disabled'}>Send for the warrant</button>`, true);
        $$('.opt').forEach((b) => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.size < 3 && on.add(i); $$('.opt').forEach((x) => x.setAttribute('aria-pressed', on.has(+x.dataset.i))); $('[data-send]').disabled = on.size !== 3; });
        $('[data-send]').onclick = () => {
          const kinds = [...on].map((i) => all[i][1]).filter(Boolean);
          if (kinds.length < 3) { misses++; const miss = ['left', 'heights', 'cats'].filter((k) => !kinds.includes(k)).map((k) => ({ left: 'her left hand', heights: 'her fear of heights', cats: 'the cats' }[k])).join(' or '); return draw(say('chief', 'calm', `The judge sent it back. Nothing there proves ${miss}.`, 'hint')); }
          const right = !wrong && misses === 0, name = R.files.find((f) => f.who === st.answer).name;
          if (R.mode !== 'replay') answered({ skill: st.skill, mode: 'practice', correct: right, hint: !right, question: 'Who took the clock? Name the suspect and attach the proof.', given: wrong || (misses ? `${name} (chose the wrong evidence at first)` : name), expected: name, proof: st.proofs.filter((p) => p[1]).map((p) => p[0]).join(' … '), slip: wrong ? 'P' : 'proof' });
          frame(`<div class="stampwrap">${personSVG(st.answer, { mood: 'oops' })}<div class="stamp">Warrant granted</div></div>${say('chief', 'happy', st.why)}<button class="btn" data-next>Make the arrest</button>`, true);
          $('[data-next]').onclick = next;
        };
      };
      draw();
    };
    cards();
  },

  label(st, next) {
    showTexts(st.texts); const opts = shuffled(st.opts, (S.name || 'x') + st.id), gone = new Set(); let wrong = null;
    const draw = (msg = '') => {
      frame(`<h2>${esc(st.ask)}</h2>${msg}<div class="opts labels">${opts.map((o, i) => `<button class="opt" data-i="${i}" ${gone.has(i) ? 'disabled' : ''}>${esc(o[0])}</button>`).join('')}</div>`);
      $$('.opt').forEach((b) => b.onclick = () => {
        const o = opts[b.dataset.i]; if (o !== st.opts[0]) { wrong ||= o; gone.add(+b.dataset.i); return draw(say('chief', 'calm', o[2], 'hint')); }
        if (R.mode !== 'replay') answered({ skill: st.skill, mode: 'practice', correct: !wrong, hint: !!wrong, question: st.ask, given: (wrong || o)[0], expected: st.opts[0][0], slip: wrong?.[1] });
        $('.job').innerHTML = `<h2>The new label</h2><p class="plaque">${esc(o[0])}</p>${say('chief', 'happy', st.why)}<button class="btn" data-next>Send it to the museum</button>`; $('[data-next]').onclick = next;
      });
    };
    draw();
  },

  /* Training: Pip gets it wrong, somebody thinks aloud, one line at a time. */
  teach(st, next) {
    showTexts(['lesson']); let n = 0;
    const draw = () => {
      const [who, text, mk] = st.steps[n]; R.good = mk ? new Set(keysFor([mk])) : null;
      frame(`<h2>${esc(st.title)}</h2>${say(who, who === 'pip' ? 'happy' : 'calm', text, 'big')}<button class="btn" data-next>${n < st.steps.length - 1 ? 'Go on' : 'My turn'}</button>`);
      $('[data-next]').onclick = () => { if (++n < st.steps.length) draw(); else next(); }; $('[data-next]').focus({ preventScroll: true });
    };
    draw();
  },
  startTest(st, next) { R.run.right = 0; frame(`<div class="mid">${personSVG(st.host)}<h2>Now the real thing</h2><p>Three questions on a new text, with no hints. Two out of three makes the lens clearer.</p><button class="btn" data-next>I’m ready</button></div>`, true); $('[data-next]').onclick = next; },
  result(st, next) {
    const right = R.run.right || 0, pass = tested(st.id, right, 3), lv = levelOf(st.id), s = byId(st.id);
    if (S.cases.c1) S.cases.c1.breather = 0; const d = today(); if (!d.did.includes('Training: ' + s.label)) d.did.push('Training: ' + s.label); save();
    frame(`<div class="mid"><div class="biglens">${lensSVG(stateOf(st.id))}</div><h2>${pass ? (lv >= TOP ? 'As sharp as it gets' : 'The lens is clear') : 'Still a bit cloudy'}</h2><p>${right} out of 3. ${pass ? (lv >= TOP ? 'There is nothing left to polish on this one.' : 'Texts that use this lens will get a little trickier now, because you can take it.') : 'That’s fine. Lenses take more than one polish. We’ll leave this one until tomorrow.'}</p><button class="btn" data-next>Back to the map</button></div>`, true);
    $('[data-next]').onclick = next;
  }
};

function travel(from, to, then) {
  $('#layer').innerHTML = `<div class="travel">${worldSVG({ route: [from, to], pins: [{ id: from }, { id: to, on: 1 }] })}<div class="ticket"><h2>${PLACES[from][0]} to ${PLACES[to][0]}</h2><button class="btn" data-land>Arrive</button></div></div>`;
  $('[data-land]').onclick = () => { $('#layer').innerHTML = ''; then(); }; $('[data-land]').focus();
}

/* Runs a list of steps and remembers the place after each one. */
function play({ title, mode, texts, steps, run, files, end }) {
  R = { title, mode, texts, steps, run, files, marks: new Set(), i: run.i || 0, ids: [], end };
  const go = () => {
    if (R.i >= steps.length) return end();
    const next = () => { R.i++; run.i = R.i; save(); go(); };
    STEP[steps[R.i].t](steps[R.i], next);
  };
  go();
}
function showNotebook() {
  const kept = R.run.notes || [];
  $('#layer').innerHTML = `<div class="book" role="dialog" aria-label="Notebook"><div class="bookin"><div class="row"><h2>Notebook</h2><button class="btn quiet" data-shut>Close</button></div>${kept.length ? `<ul class="kept">${kept.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : '<p>Nothing in here yet, apart from a drawing of a sandwich.</p>'}<h2>The usual suspects</h2><div class="suspects small">${R.files.map((f) => `<div class="suspect">${personSVG(f.who)}<h3>${esc(f.name)}</h3><p>${f.text[0].split('|').map(esc).join(' ')}</p></div>`).join('')}</div></div></div>`;
  $('[data-shut]').onclick = () => { $('#layer').innerHTML = ''; }; $('[data-shut]').focus();
}
