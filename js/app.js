/* MedCode Academy — shell, router and events */
(function () {
  const IL = window.IL, D = window.DATA, API = window.API, M = window.MC, V = window.V, { T, tr, esc } = M, ic = IL.ic, S = () => M.S;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let rid = 0, lastPath = '', deferredInstallPrompt = null;
  const isStandalone = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstallPrompt = e; });
  window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; const b = $('.install-btn'); if (b) b.hidden = true; M.toast(T('MedCode Academy is installed.', 'تم تثبيت MedCode Academy.')); });
  async function installApp() {
    if (isStandalone()) { M.toast(T('MedCode Academy is already installed.', 'تم تثبيت MedCode Academy بالفعل.')); return; }
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (choice && choice.outcome === 'accepted') M.toast(T('Installing MedCode Academy…', 'جارٍ تثبيت MedCode Academy…'));
      return;
    }
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      modal(`<h2>${T('Install MedCode Academy', 'تثبيت MedCode Academy')}</h2><p>${T('Tap the Share button in Safari, then choose “Add to Home Screen”.', 'اضغط على زر المشاركة في Safari، ثم اختر «إضافة إلى الشاشة الرئيسية».')}</p><p class="muted">${T('The app will open in its own window from your Home Screen.', 'سيُفتح التطبيق في نافذة مستقلة من الشاشة الرئيسية.')}</p>`);
    } else {
      M.toast(T('To install, open this site in Chrome or Edge over HTTPS, then use the Install icon in the address bar or the browser menu.', 'للتثبيت، افتح الموقع عبر HTTPS في Chrome أو Edge، ثم استخدم أيقونة التثبيت بجوار شريط العنوان أو من قائمة المتصفح.'));
    }
  }

  /* ---------- theme + language ---------- */
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyLook() {
    const s = S(), dark = s.theme === 'dark' || (s.theme === 'auto' && mq && mq.matches), de = document.documentElement;
    de.dataset.theme = dark ? 'dark' : 'light'; de.lang = s.lang; de.dir = s.lang === 'ar' ? 'rtl' : 'ltr';
    // Apply the selected color as a complete, coordinated site palette. The original
    // MedCode blue values remain untouched when the original blue is selected.
    const hex = (s.accent || '#2f6fdf').replace('#', '');
    const rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    const mix = (a, b, amount) => a.map((v, i) => Math.round(v * (1 - amount) + b[i] * amount));
    const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
    const original = (s.accent || '').toLowerCase() === '#2f6fdf';
    const navy = original ? '#0b2a66' : toHex(mix(rgb, [4, 18, 48], .68));
    const navyHover = original ? '#12388a' : toHex(mix(rgb, [4, 18, 48], .48));
    const sideTop = original ? '#0c2f6e' : toHex(mix(rgb, [4, 18, 48], .58));
    const sideBottom = original ? '#082253' : toHex(mix(rgb, [2, 9, 28], .76));
    const tint = original ? '#edf3ff' : toHex(mix(rgb, [255, 255, 255], .91));
    const ring = original ? '#dbe6fb' : toHex(mix(rgb, [255, 255, 255], .84));
    const hero = original ? 'linear-gradient(100deg,#f7faff 0%,#e3ecff 55%,#cfe0ff 100%)' : `linear-gradient(100deg,#fff 0%,${toHex(mix(rgb,[255,255,255],.88))} 55%,${toHex(mix(rgb,[255,255,255],.78))} 100%)`;
    if (!dark) {
      de.style.setProperty('--accent', s.accent || '#2f6fdf');
      de.style.setProperty('--navy', navy); de.style.setProperty('--navy-h', navyHover);
      de.style.setProperty('--side', `linear-gradient(180deg,${sideTop} 0%,${sideBottom} 100%)`);
      de.style.setProperty('--soft', tint); de.style.setProperty('--ring-bg', ring); de.style.setProperty('--hero', hero);
    } else if (original) {
      /* dark + original blue: let the dark palette in styles.css apply (no light inline overrides) */
      ['--accent', '--navy', '--navy-h', '--side', '--soft', '--ring-bg', '--hero'].forEach(k => de.style.removeProperty(k));
    } else {
      /* dark + custom accent: build a deep, eye-friendly palette from the accent colour */
      const base = [8, 15, 29];
      const dAccent = toHex(mix(rgb, [255, 255, 255], .38));
      const dNavy = toHex(mix(rgb, [6, 14, 34], .30));
      const dNavyH = toHex(mix(rgb, [6, 14, 34], .15));
      de.style.setProperty('--accent', dAccent);
      de.style.setProperty('--navy', dNavy); de.style.setProperty('--navy-h', dNavyH);
      de.style.setProperty('--side', `linear-gradient(180deg,${toHex(mix(rgb, [4, 10, 24], .72))} 0%,${toHex(mix(rgb, [2, 6, 16], .84))} 100%)`);
      de.style.setProperty('--soft', toHex(mix(rgb, base, .84)));
      de.style.setProperty('--ring-bg', toHex(mix(rgb, base, .72)));
      de.style.setProperty('--hero', `linear-gradient(110deg,${toHex(mix(rgb, base, .88))} 0%,${toHex(mix(rgb, base, .80))} 56%,${toHex(mix(rgb, base, .68))} 100%)`);
    }
    const m = $('meta[name=theme-color]'); if (m) m.content = dark ? '#0a1220' : navy;
    document.title = 'MedCode Academy — ' + T('Learn. Practice. Excel in Medical Coding.', 'تعلّم. تدرّب. تفوّق في الترميز الطبي.');
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', () => { if (S().theme === 'auto') applyLook(); });

  /* ---------- routing ---------- */
  function parse() {
    const raw = location.hash.replace(/^#/, '') || '/home', [p, qs] = raw.split('?');
    const parts = p.split('/').filter(Boolean).map(decodeURIComponent);
    return { path: '/' + (parts[0] || 'home'), parts, q: new URLSearchParams(qs || '') };
  }
  const NAV = [['home', 'home', 'Home', 'الرئيسية', '/home'], ['play', 'play', 'Lessons', 'الدروس', '/lessons'], ['search', 'search', 'Code Search', 'البحث عن الأكواد', '/search'], ['cases', 'steth', 'Medical Cases', 'الحالات الطبية', '/cases'], ['quizzes', 'quiz', 'Quizzes & Exams', 'الاختبارات والامتحانات', '/quizzes'], ['guide', 'bookOpen', 'ICD-10 Guide', 'دليل ICD-10', '/guide'], ['certs', 'award', 'Certificates', 'الشهادات', '/certificates']];
  const NAV2 = [['progress', 'bars', 'My Progress', 'تقدمي', '/progress'], ['settings', 'gear', 'Settings', 'الإعدادات', '/settings'], ['help', 'headset', 'Help & Support', 'المساعدة والدعم', '/help']];

  function shell(path) {
    var act = path === '/code' ? '/search' : path;
    const item = n => `<a class="nav-i ${act === n[4] ? 'on' : ''}" href="#${n[4]}" ${act === n[4] ? 'aria-current="page"' : ''}>${ic(n[1], 22)}<span>${T(n[2], n[3])}</span></a>`;
    $('#side').innerHTML = `<a class="brand" href="#/home" aria-label="MedCode Academy">${IL.logo(path === '/home' ? 'plus' : 'caduceus')}<b>MedCode<br>Academy</b><small>${path === '/home' ? T('Your Journey to Master Medical Coding', 'رحلتك لإتقان الترميز الطبي') + ' ✨' : T('Learn • Practice • Excel', 'تعلّم • تدرّب • تفوّق') + ' ✨'}</small></a>
      <nav id="sidenav" aria-label="${T('Main', 'القائمة الرئيسية')}"><div class="nav-g">${NAV.map(item).join('')}</div><hr><div class="nav-g">${NAV2.map(item).join('')}</div></nav>`;
    const s = S(), unread = M.unread();
    const notes = s.notifs.slice(0, 8).map(n => `<li class="${n.at > s.notifSeen ? 'new' : ''}"><b>${esc(tr([n.en, n.ar]))}</b>${n.sub ? `<small>${esc(tr(n.sub))}</small>` : ''}<small class="when">${M.agoLabel(n.at)}</small></li>`).join('');
    $('#top').innerHTML = `<button class="icon-btn menu-b" data-act="navToggle" aria-label="${T('Menu', 'القائمة')}" aria-expanded="false" aria-controls="side">${ic('menu', 22)}</button>
      <form class="gsearch" data-form="global" role="search">${ic('search', 20)}<input name="q" type="search" enterkeyhint="search" placeholder="${narrow.matches ? T('Search codes or diseases', 'ابحث عن رمز أو مرض') : T('Search for ICD codes, diseases, or topics...', 'ابحث عن رموز ICD أو الأمراض أو المواضيع...')}" aria-label="${T('Search', 'بحث')}" autocomplete="off"></form>
      <span class="grow"></span>
      <div class="seg lang" role="group" aria-label="${T('Language', 'اللغة')}">${ic('globe', 18)}<button class="${s.lang === 'en' ? 'on' : ''}" data-act="lang" data-v="en" lang="en">EN</button><button class="${s.lang === 'ar' ? 'on' : ''}" data-act="lang" data-v="ar" lang="ar">العربية</button></div>
      <button class="icon-btn round install-btn" data-act="installApp" aria-label="${T('Install app', 'تثبيت التطبيق')}" title="${T('Install MedCode Academy', 'تثبيت MedCode Academy')}" ${isStandalone() ? 'hidden' : ''}>${ic('download', 19)}</button>
      <button class="icon-btn round" data-act="themeToggle" aria-label="${T('Toggle dark / light mode', 'تبديل الوضع الليلي / النهاري')}" title="${T('Dark / light mode', 'الوضع الليلي / النهاري')}">${ic(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon', 20)}</button>
      <div class="pop-wrap"><button class="icon-btn round" data-act="notif" aria-label="${T('Notifications', 'الإشعارات')}" aria-haspopup="true">${ic('bell', 20)}${unread ? `<i class="badge">${unread}</i>` : ''}</button><div class="pop" id="notifPop" hidden><h4>${T('Notifications', 'الإشعارات')}</h4><ul>${notes || `<li class="muted">${T('Nothing yet. Updates appear here as you learn.', 'لا شيء بعد. ستظهر التحديثات هنا أثناء تعلّمك.')}</li>`}</ul></div></div>
      <a class="avatar" href="#/settings" aria-label="${T('Profile', 'الملف الشخصي')}">${M.avatarHtml()}</a>`;
    const bn = [['home', 'home', 'Home', 'الرئيسية', '/home'], ['play', 'play', 'Lessons', 'الدروس', '/lessons'], ['search', 'search', 'Search', 'بحث', '/search'], ['quiz', 'quiz', 'Quizzes', 'اختبارات', '/quizzes']];
    $('#bnav').innerHTML = bn.map(n => `<a class="${act === n[4] ? 'on' : ''}" href="#${n[4]}" ${act === n[4] ? 'aria-current="page"' : ''}>${ic(n[1], 22)}<span>${T(n[2], n[3])}</span></a>`).join('') + `<button data-act="navToggle" aria-label="${T('More', 'المزيد')}">${ic('menu', 22)}<span>${T('More', 'المزيد')}</span></button>`;
  }

  function render(keepScroll) {
    const { path, parts, q } = parse(), my = ++rid, view = $('#view');
    clearInterval(PL.timer); applyLook(); shell(path); setNav(false);
    const ensurePlay = (type, list) => {
      const id = parts[1]; if (!id || !list.find(x => x.id === id)) return;
      if (q.get('restart')) { V.startPlay(type, id); history.replaceState(null, '', '#/' + parts[0] + '/' + id); q.delete('restart'); }
    };
    let r;
    switch (path) {
      case '/home': r = V.home(); break;
      case '/lessons': if (parts[1] && D.LESSONS.find(x => x.id === parts[1])) { if (PL.id !== parts[1]) { PL.id = parts[1]; PL.sec = 0; PL.playing = false; } M.touchLesson(parts[1], 10); } r = parts[1] ? V.lesson(parts[1], q) : V.lessons(q); break;
      case '/search': r = V.search(q); break;
      case '/code': r = V.code('10', parts[2] || '', q); break;
      case '/cases': if (parts[1]) { ensurePlay('case', D.CASES); r = V.play('case', parts[1], q); } else r = V.cases(q); break;
      case '/quizzes': if (parts[1]) { ensurePlay('quiz', D.QUIZZES); r = V.play('quiz', parts[1], q); } else r = V.quizzes(q); break;
      case '/guide': r = V.guide(q); break;
      case '/certificates': r = V.certificates(); break;
      case '/progress': r = V.progress(); break;
      case '/settings': r = V.settings(); break;
      case '/help': r = V.help(); break;
      default: r = V.notFound();
    }
    view.innerHTML = typeof r === 'string' ? r : r.html;
    if (!keepScroll && (path + parts.join('/')) !== lastPath) window.scrollTo(0, 0);
    lastPath = path + parts.join('/');
    document.title = 'MedCode Academy';
    applyLook();
    if (r && r.after) r.after().catch(() => { }).finally(() => { if (my !== rid) return; });
    if (path === '/lessons' && parts[1]) lectureBoot(parts[1]); else { PL.id = null; PL.playing = false; }
    if (M.saveFailed() && !render.warned) { render.warned = true; M.toast(T('Your browser is blocking storage, so progress cannot be saved (private mode?).', 'المتصفح يمنع التخزين لذلك لا يمكن حفظ التقدم (وضع التصفح الخاص؟).')); }
  }

  /* ---------- drawer ---------- */
  const narrow = matchMedia('(max-width:1000px)');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    const b = $('.menu-b'); if (b) b.setAttribute('aria-expanded', open);
    const sd = $('#side'); if (sd) { if (open || !narrow.matches) sd.removeAttribute('inert'); else sd.setAttribute('inert', ''); }
    if (open && narrow.matches) { const f = $('#side .nav-i.on') || $('#side .nav-i'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 60); }
  }
  if (narrow.addEventListener) narrow.addEventListener('change', () => setNav(false));

  /* ---------- modal ---------- */
  function modal(html, cls = '') {
    closeModal(); const m = $('#modal');
    m.innerHTML = `<div class="m-back" data-act="closeModal" data-back="1"><div class="m-box ${cls}" role="dialog" aria-modal="true"><button class="icon-btn m-x" data-act="closeModal" aria-label="${T('Close', 'إغلاق')}">${ic('xc', 22)}</button>${html}</div></div>`;
    const f = $('input,select,button.btn', m); if (f) f.focus();
  }
  function closeModal() { $('#modal').innerHTML = ''; }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); const p = $('#notifPop'); if (p) p.hidden = true; setNav(false); } });

  /* ---------- lecture player ---------- */
  const PL = { timer: null, sec: 0, playing: false, id: null };
  function plUpdate() {
    const el = $('#player'); if (!el) return; const n = +el.dataset.n, total = n * 8, sl = $$('.slide', el);
    const i = Math.min(n - 1, Math.floor(PL.sec / 8));
    el.classList.toggle('started', PL.sec > 0 || PL.playing); el.classList.toggle('playing', PL.playing);
    sl.forEach((s, k) => s.classList.toggle('on', (PL.sec > 0 || PL.playing) && k === i));
    const f = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
    $('#ptime').textContent = `${f(PL.sec)} / ${f(total)}`; $('#pbar').style.width = (PL.sec / total * 100) + '%';
    if (PL.id && PL.sec > 0) M.touchLesson(PL.id, Math.round(PL.sec / total * 90));
  }
  function plRun() {
    clearInterval(PL.timer); const el = $('#player'); if (!el || !PL.playing) return; const total = +el.dataset.n * 8;
    PL.timer = setInterval(() => { PL.sec++; if (PL.sec >= total) { PL.sec = total; PL.playing = false; clearInterval(PL.timer); } plUpdate(); }, 1000);
  }
  function plToggle() {
    const el = $('#player'); if (!el) return; const total = +el.dataset.n * 8, yt = el.dataset.yt;
    if (yt) { $('.p-stage', el).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(yt)}?autoplay=1" title="video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`; M.touchLesson(el.dataset.id, 50); return; }
    if (PL.playing) { PL.playing = false; clearInterval(PL.timer); }
    else { if (PL.sec >= total) PL.sec = 0; PL.playing = true; plRun(); }
    plUpdate();
  }
  function lectureBoot(id) { // after every render of a lesson page: restore the player, optionally auto-play
    const el = $('#player'); if (!el) return;
    if (PL.sec === 0 && !PL.playing && !el.dataset.yt && S().prefs.auto && !lectureBoot.seen.has(id)) { lectureBoot.seen.add(id); PL.playing = true; }
    plRun(); plUpdate();
  }
  lectureBoot.seen = new Set();

    /* profile photo: centre-crop to a 320px square and store as a small JPEG data-URL (stays in the browser) */
  function fitPhoto(file) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(file), im = new Image();
      im.onload = () => { try { const z = 320, s = Math.min(im.naturalWidth, im.naturalHeight), c = document.createElement('canvas'); c.width = c.height = z; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, z, z); x.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, z, z); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', 0.86)); } catch (e) { rej(e); } };
      im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('img')); }; im.src = u;
    });
  }
  let pendingPhoto;
  function profileModal(msg, certId, print) {
    pendingPhoto = undefined;
    modal(`<h2>${T('Edit Profile', 'تعديل الملف الشخصي')}</h2>${msg ? `<p class="muted">${esc(msg)}</p>` : ''}<div class="ph-edit"><span class="prof-av ph-prev" id="phPrev">${M.avatarHtml()}</span><div class="ph-btns"><label class="btn ghost sm ph-pick">${ic('upload', 14)} ${T('Upload photo', 'رفع صورة شخصية')}<input type="file" accept="image/*" data-act="photoPick" hidden></label><button type="button" class="btn ghost sm" data-act="photoRemove">${ic('trash', 14)} ${T('Remove', 'إزالة')}</button></div></div><form data-form="profile" class="mform"><input type="hidden" name="cert" value="${esc(certId || '')}"><input type="hidden" name="print" value="${print ? '1' : ''}"><label>${T('Name', 'الاسم')}<input name="name" value="${esc(S().name)}" required maxlength="60" autocomplete="name" autocapitalize="words"></label><label>${T('Email (optional)', 'البريد الإلكتروني (اختياري)')}<input name="email" type="email" inputmode="email" value="${esc(S().email)}" autocomplete="email"></label><button class="btn navy" type="submit">${T('Save changes', 'حفظ التغييرات')}</button></form>`);
  }
  function welcome() {
    if (S().welcomed) return; S().welcomed = true; M.save();
    modal(`<h2>${T('Welcome to MedCode Academy 👋', 'مرحبًا بك في MedCode Academy 👋')}</h2><p class="muted">${T('Your progress starts at zero and grows as you learn. What should we call you? (It appears on your certificates.)', 'يبدأ تقدمك من الصفر ويزداد كلما تعلّمت. بماذا نناديك؟ (يظهر الاسم على شهاداتك.)')}</p><form data-form="profile" class="mform"><label>${T('Name', 'الاسم')}<input name="name" maxlength="60" autocomplete="name" autocapitalize="words" placeholder="${T('Your name', 'اسمك')}"></label><input type="hidden" name="email" value=""><div class="lesson-actions"><button class="btn navy" type="submit">${T('Start learning', 'ابدأ التعلّم')}</button><button class="btn ghost" type="button" data-act="closeModal">${T('Skip', 'تخطي')}</button></div></form>`);
  }

  /* ---------- real study time: counts only while the learner is active on a learning page ---------- */
  let lastInput = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true }));
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const p = parse().path; if (!['/lessons', '/quizzes', '/cases', '/guide', '/search', '/code'].includes(p)) return;
    if (Date.now() - lastInput < 120000 || PL.playing) M.tick(15);
  }, 15000);

  /* ---------- helpers ---------- */
  function setQuery(obj, base) {
    const { path, parts, q } = parse(); const nq = new URLSearchParams(q);
    Object.entries(obj).forEach(([k, v]) => { if (v === '' || v == null) nq.delete(k); else nq.set(k, v); });
    nq.delete('p'); nq.delete('n');
    location.hash = (base || '#/' + [path.slice(1), ...parts.slice(1).map(encodeURIComponent)].join('/')) + (nq.toString() ? '?' + nq.toString() : '');
  }
  const setPath = (p, k, v) => { const o = S(); const ks = k.split('.'); let t = o; while (ks.length > 1) t = t[ks.shift()]; t[ks[0]] = v; M.save(); };
  const getPath = k => k.split('.').reduce((a, b) => a[b], S());

  /* ---------- clicks ---------- */
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-act]'); const pop = $('#notifPop');
    if (pop && !pop.hidden && !e.target.closest('.pop-wrap')) pop.hidden = true;
    if (!n) return; const a = n.dataset.act;
    switch (a) {
      case 'installApp': installApp(); break;
      case 'lang': if (S().lang !== n.dataset.v) { S().lang = n.dataset.v; M.save(); render(true); } break;
      case 'langRadio': S().lang = n.value; M.save(); render(true); break;
      case 'themeToggle': S().theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; M.save(); render(true); break;
      case 'theme': S().theme = n.dataset.v; M.save(); render(true); break;
      case 'accent': S().accent = n.dataset.v; M.save(); render(true); break;
      case 'navToggle': setNav(!document.body.classList.contains('nav-open')); break;
      case 'notif': { const p = $('#notifPop'); p.hidden = !p.hidden; if (!p.hidden && M.unread()) { S().notifSeen = Date.now(); M.save(); const b = $('.badge'); if (b) b.remove(); } break; }
      case 'bm': { const on = M.toggleBookmark(n.dataset.k); n.classList.toggle('on', on); M.toast(on ? T('Bookmarked', 'تمت الإضافة إلى المرجعيات') : T('Bookmark removed', 'أُزيلت الإشارة المرجعية')); break; }
      case 'complete': { const c = M.completeLesson(n.dataset.id); if (c) { M.toast(c.length ? T('🎉 Certificate earned: ', '🎉 حصلت على شهادة: ') + c.map(x => tr([x.en, x.ar])).join(', ') : T('Lesson completed — +50 points', 'تم إكمال الدرس — +50 نقطة')); render(true); } break; }
      case 'play': plToggle(); break;
      case 'seek': { const el = $('#player'), r = n.getBoundingClientRect(), f = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width))); PL.sec = Math.round((document.documentElement.dir === 'rtl' ? 1 - f : f) * +el.dataset.n * 8); plUpdate(); break; }
      case 'cc': $('#player').classList.toggle('cc-off'); break;
      case 'full': { const el = $('#player'); if (el.requestFullscreen) el.requestFullscreen(); break; }
      case 'pick': V.playApi.pick(+n.dataset.i); render(true); break;
      case 'check': V.playApi.check(); render(true); break;
      case 'next': V.playApi.next(); render(); break;
      case 'customQuiz': modal(`<h2>${T('Custom Quiz', 'اختبار مخصص')}</h2><form data-form="custom" class="mform"><input type="hidden" name="v" value="all"><label>${T('Number of questions', 'عدد الأسئلة')}<select name="n"><option>5</option><option selected>10</option><option>15</option></select></label><button class="btn navy" type="submit">${T('Start Quiz', 'ابدأ الاختبار')}</button></form>`); break;
      case 'viewCert': if (!S().name) { profileModal(T('Enter the name to print on your certificate', 'أدخل الاسم الذي سيُطبع على شهادتك'), n.dataset.id, n.dataset.print); break; } modal(V.certModal(n.dataset.id) + `<div class="lesson-actions c"><button class="btn navy" data-act="print">${ic('download', 16)} ${T('Print / Save as PDF', 'طباعة / حفظ بصيغة PDF')}</button></div>`, 'wide'); if (n.dataset.print) setTimeout(() => window.print(), 300); break;
      case 'print': window.print(); break;
      case 'tog': { const v = !getPath(n.dataset.k); setPath(0, n.dataset.k, v); n.classList.toggle('on', v); n.setAttribute('aria-checked', v); break; }
      case 'editProfile': profileModal(); break;
      case 'photoRemove': pendingPhoto = ''; { const pv = $('#phPrev'); if (pv) { const i = M.initials(); pv.innerHTML = `<span class="av-i" aria-hidden="true">${i ? esc(i) : ic('user', 22)}</span>`; } } break;
      case 'export': { const blob = new Blob([JSON.stringify(S(), null, 2)], { type: 'application/json' }), u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = 'medcode-backup-' + new Date().toISOString().slice(0, 10) + '.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); break; }
      case 'reset': modal(`<h2>${T('Delete all your data?', 'حذف كل بياناتك؟')}</h2><p>${T('This clears all progress, certificates and settings stored in this browser. It cannot be undone.', 'سيمسح هذا كل التقدم والشهادات والإعدادات المخزنة في هذا المتصفح ولا يمكن التراجع عنه.')}</p><div class="lesson-actions"><button class="btn danger" data-act="doReset">${T('Delete everything', 'احذف كل شيء')}</button><button class="btn ghost" data-act="closeModal">${T('Cancel', 'إلغاء')}</button></div>`); break;
      case 'doReset': M.resetAll(); closeModal(); PL.sec = 0; PL.playing = false; M.toast(T('All data deleted.', 'تم حذف كل البيانات.')); location.hash = '#/home'; render(); break;
      case 'faq': { const li = n.closest('li'), ans = $('.ans', li), open = ans.hidden; ans.hidden = !open; n.setAttribute('aria-expanded', open); li.classList.toggle('open', open); break; }
      case 'scroll': { e.preventDefault(); const el = document.getElementById(n.dataset.to); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); break; }
      case 'closeModal': if (n.dataset.back && e.target !== n) break; closeModal(); break;
      default: break;
    }
  });
  document.addEventListener('change', e => {
    const n = e.target.closest('[data-act]'); if (!n) return;
    if (n.dataset.act === 'filter') setQuery({ [n.dataset.k]: n.value });
    else if (n.dataset.act === 'import') { const f = n.files && n.files[0]; if (!f) return; if (f.size > 2e6) { M.toast(T('That file is too large.', 'الملف كبير جدًا.')); return; } f.text().then(t => { if (M.importData(t)) { M.toast(T('Backup restored.', 'تمت استعادة النسخة الاحتياطية.')); render(true); } else M.toast(T('This is not a valid MedCode backup file.', 'هذا ليس ملف نسخة احتياطية صالحًا.')); }); n.value = ''; }
    else if (n.dataset.act === 'photoPick') { const f = n.files && n.files[0]; n.value = ''; if (!f) return; if (!/^image\/(jpe?g|png|webp|gif)$/i.test(f.type)) { M.toast(T('Please choose an image (JPG, PNG or WebP).', 'اختر صورة بصيغة JPG أو PNG أو WebP.')); return; } if (f.size > 15e6) { M.toast(T('That image is too large.', 'الصورة كبيرة جدًا.')); return; } fitPhoto(f).then(url => { pendingPhoto = url; const pv = $('#phPrev'); if (pv) pv.innerHTML = `<img class="av-img" src="${url}" alt="">`; }).catch(() => M.toast(T('Could not read that image.', 'تعذّرت قراءة الصورة.'))); }
    else if (n.dataset.act === 'langRadio') { S().lang = n.value; M.save(); render(true); }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); const fd = new FormData(f), k = f.dataset.form;
    if (k === 'global') { const q = (fd.get('q') || '').toString().trim(); if (q) location.hash = `#/search?q=${encodeURIComponent(q)}&v=${S().ver || '10'}`; }
    else if (k === 'search') { const q = (fd.get('q') || '').toString().trim(); const { q: cur } = parse(); const nq = new URLSearchParams(cur); nq.set('q', q); nq.set('v', fd.get('v')); nq.delete('ch'); nq.delete('n'); location.hash = '#/search?' + nq; if (!q) render(true); }
    else if (k === 'lessons') { const { q: cur } = parse(); const nq = new URLSearchParams(cur); nq.set('q', fd.get('q')); nq.delete('n'); location.hash = '#/lessons?' + nq; }
    else if (k === 'quizzes') { const { q: cur } = parse(); const nq = new URLSearchParams(cur); nq.set('q', fd.get('q')); location.hash = '#/quizzes?' + nq; }
    else if (k === 'custom') { V.startPlay('quiz', 'custom', { v: fd.get('v'), n: +fd.get('n') }); closeModal(); location.hash = '#/quizzes/custom'; render(); }
    else if (k === 'profile') { S().name = fd.get('name').toString().trim().slice(0, 60); S().email = fd.get('email').toString().trim().slice(0, 120); S().welcomed = true; if (pendingPhoto !== undefined) { S().photo = pendingPhoto; pendingPhoto = undefined; } M.save(); closeModal(); render(true); M.toast(T('Profile updated.', 'تم تحديث الملف الشخصي.')); const nx = fd.get('cert'); if (nx && S().name) { const b = document.createElement('button'); b.dataset.act = 'viewCert'; b.dataset.id = nx; if (fd.get('print')) b.dataset.print = '1'; document.body.appendChild(b); b.click(); b.remove(); } }
    else if (k === 'ticket') { const msg = encodeURIComponent((fd.get('msg') || '').toString()); const to = ((window.MEDCODE_CONFIG || {}).SUPPORT_EMAIL || '').trim(); if (!to) return; window.location.href = `mailto:${to}?subject=${encodeURIComponent('MedCode Academy support')}&body=${msg}`; M.toast(T('Opening your email app…', 'جارٍ فتح تطبيق البريد…')); }
  });
  window.addEventListener('hashchange', () => render());
  document.addEventListener('click', e => { const a = e.target.closest('a.sr'); if (a) { e.preventDefault(); $('#view').focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    applyLook();
    $('#view').innerHTML = '<div class="loading"><i></i><i></i><i></i></div>';
    await Promise.race([API.check(), new Promise(r => setTimeout(() => { if (API.status.state === 'checking') API.status.state = 'offline'; r(); }, 2500))]);
    render();
    setTimeout(welcome, 600);
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  boot();
})();
