/* MedCode Academy — floating ICD-10 coding assistant (text diagnosis in Arabic/English + photo of a report).
   Follows the site language: UI, replies, position (right in EN, left in AR) all switch live. */
(function () {
  const CFG = window.MEDCODE_CONFIG || {}, base = (CFG.API_BASE || '').replace(/\/$/, '');
  const de = document.documentElement;
  const ar = () => de.lang === 'ar', T = (e, a) => ar() ? a : e;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let img = null, busy = false, greeted = null;

  const BOT = `<svg class="cb-bot" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="cbH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e6ff"/></linearGradient>
      <linearGradient id="cbF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12306b"/><stop offset="1" stop-color="#0a1f4a"/></linearGradient>
    </defs>
    <line x1="32" y1="4" x2="32" y2="12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
    <circle class="cb-ant" cx="32" cy="4.5" r="3.4" fill="#5eead4"/>
    <rect x="9" y="26" width="5" height="12" rx="2.5" fill="#cfe0ff"/>
    <rect x="50" y="26" width="5" height="12" rx="2.5" fill="#cfe0ff"/>
    <rect x="12" y="12" width="40" height="34" rx="14" fill="url(#cbH)"/>
    <rect x="17" y="18" width="30" height="22" rx="10" fill="url(#cbF)"/>
    <g class="cb-eyes"><ellipse cx="26" cy="29" rx="3.2" ry="4" fill="#5eead4"/><ellipse cx="38" cy="29" rx="3.2" ry="4" fill="#5eead4"/></g>
    <path d="M27 35.5q5 3.6 10 0" fill="none" stroke="#5eead4" stroke-width="2" stroke-linecap="round"/>
    <rect x="19" y="47" width="26" height="12" rx="6" fill="#fff"/>
    <rect x="30.2" y="49.2" width="3.6" height="7.6" rx="1" fill="#e5484d"/><rect x="28" y="51.4" width="8" height="3.2" rx="1" fill="#e5484d"/>
  </svg>`;

  const root = document.createElement('div'); root.id = 'cbot';
  root.innerHTML = `<button class="cb-fab" type="button" aria-expanded="false"><span class="cb-ring"></span>${BOT}<span class="cb-dot"></span></button>
  <section class="cb-win" hidden role="dialog"><header><span class="cb-av">${BOT}</span><div class="cb-ti"><b></b><small></small></div><button class="cb-x" type="button">×</button></header>
  <div class="cb-log"></div><div class="cb-prev" hidden></div>
  <form><label class="cb-att">📎<input type="file" accept="image/*" hidden></label><input class="cb-in" autocomplete="off" enterkeyhint="send"><button class="cb-go" type="submit">➤</button></form></section>`;
  document.body.appendChild(root);
  const $ = s => root.querySelector(s), win = $('.cb-win'), log = $('.cb-log'), inp = $('.cb-in'), prev = $('.cb-prev'), fab = $('.cb-fab');

  const say = (html, who) => { const d = document.createElement('div'); d.className = 'cb-m ' + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
  const greet = () => T('Hi! Send me any diagnosis in English or Arabic (e.g. “type 2 diabetes with kidney disease”) or a photo of a medical report, and I will give you the exact ICD-10 code.', 'مرحبًا! اكتب لي أي تشخيص بالعربية أو الإنجليزية (مثل «سكري نوع 2 مع اعتلال كلوي») أو أرسل صورة تقرير طبي وسأعطيك رمز ICD-10 الدقيق.');
  const labels = () => {
    const rtl = ar(); root.dir = rtl ? 'rtl' : 'ltr'; root.classList.toggle('is-ar', rtl);
    $('header b').textContent = T('ICD-10 Coding Assistant', 'مساعد ترميز ICD-10');
    $('header small').textContent = T('Online • ask me a diagnosis', 'متصل • اسألني عن أي تشخيص');
    inp.placeholder = T('Type a diagnosis or attach a report photo…', 'اكتب التشخيص أو أرفق صورة التقرير…');
    fab.setAttribute('aria-label', T('Coding assistant', 'مساعد الترميز')); $('.cb-x').setAttribute('aria-label', T('Close', 'إغلاق'));
    $('.cb-att').title = T('Attach photo', 'إرفاق صورة');
    const first = log.querySelector('.cb-m.bot.cb-greet'); if (first) first.textContent = greet();
    greeted = ar();
  };
  const card = c => `<a class="cb-code" dir="ltr" href="#/code/10/${encodeURIComponent(c.code)}"><b>${esc(c.code)}</b> <span>${esc(c.title || '')}</span></a>${c.why ? `<small class="cb-why">${esc(c.why)}</small>` : ''}`;
  const open = o => { win.hidden = !o; fab.setAttribute('aria-expanded', String(o)); root.classList.toggle('is-open', o); };
  fab.onclick = () => { open(win.hidden); labels(); if (!log.children.length) say(greet(), 'bot cb-greet'); if (!win.hidden) inp.focus(); };
  $('.cb-x').onclick = () => open(false);
  new MutationObserver(labels).observe(de, { attributes: true, attributeFilter: ['lang', 'dir'] }); labels();

  $('input[type=file]').onchange = e => { const f = e.target.files[0]; if (!f) return; shrink(f).then(d => { img = d; prev.hidden = false; prev.innerHTML = `<img src="${d}" alt=""><button type="button">×</button>`; prev.querySelector('button').onclick = () => { img = null; prev.hidden = true; }; }); e.target.value = ''; };
  function shrink(f) { return new Promise(res => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .85)); }; im.src = URL.createObjectURL(f); }); }

  // Offline answer (no AI key): the diagnosis may be Arabic or English, so search both languages and merge by relevance.
  async function localAnswer(q) {
    const hasAr = /[\u0600-\u06FF]/.test(q), langs = hasAr ? ['ar', 'en'] : ['en', 'ar'], seen = new Map();
    for (const l of langs) {
      const r = await window.API.search(q, '10', l).catch(() => ({ items: [] }));
      (r.items || []).forEach(i => { if (i.code && !seen.has(i.code)) seen.set(i.code, i); });
      if (seen.size >= 3) break;
    }
    const items = [...seen.values()].slice(0, 5);
    return items.length
      ? { reply: T('Best matching ICD-10 codes (tap a code to open its page):', 'أقرب رموز ICD-10 مطابقة (اضغط على الرمز لفتح صفحته):'), codes: items.map(i => ({ code: i.code, title: i.title })) }
      : { reply: T('No exact match found. Try the full diagnosis wording (type, site, complication).', 'لم أجد تطابقًا دقيقًا. جرّب كتابة التشخيص كاملًا (النوع، الموضع، المضاعفة).'), codes: [] };
  }

  root.querySelector('form').onsubmit = async ev => {
    ev.preventDefault(); const q = inp.value.trim(); if ((!q && !img) || busy) return; busy = true;
    const lang = ar() ? 'ar' : 'en'; // language of the site at send time
    say(`${img ? `<img class="cb-pic" src="${img}" alt="">` : ''}${esc(q)}`, 'me'); const sent = img; inp.value = ''; img = null; prev.hidden = true;
    const w = say('<span class="cb-typing"><i></i><i></i><i></i></span>', 'bot'); let out;
    try {
      const r = await fetch(base + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q, image: sent, lang }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 503 || r.status === 404 || (!r.ok && !j.reply)) { if (sent) throw new Error(j.error || 'no-ai'); out = await localAnswer(q); }
      else if (!r.ok) throw new Error(j.error); else out = j;
    } catch (e) { out = sent ? { reply: T('Reading images needs the server with ANTHROPIC_API_KEY set.', 'قراءة الصور تتطلب تشغيل الخادم مع ضبط ANTHROPIC_API_KEY.'), codes: [] } : await localAnswer(q).catch(() => ({ reply: T('Could not reach the assistant.', 'تعذر الوصول إلى المساعد.'), codes: [] })); }
    w.innerHTML = `<p>${esc(out.reply || '')}</p>${(out.codes || []).map(card).join('')}<small class="cb-note">${T('Verify every code in the Tabular List before use.', 'تحقق من كل رمز في القائمة الجدولية قبل استخدامه.')}</small>`; log.scrollTop = log.scrollHeight; busy = false;
  };
})();
