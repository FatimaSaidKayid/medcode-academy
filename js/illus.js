/* MedCode Academy — icons + vector illustrations (no external images needed). */
(function () {
  let n = 0; const uid = p => p + (++n);
  const P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    play: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    bookOpen: '<path d="M3 5h6a3 3 0 013 3v12a2 2 0 00-2-2H3z"/><path d="M21 5h-6a3 3 0 00-3 3v12a2 2 0 012-2h7z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    steth: '<path d="M6 3v6a4 4 0 008 0V3"/><path d="M10 13v3a5 5 0 0010 0v-2"/><circle cx="20" cy="12" r="2"/>',
    quiz: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>',
    scale: '<path d="M12 3v18M6 21h12M5 7h14"/><path d="M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    bars: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/><path d="M19 20a4 4 0 01-4 2h-2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
    bell: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
    auto: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    chevUp: '<path d="M6 15l6-6 6 6"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>',
    chevR: '<path d="M9 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    checkc: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff"/>',
    xc: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H4v2a4 4 0 004 4M16 6h4v2a4 4 0 01-4 4M12 13v4M8 21h8M9 17h6"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    reset: '<path d="M4 12a8 8 0 108-8"/><path d="M4 4v5h5"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/>',
    kit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 11v5M9.5 13.5h5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
    pencil: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    trash: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
    ticket: '<path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8M8 13h5"/>',
    clip: '<path d="M20 11l-8 8a5 5 0 01-7-7l9-9a3.5 3.5 0 015 5l-9 9a2 2 0 01-3-3l8-8"/>',
    send: '<path d="M3 11l18-8-8 18-2-8z"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 4M12 17h.01"/>',
    video: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor"/>',
    pin: '<path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
    cc: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10a2 2 0 100 4M17 10a2 2 0 100 4"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1"/>',
    flash: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    cross: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z" fill="currentColor" stroke="none"/>'
  };
  const ic = (name, size = 20, cls = '') =>
    `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

  const S = (vb, body, cls = '', extra = '') => `<svg class="art ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" ${extra}>${body}</svg>`;

  const logo = (variant) => {
    const top = variant === 'plus'
      ? '<rect x="42" y="6" width="16" height="44" rx="4" fill="#fff"/><rect x="28" y="20" width="44" height="16" rx="4" fill="#fff"/>'
      : '<path d="M50 8v44" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="50" cy="8" r="3.6" fill="#fff"/><path d="M50 24c-9-8-20-8-30-3 9 1 19 5 30 10zM50 24c9-8 20-8 30-3-9 1-19 5-30 10z" fill="#fff"/><path d="M50 52c-14-4-14-11 0-14s14-9 0-13" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    return S('0 0 100 92', `${top}<path d="M8 54Q30 45 50 56Q70 45 92 54V82Q70 73 50 84Q30 73 8 82Z" fill="none" stroke="#58a8ff" stroke-width="4.5" stroke-linejoin="round"/><path d="M50 56v28" stroke="#58a8ff" stroke-width="3.2"/>`, 'logo');
  };

  const who = (x, y, r, c = '#fff') => `<g fill="none" stroke="${c}" stroke-width="1.6"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * .62}"/><path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}M${x - r * .75} ${y - r * .6}q${r * .75} ${r * .4} ${r * 1.5} 0M${x - r * .75} ${y + r * .6}q${r * .75} -${r * .4} ${r * 1.5} 0" opacity=".8"/><path d="M${x} ${y - r * .45}v${r * .9}" stroke-width="2.4"/></g>`;

  const book = (label, c1, c2, vol) => {
    const sub = true;
    const g = uid('bk');
    return S('0 0 200 260', `<defs><linearGradient id="${g}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
      <ellipse cx="104" cy="250" rx="82" ry="7" fill="#0a1f4a" opacity=".18"/>
      <path d="M180 30V232l14-7V37z" fill="#e8eefb"/><path d="M182 40l10-4M182 60l10-4M182 80l10-4" stroke="#c4d1ea" stroke-width="1"/>
      <rect x="18" y="18" width="164" height="224" rx="9" fill="url(#${g})"/><rect x="18" y="18" width="16" height="224" rx="6" fill="#000" opacity=".22"/>
      <text x="108" y="${sub ? 84 : 104}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="34" fill="#fff">${label}</text>
      ${vol ? `<text x="108" y="112" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="600" font-size="14" fill="#fff" opacity=".85">${vol}</text>` : ''}${who(108, 148, 28)}<text x="108" y="204" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="600" font-size="11" fill="#fff" opacity=".92">World Health</text><text x="108" y="218" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="600" font-size="11" fill="#fff" opacity=".92">Organization</text>`, 'book');
  };
  const books = () => `<div class="books">${book('ICD-10', '#2a55b8', '#0f2a6b', 'Vol. 1')}${book('ICD-10', '#2aa3b2', '#106b86', 'Vol. 3')}</div>`;

  const globe = () => {
    const g = uid('gl');
    return S('0 0 200 200', `<defs><radialGradient id="${g}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#bcd9ff"/><stop offset=".55" stop-color="#5a9bea"/><stop offset="1" stop-color="#1f5bb8"/></radialGradient></defs>
      <circle cx="100" cy="100" r="92" fill="url(#${g})"/>
      <g fill="#e7f2ff" opacity=".75"><path d="M52 52c14-10 30-6 38 4-4 12-16 10-20 22-8 4-20-6-22-16z"/><path d="M104 96c14-6 32 0 36 14-2 18-12 30-20 40-10-8-10-24-14-34z"/><path d="M120 44c10-6 24-4 30 6-6 8-18 8-30 4z"/></g>
      <g fill="none" stroke="#fff" stroke-width=".9" opacity=".45"><ellipse cx="100" cy="100" rx="92" ry="34"/><ellipse cx="100" cy="100" rx="44" ry="92"/><path d="M8 100h184M100 8v184"/></g>`, 'globe');
  };

  const steth = () => S('0 0 220 140', `<defs><radialGradient id="sg1" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b9c4d6"/><stop offset="1" stop-color="#6b7a92"/></radialGradient></defs>
    <path d="M30 8v40a36 36 0 0072 0V8" fill="none" stroke="#1c2b4d" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="8" r="6" fill="#8a97ad"/><circle cx="102" cy="8" r="6" fill="#8a97ad"/>
    <path d="M66 84c0 52 84 52 106 4" fill="none" stroke="#1c2b4d" stroke-width="7" stroke-linecap="round"/>
    <circle cx="176" cy="88" r="26" fill="url(#sg1)" stroke="#55627a" stroke-width="3"/><circle cx="176" cy="88" r="15" fill="#e9eef7" stroke="#8a97ad" stroke-width="2"/>`, 'steth');

  const ecg = (cls = '') => S('0 0 300 50', '<path d="M0 26H70l8-14 8 30 9-40 9 36 7-12H190l7-10 7 20 6-10H300" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', 'ecg ' + cls, 'preserveAspectRatio="none"');

  const deco = () => S('0 0 600 220', `<g fill="#9fc0f5" opacity=".38">${[[40, 40], [210, 150], [380, 30], [520, 120], [120, 190], [300, 100]].map(([x, y], i) => `<path transform="translate(${x} ${y}) scale(${.8 + (i % 3) * .35})" d="M-4-12h8v8h8v8h-8v8h-8v-8h-8v-8h8z"/>`).join('')}</g>
    <g fill="none" stroke="#a9c6f4" stroke-width="1.4" opacity=".5">${[[90, 90], [450, 60], [560, 190], [250, 30]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0-22l19 11v22l-19 11-19-11v-22z"/>`).join('')}</g>`, 'deco');

  const heart = () => S('0 0 100 100', '<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset="1" stop-color="#b3132e"/></linearGradient></defs><path d="M50 90C8 60 10 22 36 20c8 0 14 5 14 12 0-7 6-12 14-12 26 2 28 40-14 70z" fill="url(#hg)"/><path d="M44 18c-4-8 0-14 6-16M56 20c6-6 14-8 20-4" stroke="#d94a5a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 44c0-8 6-12 12-12" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>', 'organ');
  const brain = () => S('0 0 100 100', '<defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb3c7"/><stop offset="1" stop-color="#d86a9a"/></linearGradient></defs><path d="M50 14c-12-8-30 0-30 16-10 4-12 18-4 26-4 12 6 26 18 24 6 8 20 8 26 0 12 2 22-12 18-24 8-8 6-22-4-26 0-16-18-24-30-16z" fill="url(#bg1)"/><path d="M50 14v68M34 34c8 0 12 6 16 6M66 34c-8 0-12 6-16 6M30 58c8-2 14 2 20 2M70 58c-8-2-14 2-20 2" stroke="#b64a7c" stroke-width="2.4" fill="none" stroke-linecap="round"/>', 'organ');
  const lungs = () => S('0 0 100 100', '<defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd4ff"/><stop offset="1" stop-color="#2f78d6"/></linearGradient></defs><path d="M46 20c-18 4-34 36-34 60 0 8 10 10 18 4 8-6 16-16 16-30z" fill="url(#lg1)"/><path d="M54 20c18 4 34 36 34 60 0 8-10 10-18 4-8-6-16-16-16-30z" fill="url(#lg1)"/><path d="M50 8v30M50 38c-6 4-10 8-14 14M50 38c6 4 10 8 14 14" stroke="#e8f6ff" stroke-width="4" fill="none" stroke-linecap="round"/>', 'organ');
  const gut = () => S('0 0 100 100', '<path d="M24 28h52a10 10 0 010 20H30a10 10 0 000 20h42a10 10 0 010 20H28" fill="none" stroke="#f0907a" stroke-width="12" stroke-linecap="round"/><path d="M24 28h52M30 48h42M28 88h44" stroke="#ffc0b0" stroke-width="3" opacity=".7" stroke-linecap="round"/>', 'organ');
  const drop = () => S('0 0 100 100', '<defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ad0ff"/><stop offset="1" stop-color="#2a6fd6"/></linearGradient></defs><path d="M50 8C30 36 18 52 18 66a32 32 0 0064 0C82 52 70 36 50 8z" fill="url(#dg)"/><path d="M34 62a16 16 0 0010 14" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>', 'organ');
  const virus = () => S('0 0 100 100', '<g stroke="#4aa86a" stroke-width="5" stroke-linecap="round">' + [0, 45, 90, 135].map(a => `<path transform="rotate(${a} 50 50)" d="M50 6v88M6 50h0"/>`).join('') + '</g><circle cx="50" cy="50" r="26" fill="#7ad39a"/><circle cx="42" cy="44" r="5" fill="#bdf0cf"/><circle cx="58" cy="58" r="4" fill="#4aa86a" opacity=".6"/>', 'organ');
  const kidney = () => S('0 0 100 100', '<path d="M62 14c22 4 28 30 18 52-8 18-26 24-36 14-8-8 0-16 4-24 6-10 0-18-10-22-6-6 6-24 24-20z" fill="#d9674a"/><path d="M46 62c8-2 14 4 12 10" stroke="#f5a38e" stroke-width="4" fill="none" stroke-linecap="round"/>', 'organ');

  const trophy = () => { const g = uid('tg'); return S('0 0 120 120', `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="#f5b73b"/><stop offset="1" stop-color="#c47f12"/></linearGradient></defs><path d="M34 20H14c0 26 10 36 24 38M86 20h20c0 26-10 36-24 38" fill="none" stroke="url(#${g})" stroke-width="7" stroke-linecap="round"/><path d="M32 12h56v34c0 20-12 32-28 32S32 66 32 46z" fill="url(#${g})"/><rect x="54" y="76" width="12" height="16" fill="#d9921a"/><rect x="36" y="92" width="48" height="12" rx="4" fill="url(#${g})"/><path d="M60 26l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff" opacity=".85"/>`, 'trophy'); };
  const medal = () => S('0 0 80 100', '<path d="M20 4l14 34h12L60 4z" fill="#2a55b8"/><circle cx="40" cy="62" r="28" fill="#f5b73b"/><circle cx="40" cy="62" r="21" fill="#ffd566" stroke="#e0a02a" stroke-width="2"/><path d="M40 48l4.4 9 9.8 1.4-7.1 6.9 1.7 9.7-8.8-4.6-8.8 4.6 1.7-9.7-7.1-6.9 9.8-1.4z" fill="#fff"/>', 'medal');
  const cert = (title = 'Certificate', sub = '') => S('0 0 220 150', `<rect x="2" y="2" width="216" height="146" rx="4" fill="#fbfcff" stroke="#9db3de" stroke-width="3"/><rect x="10" y="10" width="200" height="130" fill="none" stroke="#c4d2ee" stroke-width="1.5"/><text x="110" y="44" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="17" fill="#1b2d5a" letter-spacing="1">${title}</text><text x="110" y="62" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="600" font-size="11" fill="#40527c">${sub}</text><path d="M60 82h100M76 94h68" stroke="#b7c5e2" stroke-width="3" stroke-linecap="round"/><circle cx="110" cy="118" r="14" fill="#f5b73b"/><circle cx="110" cy="118" r="9" fill="#ffd566"/><path d="M102 128l-4 14 12-6 12 6-4-14" fill="#2a55b8"/>`, 'cert');
  const capArt = () => S('0 0 120 90', '<path d="M8 36L60 12l52 24-52 24z" fill="#14234a"/><path d="M28 48v20c18 14 46 14 64 0V48L60 62z" fill="#223a74"/><path d="M104 40v26" stroke="#f5b73b" stroke-width="3"/><circle cx="104" cy="70" r="5" fill="#f5b73b"/>', 'cap');
  const rocket = () => S('0 0 100 120', '<path d="M50 6c18 14 24 40 20 70H30C26 46 32 20 50 6z" fill="#f4f7ff" stroke="#c9d6ef" stroke-width="2"/><circle cx="50" cy="42" r="10" fill="#2f6fdf" stroke="#9db3de" stroke-width="3"/><path d="M30 60L12 84l18-4zM70 60l18 24-18-4z" fill="#e0493e"/><path d="M38 78h24l-6 28-6 10-6-10z" fill="#ffb02e"/><path d="M44 78h12l-3 20-3 6-3-6z" fill="#fff2b3"/>', 'rocket');
  const clipboard = () => S('0 0 110 130', '<rect x="12" y="14" width="86" height="108" rx="10" fill="#2a55b8"/><rect x="22" y="26" width="66" height="88" rx="5" fill="#f7faff"/><rect x="38" y="6" width="34" height="18" rx="6" fill="#5f8dde" stroke="#2a55b8" stroke-width="3"/>' + [44, 66, 88].map(y => `<path d="M30 ${y}l5 5 8-10" stroke="#2fa866" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 ${y}h28" stroke="#b9c8e6" stroke-width="4" stroke-linecap="round"/>`).join(''), 'clipboard');
  const glucometerSvg = () => S('0 0 150 150', '<rect x="30" y="8" width="84" height="128" rx="22" fill="#1d3f8a" transform="rotate(8 72 72)"/><g transform="rotate(8 72 72)"><rect x="42" y="22" width="60" height="38" rx="8" fill="#c9dcc4"/><text x="72" y="49" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="22" fill="#26352a">126</text><circle cx="58" cy="86" r="9" fill="#5f8dde"/><circle cx="86" cy="86" r="9" fill="#5f8dde"/><rect x="62" y="110" width="20" height="22" rx="4" fill="#0f2358"/></g>', 'device');
  const omrSvg = () => S('0 0 220 140', '<rect x="20" y="14" width="150" height="108" rx="8" fill="#f2f6ff" stroke="#c4d2ee" stroke-width="2" transform="rotate(-6 95 68)"/>' + [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<circle cx="${52 + c * 26}" cy="${44 + r * 20 - c * 2.5}" r="7" fill="none" stroke="#7f9cd6" stroke-width="2"/>`).join('')).join('') + '<path d="M120 112l62-78 10 8-62 78-12 4z" fill="#14234a"/><path d="M182 34l10 8" stroke="#f5b73b" stroke-width="6"/>', 'omr');
  const gear = () => S('0 0 140 140', '<g transform="translate(70 70)"><circle r="46" fill="#c7d6ef"/><circle r="20" fill="#eef3fc"/>' + Array.from({ length: 10 }, (_, i) => `<rect x="-8" y="-62" width="16" height="22" rx="4" fill="#c7d6ef" transform="rotate(${i * 36})"/>`).join('') + '<circle r="30" fill="none" stroke="#9bb3de" stroke-width="3"/></g>', 'gearart');

  /* people */
  const avatarSvg = (coat = false) => S('0 0 120 120', `<rect width="120" height="120" fill="#dbe7ff"/>${coat ? '<path d="M14 120c4-30 22-40 46-40s42 10 46 40z" fill="#fff"/><path d="M48 82l12 22 12-22" fill="none" stroke="#14234a" stroke-width="3"/>' : '<path d="M14 120c4-26 22-34 46-34s42 8 46 34z" fill="#1b3a78"/>'}<path d="M60 14C36 14 28 38 30 58c2 14-8 24-12 36h84c-4-12-14-22-12-36 2-20-6-44-30-44z" fill="#1b3a78"/><ellipse cx="60" cy="52" rx="19" ry="22" fill="#f5d0aa"/><path d="M42 44c6-12 30-14 36 0 0-14-10-22-18-22s-18 8-18 22z" fill="#1b3a78"/><circle cx="52" cy="54" r="2.2" fill="#2b2b3a"/><circle cx="68" cy="54" r="2.2" fill="#2b2b3a"/><path d="M53 65q7 6 14 0" stroke="#c0654f" stroke-width="2.2" fill="none" stroke-linecap="round"/>`, 'avatar');
  const doctorSvg = () => S('0 0 200 200', `<path d="M24 200c6-46 34-62 76-62s70 16 76 62z" fill="#fff"/><path d="M80 142l20 38 20-38" fill="#dbe7ff" stroke="#14234a" stroke-width="3"/><path d="M100 14C60 14 46 52 50 84c3 22-14 36-22 56h144c-8-20-25-34-22-56 4-32-10-70-50-70z" fill="#1b3a78"/><ellipse cx="100" cy="82" rx="30" ry="35" fill="#f5d0aa"/><path d="M70 70c10-20 50-22 60 0 0-22-16-34-30-34S70 48 70 70z" fill="#1b3a78"/><circle cx="88" cy="84" r="3.4" fill="#2b2b3a"/><circle cx="112" cy="84" r="3.4" fill="#2b2b3a"/><path d="M89 102q11 10 22 0" stroke="#c0654f" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M62 82a38 38 0 0176 0" fill="none" stroke="#14234a" stroke-width="5"/><rect x="54" y="78" width="12" height="24" rx="6" fill="#14234a"/><rect x="134" y="78" width="12" height="24" rx="6" fill="#14234a"/><path d="M60 100q4 22 30 24" fill="none" stroke="#14234a" stroke-width="3"/><circle cx="92" cy="125" r="5" fill="#14234a"/>`, 'doctor');
  const person = (kind) => {
    const K = {
      child: { bg: ['#f3dfe6', '#e9c4d6'], skin: '#f5cfae', hair: '#6a3d28', shirt: '#f3c6da' },
      elder: { bg: ['#d5e1ef', '#b5c8e0'], skin: '#efc6a2', hair: '#cfd4dc', shirt: '#7aa0d4' },
      woman: { bg: ['#f4e6df', '#e9cfc4'], skin: '#f1c9aa', hair: '#4a2c20', shirt: '#f1d7d3' },
      mask: { bg: ['#aac8ec', '#6fa0d8'], skin: '#efc6a2', hair: '#3a2a22', shirt: '#e9f1fb' },
      man: { bg: ['#d9e6dc', '#b6cdb9'], skin: '#e8b995', hair: '#2f2420', shirt: '#4d7fbf' },
      toddler: { bg: ['#fbeed2', '#f4d9a4'], skin: '#f5cfae', hair: '#8a5a2a', shirt: '#9fd0ee' }
    }[kind] || {};
    const g = uid('pg'); const small = kind === 'child' || kind === 'toddler';
    const hair = kind === 'child' || kind === 'toddler' ? `<path d="M40 40c0-18 8-24 20-24s20 6 20 24c0 16 6 28 8 36-8 2-14-2-16-8-8 6-24 6-32 0-2 6-8 10-16 8 2-8 16-20 16-36z" fill="${K.hair}"/>`
      : kind === 'elder' ? `<path d="M42 36c2-14 34-14 36 0-6-6-30-6-36 0z" fill="${K.hair}"/>`
      : kind === 'woman' ? `<path d="M40 40c0-18 8-24 20-24s20 6 20 24c-6-10-34-10-40 0z" fill="${K.hair}"/><circle cx="60" cy="14" r="8" fill="${K.hair}"/>`
      : `<path d="M42 38c0-14 8-20 18-20s18 6 18 20c-8-8-28-8-36 0z" fill="${K.hair}"/>`;
    return S('0 0 120 100', `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${K.bg[0]}"/><stop offset="1" stop-color="${K.bg[1]}"/></linearGradient></defs><rect width="120" height="100" fill="url(#${g})"/>
      <path d="M14 100c2-26 20-36 46-36s44 10 46 36z" fill="${K.shirt}"/>${kind === 'woman' ? '<ellipse cx="62" cy="92" rx="30" ry="14" fill="#f7e4e0" opacity=".9"/>' : ''}
      <rect x="53" y="52" width="14" height="14" rx="5" fill="${K.skin}"/><ellipse cx="60" cy="${small ? 42 : 40}" rx="${small ? 16 : 17}" ry="${small ? 17 : 19}" fill="${K.skin}"/>${hair}
      <circle cx="53" cy="42" r="1.8" fill="#2b2b3a"/><circle cx="67" cy="42" r="1.8" fill="#2b2b3a"/>
      ${kind === 'mask' ? '<path d="M46 46h28l-3 14H49z" fill="#d7f0f5" stroke="#7fb7c8" stroke-width="1.4"/><path d="M46 48l-14 6M74 48l14 6" stroke="#7fb7c8" stroke-width="1.4"/><path d="M74 54q20 12 20 40" stroke="#8fd0e0" stroke-width="3" fill="none"/>' : kind === 'elder' ? '<path d="M53 51q7 4 14 0" stroke="#b15b4a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M48 36h8M64 36h8" stroke="#aeb4bd" stroke-width="1.6"/>' : '<path d="M54 51q6 4 12 0" stroke="#c0654f" stroke-width="2" fill="none" stroke-linecap="round"/>'}`, 'person');
  };
  const lessonThumb = (kind) => {
    const map = { icd10: ['ICD-10', '#2a55b8', '#0f2a6b'], icd11: ['ICD-11', '#2aa3b2', '#106b86'] };
    if (map[kind]) { const [t, a, b] = map[kind]; const g = uid('lt'); return S('0 0 140 90', `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="140" height="90" fill="url(#${g})"/><text x="42" y="52" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="19" fill="#fff">${t}</text>${who(110, 45, 18)}`, 'thumb'); }
    const o = { heart, brain, lungs, gut, drop, virus, kidney }[kind];
    const PH = { heart: 'th-heart', brain: 'th-brain', lungs: 'th-lungs', gut: 'q-digest' };   // real photos cropped from the design
    if (o) { const fb = `<div class="thumb thumb-org">${o()}${ecg('th-ecg')}</div>`; return PH[kind] ? pic(PH[kind], fb, 'thumb-ph') : fb; }
    return `<div class="thumb thumb-org">${S('0 0 100 100', '<circle cx="50" cy="50" r="30" fill="#5f8dde"/>' + '<path d="M50 34v32M34 50h32" stroke="#fff" stroke-width="8" stroke-linecap="round"/>', 'organ')}</div>`;
  };
  // Optional real photos: drop assets/img/<name>.jpg — it covers the vector fallback automatically.
  const pic = (name, fallback, cls = '', replace = false) => replace
    ? `<span class="pic ${cls}"><span class="fb">${fallback}</span><img src="assets/img/${name}.jpg" alt="" onload="this.previousElementSibling.remove()" onerror="if(!this.dataset.t&&this.src.endsWith('.jpg')){this.dataset.t=1;this.src=this.src.replace('.jpg','.svg')}else this.remove()"></span>`
    : `<span class="pic ${cls}">${fallback}<img src="assets/img/${name}.jpg" alt="" loading="lazy" onerror="if(!this.dataset.t&&this.src.endsWith('.jpg')){this.dataset.t=1;this.src=this.src.replace('.jpg','.svg')}else this.remove()"></span>`;

  // Photo layers (files live in assets/img/, cropped from the design; the vector art above is the fallback)
  const avatar = (coat = false) => pic(coat ? 'avatar-lg' : 'avatar-top', avatarSvg(coat), 'ph-avatar');
  const doctor = (kind) => kind === 'support' ? pic('hero-support', doctorSvg(), 'ph-support') : pic('hero-doctor', doctorSvg(), 'ph-doctor');
  const glucometer = () => pic('glucometer', glucometerSvg(), 'ph-gluco');
  const omr = () => pic('hero-omr', omrSvg(), 'ph-omr');
  const quizThumb = (z) => {
    const Q = { heart: 'q-cardio', lungs: 'q-resp', brain: 'q-neuro', gut: 'q-digest' };
    const n = z.exam ? 'q-exam10' : Q[z.th];
    return n ? pic(n, lessonThumb(z.th), 'thumb-ph') : lessonThumb(z.th);
  };

  window.IL = { ic, logo, book, books, globe, steth, ecg, deco, heart, brain, lungs, gut, drop, virus, kidney, trophy, medal, cert, capArt, rocket, clipboard, glucometer, omr, gear, avatar, doctor, person, lessonThumb, quizThumb, pic, who };
})();
