'use strict';
const WHO = { chief: 'Chief Moana Tait', pip: 'Pip Okafor', kea: 'Exhibit B', ondine: 'Ondine Farthing', gloria: 'Gloria Spin', hush: 'Barnaby Hush', kipper: 'Kipper Redding', waffle: 'Lord Ambrose Waffle', polly: 'Doctor Polly Syllable', rhys: 'Rhys Verse', paige: 'Paige Turner', dit: 'Dit', devi: 'Miss Devi', bee: 'Auntie Bee', daniel: 'Daniel Pereira', boon: 'Boon Lim', mei: 'Mei Tan', yusuf: 'Yusuf', ravi: 'Ravi Nathan', ditto: 'Ditto', goh: 'Mr Goh', innkeeper: 'The innkeeper', kwan: 'Kwan Li Ting', rosni: 'Madam Rosni', clerk5: 'The hotel clerk', nurul: 'Nurul', dube: 'Mr Dube', levin: 'Miss Levin', lerato: 'Lerato Mokoena', thabo: 'Thabo Molefe', fortuin: 'Mrs Fortuin', zanele: 'Doctor Zanele Dlamini', photog: 'The photographer', porter: 'The night porter', igshaan: 'Igshaan Davids', ranger: 'Ranger September', landlady: 'The landlady', tariq: 'Tariq', basson: 'Mr Basson', waiter: 'The waiter', thandi: 'Thandi van Wyk', wayne: 'Wayne', cafeowner: 'The café owner', moira: 'Moira Jaftha', bettie: 'The baker', lightkeeper: 'The lighthouse keeper', daniels: 'Mrs Daniels', pieter: 'The kite seller', stallkeeper: 'The stallkeeper', lettie: 'Lettie Cloete', mrjacobs: 'Mr Jacobs', ruqaya: 'Ruqaya Adams', farida: 'Auntie Farida', clerk: 'Inés Rojas', ruth: 'Ruth Clarke', librarian: 'The librarian', conductor: 'A helpful local', gardener: 'The head gardener', fortune: 'Madame Thursday' };
let screen = 'map';
STORE.onChange = (state) => { S = Object.assign(fresh(), state); $('#layer').innerHTML = ''; showMap(); toast('Picked up from your other window'); };
function render(html, name) { screen = name; R = null; $('#screen').innerHTML = html; }
function topbar(title = '', back = true, extra = '') {
  return `<div class="top${back ? '' : ' clear'}">${back ? '<button class="btn quiet" data-go="map">Back to the map</button>' : ''}<h3 style="margin:0">${esc(title)}</h3><span class="grow"></span>${extra}<span class="stamps num">${S.stamps} stamps</span></div>`;
}
function toast(text) {
  $('.toast')?.remove(); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = curly(text);
  document.body.append(t); setTimeout(() => t.remove(), 5000);
}

/* ---------- screens ---------- */
function showStart() {
  render(`<div class="start"><div><h1>The Bureau of Missing Marvels</h1><p>Somebody is stealing the world’s treasures and leaving very well-written notes. The Bureau needs a person who reads every word.</p>
    <form><label for="nm">What name should go on your badge?</label><input id="nm" type="text" maxlength="24" autocomplete="off"><button class="btn">Begin</button></form>${INSTALL.hint ? '<p class="hint"><b>Before you begin:</b> tap Share, then Add to Home Screen, and open Marvels from there while still on Wi-Fi. After that it works anywhere.</p>' : ''}</div>${personSVG('chief', { mood: 'happy' })}</div>`, 'start');
  $('form').onsubmit = (e) => { e.preventDefault(); S.name = $('#nm').value.trim(); save(); showMap(); };
  $('#nm').focus();
}
const solvedCase = (c) => !!S.cases[c.id]?.done;
function folder(k) { // cases open in order, because the story builds
  const s = S.cases[k.id], ready = S.checkDone && CASES.slice(0, k.n - 1).every(solvedCase);
  return `<button class="folder" data-do="case" data-id="${k.id}" ${ready || s ? '' : 'disabled'}><small>Case ${k.n}, ${esc(k.where)}</small><b>${esc(k.title)}</b><span>${s?.done ? 'Solved. Read it again?' : s?.i ? 'Open' : ready ? 'New' : S.checkDone ? `After Case ${k.n - 1}` : 'After your first job'}</span></button>`;
}
function showCases() {
  render(topbar('Case files') + `<div class="scroll"><div class="wrap"><div class="files">${CASES.map(folder).join('')}</div></div></div>`, 'cases');
}
function showMap() {
  $('#layer').innerHTML = '';
  const n = nextStep(), c = CASES.find((x) => S.cases[x.id]?.i && !S.cases[x.id].done) || CASES.findLast((x) => S.cases[x.id]?.done) || CASES[0], route = S.cases[c.id]?.route || [], here = route.at(-1) || c.start, lit = SKILLS.reduce((k, s) => k + levelOf(s.id), 0);
  const open = CASES.find((x) => !solvedCase(x)), solved = CASES.filter(solvedCase).length;
  const act = (x) => `data-do="${x.go}" data-id="${x.id || ''}"`;
  render(`<div class="world">${worldSVG({ route, pins: [...new Set([c.start, ...route])].map((id) => ({ id, on: id === here })), beside: 300 })}</div>` + topbar('', false, '<button class="btn quiet" data-go="lenses">Lenses</button><button class="btn quiet" data-go="story">Story</button><button class="btn quiet" data-go="desk">Desk</button><button class="btn quiet" data-go="gate">Grown-ups</button>')
    + `<button class="lenscount" data-go="lenses" aria-label="Lenses, ${lit} of ${SKILLS.length * TOP} polished">${SKILLS.map((s) => lensSVG(stateOf(s.id))).join('')}</button>`
    + `<div class="folders">${open ? folder(open) : ''}${solved ? `<button class="folder done" data-go="cases"><b>Solved cases</b><span>${solved === 1 ? 'One' : solved} so far. Read ${solved === 1 ? 'it' : 'them'} again?</span></button>` : ''}${open ? '' : `<div class="folder shut"><span>Case ${CASES.length + 1} is still being written. It will appear here when it is ready.</span></div>`}</div>`
    + `<div class="guide">${personSVG('pip', { mood: n.mood })}<p>${esc(n.text)}</p>${n.also ? `<button class="btn quiet" ${act(n.also)}>${esc(n.also.button)}</button>` : ''}${n.button ? `<button class="btn" ${act(n)}>${esc(n.button)}</button>` : ''}</div>`, 'map');
  const due = CHAPTERS.findIndex((x, i) => i === S.chapters && x.when(S, share()));
  if (due >= 0) talk(CHAPTERS[due], () => { S.chapters = due + 1; save(); if (screen === 'map') showMap(); });
}
function showLenses() {
  const words = { unseen: 'Not tested yet', cloudy: 'Cloudy: ready for a polish', clear: 'Clear', bright: 'As sharp as it gets' };
  const card = (s) => { const t = TRAINING[s.id], st = stateOf(s.id); return `<div class="lens">${lensSVG(st)}<div><h3>${esc(s.label)}</h3><p>${esc(s.kid)}</p><small>${resting(s.id) && st !== 'bright' ? 'You can try this one again tomorrow, with new questions' : words[st]}</small></div>${S.checkDone && st !== 'bright' ? `<button class="btn quiet" data-do="train" data-id="${s.id}" ${resting(s.id) ? 'disabled' : ''}>${esc(t.title)}</button>` : ''}</div>`; };
  render(topbar('Your lenses') + `<div class="scroll"><div class="wrap"><p>A detective has eight lenses. Each one helps you see something different on a page.</p><div class="lenses">${SKILLS.map(card).join('')}</div>${S.checkDone ? '' : '<p>Find out who ate the Chief’s lunch, and then you can polish these.</p>'}</div></div>`, 'lenses');
}
function showStory() {
  render(topbar('The story so far') + `<div class="scroll"><div class="wrap">${CHAPTERS.slice(0, S.chapters).map((c, i) => `<button class="part" data-chapter="${i}">${personSVG(c.lines[0][0], { mood: c.lines[0][1] })}<div><h3>${i + 1}. ${esc(c.title)}</h3><span>Read it again</span></div></button>`).join('')}${S.chapters < CHAPTERS.length ? '<p>More of the story appears as you solve cases and polish lenses.</p>' : ''}</div></div>`, 'story');
}
function showDesk() {
  render(topbar('Your desk') + `<div class="scroll"><div class="wrap"><p>Good answers earn stamps. Stamps buy souvenirs. The Bureau does not know where the money goes.</p><div class="shelf">${SOUVENIRS.map((t) => { const own = S.owned.includes(t.id), can = S.stamps >= t.price; return `<div class="${own ? '' : 'no'}">${t.svg}<h3>${esc(t.name)}</h3><p>${own ? esc(t.note) : can ? `${t.price} stamps` : `${t.price} stamps, ${t.price - S.stamps} more to go`}</p>${own ? '' : `<button class="btn" data-buy="${t.id}" ${can ? '' : 'disabled'}>Buy</button>`}</div>`; }).join('')}</div></div></div>`, 'desk');
}
function showGate() {
  render(topbar('For grown-ups') + `<div class="scroll"><div class="wrap"><h1>A question for a grown-up</h1><form><label for="yr">Which year were you born?</label><input id="yr" type="text" inputmode="numeric" maxlength="4" autocomplete="off"> <button class="btn">Open</button><p id="no" role="status" style="margin-top:14px"></p></form></div></div>`, 'gate');
  $('form').onsubmit = (e) => { e.preventDefault(); const age = new Date().getFullYear() - Number($('#yr').value); if (age >= 18 && age < 120) showGrown(); else $('#no').textContent = 'This part is for grown-ups. The map has the good bits.'; };
  $('#yr').focus();
}

/* ---------- starting things ---------- */
const DO = {
  check() {
    play({ title: CHECK.title, mode: 'check', texts: CHECK.texts, steps: CHECK.steps, run: S.runs.check ||= { i: 0 }, end() { S.checkDone = Date.now(); S.stamps += 10; const d = today(); if (!d.did.includes(CHECK.title)) d.did.push(CHECK.title); save(); showMap(); } });
  },
  case(id) {
    const c = CASES.find((x) => x.id === id), run = S.cases[id] ||= { i: 0 }; run.breather = 0;
    if (run.done && (!run.again || run.i >= c.steps.length)) Object.assign(run, { again: (run.again || 0) + 1, i: 0, notes: [], route: [], been: {}, vers: {} });
    play({ title: c.title, mode: run.done ? 'replay' : 'practice', texts: c.texts, files: c.files, steps: c.steps, run, end() {
      if (!run.done) { run.done = Date.now(); S.stamps += 30; today().did.push(`Case ${c.n}: ${c.title}`); }
      save(); frame(`<div class="mid"><div class="stamp">Case closed</div><h2>${esc(c.title)}</h2><p><b>Something to talk about with somebody:</b> ${esc(c.talkabout)}</p><button class="btn" data-go="map">Back to the map</button></div>`, true);
    } });
  },
  train(id) {
    const t = TRAINING[id], b = levelOf(id) >= 1 ? 'b' : 'a', sk = { skill: id };
    if (levelOf(id) >= TOP) { S.queue = S.queue.filter((x) => x !== id); save(); }
    const kind = needsLesson(id) ? 'full' : 'test', key = `${id}-${b}-${kind}`;
    const lead = kind === 'full' ? 2 : 0, old = S.runs.train;
    // Carry on with an unfinished test, but never reopen a result that has already been counted.
    const run = old?.key === key && old.i < lead + 4 ? old : (S.runs.train = { key, i: 0, set: nextSet(id, b) }), set = run.set || 0, T = testsFor(id, b)[set];
    const steps = [...(kind === 'full' ? [{ t: 'teach', title: t.title, steps: t.lesson.steps }, { t: 'q', id: id + '-p', ...sk, texts: ['lesson'], ...t.lesson.q }] : []), { t: 'startTest', host: t.host }, ...T.qs.map((q, i) => ({ t: 'q', mode: 'test', id: `${id}-${b}${set || ''}${i}`, ...sk, texts: ['test'], ...q })), { t: 'result', id, set }];
    play({ title: t.title, mode: 'practice', texts: { lesson: t.lesson, test: T }, steps, run, end() { S.runs.train = null; save(); showMap(); } });
  }
};

/* ---------- people talking ---------- */
function talk(ch, done) {
  let n = 0; const layer = $('#layer');
  const draw = () => {
    const [who, mood, text] = ch.lines[n];
    layer.innerHTML = `<div class="talk" role="dialog" aria-label="${esc(ch.title)}"><div class="chapter">${esc(ch.title)}</div><div class="stage">${personSVG(who, { mood })}</div><div class="box"><div class="in"><h2>${WHO[who]}</h2><p class="line">${esc(text.replaceAll('{name}', S.name || 'Detective'))}</p><div class="row"><button class="btn quiet" data-skip>Skip</button><button class="btn" data-next>${n < ch.lines.length - 1 ? 'Next' : 'Carry on'}</button></div></div></div></div>`;
    $('[data-next]', layer).onclick = () => { if (++n < ch.lines.length) draw(); else end(); };
    $('[data-skip]', layer).onclick = end; $('[data-next]', layer).focus();
  };
  const end = () => { layer.innerHTML = ''; done?.(); };
  draw();
}

const GO = { map: showMap, cases: showCases, lenses: showLenses, story: showStory, desk: showDesk, grown: () => showGrown(), gate: showGate };
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go],[data-do],[data-buy],[data-chapter],[data-reset],[data-book],[data-copy],[data-restore],[data-repeat],[data-report]'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.go) GO[d.go](); else if (d.do) DO[d.do](d.id); else if ('book' in d) showNotebook(); else if (d.chapter) talk(CHAPTERS[+d.chapter]);
  else if (d.repeat) toggleRepeat(d.repeat); else if ('report' in d) sendReport(); else if ('copy' in d) saveCopy();
  else if ('restore' in d) { $('#copyfile').onchange = (ev) => ev.target.files[0] && restoreCopy(ev.target.files[0]); $('#copyfile').click(); }
  else if (d.buy) { const t = SOUVENIRS.find((x) => x.id === d.buy); if (S.stamps >= t.price && !S.owned.includes(t.id)) { S.stamps -= t.price; S.owned.push(t.id); save(); showDesk(); } }
  else if ('reset' in d) { if (d.reset === 'sure') { S = fresh(); save(); showStart(); } else { d.reset = 'sure'; b.textContent = 'Really clear everything? Tap again'; } }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#layer').innerHTML && !['start', 'map', 'read'].includes(screen)) showMap(); });
document.addEventListener('offline-ready', () => { if (screen === 'grown') showGrown(true); });

(async () => {
  await INSTALL.boot();
  S = Object.assign(fresh(), await STORE.load());
  S.name || S.chapters ? showMap() : showStart();
})();
