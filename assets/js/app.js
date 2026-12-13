/* FestRadar: single-page app (no build step, no dependencies except Leaflet on the map page) */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ config */
  const REPO = 'festradar-india/festradar-india.github.io';
  const REPO_URL = 'https://github.com/' + REPO;
  const SUGGEST_URL = REPO_URL + '/issues/new?template=suggest-event.yml';
  const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

  const CATS = {
    cultural:   { label: 'Cultural Fests',          short: 'Cultural',   icon: 'sparkles', colors: ['#FF5A36', '#E11D74'], blurb: 'Pro-shows, dance, drama and music at India\'s biggest college fests' },
    tech:       { label: 'Tech Fests',              short: 'Tech',       icon: 'cpu',      colors: ['#3B37E6', '#00A6D6'], blurb: 'Robotics, coding, exhibitions and lectures' },
    hackathon:  { label: 'Hackathons & Coding',     short: 'Hackathon',  icon: 'code',     colors: ['#0E9F6E', '#6DB61E'], blurb: 'Build, compete, win: hackathons and programming contests' },
    conference: { label: 'Conferences & Expos',     short: 'Conference', icon: 'mic',      colors: ['#1D4ED8', '#7C3AED'], blurb: 'Summits, developer conferences and big expos' },
    music:      { label: 'Music & Concerts',        short: 'Music',      icon: 'music',    colors: ['#B921CF', '#F43F5E'], blurb: 'Festivals, gigs and classical seasons' },
    arts:       { label: 'Art, Books & Pop Culture', short: 'Arts',      icon: 'palette',  colors: ['#F59E0B', '#E4472E'], blurb: 'Lit fests, book fairs, art fairs and Comic Cons' },
    culture:    { label: 'Festivals & Heritage',    short: 'Festival',   icon: 'landmark', colors: ['#F97316', '#9F1239'], blurb: 'Melas, national events and festivals of India' },
    sports:     { label: 'Sports & Adventure',      short: 'Sports',     icon: 'trophy',   colors: ['#0891B2', '#16A34A'], blurb: 'Marathons, leagues and motorsport festivals' }
  };

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    ticket: '<path d="M3 8.5V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14 5.5v2M14 10.5v3M14 16.5v2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1.5M13.5 7H15M9 11h1.5M13.5 11H15M9 15h1.5M13.5 15H15M10 21v-3h4v3"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4 1.5v-8Z"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.8-1.8 0-1.1-.9-1.5-.9-2.6 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.2" r="1.2"/>',
    landmark: '<path d="M3 21h18M4.5 18h15M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 11h18L12 4Z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0Z"/><path d="M8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M9.5 17h5v3.5h-5Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.4"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8Z"/><path d="M9.2 9.2c.2 2.6 2.9 5.3 5.6 5.6l1-1.1-1.7-.9-.8.6a4 4 0 0 1-2.3-2.3l.6-.8-.9-1.7Z"/>',
    xlogo: '<path d="M4.5 4h4L19.5 20h-4Z"/><path d="M19.5 4l-6.6 7.2M4.5 20l6.6-7.2"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.8v.2M11.5 16v-5.5M11.5 13c0-1.5 1-2.5 2.3-2.5S16 11.3 16 13v3"/>',
    flame: '<path d="M12 21a7 7 0 0 0 7-7c0-4-3-6-3.5-9.5C13 6 12 8 12 10c-1-1-1.5-2.5-1.5-4C7.5 8 5 11 5 14a7 7 0 0 0 7 7Z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8M12 8v4.5l3 1.8"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6Z"/><path d="M9 4v14M15 6v14"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.3" fill="currentColor" stroke="none"/>',
    locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    image: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 18 5.5-5.5 4 4 2.5-2.5 4.5 4.5"/>',
    timeline: '<rect x="3" y="4.5" width="11" height="3.5" rx="1.75"/><rect x="8" y="10.25" width="13" height="3.5" rx="1.75"/><rect x="5" y="16" width="9" height="3.5" rx="1.75"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>'
  };

  /* ------------------------------------------------------------------ helpers */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  const store = {
    get(k, d) { try { const v = localStorage.getItem('fr:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('fr:' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = seed | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------------ dates (all in IST) */
  const MS_DAY = 864e5;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const pad = (n) => String(n).padStart(2, '0');
  const D = (s) => new Date(s + 'T00:00:00Z');
  const isoOf = (dt) => dt.toISOString().slice(0, 10);
  const addDays = (s, n) => isoOf(new Date(D(s).getTime() + n * MS_DAY));
  const diffDays = (a, b) => Math.round((D(b) - D(a)) / MS_DAY);
  function todayIST() {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
    catch (e) { return isoOf(new Date(Date.now() + 5.5 * 3600e3)); }
  }
  function fmtDay(s, withDow = false) { const x = D(s); return `${withDow ? DOW[x.getUTCDay()] + ', ' : ''}${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`; }
  function fmtRange(a, b) {
    const A = D(a), B = D(b);
    const [da, ma, ya] = [A.getUTCDate(), A.getUTCMonth(), A.getUTCFullYear()];
    const [db, mb, yb] = [B.getUTCDate(), B.getUTCMonth(), B.getUTCFullYear()];
    if (a === b) return `${DOW[A.getUTCDay()]}, ${da} ${MONTHS[ma]} ${ya}`;
    if (ya === yb && ma === mb) return `${da}–${db} ${MONTHS[ma]} ${ya}`;
    if (ya === yb) return `${da} ${MONTHS[ma]} – ${db} ${MONTHS[mb]} ${ya}`;
    return `${da} ${MONTHS[ma]} ${ya} – ${db} ${MONTHS[mb]} ${yb}`;
  }
  const monthKey = (s) => s.slice(0, 7);
  const monthLabel = (k) => { const [y, m] = k.split('-').map(Number); return `${MONTHS_LONG[m - 1]} ${y}`; };
  const startMs = (e) => Date.parse(e.start + 'T00:00:00+05:30');

  /* ------------------------------------------------------------------ state */
  let RAW = [], DATA = [], BY_ID = {}, META = {};
  let TODAY = todayIST();
  let saved = new Set(store.get('saved', []));
  let lastPath = null;
  let currentMap = null;

  const status = (e) => (TODAY > e.end ? 'ended' : TODAY >= e.start ? 'live' : 'upcoming');
  const isActive = (e) => status(e) !== 'ended';
  const isFree = (e) => e.entry === 'free' || e.entry === 'free-reg';
  const dateText = (e) => (e.confirmed ? fmtRange(e.start, e.end) : (e.dateLabel || fmtRange(e.start, e.end)));
  const duration = (e) => diffDays(e.start, e.end) + 1;
  const cat = (e) => CATS[e.category] || CATS.culture;
  const placeShort = (e) => (e.mode === 'online' ? 'Online' : e.city);
  const placeLong = (e) => (e.mode === 'online' ? 'Online' : [e.venue, e.city !== e.venue ? e.city : '', e.state].filter(Boolean).join(', '));
  const entryShort = (e) => ({ free: 'Free', 'free-reg': 'Free · register', paid: 'Paid', varies: 'Free & paid' }[e.entry] || 'See site');
  const eventUrl = (e) => location.origin + location.pathname + '#/event/' + e.id;

  /* ------------------------------------------------------------------ yearly roll-forward
     Events with "recurs" keep the site full even when nobody updates events.json: once the
     latest edition in a series has ended, its next edition is projected one year on and shown
     as "Expected" until real dates are added. "fixed" = same days every year; "yearly" = same
     time of year, so only the month is shown. */
  const seriesOf = (e) => e.series || e.id.replace(/-20\d\d(?:-\d\d)?(?=-|$)/, '');
  function shiftYears(s, n) { const x = D(s); x.setUTCFullYear(x.getUTCFullYear() + n); return isoOf(x); }
  function monthSpan(a, b) {
    const A = D(a), B = D(b);
    const [ma, ya, mb, yb] = [MONTHS[A.getUTCMonth()], A.getUTCFullYear(), MONTHS[B.getUTCMonth()], B.getUTCFullYear()];
    if (ya === yb && ma === mb) return `${ma} ${ya}`;
    if (ya === yb) return `${ma} – ${mb} ${ya}`;
    return `${ma} ${ya} – ${mb} ${yb}`;
  }
  const shiftTitleYears = (t, n) => (t || '').replace(/\b(20\d\d)(?:([–-])(\d\d))?\b/g, (m, y, sep, yy) => String(+y + n) + (sep ? sep + pad((+yy + n) % 100) : ''));
  function withProjections(events) {
    const latest = {};
    for (const e of events) { const k = seriesOf(e); if (!latest[k] || e.start > latest[k].start) latest[k] = e; }
    const ids = new Set(events.map((e) => e.id));
    const out = events.slice();
    for (const e of Object.values(latest)) {
      if (!['yearly', 'fixed'].includes(e.recurs) || TODAY <= e.end) continue;
      let n = 1;
      while (shiftYears(e.end, n) < TODAY) n++;
      const start = shiftYears(e.start, n), end = shiftYears(e.end, n);
      const id = seriesOf(e) + '-' + start.slice(0, 4);
      if (ids.has(id)) continue;
      const last = e.confirmed ? fmtRange(e.start, e.end) : (e.dateLabel || monthSpan(e.start, e.end)).replace(/^(Expected|Usually|Proposed)\s+/i, '');
      out.push(Object.assign({}, e, {
        id, start, end, confirmed: false, projected: true, projectedFrom: e.id, featured: false, deadline: null,
        title: shiftTitleYears(e.title, n), short: shiftTitleYears(e.short, n),
        dateLabel: 'Expected ' + (e.recurs === 'fixed' ? fmtRange(start, end) : monthSpan(start, end)),
        note: `Projected from the last edition (${last}), since this event happens every year${e.recurs === 'fixed' ? ' on the same dates' : ' around the same time'}. The organiser hasn't announced the new dates here yet, so check the official site before you plan.`,
        price: e.price ? 'Last edition: ' + e.price : '',
      }));
      ids.add(id);
    }
    return out;
  }
  const nextEdition = (e) => DATA.find((x) => x.projectedFrom === e.id);

  /* ------------------------------------------------------------------ near me
     The visitor's location is only used in this tab (sessionStorage) to sort by distance. */
  let USER_LOC = (() => { try { return JSON.parse(sessionStorage.getItem('fr:loc')); } catch (x) { return null; } })();
  function kmTo(e) {
    if (!USER_LOC || e.lat == null || e.lng == null) return null;
    const r = Math.PI / 180, dLat = (e.lat - USER_LOC.lat) * r, dLng = (e.lng - USER_LOC.lng) * r;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(USER_LOC.lat * r) * Math.cos(e.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a));
  }
  const fmtKm = (k) => (k < 10 ? k.toFixed(1) : Math.round(k).toLocaleString('en-IN')) + ' km';
  const distTag = (e) => { const k = kmTo(e); return k == null ? '' : `<span class="dist">${fmtKm(k)}</span>`; };
  function locate() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error('unsupported')); return; }
      navigator.geolocation.getCurrentPosition((pos) => {
        USER_LOC = { lat: +pos.coords.latitude.toFixed(3), lng: +pos.coords.longitude.toFixed(3) };
        try { sessionStorage.setItem('fr:loc', JSON.stringify(USER_LOC)); } catch (x) { /* ignore */ }
        resolve(USER_LOC);
      }, reject, { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 });
    });
  }
  const LOC_FAIL = 'Could not get your location. Allow location access for this site and try again.';

  /* ------------------------------------------------------------------ surprise me */
  function surprise(viaRoute) {
    const cur = viaRoute ? null : parseHash().parts[1];
    let pool = DATA.filter((e) => isActive(e) && e.id !== cur && diffDays(TODAY, e.start) <= 120);
    if (!pool.length) pool = DATA.filter((e) => isActive(e) && e.id !== cur);
    if (!pool.length) return;
    let r = Math.random() * pool.reduce((s, e) => s + 25 + e.hype, 0);
    const pick = pool.find((e) => (r -= 25 + e.hype) < 0) || pool[0];
    if (viaRoute) location.replace('#/event/' + pick.id); else location.hash = '#/event/' + pick.id;
    toast('Surprise! Here’s one to check out', 'dice');
  }

  function relLabel(n) {
    if (n <= 0) return 'Today';
    if (n === 1) return 'Tomorrow';
    if (n < 14) return `In ${n} days`;
    if (n < 60) return `In ${Math.round(n / 7)} weeks`;
    return `In ${Math.round(n / 30.4)} months`;
  }
  function statusBadge(e) {
    const s = status(e);
    if (s === 'live') return `<span class="badge badge-live">${e.end === TODAY ? 'Last day' : 'Live now'}</span>`;
    if (s === 'ended') return `<span class="badge badge-ended">${e.confirmed ? 'Ended' : 'Window passed'}</span>`;
    const n = diffDays(TODAY, e.start);
    if (!e.confirmed) return `<span class="badge badge-up">≈ ${relLabel(n)}</span>`;
    if (n <= 7) return `<span class="badge badge-soon">${relLabel(n)}</span>`;
    return `<span class="badge badge-up">${relLabel(n)}</span>`;
  }

  /* ------------------------------------------------------------------ generated cover art */
  let uid = 0;
  function cover(e, opts = {}) {
    const { text = true, w = 640, h = 360 } = opts;
    const c = CATS[e.category] || CATS.culture;
    const seed = hash(e.id || e.title || 'x');
    const r = rng(seed);
    const id = 'cv' + (++uid);
    const [c1, c2] = c.colors;
    const variant = seed % 4;
    const ang = Math.floor(r() * 360);
    let shapes = '';
    if (variant === 0) {
      const cx = w * (0.62 + r() * 0.38), cy = h * r();
      for (let i = 1; i <= 8; i++) shapes += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${i * 46}" fill="none" stroke="#fff" stroke-opacity="${(0.24 - i * 0.022).toFixed(3)}" stroke-width="${i % 2 ? 1.5 : 9}"/>`;
    } else if (variant === 1) {
      for (let y = 16; y < h; y += 26) for (let x = 16; x < w; x += 26) shapes += `<circle cx="${x}" cy="${y}" r="1.5" fill="#fff" fill-opacity=".2"/>`;
      shapes += `<circle cx="${(w * (0.66 + r() * 0.28)).toFixed(1)}" cy="${(h * (0.2 + r() * 0.35)).toFixed(1)}" r="${(95 + r() * 60).toFixed(1)}" fill="#fff" fill-opacity=".14"/>`;
      shapes += `<circle cx="${(w * (0.48 + r() * 0.2)).toFixed(1)}" cy="${(h * (0.75 + r() * 0.25)).toFixed(1)}" r="${(46 + r() * 40).toFixed(1)}" fill="${c1}" fill-opacity=".6"/>`;
    } else if (variant === 2) {
      for (let i = 0; i < 7; i++) {
        const y0 = h * 0.18 + i * 30, amp = 16 + r() * 26;
        shapes += `<path d="M0 ${y0.toFixed(1)} C ${w * 0.22} ${(y0 - amp).toFixed(1)}, ${w * 0.36} ${(y0 + amp).toFixed(1)}, ${w * 0.52} ${y0.toFixed(1)} S ${w * 0.82} ${(y0 - amp).toFixed(1)}, ${w} ${y0.toFixed(1)}" fill="none" stroke="#fff" stroke-opacity="${(0.07 + i * 0.03).toFixed(2)}" stroke-width="${2 + i * 1.3}"/>`;
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const x = w * (0.42 + r() * 0.58), y = h * r(), s = 60 + r() * 120;
        shapes += `<rect x="${(x - s / 2).toFixed(1)}" y="${(y - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="${(s * 0.24).toFixed(1)}" transform="rotate(${Math.floor(r() * 90)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#fff" fill-opacity="${(0.07 + r() * 0.12).toFixed(2)}"/>`;
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = w * (0.55 + r() * 0.42), y = h * (0.08 + r() * 0.5), s = 4 + r() * 6;
      shapes += `<path d="M${x.toFixed(1)} ${(y - s).toFixed(1)} L${(x + s * 0.3).toFixed(1)} ${(y - s * 0.3).toFixed(1)} L${(x + s).toFixed(1)} ${y.toFixed(1)} L${(x + s * 0.3).toFixed(1)} ${(y + s * 0.3).toFixed(1)} L${x.toFixed(1)} ${(y + s).toFixed(1)} L${(x - s * 0.3).toFixed(1)} ${(y + s * 0.3).toFixed(1)} L${(x - s).toFixed(1)} ${y.toFixed(1)} L${(x - s * 0.3).toFixed(1)} ${(y - s * 0.3).toFixed(1)}Z" fill="#fff" fill-opacity=".75"/>`;
    }
    let label = '';
    if (text) {
      const t = e.short || e.title || '';
      const fs = Math.min(96, Math.floor((w - 60) / (0.56 * Math.max(t.length, 3))));
      const yr = (e.start || '').slice(2, 4);
      label = `<text x="30" y="${h - 32}" font-family="Bricolage Grotesque, Inter, system-ui, sans-serif" font-weight="800" font-size="${fs}" letter-spacing="${(-fs * 0.03).toFixed(1)}" fill="#fff">${esc(t)}</text>`;
      if (yr) label += `<g transform="translate(${w - 92} ${h - 62})"><rect width="64" height="34" rx="17" fill="#fff" fill-opacity=".2"/><text x="32" y="23" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="700" font-size="16" fill="#fff">’${esc(yr)}</text></g>`;
    }
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="${id}" gradientTransform="rotate(${ang} .5 .5)"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${id}r" cx=".15" cy=".05" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/><rect width="${w}" height="${h}" fill="url(#${id}r)"/>${shapes}<rect width="${w}" height="${h}" fill="url(#${id}s)"/>${label}</svg>`;
  }

  /* ------------------------------------------------------------------ search */
  function haystack(e) {
    if (!e._hay) {
      e._hay = {
        title: (e.title + ' ' + (e.short || '')).toLowerCase(),
        org: (e.org || '').toLowerCase(),
        place: [e.city, e.state, e.venue].join(' ').toLowerCase(),
        tags: (e.tags || []).join(' ').toLowerCase() + ' ' + cat(e).label.toLowerCase() + ' ' + e.category,
        about: ((e.about || '') + ' ' + (e.highlights || []).join(' ')).toLowerCase()
      };
    }
    return e._hay;
  }
  function score(e, q) {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return 0;
    const h = haystack(e);
    let total = 0;
    for (const t of tokens) {
      let s = 0;
      if (h.title.startsWith(t)) s += 12; else if (new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(h.title)) s += 8; else if (h.title.includes(t)) s += 6;
      if (h.org.includes(t)) s += 5;
      if (h.place.includes(t)) s += 5;
      if (h.tags.includes(t)) s += 3;
      if (h.about.includes(t)) s += 1;
      if (!s) return 0;
      total += s;
    }
    return total + (isActive(e) ? 4 : 0) + e.hype / 50;
  }
  function search(q, list = DATA) {
    return list.map((e) => [e, score(e, q)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  }
  function highlight(text, q) {
    let out = esc(text);
    const tokens = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    for (const t of tokens) {
      const re = new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      out = out.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, txt) => (tag ? tag : txt.replace(re, '<mark>$1</mark>')));
    }
    return out;
  }

  /* ------------------------------------------------------------------ shared UI pieces */
  function saveBtn(e, cls = 'save-btn') {
    const on = saved.has(e.id);
    return `<button class="${cls}" type="button" data-save="${e.id}" aria-pressed="${on}" aria-label="${on ? 'Remove from saved' : 'Save event'}" title="${on ? 'Saved' : 'Save'}">${icon('heart')}</button>`;
  }
  function card(e) {
    const c = cat(e);
    return `<article class="card">
      <a class="card-cover" href="#/event/${e.id}" tabindex="-1" aria-hidden="true">${cover(e)}</a>
      <div class="card-badges">${statusBadge(e)}<span class="badge badge-glass">${c.short}</span></div>
      ${saveBtn(e)}
      <div class="card-body">
        <div class="card-date ${e.confirmed ? '' : 'tent'}">${icon('cal', 'i-xs')}${esc(dateText(e))}</div>
        <h3><a href="#/event/${e.id}">${esc(e.title)}</a></h3>
        <div class="card-org">${esc(e.org)}</div>
        <div class="card-meta"><span>${icon(e.mode === 'online' ? 'laptop' : 'pin', 'i-xs')}${esc(placeShort(e))}${distTag(e)}</span><span class="${isFree(e) ? 'free' : ''}">${icon('ticket', 'i-xs')}${entryShort(e)}</span></div>
      </div>
    </article>`;
  }
  function row(e) {
    const x = D(e.start);
    return `<article class="row">
      <div class="row-date ${e.confirmed ? '' : 'tent'}"><div class="m">${MONTHS[x.getUTCMonth()]}</div><div class="d">${e.confirmed ? x.getUTCDate() : '~' + x.getUTCDate()}</div><div class="w">${e.confirmed ? DOW[x.getUTCDay()] : 'TBA'}</div></div>
      <div class="row-thumb">${cover(e, { text: false, w: 320, h: 200 })}</div>
      <div class="row-main">
        <h3><a href="#/event/${e.id}">${esc(e.title)}</a></h3>
        <p>${esc(e.org)} · ${esc(dateText(e))}</p>
        <div class="card-meta"><span>${icon(e.mode === 'online' ? 'laptop' : 'pin', 'i-xs')}${esc(placeShort(e))}${distTag(e)}</span><span><span class="dot-c" style="--c:${cat(e).colors[0]}"></span>${cat(e).short}</span><span class="${isFree(e) ? 'free' : ''}">${icon('ticket', 'i-xs')}${entryShort(e)}</span></div>
      </div>
      <div class="row-side">${statusBadge(e)}${saveBtn(e)}</div>
    </article>`;
  }
  // Horizontal rail with prev/next buttons (buttons hide on touch screens, where swiping is natural).
  function railHTML(items, cls = 'stagger') {
    return `<div class="rail-wrap at-start"><button class="rail-btn prev" type="button" data-rail="-1" aria-label="Scroll back">${icon('chevL')}</button><div class="rail ${cls}">${items}</div><button class="rail-btn next" type="button" data-rail="1" aria-label="Scroll forward">${icon('chevR')}</button></div>`;
  }
  function armRails() {
    $$('.rail-wrap').forEach((w) => {
      if (w._armed) return;
      w._armed = true;
      const r = $('.rail', w);
      const upd = () => { w.classList.toggle('at-start', r.scrollLeft < 8); w.classList.toggle('at-end', r.scrollLeft + r.clientWidth > r.scrollWidth - 8); };
      r.addEventListener('scroll', upd, { passive: true });
      upd();
    });
  }
  // Sections below the fold fade up as they scroll into view.
  const revealer = ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    ? new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); } }), { rootMargin: '0px 0px -6% 0px' })
    : null;
  function armReveal() {
    if (!revealer) return;
    $$('#app .section > .wrap, #app .section-tight > .wrap').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      revealer.observe(el);
    });
  }
  function emptyState(title, body, action = '') {
    return `<div class="empty fade-in"><div class="empty-art">${icon('compass')}</div><h3>${title}</h3><p>${body}</p>${action}</div>`;
  }
  function toast(msg, ic = 'check') {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = icon(ic, 'i-sm') + esc(msg);
    $('#toasts').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2200);
  }
  function countdownHTML(e, cls = 'countdown') {
    return `<div class="${cls}" data-cd="${startMs(e)}">${['d', 'h', 'm', 's'].map((u) => `<div><b data-u="${u}">--</b><span>${{ d: 'Days', h: 'Hours', m: 'Mins', s: 'Secs' }[u]}</span></div>`).join('')}</div>`;
  }
  function tickCountdowns() {
    const now = Date.now();
    $$('[data-cd]').forEach((el) => {
      let ms = Math.max(0, Number(el.dataset.cd) - now);
      const d = Math.floor(ms / MS_DAY); ms -= d * MS_DAY;
      const h = Math.floor(ms / 3600e3); ms -= h * 3600e3;
      const m = Math.floor(ms / 60e3); ms -= m * 60e3;
      const s = Math.floor(ms / 1e3);
      const v = { d, h: pad(h), m: pad(m), s: pad(s) };
      $$('[data-u]', el).forEach((b) => { const nv = String(v[b.dataset.u]); if (b.textContent !== nv) b.textContent = nv; });
    });
  }

  /* ------------------------------------------------------------------ calendar export */
  function icsEscape(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;'); }
  function icsFold(line) { const out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function buildICS(events) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FestRadar//Events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:FestRadar'];
    events.forEach((e) => {
      lines.push('BEGIN:VEVENT', 'UID:' + e.id + '@festradar', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + e.start.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + addDays(e.end, 1).replace(/-/g, ''),
        icsFold('SUMMARY:' + icsEscape(e.title + (e.confirmed ? '' : ' (dates tentative)'))),
        icsFold('LOCATION:' + icsEscape(placeLong(e))),
        icsFold('DESCRIPTION:' + icsEscape(e.about + (e.confirmed ? '' : '\n\nDates are tentative: ' + (e.note || '')) + '\n\nMore: ' + eventUrl(e))),
        icsFold('URL:' + eventUrl(e)), 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }
  function download(name, text, type = 'text/calendar') {
    const blob = text instanceof Blob ? text : new Blob([text], { type: type + ';charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function gcalUrl(e) {
    const p = new URLSearchParams({ action: 'TEMPLATE', text: e.title + (e.confirmed ? '' : ' (tentative)'), dates: e.start.replace(/-/g, '') + '/' + addDays(e.end, 1).replace(/-/g, ''), details: e.about + '\n\n' + eventUrl(e), location: placeLong(e) });
    return 'https://calendar.google.com/calendar/render?' + p.toString();
  }
  function outlookUrl(e) {
    const p = new URLSearchParams({ path: '/calendar/action/compose', rru: 'addevent', subject: e.title, startdt: e.start, enddt: addDays(e.end, 1), allday: 'true', body: e.about + '\n\n' + eventUrl(e), location: placeLong(e) });
    return 'https://outlook.live.com/calendar/0/deeplink/compose?' + p.toString();
  }
  /* ------------------------------------------------------------------ share poster (1080×1350 PNG, made in the browser) */
  function wrapText(g, text, maxW) {
    const words = String(text).split(/\s+/), lines = [];
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (g.measureText(t).width <= maxW || !line) line = t; else { lines.push(line); line = w; }
    }
    if (line) lines.push(line);
    return lines;
  }
  function pill(g, x, y, text, bg, fg) {
    g.font = '700 30px Inter, system-ui, sans-serif';
    const w = g.measureText(text).width + 44;
    g.fillStyle = bg;
    g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, 56, 28); else g.rect(x, y, w, 56); g.fill();
    g.fillStyle = fg; g.textBaseline = 'middle'; g.fillText(text, x + 22, y + 29); g.textBaseline = 'alphabetic';
    return w;
  }
  async function makePoster(e) {
    const W = 1080, H = 1350, P = 84;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const svg = cover(e, { text: false, w: W, h: H }).replace('<svg ', `<svg width="${W}" height="${H}" `);
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    g.drawImage(img, 0, 0, W, H);
    const shade = g.createLinearGradient(0, H * 0.3, 0, H);
    shade.addColorStop(0, 'rgba(8,8,16,0)'); shade.addColorStop(1, 'rgba(8,8,16,.82)');
    g.fillStyle = shade; g.fillRect(0, 0, W, H);
    try { await Promise.all(['800 100px "Bricolage Grotesque"', '700 40px Inter', '500 34px Inter'].map((f) => document.fonts.load(f))); } catch (x) { /* fall back to system fonts */ }

    // brand mark + name
    g.save(); g.translate(P, P); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 4;
    g.globalAlpha = 0.45; g.beginPath(); g.arc(28, 28, 26, 0, Math.PI * 2); g.stroke();
    g.globalAlpha = 0.75; g.beginPath(); g.arc(28, 28, 15, 0, Math.PI * 2); g.stroke();
    g.globalAlpha = 1; g.beginPath(); g.moveTo(28, 28); g.arc(28, 28, 26, -Math.PI / 2, -Math.PI / 6); g.closePath(); g.fill();
    g.font = '800 44px "Bricolage Grotesque", Inter, sans-serif'; g.textBaseline = 'middle'; g.fillText('FestRadar', 72, 30);
    g.restore();
    g.font = '700 30px Inter, system-ui, sans-serif';
    pill(g, W - P - (g.measureText(cat(e).short).width + 44), P, cat(e).short, 'rgba(255,255,255,.22)', '#fff');

    // text block, laid out from the bottom up
    const urlText = eventUrl(e).replace(/^https?:\/\//, '');
    g.fillStyle = 'rgba(255,255,255,.78)'; g.font = '600 28px Inter, system-ui, sans-serif';
    let y = H - P;
    g.fillText(g.measureText(urlText).width > W - 2 * P ? urlText.replace(/#\/event\/.*/, '') : urlText, P, y);
    y -= 56; g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(P, y, W - 2 * P, 2);
    y -= 52; g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '500 32px Inter, system-ui, sans-serif';
    g.fillText(wrapText(g, e.org, W - 2 * P)[0], P, y);
    y -= 56; g.fillStyle = '#fff'; g.font = '600 36px Inter, system-ui, sans-serif';
    g.fillText(wrapText(g, e.mode === 'online' ? 'Online' : [e.venue, e.city].filter((v, i, a) => v && a.indexOf(v) === i).join(', '), W - 2 * P)[0], P, y);
    y -= 62; g.font = '700 44px Inter, system-ui, sans-serif'; g.fillStyle = '#fff';
    g.fillText(dateText(e), P, y);
    let fs = 132, lines;
    do { g.font = `800 ${fs}px "Bricolage Grotesque", Inter, sans-serif`; lines = wrapText(g, e.title, W - 2 * P); fs -= 6; } while ((lines.length > 3 || lines.some((l) => g.measureText(l).width > W - 2 * P)) && fs > 56);
    fs += 6;
    y -= 54;
    g.fillStyle = '#fff';
    for (let i = lines.length - 1; i >= 0; i--) { y -= fs * 0.98; g.fillText(lines[i], P, y + fs * 0.8); }
    if (!e.confirmed) pill(g, P, y - 80, '≈ Dates expected', 'rgba(245,179,83,.95)', '#2B1A00');
    return new Promise((res) => cv.toBlob(res, 'image/png'));
  }
  async function sharePoster(e, btn) {
    if (btn) btn.disabled = true;
    try {
      const blob = await makePoster(e);
      const name = e.id + '-festradar.png';
      const file = typeof File === 'function' ? new File([blob], name, { type: 'image/png' }) : null;
      if (file && navigator.canShare && matchMedia('(pointer: coarse)').matches && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: e.title, text: `${e.title} · ${dateText(e)}` }); return; } catch (x) { if (x.name === 'AbortError') return; }
      }
      download(name, blob);
      toast('Poster downloaded, ready for your story', 'image');
    } catch (x) {
      toast('Could not make the poster in this browser', 'info');
    } finally { if (btn) btn.disabled = false; }
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (x) { ok = false; }
      ta.remove(); return ok;
    }
  }

  /* ------------------------------------------------------------------ routing */
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = raw.split('?');
    return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(qs || ''), path };
  }
  function setNav(name) {
    $$('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === name));
  }
  function render() {
    const { parts, params, path } = parseHash();
    const route = parts[0] || 'home';
    if (route === 'surprise' && DATA.length) { surprise(true); return; }
    if (currentMap) { currentMap.remove(); currentMap = null; }
    closePalette(true);
    const app = $('#app');
    const pathChanged = path !== lastPath;
    lastPath = path;
    document.body.dataset.route = route;
    setNav(route === 'event' ? '' : route);
    switch (route) {
      case 'home': renderHome(app); document.title = 'FestRadar: college fests, hackathons and festivals across India'; break;
      case 'explore': renderExplore(app, params); document.title = 'Explore events · FestRadar'; break;
      case 'event': renderEvent(app, parts[1]); break;
      case 'calendar': renderCalendar(app, params); document.title = 'Event calendar · FestRadar'; break;
      case 'timeline': renderTimeline(app, params); document.title = 'Season timeline · FestRadar'; break;
      case 'map': renderMap(app, params); document.title = 'Event map · FestRadar'; break;
      case 'cities': renderCities(app); document.title = 'Events by city · FestRadar'; break;
      case 'saved': renderSaved(app, params); document.title = 'Saved events · FestRadar'; break;
      case 'about': renderAbout(app); document.title = 'About · FestRadar'; break;
      default: app.innerHTML = `<div class="wrap section">${emptyState('Page not found', 'That page has drifted off our radar.', '<a class="btn btn-primary" href="#/">Back to home</a>')}</div>`;
    }
    $('.site-footer').style.display = route === 'map' ? 'none' : '';
    if (pathChanged) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    tickCountdowns();
    armRails();
    armReveal();
  }
  function setParams(mut, rerender) {
    const { path, params } = parseHash();
    mut(params);
    [...params.keys()].forEach((k) => { if (!params.get(k)) params.delete(k); });
    const qs = params.toString();
    history.replaceState(null, '', '#' + path + (qs ? '?' + qs : ''));
    if (rerender) rerender(params);
  }

  /* ------------------------------------------------------------------ HOME */
  function radarHTML() {
    const pool = DATA.filter((e) => isActive(e) && diffDays(TODAY, e.start) <= 90)
      .sort((a, b) => b.hype - a.hype).slice(0, 26);
    const R = (n) => 0.17 + 0.79 * Math.sqrt(Math.max(0, Math.min(n, 90)) / 90);
    const blips = pool.map((e) => {
      const live = status(e) === 'live';
      const n = diffDays(TODAY, e.start);
      const rr = live ? 0.07 + (hash(e.id) % 100) / 100 * 0.08 : R(n);
      const angle = ((hash(e.city) % 360) + ((hash(e.id) % 50) - 25)) * Math.PI / 180;
      const x = 50 + 50 * rr * Math.cos(angle), y = 50 + 50 * rr * Math.sin(angle);
      const size = Math.round(8 + (e.hype / 100) * 8);
      const when = live ? 'Live now' : (e.confirmed ? relLabel(n) : '≈ ' + relLabel(n));
      return `<a class="blip" href="#/event/${e.id}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;width:${size}px;height:${size}px;--c:${cat(e).colors[0]};--d:${(hash(e.id) % 30) / 10}s" aria-label="${esc(e.title)}, ${esc(when)}"><span class="blip-label">${esc(e.short || e.title)}<small>${esc(when)} · ${esc(placeShort(e))}</small></span></a>`;
    }).join('');
    const ring = (n, label) => { const r = R(n) * 50; return `<circle cx="50" cy="50" r="${r.toFixed(2)}"/><text x="${(50 + r * 0.71 + 1).toFixed(2)}" y="${(50 - r * 0.71 - 1).toFixed(2)}">${label}</text>`; };
    return `<div class="radar-wrap" aria-label="Radar of upcoming events: the closer to the centre, the sooner it starts">
      <div class="radar">
        <svg class="radar-rings" viewBox="0 0 100 100" aria-hidden="true" style="font-size:2.6px">
          <line x1="50" y1="2" x2="50" y2="98"/><line x1="2" y1="50" x2="98" y2="50"/>
          ${ring(7, '1 wk')}${ring(30, '1 mo')}${ring(60, '2 mo')}${ring(90, '3 mo')}
        </svg>
        <div class="radar-sweep"></div>
        <div class="radar-center" title="Today"></div>
      </div>
      <div class="radar-blips">${blips}</div>
    </div>`;
  }

  function renderHome(app) {
    const active = DATA.filter(isActive);
    const live = DATA.filter((e) => status(e) === 'live').sort((a, b) => duration(a) - duration(b) || b.hype - a.hype);
    const upcoming = DATA.filter((e) => status(e) === 'upcoming').sort((a, b) => a.start.localeCompare(b.start) || b.hype - a.hype);
    const in30 = upcoming.filter((e) => diffDays(TODAY, e.start) <= 30);
    const cities = new Set(active.filter((e) => e.lat != null).map((e) => e.city));
    const spotlight = upcoming.filter((e) => e.confirmed && diffDays(TODAY, e.start) <= 45).sort((a, b) => b.hype - a.hype)[0] || upcoming.find((e) => e.confirmed) || upcoming[0];
    const featured = DATA.filter((e) => e.featured && isActive(e) && e !== spotlight).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 8);
    const deadlines = DATA.filter((e) => e.deadline && e.deadline >= TODAY).sort((a, b) => a.deadline.localeCompare(b.deadline));
    const recent = store.get('recent', []).map((id) => BY_ID[id]).filter(Boolean).slice(0, 8);

    const catCounts = Object.keys(CATS).map((k) => [k, active.filter((e) => e.category === k).length]);
    const cityAgg = {};
    active.forEach((e) => { if (e.lat == null) return; (cityAgg[e.city] = cityAgg[e.city] || []).push(e); });
    const topCities = Object.entries(cityAgg).sort((a, b) => b[1].length - a[1].length).slice(0, 8);

    const squiggle = '<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 14 C 30 4, 50 4, 70 12 S 110 20, 130 10 S 175 2, 198 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';

    app.innerHTML = `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="fade-in">
          <span class="eyebrow"><span class="live-dot"></span>${live.length} live right now · ${in30.length} in the next 30 days</span>
          <h1>Every fest, hackathon and festival in India. <span class="hl">One radar.${squiggle}</span></h1>
          <p class="hero-sub">College fests, hackathons, concerts, lit fests, expos and melas across India, with countdowns, a calendar and a map. Free to browse, no sign-up.</p>
          <form class="hero-search" role="search" data-hero-search>
            ${icon('search')}
            <input name="q" type="search" placeholder="Try “Mumbai”, “hackathon” or “IIT”" aria-label="Search events" autocomplete="off">
            <button class="btn btn-primary" type="submit">Search</button>
          </form>
          <div class="hero-chips">
            <a class="chip" href="#/explore?status=live"><span class="dot" style="background:var(--live)"></span>Live now <span class="n">${live.length}</span></a>
            <a class="chip" href="#/explore?when=weekend">This weekend</a>
            <a class="chip" href="#/explore?sort=near">${icon('locate', 'i-xs')}Near me</a>
            <button class="chip chip-fun" type="button" data-surprise>${icon('dice', 'i-xs')}Surprise me</button>
            ${catCounts.filter((c) => c[1]).slice(0, 4).map(([k, n]) => `<a class="chip" href="#/explore?cat=${k}"><span class="dot" style="background:${CATS[k].colors[0]}"></span>${CATS[k].short} <span class="n">${n}</span></a>`).join('')}
          </div>
          <div class="hero-stats">
            <div class="stat"><b>${active.length}</b><span>events on the radar</span></div>
            <div class="stat live"><b>${live.length}</b><span>happening now</span></div>
            <div class="stat"><b>${cities.size}</b><span>cities</span></div>
            <div class="stat"><b>${Object.keys(CATS).length}</b><span>categories</span></div>
          </div>
        </div>
        <div class="fade-in" style="animation-delay:.1s">${radarHTML()}</div>
      </div>
    </section>

    ${live.length ? `<section class="section-tight"><div class="wrap">
      <div class="section-head"><div><div class="kicker">On right now</div><h2>Happening now</h2></div><a class="link-more" href="#/explore?status=live">See all ${icon('arrowR', 'i-sm')}</a></div>
      ${railHTML(live.map(card).join(''))}
    </div></section>` : ''}

    ${spotlight ? `<section class="section"><div class="wrap">
      <div class="spotlight fade-in">
        <div class="spotlight-art">${cover(spotlight, { text: false, w: 1200, h: 500 })}</div>
        <div class="spotlight-body">
          <div class="kicker">${icon('flame', 'i-xs')} Next big thing · ${cat(spotlight).short}</div>
          <h2>${esc(spotlight.title)}</h2>
          <p>${esc(spotlight.org)} · ${esc(dateText(spotlight))} · ${esc(placeShort(spotlight))}</p>
          ${countdownHTML(spotlight)}
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
            <a class="btn btn-primary" href="#/event/${spotlight.id}">View details ${icon('arrowR', 'i-sm')}</a>
            <a class="btn btn-ghost" href="${gcalUrl(spotlight)}" target="_blank" rel="noopener">${icon('cal', 'i-sm')} Add to calendar</a>
          </div>
        </div>
      </div>
    </div></section>` : ''}

    <section class="section"><div class="wrap">
      <div class="section-head"><div><div class="kicker">Editor's picks</div><h2>Featured events</h2><p>The big ones worth planning a trip around.</p></div><a class="link-more" href="#/explore?sort=popular">Most popular ${icon('arrowR', 'i-sm')}</a></div>
      <div class="grid stagger">${featured.map(card).join('')}</div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section-head"><div><div class="kicker">Browse</div><h2>Pick your vibe</h2></div><a class="link-more" href="#/explore">All events ${icon('arrowR', 'i-sm')}</a></div>
      <div class="cat-grid stagger">${catCounts.map(([k, n]) => `<a class="cat-tile" href="#/explore?cat=${k}" style="--c1:${CATS[k].colors[0]};--c2:${CATS[k].colors[1]}"><span class="cat-icon">${icon(CATS[k].icon)}</span><span><b>${CATS[k].label}</b><span>${plural(n, 'upcoming event')}</span></span></a>`).join('')}</div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section-head"><div><div class="kicker">Plan ahead</div><h2>Next 30 days</h2><p>Everything starting between today and ${fmtDay(addDays(TODAY, 30))}.</p></div><div class="head-links"><a class="link-more" href="#/timeline">Season timeline ${icon('arrowR', 'i-sm')}</a><a class="link-more" href="#/calendar">Calendar ${icon('arrowR', 'i-sm')}</a></div></div>
      ${in30.length ? `<div class="timeline">${in30.map((e) => { const x = D(e.start); return `<div class="tl-item"><div class="tl-day"><b>${e.confirmed ? x.getUTCDate() : '~'}</b><span>${MONTHS[x.getUTCMonth()]}</span></div><div><h4><a href="#/event/${e.id}">${esc(e.title)}</a></h4><p>${esc(placeShort(e))} · ${esc(dateText(e))}</p></div><span class="dot-c" style="--c:${cat(e).colors[0]}" title="${cat(e).short}"></span></div>`; }).join('')}</div>` : emptyState('A quiet month', 'Nothing starts in the next 30 days. Try the calendar for later months.')}
    </div></section>

    ${deadlines.length ? `<section class="section"><div class="wrap">
      <div class="section-head"><div><div class="kicker">Don't miss out</div><h2>Registration deadlines</h2><p>Competitions and hackathons closing soon.</p></div></div>
      <div class="deadlines">${deadlines.map((e) => { const n = diffDays(TODAY, e.deadline); const p = Math.max(6, Math.min(100, 100 - n)); return `<div class="deadline"><div class="ring" style="--p:${p}"><span>${n}<small>DAYS</small></span></div><div><h4><a href="#/event/${e.id}">${esc(e.title)}</a></h4><p>Closes ${fmtDay(e.deadline, true)} · ${esc(e.org)}</p></div></div>`; }).join('')}</div>
    </div></section>` : ''}

    <section class="section"><div class="wrap">
      <div class="section-head"><div><div class="kicker">Near you</div><h2>Top cities</h2></div><a class="link-more" href="#/cities">All cities ${icon('arrowR', 'i-sm')}</a></div>
      <div class="city-grid stagger">${topCities.map(([city, evs]) => cityTile(city, evs)).join('')}</div>
    </div></section>

    ${recent.length ? `<section class="section-tight"><div class="wrap">
      <div class="section-head"><div><div class="kicker">${icon('history', 'i-xs')} Pick up where you left off</div><h2>Recently viewed</h2></div></div>
      ${railHTML(recent.map(card).join(''), '')}
    </div></section>` : ''}

    <section class="section"><div class="wrap">
      <div class="info-card" style="display:flex;gap:24px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:30px 32px">
        <div><h3 style="font-size:24px">Know an event we've missed?</h3><p>Suggest a fest, hackathon or festival and we'll add it with dates and a source link.</p></div>
        <a class="btn btn-dark" href="${SUGGEST_URL}" target="_blank" rel="noopener">${icon('plus', 'i-sm')} Suggest an event</a>
      </div>
    </div></section>`;

    $('[data-hero-search]', app).addEventListener('submit', (ev) => {
      ev.preventDefault();
      const q = new FormData(ev.target).get('q').trim();
      location.hash = '#/explore' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  function cityTile(city, evs) {
    const counts = {};
    evs.forEach((e) => { counts[e.category] = (counts[e.category] || 0) + 1; });
    const dom = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    const next = evs.filter(isActive).sort((a, b) => a.start.localeCompare(b.start))[0];
    return `<a class="city-tile" href="#/explore?city=${encodeURIComponent(city)}">
      ${cover({ id: 'city-' + city, category: dom }, { text: false, w: 440, h: 300 }).replace('<svg ', '<svg class="bg" ')}
      <b>${esc(city)}</b><span>${plural(evs.filter(isActive).length, 'upcoming event')}</span>
      ${next ? `<div class="city-next">Next: ${esc(next.short || next.title)} · ${esc(next.confirmed ? fmtRange(next.start, next.end) : next.dateLabel || '')}</div>` : ''}
    </a>`;
  }

  /* ------------------------------------------------------------------ EXPLORE */
  function weekendRange() {
    const dow = D(TODAY).getUTCDay(); // 0 Sun .. 6 Sat
    if (dow === 0) return [TODAY, TODAY];
    if (dow === 6) return [TODAY, addDays(TODAY, 1)];
    const sat = addDays(TODAY, 6 - dow);
    return [sat, addDays(sat, 1)];
  }
  function filterList(p) {
    let list = DATA.slice();
    const q = (p.get('q') || '').trim();
    const cats = (p.get('cat') || '').split(',').filter(Boolean);
    const st = p.get('status') || 'active';
    const when = p.get('when');
    const month = p.get('month');
    if (cats.length) list = list.filter((e) => cats.includes(e.category));
    if (st === 'active') list = list.filter(isActive);
    else if (st !== 'all') list = list.filter((e) => status(e) === st);
    if (when === 'week') { const end = addDays(TODAY, 7); list = list.filter((e) => e.start <= end && e.end >= TODAY); }
    else if (when === '30') { const end = addDays(TODAY, 30); list = list.filter((e) => e.start <= end && e.end >= TODAY); }
    else if (when === 'weekend') { const [a, b] = weekendRange(); list = list.filter((e) => e.start <= b && e.end >= a); }
    if (month) { const first = month + '-01', last = month + '-31'; list = list.filter((e) => e.start <= last && e.end >= first); }
    if (p.get('state')) list = list.filter((e) => e.state === p.get('state'));
    if (p.get('city')) list = list.filter((e) => e.city === p.get('city'));
    if (p.get('mode')) list = list.filter((e) => e.mode === p.get('mode'));
    if (p.get('free')) list = list.filter(isFree);
    if (p.get('confirmed')) list = list.filter((e) => e.confirmed);
    if (q) list = search(q, list);
    const sort = p.get('sort') || (q ? 'relevance' : 'soon');
    if (sort === 'soon') {
      list.sort((a, b) => {
        const sa = status(a) === 'live' ? 0 : 1, sb = status(b) === 'live' ? 0 : 1;
        if (sa !== sb) return sa - sb;
        if (sa === 0) return a.end.localeCompare(b.end) || b.hype - a.hype;
        return a.start.localeCompare(b.start) || b.hype - a.hype;
      });
      if (st === 'ended') list.reverse();
    } else if (sort === 'popular') list.sort((a, b) => b.hype - a.hype);
    else if (sort === 'near') list.sort((a, b) => (kmTo(a) ?? 1e9) - (kmTo(b) ?? 1e9) || a.start.localeCompare(b.start));
    else if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'deadline') list.sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999') || a.start.localeCompare(b.start));
    return list;
  }

  function renderExplore(app, p) {
    const states = [...new Set(DATA.map((e) => e.state))].filter((s) => s && s !== 'Global' && s !== 'Multiple states').sort();
    const months = [...new Set(DATA.filter(isActive).flatMap((e) => { const out = []; let m = monthKey(e.start < TODAY ? TODAY : e.start); const endM = monthKey(e.end); let guard = 0; while (m <= endM && guard++ < 6) { out.push(m); const [y, mm] = m.split('-').map(Number); m = mm === 12 ? `${y + 1}-01` : `${y}-${pad(mm + 1)}`; } return out; }))].sort().slice(0, 12);
    const chip = (attr, val, label, extra = '') => `<button type="button" class="chip" data-${attr}="${val}">${extra}${label}</button>`;
    app.innerHTML = `
      <section class="wrap page-head fade-in">
        <div class="kicker">Explore</div>
        <h1>Find your next fest</h1>
        <p>${DATA.filter(isActive).length} upcoming and live events across India. Filter by vibe, city, month or price, then save the ones you love.</p>
      </section>
      <div class="wrap explore">
        <aside class="filters" id="filters" aria-label="Filters">
          <div class="filters-close"><h3>Filters</h3><button class="icon-btn" type="button" data-close-filters aria-label="Close filters">${icon('x')}</button></div>
          <div class="filter-group"><div class="field">${icon('search', 'i-sm')}<input id="f-q" type="search" placeholder="Search events, colleges, cities…" value="${esc(p.get('q') || '')}" aria-label="Search"></div></div>
          <div class="filter-group"><h4>Category</h4><div class="filter-chips">${Object.entries(CATS).map(([k, c]) => chip('cat', k, c.short, `<span class="dot" style="background:${c.colors[0]}"></span>`)).join('')}</div></div>
          <div class="filter-group"><h4>Status</h4><div class="filter-chips">${chip('status', 'active', 'Live + upcoming')}${chip('status', 'live', 'Live now')}${chip('status', 'upcoming', 'Upcoming')}${chip('status', 'ended', 'Past')}${chip('status', 'all', 'All')}</div></div>
          <div class="filter-group"><h4>When</h4><div class="filter-chips">${chip('when', '', 'Any time')}${chip('when', 'weekend', 'This weekend')}${chip('when', 'week', 'Next 7 days')}${chip('when', '30', 'Next 30 days')}</div>
            <div class="field" style="margin-top:10px"><select id="f-month" aria-label="Month"><option value="">Any month</option>${months.map((m) => `<option value="${m}">${monthLabel(m)}</option>`).join('')}</select></div></div>
          <div class="filter-group"><h4>Where</h4>
            <div class="field"><select id="f-state" aria-label="State"><option value="">All states</option>${states.map((s) => `<option>${esc(s)}</option>`).join('')}</select></div>
            <div class="field" style="margin-top:8px"><select id="f-city" aria-label="City"></select></div></div>
          <div class="filter-group"><h4>Format &amp; entry</h4>
            <div class="filter-chips" style="margin-bottom:12px">${chip('mode', '', 'Any format')}${chip('mode', 'offline', 'In person')}${chip('mode', 'online', 'Online')}</div>
            <label class="toggle">Free entry only<input type="checkbox" id="f-free"></label>
            <label class="toggle" style="margin-top:10px">Confirmed dates only<input type="checkbox" id="f-confirmed"></label></div>
          <button class="btn btn-ghost btn-sm" type="button" data-reset>Reset all filters</button>
          <button class="btn btn-primary filters-toggle" type="button" data-close-filters style="width:100%">Show results</button>
        </aside>
        <section aria-live="polite">
          <div class="results-bar">
            <button class="btn btn-ghost btn-sm filters-toggle" type="button" data-open-filters>${icon('filter', 'i-sm')} Filters</button>
            <div class="count" id="r-count"></div>
            <div class="active-filters" id="r-active"></div>
            <div class="results-tools">
              <select class="sort-select" id="f-sort" aria-label="Sort by">
                <option value="soon">Soonest first</option><option value="near">Nearest to me</option><option value="popular">Most popular</option><option value="deadline">Deadline</option><option value="az">A → Z</option><option value="relevance">Best match</option>
              </select>
              <div class="seg" role="group" aria-label="View"><button type="button" data-view="grid" aria-label="Grid view">${icon('grid')}</button><button type="button" data-view="list" aria-label="List view">${icon('list')}</button></div>
            </div>
          </div>
          <div id="results"></div>
        </section>
      </div>`;

    const filters = $('#filters', app);
    const update = (params) => { syncExplore(params); };
    let qTimer;
    $('#f-q', app).addEventListener('input', (ev) => { clearTimeout(qTimer); qTimer = setTimeout(() => setParams((x) => { x.set('q', ev.target.value.trim()); if (!ev.target.value.trim() && x.get('sort') === 'relevance') x.delete('sort'); }, update), 160); });
    filters.addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.cat !== undefined) setParams((x) => { const s = new Set((x.get('cat') || '').split(',').filter(Boolean)); s.has(b.dataset.cat) ? s.delete(b.dataset.cat) : s.add(b.dataset.cat); x.set('cat', [...s].join(',')); }, update);
      else if (b.dataset.status !== undefined) setParams((x) => x.set('status', b.dataset.status === 'active' ? '' : b.dataset.status), update);
      else if (b.dataset.when !== undefined) setParams((x) => { x.set('when', b.dataset.when); if (b.dataset.when) x.delete('month'); }, update);
      else if (b.dataset.mode !== undefined) setParams((x) => x.set('mode', b.dataset.mode), update);
      else if (b.hasAttribute('data-reset')) { $('#f-q', app).value = ''; setParams((x) => { [...x.keys()].forEach((k) => { if (k !== 'view') x.delete(k); }); }, update); }
    });
    $('#f-month', app).addEventListener('change', (ev) => setParams((x) => { x.set('month', ev.target.value); if (ev.target.value) x.delete('when'); }, update));
    $('#f-state', app).addEventListener('change', (ev) => setParams((x) => { x.set('state', ev.target.value); x.delete('city'); }, update));
    $('#f-city', app).addEventListener('change', (ev) => setParams((x) => x.set('city', ev.target.value), update));
    $('#f-free', app).addEventListener('change', (ev) => setParams((x) => x.set('free', ev.target.checked ? '1' : ''), update));
    $('#f-confirmed', app).addEventListener('change', (ev) => setParams((x) => x.set('confirmed', ev.target.checked ? '1' : ''), update));
    $('#f-sort', app).addEventListener('change', (ev) => { if (ev.target.value === 'near' && !USER_LOC) { requestNear(); return; } setParams((x) => x.set('sort', ev.target.value), update); });
    $$('[data-view]', app).forEach((b) => b.addEventListener('click', () => { store.set('view', b.dataset.view); setParams((x) => x.set('view', b.dataset.view), update); }));
    $('#r-active', app).addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-unset]');
      if (!b) return;
      const [k, v] = b.dataset.unset.split(':');
      if (k === 'q') $('#f-q', app).value = '';
      setParams((x) => { if (k === 'cat') x.set('cat', (x.get('cat') || '').split(',').filter((c) => c !== v).join(',')); else x.delete(k); if (k === 'state') x.delete('city'); }, update);
    });
    syncExplore(p);
    if (p.get('sort') === 'near' && !USER_LOC) requestNear();
  }

  function requestNear() {
    const onExplore = () => parseHash().parts[0] === 'explore';
    toast('Finding events near you…', 'locate');
    locate()
      .then(() => { if (onExplore()) setParams((x) => x.set('sort', 'near'), syncExplore); })
      .catch(() => { toast(LOC_FAIL, 'info'); if (onExplore()) setParams((x) => { if (x.get('sort') === 'near') x.delete('sort'); }, syncExplore); });
  }

  function syncExplore(p) {
    const app = $('#app');
    const cats = (p.get('cat') || '').split(',').filter(Boolean);
    const st = p.get('status') || 'active';
    $$('[data-cat]', app).forEach((b) => b.classList.toggle('on', cats.includes(b.dataset.cat)));
    $$('[data-status]', app).forEach((b) => b.classList.toggle('on', b.dataset.status === st));
    $$('[data-when]', app).forEach((b) => b.classList.toggle('on', b.dataset.when === (p.get('when') || '')));
    $$('[data-mode]', app).forEach((b) => b.classList.toggle('on', b.dataset.mode === (p.get('mode') || '')));
    $('#f-month', app).value = p.get('month') || '';
    $('#f-state', app).value = p.get('state') || '';
    const cities = [...new Set(DATA.filter((e) => (!p.get('state') || e.state === p.get('state')) && e.lat != null).map((e) => e.city))].sort();
    const citySel = $('#f-city', app);
    citySel.innerHTML = `<option value="">All cities</option>` + cities.map((c) => `<option>${esc(c)}</option>`).join('');
    if (p.get('city') && !cities.includes(p.get('city'))) citySel.insertAdjacentHTML('beforeend', `<option>${esc(p.get('city'))}</option>`);
    citySel.value = p.get('city') || '';
    $('#f-free', app).checked = !!p.get('free');
    $('#f-confirmed', app).checked = !!p.get('confirmed');
    const q = (p.get('q') || '').trim();
    const sort = p.get('sort') || (q ? 'relevance' : 'soon');
    $('#f-sort', app).value = sort;
    const view = p.get('view') || store.get('view', 'grid');
    $$('[data-view]', app).forEach((b) => b.classList.toggle('on', b.dataset.view === view));

    const list = filterList(p);
    $('#r-count', app).innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'event' : 'events'}${sort === 'near' && USER_LOC ? ' <span class="near-note">' + icon('locate', 'i-xs') + ' nearest first</span>' : ''}`;
    const pills = [];
    if (q) pills.push(['q', `“${q}”`]);
    cats.forEach((c) => CATS[c] && pills.push(['cat:' + c, CATS[c].short]));
    if (st !== 'active') pills.push(['status', { live: 'Live now', upcoming: 'Upcoming', ended: 'Past', all: 'All' }[st] || st]);
    if (p.get('when')) pills.push(['when', { week: 'Next 7 days', '30': 'Next 30 days', weekend: 'This weekend' }[p.get('when')] || p.get('when')]);
    if (p.get('month')) pills.push(['month', monthLabel(p.get('month'))]);
    if (p.get('state')) pills.push(['state', p.get('state')]);
    if (p.get('city')) pills.push(['city', p.get('city')]);
    if (p.get('mode')) pills.push(['mode', p.get('mode') === 'online' ? 'Online' : 'In person']);
    if (p.get('free')) pills.push(['free', 'Free entry']);
    if (p.get('confirmed')) pills.push(['confirmed', 'Confirmed dates']);
    $('#r-active', app).innerHTML = pills.map(([k, l]) => `<button type="button" class="pill-x" data-unset="${esc(k)}">${esc(l)} ${icon('x')}</button>`).join('');
    $$('.filters-toggle[data-close-filters]', app).forEach((b) => { b.textContent = `Show ${plural(list.length, 'result')}`; });

    const res = $('#results', app);
    if (!list.length) {
      res.innerHTML = emptyState('Nothing on the radar', 'No events match these filters. Try removing a filter or widening the dates.', `<button class="btn btn-primary" type="button" onclick="document.querySelector('[data-reset]').click()">Reset filters</button>`);
      return;
    }
    const item = view === 'list' ? row : card;
    const wrapCls = view === 'list' ? 'list' : 'grid';
    let html = '';
    if (sort === 'soon' && st !== 'ended' && st !== 'all') {
      const groups = [];
      const live = list.filter((e) => status(e) === 'live');
      if (live.length) groups.push(['Happening now', live]);
      const byM = {};
      list.filter((e) => status(e) !== 'live').forEach((e) => { (byM[monthKey(e.start)] = byM[monthKey(e.start)] || []).push(e); });
      Object.keys(byM).sort().forEach((m) => groups.push([monthLabel(m), byM[m]]));
      html = groups.map(([label, items]) => `<div class="month-sep">${esc(label)} <small>${plural(items.length, 'event')}</small></div>${items.map(item).join('')}`).join('');
    } else if (sort === 'near' && USER_LOC) {
      const bands = [['Within 50 km', 50], ['50–300 km away', 300], ['300–1,000 km away', 1000], ['Further afield', Infinity]];
      const groups = bands.map(([label, max], i) => [label, list.filter((e) => { const k = kmTo(e); return k != null && k <= max && (i === 0 || k > bands[i - 1][1]); })]);
      groups.push(['Online and multi-city', list.filter((e) => kmTo(e) == null)]);
      html = groups.filter((g) => g[1].length).map(([label, items]) => `<div class="month-sep">${esc(label)} <small>${plural(items.length, 'event')}</small></div>${items.map(item).join('')}`).join('');
    } else {
      html = list.map(item).join('');
    }
    res.innerHTML = `<div class="${wrapCls} stagger">${html}</div>`;
  }

  /* ------------------------------------------------------------------ EVENT DETAIL */
  function renderEvent(app, id) {
    const e = BY_ID[id];
    if (!e) {
      app.innerHTML = `<div class="wrap section">${emptyState('Event not found', 'This event may have been renamed or removed.', '<a class="btn btn-primary" href="#/explore">Explore events</a>')}</div>`;
      document.title = 'Event not found · FestRadar';
      return;
    }
    document.title = `${e.title}: ${dateText(e)} · FestRadar`;
    const recent = store.get('recent', []).filter((x) => x !== e.id);
    recent.unshift(e.id); store.set('recent', recent.slice(0, 10));

    const c = cat(e);
    const s = status(e);
    const n = diffDays(TODAY, e.start);
    const similar = DATA.filter((x) => x !== e && isActive(x) && x.category === e.category).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 4);
    const nearby = DATA.filter((x) => x !== e && isActive(x) && x.city === e.city && x.category !== e.category).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 4);
    const share = encodeURIComponent(`${e.title} · ${dateText(e)} · ${placeShort(e)}`);
    const url = encodeURIComponent(eventUrl(e));
    const hasMap = e.lat != null && e.lng != null;
    const bbox = hasMap ? [e.lng - 0.025, e.lat - 0.015, e.lng + 0.025, e.lat + 0.015].map((v) => v.toFixed(4)).join(',') : '';
    const gmaps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(hasMap ? `${e.lat},${e.lng}` : placeLong(e));
    const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (x) { return u; } };

    let sideTop = '';
    if (s === 'live') sideTop = `<div class="live-banner">Live now · ${e.end === TODAY ? 'last day today' : 'ends in ' + plural(diffDays(TODAY, e.end), 'day')}</div>`;
    else if (s === 'ended') {
      const nx = nextEdition(e);
      sideTop = `<div class="ended-banner">This ${e.confirmed ? 'event ended' : 'expected window passed'} on ${fmtDay(e.end)}. ${nx ? `Next edition: <a href="#/event/${nx.id}"><b>${esc(nx.dateLabel)}</b></a>` : 'Look out for the next edition!'}</div>`;
    }
    else sideTop = `<h3>${e.confirmed ? 'Starts in' : 'Expected to start in about'}</h3><div class="side-count" data-cd="${startMs(e)}">${['d', 'h', 'm', 's'].map((u) => `<div><b data-u="${u}">--</b><span>${{ d: 'Days', h: 'Hrs', m: 'Min', s: 'Sec' }[u]}</span></div>`).join('')}</div>`;

    app.innerHTML = `
      <section class="ev-hero">
        <div class="ev-hero-art">${cover(e, { text: false, w: 1600, h: 600 })}</div>
        <div class="wrap ev-hero-inner fade-in">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${icon('chevR', 'i-xs')}<a href="#/explore?cat=${e.category}">${c.label}</a>${icon('chevR', 'i-xs')}<span>${esc(e.short || e.title)}</span></nav>
          <div class="ev-hero-main">
            <div class="ev-badges">${statusBadge(e)}<span class="badge badge-glass">${icon(c.icon, 'i-xs')} ${c.label}</span>${e.confirmed ? '<span class="badge badge-glass">' + icon('check', 'i-xs') + ' Dates confirmed</span>' : '<span class="badge badge-glass">' + icon('info', 'i-xs') + ' Dates tentative</span>'}</div>
            <h1>${esc(e.title)}</h1>
            <div class="org">${esc(e.org)} · ${esc(dateText(e))} · ${esc(placeShort(e))}</div>
            <div class="ev-actions">
              ${e.website ? `<a class="btn btn-primary" href="${esc(e.website)}" target="_blank" rel="noopener">${e.website === e.source ? (e.projected ? 'Last year’s announcement' : 'Read announcement') : 'Official website'} ${icon('external', 'i-sm')}</a>` : ''}
              <button class="btn btn-ghost" type="button" data-save="${e.id}" aria-pressed="${saved.has(e.id)}">${icon('heart', 'i-sm')} <span data-save-label>${saved.has(e.id) ? 'Saved' : 'Save'}</span></button>
              <div class="cal-menu" data-cal-menu>
                <button class="btn btn-ghost" type="button" data-cal-toggle aria-haspopup="true">${icon('cal', 'i-sm')} Add to calendar</button>
                <div class="cal-menu-pop" role="menu">
                  <a href="${gcalUrl(e)}" target="_blank" rel="noopener" role="menuitem">${icon('globe', 'i-sm')} Google Calendar</a>
                  <a href="${outlookUrl(e)}" target="_blank" rel="noopener" role="menuitem">${icon('globe', 'i-sm')} Outlook.com</a>
                  <button type="button" data-ics="${e.id}" role="menuitem">${icon('download', 'i-sm')} Apple / other (.ics)</button>
                </div>
              </div>
              <button class="btn btn-ghost" type="button" data-share="${e.id}">${icon('share', 'i-sm')} Share</button>
              <button class="btn btn-ghost" type="button" data-poster="${e.id}" title="Download a 1080×1350 poster for Instagram or WhatsApp status">${icon('image', 'i-sm')} Poster</button>
            </div>
          </div>
        </div>
      </section>
      <div class="wrap ev-layout">
        <div class="fade-in">
          <div class="ev-info">
            <div><span class="ic">${icon('cal')}</span><div><small>When</small><b>${esc(dateText(e))}</b><p>${e.confirmed ? (duration(e) > 1 ? plural(duration(e), 'day') : 'One day') + (s === 'upcoming' ? ' · ' + relLabel(n).toLowerCase() : '') : 'Estimated from earlier editions'}</p></div></div>
            <div><span class="ic">${icon(e.mode === 'online' ? 'laptop' : 'pin')}</span><div><small>Where</small><b>${esc(e.mode === 'online' ? 'Online' : e.venue)}</b><p>${esc(e.mode === 'online' ? e.state : [e.city, e.state].join(', '))}</p></div></div>
            <div><span class="ic">${icon('ticket')}</span><div><small>Entry</small><b>${entryShort(e)}</b><p>${esc(e.price || '')}</p></div></div>
            <div><span class="ic">${icon('building')}</span><div><small>Organiser</small><b>${esc(e.org)}</b><p>${e.mode === 'online' ? 'Online event' : e.mode === 'hybrid' ? 'Hybrid' : 'In person'}</p></div></div>
            ${e.deadline ? `<div style="grid-column:1/-1"><span class="ic" style="color:var(--brand)">${icon('clock')}</span><div><small>Registration deadline</small><b>${fmtDay(e.deadline, true)}</b><p>${e.deadline >= TODAY ? plural(diffDays(TODAY, e.deadline), 'day') + ' left' : 'Closed'}</p></div></div>` : ''}
          </div>
          ${e.note ? `<div class="note-box">${icon('info')}<div><b>About these dates.</b> ${esc(e.note)}${e.projected && BY_ID[e.projectedFrom] ? ` <a href="#/event/${e.projectedFrom}">See the last edition</a>.` : ''}</div></div>` : ''}
          <div class="prose">
            <h2>${e.projected ? 'About (from the last edition)' : 'About'}</h2>
            <p>${esc(e.about)}</p>
            ${e.highlights && e.highlights.length ? `<h2>${e.projected ? 'Highlights from the last edition' : 'Highlights'}</h2><ul class="highlights">${e.highlights.map((h) => `<li>${icon('sparkles')}<span>${esc(h)}</span></li>`).join('')}</ul>` : ''}
            ${e.tags && e.tags.length ? `<h2>Tags</h2><div class="tags">${e.tags.map((t) => `<a class="tag" href="#/explore?q=${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>` : ''}
          </div>
        </div>
        <aside class="side-card fade-in" style="animation-delay:.08s">
          ${sideTop}
          ${hasMap ? `<iframe class="map-frame" title="Map of ${esc(e.venue)}" loading="lazy" referrerpolicy="no-referrer" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${e.lat},${e.lng}"></iframe>
          <a class="btn btn-ghost btn-sm" href="${gmaps}" target="_blank" rel="noopener">${icon('map', 'i-sm')} Open in Google Maps</a>` : ''}
          <div><h3 style="margin-bottom:10px">Share with your squad</h3>
            <div class="share-row">
              <a href="https://wa.me/?text=${share}%20${url}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="WhatsApp">${icon('whatsapp')}</a>
              <a href="https://twitter.com/intent/tweet?text=${share}&url=${url}" target="_blank" rel="noopener" aria-label="Share on X" title="X">${icon('xlogo')}</a>
              <a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener" aria-label="Share on LinkedIn" title="LinkedIn">${icon('linkedin')}</a>
              <button type="button" data-copy="${esc(eventUrl(e))}" aria-label="Copy link" title="Copy link">${icon('link')}</button>
            </div>
          </div>
          <p class="source-line">${icon('info', 'i-xs')} ${e.projected ? 'Details of the last edition' : 'Details'} from <a href="${esc(e.source)}" target="_blank" rel="noopener">${esc(host(e.source))}</a>. Last checked ${fmtDay(META.updated)}. Always confirm with the organiser before you travel or pay.</p>
        </aside>
      </div>
      ${similar.length ? `<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><div><div class="kicker">More like this</div><h2>Similar ${c.short.toLowerCase()} events</h2></div><a class="link-more" href="#/explore?cat=${e.category}">See all ${icon('arrowR', 'i-sm')}</a></div><div class="grid">${similar.map(card).join('')}</div></div></section>` : ''}
      ${nearby.length ? `<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><div><div class="kicker">Also in ${esc(e.city)}</div><h2>While you're in town</h2></div></div><div class="grid">${nearby.map(card).join('')}</div></div></section>` : ''}`;
  }

  /* ------------------------------------------------------------------ CALENDAR */
  function shiftMonth(m, delta) {
    let [y, mm] = m.split('-').map(Number);
    mm += delta;
    while (mm > 12) { mm -= 12; y++; }
    while (mm < 1) { mm += 12; y--; }
    return `${y}-${pad(mm)}`;
  }
  function renderCalendar(app, p) {
    const m = /^\d{4}-\d{2}$/.test(p.get('m') || '') ? p.get('m') : TODAY.slice(0, 7);
    const [Y, M] = m.split('-').map(Number);
    const first = `${m}-01`;
    const daysIn = new Date(Date.UTC(Y, M, 0)).getUTCDate();
    const last = `${m}-${pad(daysIn)}`;
    const lead = (D(first).getUTCDay() + 6) % 7;
    const gridStart = addDays(first, -lead);
    const cells = Math.ceil((lead + daysIn) / 7) * 7;
    const cats = (p.get('cat') || '').split(',').filter(Boolean);
    const okCat = (e) => !cats.length || cats.includes(e.category);
    const inMonth = DATA.filter((e) => e.start <= last && e.end >= first && okCat(e));
    const seasons = inMonth.filter((e) => duration(e) > 14).sort((a, b) => b.hype - a.hype);
    const short = inMonth.filter((e) => e.confirmed && duration(e) <= 14).sort((a, b) => a.start.localeCompare(b.start) || b.hype - a.hype);
    const tentative = inMonth.filter((e) => !e.confirmed && duration(e) <= 14).sort((a, b) => a.start.localeCompare(b.start));
    let sel = p.get('d');
    if (!sel || sel < first || sel > last) sel = (TODAY >= first && TODAY <= last) ? TODAY : (short[0] && short[0].start >= first ? short[0].start : first);
    const onDay = (day) => short.filter((e) => e.start <= day && e.end >= day);

    let grid = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < cells; i++) {
      const day = addDays(gridStart, i);
      const evs = onDay(day);
      const cls = ['cal-cell', day < first || day > last ? 'out' : '', day === TODAY ? 'today' : '', day === sel ? 'sel' : ''].join(' ');
      grid += `<div class="${cls}" data-day="${day}" role="button" tabindex="0" aria-label="${fmtDay(day, true)}: ${plural(evs.length, 'event')}">
        <span class="cal-num">${D(day).getUTCDate()}</span>
        ${evs.slice(0, 3).map((e) => `<a class="cal-ev ${e.start < day && (i % 7) !== 0 ? 'cont' : ''}" style="--c:${cat(e).colors[0]}" href="#/event/${e.id}" title="${esc(e.title)}">${esc(e.short || e.title)}</a>`).join('')}
        ${evs.length > 3 ? `<span class="cal-more">+${evs.length - 3} more</span>` : ''}
      </div>`;
    }
    const dayList = [...seasons.filter((e) => e.start <= sel && e.end >= sel), ...onDay(sel)];
    app.innerHTML = `
      <section class="wrap page-head fade-in"><div class="kicker">Calendar</div><h1>What's on, day by day</h1><p>Confirmed events go on the grid. Events whose dates are still tentative are listed under the grid. Click a day to see everything on it.</p><a class="btn btn-ghost btn-sm" style="margin-top:14px" href="#/timeline">${icon('timeline', 'i-sm')} Season timeline view</a></section>
      <div class="wrap" style="padding-bottom:60px">
        <div class="cal-head">
          <h2>${MONTHS_LONG[M - 1]} ${Y}</h2>
          <div class="cal-nav">
            <a class="icon-btn" href="#/calendar?m=${shiftMonth(m, -1)}${cats.length ? '&cat=' + cats.join(',') : ''}" aria-label="Previous month">${icon('chevL')}</a>
            <a class="btn btn-ghost btn-sm" href="#/calendar${cats.length ? '?cat=' + cats.join(',') : ''}">Today</a>
            <a class="icon-btn" href="#/calendar?m=${shiftMonth(m, 1)}${cats.length ? '&cat=' + cats.join(',') : ''}" aria-label="Next month">${icon('chevR')}</a>
          </div>
          <div class="cal-legend">${Object.entries(CATS).map(([k, c]) => `<button type="button" class="chip ${cats.includes(k) ? 'on' : ''}" data-calcat="${k}"><span class="dot" style="background:${c.colors[0]}"></span>${c.short}</button>`).join('')}</div>
        </div>
        ${seasons.length ? `<div class="season-strip"><span class="chip" style="pointer-events:none;border-style:dashed">${icon('clock', 'i-sm')} Running all month</span>${seasons.map((e) => `<a href="#/event/${e.id}"><span class="dot-c" style="--c:${cat(e).colors[0]}"></span>${esc(e.short || e.title)} <small>${e.confirmed ? 'until' : 'usually until'} ${fmtDay(e.end)}</small></a>`).join('')}</div>` : ''}
        <div class="cal-grid fade-in">${grid}</div>
        <div class="cal-side">
          <div><h3>${fmtDay(sel, true)}</h3>${dayList.length ? `<div class="list">${dayList.map(row).join('')}</div>` : `<p style="color:var(--ink-3)">No confirmed events on this day.</p>`}</div>
          <div><h3>Expected in ${MONTHS_LONG[M - 1]} <span style="font-family:var(--font-body);font-size:13px;color:var(--tentative);font-weight:600">· dates to be confirmed</span></h3>${tentative.length ? `<div class="list">${tentative.map(row).join('')}</div>` : `<p style="color:var(--ink-3)">No tentative events this month.</p>`}</div>
        </div>
      </div>`;
    const go = (day) => setParams((x) => { x.set('m', m); x.set('d', day); }, (params) => { const y = window.scrollY; renderCalendar(app, params); window.scrollTo(0, y); });
    $$('.cal-cell', app).forEach((cell) => {
      cell.addEventListener('click', (ev) => { if (ev.target.closest('a')) return; go(cell.dataset.day); });
      cell.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(cell.dataset.day); } });
    });
    $$('[data-calcat]', app).forEach((b) => b.addEventListener('click', () => setParams((x) => { const s = new Set((x.get('cat') || '').split(',').filter(Boolean)); s.has(b.dataset.calcat) ? s.delete(b.dataset.calcat) : s.add(b.dataset.calcat); x.set('cat', [...s].join(',')); x.set('m', m); }, (params) => { const y = window.scrollY; renderCalendar(app, params); window.scrollTo(0, y); })));
  }

  /* ------------------------------------------------------------------ TIMELINE (season-at-a-glance Gantt) */
  function renderTimeline(app, p) {
    const range = [3, 6, 12].includes(Number(p.get('range'))) ? Number(p.get('range')) : 6;
    const cats = (p.get('cat') || '').split(',').filter(Boolean);
    const m0 = TODAY.slice(0, 7);
    const from = m0 + '-01', to = shiftMonth(m0, range) + '-01'; // [from, to)
    const days = diffDays(from, to);
    const minPx = { 3: 760, 6: 1000, 12: 1560 }[range];
    const pct = (d) => (Math.max(0, Math.min(days, diffDays(from, d))) / days) * 100;
    const evs = DATA.filter((e) => isActive(e) && e.start < to && e.end >= from && (!cats.length || cats.includes(e.category)));
    const groups = Object.keys(CATS).map((k) => [k, evs.filter((e) => e.category === k).sort((a, b) => a.start.localeCompare(b.start) || b.hype - a.hype)]).filter((g) => g[1].length);
    const months = Array.from({ length: range }, (_, i) => shiftMonth(m0, i));
    const todayPct = ((diffDays(from, TODAY) + 0.5) / days) * 100;
    const gridLines = months.map((m) => `<span class="g-line" style="left:${pct(m + '-01').toFixed(3)}%"></span>`).join('') + `<span class="g-today" style="left:${todayPct.toFixed(3)}%"><b>Today</b></span>`;
    const bar = (e) => {
      const endEx = addDays(e.end, 1);
      const left = pct(e.start < from ? from : e.start);
      const width = Math.max(pct(endEx > to ? to : endEx) - left, 0.5);
      const showLabel = (width / 100) * minPx > 118;
      const cls = ['g-bar', e.confirmed ? '' : 'tent', status(e) === 'live' ? 'live' : '', e.start < from ? 'clip-l' : '', endEx > to ? 'clip-r' : ''].join(' ');
      return `<a class="${cls}" href="#/event/${e.id}" style="left:${left.toFixed(3)}%;width:${width.toFixed(3)}%;--c1:${cat(e).colors[0]};--c2:${cat(e).colors[1]}" title="${esc(e.title)} · ${esc(dateText(e))}" aria-label="${esc(e.title)}, ${esc(dateText(e))}">${showLabel ? `<span>${esc(e.confirmed ? (duration(e) < 300 ? fmtRange(e.start, e.end).replace(/ \d{4}/g, '') : fmtRange(e.start, e.end)) : e.dateLabel || '')}</span>` : ''}</a>`;
    };
    const body = groups.map(([k, list]) => `
      <div class="g-group"><div class="g-label"><span class="cat-dot" style="--c1:${CATS[k].colors[0]};--c2:${CATS[k].colors[1]}">${icon(CATS[k].icon, 'i-xs')}</span><b>${CATS[k].label}</b><small>${list.length}</small></div><div class="g-track"></div></div>
      ${list.map((e) => `<div class="g-row"><div class="g-label"><a href="#/event/${e.id}">${esc(e.short || e.title)}</a><small>${esc(placeShort(e))}</small></div><div class="g-track">${bar(e)}</div></div>`).join('')}`).join('');

    app.innerHTML = `
      <section class="wrap page-head fade-in">
        <div class="kicker">${icon('timeline', 'i-xs')} Timeline</div>
        <h1>The season at a glance</h1>
        <p>Every event in the next ${range} months on one timeline. Spot the clashes, plan your trips and find a free weekend.</p>
      </section>
      <div class="wrap" style="padding-bottom:60px">
        <div class="g-controls">
          <div class="seg" role="group" aria-label="Range">${[3, 6, 12].map((r) => `<button type="button" data-range="${r}" class="${r === range ? 'on' : ''}">${r} months</button>`).join('')}</div>
          <div class="filter-chips">${Object.entries(CATS).map(([k, c]) => `<button type="button" class="chip ${cats.includes(k) ? 'on' : ''}" data-tlcat="${k}"><span class="dot" style="background:${c.colors[0]}"></span>${c.short}</button>`).join('')}</div>
          <a class="btn btn-ghost btn-sm" href="#/calendar">${icon('cal', 'i-sm')} Calendar view</a>
        </div>
        <div class="g-legend"><span><i class="lg-solid"></i>Confirmed dates</span><span><i class="lg-tent"></i>Expected dates</span><span><i class="lg-live"></i>Live now</span><span class="g-hint">${icon('arrowR', 'i-xs')} Scroll sideways on small screens</span></div>
        ${groups.length ? `<div class="g-scroll fade-in"><div class="gantt" style="--min:${minPx}px">
          <div class="g-head"><div class="g-label">${plural(evs.length, 'event')}</div><div class="g-track">${months.map((m) => { const [y, mm] = m.split('-').map(Number); return `<span class="g-month" style="left:${pct(m + '-01').toFixed(3)}%;width:${(pct(shiftMonth(m, 1) + '-01') - pct(m + '-01')).toFixed(3)}%">${MONTHS[mm - 1]}${mm === 1 || m === m0 ? ` <small>${y}</small>` : ''}</span>`; }).join('')}</div></div>
          <div class="g-body"><div class="g-grid">${gridLines}</div>${body}</div>
        </div></div>` : emptyState('Nothing in this window', 'No events match these filters. Try another category or a longer range.')}
      </div>`;

    const rerender = (params) => { const y = window.scrollY; const sx = $('.g-scroll', app)?.scrollLeft || 0; renderTimeline(app, params); window.scrollTo(0, y); const s = $('.g-scroll', app); if (s) s.scrollLeft = sx; };
    $$('[data-range]', app).forEach((b) => b.addEventListener('click', () => setParams((x) => x.set('range', b.dataset.range === '6' ? '' : b.dataset.range), rerender)));
    $$('[data-tlcat]', app).forEach((b) => b.addEventListener('click', () => setParams((x) => { const s = new Set((x.get('cat') || '').split(',').filter(Boolean)); s.has(b.dataset.tlcat) ? s.delete(b.dataset.tlcat) : s.add(b.dataset.tlcat); x.set('cat', [...s].join(',')); }, rerender)));
  }

  /* ------------------------------------------------------------------ MAP */
  let leafletPromise = null;
  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafletPromise) return leafletPromise;
    leafletPromise = new Promise((resolve, reject) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet'; css.href = LEAFLET_CSS; css.crossOrigin = '';
      document.head.appendChild(css);
      const s = document.createElement('script');
      s.src = LEAFLET_JS; s.crossOrigin = ''; s.async = true;
      s.onload = () => resolve(window.L);
      s.onerror = () => { leafletPromise = null; reject(new Error('Leaflet failed to load')); };
      document.head.appendChild(s);
    });
    return leafletPromise;
  }
  // OpenStreetMap's standard tiles (free, attribution required). Dark mode is done with a CSS filter.
  const tileUrl = () => 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

  function renderMap(app, p) {
    const cats = (p.get('cat') || '').split(',').filter(Boolean);
    const showEnded = p.get('ended') === '1';
    app.innerHTML = `
      <div class="map-layout">
        <div id="map" role="region" aria-label="Map of events"></div>
        <aside class="map-side">
          <div class="map-side-head">
            <h1>Event map</h1>
            <p id="map-sub"></p>
            <div class="filter-chips">${Object.entries(CATS).map(([k, c]) => `<button type="button" class="chip ${cats.includes(k) ? 'on' : ''}" data-mapcat="${k}"><span class="dot" style="background:${c.colors[0]}"></span>${c.short}</button>`).join('')}</div>
            <div class="map-tools"><label class="toggle">Include past events<input type="checkbox" id="map-ended" ${showEnded ? 'checked' : ''}></label><button class="btn btn-ghost btn-sm" type="button" id="map-near">${icon('locate', 'i-sm')} Near me</button></div>
          </div>
          <div class="map-list" id="map-list"></div>
        </aside>
      </div>`;

    const visible = () => {
      const pp = parseHash().params;
      const cs = (pp.get('cat') || '').split(',').filter(Boolean);
      const ended = pp.get('ended') === '1';
      const list = DATA.filter((e) => (!cs.length || cs.includes(e.category)) && (ended || isActive(e)));
      if (pp.get('near') === '1' && USER_LOC) return list.sort((a, b) => (kmTo(a) ?? 1e9) - (kmTo(b) ?? 1e9) || a.start.localeCompare(b.start));
      return list.sort((a, b) => (status(a) === 'live' ? 0 : 1) - (status(b) === 'live' ? 0 : 1) || a.start.localeCompare(b.start));
    };
    let markers = {}, layer = null, map = null, meMarker = null;
    const showMe = (fly) => {
      if (!map || !USER_LOC) return;
      if (meMarker) meMarker.remove();
      meMarker = window.L.marker([USER_LOC.lat, USER_LOC.lng], { icon: window.L.divIcon({ className: '', html: '<div class="map-me" title="You are here"></div>', iconSize: [22, 22], iconAnchor: [11, 11] }), zIndexOffset: 2000, keyboard: false }).addTo(map);
      if (fly) map.flyTo([USER_LOC.lat, USER_LOC.lng], 7, { duration: 0.9 });
    };

    const draw = () => {
      const list = visible();
      const onMap = list.filter((e) => e.lat != null);
      const off = list.length - onMap.length;
      $('#map-sub').textContent = `${plural(onMap.length, 'event')} pinned${off ? ` · ${off} online or multi-city` : ''}`;
      $('#map-list').innerHTML = list.map((e) => `<a class="map-item" href="#/event/${e.id}" data-mapid="${e.id}"><span class="dot-c" style="--c:${cat(e).colors[0]}"></span><span><b>${esc(e.title)}</b><span>${esc(dateText(e))} · ${esc(placeShort(e))}${distTag(e)}${status(e) === 'live' ? ' · <strong style="color:var(--live)">Live</strong>' : ''}</span></span></a>`).join('') || `<p style="padding:16px;color:var(--ink-3)">No events for these filters.</p>`;
      if (!map) return;
      layer.clearLayers(); markers = {};
      const seen = {};
      onMap.forEach((e) => {
        const key = e.lat.toFixed(2) + ',' + e.lng.toFixed(2);
        const k = seen[key] = (seen[key] || 0) + 1;
        const ang = k * 2.4, rad = k > 1 ? 0.012 * Math.sqrt(k) : 0;
        const ll = [e.lat + rad * Math.sin(ang), e.lng + rad * Math.cos(ang)];
        const ic = window.L.divIcon({ className: '', html: `<div class="map-pin ${status(e) === 'live' ? 'live' : ''}" style="--c:${cat(e).colors[0]}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9] });
        const mk = window.L.marker(ll, { icon: ic, title: e.title, riseOnHover: true }).addTo(layer);
        mk.bindPopup(`<div class="pop"><b>${esc(e.title)}</b><span>${esc(dateText(e))}<br>${esc(e.venue)}, ${esc(e.city)}</span><a href="#/event/${e.id}">View event →</a></div>`);
        markers[e.id] = mk;
      });
    };

    $$('[data-mapcat]', app).forEach((b) => b.addEventListener('click', () => {
      b.classList.toggle('on');
      setParams((x) => { const s = new Set((x.get('cat') || '').split(',').filter(Boolean)); s.has(b.dataset.mapcat) ? s.delete(b.dataset.mapcat) : s.add(b.dataset.mapcat); x.set('cat', [...s].join(',')); }, draw);
    }));
    $('#map-ended', app).addEventListener('change', (ev) => setParams((x) => x.set('ended', ev.target.checked ? '1' : ''), draw));
    $('#map-near', app).addEventListener('click', (ev) => {
      const b = ev.currentTarget;
      b.disabled = true;
      locate().then(() => { if (!document.getElementById('map')) return; setParams((x) => x.set('near', '1'), draw); showMe(true); toast('Showing events nearest to you', 'locate'); })
        .catch(() => toast(LOC_FAIL, 'info'))
        .finally(() => { b.disabled = false; });
    });
    $('#map-list', app).addEventListener('mouseover', (ev) => {
      const a = ev.target.closest('[data-mapid]');
      if (a && markers[a.dataset.mapid]) markers[a.dataset.mapid].setZIndexOffset(1000);
    });
    $('#map-list', app).addEventListener('click', (ev) => {
      const a = ev.target.closest('[data-mapid]');
      if (!a || !map || !markers[a.dataset.mapid] || window.innerWidth < 960) return;
      ev.preventDefault();
      const mk = markers[a.dataset.mapid];
      map.flyTo(mk.getLatLng(), Math.max(map.getZoom(), 11), { duration: 0.8 });
      setTimeout(() => mk.openPopup(), 820);
    });

    draw();
    loadLeaflet().then((L) => {
      if (!document.getElementById('map')) return;
      map = L.map('map', { zoomControl: true, scrollWheelZoom: true, minZoom: 3 }).setView([22.6, 80], window.innerWidth < 760 ? 4 : 5);
      currentMap = map;
      map._fr_tiles = L.tileLayer(tileUrl(), { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
      layer = L.layerGroup().addTo(map);
      draw();
      if (parseHash().params.get('near') === '1') showMe(true);
    }).catch(() => {
      const el = document.getElementById('map');
      if (el) el.innerHTML = `<div class="map-fallback">${emptyState('Map unavailable', 'We could not load the map tiles (are you offline?). The list on the right still works.')}</div>`;
    });
  }

  /* ------------------------------------------------------------------ CITIES */
  function renderCities(app) {
    const agg = {};
    DATA.forEach((e) => { if (e.lat == null) return; (agg[e.city] = agg[e.city] || []).push(e); });
    const entries = Object.entries(agg).sort((a, b) => b[1].filter(isActive).length - a[1].filter(isActive).length || b[1].length - a[1].length);
    const stateAgg = {};
    DATA.filter(isActive).forEach((e) => { if (e.state && e.state !== 'Global' && e.state !== 'Multiple states') stateAgg[e.state] = (stateAgg[e.state] || 0) + 1; });
    app.innerHTML = `
      <section class="wrap page-head fade-in"><div class="kicker">Cities</div><h1>Events by city</h1><p>${entries.length} cities on the radar. Pick one to see everything happening there.</p></section>
      <div class="wrap" style="padding-bottom:40px"><div class="city-grid stagger">${entries.map(([c, evs]) => cityTile(c, evs)).join('')}</div></div>
      <section class="section" style="padding-top:10px"><div class="wrap">
        <div class="section-head"><div><div class="kicker">States</div><h2>Browse by state</h2></div></div>
        <div class="filter-chips">${Object.entries(stateAgg).sort((a, b) => b[1] - a[1]).map(([s, n]) => `<a class="chip" href="#/explore?state=${encodeURIComponent(s)}">${esc(s)} <span class="n">${n}</span></a>`).join('')}</div>
      </div></section>`;
  }

  /* ------------------------------------------------------------------ SAVED */
  function renderSaved(app, p) {
    const sharedIds = (p.get('ids') || '').split(',').filter((id) => BY_ID[id]);
    const isShared = sharedIds.length > 0;
    const ids = isShared ? sharedIds : [...saved].filter((id) => BY_ID[id]);
    const list = ids.map((id) => BY_ID[id]).sort((a, b) => (isActive(a) ? 0 : 1) - (isActive(b) ? 0 : 1) || a.start.localeCompare(b.start));
    app.innerHTML = `
      <section class="wrap page-head fade-in">
        <div class="kicker">${isShared ? 'Shared with you' : 'Your list'}</div>
        <h1>${isShared ? 'A friend\'s event list' : 'Saved events'}</h1>
        <p>${isShared ? 'Someone shared these events with you. Save them all to your own list in one tap.' : 'Your saved list stays in this browser, so no account is needed. Export it to your calendar or share the whole list with a link.'}</p>
        ${list.length ? `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
          ${isShared ? `<button class="btn btn-primary" type="button" data-save-all="${ids.join(',')}">${icon('heart', 'i-sm')} Save all ${list.length}</button>` : `<button class="btn btn-primary" type="button" data-ics-all="${ids.join(',')}">${icon('download', 'i-sm')} Add all to calendar (.ics)</button>
          <button class="btn btn-ghost" type="button" data-copy="${esc(location.origin + location.pathname + '#/saved?ids=' + ids.join(','))}">${icon('link', 'i-sm')} Copy share link</button>
          <button class="btn btn-ghost" type="button" data-clear-saved>${icon('trash', 'i-sm')} Clear list</button>`}
        </div>` : ''}
      </section>
      <div class="wrap" style="padding-bottom:60px">
        ${list.length ? `<div class="list stagger">${list.map(row).join('')}</div>` : emptyState('Nothing saved yet', 'Tap the heart on any event to keep it here. Nothing leaves your browser.', '<a class="btn btn-primary" href="#/explore">Find events</a>')}
      </div>`;
  }

  /* ------------------------------------------------------------------ ABOUT */
  function renderAbout(app) {
    const confirmed = DATA.filter((e) => e.confirmed).length;
    app.innerHTML = `
      <section class="wrap page-head fade-in"><div class="kicker">About</div><h1>A radar for India's events</h1><p>FestRadar brings India's college fests, hackathons, concerts, literature festivals, expos and cultural festivals together in one place, so you never miss the one that matters to you.</p></section>
      <div class="wrap about-grid">
        <div class="faq">
          <details open><summary>Where does the information come from?</summary><p>Each event is compiled from public sources: organisers' official announcements, institute calendars and reputable news coverage. Every event page links to its source and shows when it was last checked (${fmtDay(META.updated)}).</p></details>
          <details><summary>What's the difference between “confirmed” and “expected” dates?</summary><p>${confirmed} of ${DATA.length} events have dates announced by the organiser or reported by multiple outlets. The rest are marked <b>Expected</b>: their dates are estimated from earlier editions and shown in amber until the organiser announces them. The calendar only puts confirmed events on the grid.</p></details>
          <details><summary>Does the site update itself?</summary><p>Yes, in part. Every visit uses today's date (India time) to sort events into Live now, Upcoming and Past, recalculate countdowns and deadlines, and move finished events off the main lists. When a yearly event ends, its next edition appears straight away as <b>Expected</b>, timed from the last one, so the radar never runs dry. Real dates replace the estimate once organisers announce them.</p></details>
          <details><summary>Do I need an account?</summary><p>No. Browse everything freely. Saved events stay in your own browser (localStorage), and you can share your list with a link or export it to Google, Apple or Outlook calendars.</p></details>
          <details><summary>Can I install it like an app?</summary><p>Yes. On Android or desktop Chrome, use “Install app” or “Add to Home screen”. On iPhone, use Share → Add to Home Screen. Pages you've opened stay available offline.</p></details>
          <details><summary>How do I get an event listed or corrected?</summary><p>Open a suggestion on GitHub (no coding needed) with the event name, dates, venue and a link to the official announcement.</p></details>
          <details><summary>Keyboard shortcuts</summary><p><kbd>/</kbd> or <kbd>Ctrl</kbd> + <kbd>K</kbd> opens search · <kbd>Esc</kbd> closes it · <kbd>↑</kbd> <kbd>↓</kbd> move through results · <kbd>Enter</kbd> opens an event.</p></details>
        </div>
        <div>
          <div class="info-card"><h3>Reading the badges</h3>
            <div class="legend-list">
              <div><span class="badge badge-live">Live now</span> Happening today</div>
              <div><span class="badge badge-soon">In 3 days</span> Starts within a week</div>
              <div><span class="badge badge-up" style="border:1px solid var(--line)">≈ In 5 weeks</span> Dates expected, not yet confirmed</div>
              <div><span class="badge badge-ended">Ended</span> Already over</div>
            </div>
          </div>
          <div class="info-card"><h3>Suggest an event</h3><p>Running a fest, hackathon or festival? Tell us and we'll add it with a source link.</p><a class="btn btn-dark" href="${SUGGEST_URL}" target="_blank" rel="noopener">${icon('plus', 'i-sm')} Suggest on GitHub</a></div>
          <div class="info-card"><h3>Open source</h3><p>FestRadar is a static site on GitHub Pages. All event data lives in a single <code>data/events.json</code> file, so anyone can propose a fix.</p><a class="btn btn-ghost" href="${REPO_URL}" target="_blank" rel="noopener">View on GitHub ${icon('external', 'i-sm')}</a></div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ command palette */
  const pal = () => $('#palette');
  let palItems = [], palSel = 0;
  function openPalette(q = '') {
    const el = pal();
    el.hidden = false;
    const input = $('#palette-q');
    input.value = q;
    renderPalette();
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => input.focus());
  }
  function closePalette(silent) {
    const el = pal();
    if (!el || el.hidden) return;
    el.hidden = true;
    document.body.style.overflow = '';
    if (!silent) $('[data-open-search]').focus();
  }
  function renderPalette() {
    const q = $('#palette-q').value.trim();
    const res = $('#palette-results');
    const item = (e) => `<li role="option"><a href="#/event/${e.id}"><span class="pthumb">${cover(e, { text: false, w: 120, h: 120 })}</span><span><b>${q ? highlight(e.title, q) : esc(e.title)}</b><span>${esc(dateText(e))} · ${esc(placeShort(e))}</span></span>${statusBadge(e)}</a></li>`;
    let html = '';
    palItems = [];
    if (!q) {
      const live = DATA.filter((e) => status(e) === 'live').sort((a, b) => duration(a) - duration(b)).slice(0, 4);
      const next = DATA.filter((e) => status(e) === 'upcoming').sort((a, b) => a.start.localeCompare(b.start)).slice(0, 6);
      const shortcut = (href, ic, title, sub) => `<li role="option"><a href="${href}"><span class="pthumb pthumb-ic">${icon(ic)}</span><span><b>${title}</b><span>${sub}</span></span>${icon('arrowR', 'i-sm')}</a></li>`;
      html += `<li class="pgroup">Shortcuts</li>` + shortcut('#/surprise', 'dice', 'Surprise me', 'Jump to a random upcoming event') + shortcut('#/explore?sort=near', 'locate', 'Events near me', 'Sorted by distance from where you are') + shortcut('#/timeline', 'timeline', 'Season timeline', 'Every event of the next 6 months side by side');
      if (live.length) { html += `<li class="pgroup">Happening now</li>` + live.map(item).join(''); palItems.push(...live); }
      html += `<li class="pgroup">Coming up</li>` + next.map(item).join(''); palItems.push(...next);
    } else {
      const results = search(q).slice(0, 8);
      palItems = results;
      html = results.length ? `<li class="pgroup">Events</li>` + results.map(item).join('') : `<li class="phint">No events match “${esc(q)}”. Try a city, college or category.</li>`;
      html += `<li role="option"><a href="#/explore?q=${encodeURIComponent(q)}"><span class="pthumb" style="display:grid;place-items:center;background:var(--surface-2)">${icon('search')}</span><span><b>See all results for “${esc(q)}”</b><span>Open in Explore with filters</span></span>${icon('arrowR', 'i-sm')}</a></li>`;
      palItems.push({ explore: q });
    }
    res.innerHTML = html;
    palSel = 0;
    markPalette();
  }
  function markPalette() {
    const lis = $$('#palette-results li[role="option"]');
    lis.forEach((li, i) => li.classList.toggle('sel', i === palSel));
    if (lis[palSel]) lis[palSel].scrollIntoView({ block: 'nearest' });
  }

  /* ------------------------------------------------------------------ global events */
  function updateSavedUI() {
    const n = saved.size;
    $$('[data-saved-count]').forEach((b) => { b.textContent = n; b.hidden = n === 0; });
  }
  function toggleSave(id) {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    store.set('saved', [...saved]);
    const on = saved.has(id);
    $$(`[data-save="${id}"]`).forEach((b) => {
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Remove from saved' : 'Save event');
      const lbl = $('[data-save-label]', b); if (lbl) lbl.textContent = on ? 'Saved' : 'Save';
      b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    });
    updateSavedUI();
    toast(on ? 'Saved to your list' : 'Removed from your list', on ? 'heart' : 'x');
    if (parseHash().parts[0] === 'saved' && !parseHash().params.get('ids')) renderSaved($('#app'), parseHash().params);
  }

  document.addEventListener('click', async (ev) => {
    const t = ev.target.closest('[data-save],[data-open-search],[data-close-search],[data-theme-toggle],[data-copy],[data-ics],[data-ics-all],[data-share],[data-cal-toggle],[data-open-filters],[data-close-filters],[data-save-all],[data-clear-saved],[data-surprise],[data-poster],[data-rail],[data-to-top]');
    if (!t) {
      $$('[data-cal-menu].open').forEach((m) => m.classList.remove('open'));
      return;
    }
    if (t.hasAttribute('data-surprise')) { ev.preventDefault(); surprise(); return; }
    if (t.dataset.poster) { const e = BY_ID[t.dataset.poster]; if (e) sharePoster(e, t); return; }
    if (t.dataset.rail) { const r = $('.rail', t.parentElement); r.scrollBy({ left: Number(t.dataset.rail) * r.clientWidth * 0.85, behavior: 'smooth' }); return; }
    if (t.hasAttribute('data-to-top')) { window.scrollTo({ top: 0, behavior: 'smooth' }); $('#app').focus({ preventScroll: true }); return; }
    if (t.dataset.save) { ev.preventDefault(); ev.stopPropagation(); toggleSave(t.dataset.save); return; }
    if (t.hasAttribute('data-open-search')) { openPalette(); return; }
    if (t.hasAttribute('data-close-search')) { closePalette(); return; }
    if (t.hasAttribute('data-theme-toggle')) {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('fr:theme', next); } catch (e) { /* ignore */ }
      return;
    }
    if (t.dataset.copy) { const ok = await copyText(t.dataset.copy); toast(ok ? 'Link copied' : 'Could not copy link', ok ? 'link' : 'info'); return; }
    if (t.dataset.ics) { const e = BY_ID[t.dataset.ics]; download(e.id + '.ics', buildICS([e])); toast('Calendar file downloaded', 'download'); t.closest('[data-cal-menu]')?.classList.remove('open'); return; }
    if (t.dataset.icsAll) { const evs = t.dataset.icsAll.split(',').map((id) => BY_ID[id]).filter(Boolean); download('festradar-saved.ics', buildICS(evs)); toast(`${plural(evs.length, 'event')} exported`, 'download'); return; }
    if (t.dataset.share) {
      const e = BY_ID[t.dataset.share];
      const data = { title: e.title, text: `${e.title} · ${dateText(e)} · ${placeShort(e)}`, url: eventUrl(e) };
      if (navigator.share) { try { await navigator.share(data); } catch (x) { /* cancelled */ } }
      else { const ok = await copyText(eventUrl(e)); toast(ok ? 'Link copied, paste it anywhere' : 'Could not copy link', 'link'); }
      return;
    }
    if (t.hasAttribute('data-cal-toggle')) { t.closest('[data-cal-menu]').classList.toggle('open'); return; }
    if (t.hasAttribute('data-open-filters')) { $('#filters')?.classList.add('open'); document.body.style.overflow = 'hidden'; return; }
    if (t.hasAttribute('data-close-filters')) { $('#filters')?.classList.remove('open'); document.body.style.overflow = ''; return; }
    if (t.dataset.saveAll) { t.dataset.saveAll.split(',').forEach((id) => saved.add(id)); store.set('saved', [...saved]); updateSavedUI(); toast('All saved to your list', 'heart'); location.hash = '#/saved'; return; }
    if (t.hasAttribute('data-clear-saved')) { if (confirm('Remove all saved events from this browser?')) { saved.clear(); store.set('saved', []); updateSavedUI(); renderSaved($('#app'), new URLSearchParams()); toast('List cleared', 'trash'); } }
  });

  document.addEventListener('keydown', (ev) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    const open = !pal().hidden;
    if ((ev.key === 'k' || ev.key === 'K') && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); open ? closePalette() : openPalette(); return; }
    if (ev.key === '/' && !typing && !open) { ev.preventDefault(); openPalette(); return; }
    if (ev.key === 'Escape') {
      if (open) { closePalette(); return; }
      $('#filters')?.classList.remove('open'); document.body.style.overflow = '';
      $$('[data-cal-menu].open').forEach((m) => m.classList.remove('open'));
      return;
    }
    if (open) {
      const n = $$('#palette-results li[role="option"]').length;
      if (ev.key === 'ArrowDown') { ev.preventDefault(); palSel = (palSel + 1) % Math.max(n, 1); markPalette(); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); palSel = (palSel - 1 + n) % Math.max(n, 1); markPalette(); }
      else if (ev.key === 'Enter') { const a = $$('#palette-results li[role="option"] a')[palSel]; if (a) { ev.preventDefault(); location.hash = a.getAttribute('href'); closePalette(true); } }
    }
  });

  /* ------------------------------------------------------------------ boot */
  function setData() {
    DATA = withProjections(RAW);
    DATA.sort((a, b) => a.start.localeCompare(b.start));
    BY_ID = Object.fromEntries(DATA.map((e) => [e.id, e]));
    const live = DATA.filter((e) => status(e) === 'live').length;
    $('[data-footer-meta]').textContent = `${DATA.length} events tracked · ${live} live today · Data last checked ${fmtDay(META.updated)}`;
  }
  async function boot() {
    $$('[data-suggest-link]').forEach((a) => { a.href = SUGGEST_URL; });
    $$('[data-repo-link]').forEach((a) => { a.href = REPO_URL; });
    $('#palette-q').addEventListener('input', renderPalette);
    const toTop = $('[data-to-top]');
    window.addEventListener('scroll', () => {
      $('.site-header').classList.toggle('scrolled', window.scrollY > 8);
      if (toTop) toTop.classList.toggle('show', window.scrollY > 900);
    }, { passive: true });
    window.addEventListener('resize', () => $$('.rail-wrap').forEach((w) => $('.rail', w).dispatchEvent(new Event('scroll'))), { passive: true });
    window.addEventListener('hashchange', render);
    updateSavedUI();

    try {
      const res = await fetch('data/events.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      META = { updated: json.updated };
      RAW = (json.events || []).filter((e) => e && e.id && e.start && e.end && CATS[e.category]).map((e) => (e.end < e.start ? Object.assign(e, { end: e.start }) : e));
    } catch (err) {
      $('#app').innerHTML = `<div class="wrap section">${emptyState('Could not load events', 'Check your connection and refresh the page.', '<button class="btn btn-primary" onclick="location.reload()">Retry</button>')}</div>`;
      return;
    }
    setData();
    render();
    setInterval(tickCountdowns, 1000);
    // Roll over to the next day automatically if the tab stays open past midnight IST.
    setInterval(() => { const t = todayIST(); if (t !== TODAY) { TODAY = t; setData(); render(); } }, 60e3);
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
