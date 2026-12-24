// Checks the content: every proof line exists in every version, quotes are exact, and right answers don't give themselves away.
import { createRequire } from 'module'; import path from 'path'; import fs from 'fs'; const require = createRequire(import.meta.url), root = path.resolve(import.meta.dirname, '..');
globalThis.window = globalThis; for (const f of ['skills', 'check', 'training', 'tests', ...fs.readdirSync(path.join(root, 'content')).filter((f) => /^case\d+\.js$/.test(f)).map((f) => f.slice(0, -3)), 'story']) require(path.join(root, 'content', f + '.js'));
const plain = (t) => t.replace(/\[(.+?)::.+?\]/g, '$1').replace(/^~/, ''), bad = []; let qs = 0, longest = 0, words = {};
const norm = (t) => t.replace(/[‘’]/g, "'").toLowerCase();
const sents = (T, v) => (T.text || T[v] || T.steady).flatMap((p) => p.split('|').map(plain));
const ids = new Set(SKILLS.map((s) => s.id));
function question(where, q, texts, extra = '') {
  qs++; if (q.skill && !ids.has(q.skill)) bad.push(`${where}: unknown skill ${q.skill}`);
  if (q.opts) {
    if (q.opts.length < 3 || new Set(q.opts.map((o) => o[0])).size !== q.opts.length) bad.push(`${where}: options`);
    if (q.opts[0][1]) bad.push(`${where}: first option must be the right one`);
    q.opts.slice(1).forEach((o) => { if (!SLIPS[o[1]]) bad.push(`${where}: no slip for "${o[0]}"`); });
    const n = q.opts.map((o) => o[0].length); if (n[0] > 1.15 * Math.max(...n.slice(1))) { longest++; console.log(`  long answer  ${where}: ${q.opts[0][0]}`); }
  }
  for (const v of ['steady', 'full']) {
    const all = texts.flatMap((T) => sents(T, v));
    for (const g of q.proof || []) { const hit = all.filter((s) => g.some((x) => norm(s).includes(norm(x)))); if (!hit.length) bad.push(`${where} (${v}): no line matches ${JSON.stringify(g)}`); else if (hit.length > 3) bad.push(`${where} (${v}): ${hit.length} lines match ${JSON.stringify(g)}`); }
    if (q.opts && q.proof?.length === 2) { const [A, B] = q.proof.map((g) => all.filter((s) => g.some((x) => norm(s).includes(norm(x))))); if (A.length === 1 && B.length === 1 && A[0] === B[0]) bad.push(`${where} (${v}): both proofs are in the same line`); }
    for (const m of (q.ask + extra).matchAll(/“(.+?)”/g)) { const w = norm(m[1]).replace(/[.,!?…]$/, ''); if (!norm(all.join(' ')).includes(w)) bad.push(`${where} (${v}): quote not in the text: ${m[1]}`); }
  }
}
for (const st of CHECK.steps) if (st.t === 'q') question('check ' + st.id, st, st.texts.map((t) => CHECK.texts[t]));
for (const [id, t] of Object.entries(TRAINING)) {
  question(`train ${id} lesson`, t.lesson.q, [t.lesson]); for (const s of t.lesson.steps) if (s[2] && !sents(t.lesson).some((x) => x.includes(s[2]))) bad.push(`train ${id}: teaching line ${s[2]}`);
  for (const b of ['a', 'b']) { 
    [t[b], ...MORE_TESTS[id][b]].forEach((T, k) => { if (T.qs.length !== 3) bad.push(`train ${id} ${b} test ${k + 1}: needs 3 questions`); T.qs.forEach((q, i) => question(`train ${id} ${b} test ${k + 1} q${i + 1}`, q, [T])); }); }
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
CASES.sort((a, b) => a.n - b.n).forEach((c, i) => { if (c.n !== i + 1) bad.push(`case ${c.n}: out of order`); if (!html.includes(`content/case${c.n}.js`)) bad.push(`case ${c.n}: not loaded by index.html`); });
for (const c of CASES) {
  words = {}; const names = c.files.map((f) => f.who), w = c.steps.find((s) => s.t === 'warrant');
  if (!names.includes(w.answer) || names.some((n) => n !== w.answer && !w.wrong[n])) bad.push(`${w.id}: suspects`);
  for (const k of Object.keys(w.kinds)) if (w.proofs.filter((p) => p[1] === k).length !== 1) bad.push(`${w.id}: needs one proof of ${k}`);
  for (const s of c.steps) { if (s.t === 'notes' && (s.keep.length !== 3 || s.leave.length !== 3 || !s.quip)) bad.push(`${s.id}: notes`); if (s.t === 'city' && (!(s.right in s.cities) || Object.keys(s.cities).length !== 3)) bad.push(`${s.id}: cities`); }
  if (new Set(c.steps.filter((s) => s.id).map((s) => s.id)).size !== c.steps.filter((s) => s.id).length) bad.push(`case ${c.n}: repeated id`);
  for (const st of c.steps) if (st.texts) { for (const t of st.texts) if (!c.texts[t]) bad.push(`${st.id}: no text ${t}`); if (st.t !== 'notes' && st.t !== 'label') question(st.id, st, st.texts.map((t) => c.texts[t])); }
  for (const [id, T] of Object.entries(c.texts)) for (const v of ['steady', 'full']) { const s = sents(T, v), n = s.join(' ').split(/\s+/).length; (words[v] ||= [0, 0]); words[v][0] += n; words[v][1] += s.length; }
  for (const [v, [n, s]] of Object.entries(words)) console.log(`  case ${c.n} texts, ${v}: ${n} words, ${(n / s).toFixed(1)} words a sentence`);
}
console.log(`  ${qs} questions, right answer clearly the longest in ${longest}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); } console.log('  content is consistent');
