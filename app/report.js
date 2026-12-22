'use strict';
/* The grown-up section: a report to read or send, and skills to repeat. */
const fmt = (t, o = { day: 'numeric', month: 'short' }) => new Date(t).toLocaleDateString('en-NZ', o);
const LEVEL = ['Year 5 to 6', 'Year 7'];
function statusOf(id) {
  const r = rec(id); if (!r?.seen) return 'Not checked yet';
  if (r.level >= TOP) return 'Secure at Year 7';
  const now = r.fails >= 2 ? 'stuck: could use your help' : r.m >= SECURE ? 'looks good, not confirmed' : 'needs work';
  return r.level ? `Secure at Year 5 to 6. Year 7 ${now}` : `Year 5 to 6 ${now}`;
}
function spark(r) {
  const h = (r?.hist || []).slice(-12); if (h.length < 2) return '';
  const p = h.map((x, i, a) => `${(4 + i * 112 / (a.length - 1)).toFixed(1)},${(26 - x[1] * 22).toFixed(1)}`), [x, y] = p.at(-1).split(',');
  return `<svg class="sparkline" viewBox="0 0 120 30" role="img" aria-label="From ${Math.round(h[0][1] * 100)}% to ${Math.round(h.at(-1)[1] * 100)}%"><polyline points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/></svg>`;
}
function slipList(id) {
  const m = {}; for (const a of S.log) if (a.c === id && !a.ok && SLIPS[a.s]) m[a.s] = (m[a.s] || 0) + 1;
  return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([s, n]) => `${SLIPS[s]} (${n} ${n === 1 ? 'time' : 'times'})`).join('; ');
}
function mistakes(id) {
  const w = S.log.filter((a) => a.c === id && !a.ok).slice(-3).reverse(); if (!w.length) return '';
  return `<table class="wrong"><tr><th>Question</th><th>Answer given</th><th>Right answer</th><th>The line that proves it</th></tr>${w.map((a) => `<tr><td>${esc(a.q)}</td><td>${esc(a.g)}</td><td>${esc(a.e)}</td><td>${esc(a.p || '')}</td></tr>`).join('')}</table>`;
}
function week() {
  const rows = []; for (let i = 0; i < 14; i++) { const d = new Date(); d.setDate(d.getDate() - i); const x = S.daily[dayKey(d)]; if (x) rows.push(`<tr><td>${fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })}</td><td>${Math.max(1, Math.round(x.ms / 6e4))} min</td><td>${x.q}</td><td>${x.ok}</td><td>${x.did.map(esc).join(', ')}</td></tr>`); }
  return rows.length ? `<table><tr><th>Day</th><th>About</th><th>Questions</th><th>Right first time</th><th>Finished</th></tr>${rows.join('')}</table>` : '<p>Nothing in the last two weeks.</p>';
}
function reportBody(file) {
  const seen = SKILLS.filter((s) => rec(s.id)?.seen), secure = seen.filter((s) => levelOf(s.id) >= 1), top = seen.filter((s) => levelOf(s.id) >= TOP);
  const need = seen.filter((s) => levelOf(s.id) < TOP).sort((a, b) => (rec(b.id).fails >= 2) - (rec(a.id).fails >= 2) || progress(rec(a.id)) - progress(rec(b.id)) || b.core - a.core);
  const block = (s) => { const r = rec(s.id), sl = slipList(s.id); return `<section class="concept"><h3>${esc(s.label)}</h3><p>${statusOf(s.id)}. ${r.ok} of ${r.n} right first time, last seen ${fmt(r.last)}. ${spark(r)}</p>${sl ? `<p><b>What keeps going wrong:</b> ${sl}.</p>` : ''}${mistakes(s.id)}<p><b>How you can help:</b> ${esc(s.help)}</p>${file ? '' : repeatButton(s.id)}</section>`; };
  const talk = CASES.filter((c) => S.cases[c.id]?.done).map((c) => `<p><b>${esc(c.title)}:</b> ${esc(c.talkabout)}</p>`).join('');
  return `<p>${seen.length} of ${SKILLS.length} skills checked. ${secure.length} secure at Year 5 to 6, and ${top.length} of those secure at Year 7. Used on ${S.days.length} ${S.days.length === 1 ? 'day' : 'days'}.</p>
    <h2>Where to help first</h2>${need.length ? need.slice(0, file ? 8 : 3).map(block).join('') : '<p>Nothing to show yet.</p>'}
    ${talk ? `<h2>To talk about together</h2>${talk}` : ''}
    <h2>The last two weeks</h2>${week()}<p class="fine">Times are estimated from the gaps between answers.</p>`;
}
function repeatButton(id) { return levelOf(id) >= TOP ? '' : `<button class="btn quiet" data-repeat="${id}">${S.queue.includes(id) ? 'On the list. Remove' : 'Repeat this'}</button>`; }
function showGrown(keep) {
  const y = keep ? $('.grown')?.scrollTop : 0;
  const row = (s) => { const r = rec(s.id); return `<tr><td>${esc(s.label)}</td><td>${statusOf(s.id)}</td><td class="num">${r?.seen ? Math.round(progress(r) * 100) + '%' : ''}</td><td class="num">${r?.n ? `${r.ok} of ${r.n}` : ''}</td><td><small>Year 6: ${esc(s.y6)}.<br>Year 7: ${esc(s.y7)}.</small></td><td>${repeatButton(s.id)}</td></tr>`; };
  render(topbar('For grown-ups') + `<div class="scroll grown"><div class="wrap"><h1>${esc(S.name ? S.name + "'s report" : 'Report')}</h1><p><button class="btn" data-report>Send or save this report</button></p>
    <h2>Your list to repeat</h2>${S.queue.length ? `<p>These come next, ahead of the app’s own choices. Each stays here until a test goes well. After two tries that don’t, it comes off the list and is marked “stuck” so that you can help.</p><ol>${S.queue.map((id) => `<li>${esc(byId(id).label)}</li>`).join('')}</ol>` : '<p>Nothing picked. Tap “Repeat this” beside any skill and it will come next.</p>'}
    ${reportBody(false)}
    <h2>Every skill</h2><p>A skill is secure when at least two of three new questions are right in a test. The test comes in two sizes: Year 5 to 6, then Year 7. The percentage is a rough guide to the way from the start to secure at Year 7.</p>
    <table><tr><th>Skill</th><th>Status</th><th>Progress</th><th>Right first time</th><th>In the curriculum</th><th></th></tr>${SKILLS.map(row).join('')}</table>
    <p class="fine">Skills come from the Reading strand of The New Zealand Curriculum, English Years 0–10 (November 2026). An app with answers to tap can show that a reader found the right evidence. It can’t judge an explanation in the reader’s own words, so talking about a case together tells you more.</p>
    <h2>On this iPad</h2><p>${INSTALL.offline ? 'Ready to use without internet.' : 'Not ready for use without internet yet. Stay on Wi-Fi and open this page again in a minute.'} ${INSTALL.installed ? '' : 'This is open in the browser, not from the Home Screen, and the two keep separate progress. '}Progress is kept only on this iPad, so deleting the app from the Home Screen can delete it. Save a copy now and then.</p><button class="btn quiet" data-copy>Save a copy</button> <button class="btn quiet" data-restore>Bring back a copy</button><input type="file" id="copyfile" hidden accept=".json,application/json"><p id="copymsg" role="status" style="margin-top:12px"></p>
    <h2>Start again</h2><p>This clears the name, lenses, stamps, cases and report on this iPad.</p><button class="btn quiet" data-reset>Clear all progress</button></div></div>`, 'grown');
  if (keep) $('.grown').scrollTop = y;
}
function toggleRepeat(id) { const i = S.queue.indexOf(id); if (i >= 0) S.queue.splice(i, 1); else { S.queue.push(id); if (rec(id)) rec(id).rest = 0; } save(); showGrown(true); }
async function sendFile(file) {
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function sendReport() {
  const title = `${S.name ? S.name + "'s reading report" : 'Reading report'}, ${fmt(Date.now(), { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const css = 'body{font:16px/1.5 -apple-system,"Segoe UI",sans-serif;color:#14283c;max-width:820px;margin:32px auto;padding:0 20px}h1{font-size:28px;line-height:1.2}h2{margin-top:36px;font-size:21px}h3{margin:0 0 4px;font-size:17px}.concept{border-top:1px solid #c3d0d8;padding:16px 0}table{border-collapse:collapse;width:100%;font-size:15px;margin:8px 0}td,th{text-align:left;vertical-align:top;padding:6px 12px 6px 0;border-bottom:1px solid #dde6ea}th{font-weight:400;color:#46606f}.sparkline{width:110px;vertical-align:middle;color:#1f6f8a}.fine{color:#46606f;font-size:14px}';
  sendFile(new File([`<!doctype html><html lang="en-NZ"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${css}</style><h1>${esc(title)}</h1>${reportBody(true)}</html>`], `reading-report-${dayKey()}.html`, { type: 'text/html' }));
}
function saveCopy() { return sendFile(new File([JSON.stringify({ marvels: 1, state: S })], `missing-marvels-${dayKey()}.json`, { type: 'application/json' })); }
async function restoreCopy(file) {
  try { const d = JSON.parse(await file.text()); if (d.marvels !== 1 || !d.state?.skills) throw 0; S = Object.assign(fresh(), d.state); save(); await STORE.flush(); showGrown(); $('#copymsg').textContent = 'The copy is back in place.'; }
  catch { $('#copymsg').textContent = 'That file is not a Missing Marvels copy, so nothing was changed.'; }
}
