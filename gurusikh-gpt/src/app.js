{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (n, cls = 'w-4 h-4') => `<svg aria-hidden="true" class="${cls} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;

// ---------- Saved state (this browser only) ----------
const KEY = 'gurusikh-gpt';
const S = { lang: 'en', palette: 'royal', elder: false, dark: null, days: {}, pos: {}, simran: {}, word: 0, size: 1, show: { roman: true, hindi: false, meaning: true, vishraam: true }, calAll: false };
try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); Object.assign(S, v, { show: { ...S.show, ...v.show } }); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const t = (en, hi) => Array.isArray(en) ? en[S.lang === 'hi' ? 1 : 0] : S.lang === 'hi' ? hi : en;

// ---------- Dates and streak ----------
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const gDate = d => `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
const doneToday = () => S.days[dayKey()] || [];
function streak() { // days in a row with at least one bani; today counts once something is done
  const any = d => (S.days[dayKey(d)] || []).some(b => NITNEM.includes(b));
  let d = new Date(), n = 0;
  if (!any(d)) d = addDays(d, -1);
  while (any(d)) { n++; d = addDays(d, -1); }
  return n;
}
function nanakshahiLine() {
  const now = new Date(), n = nanakshahi.getNanakshahiDate(now);
  return `${n.punjabiDate.day}, ${n.englishDate.date} ${n.punjabiDate.monthName} (ਸੰਮਤ ${n.englishDate.year} ਨਾਨਕਸ਼ਾਹੀ) • ${gDate(now)}`;
}
const EVENTS_CAL = (() => { // the next twelve months of dates from the 2003 Nanakshahi calendar
  const out = [], start = nanakshahi.getNanakshahiDate(new Date()).englishDate, seen = new Set();
  for (let i = 0; i < 13; i++) {
    const m = (start.month - 1 + i) % 12 + 1, y = start.year + Math.floor((start.month - 1 + i) / 12);
    try {
      for (const g of nanakshahi.getGurpurabsForMonth(m, y).gurpurabs) {
        const iso = typeof g.date.gregorianDate === 'string' ? g.date.gregorianDate : null, raw = new Date(g.date.gregorianDate);
        const d = iso ? new Date(+iso.slice(0, 4), iso.slice(5, 7) - 1, +iso.slice(8, 10)) : new Date(raw.getFullYear(), raw.getMonth(), raw.getDate());
        for (const e of g.gurpurabs) {
          const id = dayKey(d) + e.en;
          if (!seen.has(id)) { seen.add(id); out.push({ d, en: e.en, pa: e.pa, type: e.type, ns: `${g.date.nanakshahiDate.englishDate.date}`, month: m }); }
        }
      }
    } catch {}
  }
  const today = addDays(new Date(), 0);
  return out.filter(e => e.d >= today).sort((a, b) => a.d - b.d);
})();
const inDays = d => { const n = Math.round((d - addDays(new Date(), 0)) / 864e5); return n === 0 ? t('Today', 'Aaj') : n === 1 ? t('Tomorrow', 'Kal') : t(`In ${n} days`, `${n} din mein`); };

// ---------- Gurbani helpers ----------
const plain = g => g.replace(/[;,.]/g, '');
const L = i => { const [g, r, h, e, src, page, type, writer] = BANI.lines[i]; return { i, g, r, h, e, src, page, type, writer }; };
const ref = l => l.src === 1 ? `${l.writer} · ${t('Ang', 'Ang')} ${l.page}` : l.src === 9 ? t('Ardas', 'Ardas') : `${l.writer} · ${BANI.sources[l.src]}, ${t('page', 'panna')} ${l.page}`;
function marked(g) { // colour the word before each vishraam and drop the mark itself
  return g.split(' ').map(w => {
    const m = /^(.*?)([;,.])$/.exec(w);
    if (!m || !S.show.vishraam) return esc(plain(w));
    return `<span class="${m[2] === ';' ? 'vishraam-pause' : 'vishraam-minor'}">${esc(m[1])}</span>`;
  }).join(' ').replace(/ (?=॥|।)/g, '\u00a0'); // keep the closing mark on the same line
}
const tukOfDay = () => { const all = Object.values(BANI.tuks).flat(), n = Math.floor(addDays(new Date(), 0) / 864e5); return L(all[n % all.length]); };

// ---------- Search ----------
const normR = s => s.toLowerCase().normalize('NFD').replace(/[^a-z\s]/g, '').replace(/w/g, 'v').replace(/ph/g, 'f').replace(/ai|ay/g, 'e').replace(/ee|ie/g, 'i').replace(/oo/g, 'u').replace(/au|ao/g, 'o').replace(/([a-z])\1+/g, '$1').replace(/\s+/g, ' ').trim();
const GUR = /[\u0a00-\u0a7f]/, DEV = /[\u0900-\u0963]/;
const gletters = s => s.replace(/[^\u0a00-\u0a7f\s]/g, '').replace(/[\u0a01-\u0a03\u0a3c\u0a3e-\u0a51\u0a66-\u0a71\u0a75]/g, '');
let IDX;
const index = () => IDX ||= BANI.lines.map(l => { const g = plain(l[0]); return { g, first: g.split(' ').map(w => gletters(w)[0] || '').join(''), r: ' ' + normR(l[1]), rj: normR(l[1]).replace(/ /g, ''), h: l[2], e: l[3].toLowerCase()}; });
const baniOf = i => Object.keys(BANI.banis).find(b => BANI.banis[b].lines.includes(i));
function search(q, limit = 40) {
  q = q.trim(); if (q.length < 2) return { hits: [], total: 0 };
  const ix = index(), hits = [], low = q.toLowerCase();
  if (GUR.test(q) || DEV.test(q)) {
    const letters = GUR.test(q) && !q.includes(' ') && gletters(q) === q;
    ix.forEach((x, i) => { const at = GUR.test(q) ? x.g.indexOf(q) : x.h.indexOf(q); if (at >= 0) hits.push([at ? 2 : 3, i]); else if (letters && q.length > 2 && x.first.includes(q)) hits.push([x.first.startsWith(q) ? 1.5 : 1, i]); });
  } else {
    const nq = normR(q), words = low.split(/\s+/).filter(w => w.length > 2);
    ix.forEach((x, i) => {
      if (nq.length > 1 && x.r.includes(' ' + nq)) hits.push([x.r.startsWith(' ' + nq) ? 4 : 3, i]);
      else if (nq.length > 4 && !nq.includes(' ') && x.rj.includes(nq)) hits.push([2.7, i]);
      else if (x.e.includes(low)) hits.push([2.5, i]);
      else if (words.length > 1 && words.every(w => x.e.includes(w))) hits.push([2, i]);
    });
  }
  hits.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const seen = new Set(), uniq = hits.filter(([, i]) => { const k = ix[i].g.replace(/[॥\u0a66-\u0a6f\s]/g, ''); return !seen.has(k) && seen.add(k); });
  return { hits: uniq.slice(0, limit).map(h => L(h[1])), total: uniq.length };
}
const STOP = new Set('the and what why how who when where which are is was were does did for with from this that about tell guru ji sahib sikh sikhi bani gurbani kya hai hain kaise kyun kab kaun mein mujhe batao ke ki ka se say says can you please mean meaning have has should feel feeling give line lines tuk shabad'.split(' '));
function related(q, n = 8) { // loose match, for grounding answers
  const direct = search(q, n).hits; if (direct.length >= n) return direct;
  const w = q.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(x => x.length > 2 && !STOP.has(x));
  if (!w.length) return direct;
  const have = new Set(direct.map(l => l.i)), sc = [];
  index().forEach((x, i) => { if (have.has(i)) return; let s = 0; for (const k of w) { if (new RegExp('\\b' + k).test(x.e)) s += 1; if (k.length > 3 && x.r.includes(' ' + normR(k) + ' ')) s += 1; } if (s) sc.push([s, i]); });
  return direct.concat(sc.sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, n - direct.length).map(x => L(x[1])));
}

// ---------- Shared pieces ----------
const btn = 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-sm font-semibold transition';
const gold = `${btn} bg-amber-500 text-slate-950 hover:bg-amber-400`;
const quiet = `${btn} bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700`;
const muted = 'text-slate-600 dark:text-slate-400';
const head = (title, sub) => `<h2 class="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">${esc(title)}</h2>${sub ? `<p class="mt-1 mb-5 text-sm ${muted} max-w-2xl">${esc(sub)}</p>` : '<div class="mb-4"></div>'}`;
const tukCard = (l, extra = '') => `<article class="card p-4 sm:p-5">
  <p lang="pa" class="font-gurmukhi text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">${marked(l.g)}</p>
  <p class="mt-1 text-sm italic ${muted}">${esc(l.r)}</p>
  ${S.show.hindi ? `<p lang="hi" class="mt-1 text-base">${esc(l.h)}</p>` : ''}
  <p class="mt-2 text-[15px]">${esc(l.e)}</p>
  <div class="mt-3 flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-medium ${muted}">${esc(ref(l))}</span>
  <span class="flex flex-wrap gap-2">${extra}<button type="button" data-share="${l.i}" class="${quiet} !text-xs">${icon('share-2')}${t('Share card', 'Share card')}</button></span></div></article>`;
const seg = (l) => { const b = baniOf(l.i); return b ? `<button type="button" data-go="bani-${b}" data-line="${l.i}" class="${quiet} !text-xs">${icon('book-open')}${esc(BANI_INFO[b].en)}</button>` : ''; };

function hero() { // Sri Harmandir Sahib at dusk, drawn as vector so it stays sharp and tiny
  const stars = [[60, 40], [150, 85], [240, 30], [330, 70], [690, 26], [560, 48], [905, 60], [1010, 28], [1090, 90], [810, 34], [455, 26]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.4 : 2.2}"/>`).join('');
  const arches = (x0, n, w, y, h) => Array.from({ length: n }, (_, i) => { const x = x0 + i * w, m = w * .22; return `<path d="M${x + m} ${y + h}V${y + h * .45}Q${x + m} ${y + h * .12} ${x + w / 2} ${y}Q${x + w - m} ${y + h * .12} ${x + w - m} ${y + h * .45}V${y + h}Z"/>`; }).join('');
  const dome = (x, y, r) => `<path d="M${x - r} ${y}C${x - r * 1.35} ${y - r * .8} ${x - r * .55} ${y - r * 1.25} ${x} ${y - r * 1.75}C${x + r * .55} ${y - r * 1.25} ${x + r * 1.35} ${y - r * .8} ${x + r} ${y}Z"/><path d="M${x - 1.2} ${y - r * 1.7}h2.4v${-r * .55}h-2.4z"/><circle cx="${x}" cy="${y - r * 2.3}" r="${Math.max(1.6, r * .12)}"/>`;
  const temple = `<g id="hs"><g fill="url(#gold)">${dome(850, 176, 34)}${[778, 922].map(x => dome(x, 188, 13)).join('')}${[803, 827, 873, 897].map(x => dome(x, 188, 6)).join('')}<rect x="762" y="188" width="176" height="9"/><rect x="768" y="197" width="164" height="42"/><rect x="752" y="239" width="196" height="7"/></g>
    <rect x="762" y="246" width="176" height="44" fill="#f7efe0"/><g fill="#7a3b12">${arches(772, 8, 19.5, 204, 30)}</g><g fill="#ffcf6b">${arches(770, 7, 22.8, 254, 36)}</g><rect x="740" y="290" width="220" height="8" fill="#e9dcc3"/><rect x="960" y="291" width="240" height="6" fill="#d9c9ab"/><g fill="#ffe3a1">${[985, 1025, 1065, 1105, 1145, 1185].map(x => `<rect x="${x}" y="276" width="2.5" height="15" fill="#d9c9ab"/><circle cx="${x + 1.2}" cy="274" r="4"/>`).join('')}</g></g>`;
  return `<svg class="absolute inset-x-0 top-0 w-full h-[240px] sm:h-full" viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="${t('Sri Harmandir Sahib reflected in the sarovar at dusk', 'Sarovar mein Sri Harmandir Sahib ka aks')}">
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--hero-a)"/><stop offset=".62" stop-color="var(--hero-b)"/><stop offset="1" stop-color="var(--hero-c)"/></linearGradient>
  <linearGradient id="gold" x2="0" y2="1"><stop stop-color="#ffe59a"/><stop offset="1" stop-color="#d48a1c"/></linearGradient>
  <linearGradient id="water" x2="0" y2="1"><stop stop-color="var(--hero-b)" stop-opacity=".35"/><stop offset="1" stop-color="var(--hero-a)" stop-opacity=".96"/></linearGradient>
  <radialGradient id="glow"><stop stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="300" fill="url(#sky)"/><g fill="#fff" opacity=".8">${stars}</g><ellipse cx="850" cy="240" rx="330" ry="170" fill="url(#glow)"/>
  <rect y="298" width="1200" height="122" fill="var(--hero-c)"/>${temple}<g transform="translate(0 596) scale(1 -1)" opacity=".75">${temple.replace('id="hs"', '')}</g>
  <rect y="298" width="1200" height="122" fill="url(#water)"/><g stroke="#ffe3a1" stroke-opacity=".35" stroke-width="1.5">${[[780, 312, 130], [740, 326, 90], [860, 338, 120], [790, 352, 70], [830, 370, 110], [980, 320, 80], [600, 334, 70], [1040, 356, 90]].map(([x, y, w]) => `<path d="M${x} ${y}h${w}"/>`).join('')}</g></svg>`;
}

// ---------- Views ----------
const NAV = [
  { id: 'home', icon: 'house', n: ['Home', 'Home'] },
  { id: 'nitnem', icon: 'book-open', n: ['Nitnem', 'Nitnem'], d: ['Seven daily banis', 'Roz ki saat bani'] },
  { id: 'ask', icon: 'message-circle', n: ['Ask GPT', 'Poocho GPT'], short: ['Ask', 'Poocho'], d: ['Questions on Sikhi', 'Sikhi ke sawaal'] },
  { id: 'search', icon: 'search', n: ['Search Gurbani', 'Gurbani khojo'], short: ['Search', 'Khojo'], d: ['Find any tuk', 'Koi bhi tuk dhoondo'] },
  { id: 'simran', icon: 'circle-dot', n: ['Simran', 'Simran'], d: ['Mala counter', 'Mala counter'] },
  { id: 'chardikala', icon: 'sunrise', n: ['Chardi Kala', 'Chardi Kala'], d: ['A tuk for how you feel', 'Mann ke hisaab se tuk'] },
  { id: 'itihaas', icon: 'landmark', n: ['Itihaas', 'Itihaas'], d: ['The Gurus and history', 'Guru sahibaan aur itihaas'] },
  { id: 'gurpurab', icon: 'calendar-days', n: ['Gurpurab dates', 'Gurpurab dates'], d: ['Nanakshahi calendar', 'Nanakshahi calendar'] },
  { id: 'about', icon: 'info', n: ['Sources', 'Sources'], d: ['Where the text comes from', 'Text kahan se aaya'] }
];
let view = 'home', jumpLine = null, mood = 'peace', chat = [], busy = null, scrollTimer = null;

const baniRow = b => { const done = doneToday().includes(b), i = BANI_INFO[b], p = S.pos[b]; return `<li class="flex items-center gap-2 border-t first:border-t-0 border-slate-200 dark:border-slate-800">
  <button type="button" data-done="${b}" aria-pressed="${done}" aria-label="${esc(i.en)}: ${t('mark as done today', 'aaj ho gaya')}" class="w-11 h-11 shrink-0 grid place-items-center"><span class="w-6 h-6 rounded-full border-2 grid place-items-center ${done ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-400 dark:border-slate-500 text-transparent'}">${icon('check', 'w-3.5 h-3.5')}</span></button>
  <button type="button" data-go="bani-${b}" class="flex-1 min-w-0 py-3 flex items-center justify-between gap-3 text-left"><span class="min-w-0"><span class="block font-semibold ${done ? 'text-emerald-700 dark:text-emerald-400' : ''}">${esc(i.en)}</span><span class="block text-xs ${muted}">${esc(i.by)} · ${BANI.banis[b].lines.length} ${t('lines', 'lines')}${p > 4 && !done ? ' · ' + t('continue', 'jaari rakho') : ''}</span></span>${icon('chevron-right', 'w-5 h-5 text-slate-500')}</button></li>`; };

const VIEWS = {
  home() {
    const done = doneToday().filter(b => NITNEM.includes(b)).length, h = new Date().getHours(), l = tukOfDay(), next = NITNEM.find(b => !doneToday().includes(b) && (h < 15 ? BANI_INFO[b].time === 'morning' : h < 20 ? BANI_INFO[b].time === 'evening' : BANI_INFO[b].time !== 'morning')) || NITNEM.find(b => !doneToday().includes(b));
    const gp = EVENTS_CAL.filter(e => e.type === 'gurpurab').slice(0, 3);
    return `<section class="relative overflow-hidden rounded-3xl text-white bg-[color:var(--hero-a)] sm:min-h-[340px] flex items-end sm:items-center">${hero()}
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 from-45% to-transparent to-65% sm:bg-gradient-to-r sm:from-slate-950/80 sm:from-0% sm:via-slate-950/30 sm:to-100%"></div>
      <div class="relative p-5 pt-[215px] sm:p-8 max-w-md"><p lang="pa" class="font-gurmukhi text-base font-semibold text-amber-200">ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖ਼ਾਲਸਾ, ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਹ</p>
      <h2 class="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">${done === 7 ? t('Nitnem complete today', 'Aaj ka Nitnem poora hua') : next ? t(`Time for ${BANI_INFO[next].en}`, `${BANI_INFO[next].en} ka waqt`) : ''}</h2>
      <p class="mt-2 text-sm text-slate-100">${esc(nanakshahiLine())}</p>
      <div class="mt-4 flex flex-wrap gap-2">${next ? `<button type="button" data-go="bani-${next}" class="${gold}">${icon('book-open')}${t('Start paath', 'Paath shuru karo')}</button>` : `<button type="button" data-go="simran" class="${gold}">${icon('circle-dot')}${t('Do Simran', 'Simran karo')}</button>`}<button type="button" data-go="ask" class="${btn} bg-white/15 hover:bg-white/25 backdrop-blur text-white">${icon('message-circle')}${t('Ask a question', 'Sawaal poocho')}</button></div></div></section>
    <div class="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr] items-start">
      <div><h3 class="font-bold mb-2">${t('Tuk for today', 'Aaj ki tuk')}</h3>${tukCard(l, seg(l))}
        <p class="mt-2 text-xs ${muted}">${t('This is a rotating selection, not the Hukamnama. For today’s Hukamnama from Sri Darbar Sahib, see', 'Yeh roz badalti tuk hai, Hukamnama nahi. Sri Darbar Sahib ka aaj ka Hukamnama yahan dekho:')} <a class="underline font-semibold" href="https://hs.sgpc.net" target="_blank" rel="noopener">hs.sgpc.net</a></p>
        <h3 class="font-bold mt-6 mb-2">${t('How are you feeling?', 'Aaj mann kaisa hai?')}</h3><div class="flex flex-wrap gap-2">${MOODS.map(m => `<button type="button" data-mood="${m.id}" class="${quiet}">${icon(m.icon)}${esc(t(m.name))}</button>`).join('')}</div></div>
      <div class="grid gap-5"><div class="card p-4"><div class="flex justify-between items-baseline mb-1"><h3 class="font-bold">${t('Today’s Nitnem', 'Aaj ka Nitnem')}</h3><span class="text-sm font-semibold text-amber-700 dark:text-amber-400">${done} / 7</span></div><ul>${NITNEM.map(baniRow).join('')}</ul></div>
        <div class="card p-4"><h3 class="font-bold mb-1">${t('Coming Gurpurabs', 'Aane wale Gurpurab')}</h3><ul>${gp.map(e => `<li class="py-2.5 border-t first:border-t-0 border-slate-200 dark:border-slate-800"><span class="block text-sm font-semibold">${esc(e.en)}</span><span class="text-xs ${muted}">${gDate(e.d)} · ${inDays(e.d)}</span></li>`).join('')}</ul><button type="button" data-go="gurpurab" class="mt-1 min-h-[44px] text-sm font-semibold text-indigo-700 dark:text-indigo-300">${t('See the full calendar', 'Poora calendar dekho')}</button></div></div>
    </div>`;
  },
  nitnem() {
    const g = (title, ids) => `<section class="card p-4"><h3 class="font-bold mb-1">${title}</h3><ul>${ids.map(baniRow).join('')}</ul></section>`;
    const by = x => NITNEM.filter(b => BANI_INFO[b].time === x), week = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i - 6));
    return head(t('Nitnem', 'Nitnem'), t('Tap a bani to read it. Tap the circle once your paath is done.', 'Padhne ke liye bani dabao. Paath ho jaaye to gol nishaan dabao.')) +
      `<div class="grid gap-5 md:grid-cols-2 items-start">${g(t('Amrit Vela, morning', 'Amrit Vela, subah'), by('morning'))}<div class="grid gap-5">${g(t('Evening', 'Shaam'), by('evening'))}${g(t('Before sleep', 'Sone se pehle'), by('night'))}
      <section class="card p-4"><h3 class="font-bold mb-3">${t('Last seven days', 'Pichhle saat din')}</h3><div class="flex justify-between gap-1">${week.map(d => { const n = (S.days[dayKey(d)] || []).filter(b => NITNEM.includes(b)).length; return `<div class="flex-1 text-center"><div class="h-20 flex items-end bg-slate-100 dark:bg-slate-800 rounded-md overflow-hidden"><div class="w-full bg-amber-500" style="height:${n / 7 * 100}%"></div></div><div class="mt-1 text-xs font-semibold">${n}</div><div class="text-xs ${muted}">${'SMTWTFS'[d.getDay()]}</div></div>`; }).join('')}</div></section></div>
      <div class="md:col-span-2">${g(t('More banis', 'Aur baniyan'), MORE_BANIS)}</div></div>`;
  },
  bani(b) {
    const info = BANI_INFO[b], ls = BANI.banis[b].lines, done = doneToday().includes(b), opt = (k, n) => `<button type="button" data-show="${k}" aria-pressed="${S.show[k]}" class="shrink-0 min-h-[40px] px-3 rounded-full text-xs font-semibold border ${S.show[k] ? 'bg-indigo-800 border-indigo-800 text-white dark:bg-amber-500 dark:border-amber-500 dark:text-slate-950' : 'border-slate-300 dark:border-slate-600'}">${n}</button>`;
    const sz = ['text-xl', 'text-2xl', 'text-3xl', 'text-4xl'][S.size];
    return `<div class="flex items-start gap-2 mb-3"><button type="button" data-go="nitnem" aria-label="${t('Back to Nitnem', 'Nitnem par wapas')}" class="${quiet} !px-3">${icon('arrow-left')}</button><div><h2 class="text-2xl font-extrabold tracking-tight">${esc(info.en)}</h2><p class="text-sm ${muted}"><span lang="pa" class="font-gurmukhi">${esc(BANI.banis[b].name)}</span> · ${esc(info.by)}</p></div></div>
    <div class="sticky top-14 z-10 -mx-4 px-4 py-2 bg-white/95 dark:bg-slate-900/95 border-y border-slate-200 dark:border-slate-800"><div class="flex gap-2 overflow-x-auto no-scrollbar items-center">
      <button type="button" data-size="-1" aria-label="${t('Smaller text', 'Chhota text')}" class="shrink-0 w-10 h-10 rounded-full border border-slate-300 dark:border-slate-600 font-bold">A−</button><button type="button" data-size="1" aria-label="${t('Larger text', 'Bada text')}" class="shrink-0 w-10 h-10 rounded-full border border-slate-300 dark:border-slate-600 font-bold">A+</button>
      ${opt('roman', 'Roman')}${opt('hindi', 'देवनागरी')}${opt('meaning', t('Meaning', 'English arth'))}${opt('vishraam', 'Vishraam')}
      <button type="button" data-scroll aria-pressed="${!!scrollTimer}" class="shrink-0 min-h-[40px] px-3 rounded-full text-xs font-semibold border border-slate-300 dark:border-slate-600 inline-flex items-center gap-1">${icon(scrollTimer ? 'pause' : 'play', 'w-3.5 h-3.5')}${t('Auto-scroll', 'Auto-scroll')}</button></div></div>
    ${S.pos[b] > 4 && jumpLine === null ? `<button type="button" data-resume="${b}" class="${gold} mt-4">${icon('bookmark')}${t('Continue where you stopped', 'Jahan chhoda tha wahan se')}</button>` : ''}
    <div id="reader" data-bani="${b}" class="mt-2">${ls.map((n, k) => { const l = L(n), title = l.type === 1 || l.type === 2; return `<div class="bani-line py-3 border-b border-slate-200/70 dark:border-slate-800/70 ${title ? 'text-center' : ''}" data-k="${k}" data-n="${n}">
      <p lang="pa" class="font-gurmukhi ${sz} ${title ? 'font-bold text-indigo-900 dark:text-amber-300' : 'font-medium'}">${marked(l.g)}</p>
      ${S.show.roman ? `<p class="text-sm italic ${muted}">${esc(l.r)}</p>` : ''}${S.show.hindi ? `<p lang="hi" class="text-base mt-0.5">${esc(l.h)}</p>` : ''}${S.show.meaning && l.e ? `<p class="text-sm mt-1">${esc(l.e)}</p>` : ''}
      </div>`; }).join('')}</div>
    <div class="mt-6 flex flex-wrap gap-2 justify-center"><button type="button" data-done="${b}" aria-pressed="${done}" class="${gold}">${icon('check')}${done ? t('Done today. Tap to undo', 'Aaj ho gaya. Hatane ke liye dabao') : t('Mark paath as done', 'Paath poora hua')}</button></div>`;
  },
  search: () => head(t('Search Gurbani', 'Gurbani khojo'), t('Search in Gurmukhi, Roman, Hindi or English, or by first letters in Gurmukhi (ਸਸਨਹ). Covers the banis in this app, not all of Guru Granth Sahib Ji.', 'Gurmukhi, Roman, Hindi ya English mein likho, ya Gurmukhi ke pehle akshar (ਸਸਨਹ). Isme sirf is app ki baniyan hain, poore Guru Granth Sahib Ji nahi.')) +
    `<label class="relative block"><span class="sr-only">${t('Search', 'Khojo')}</span><span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">${icon('search', 'w-5 h-5')}</span><input id="q" type="search" autocomplete="off" class="w-full h-14 pl-12 pr-4 rounded-2xl text-base card" placeholder="${t('sochai soch, ਸੋਚੈ, or peace', 'sochai soch, ਸੋਚੈ, ya peace')}" /></label>
    <div class="mt-3 flex flex-wrap gap-2">${['sochai soch', 'ਮਿਤ੍ਰ', 'सुखु', 'fear', 'ਸਸਨਹ'].map(x => `<button type="button" data-q="${x}" class="${quiet} font-gurmukhi">${x}</button>`).join('')}</div><div id="results" class="mt-5 grid gap-3" aria-live="polite"></div>`,
  ask: () => head(t('Ask GuruSikh GPT', 'GuruSikh GPT se poocho'), '') + `<p id="ask-mode" class="-mt-3 mb-4 text-sm ${muted}"></p><div id="chat" class="grid gap-4" aria-live="polite"></div>
    <div id="starters" class="mt-4 flex flex-wrap gap-2">${FAQ.map((f, i) => `<button type="button" data-faq="${i}" class="${quiet} text-left py-2">${esc(t(f.q))}</button>`).join('')}</div>
    <form id="ask-form" class="sticky bottom-20 lg:bottom-4 mt-5 flex gap-2 card p-2 shadow-lg"><label class="sr-only" for="ask-in">${t('Your question', 'Aapka sawaal')}</label><input id="ask-in" autocomplete="off" maxlength="600" class="flex-1 min-w-0 h-11 px-3 bg-transparent text-base" placeholder="${t('Ask about Gurbani, history or practice', 'Gurbani, itihaas ya maryada ke baare mein')}" /><button id="ask-go" class="${gold}">${icon('send')}<span class="hidden sm:inline">${t('Ask', 'Poocho')}</span><span class="sr-only sm:hidden">${t('Ask', 'Poocho')}</span></button></form>`,
  simran() {
    const n = S.simran[dayKey()] || 0, bead = n % 108, words = SIMRAN;
    const total = Object.values(S.simran).reduce((a, b) => a + b, 0);
    return head('Simran', t('Tap the circle with each repetition. 108 make one mala.', 'Har jaap par gola dabao. 108 ka ek mala.')) + `<div class="flex flex-col items-center">
      <div class="flex flex-wrap justify-center gap-2 mb-6">${words.map((w, i) => `<button type="button" data-word="${i}" aria-pressed="${S.word === i}" class="min-h-[44px] px-4 rounded-full font-gurmukhi font-semibold border ${S.word === i ? 'bg-indigo-800 border-indigo-800 text-white dark:bg-amber-500 dark:border-amber-500 dark:text-slate-950' : 'border-slate-300 dark:border-slate-600'}">${w}</button>`).join('')}</div>
      <button type="button" id="bead" class="relative w-72 h-72 max-w-full rounded-full select-none touch-manipulation active:scale-[.98] transition-transform" aria-label="${t('Count one', 'Ek gino')}"><svg viewBox="0 0 200 200" class="absolute inset-0" aria-hidden="true">${Array.from({ length: 108 }, (_, i) => { const a = i / 108 * 2 * Math.PI - Math.PI / 2; return `<circle class="bd" cx="${(100 + 92 * Math.cos(a)).toFixed(1)}" cy="${(100 + 92 * Math.sin(a)).toFixed(1)}" r="2.2" fill="currentColor"/>`; }).join('')}<circle cx="100" cy="100" r="82" fill="#1e1b4b"/></svg>
      <span class="relative flex flex-col items-center justify-center h-full text-white px-10"><span lang="pa" class="font-gurmukhi text-2xl font-bold text-amber-300">${words[S.word]}</span><span id="bead-n" class="text-6xl font-extrabold tabular-nums leading-tight">${bead}</span><span class="text-sm">${t('of 108', '108 mein se')}</span></span></button>
      <p id="mala-n" class="mt-5 font-semibold"></p><p class="text-sm ${muted}">${t('All time on this device', 'Is device par ab tak')}: <span id="all-n">${total}</span></p>
      <div class="mt-4 flex gap-2"><button type="button" data-undo class="${quiet}">${icon('undo-2')}${t('Undo one', 'Ek kam karo')}</button><button type="button" data-reset class="${quiet}">${icon('rotate-ccw')}${t('Reset today', 'Aaj ka reset')}</button></div></div>`;
  },
  chardikala() {
    const m = MOODS.find(x => x.id === mood);
    return head('Chardi Kala', t('Choose what is closest to how you feel.', 'Jo mann ke sabse kareeb ho, use chuno.')) + `<div class="flex flex-wrap gap-2 mb-5">${MOODS.map(x => `<button type="button" data-mood="${x.id}" aria-pressed="${x.id === mood}" class="${x.id === mood ? gold : quiet}">${icon(x.icon)}${esc(t(x.name))}</button>`).join('')}</div>
    <div class="grid gap-3">${BANI.tuks[mood].map(i => tukCard(L(i))).join('')}</div>
    <div class="mt-4 rounded-2xl bg-indigo-900 text-white p-5 flex gap-3 items-start">${icon(m.icon, 'w-6 h-6 text-amber-300')}<p class="font-medium">${esc(t(m.tip))}</p></div>
    <p class="mt-4 text-sm ${muted}">${t('Single lines are shown out of their shabad; read the whole shabad for the full meaning. If you feel unsafe or in crisis, please also call someone you trust or your local helpline. In India, Tele-MANAS is 14416.', 'Yahan sirf ek-ek tuk hai; poora arth jaanne ke liye poora shabad padho. Agar haalat bahut mushkil lage to kisi apne ko ya helpline ko zaroor phone karo. India mein Tele-MANAS: 14416.')}</p>`;
  },
  itihaas: () => head('Itihaas', t('The ten Gurus, Guru Granth Sahib Ji, and moments that shaped the Panth.', 'Das Guru sahibaan, Guru Granth Sahib Ji, aur Panth ke aham pal.')) + `<div class="grid gap-3">${GURUS.map((g, i) => `<details class="card group"><summary class="list-none cursor-pointer p-4 flex items-center gap-4"><span class="w-11 h-11 shrink-0 rounded-full bg-indigo-900 text-amber-300 grid place-items-center font-bold">${i < 10 ? i + 1 : 'ੴ'}</span><span class="flex-1 min-w-0"><span class="block font-bold">${g.n}</span><span class="block text-sm ${muted}">${esc(t(g.key))}</span></span><span class="hidden sm:block text-sm font-semibold ${muted}">${esc(Array.isArray(g.life) ? t(g.life) : g.life)}</span>${icon('chevron-down', 'w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform')}</summary>
      <div class="px-4 pb-5 sm:pl-[76px] max-w-3xl"><p lang="pa" class="font-gurmukhi text-xl font-semibold text-amber-700 dark:text-amber-400">${g.pa}</p><p class="mt-1">${esc(t(g.text))}</p><p class="mt-2 text-sm ${muted}">${i < 10 ? `${esc(Array.isArray(g.life) ? '' : g.life)} · ${t('Born at', 'Janam sthan')} ${esc(g.place)} · ` : `${esc(g.place)} · `}${t('Gurgaddi from', 'Gurgaddi')} ${i ? g.from : t('the start of his mission', 'shuru se')}</p></div></details>`).join('')}</div>
    <h3 class="font-bold text-lg mt-8 mb-3">${t('Turning points', 'Aham pal')}</h3><ol class="border-l-2 border-amber-500 ml-2">${EVENTS.map(e => `<li class="pl-5 pb-5 relative"><span class="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-amber-500"></span><span class="text-sm font-bold text-amber-700 dark:text-amber-400">${e.y}</span><span class="block font-bold">${esc(t(e.t))}</span><span class="block text-[15px] max-w-2xl">${esc(t(e.d))}</span></li>`).join('')}</ol>`,
  gurpurab() {
    const list = EVENTS_CAL.filter(e => S.calAll || e.type === 'gurpurab'); let last = '';
    return head(t('Gurpurab dates', 'Gurpurab dates'), nanakshahiLine()) + `<div class="flex gap-2 mb-4">${[[false, t('Gurpurabs', 'Gurpurab')], [true, t('All historic days', 'Saare itihaasik din')]].map(([v, n]) => `<button type="button" data-cal="${v}" aria-pressed="${S.calAll === v}" class="${S.calAll === v ? gold : quiet}">${n}</button>`).join('')}</div>
    <div class="card px-4">${list.map(e => { const m = `${MON[e.d.getMonth()]} ${e.d.getFullYear()}`, h = m !== last ? `<h3 class="pt-5 pb-1 font-bold text-amber-700 dark:text-amber-400">${last = m}</h3>` : ''; return `${h}<div class="flex gap-4 py-3 border-t border-slate-200 dark:border-slate-800"><span class="w-10 shrink-0 text-2xl font-extrabold tabular-nums leading-none pt-0.5">${e.d.getDate()}</span><span class="min-w-0"><span class="block font-semibold">${esc(e.en)}</span><span lang="pa" class="block font-gurmukhi text-sm ${muted}">${esc(e.pa)}</span><span class="text-xs ${muted}">${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][e.d.getDay()]} · ${inDays(e.d)}</span></span></div>`; }).join('')}</div>
    <p class="mt-3 text-sm ${muted}">${t('Dates follow the Nanakshahi calendar adopted by Sri Akal Takht Sahib in 2003. Some Gurdwaras and the later amended calendar use other dates, so check locally.', 'Tareekhein 2003 ke Nanakshahi calendar ke mutabik hain. Kuch Gurdware aur baad ka sanshodhit calendar alag tareekh maante hain, isliye apne Gurdware se pata kar lo.')}</p>`;
  },
  about: () => head(t('Sources', 'Sources'), '') + `<div class="card p-5 grid gap-4 max-w-3xl"><p><b>${t('Gurbani', 'Gurbani')}.</b> ${t('Text, vishraams and transliteration come directly from the Shabad OS Database 4.8.7, licensed CC BY-SA 4.0. The Gurmukhi was converted to Unicode with gurmukhi-utils.', 'Text, vishraam aur transliteration Shabad OS Database 4.8.7 se hain (CC BY-SA 4.0). Gurmukhi ko gurmukhi-utils se Unicode mein badla gaya.')}</p>
    <p><b>${t('English meanings', 'English arth')}.</b> ${t('Dr. Sant Singh Khalsa for Guru Granth Sahib Ji, Dr. Surinder Singh Kohli for Dasam Bani, and SGPC for Ardas. A translation is one reading, not the last word.', 'Guru Granth Sahib Ji: Dr. Sant Singh Khalsa. Dasam Bani: Dr. Surinder Singh Kohli. Ardas: SGPC. Anuvaad ek nazariya hai, aakhri shabd nahi.')}</p>
    <p><b>Rehras Sahib.</b> ${t('Several versions are in use. This is the shorter one in the database, marked (S.). Your Gurdwara may include more.', 'Iske kai roop prachalit hain. Yeh database ka chhota roop (S.) hai. Aapke Gurdware mein zyada ho sakta hai.')}</p>
    <p><b>${t('Calendar', 'Calendar')}.</b> nanakshahi-js 9.0.1, ${t('following the 2003 calendar.', '2003 calendar ke mutabik.')}</p>
    <p><b>${t('Your data', 'Aapka data')}.</b> ${t('Streak, reading position and Simran counts stay in this browser only.', 'Streak, padhne ki jagah aur Simran ginti sirf isi browser mein rehti hai.')}</p>
    <p>${t('Found an error in the text? Trust your printed Gutka Sahib and report it to Shabad OS.', 'Text mein galti dikhe to apne Gutka Sahib ko sahi maano aur Shabad OS ko batao.')}</p></div>`
};
const SIMRAN = ['ਵਾਹਿਗੁਰੂ', 'ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ', 'ਧੰਨੁ ਗੁਰੂ ਨਾਨਕ'];

// ---------- Rendering ----------
const PALETTES = { royal: 'Royal Neela', kesari: 'Kesari', sarovar: 'Sarovar' };
const I18N = { streakLabel: ['Nitnem Streak', 'Nitnem Streak'], copyText: ['Copy Text', 'Text copy karo'], download: ['Download PNG Card', 'PNG card download'] };
function chrome() {
  const r = document.documentElement, dark = S.dark ?? (r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  r.classList.toggle('dark', dark); r.classList.toggle('elder-mode', S.elder); r.dataset.palette = S.palette; r.lang = S.lang === 'hi' ? 'hi-Latn' : 'en';
  $('#palette-name').textContent = PALETTES[S.palette]; $('#btn-palette-toggle').setAttribute('aria-label', 'Color theme: ' + PALETTES[S.palette]);
  $('#btn-lang-toggle').textContent = S.lang === 'hi' ? 'Hinglish' : 'English';
  $('#btn-elder-toggle').setAttribute('aria-pressed', S.elder); $('#btn-theme-toggle').innerHTML = icon(dark ? 'sun' : 'moon');
  $('#header-date').textContent = nanakshahiLine(); $$('[data-i18n]').forEach(e => e.textContent = t(I18N[e.dataset.i18n]));
  const cur = view.startsWith('bani-') ? 'nitnem' : view, on = id => id === cur;
  $('#desktop-nav').innerHTML = NAV.map(n => `<button type="button" data-go="${n.id}" ${on(n.id) ? 'aria-current="page"' : ''} class="w-full flex items-center gap-3 px-3 min-h-[44px] rounded-xl text-sm font-semibold text-left transition ${on(n.id) ? 'bg-amber-500 text-slate-950' : 'text-indigo-50 hover:bg-white/10'}">${icon(n.icon, 'w-[18px] h-[18px]')}${esc(t(n.n))}</button>`).join('');
  $('#mobile-bottom-nav').innerHTML = NAV.slice(0, 5).map(n => `<button type="button" data-go="${n.id}" ${on(n.id) ? 'aria-current="page"' : ''} class="flex-1 min-w-0 min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold ${on(n.id) ? 'text-amber-700 dark:text-amber-400' : 'text-slate-600 dark:text-slate-300'}">${icon(n.icon, 'w-5 h-5')}<span>${esc(t(n.short || n.n))}</span></button>`).join('');
  $('#mobile-drawer-grid').innerHTML = NAV.map(n => `<button type="button" data-go="${n.id}" class="p-3 rounded-xl text-left ${on(n.id) ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800'}">${icon(n.icon, 'w-5 h-5 mb-1.5')}<span class="block text-sm font-bold">${esc(t(n.n))}</span><span class="block text-xs">${n.d ? esc(t(n.d)) : t('Today at a glance', 'Aaj ek nazar mein')}</span></button>`).join('');
  progress();
}
function progress() {
  const n = doneToday().filter(b => NITNEM.includes(b)).length, s = streak();
  $('#sidebar-streak').textContent = S.lang === 'hi' ? `${s} din` : `${s} ${s === 1 ? 'Day' : 'Days'}`;
  $('#sidebar-nitnem-bar').style.width = n / 7 * 100 + '%';
  $('#sidebar-nitnem-text').textContent = t(`${n} / 7 Banis completed today`, `Aaj ${n} / 7 baniyan poori`);
}
function render(keep) {
  const main = $('#main-content'), y = scrollY;
  main.innerHTML = view.startsWith('bani-') ? VIEWS.bani(view.slice(5)) : VIEWS[view]();
  if (view === 'ask') { drawChat(); askMode(); } if (view === 'simran') beads();
  chrome(); if (keep) scrollTo(0, y);
}
const valid = v => NAV.some(n => n.id === v) || (v.startsWith('bani-') && BANI_INFO[v.slice(5)]);
function go(v, line = null) {
  if (!valid(v)) v = 'home';
  stopScroll(); closeModals(); view = v; jumpLine = line; render();
  if (location.hash.slice(1) !== v) try { history.pushState(null, '', '#' + v); } catch {}
  if (line !== null) { const e = $(`[data-n="${line}"]`); if (e) { e.scrollIntoView({ block: 'center' }); e.classList.add('bg-amber-100', 'dark:bg-amber-950'); } } else scrollTo(0, 0);
  $('#main-content').focus({ preventScroll: true });
}
const fromHash = () => { const v = location.hash.slice(1) || 'home'; if (v !== view && valid(v)) { stopScroll(); view = v; jumpLine = null; render(); scrollTo(0, 0); } };
addEventListener('hashchange', fromHash); addEventListener('popstate', fromHash);

let toastT; const toast = m => { $('#toast-inner').textContent = m; const c = $('#toast').classList; c.remove('opacity-0', 'translate-y-2'); clearTimeout(toastT); toastT = setTimeout(() => c.add('opacity-0', 'translate-y-2'), 2200); };
let opener; const openModal = id => { opener = document.activeElement; $(id).classList.remove('hidden'); $(id + ' [data-close]').focus(); };
function closeModals() { let was = false; for (const id of ['#mobile-drawer', '#share-modal']) if (!$(id).classList.contains('hidden')) { $(id).classList.add('hidden'); was = true; } if (was) opener?.isConnected && opener.focus(); }
function toggleDone(b) {
  const k = dayKey(), a = S.days[k] || [], had = a.includes(b); S.days[k] = had ? a.filter(x => x !== b) : [...a, b]; if (!had) delete S.pos[b]; save(); render(true);
  if (!had) toast(NITNEM.every(x => S.days[k].includes(x)) ? t('All seven banis done. Waheguru!', 'Saaton baniyan poori. Waheguru!') : t(`${BANI_INFO[b].en} marked as done`, `${BANI_INFO[b].en} poora hua`));
}
function stopScroll() { if (scrollTimer) { clearInterval(scrollTimer); scrollTimer = null; } }
function toggleScroll() {
  if (scrollTimer) stopScroll(); else { let acc = 0; scrollTimer = setInterval(() => { acc += .7; if (acc >= 1) { scrollBy(0, Math.floor(acc)); acc %= 1; } if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) { stopScroll(); syncScroll(); } }, 40); }
  syncScroll();
}
const syncScroll = () => { const b = $('[data-scroll]'); if (b) { b.setAttribute('aria-pressed', !!scrollTimer); b.innerHTML = icon(scrollTimer ? 'pause' : 'play', 'w-3.5 h-3.5') + 'Auto-scroll'; } };
let posT; addEventListener('scroll', () => { const r = $('#reader'); if (!r) return; clearTimeout(posT); posT = setTimeout(() => { if (!r.isConnected) return; const x = r.getBoundingClientRect(), e = document.elementFromPoint(x.left + x.width / 2, 190)?.closest('[data-k]'); if (e && +e.dataset.k > 4) { S.pos[r.dataset.bani] = +e.dataset.k; save(); } }, 250); }, { passive: true });

function beads() {
  const n = S.simran[dayKey()] || 0, k = n % 108; $('#bead-n').textContent = k;
  $$('.bd').forEach((c, i) => c.setAttribute('class', 'bd ' + (i < k ? 'text-amber-500' : 'text-slate-300 dark:text-slate-700')));
  $('#mala-n').textContent = t(`Today: ${n} · ${Math.floor(n / 108)} mala`, `Aaj: ${n} · ${Math.floor(n / 108)} mala`); $('#all-n').textContent = Object.values(S.simran).reduce((a, b) => a + b, 0);
}
function count(d) { const k = dayKey(), n = Math.max(0, (S.simran[k] || 0) + d); S.simran[k] = n; save(); beads(); if (d > 0) { try { navigator.vibrate?.(n % 108 ? 12 : [80, 60, 80]); } catch {} if (n % 108 === 0) toast(t('One mala complete', 'Ek mala poora hua')); } }

let sT; function runSearch() {
  const q = $('#q').value, { hits, total } = search(q);
  $('#results').innerHTML = q.trim().length < 2 ? '' : hits.length ? `<p class="text-sm font-semibold ${muted}">${total > hits.length ? t(`First ${hits.length} of ${total} lines`, `${total} mein se pehli ${hits.length} tukan`) : `${total} ${t(total === 1 ? 'line' : 'lines', 'tukan')}`}</p>` + hits.map(l => tukCard(l, seg(l))).join('') : `<p>${t('No line found. Try fewer words, or a different spelling.', 'Koi tuk nahi mili. Kam shabad ya alag spelling try karo.')}</p>`;
}

// ---------- Ask: Claude when the host page offers it, otherwise the built-in guide ----------
let sample = null;
const RULES = `You are GuruSikh GPT, a respectful, warm guide to Sikhi for people of every background.
- Gurbani: quote ONLY lines listed under GURBANI LINES, copied exactly with their reference. Never write Gurmukhi or present any other text as Gurbani. If none of the lines fit, say so and suggest reading Guru Granth Sahib Ji or asking a Granthi.
- Say clearly when Sikh sources, traditions or dates differ. Do not invent dates, quotes or stories. Say when you are unsure.
- Refer to the Gurus with respect (Ji). For religious rulings, point to the Sikh Rehat Maryada, a Granthi or Sri Akal Takht Sahib. No party politics.
- If someone is in distress, be kind first and encourage contacting someone they trust or a local helpline.
- Plain text only, no markdown. At most 170 words.`;
function askMode() { const e = $('#ask-mode'); if (e) e.textContent = sample ? t('Answers are written by Claude and can be wrong. Gurbani lines shown below an answer come from the app’s own text.', 'Jawab Claude likhta hai aur galat ho sakta hai. Neeche dikhi Gurbani tukan app ke apne text se hain.') : t('Offline guide: it answers common questions and finds matching lines and history. It does not write new answers.', 'Offline guide: aam sawaalon ke jawab, milti-julti tukan aur itihaas dikhata hai. Naye jawab nahi likhta.'); }
function drawChat() {
  const c = $('#chat'); if (!c) return;
  c.innerHTML = chat.map(m => m.role === 'user' ? `<div class="justify-self-end scroll-mt-24 max-w-[85%] rounded-2xl rounded-br-md bg-indigo-800 text-white px-4 py-3 whitespace-pre-wrap break-words">${esc(m.text)}</div>` : `<div class="grid gap-3"><div class="card px-4 py-3 max-w-3xl whitespace-pre-wrap break-words">${esc(m.text)}</div>${(m.lines || []).map(i => tukCard(L(i), seg(L(i)))).join('')}</div>`).join('');
  $('#starters').classList.toggle('hidden', chat.length > 0);
  $('#ask-go').disabled = !!busy; $('#ask-go').classList.toggle('opacity-50', !!busy);
}
function guide(q) {
  const w = q.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(x => x.length > 2 && !STOP.has(x)), hitsIn = s => w.filter(x => new RegExp('\\b' + x).test(s)).length;
  const f = FAQ.map(x => [hitsIn(x.k + ' ' + x.q.join(' ').toLowerCase()), t(x.a)]), names = s => s.toLowerCase().replace(/guru|dev|ji|sahib|das|singh/g, '');
  const g = GURUS.map(x => [hitsIn(names(x.n)) * 3 + hitsIn((x.key.join(' ') + ' ' + x.text.join(' ')).toLowerCase()), `${x.n}. ${t(x.text)}`]);
  const e = EVENTS.map(x => [hitsIn((x.y + ' ' + x.t.join(' ') + ' ' + x.d.join(' ')).toLowerCase()) * 1.5, `${x.y}: ${t(x.t)}. ${t(x.d)}`]);
  const best = [...f.map(([s, a]) => [s * 1.6, a]), ...g, ...e].sort((a, b) => b[0] - a[0])[0], lines = related(q, 3).map(l => l.i);
  if (best[0] >= 1.5) return { text: best[1], lines: search(q, 3).hits.map(l => l.i) };
  return lines.length ? { text: t('I don’t have a written answer for that, but these lines are related:', 'Iska likha hua jawab mere paas nahi hai, par yeh tukan isse judi hain:'), lines } : { text: t('I don’t have an answer for that offline. Try one word such as “langar”, “Khalsa” or “peace”.', 'Iska jawab offline nahi hai. Ek shabad likho, jaise “langar”, “Khalsa” ya “peace”.') };
}
async function ask(q) {
  q = q.trim(); if (!q || busy) return;
  const past = chat.slice(-6).map(m => ({ role: m.role, content: m.text }));
  chat.push({ role: 'user', text: q }); const a = { role: 'assistant', text: '…' }; chat.push(a);
  const end = () => { if (view === 'ask') $('#chat').lastElementChild?.previousElementSibling?.scrollIntoView({ block: 'start' }); };
  if (!sample) { Object.assign(a, guide(q)); drawChat(); return end(); }
  const lines = related(q, 14); busy = new AbortController(); drawChat(); end();
  try {
    const prompt = `${RULES}\nAnswer in ${S.lang === 'hi' ? 'Hinglish (Hindi in Roman letters)' : 'the language of the question, English by default'}.\n\nGURBANI LINES\n${lines.map(l => `${plain(l.g)} | ${l.r} | ${l.e} | ${ref(l)}`).join('\n') || '(none found)'}\n\nQUESTION\n${q}`;
    const r = await sample([...past, { role: 'user', content: prompt }], { cache: false, signal: busy.signal, onText: ({ text }) => { a.text = text; const el = view === 'ask' && $('#chat').lastElementChild?.firstElementChild; if (el) el.textContent = text; } });
    a.text = r.text + (r.truncated ? ' …' : ''); a.lines = lines.filter(l => a.text.includes(plain(l.g).replace(/[॥\u0a66-\u0a6f]+/g, '').trim())).map(l => l.i);
  } catch (e) {
    if (e?.code === 'not_granted') sample = null;
    const g = guide(q); Object.assign(a, g, { text: (e?.code === 'rate_limited' ? t('Claude is busy right now. From the offline guide: ', 'Claude abhi busy hai. Offline guide se: ') : t('Claude could not answer. From the offline guide: ', 'Claude jawab nahi de paaya. Offline guide se: ')) + g.text });
  }
  busy = null; if (view === 'ask') { drawChat(); askMode(); end(); }
}

// ---------- Share card ----------
let card = null, saver = null;
async function drawCard(i) {
  card = L(i); openModal('#share-modal');
  await Promise.all([document.fonts.load('600 60px "Noto Sans Gurmukhi"', 'ੴ'), document.fonts.load('500 30px Inter')]).catch(() => {});
  const c = $('#share-canvas'), x = c.getContext('2d'), W = 1080, H = 810, bg = x.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#fff8e6'); bg.addColorStop(1, '#f6dfae'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#1e1b4b'; x.lineWidth = 6; x.strokeRect(30, 30, W - 60, H - 60); x.strokeStyle = '#b45309'; x.lineWidth = 2; x.strokeRect(44, 44, W - 88, H - 88);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const wrap = (s, font) => { x.font = font; const out = []; let l = ''; for (const w of s.split(' ')) { const n = l ? l + ' ' + w : w; if (x.measureText(n).width > W - 200 && l) { out.push(l); l = w; } else l = n; } return out.concat(l); };
  let k = 1, blocks, h; do { // shrink until everything fits
    blocks = [[plain(card.g), 600, 58, '"Noto Sans Gurmukhi"', '#1e1b4b', 1.55, 24], [card.r, 'italic 500', 28, 'Inter', '#6b4a1e', 1.45, 26], [card.e, 500, 31, 'Inter', '#1f2937', 1.45, 0]].filter(b => b[0]).map(([s, wt, z, f, col, lh, gap]) => ({ ls: wrap(s, `${wt} ${z * k}px ${f}, sans-serif`), font: `${wt} ${z * k}px ${f}, sans-serif`, step: z * k * lh, col, gap: gap * k }));
    h = blocks.reduce((a, b) => a + b.ls.length * b.step + b.gap, 0); k -= .06;
  } while (h > 470 && k > .3);
  x.fillStyle = '#b45309'; x.font = '700 66px "Noto Sans Gurmukhi", sans-serif'; x.fillText('ੴ', W / 2, 134);
  let y = 165 + (500 - h) / 2; for (const b of blocks) { x.font = b.font; x.fillStyle = b.col; for (const l of b.ls) { y += b.step; x.fillText(l, W / 2, y - b.step * .25); } y += b.gap; }
  x.fillStyle = '#1e1b4b'; x.font = '700 25px Inter, sans-serif'; x.fillText(ref(card), W / 2, 706); x.fillStyle = '#6b4a1e'; x.font = '500 20px Inter, sans-serif'; x.fillText('GuruSikh GPT', W / 2, 740);
  c.setAttribute('aria-label', `${plain(card.g)}. ${card.e}`); $('#share-sub').textContent = t('Preview and share this tuk with sangat', 'Dekho aur sangat ke saath share karo');
}
async function copyCard() {
  const s = `${plain(card.g)}\n${card.r}\n${card.e}\n— ${ref(card)}`;
  try { await navigator.clipboard.writeText(s); } catch { const a = document.createElement('textarea'); a.value = s; $('#share-modal').append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); if (!ok) return toast(t('Copying is blocked here', 'Yahan copy nahi ho paaya')); }
  toast(t('Copied', 'Copy ho gaya'));
}
async function downloadCard() {
  const blob = await new Promise(r => $('#share-canvas').toBlob(r, 'image/png')), filename = `gurbani-${card.i}.png`;
  if (saver) { try { await saver.save({ filename, data: blob }); } catch { toast(t('Not saved', 'Save nahi hua')); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

// ---------- Events ----------
document.addEventListener('click', e => {
  if (e.target.id === 'mobile-drawer' || e.target.id === 'share-modal') return closeModals();
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('close' in d) closeModals();
  else if (d.go) go(d.go, d.line ? +d.line : null);
  else if (d.done) toggleDone(d.done);
  else if (d.share) drawCard(+d.share);
  else if (d.mood) { mood = d.mood; view === 'chardikala' ? render(true) : go('chardikala'); }
  else if (d.show) { const top = anchor(); S.show[d.show] = !S.show[d.show]; save(); render(true); restore(top); }
  else if (d.size) { const top = anchor(); S.size = Math.min(3, Math.max(0, S.size + +d.size)); save(); render(true); restore(top); }
  else if (d.resume) { $(`[data-k="${S.pos[d.resume]}"]`)?.scrollIntoView({ block: 'center' }); b.remove(); }
  else if ('scroll' in d) toggleScroll();
  else if (d.word) { S.word = +d.word; save(); render(true); }
  else if ('undo' in d) count(-1);
  else if ('reset' in d) { const k = dayKey(), was = S.simran[k] || 0; if (was) { S.simran[k] = 0; save(); beads(); toast(t(`Today’s ${was} cleared`, `Aaj ke ${was} hata diye`)); } }
  else if (b.id === 'bead') count(1);
  else if (d.cal) { S.calAll = d.cal === 'true'; save(); render(true); }
  else if (d.q) { $('#q').value = d.q; runSearch(); }
  else if (d.faq) { const f = FAQ[d.faq]; chat.push({ role: 'user', text: t(f.q) }, { role: 'assistant', text: t(f.a) }); drawChat(); }
  else if (b.id === 'btn-palette-toggle') { const k = Object.keys(PALETTES); S.palette = k[(k.indexOf(S.palette) + 1) % 3]; save(); chrome(); toast(PALETTES[S.palette]); }
  else if (b.id === 'btn-lang-toggle') { S.lang = S.lang === 'hi' ? 'en' : 'hi'; save(); const q = $('#q')?.value; render(true); if (q) { $('#q').value = q; runSearch(); } }
  else if (b.id === 'btn-elder-toggle') { S.elder = !S.elder; save(); chrome(); }
  else if (b.id === 'btn-theme-toggle') { S.dark = !document.documentElement.classList.contains('dark'); save(); chrome(); }
  else if (b.id === 'btn-mobile-menu') openModal('#mobile-drawer');
  else if (b.id === 'btn-copy-card-text') copyCard();
  else if (b.id === 'btn-download-card') downloadCard();
});
const anchor = () => { const e = $$('[data-k]').find(x => x.getBoundingClientRect().bottom > 125); return e && scrollY > 200 ? [e.dataset.k, e.getBoundingClientRect().top] : null; };
const restore = a => { if (a) { const e = $(`[data-k="${a[0]}"]`); e.scrollIntoView(); scrollBy(0, e.getBoundingClientRect().top - a[1]); } };
document.addEventListener('input', e => { if (e.target.id === 'q') { clearTimeout(sT); sT = setTimeout(runSearch, 180); } });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'ask-form') { const i = $('#ask-in'), q = i.value; if (!busy) { i.value = ''; ask(q); } } });
document.addEventListener('keydown', e => {
  const m = ['#mobile-drawer', '#share-modal'].map(x => $(x)).find(x => !x.classList.contains('hidden')); if (!m) return;
  if (e.key === 'Escape') closeModals();
  if (e.key === 'Tab') { const f = $$('button', m), i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } }
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', chrome);
new MutationObserver(chrome).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
let today = dayKey(); document.addEventListener('visibilitychange', () => { if (!document.hidden && today !== dayKey()) { today = dayKey(); view === 'ask' || view === 'search' ? chrome() : render(true); } });

$$('i[data-icon]').forEach(i => i.outerHTML = icon(i.dataset.icon));
{ const v = location.hash.slice(1); if (valid(v)) view = v; }
render();
if (window.claude?.use) {
  $('#btn-download-card').classList.add('hidden');
  claude.use('downloads').then(d => { if (d) { saver = d; $('#btn-download-card').classList.remove('hidden'); } }).catch(() => {});
  claude.use('sample').then(s => { sample = s; askMode(); }).catch(() => {});
}
}
