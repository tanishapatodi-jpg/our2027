import { connect } from './data.js';

/* ---------------- constants ---------------- */
const STARTER = [{"owner":"Tanisha","title":"Gain 1 kg","cat":"Body","type":"num","target":1,"unit":"kg","steps":[],"note":""},{"owner":"Tanisha","title":"Hair colour","cat":"Glow-up","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Tanisha","title":"Content creation","cat":"Creative","type":"steps","target":0,"unit":"","steps":[{"d":false,"t":"Pick my niche"},{"d":false,"t":"Post the first piece"},{"d":false,"t":"Post 10 pieces"},{"d":false,"t":"Post every week for a month"}],"note":""},{"owner":"Shambhavi","title":"Lose 2 kg","cat":"Body","type":"num","target":2,"unit":"kg","steps":[],"note":""},{"owner":"Shambhavi","title":"Website on Shopify","cat":"Career","type":"steps","target":0,"unit":"","steps":[{"d":false,"t":"Pick a theme"},{"d":false,"t":"Add products"},{"d":false,"t":"Set up payments & shipping"},{"d":false,"t":"Go live"}],"note":""},{"owner":"Shambhavi","title":"Figure","cat":"Body","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Shambhavi","title":"Comeback on Insta","cat":"Creative","type":"num","target":12,"unit":"posts","steps":[],"note":""},{"owner":"Shambhavi","title":"Update CV","cat":"Career","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Shambhavi","title":"Passport","cat":"Life admin","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Portfolio of the IWAS AI project","cat":"Career","type":"steps","target":0,"unit":"","steps":[{"d":false,"t":"Collect visuals"},{"d":false,"t":"Write the case study"},{"d":false,"t":"Publish it"}],"note":""},{"owner":"Purva","title":"Art exhibition: upload paintings","cat":"Creative","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Pop-ups","cat":"Career","type":"steps","target":0,"unit":"","steps":[{"d":false,"t":"Plan"},{"d":false,"t":"Strategy"},{"d":false,"t":"First pop-up"}],"note":""},{"owner":"Purva","title":"Hair colour","cat":"Glow-up","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Piercings","cat":"Glow-up","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Portfolio","cat":"Career","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Come to office on time","cat":"Habits","type":"num","target":15,"unit":"days","steps":[],"note":""},{"owner":"Purva","title":"Try pottery","cat":"Adventure","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Try surfing","cat":"Adventure","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Try horse riding","cat":"Adventure","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Italy","cat":"Travel","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"Bike","cat":"Wishlist","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"Purva","title":"iPhone & iPad","cat":"Wishlist","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"squad","title":"Money: earn more, save more","cat":"Money","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"squad","title":"Travel together (Bali?)","cat":"Travel","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"squad","title":"Car","cat":"Wishlist","type":"tick","target":0,"unit":"","steps":[],"note":""},{"owner":"squad","title":"Husband","cat":"Life admin","type":"tick","target":0,"unit":"","steps":[],"note":"Manifesting."}];
const PENS = [['#a3164f', 'Maroon'], ['#2442b3', 'Blue'], ['#0f7a5a', 'Green'], ['#6a2bb8', 'Purple'], ['#b5530f', 'Brown'], ['#0b7285', 'Teal'], ['#c2187a', 'Pink'], ['#3d4451', 'Graphite']];
const SQUAD = { id: 'squad', name: 'All of us', color: '#4b4f5c' };
const GONE = { name: 'Someone', color: '#626778' };
const CATS = ['Body', 'Glow-up', 'Career', 'Creative', 'Adventure', 'Travel', 'Money', 'Habits', 'Wishlist', 'Life admin'];
const CH = [['fire', '🔥'], ['clap', '👏'], ['flex', '💪']];
const MOODS = ['Rough', 'Meh', 'Okay', 'Good', 'Great'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const YEAR = 2027;
const BOX = '<svg viewBox="0 0 32 32"><path class="sq" d="M4,6 C11,4 21,5 28,4 C29,12 28,21 29,28 C20,29 11,28 4,29 C5,20 4,13 4,6Z"/><path class="ck" pathLength="60" d="M8,16 C11,18 13,21 15,25 C18,16 24,8 33,1"/></svg>';

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => { n = Math.round((+n || 0) * 100) / 100; return n >= 10000 ? n.toLocaleString('en-IN') : String(n); };
const okSrc = s => (typeof s === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s)) ? s : '';
const ago = t => { const s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' hr ago'; const d = Math.floor(s / 86400); return d < 30 ? d + (d > 1 ? ' days' : ' day') + ' ago' : day(t); };
const day = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const ym = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const tilt = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) | 0; return ((h % 7) - 3) * .8 + 'deg'; };

const S = {
  D: null, user: null, me: null, meDoc: null, members: [], goals: [], snapGoals: [], stats: {}, feed: [], comments: [], photos: [],
  view: 'pages', tab: null, open: {}, ready: { members: false, goals: false, stats: false },
  recap: { who: null, period: null, data: null, at: 0, ci: null }, unsubs: [], listDirty: false,
};
const pend = {}, chains = {}, numT = {};

const active = () => S.members.filter(m => m.active !== false);
const isAdmin = () => !!S.meDoc && (S.meDoc.role === 'admin' || S.me === owner());
const owner = () => String(window.OWNER_EMAIL || '').trim().toLowerCase();
const who = id => id === 'squad' ? SQUAD : (S.members.find(m => m.id === id) || GONE);
const nameOf = id => who(id).name || 'Someone';
const colOf = id => who(id).color || GONE.color;
const visibleOwners = () => [...active().map(m => m.id), 'squad'];
const own = o => S.goals.filter(g => g.owner === o);
const pct = g => { if (g.type === 'num') { const t = +g.target || 1; return Math.max(0, Math.min(1, (+g.cur || 0) / t)); } if (g.type === 'steps') { const s = g.steps || []; return s.length ? s.filter(x => x.d).length / s.length : (g.done ? 1 : 0); } return g.done ? 1 : 0; };
const score = o => { const l = own(o); return l.length ? Math.round(l.reduce((a, g) => a + pct(g), 0) / l.length * 100) : 0; };
const fails = id => Math.max(0, +((S.stats[id] || {}).fails) || 0);

/* ---------------- toast ---------------- */
let toastFn = null;
function toast(t, act) {
  const e = $('#toast'); $('#toastT').textContent = t; toastFn = act ? act.fn : null; $('#toastU').textContent = act ? act.label : '';
  e.classList.toggle('act', !!act); e.classList.add('on'); clearTimeout(toast.t);
  toast.t = setTimeout(() => { e.classList.remove('on'); toastFn = null; }, act ? 7000 : 3600);
}
$('#toastU').addEventListener('click', () => { const f = toastFn; toastFn = null; $('#toast').classList.remove('on'); if (f) f(); });

function bad(e) {
  revert();
  const c = e && (e.code || '');
  if (/permission/.test(c)) toast("You don't have permission to change that.");
  else if (/resource-exhausted|quota/.test(c)) toast('The free storage is full for today. Try again tomorrow.');
  else toast("That didn't save. Check your connection and try again.");
}
function revert() { S.goals = S.snapGoals.map(g => ({ ...g, ...(pend[g.id] || {}) })); renderPages(); }
function write(key, fn) { chains[key] = (chains[key] || Promise.resolve()).then(fn).catch(bad); return chains[key]; }

/* ---------------- year bar ---------------- */
(() => {
  const now = new Date(), s = new Date(YEAR, 0, 1), e = new Date(YEAR + 1, 0, 1); let p = 0, t = '';
  if (now < s) { const d = Math.ceil((s - now) / 864e5); t = d + (d > 1 ? ' days' : ' day') + ' until ' + YEAR + ' starts. Finish your lists.'; }
  else if (now < e) { const d = Math.floor((now - s) / 864e5) + 1; p = d / 365 * 100; t = 'Day ' + d + ' of 365, with ' + (365 - d) + ' days left'; }
  else { p = 100; t = YEAR + ' is done. Open the recap and look back.'; }
  $('#yrt').textContent = t; requestAnimationFrame(() => $('#yrb').style.width = p + '%');
})();

/* ---------------- gates ---------------- */
function gate(kind, extra) {
  $('#views').hidden = true; $('#meBtn').hidden = true;
  const g = {
    loading: `<p class="h">Opening the notebook…</p>`,
    setup: `<h2>Almost ready</h2><p>This copy isn't connected to Firebase yet. Follow step 2 in <code>README.md</code> and paste your settings into <code>firebase-config.js</code>.</p><p><a class="big" href="?demo">Try the demo instead</a></p>`,
    signin: `<h2>Sign in to open the notebook</h2><p>Only friends on the list can get in. Use the Google account your friends added.</p><p><button class="big" type="button" data-a="signin">Sign in with Google</button></p>${S.D && S.D.demo ? '<p>This is the demo. Nothing you do here is saved.</p>' : ''}`,
    notMember: `<h2>This notebook is just for us</h2><p>You're signed in as <b>${esc(extra)}</b>, which isn't on the friends list yet. Ask whoever runs it to add this exact address under Friends.</p><p><button class="big" type="button" data-a="signout">Use a different account</button></p>`,
    error: `<h2>Something went wrong</h2><p>${esc(extra || "The notebook didn't load.")} Reload the page to try again.</p>`,
  }[kind];
  $('#main').innerHTML = `<section class="paper gate">${g}</section>`;
}

/* ---------------- boot ---------------- */
(async () => {
  let D;
  try { D = await connect(); } catch (e) { return gate('error', "Couldn't reach Firebase."); }
  S.D = D;
  if (D.notConfigured) return gate('setup');
  if (D.demo) demoSeed();
  D.onUser(u => {
    S.unsubs.forEach(f => { try { f(); } catch (e) { } }); S.unsubs = [];
    S.user = u;
    if (!u) return gate('signin');
    gate('loading'); enter(u);
  });
})();

function demoSeed() {
  window.OWNER_EMAIL = window.__owner || 'tanisha@example.com';
  const st = window.__store; if (!st || st.size || window.__noSeed) return;
  const ms = [['tanisha@example.com', 'Tanisha', PENS[0][0], 'admin'], ['purva@example.com', 'Purva', PENS[1][0], 'member'], ['shambhavi@example.com', 'Shambhavi', PENS[2][0], 'member']];
  ms.forEach(([e, n, c, r], i) => st.set('members/' + e, { name: n, color: c, role: r, active: true, joined: Date.now(), order: i }));
}

async function enter(u) {
  const D = S.D; let mine = null;
  try { mine = await D.get('members/' + u.email); } catch (e) { mine = null; }
  if (!mine && u.email === owner()) {
    mine = { name: (u.name || 'Me').split(' ')[0].slice(0, 24), color: PENS[0][0], role: 'admin', active: true, joined: Date.now(), order: 0 };
    try { await D.set('members/' + u.email, mine); } catch (e) { return gate('error', "Couldn't set you up as the owner. Check that firestore.rules has your email."); }
  }
  if (!mine || mine.active === false) return gate('notMember', u.email);
  S.me = u.email; start();
}

function start() {
  const D = S.D, denied = e => { if (e && /permission/.test(e.code || '')) gate('notMember', S.me); };
  S.view = viewFromHash(); S.tab = S.tab || S.me;
  buildShell();
  S.unsubs.push(D.watch('members', {}, rows => {
    S.members = rows.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || (a.joined || 0) - (b.joined || 0));
    S.meDoc = S.members.find(m => m.id === S.me) || null;
    if (!S.meDoc || S.meDoc.active === false) { S.unsubs.forEach(f => f()); S.unsubs = []; return gate('notMember', S.me); }
    S.ready.members = true; document.documentElement.style.setProperty('--me', S.meDoc.color);
    $('#meN').textContent = S.meDoc.name; $('#friendsLink').hidden = false;
    if (S.tab !== 'squad' && !active().some(m => m.id === S.tab)) S.tab = S.me;
    renderView();
  }, denied));
  S.unsubs.push(D.watch('goals', {}, rows => {
    S.snapGoals = rows.filter(g => g.title && g.owner);
    S.goals = S.snapGoals.map(g => ({ ...g, ...(pend[g.id] || {}) }));
    S.ready.goals = true; renderView(true);
  }, denied));
  S.unsubs.push(D.watch('stats', {}, rows => { S.stats = {}; rows.forEach(r => S.stats[r.id] = r); S.ready.stats = true; renderView(true); }));
  S.unsubs.push(D.watch('feed', { order: ['at', 'desc'], limit: 40 }, rows => { S.feed = rows; renderFeed(); }));
  S.unsubs.push(D.watch('comments', { order: ['at', 'desc'], limit: 600 }, rows => { S.comments = rows; renderView(true); }));
  S.unsubs.push(D.watch('photos', { order: ['at', 'desc'], limit: 500 }, rows => { S.photos = rows; renderView(true); }));
}

function buildShell() {
  $('#views').hidden = false; $('#meBtn').hidden = false;
  $('#main').innerHTML = '<div id="view"></div>';
  renderView();
}
function viewFromHash() { const h = location.hash.slice(1); return ['pages', 'wall', 'recap', 'friends'].includes(h) ? h : 'pages'; }
addEventListener('hashchange', () => { if (!S.me) return; S.view = viewFromHash(); renderView(); scrollTo({ top: 0 }); });

let lastView = null;
function renderView(dataOnly) {
  if (!S.me || !$('#view')) return;
  document.querySelectorAll('#views a').forEach(a => a.dataset.v === S.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const fresh = lastView !== S.view; lastView = S.view;
  if (S.view === 'pages') { if (fresh) pagesShell(); renderPages(); }
  else if (S.view === 'wall') renderWall();
  else if (S.view === 'recap') { if (fresh || !dataOnly) renderRecap(); else refreshRecapSoft(); }
  else if (S.view === 'friends') renderFriends();
}

/* ================= PAGES ================= */
function pagesShell() {
  $('#view').innerHTML = `<div class="paper"><section class="names" id="score" aria-label="How each of us is doing"></section><p class="status" id="status"></p></div>
  <nav class="tabs" id="tabs" role="tablist" aria-label="Whose page"></nav>
  <div class="book"><section class="page" id="page"><div class="ph"><h2 id="bt"></h2><button class="add" id="addBtn" type="button" data-a="add">Add a goal</button></div><div id="nudge"></div><div id="failBox"></div><div class="list" id="list"></div></section>
  <aside class="side"><h2>What's happening</h2><ul class="feed" id="feed"></ul></aside></div>`;
}
function renderPages() {
  if (S.view !== 'pages' || !$('#list')) return;
  renderScore(); renderTabs(); renderList(); renderFeed();
  const n = S.goals.filter(g => visibleOwners().includes(g.owner)).length, d = S.goals.filter(g => g.done && visibleOwners().includes(g.owner)).length;
  $('#status').textContent = !S.ready.goals ? 'Opening…' : n ? `${d} of ${n} goals done between all of you. Changes show up for everyone.` : 'No goals yet. Add the first one, or load the notebook goals from Friends.';
}
function renderScore() {
  $('#score').innerHTML = active().map(m => {
    const l = own(m.id), d = l.filter(g => g.done).length, s = score(m.id);
    return `<button type="button" class="nm ${S.tab === m.id ? 'on' : ''}" data-a="tab" data-k="${esc(m.id)}" style="--c:${esc(m.color)}" aria-label="${esc(m.name)}: ${s}% there, ${d} of ${l.length} done"><span class="big">${s}<small>%</small></span><span class="who">${esc(m.name)}</span><span class="dn">${d} of ${l.length} done</span></button>`;
  }).join('');
}
function renderTabs() {
  $('#tabs').innerHTML = [...active(), SQUAD].map(m => `<button type="button" role="tab" aria-selected="${S.tab === m.id}" data-a="tab" data-k="${esc(m.id)}" style="--c:${esc(m.color)}">${esc(m.name)}</button>`).join('');
}
function listBusy() { const a = document.activeElement; return a && $('#list') && $('#list').contains(a) && /INPUT|TEXTAREA/.test(a.tagName); }
function renderList() {
  if (listBusy()) { S.listDirty = true; return; }
  S.listDirty = false;
  const k = S.tab, c = colOf(k), mine = k === S.me;
  $('#page').style.setProperty('--c', c);
  $('#bt').textContent = k === 'squad' ? 'All of us' : nameOf(k) + "'s " + YEAR;
  const f = fails(k);
  $('#failBox').innerHTML = k === 'squad' ? '' : `<div class="fl"><b>${f}</b><span>${mine ? 'brave tries so far. Did something new or scary? Log it.' : 'brave tries logged by ' + esc(nameOf(k)) + '.'}</span>${mine && f > 0 ? '<button type="button" class="back" data-a="failBack">Take one back</button>' : ''}${mine ? `<button type="button" class="failBtn" data-a="fail" ${S.ready.stats ? '' : 'disabled'}>I tried something new</button>` : ''}</div>`;
  const last = (S.meDoc && S.meDoc.lastActive) || 0, quiet = Date.now() - last;
  $('#nudge').innerHTML = mine && new Date().getFullYear() >= YEAR && last && quiet > 14 * 864e5 ? `<p class="nudge">Your last update was ${Math.floor(quiet / 864e5)} days ago. Pick one goal and move it a little today.</p>` : '';
  const l = own(k).sort((a, b) => (b.focus ? 1 : 0) - (a.focus ? 1 : 0) || (a.order || 0) - (b.order || 0));
  const open = l.filter(g => !g.done), done = l.filter(g => g.done);
  $('#list').innerHTML = !l.length ? `<p class="empty">${S.ready.goals ? 'This page is empty. Add the first goal.' : 'Opening…'}</p>` :
    open.map(card).join('') + (done.length ? `<p class="dh">Done (${done.length})</p>` + done.map(card).join('') : '');
}
document.addEventListener('focusout', () => setTimeout(() => { if (S.listDirty && !listBusy()) renderList(); }, 0));

function dueTag(g) {
  if (!g.due || !/^\d{4}-\d{2}$/.test(g.due)) return '';
  const [y, m] = g.due.split('-').map(Number), late = !g.done && new Date() > new Date(y, m, 1);
  return `<span class="due ${late ? 'late' : ''}">${late ? 'was due ' : 'by '}${MON[m - 1]}${y !== YEAR ? ' ' + y : ''}</span>`;
}
function card(g) {
  const p = pct(g), c = g.cheers || {}, gc = colOf(g.owner); let body = '';
  if (g.type === 'num') body = `<div class="nr"><span class="v"><button type="button" class="vb" data-a="setv" title="Tap to type the exact amount">${esc(fmt(g.cur))}</button> <small>of ${esc(fmt(g.target))} ${esc(g.unit)}</small></span><span class="hl"><i style="width:${p * 100}%"></i></span><span class="pm"><button type="button" data-a="dec" aria-label="Count down" ${(+g.cur || 0) <= 0 ? 'disabled' : ''}>−</button><button type="button" data-a="inc" aria-label="Count up">+</button></span></div>`;
  if (g.type === 'steps') body = `<ul class="steps">${(g.steps || []).map((x, i) => `<li class="${x.d ? 'd' : ''}"><button type="button" data-a="step" data-i="${i}" aria-pressed="${!!x.d}"><i>${x.d ? '✓' : ''}</i><span>${esc(x.t)}</span></button></li>`).join('')}</ul>`;
  const pics = S.photos.filter(ph => ph.gid === g.id);
  const strip = pics.length ? `<div class="pics">${pics.map(ph => `<button type="button" data-a="pic" data-p="${esc(ph.id)}" style="--r:${tilt(ph.id)}" aria-label="Open photo${ph.caption ? ': ' + esc(ph.caption) : ''}"><img src="${okSrc(ph.thumb)}" alt=""></button>`).join('')}</div>` : '';
  const cms = S.comments.filter(x => x.gid === g.id).sort((a, b) => a.at - b.at), opened = !!S.open[g.id];
  const cheers = CH.map(([k, e]) => { const a = Array.isArray(c[k]) ? c[k] : []; const names = a.map(nameOf).join(', '); return `<button type="button" data-a="cheer" data-e="${k}" class="${a.includes(S.me) ? 'on' : ''}" aria-pressed="${a.includes(S.me)}" title="${esc(names ? names + ' cheered' : 'Cheer')}">${e}${a.length ? ' ' + a.length : ''}</button>`; }).join('');
  const steps = g.type === 'steps' ? `<span class="sp">${(g.steps || []).filter(x => x.d).length} of ${(g.steps || []).length} steps</span>` : '';
  const thread = opened ? `<div class="cm">${cms.map(x => `<p><b style="color:${esc(colOf(x.who))}">${esc(nameOf(x.who))}</b> ${esc(x.text)} <small>${ago(x.at)}</small>${x.who === S.me || isAdmin() ? `<button type="button" class="x" data-a="uncomment" data-c="${esc(x.id)}">delete</button>` : ''}</p>`).join('')}<form data-f="comment"><input maxlength="300" placeholder="Write something nice" aria-label="Comment on ${esc(g.title)}"><button type="submit">Post</button></form></div>` : '';
  return `<article class="g ${g.done ? 'done' : ''} ${g.focus && !g.done ? 'focus' : ''}" data-id="${esc(g.id)}" style="--c:${esc(gc)}">
  ${g.type === 'tick' ? `<button type="button" class="box" data-a="tick" aria-pressed="${!!g.done}" aria-label="Done: ${esc(g.title)}">${BOX}</button>` : '<span class="dot" aria-hidden="true"></span>'}
  <div class="gt"><div class="gm"><h3>${esc(g.title)}</h3><span class="cat">${esc(g.cat || '')}</span>${dueTag(g)}</div>
   <button type="button" class="ib ${g.focus ? 'on' : ''}" data-a="focus" aria-pressed="${!!g.focus}" title="Make this a focus" aria-label="Make this a focus">★</button>
   <button type="button" class="ib" data-a="edit" title="Edit" aria-label="Edit ${esc(g.title)}">✎</button></div>
  ${g.note ? `<p class="note">${esc(g.note)}</p>` : ''}${body}${strip}
  <div class="ch">${cheers}<button type="button" data-a="comments" aria-expanded="${opened}">💬${cms.length ? ' ' + cms.length : ''}</button><button type="button" data-a="photo" title="Add a photo">📷 Photo</button>${steps}</div>${thread}</article>`;
}
function renderFeed() {
  const el = $('#feed'); if (!el) return;
  if (!S.feed.length) { el.innerHTML = '<li>When anyone ticks off, moves or tries something, it gets written here.</li>'; return; }
  el.innerHTML = S.feed.map(f => `<li style="--c:${esc(colOf(f.who))}"><b>${esc(nameOf(f.who))}</b> ${esc(f.text)}<small>${ago(f.at)}</small></li>`).join('');
}
setInterval(() => { renderFeed(); }, 60000);

/* ---------------- goal actions ---------------- */
function save(id, patch) { const g = S.goals.find(x => x.id === id); if (!g) return; Object.assign(g, patch); renderPages(); write('goals/' + id, () => S.D.update('goals/' + id, patch)); }
function log(text, gid, kind) {
  if (!S.me) return;
  const id = S.D.newId('feed');
  S.D.set('feed/' + id, { who: S.me, text: String(text).slice(0, 380), at: Date.now(), gid: gid || '', kind: kind || '' }).catch(() => { });
  const la = (S.meDoc && S.meDoc.lastActive) || 0;
  if (Date.now() - la > 36e5) { if (S.meDoc) S.meDoc.lastActive = Date.now(); S.D.update('members/' + S.me, { lastActive: Date.now() }).catch(() => { }); }
}
async function unlog(gid, kind, onlyLatest) {
  try {
    let d = (await S.D.query('feed', { where: [['gid', '==', gid]] })).filter(x => x.who === S.me && (!kind || x.kind === kind));
    if (onlyLatest) d = d.sort((a, b) => b.at - a.at).slice(0, 1);
    for (const x of d) await S.D.del('feed/' + x.id);
  } catch (e) { }
}
function finished(g) {
  boom(colOf(g.owner));
  toast('Done! Want to post a photo of it?', { label: 'Add photo', fn: () => pickPhoto(g.id) });
}
function setCount(g, v) {
  const id = g.id, t = +g.target || 0, before = +g.cur || 0; v = Math.max(0, Math.round(v * 100) / 100);
  if (!isFinite(v) || v === before) { renderList(); return; }
  const wasDone = !!g.done, d = t > 0 && v >= t; Object.assign(g, { cur: v, done: d, doneAt: d ? (g.doneAt || Date.now()) : null });
  pend[id] = { cur: g.cur, done: g.done, doneAt: g.doneAt }; if (!numT[id]) numT[id] = { from: wasDone }; renderPages();
  if (d && !wasDone) finished(g);
  clearTimeout(numT[id].t); numT[id].t = setTimeout(() => {
    const from = numT[id].from; delete numT[id]; const p = pend[id]; delete pend[id];
    write('goals/' + id, () => S.D.update('goals/' + id, p));
    if (p.done && !from) log('hit the target on “' + g.title + '”: ' + fmt(p.cur) + ' ' + (g.unit || ''), id, 'done');
    else { if (!p.done && from) unlog(id, 'done'); log('moved “' + g.title + '” to ' + fmt(p.cur) + ' of ' + fmt(g.target) + ' ' + (g.unit || ''), id, 'num'); }
  }, 900);
}
function setFails(n) { n = Math.max(0, n); S.stats[S.me] = { ...(S.stats[S.me] || {}), fails: n }; renderPages(); write('stats/' + S.me, () => S.D.set('stats/' + S.me, { fails: n })); }
function takeBack() { const n = fails(S.me) - 1; if (n < 0) return; setFails(n); unlog('fail:' + S.me, 'fail', true); }

/* ---------------- one click handler for the whole app ---------------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.closest('dialog')) return;
  const a = b.dataset.a;
  if (a === 'signin') return S.D.signIn().catch(err => toast(err && err.code === 'auth/popup-closed-by-user' ? 'Sign-in was closed before it finished.' : "Couldn't sign in. Try again."));
  if (a === 'signout') return S.D.signOut();
  if (!S.me) return;
  if (a === 'tab') { S.tab = b.dataset.k; S.open = {}; return renderPages(); }
  if (a === 'add') return openGoal(null);
  if (a === 'fail') { const n = fails(S.me) + 1; setFails(n); boom(colOf(S.me)); log('tried something new, brave try number ' + n, 'fail:' + S.me, 'fail'); return toast('Brave try number ' + n + ' logged.', { label: 'Undo', fn: takeBack }); }
  if (a === 'failBack') { takeBack(); return toast('Took one back.'); }
  if (a === 'pic') return openPhoto(b.dataset.p);
  const art = b.closest('.g');
  if (art) {
    const id = art.dataset.id, g = S.goals.find(x => x.id === id); if (!g) return;
    if (a === 'edit') return openGoal(g);
    if (a === 'tick') { const d = !g.done; save(id, { done: d, doneAt: d ? Date.now() : null }); if (d) { finished(g); log('ticked off “' + g.title + '”', id, 'done'); } else unlog(id, 'done'); }
    if (a === 'focus') save(id, { focus: !g.focus });
    if (a === 'inc' || a === 'dec') { const st = +g.step || 1; setCount(g, (+g.cur || 0) + (a === 'inc' ? st : -st)); }
    if (a === 'setv') {
      const w = b.parentNode; w.innerHTML = `<input class="vin" type="number" step="any" min="0" inputmode="decimal" aria-label="Exact amount for ${esc(g.title)}" value="${esc(+g.cur || 0)}"> <small>of ${esc(fmt(g.target))} ${esc(g.unit)}</small>`;
      const i = w.querySelector('input'); i.focus(); i.select(); let fin = false;
      const done = ok => { if (fin) return; fin = true; i.blur(); if (ok && i.value !== '' && isFinite(+i.value)) setCount(g, +i.value); else renderList(); };
      i.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); done(true); } if (ev.key === 'Escape') { ev.preventDefault(); done(false); } });
      i.addEventListener('blur', () => done(true));
    }
    if (a === 'step') {
      const i = +b.dataset.i, s = (g.steps || []).map(x => ({ t: x.t, d: !!x.d })); if (!s[i]) return; s[i].d = !s[i].d; const d = s.every(x => x.d);
      save(id, { steps: s, done: d, doneAt: d ? (g.doneAt || Date.now()) : null });
      if (s[i].d) { if (d) { finished(g); log('finished every step of “' + g.title + '”', id, 'done'); } else log('did “' + s[i].t + '” for “' + g.title + '”', id, 's' + i); }
      else { unlog(id, 's' + i); unlog(id, 'done'); }
    }
    if (a === 'cheer') { const k = b.dataset.e, c = {}; CH.forEach(([x]) => c[x] = Array.isArray((g.cheers || {})[x]) ? [...g.cheers[x]] : []); const l = c[k], at = l.indexOf(S.me); if (at >= 0) l.splice(at, 1); else l.push(S.me); save(id, { cheers: c }); }
    if (a === 'comments') { S.open[id] = !S.open[id]; renderList(); if (S.open[id]) { const inp = document.querySelector(`.g[data-id="${CSS.escape(id)}"] .cm input`); if (inp) inp.focus(); } }
    if (a === 'uncomment') { const cid = b.dataset.c; S.comments = S.comments.filter(x => x.id !== cid); renderList(); write('comments/' + cid, () => S.D.del('comments/' + cid)); unlog(cid, 'comment'); }
    if (a === 'photo') pickPhoto(id);
    return;
  }
  viewClick(a, b);
});
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-f=comment]'); if (!f) return; e.preventDefault();
  const inp = f.querySelector('input'), text = inp.value.trim(); if (!text) return;
  const gid = f.closest('.g').dataset.id, g = S.goals.find(x => x.id === gid), id = S.D.newId('comments'), c = { gid, who: S.me, text: text.slice(0, 300), at: Date.now() };
  inp.value = ''; S.comments = [{ id, ...c }, ...S.comments]; inp.blur(); renderList();
  write('comments/' + id, () => S.D.set('comments/' + id, c));
  log('commented on “' + (g ? g.title : 'a goal') + '”: ' + text.slice(0, 80), id, 'comment');
  const again = document.querySelector(`.g[data-id="${CSS.escape(gid)}"] .cm input`); if (again) again.focus();
});

/* ---------------- goal form ---------------- */
let editId = null;
function ownerOptions(sel) { return [...active(), SQUAD].map(m => `<option value="${esc(m.id)}" ${m.id === sel ? 'selected' : ''}>${esc(m.name)}</option>`).join(''); }
const syncType = () => { const t = $('#f-type').value; $('#numf').style.display = t === 'num' ? '' : 'none'; $('#stepf').style.display = t === 'steps' ? '' : 'none'; };
$('#f-type').addEventListener('change', syncType);
$('#f-owner').addEventListener('change', () => $('#dlg').style.setProperty('--c', colOf($('#f-owner').value)));
$('#f-cat').innerHTML = CATS.map(c => `<option>${c}</option>`).join('');
function openGoal(g) {
  editId = g ? g.id : null; $('#dt').textContent = g ? 'Edit goal' : 'New goal'; $('#del').style.visibility = g ? 'visible' : 'hidden'; $('#del').textContent = 'Delete'; $('#ferr').textContent = '';
  $('#f-owner').innerHTML = ownerOptions(g ? g.owner : S.tab);
  if (g && !visibleOwners().includes(g.owner)) $('#f-owner').insertAdjacentHTML('afterbegin', `<option value="${esc(g.owner)}" selected>${esc(nameOf(g.owner))}</option>`);
  $('#f-title').value = g ? g.title : ''; $('#f-cat').value = g && CATS.includes(g.cat) ? g.cat : 'Glow-up';
  $('#f-type').value = g ? g.type : 'tick'; $('#f-target').value = g && g.type === 'num' ? g.target : ''; $('#f-unit').value = g ? g.unit || '' : '';
  $('#f-steps').value = g && g.steps ? g.steps.map(s => s.t).join('\n') : ''; $('#f-note').value = g ? g.note || '' : ''; $('#f-due').value = g && g.due ? g.due : '';
  syncType(); $('#dlg').style.setProperty('--c', colOf($('#f-owner').value)); $('#dlg').showModal(); $('#f-title').focus();
}
document.querySelectorAll('dialog .cancel').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
$('#del').addEventListener('click', () => {
  const b = $('#del'); if (b.textContent === 'Delete') { b.textContent = 'Tap again to delete'; return; }
  const g = S.goals.find(x => x.id === editId); if (!g) return; const { id, ...body } = g;
  S.goals = S.goals.filter(x => x.id !== id); $('#dlg').close(); renderPages();
  write('goals/' + id, () => S.D.del('goals/' + id));
  toast('Deleted “' + g.title + '”.', { label: 'Undo', fn: () => { S.goals.push(g); renderPages(); write('goals/' + id, () => S.D.set('goals/' + id, body)); } });
});
$('#gf').addEventListener('submit', e => {
  e.preventDefault(); const err = m => { $('#ferr').textContent = m; };
  const type = $('#f-type').value, title = $('#f-title').value.trim();
  if (!title) return err('Give the goal a name.');
  const lines = $('#f-steps').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 20);
  if (type === 'steps' && !lines.length) return err('Add at least one step, one per line.');
  const target = +$('#f-target').value;
  if (type === 'num' && !(target > 0)) return err('Set a target above zero, like 2 for 2 kg.');
  const due = $('#f-due').value; if (due && !/^\d{4}-\d{2}$/.test(due)) return err('Pick a month for the deadline.');
  const old = editId ? S.goals.find(x => x.id === editId) : null;
  const steps = lines.map(t => ({ t: t.slice(0, 80), d: !!((old && old.steps) || []).find(s => s.t === t && s.d) }));
  const g = {
    owner: $('#f-owner').value, title: title.slice(0, 80), cat: $('#f-cat').value, type, note: $('#f-note').value.trim().slice(0, 120), due: due || '',
    target: type === 'num' ? target : 0, unit: type === 'num' ? $('#f-unit').value.trim().slice(0, 12) : '', step: type === 'num' ? (target <= 5 ? 0.1 : 1) : 1,
    cur: old && type === 'num' && old.type === 'num' ? +old.cur || 0 : 0, steps: type === 'steps' ? steps : [],
    focus: old ? !!old.focus : false, cheers: old ? old.cheers || {} : {}, order: old ? old.order || 0 : Date.now(), created: old ? old.created || Date.now() : Date.now()
  };
  g.done = type === 'num' ? g.cur >= g.target : type === 'steps' ? steps.every(s => s.d) : (old && old.type === 'tick' ? !!old.done : false);
  g.doneAt = g.done ? (old && old.doneAt) || Date.now() : null;
  $('#dlg').close();
  if (old) { if (old.done && !g.done) unlog(old.id, 'done'); Object.assign(old, g); renderPages(); write('goals/' + old.id, () => S.D.set('goals/' + old.id, g)); }
  else {
    const id = S.D.newId('goals'); S.goals.push({ id, ...g }); S.tab = g.owner; renderPages();
    write('goals/' + id, () => S.D.set('goals/' + id, g));
    log('added ' + (g.owner === S.me ? 'a new goal' : g.owner === 'squad' ? 'a goal for all of us' : 'a goal for ' + nameOf(g.owner)) + ': “' + g.title + '”', id, 'add');
  }
});

/* ================= PHOTOS ================= */
let photoFor = null, photoBlob = null;
function pickPhoto(gid) { photoFor = gid || ''; $('#phFile').value = ''; $('#phFile').click(); }
$('#phFile').addEventListener('change', async () => {
  const f = $('#phFile').files[0]; if (!f) return;
  if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name)) return toast('That file isn’t a photo. Pick a JPEG or PNG.');
  if (f.size > 40e6) return toast('That photo is too big. Pick one under 40 MB.');
  toast('Getting your photo ready…');
  try { photoBlob = await compress(f); }
  catch (e) { photoBlob = null; return toast("Couldn't read that photo. If it's from an iPhone, try a screenshot of it or a JPEG."); }
  const g = S.goals.find(x => x.id === photoFor);
  $('#phFor').textContent = g ? 'For “' + g.title + '”' : 'For the photo wall';
  $('#phPrev').src = photoBlob.full; $('#phCap').value = g && g.done ? 'Did it!' : ''; $('#phErr').textContent = ''; $('#phOk').disabled = false;
  $('#phD').style.setProperty('--c', colOf(S.me)); $('#toast').classList.remove('on'); $('#phD').showModal();
});
async function loadImg(file) {
  const url = URL.createObjectURL(file);
  try { const img = new Image(); img.src = url; await img.decode(); return img; } finally { setTimeout(() => URL.revokeObjectURL(url), 2000); }
}
function toJpeg(img, max, q) {
  const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(img.naturalWidth * s)); c.height = Math.max(1, Math.round(img.naturalHeight * s));
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  return { url: c.toDataURL('image/jpeg', q), w: c.width, h: c.height };
}
async function compress(file) {
  const img = await loadImg(file); if (!img.naturalWidth) throw new Error('empty');
  let max = 1400, q = .8, full = toJpeg(img, max, q);
  while (full.url.length > 850000 && max > 400) { max = Math.round(max * .8); q = Math.max(.55, q - .06); full = toJpeg(img, max, q); }
  let tm = 360, th = toJpeg(img, tm, .62);
  while (th.url.length > 55000 && tm > 120) { tm = Math.round(tm * .8); th = toJpeg(img, tm, .5); }
  return { full: full.url, thumb: th.url, w: full.w, h: full.h };
}
$('#phF').addEventListener('submit', async e => {
  e.preventDefault(); if (!photoBlob) return; $('#phOk').disabled = true; $('#phErr').textContent = '';
  const id = S.D.newId('photos'), g = S.goals.find(x => x.id === photoFor), cap = $('#phCap').value.trim().slice(0, 140), at = Date.now();
  try {
    await S.D.set('photoData/' + id, { by: S.me, data: photoBlob.full, at });
    await S.D.set('photos/' + id, { by: S.me, gid: g ? g.id : '', goalTitle: g ? g.title : '', owner: g ? g.owner : S.me, caption: cap, thumb: photoBlob.thumb, w: photoBlob.w, h: photoBlob.h, at });
  } catch (err) { $('#phOk').disabled = false; $('#phErr').textContent = "The photo didn't upload. Check your connection and post it again."; return; }
  $('#phD').close(); photoBlob = null;
  log('posted a photo' + (g ? ' for “' + g.title + '”' : '') + (cap ? ': ' + cap : ''), id, 'photo');
  toast('Photo posted.');
});
let lbId = null;
async function openPhoto(id) {
  const ph = S.photos.find(x => x.id === id); if (!ph) return; lbId = id;
  $('#lbImg').src = okSrc(ph.thumb); $('#lbImg').alt = ph.caption || 'Photo';
  $('#lbCap').textContent = ph.caption || (ph.goalTitle ? '“' + ph.goalTitle + '”' : '');
  $('#lbMeta').textContent = nameOf(ph.by) + ', ' + new Date(ph.at).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) + (ph.goalTitle && ph.caption ? ', for “' + ph.goalTitle + '”' : '');
  $('#lbDel').hidden = !(ph.by === S.me || isAdmin()); $('#lbDel').textContent = 'Delete photo';
  $('#lb').style.setProperty('--c', colOf(ph.by)); $('#lb').showModal();
  try { const d = await S.D.get('photoData/' + id); if (d && lbId === id && okSrc(d.data)) $('#lbImg').src = d.data; } catch (e) { }
}
$('#lbDel').addEventListener('click', () => {
  const b = $('#lbDel'); if (b.textContent === 'Delete photo') { b.textContent = 'Tap again to delete'; return; }
  const id = lbId; $('#lb').close(); S.photos = S.photos.filter(x => x.id !== id); renderView(true);
  write('photos/' + id, async () => { await S.D.del('photos/' + id); await S.D.del('photoData/' + id); });
  unlog(id, 'photo'); toast('Photo deleted.');
});
$('#lb').addEventListener('close', () => { lbId = null; $('#lbImg').src = ''; });

function renderWall() {
  const ok = new Set(visibleOwners()), list = S.photos;
  $('#view').innerHTML = `<section class="sheet"><h2>Photo wall</h2><p class="lead">Proof, progress and moments from the year. Add one from any goal with 📷, or post one here.</p>
  <div class="chips"><button type="button" class="save" data-a="wallPost" style="--c:${esc(colOf(S.me))}">Post a photo</button></div>
  ${list.length ? `<div class="wall">${list.map(ph => `<button type="button" class="pol" data-a="pic" data-p="${esc(ph.id)}" style="--r:${tilt(ph.id)};--c:${esc(colOf(ph.by))}"><img src="${okSrc(ph.thumb)}" alt="" loading="lazy"><p>${esc(ph.caption || ph.goalTitle || 'A moment')}</p><small><b>${esc(nameOf(ph.by))}</b>, ${day(ph.at)}${ph.goalTitle && ph.caption ? ', “' + esc(ph.goalTitle) + '”' : ''}</small></button>`).join('')}</div>` : '<p class="empty">No photos yet. Finish something and show it off.</p>'}</section>`;
}

/* ================= RECAP ================= */
function periods() {
  const now = new Date(), out = [['year', 'All of ' + YEAR]];
  const lastM = now.getFullYear() > YEAR ? 11 : now.getFullYear() < YEAR ? -1 : now.getMonth();
  for (let m = 0; m <= lastM; m++) out.push([YEAR + '-' + String(m + 1).padStart(2, '0'), MONTH[m] + ' ' + YEAR]);
  if (now < new Date(YEAR, 0, 1)) out.push(['pre', 'Getting ready (before ' + YEAR + ')']);
  return out;
}
function range(p) {
  if (p === 'year') return [0, new Date(YEAR + 1, 0, 1).getTime()];
  if (p === 'pre') return [0, new Date(YEAR, 0, 1).getTime()];
  const [y, m] = p.split('-').map(Number); return [new Date(y, m - 1, 1).getTime(), new Date(y, m, 1).getTime()];
}
async function loadRecapData(force) {
  if (!force && S.recap.data && Date.now() - S.recap.at < 30000) return S.recap.data;
  const rows = await S.D.query('feed', { where: [['at', '>=', new Date(YEAR - 1, 10, 1).getTime()], ['at', '<', new Date(YEAR + 1, 0, 1).getTime()]], order: ['at', 'asc'] });
  S.recap.data = rows; S.recap.at = Date.now(); return rows;
}
function renderRecap() {
  const R = S.recap; const ps = periods();
  if (!R.who || (R.who !== 'squad' && !active().some(m => m.id === R.who))) R.who = S.me;
  if (!R.period || !ps.some(p => p[0] === R.period)) { const now = new Date(); R.period = now.getFullYear() === YEAR ? ym(now) : 'year'; if (!ps.some(p => p[0] === R.period)) R.period = 'year'; }
  $('#view').innerHTML = `<section class="sheet" id="recap" style="--c:${esc(colOf(R.who))}"><h2 id="rcH"></h2><p class="lead">Everything that happened, pulled from the activity log. Pick a person and a month.</p>
  <div class="chips">${active().map(m => `<button type="button" data-a="rWho" data-k="${esc(m.id)}" aria-pressed="${R.who === m.id}" style="--c:${esc(m.color)}">${esc(m.name)}</button>`).join('')}
  <select id="rPer" aria-label="Which period">${ps.map(([v, l]) => `<option value="${v}" ${v === R.period ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
  <div id="rcBody"><p class="empty">Adding it all up…</p></div></section>`;
  $('#rPer').addEventListener('change', () => { R.period = $('#rPer').value; R.ci = null; renderRecap(); });
  fillRecap(true);
}
function refreshRecapSoft() { const a = document.activeElement; if (a && $('#rcBody') && $('#rcBody').contains(a) && /TEXTAREA|INPUT/.test(a.tagName)) return; fillRecap(false); }
async function fillRecap(force) {
  const R = S.recap, k = R.who, p = R.period; let rows;
  try { rows = await loadRecapData(force); } catch (e) { if ($('#rcBody')) $('#rcBody').innerHTML = '<p class="empty">The recap didn\'t load. Check your connection and open it again.</p>'; return; }
  if (S.view !== 'recap' || !$('#rcBody') || R.who !== k || R.period !== p) return;
  const [from, to] = range(p), mine = rows.filter(r => r.who === k && r.at >= from && r.at < to);
  const label = p === 'year' ? 'in ' + YEAR : p === 'pre' ? 'before ' + YEAR : 'in ' + MONTH[+p.split('-')[1] - 1];
  $('#rcH').textContent = nameOf(k) + ' ' + label;
  const doneRows = [], seen = new Set();
  for (const r of mine.filter(r => r.kind === 'done').reverse()) if (!seen.has(r.gid)) { seen.add(r.gid); doneRows.push(r); }
  const cnt = f => mine.filter(f).length;
  const photos = S.photos.filter(ph => ph.by === k && ph.at >= from && ph.at < to);
  const cheersGot = own(k).reduce((a, g) => a + CH.reduce((b, [x]) => b + ((g.cheers || {})[x] || []).length, 0), 0);
  const stats = [[doneRows.length, 'goals finished'], [cnt(r => /^s\d+$/.test(r.kind)), 'steps done'], [cnt(r => r.kind === 'num'), 'progress updates'], [cnt(r => r.kind === 'fail'), 'brave tries'], [photos.length, 'photos'], [cnt(r => r.kind === 'comment'), 'comments left']];
  if (p === 'year') stats.push([cheersGot, 'cheers on their goals']);
  const openG = own(k).filter(g => !g.done).sort((a, b) => pct(b) - pct(a));
  // heatmap for the year
  const days = {}; rows.filter(r => r.who === k).forEach(r => { const d = new Date(r.at); if (d.getFullYear() === YEAR) { const key = d.toDateString(); days[key] = (days[key] || 0) + 1; } });
  const start = new Date(YEAR, 0, 1), pad = start.getDay(); let cells = '';
  for (let i = 0; i < pad; i++) cells += '<i style="visibility:hidden"></i>';
  for (let d = new Date(start); d.getFullYear() === YEAR; d.setDate(d.getDate() + 1)) { const n = days[d.toDateString()] || 0; cells += `<i data-n="${n >= 5 ? 3 : n >= 2 ? 2 : n ? 1 : 0}" title="${d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}: ${n} update${n === 1 ? '' : 's'}"></i>`; }
  $('#rcBody').innerHTML = `<div class="stats">${stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
  <div class="rc"><div><h3>Finished</h3>${doneRows.length ? `<ul>${doneRows.map(r => `<li>${esc((S.goals.find(g => g.id === r.gid) || {}).title || r.text.replace(/^[^“]*“|”.*$/g, ''))}<small>${day(r.at)}</small></li>`).join('')}</ul>` : '<p class="none">Nothing finished yet in this stretch.</p>'}
  <h3 style="margin-top:22px">Still going</h3>${openG.length ? `<ul>${openG.slice(0, 12).map(g => `<li>${esc(g.title)}<small>${Math.round(pct(g) * 100)}%${g.due ? ', due ' + MON[+g.due.split('-')[1] - 1] : ''}</small></li>`).join('')}</ul>` : '<p class="none">Everything on this page is done.</p>'}</div>
  <div><h3>${p === 'year' ? 'Monthly check-ins' : 'Check-in for ' + MONTH[(+(p.split('-')[1] || 1)) - 1]}</h3><div class="ci" id="ci"><p class="none">Loading…</p></div>
  ${photos.length ? `<h3 style="margin-top:22px">Photos</h3><div class="pics">${photos.map(ph => `<button type="button" data-a="pic" data-p="${esc(ph.id)}" style="--r:${tilt(ph.id)}"><img src="${okSrc(ph.thumb)}" alt=""></button>`).join('')}</div>` : ''}
  <h3 style="margin-top:22px">Every day of ${YEAR}</h3><div class="heat" aria-label="Days with updates in ${YEAR}">${cells}</div></div></div>`;
  fillCheckin();
}
async function fillCheckin() {
  const R = S.recap, k = R.who, p = R.period, el = $('#ci'); if (!el) return;
  try {
    if (p === 'year' || p === 'pre') {
      const rows = (await S.D.query('checkins', { where: [['who', '==', k]] })).sort((a, b) => a.month < b.month ? -1 : 1);
      if (!$('#ci') || R.who !== k || R.period !== p) return;
      el.innerHTML = rows.length ? `<ul>${rows.map(r => `<li><b class="h" style="font-size:18px">${MONTH[+r.month.split('-')[1] - 1]}</b>${r.mood ? ' <small>felt ' + esc(r.mood.toLowerCase()) + '</small>' : ''}<p class="say">${esc(r.text)}</p></li>`).join('')}</ul>` : '<p class="none">No check-ins yet. Pick a month to write one.</p>';
      return;
    }
    const doc = await S.D.get('checkins/' + k + '_' + p);
    if (!$('#ci') || R.who !== k || R.period !== p) return;
    if (k !== S.me) { el.innerHTML = doc ? `${doc.mood ? `<p class="none" style="font-style:normal">Felt ${esc(doc.mood.toLowerCase())}</p>` : ''}<p class="say">${esc(doc.text)}</p>` : `<p class="none">${esc(nameOf(k))} hasn't written a check-in for this month.</p>`; return; }
    R.ci = { mood: doc ? doc.mood || '' : '' };
    el.innerHTML = `<div class="moods" role="group" aria-label="How did the month feel">${MOODS.map(m => `<button type="button" data-a="mood" data-m="${m}" aria-pressed="${R.ci.mood === m}">${m}</button>`).join('')}</div>
    <textarea id="ciText" maxlength="1500" aria-label="Your check-in" placeholder="How did this month go? What moved, what didn't?">${esc(doc ? doc.text : '')}</textarea>
    <p class="row"><button type="button" class="save" data-a="ciSave">Save check-in</button><span id="ciMsg" class="none"></span></p>`;
  } catch (e) { if ($('#ci')) $('#ci').innerHTML = '<p class="none">Check-ins didn\'t load.</p>'; }
}

/* ================= FRIENDS ================= */
function renderFriends() {
  const adm = isAdmin(), act = active(), gone = S.members.filter(m => m.active === false);
  $('#view').innerHTML = `<section class="sheet"><h2>Friends</h2><p class="lead">${adm ? 'Add or remove people here. A new friend signs in with the Google email you enter and gets her own page straight away.' : 'Everyone who can open this notebook. Ask an admin to add or remove people.'}</p>
  <ul class="people">${act.map(m => `<li style="--c:${esc(m.color)}"><b>${esc(m.name)}</b><span class="em">${esc(m.id)}</span>${m.role === 'admin' || m.id === owner() ? '<span class="tag">admin</span>' : ''}${m.id === S.me ? '<span class="tag">you</span>' : ''}
  ${adm ? `<button type="button" data-a="frEdit" data-k="${esc(m.id)}">Edit</button>${m.id !== S.me && m.id !== owner() ? `<button type="button" class="warn" data-a="frRemove" data-k="${esc(m.id)}">Remove</button>` : ''}` : ''}</li>`).join('')}</ul>
  ${adm ? `<div class="tools"><button type="button" data-a="frAdd" style="--c:var(--desk)">Add a friend</button></div>` : ''}
  ${adm && gone.length ? `<h3 class="sec">Removed</h3><p class="lead">They can't open the notebook. Their goals, photos and history are kept in case they come back.</p><ul class="people">${gone.map(m => `<li style="--c:${esc(m.color)}"><b>${esc(m.name)}</b><span class="em">${esc(m.id)}</span><button type="button" data-a="frBack" data-k="${esc(m.id)}">Bring back</button><button type="button" class="warn" data-a="frWipe" data-k="${esc(m.id)}">Delete for good</button></li>`).join('')}</ul>` : ''}
  ${adm ? `<h3 class="sec">Tools</h3><div class="tools" style="--c:var(--desk)">${S.ready.goals ? '<button type="button" data-a="starter">Load our notebook goals</button>' : ''}<button type="button" data-a="backup">Download a backup</button></div>
  <p class="lead" style="margin-top:10px">Loading the notebook goals skips any that are already here, so it's safe to click again after adding a friend. The backup is one file with every goal, comment, check-in and the activity log. Photos stay in the app.</p>` : ''}
  <h3 class="sec">Sharing the link</h3><p class="lead">Send your friends this address: <b>${esc(location.origin + location.pathname)}</b></p></section>`;
}
let frEditing = null;
function pens(box, name, sel) { $(box).innerHTML = PENS.map(([c, n]) => `<label title="${n}"><input type="radio" name="${name}" value="${c}" ${c === sel ? 'checked' : ''} aria-label="${n}"><span style="--p:${c}"></span></label>`).join(''); }
function openFriend(m) {
  frEditing = m ? m.id : null; $('#frT').textContent = m ? 'Edit ' + m.name : 'Add a friend'; $('#frErr').textContent = '';
  $('#fr-name').value = m ? m.name : ''; $('#fr-email').value = m ? m.id : ''; $('#fr-email').disabled = !!m; $('#fr-role').value = m && m.role === 'admin' ? 'admin' : 'member';
  const used = active().map(x => x.color); pens('#fr-pens', 'frpen', m ? m.color : (PENS.find(p => !used.includes(p[0])) || PENS[0])[0]);
  $('#frD').style.setProperty('--c', 'var(--desk)'); $('#frD').showModal(); $('#fr-name').focus();
}
$('#frF').addEventListener('submit', async e => {
  e.preventDefault(); const err = m => $('#frErr').textContent = m;
  const name = $('#fr-name').value.trim().slice(0, 24), email = $('#fr-email').value.trim().toLowerCase(), color = (document.querySelector('input[name=frpen]:checked') || {}).value || PENS[0][0], role = $('#fr-role').value;
  if (!name) return err('Add her name.');
  if (frEditing) { $('#frD').close(); write('members/' + frEditing, () => S.D.update('members/' + frEditing, { name, color, role: frEditing === owner() ? 'admin' : role })); return toast('Saved.'); }
  if (!emailOk(email)) return err('That email doesn’t look right. Use the Google address she signs in with.');
  const ex = S.members.find(m => m.id === email);
  if (ex && ex.active !== false) return err(ex.name + ' already uses that email.');
  $('#frD').close();
  write('members/' + email, () => S.D.set('members/' + email, { name, color, role, active: true, joined: Date.now(), order: S.members.length, ...(ex ? { joined: ex.joined || Date.now() } : {}) }));
  log('added ' + name + ' to the notebook', 'member:' + email, 'member');
  toast(name + ' can sign in now with ' + email + '.');
});
function viewClick(a, b) {
  const k = b.dataset.k, m = S.members.find(x => x.id === k);
  if (a === 'wallPost') return pickPhoto('');
  if (a === 'rWho') { S.recap.who = k; S.recap.ci = null; return renderRecap(); }
  if (a === 'mood') { if (!S.recap.ci) return; S.recap.ci.mood = S.recap.ci.mood === b.dataset.m ? '' : b.dataset.m; document.querySelectorAll('.moods button').forEach(x => x.setAttribute('aria-pressed', x.dataset.m === S.recap.ci.mood)); return; }
  if (a === 'ciSave') {
    const text = $('#ciText').value.trim().slice(0, 1500), month = S.recap.period, mood = S.recap.ci ? S.recap.ci.mood : '';
    if (!text && !mood) return ($('#ciMsg').textContent = 'Write a line or pick a mood first.');
    $('#ciMsg').textContent = 'Saving…';
    S.D.set('checkins/' + S.me + '_' + month, { who: S.me, month, text, mood, at: Date.now() })
      .then(() => { if ($('#ciMsg')) $('#ciMsg').textContent = 'Saved.'; unlog('ci:' + month, 'checkin').then(() => log('wrote a check-in for ' + MONTH[+month.split('-')[1] - 1], 'ci:' + month, 'checkin')); })
      .catch(() => { if ($('#ciMsg')) $('#ciMsg').textContent = "Didn't save. Check your connection and try again."; });
    return;
  }
  if (!isAdmin()) return;
  if (a === 'frAdd') return openFriend(null);
  if (a === 'frEdit' && m) return openFriend(m);
  if (a === 'frRemove' && m) {
    if (b.textContent === 'Remove') { b.textContent = 'Tap again to remove ' + m.name; return; }
    write('members/' + k, () => S.D.update('members/' + k, { active: false }));
    return toast(m.name + " was removed. Her goals are kept under Friends.", { label: 'Undo', fn: () => write('members/' + k, () => S.D.update('members/' + k, { active: true })) });
  }
  if (a === 'frBack' && m) { write('members/' + k, () => S.D.update('members/' + k, { active: true })); return toast(m.name + ' is back.'); }
  if (a === 'frWipe' && m) {
    if (b.textContent === 'Delete for good') { b.textContent = 'Tap again: deletes her and her goals'; return; }
    const gs = S.goals.filter(g => g.owner === k);
    write('wipe/' + k, async () => { for (const g of gs) await S.D.del('goals/' + g.id); await S.D.del('members/' + k); });
    return toast(m.name + ' and ' + gs.length + ' goal' + (gs.length === 1 ? '' : 's') + ' deleted.');
  }
  if (a === 'starter') {
    const map = {}; active().forEach(x => map[x.name.trim().toLowerCase()] = x.id); map.squad = 'squad';
    const missing = [...new Set(STARTER.map(g => g.owner).filter(o => !map[o.toLowerCase()]))];
    let n = 0;
    const have = new Set(S.goals.map(g => g.owner + '|' + g.title.trim().toLowerCase()));
    STARTER.forEach((g, i) => { const o = map[g.owner.toLowerCase()]; if (!o || have.has(o + '|' + g.title.trim().toLowerCase())) return; n++; const id = S.D.newId('goals');
      const doc = { owner: o, title: g.title, cat: g.cat || '', type: g.type, note: g.note || '', due: '', target: +g.target || 0, unit: g.unit || '', step: g.type === 'num' ? ((+g.target || 1) <= 5 ? 0.1 : 1) : 1, cur: 0, steps: (g.steps || []).map(s => ({ t: s.t, d: false })), done: false, doneAt: null, focus: false, cheers: {}, order: i, created: Date.now() };
      write('goals/' + id, () => S.D.set('goals/' + id, doc)); });
    return toast((n ? 'Loaded ' + n + ' goals.' : 'Those goals are already here.') + (missing.length ? ' Add ' + missing.join(' and ') + (missing.length > 1 ? ' as friends' : ' as a friend') + ', then click this again to load theirs.' : ''));
  }
  if (a === 'backup') return backup();
}
async function backup() {
  toast('Putting the backup together…');
  try {
    const [feed, checkins] = await Promise.all([S.D.query('feed', { order: ['at', 'asc'] }), S.D.query('checkins', {})]);
    const data = { exported: new Date().toISOString(), members: S.members, goals: S.snapGoals, stats: S.stats, comments: S.comments, checkins, feed, photos: S.photos.map(({ thumb, ...p }) => p) };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    const aEl = document.createElement('a'); aEl.href = url; aEl.download = 'our-2027-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(aEl); aEl.click(); aEl.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000); toast('Backup downloaded.');
  } catch (e) { toast("The backup didn't download. Try again."); }
}

/* ================= ME ================= */
$('#meBtn').addEventListener('click', () => {
  if (!S.meDoc) return; $('#meEmail').textContent = 'Signed in as ' + S.me; $('#me-name').value = S.meDoc.name; pens('#me-pens', 'mepen', S.meDoc.color);
  $('#meD').style.setProperty('--c', S.meDoc.color); $('#meD').showModal();
});
$('#meF').addEventListener('submit', e => {
  e.preventDefault(); const name = $('#me-name').value.trim().slice(0, 24), color = (document.querySelector('input[name=mepen]:checked') || {}).value;
  if (!name) return; $('#meD').close(); write('members/' + S.me, () => S.D.update('members/' + S.me, { name, color }));
});
$('#signOut').addEventListener('click', () => { $('#meD').close(); S.me = null; S.D.signOut(); });

/* ================= confetti ================= */
const cv = $('#cf'), cx = cv.getContext('2d'); let parts = [], raf = 0;
function boom(col) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; cv.width = innerWidth; cv.height = innerHeight;
  const cols = [col, '#ffe14d', '#ffe14d', ...PENS.slice(0, 3).map(p => p[0]), '#ffffff'];
  for (let i = 0; i < 100; i++) parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .5, vx: (Math.random() - .5) * 13, vy: -Math.random() * 12 - 5, w: Math.random() * 9 + 6, h: Math.random() * 4 + 3, c: cols[i % cols.length], a: Math.random() * 6, s: (Math.random() - .5) * .4, l: 100 + Math.random() * 40 });
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() { cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(p => p.l-- > 0); for (const p of parts) { p.vy = Math.min(p.vy + .32, 5); p.vx *= .985; p.x += p.vx + Math.sin(p.a) * .8; p.y += p.vy; p.a += p.s; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, Math.cos(p.a * 2)); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore(); } raf = parts.length ? requestAnimationFrame(tick) : 0; }
