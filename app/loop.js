'use strict';
/* The saved game and what it knows about each skill.
   level 0: working at Year 5 to 6 | level 1: secure there, working at Year 7 | level 2: secure at Year 7
   m: how sure we are at the level being worked on. Practice moves m, but only a test raises the level. */
const SECURE = .6, TOP = 2;
const fresh = () => ({ v: 1, name: '', stamps: 0, owned: [], chapters: 0, skills: {}, checkDone: 0, cases: {}, runs: {}, days: [], daily: {}, log: [], queue: [] });
let S = fresh();
const save = () => STORE.save(S);
const byId = (id) => SKILLS.find((s) => s.id === id);
const rec = (id) => S.skills[id];
const levelOf = (id) => rec(id)?.level || 0;
const stateOf = (id) => { const r = rec(id); return !r?.seen ? 'unseen' : r.level >= TOP ? 'bright' : r.level ? 'clear' : 'cloudy'; };
const progress = (r) => !r?.seen ? 0 : r.level >= TOP ? 1 : ((r.level || 0) + Math.min(r.m, .9)) / 2;
const share = () => SKILLS.reduce((n, s) => n + levelOf(s.id), 0) / (SKILLS.length * TOP);
const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA');
function touch(id) { return S.skills[id] ||= { m: 0, n: 0, ok: 0, last: 0, level: 0 }; }
function today() { return S.daily[dayKey()] ||= { q: 0, ok: 0, ms: 0, did: [] }; }
function mark() { const d = dayKey(); if (!S.days.includes(d)) S.days.push(d); }
function trace(r) { const k = dayKey(), h = r.hist ||= [], v = Math.round(progress(r) * 100) / 100; if (h.length > 1 && h.at(-1)[0] === k) h.at(-1)[1] = v; else h.push([k, v]); if (h.length > 60) h.shift(); }

/* a: { skill, mode: 'check' | 'practice' | 'test', correct, hint, question, given, expected, proof, slip } */
function answered(a) {
  const r = touch(a.skill), now = Date.now(), d = today();
  r.n++; if (a.correct) r.ok++; r.last = now;
  S.stamps += a.correct ? 2 : a.hint ? 1 : 0;
  S.log.push({ t: now, c: a.skill, m: a.mode, ok: a.correct ? 1 : 0, q: a.question, g: a.given, e: a.expected, p: a.proof || undefined, s: a.correct ? undefined : a.slip });
  if (S.log.length > 1200) S.log.splice(0, S.log.length - 1200);
  d.q++; if (a.correct) d.ok++; d.ms += Math.min(now - (d.at || now - 6e4), 3e5); d.at = now;
  if (a.mode === 'check') r.m = a.correct ? .7 : .25;
  else if (a.mode === 'practice' && (r.level || 0) < TOP) { const score = a.correct ? 1 : a.hint ? .5 : 0; r.m = Math.min(.79, r.seen ? r.m + (score - r.m) * .25 : score * .6); }
  r.seen = 1; trace(r); mark(); save();
}
/* Two right out of three in a test raises the level. */
function tested(id, right, total, set = 0) {
  const r = touch(id), pass = right / total >= .6; r.seen = 1; (r.sets ||= {})[r.level ? 'b' : 'a'] = set + 1;
  if (pass) { r.level = Math.min(TOP, (r.level || 0) + 1); r.m = r.level >= TOP ? .95 : .5; r.fails = 0; S.stamps += 10; S.queue = S.queue.filter((x) => x !== id); }
  else { r.m = Math.min(r.m, .5); r.fails = (r.fails || 0) + 1; r.rest = Date.now(); if (r.fails >= 2) S.queue = S.queue.filter((x) => x !== id); }
  trace(r); save(); return pass;
}
const resting = (id) => (rec(id)?.fails || 0) > 0 && !!rec(id).rest && dayKey(new Date(rec(id).rest)) === dayKey(); // leave a failed test until tomorrow
/* Each level has several tests. A retake gets the next one, so the questions are new. Older saves have no `sets`, but `fails` says how many were used. */
const testsFor = (id, b) => [TRAINING[id][b], ...(MORE_TESTS[id]?.[b] || [])];
const nextSet = (id, b) => (rec(id)?.sets?.[b] ?? rec(id)?.fails ?? 0) % testsFor(id, b).length;
const needsLesson = (id) => !(rec(id)?.m >= SECURE) || rec(id)?.fails > 0;

/* What Pip suggests next. Picked by a grown-up first, then the check, then cases and training by turns. */
function nextStep() {
  const nm = S.name ? `, ${S.name}` : '';
  S.queue = S.queue.filter((id) => byId(id));
  if (!S.checkDone) return { go: 'check', button: S.runs.check?.i ? 'Carry on' : 'Start', mood: 'happy', text: S.runs.check?.i ? `We were in the middle of the Chief’s lunch${nm}. Shall we carry on?` : `First job${nm}: find out who ate the Chief’s lunch. Eight questions, and guessing is allowed.` };
  if (S.queue.length) { const s = byId(S.queue[0]); return { go: 'train', id: s.id, button: 'Go', mood: 'happy', text: `The Chief wants us to polish one lens again: “${s.label}”.` }; }
  const c = CASES.find((x) => !S.cases[x.id]?.done), run = c && S.cases[c.id];
  const weak = SKILLS.filter((s) => rec(s.id)?.seen && levelOf(s.id) < TOP && !resting(s.id)).sort((a, b) => progress(rec(a.id)) - progress(rec(b.id)) || b.core - a.core)[0];
  // After each stop in a case there is one training suggestion, then the case carries on.
  if (weak && (!c || run?.breather)) return { go: 'train', id: weak.id, button: 'Train', also: c && { go: 'case', id: c.id, button: 'Carry on with the case' }, mood: 'calm', text: c ? `Good place to stop for a biscuit${nm}. Want to polish the “${weak.label}” lens before we travel on?` : `You have solved every case we have${nm}. The “${weak.label}” lens could still do with a polish.` };
  if (c) return { go: 'case', id: c.id, button: run?.i ? 'Carry on' : 'Open the case', mood: 'happy', text: run?.i ? `Case ${c.n} is still open${nm}. I kept your place.` : `Case ${c.n}${nm}: ${c.title}. ${c.blurb}` };
  const last = CASES.at(-1), wait = SKILLS.filter((s) => levelOf(s.id) < TOP && resting(s.id)).length;
  return { go: 'case', id: last.id, button: 'Read a case again', mood: 'happy', text: `You have solved every case we have${nm}! ${wait ? `${wait === 1 ? 'One lens is' : 'Some lenses are'} ready for another try tomorrow.` : 'Every lens is as sharp as it gets.'} You can read an old case again whenever you like.` };
}
