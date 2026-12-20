// One small interface the app uses for sign-in and data, so the same app code
// runs on Firebase (the real site) or on an in-memory copy (for testing: add ?demo to the address).

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

export async function connect() {
  if (new URLSearchParams(location.search).has('demo')) return demo();
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey || cfg.apiKey === 'PASTE_HERE') return { notConfigured: true };
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')
  ]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  const fs = F.getFirestore(app);
  const ref = p => F.doc(fs, p);
  const build = (col, o = {}) => {
    const parts = [];
    for (const [f, op, v] of (o.where || [])) parts.push(F.where(f, op, v));
    if (o.order) parts.push(F.orderBy(o.order[0], o.order[1] || 'asc'));
    if (o.limit) parts.push(F.limit(o.limit));
    return F.query(F.collection(fs, col), ...parts);
  };
  const rows = s => s.docs.map(d => ({ id: d.id, ...d.data() }));
  return {
    onUser: cb => A.onAuthStateChanged(auth, u => cb(u ? { email: (u.email || '').toLowerCase(), name: u.displayName || '', photo: u.photoURL || '' } : null)),
    signIn: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(e => {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment'))
        return A.signInWithRedirect(auth, new A.GoogleAuthProvider());
      throw e;
    }),
    signOut: () => A.signOut(auth),
    watch: (col, o, cb, err) => F.onSnapshot(build(col, o), s => cb(rows(s)), e => err && err(e)),
    watchDoc: (p, cb, err) => F.onSnapshot(ref(p), d => cb(d.exists() ? { id: d.id, ...d.data() } : null), e => err && err(e)),
    get: async p => { const d = await F.getDoc(ref(p)); return d.exists() ? { id: d.id, ...d.data() } : null; },
    query: async (col, o) => rows(await F.getDocs(build(col, o))),
    set: (p, d) => F.setDoc(ref(p), d),
    update: (p, d) => F.updateDoc(ref(p), d),
    del: p => F.deleteDoc(ref(p)),
    newId: col => F.doc(F.collection(fs, col)).id,
  };
}

// ---------- in-memory demo / test backend ----------
function demo() {
  const store = window.__store = window.__store || new Map();
  const subs = new Set();
  const clone = o => JSON.parse(JSON.stringify(o));
  const colOf = p => p.split('/').slice(0, -1).join('/');
  let user = null; const userSubs = new Set();
  const run = (col, o = {}) => {
    let r = [...store.entries()].filter(([k]) => colOf(k) === col).map(([k, v]) => ({ id: k.split('/').pop(), ...clone(v) }));
    for (const [f, op, v] of (o.where || [])) r = r.filter(d => op === '==' ? d[f] === v : op === '>=' ? d[f] >= v : op === '<' ? d[f] < v : op === '<=' ? d[f] <= v : op === '>' ? d[f] > v : true);
    if (o.order) { const [f, dir] = o.order; r.sort((a, b) => (a[f] > b[f] ? 1 : a[f] < b[f] ? -1 : 0) * (dir === 'desc' ? -1 : 1)); }
    if (o.limit) r = r.slice(0, o.limit);
    return r;
  };
  const tell = () => setTimeout(() => subs.forEach(s => s()), 15);
  const write = async fn => { await new Promise(r => setTimeout(r, 10)); if (window.__fail) throw { code: window.__fail }; fn(); tell(); };
  window.__login = email => { user = email ? { email, name: email.split('@')[0], photo: '' } : null; userSubs.forEach(f => f(user)); };
  window.__tell = tell;
  let n = 0;
  return {
    demo: true,
    onUser: cb => { userSubs.add(cb); setTimeout(() => cb(user), 0); return () => userSubs.delete(cb); },
    signIn: async () => window.__login(window.__demoEmail || 'tanisha@example.com'),
    signOut: async () => window.__login(null),
    watch: (col, o, cb) => { const f = () => cb(run(col, o)); subs.add(f); setTimeout(f, 20); return () => subs.delete(f); },
    watchDoc: (p, cb) => { const f = () => cb(store.has(p) ? { id: p.split('/').pop(), ...clone(store.get(p)) } : null); subs.add(f); setTimeout(f, 20); return () => subs.delete(f); },
    get: async p => store.has(p) ? { id: p.split('/').pop(), ...clone(store.get(p)) } : null,
    query: async (col, o) => run(col, o),
    set: (p, d) => write(() => store.set(p, clone(d))),
    update: (p, d) => write(() => { if (!store.has(p)) throw { code: 'not-found' }; store.set(p, { ...store.get(p), ...clone(d) }); }),
    del: p => write(() => store.delete(p)),
    newId: () => 'id' + Date.now().toString(36) + (++n),
  };
}
