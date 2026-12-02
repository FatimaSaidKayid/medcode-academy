/* MedCode Academy — core state + helpers (namespace window.MC) */
(function () {
  const D = window.DATA, IL = window.IL, KEY = 'mc.state.v4', DAY = 864e5;
  const ACCENTS = ['#2f6fdf', '#7c4dff', '#1c9ad6', '#e0569a', '#22a06b', '#2f8f8a'];

  /* Fresh account: everything starts at zero and grows as the learner studies. */
  function seed() {
    const ar = /^ar/i.test((navigator.language || '')) ;
    return {
      v: 4, lang: ar ? 'ar' : 'en', theme: 'light', accent: ACCENTS[0], ver: '10',
      name: '', email: '', photo: '', joinedAt: Date.now(), welcomed: false,
      prefs: { auto: true },
      lessons: [], part: {}, quizzes: {}, cases: {}, certs: [],
      studySec: 0, days: [], bookmarks: [], activity: [],
      notifs: [{ en: 'Welcome to MedCode Academy', ar: 'مرحبًا بك في MedCode Academy', sub: ['Start with the first lesson: What is ICD?', 'ابدأ بالدرس الأول: ما هو ICD؟'], at: Date.now() }],
      notifSeen: 0
    };
  }
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch { S = null; }
  const valid = o => o && typeof o === 'object' && o.v === 4 && Array.isArray(o.lessons) && o.quizzes && o.cases && Array.isArray(o.certs);
  S = valid(S) ? Object.assign(seed(), S, { prefs: Object.assign({ auto: true }, S.prefs) }) : seed();
  try { localStorage.removeItem('mc.state.v3'); } catch { /* ignore */ }   // old demo data (fake progress) is dropped
  let saveFail = false;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); saveFail = false; } catch { saveFail = true; } };
  save();

  const lang = () => S.lang;
  const T = (en, ar) => (S.lang === 'ar' ? ar : en);
  const tr = p => (Array.isArray(p) ? (S.lang === 'ar' ? p[1] : p[0]) : p);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arr = () => IL.ic('arrow', 16, 'arr');

  const locale = () => (S.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB');
  const fdate = t => new Date(t).toLocaleDateString(locale(), { day: '2-digit', month: 'short', year: 'numeric' });
  const fdt = t => new Date(t).toLocaleString(locale(), { month: 'short', day: '2-digit', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  const ago = t => { const d = Math.max(0, Math.round((Date.now() - t) / DAY)); if (d === 0) return T('today', 'اليوم'); return new Intl.RelativeTimeFormat(locale(), { numeric: 'always' }).format(-d, d >= 14 ? 'week' : 'day').replace(/(-?\d+)/, m => m); };
  const agoLabel = t => { const d = Math.round((Date.now() - t) / DAY); if (d <= 0) return T('today', 'اليوم'); if (d >= 14) return new Intl.RelativeTimeFormat(locale(), { numeric: 'always' }).format(-Math.round(d / 7), 'week'); return new Intl.RelativeTimeFormat(locale(), { numeric: 'always' }).format(-d, 'day'); };
  const hm = m => `${Math.floor(m / 60)}${T('h', 'س')} ${m % 60}${T('m', 'د')}`;

  /* ---------- progress ---------- */
  const lessons = D.LESSONS, quizzes = D.QUIZZES, cases = D.CASES;
  const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const isDone = id => S.lessons.includes(id);
  const lessonPct = id => (isDone(id) ? 100 : S.part[id] || 0);
  const passed = e => e && e.s >= 70;
  const P = {
    lessonsDone: () => lessons.filter(l => isDone(l.id)).length,
    quizzesPassed: () => quizzes.filter(q => passed(S.quizzes[q.id])).length,
    casesSolved: () => cases.filter(c => passed(S.cases[c.id])).length,
    pct(a, b) { return b ? Math.round((a / b) * 100) : 0; },
    lessonsPct() { return this.pct(this.lessonsDone(), lessons.length); },
    quizzesPct() { return this.pct(this.quizzesPassed(), quizzes.length); },
    casesPct() { return this.pct(this.casesSolved(), cases.length); },
    overall() { return Math.round((this.lessonsPct() + this.quizzesPct() + this.casesPct()) / 3); },
    module(m) { const ls = lessons.filter(l => l.m === m); return this.pct(ls.filter(l => isDone(l.id)).length, ls.length); },
    moduleCount(m) { return lessons.filter(l => l.m === m).length; },
    moduleDone(m) { return lessons.filter(l => l.m === m && isDone(l.id)).length; },
    avgQuiz() { const v = Object.values(S.quizzes); return v.length ? Math.round(v.reduce((a, b) => a + b.s, 0) / v.length) : 0; },
    avgCase() { const v = Object.values(S.cases); return v.length ? Math.round(v.reduce((a, b) => a + b.s, 0) / v.length) : 0; },
    courses() { const n = D.MODULES.length; return [D.MODULES.filter((_, i) => P.module(i) === 100).length, n]; },
    streak() { // consecutive study days ending today (or yesterday)
      const set = new Set(S.days); let n = 0, d = new Date(); if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
      while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); } return n;
    },
    studyMin() { return Math.floor((S.studySec || 0) / 60); },
    points() { return P.lessonsDone() * 50 + P.quizzesPassed() * 20 + P.casesSolved() * 30; },
    advanced() {
      const req = [P.module(2) === 100, P.module(3) === 100, passed(S.quizzes.exam10), P.casesSolved() === cases.length];
      return { req, done: req.filter(Boolean).length };
    }
  };

  function markDay() { const k = dayKey(new Date()); if (S.days[S.days.length - 1] !== k && !S.days.includes(k)) { S.days.push(k); S.days = S.days.slice(-400); } }
  function addActivity(en, ar, b) { markDay(); S.activity.unshift({ en, ar, at: Date.now(), b }); S.activity = S.activity.slice(0, 30); }
  function notify(en, ar, sub) { S.notifs.unshift({ en, ar, sub, at: Date.now() }); S.notifs = S.notifs.slice(0, 20); }
  const avgOf = ids => Math.round(ids.reduce((a, id) => a + S.quizzes[id].s, 0) / ids.length);
  const MOD2_QZ = ['neuro', 'cardio', 'resp', 'digest', 'endo', 'infect'];
  /* certificate rules: earned automatically, with the learner's real scores */
  const CERT_RULES = [
    { id: 'icd10-fund', en: 'ICD-10 Fundamentals', ar: 'أساسيات ICD-10', ok: () => P.module(0) === 100 && passed(S.quizzes.basics), score: () => S.quizzes.basics.s },
    { id: 'structure-rules', en: 'ICD-10 Structure & Rules', ar: 'بنية ICD-10 وقواعده', ok: () => P.module(1) === 100 && passed(S.quizzes.basics), score: () => S.quizzes.basics.s },
    { id: 'specialist', en: 'Medical Coding Specialist', ar: 'أخصائي الترميز الطبي', ok: () => P.module(2) === 100 && MOD2_QZ.every(id => passed(S.quizzes[id])), score: () => avgOf(MOD2_QZ) },
    { id: 'advanced', en: 'Advanced Medical Coding', ar: 'الترميز الطبي المتقدم', ok: () => P.advanced().done === 4, score: () => S.quizzes.exam10.s }
  ];
  function checkCerts() {
    const fresh = [];
    CERT_RULES.forEach(r => {
      if (S.certs.some(c => c.id === r.id) || !r.ok()) return;
      const c = { id: r.id, en: r.en, ar: r.ar, ver: '10', at: Date.now(), s: r.score() };
      S.certs.push(c); fresh.push(c);
      addActivity('Earned certificate: ' + r.en, 'حصلت على شهادة: ' + r.ar, '🎓');
      notify('Certificate earned: ' + r.en, 'حصلت على شهادة: ' + r.ar, ['Open Certificates to view or print it.', 'افتح صفحة الشهادات لعرضها أو طباعتها.']);
    });
    return fresh;
  }
  function completeLesson(id) {
    if (isDone(id)) return null;
    const l = lessons.find(x => x.id === id); S.lessons.push(id); delete S.part[id];
    addActivity('Completed: ' + l.t[0], 'أُكمل: ' + l.t[1], '+50');
    if (P.module(l.m) === 100) notify('Module completed: ' + D.MODULES[l.m][0].replace(/^Module \d+: /, ''), 'اكتملت وحدة: ' + D.MODULES[l.m][1].replace(/^الوحدة \d+: /, ''), ['Great progress — keep going!', 'تقدّم رائع — واصل!']);
    const certs = checkCerts(); save(); return certs;
  }
  function saveQuiz(id, s) {
    const q = quizzes.find(x => x.id === id); const prev = S.quizzes[id];
    if (!prev || s >= prev.s) S.quizzes[id] = { s, at: Date.now() };
    addActivity((s >= 70 ? 'Passed: ' : 'Attempted: ') + q.t[0], (s >= 70 ? 'اجتاز: ' : 'حاول: ') + q.t[1], s + '%');
    const certs = checkCerts(); save(); return certs;
  }
  function saveCase(id, s) {
    const c = cases.find(x => x.id === id); const prev = S.cases[id];
    if (!prev || s >= prev.s) S.cases[id] = { s, at: Date.now() };
    addActivity((s >= 70 ? 'Solved case: ' : 'Attempted case: ') + c.t[0], (s >= 70 ? 'حل حالة: ' : 'حاول حالة: ') + c.t[1], s + '%');
    const certs = checkCerts(); save(); return certs;
  }
  /* partial lesson progress (opened / watched part of the lecture) */
  function touchLesson(id, pct) {
    if (isDone(id)) return; const cur = S.part[id] || 0; if (pct <= cur) return;
    if (pct - cur >= 5 || !cur) { S.part[id] = Math.min(90, pct); save(); }
  }
  /* real study time: called every few seconds while the learner is actively on a learning page */
  function tick(sec) { S.studySec = (S.studySec || 0) + sec; markDay(); save(); }
  function toggleBookmark(k) { const i = S.bookmarks.indexOf(k); if (i < 0) S.bookmarks.push(k); else S.bookmarks.splice(i, 1); save(); return i < 0; }
  function view(code, v, title) { // log a viewed code once per day per code
    const k = `${v}:${code}`; S._seen = S._seen || {}; if (S._seen[k] && Date.now() - S._seen[k] < DAY) return;
    S._seen[k] = Date.now(); addActivity(`Viewed: ${title || code} (ICD-${v})`, `عرض: ${title || code} (ICD-${v})`, '✓'); save();
  }
  function resetAll() { const keep = { lang: S.lang, theme: S.theme, accent: S.accent }; S = Object.assign(seed(), keep); save(); }
  function importData(text) {
    let o; try { o = JSON.parse(text); } catch { return false; }
    if (!valid(o)) return false;
    S = Object.assign(seed(), o, { prefs: Object.assign({ auto: true }, o.prefs) }); save(); return true;
  }
  const initials = () => { const w = (S.name || '').trim().split(/\s+/).filter(Boolean); return w.length ? (w[0][0] + (w[1] ? w[1][0] : '')).toUpperCase() : ''; };
  const avatarHtml = () => { if (S.photo && /^data:image\//.test(S.photo)) return `<img class="av-img" src="${S.photo}" alt="">`; const i = initials(); return `<span class="av-i" aria-hidden="true">${i ? esc(i) : IL.ic('user', 22)}</span>`; };
  const unread = () => S.notifs.filter(n => n.at > S.notifSeen).length;

  /* ---------- shared snippets ---------- */
  const ring = (pct, size = 96, sw = 11, label) => {
    const r = (size - sw) / 2, c = 2 * Math.PI * r, o = c * (1 - pct / 100);
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--ring-bg)" stroke-width="${sw}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#ringg)" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg><span>${label ?? pct + '%'}</span></div>`;
  };
  const bar = (pct, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;
  const toast = (msg) => { const t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2600); };
  const diffTag = d => { const x = D.DIFF[d]; return `<span class="tag ${x[2]}"><i></i>${esc(tr([x[0], x[1]]))}</span>`; };
  const verPill = v => v === 'both' ? `<span class="pill soft">ICD-10 / 11</span>` : `<span class="pill ${v === '10' ? 'v10' : 'v11'}">ICD-${v}</span>`;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lvl = i => [T('Beginner', 'مبتدئ'), T('Intermediate', 'متوسط'), T('Advanced', 'متقدم')][i] || '';
  const certId = c => 'MCA-' + new Date(c.at).getFullYear() + '-' + (c.id.length * 1733 + Math.round(c.at / 1e6) % 9000 + 1000);

  window.MC = {
    get S() { return S; }, save, lang, T, tr, esc, arr, fdate, fdt, agoLabel, hm, P, isDone, lessonPct, passed, addActivity, completeLesson, saveQuiz, saveCase,
    toggleBookmark, view, resetAll, importData, initials, avatarHtml, unread, notify, touchLesson, tick, markDay, CERT_RULES, saveFailed: () => saveFail, ring, bar, toast, diffTag, verPill, shuffle, lvl, certId, ACCENTS, checkCerts
  };
})();
