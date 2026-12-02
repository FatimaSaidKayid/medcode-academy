/* MedCode Academy — WHO ICD API client.
   Talks to the proxy in /server (which holds the WHO credentials).
   If the proxy is unreachable, falls back to the small offline index in data.js. */
(function () {
  const CFG = window.MEDCODE_CONFIG || {}, D = window.DATA;
  const base = (CFG.API_BASE || '').replace(/\/$/, '');
  const status = { state: 'checking', message: '' }; // checking | live | nokeys | offline
  const memo = new Map();

  async function get(path, params) {
    const qs = new URLSearchParams(Object.entries(params || {}).filter(([, v]) => v !== '' && v != null)).toString();
    const url = `${base}${path}${qs ? '?' + qs : ''}`;
    if (memo.has(url)) return memo.get(url);
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(url, { signal: ctl.signal, headers: { Accept: 'application/json' } });
      const ct = r.headers.get('content-type') || '';
      if (!ct.includes('json')) throw new Error('no-api');
      const j = await r.json();
      if (!r.ok) { const e = new Error(j.error || 'API error'); e.status = r.status; throw e; }
      if (memo.size > 300) memo.clear();
      memo.set(url, j); return j;
    } finally { clearTimeout(to); }
  }

  async function check() {
    try {
      const h = await get('/api/health');
      status.state = h.whoConfigured ? 'live' : 'nokeys'; status.info = h;
    } catch { status.state = 'offline'; }
    return status;
  }

  /* ---- offline helpers ---- */
  const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  const toItem = (r, v) => ({ version: v, code: r.code, title: r.en, titleAr: r.ar, chapter: '', uri: '', local: true });
  function localSearch(q, v) {
    const idx = v === '10' ? D.IDX10 : D.IDX11, nq = norm(q), up = q.trim().toUpperCase();
    const scored = [];
    for (const r of idx) {
      let s = 0;
      if (r.code === up) s = 100; else if (r.code.startsWith(up)) s = 80;
      else { const n = norm(r.en + ' ' + r.ar); if (n.includes(nq)) s = 60 - r.en.length / 100; else { const w = nq.split(/\s+/).filter(Boolean); if (w.length && w.every(x => n.includes(x))) s = 30; } }
      if (s) scored.push([s, r]);
    }
    return scored.sort((a, b) => b[0] - a[0]).map(([s, r]) => ({ ...toItem(r, v), score: s }));
  }
  function localAll(v) { return (v === '10' ? D.IDX10 : D.IDX11).map(r => toItem(r, v)); }

  /* ---- search: returns {items, source:'who'|'local', note} ---- */
  async function search(q, v, lang) {
    q = q.trim();
    if (status.state === 'live') {
      try {
        const other = lang === 'ar' ? 'en' : 'ar';
        const [a, b] = await Promise.all([
          get('/api/icd/search', { q, version: v, lang }),
          get('/api/icd/search', { q, version: v, lang: other }).catch(() => ({ items: [] }))
        ]);
        if (a.unsupported) {
          // ICD-10 text search is not offered by WHO for this release: use the offline index, then verify codes live.
          return { items: localSearch(q, v), source: 'local', note: 'icd10-text' };
        }
        const alt = new Map((b.items || []).map(x => [x.uri || x.code, x.title]));
        const items = (a.items || []).map(x => ({ ...x, titleAlt: alt.get(x.uri || x.code) || '' }));
        return { items, source: 'who' };
      } catch (e) { if (e.status === 404 || e.status === 400) return { items: [], source: 'who' }; /* otherwise fall through */ }
    }
    // No WHO server: try the keyless NLM ICD-10-CM service (US edition), then the built-in sample index.
    try {
      const items = (await nlm(q)).map(x => { const l = D.IDX10.find(r => r.code === x.code.split('.')[0]); return { ...x, titleAr: l ? l.ar : '' }; });
      const loc = localSearch(q, v).filter(r => !items.some(i => i.code === r.code));
      if (items.length || !loc.length) return { items: loc.slice(0, 0).concat(items), source: 'nlm' };
    } catch { /* offline or blocked */ }
    return { items: localSearch(q, v), source: 'local' };
  }

  /* ---- NLM Clinical Tables (keyless, ICD-10-CM) ---- */
  async function nlm(q) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('offline');
    const u = 'https://clinicaltables.nlm.nih.gov/api/icd10cm/v3/search?sf=code,name&df=code,name&maxList=60&terms=' + encodeURIComponent(q);
    if (memo.has(u)) return memo.get(u);
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 6000);
    try {
      const r = await fetch(u, { signal: ctl.signal }); if (!r.ok) throw new Error('nlm');
      const j = await r.json(); const items = (j[3] || []).map(([code, name]) => ({ version: '10', code, title: name, chapter: '', uri: '', source: 'nlm' }));
      memo.set(u, items); return items;
    } finally { clearTimeout(to); }
  }

  /* ---- chapters list ---- */
  const chapters = () => D.CH10;

  /* ---- entity detail ---- */
  async function entity(v, code, uri, lang) {
    if (status.state === 'live') {
      try { const e = await get('/api/icd/entity', { version: v, code: uri ? '' : code, uri, lang }); e.source = 'who'; return e; }
      catch (e) { if (e.status === 404) throw e; }
    }
    try { return localEntity(v, code); } catch (e0) {
      try {
        const up = String(code).toUpperCase(), list = await nlm(up), me = list.find(x => x.code === up);
        if (!me) throw e0;
        const ch = D.chapterOf(up);
        return { source: 'nlm', version: v, code: up, title: me.title, titleAr: '', chapterTitle: ch ? ch[2] : '', chapterNo: ch ? ch[0] : '', definition: '', clinical: '', inclusion: [], exclusion: [], note: [], synonyms: [],
          children: list.filter(x => x.code !== up && x.code.startsWith(up)).slice(0, 30).map(x => ({ code: x.code, title: x.title, version: v })), parents: [], browserUrl: 'https://icd.who.int/browse10/2019/en' };
      } catch { throw e0; }
    }
  }
  function localEntity(v, code) {
    const up = String(code).toUpperCase(), base3 = up.split('.')[0];
    const row = (v === '10' ? D.IDX10 : D.IDX11).find(r => r.code === up || r.code === base3);
    if (!row) { const e = new Error('not-found-offline'); e.status = 404; throw e; }
    if (up.includes('.')) { // subcategory: only known when listed under its category's details
      const kid = ((D.DETAIL[`${v}:${row.code}`] || {}).kids || []).find(k => k[0] === up);
      if (!kid) { const e = new Error('not-found-offline'); e.status = 404; throw e; }
      const ch = D.chapterOf(up), par = D.DETAIL[`${v}:${row.code}`];
      return { source: 'local', version: v, code: up, title: `${row.en} — ${kid[1].toLowerCase()}`, titleAr: '', chapterTitle: ch ? ch[2] : '', chapterNo: ch ? ch[0] : '', definition: '', clinical: '', inclusion: [], exclusion: par.exc || [], note: [], synonyms: [], children: [], parents: [{ code: row.code, title: row.en, version: v }], browserUrl: '' };
    }
    const det = D.DETAIL[`${v}:${row.code}`] || {};
    const ch = D.chapterOf(row.code, v);
    return {
      source: 'local', version: v, code: row.code, title: row.en, titleAr: row.ar, chapterTitle: ch ? ch[2] : '', chapterTitleAr: ch ? ch[3] : '', chapterNo: ch ? ch[0] : '',
      definition: det.def || '', clinical: det.clin || '', inclusion: det.inc || [], exclusion: det.exc || [], note: [], synonyms: [],
      children: (det.kids || []).map(([c, t]) => ({ code: c, title: t, version: v })), parents: [], browserUrl: ''
    };
  }

  /* ---- children (browse a chapter) ---- */
  async function children(v, uri, lang) { const r = await get('/api/icd/children', { version: v, uri, lang }); return r.items || []; }

  window.API = { status, check, search, entity, children, chapters, localAll, localSearch, norm };
})();
