/* =====================================================================
   Term 261 · core.js
   Shared runtime: preferences and themes, progress store (one copy per
   browser), optional accounts with live sync (backend/), backups, router,
   layers, command palette, keyboard shortcuts and maths typesetting.
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A = window.A || {};
    var doc = document, root = doc.documentElement;
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    A.isMac = isMac;
    A.mod = isMac ? 'Cmd' : 'Ctrl';

    /* ---------------- small helpers ---------------- */
    A.$ = function (s, r) { return (r || doc).querySelector(s); };
    A.$$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
    A.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    A.strip = function (html) { var d = doc.createElement('div'); d.innerHTML = html || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
    A.el = function (html) { var t = doc.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
    A.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    A.pct = function (a, b) { return b ? Math.round(a * 100 / b) : 0; };
    A.fmtTime = function (s) { s = Math.max(0, Math.round(s)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
    A.ago = function (ts) {
        var d = (Date.now() - ts) / 1000;
        if (d < 60) return 'just now'; if (d < 3600) return Math.round(d / 60) + ' min ago'; if (d < 86400) return Math.round(d / 3600) + ' h ago';
        if (d < 86400 * 7) return Math.round(d / 86400) + ' d ago';
        return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };
    A.shuffle = function (arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    A.debounce = function (fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms); }; };
    A.motionOK = function () { return A.prefs.motion === 'full' && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
    A.load = function (src) {
        return new Promise(function (res, rej) {
            var s = doc.createElement('script'); s.src = src; s.async = true;
            s.onload = function () { res(); }; s.onerror = function () { rej(new Error('Could not load ' + src)); };
            doc.head.appendChild(s);
        });
    };
    A.lsGet = function (k, fb) { try { var v = localStorage.getItem(k); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; } };
    A.lsSet = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

    /* ---------------- icons (line icons, 24px grid) ---------------- */
    var IC = {
        sidebar: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9.5 4v16"/><path d="M5.8 9h1.4M5.8 12h1.4"/>',
        video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>',
        lab: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
        palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/><circle cx="17" cy="11" r="1"/>',
        keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7 14h10"/>',
        close: '<path d="M6 6l12 12M18 6L6 18"/>',
        home: '<path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19z"/>',
        grid: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
        overview: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM14 4v4h6V4zM4 20h6v-4H4z"/>',
        practice: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6.5A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H15"/>',
        clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
        printer: '<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',
        book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
        notes: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5v4h4M9 12h7M9 16h5"/>',
        star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
        reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',
        link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
        eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
        check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
        x: '<path d="M7 7l10 10M17 7L7 17"/>',
        prev: '<path d="M15 5l-7 7 7 7"/>',
        next: '<path d="M9 5l7 7-7 7"/>',
        up: '<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>',
        arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
        shuffle: '<path d="M16 4h4v4M20 4l-6 6M4 20l6-6M16 20h4v-4M20 20l-5-5M4 4l5 5"/>',
        list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
        single: '<rect x="5" y="4" width="14" height="16" rx="2.5"/><path d="M9 9h6M9 13h6"/>',
        focus: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="12" cy="12" r="2.5"/>',
        flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
        pause: '<path d="M9 5v14M15 5v14"/>',
        play: '<path d="M7 5l12 7-12 7z"/>',
        user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1-3.5 3.8-5.5 7-5.5s6 2 7 5.5"/>',
        cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17.5 18.5z"/>',
        ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
        file: '<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4"/>',
        map: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M4 10h16M4 15h16M10 4v16M15 4v16"/>',
        bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
        lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
        target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
        more: '<circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/>',
        layers: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5"/>',
        trend: '<path d="M4 17l5.5-5.5 4 4L20 9"/><path d="M15 9h5v5"/>',
        gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
        down: '<path d="M12 5v14M5.5 12.5L12 19l6.5-6.5"/>',
        eyeoff: '<path d="M3 3l18 18M10.6 5.6A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 6.6C3.9 8.4 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'
    };
    A.icon = function (n, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>'; };

    /* ---------------- preferences and themes ---------------- */
    var STYLES = {
        glass: { label: 'Glass', themes: ['glass-light', 'glass-dark', 'glass-aurora'], light: 'glass-light', dark: 'glass-dark' },
        paper: { label: 'Paper', themes: ['paper-ivory', 'paper-sepia', 'paper-night'], light: 'paper-ivory', dark: 'paper-night' },
        plain: { label: 'Plain', themes: ['plain-light', 'plain-midnight', 'plain-black'], light: 'plain-light', dark: 'plain-midnight' }
    };
    var THEMES = {
        'glass-light': { label: 'Light', dark: false, dots: ['#eef1f7', '#8b7cff', '#2dd4bf'], meta: '#eef1f7' },
        'glass-dark': { label: 'Dark', dark: true, dots: ['#07080d', '#2f5bd6', '#a8326a'], meta: '#07080d' },
        'glass-aurora': { label: 'Aurora', dark: true, dots: ['#0b0718', '#7c3aed', '#06b6d4'], meta: '#0b0718' },
        'paper-ivory': { label: 'Ivory', dark: false, dots: ['#f6f3ec', '#fffdf8', '#1b1a17'], meta: '#f6f3ec' },
        'paper-sepia': { label: 'Sepia', dark: false, dots: ['#efe4cf', '#f8f0de', '#3d2b1f'], meta: '#efe4cf' },
        'paper-night': { label: 'Night ink', dark: true, dots: ['#16140f', '#1f1c16', '#ece6d8'], meta: '#16140f' },
        'plain-light': { label: 'Light', dark: false, dots: ['#f7f7f8', '#ffffff', '#18181b'], meta: '#f7f7f8' },
        'plain-midnight': { label: 'Midnight', dark: true, dots: ['#0b0c10', '#13151b', '#ecedf2'], meta: '#0b0c10' },
        'plain-black': { label: 'Black', dark: true, dots: ['#000000', '#0c0c0e', '#f2f2f3'], meta: '#000000' }
    };
    A.STYLES = STYLES; A.THEMES = THEMES;
    var FONTS = {
        glass: 'family=Inter:wght@400;450;500;550;600;650;700&family=Inter+Tight:wght@600;650;700&family=JetBrains+Mono:wght@500;600;700',
        paper: 'family=Inter:wght@400;450;500;550;600;650;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=JetBrains+Mono:wght@500;600;700',
        plain: 'family=Geist:wght@400;450;500;550;600;650;700&family=Geist+Mono:wght@500;600;700'
    };
    var PREF_KEY = 't261_prefs';
    var DEF = { style: 'glass', themes: { glass: 'glass-light', paper: 'paper-ivory', plain: 'plain-light' }, auto: true, motion: 'full', size: 'm', effects: 'on', reveal: 'check', order: [], hidden: [] };
    function readPrefs() {
        var p = A.lsGet(PREF_KEY, {}) || {}, o = JSON.parse(JSON.stringify(DEF));
        if (STYLES[p.style]) o.style = p.style;
        if (p.themes) Object.keys(STYLES).forEach(function (s) { if (STYLES[s].themes.indexOf(p.themes[s]) >= 0) o.themes[s] = p.themes[s]; });
        if (typeof p.auto === 'boolean') o.auto = p.auto;
        if (['full', 'reduced', 'off'].indexOf(p.motion) >= 0) o.motion = p.motion;
        if (['s', 'm', 'l', 'xl'].indexOf(p.size) >= 0) o.size = p.size;
        var fx = p.effects || p.transparency; if (['on', 'off'].indexOf(fx) >= 0) o.effects = fx;
        o.rail = p.rail === 'hide' ? 'hide' : 'show';
        if (['check', 'instant'].indexOf(p.reveal) >= 0) o.reveal = p.reveal;
        var ids = function (a) { return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string' && x.length < 20; }).slice(0, 30) : []; };
        o.order = ids(p.order); o.hidden = ids(p.hidden);
        return o;
    }
    A.prefs = readPrefs();
    var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    A.theme = function () {
        var st = STYLES[A.prefs.style], chosen = A.prefs.themes[A.prefs.style];
        if (!A.prefs.auto) return chosen;
        var want = !!(mq && mq.matches);
        return THEMES[chosen].dark === want ? chosen : (want ? st.dark : st.light);
    };
    var fontsDone = {};
    A.applyPrefs = function () {
        var t = A.theme();
        root.setAttribute('data-style', A.prefs.style);
        root.setAttribute('data-theme', t);
        root.setAttribute('data-dark', THEMES[t].dark ? '1' : '0');
        root.setAttribute('data-motion', A.prefs.motion);
        root.setAttribute('data-size', A.prefs.size);
        root.setAttribute('data-effects', A.prefs.effects);
        root.setAttribute('data-rail', A.prefs.rail || 'show');
        var m = doc.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', THEMES[t].meta);
        if (!fontsDone[A.prefs.style]) {
            fontsDone[A.prefs.style] = 1;
            var l = doc.createElement('link'); l.rel = 'stylesheet';
            l.href = 'https://fonts.googleapis.com/css2?' + FONTS[A.prefs.style] + '&display=swap';
            doc.head.appendChild(l);
        }
        A.emit('prefs');
    };
    var PREF_TS_KEY = 't261_prefs_ts';
    A.prefsTs = function () { return +A.lsGet(PREF_TS_KEY, 0) || 0; };
    A.savePrefs = function () {
        A.lsSet(PREF_KEY, A.prefs); A.lsSet(PREF_TS_KEY, Date.now()); A.applyPrefs();
        if (A.sync) A.sync.pushPrefs();
    };
    /* the appearance that travels between devices (the sidebar state stays per device) */
    A.syncedPrefs = function () { var o = JSON.parse(JSON.stringify(A.prefs)); delete o.rail; return o; };
    A.adoptPrefs = function (v, ts) {
        var rail = A.prefs.rail;
        A.lsSet(PREF_KEY, Object.assign({}, v, { rail: rail })); A.lsSet(PREF_TS_KEY, ts);
        A.prefs = readPrefs(); A.applyPrefs();
    };
    if (mq) { var onMq = function () { if (A.prefs.auto) A.applyPrefs(); }; mq.addEventListener ? mq.addEventListener('change', onMq) : mq.addListener(onMq); }
    window.addEventListener('storage', function (e) { if (e.key === PREF_KEY) { A.prefs = readPrefs(); A.applyPrefs(); } });
    A.setTheme = function (id) {
        var s = id.split('-')[0]; if (!STYLES[s] || !THEMES[id]) return;
        A.prefs.style = s; A.prefs.themes[s] = id; A.prefs.auto = false; A.savePrefs();
        A.toast(STYLES[s].label + ' · ' + THEMES[id].label);
    };
    /* courses in the order the user chose; hidden ones stay reachable by link and search */
    A.sortCourses = function () {
        if (!A.COURSES) return;
        if (!A._baseOrder) A._baseOrder = A.COURSES.map(function (c) { return c.id; });
        var ord = A.prefs.order || [], rank = function (c) { var i = ord.indexOf(c.id); return i >= 0 ? i : 100 + A._baseOrder.indexOf(c.id); };
        A.COURSES.sort(function (a, b) { return rank(a) - rank(b); });
    };
    A.visibleCourses = function () {
        var hid = A.prefs.hidden || [], v = (A.COURSES || []).filter(function (c) { return hid.indexOf(c.id) < 0; });
        return v.length ? v : (A.COURSES || []).slice();
    };
    A.toggleDark = function () {
        var st = STYLES[A.prefs.style], now = THEMES[A.theme()].dark;
        var target = now ? st.light : st.dark;
        var cur = A.prefs.themes[A.prefs.style];
        if (THEMES[cur].dark !== now) target = cur;
        A.prefs.themes[A.prefs.style] = target; A.prefs.auto = false; A.savePrefs();
        A.toast(THEMES[target].dark ? 'Dark' : 'Light');
    };

    /* ---------------- tiny event bus ---------------- */
    var bus = {};
    A.on = function (n, f) { (bus[n] = bus[n] || []).push(f); };
    A.off = function (n, f) { if (bus[n]) bus[n] = bus[n].filter(function (x) { return x !== f; }); };
    A.emit = function (n, d) { (bus[n] || []).slice().forEach(function (f) { try { f(d); } catch (e) { console.error(e); } }); };

    /* ---------------- accounts (optional) ----------------
       The whole site is open to everyone with the link, no code needed, and
       progress is kept in this browser. An optional temporary account keeps
       it in step live across devices; see backend/ for the server. */
    var ACCT_KEY = 't261_account', NOTE_KEY = 't261_acct_note', NS = 'local';
    var LOCALHOST = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname || '');
    var API = (function () {
        var m = /[?&]api=([^&#]+)/.exec(location.search);
        return (m && LOCALHOST ? decodeURIComponent(m[1]) : 'https://api.term261.workers.dev').replace(/\/+$/, '');
    })();
    A.API = API;
    A.account = function () { var a = A.lsGet(ACCT_KEY, null); return a && a.token ? a : null; };
    function setAccount(a) { if (a) A.lsSet(ACCT_KEY, a); else try { localStorage.removeItem(ACCT_KEY); } catch (e) {} A.emit('account'); }
    A.profile = function () { var a = A.account(); return a ? a.username : ''; };
    A.hasAccess = function () { return true; };
    function cloudOn() {
        if (!A.account()) return false;
        if (location.protocol !== 'https:' && location.protocol !== 'http:') return false;
        if (LOCALHOST && !/[?&](cloudSync=1|api=)/.test(location.search)) return false;
        return true;
    }
    A.cloudOn = cloudOn;
    var tsOf = function (r) { return +(r && (r.timestamp || r.ts)) || 0; };

    /* the access-code profiles of earlier versions, kept only to carry their progress over once */
    var AUTH_KEYS = ['term261_shared_auth', 'coe202_portal_device_auth', 'math201_device_auth', 'ee201_device_auth'];
    var OLD = (function () {
        try { for (var i = 0; i < AUTH_KEYS.length; i++) { var v = (localStorage.getItem(AUTH_KEYS[i]) || '').trim().toLowerCase(); if (v === 'pass' || v === 'pine') return v; } } catch (e) {}
        return '';
    })();
    var KV_BASE = 'https://kvdb.io/Vc3nLuNA8mMdWRX5VSH33j/';
    function seedLocal(course) {
        var k = course.keys;
        try { if (localStorage.getItem(k.progress + NS) !== null) return; } catch (e) { return; }
        var prog = {}, saved = [], meta = { del: {}, bk: {}, resetAt: 0 }, mocks = [], seen = {};
        [OLD, 'guest'].forEach(function (p) {
            if (!p) return;
            var pr = A.lsGet(k.progress + p, null) || {}, m = A.lsGet('t261_syncmeta_' + course.id + '_' + p, null) || {};
            Object.keys(pr).forEach(function (q) { if (!prog[q] || tsOf(pr[q]) > tsOf(prog[q])) prog[q] = pr[q]; });
            (A.lsGet(k.bookmarks + p, []) || []).forEach(function (q) { if (saved.indexOf(q) < 0) saved.push(q); });
            Object.keys(m.del || {}).forEach(function (q) { meta.del[q] = Math.max(meta.del[q] || 0, +m.del[q] || 0); });
            Object.keys(m.bk || {}).forEach(function (q) { var v = m.bk[q]; if (Array.isArray(v) && (!meta.bk[q] || v[1] > meta.bk[q][1])) meta.bk[q] = v; });
            meta.resetAt = Math.max(meta.resetAt, +m.resetAt || 0);
            (A.lsGet('t261_mocks_' + course.id + '_' + p, []) || []).forEach(function (x) { if (x && !seen[x.id]) { seen[x.id] = 1; mocks.push(x); } });
            var run = A.lsGet('t261_mockrun_' + course.id + '_' + p, null);
            if (run && !A.lsGet('t261_mockrun_' + course.id + '_' + NS, null)) A.lsSet('t261_mockrun_' + course.id + '_' + NS, run);
        });
        Object.keys(prog).forEach(function (q) { var t = tsOf(prog[q]); if (t <= meta.resetAt || t <= (meta.del[q] || 0)) delete prog[q]; });
        mocks.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        A.lsSet(k.bookmarks + NS, saved); A.lsSet('t261_syncmeta_' + course.id + '_' + NS, meta);
        A.lsSet('t261_mocks_' + course.id + '_' + NS, mocks.slice(0, 40));
        A.lsSet(k.progress + NS, prog);
    }

    /* ---------------- progress store (one per course, kept in this browser) ---------------- */
    A.stores = {};
    A.store = function (course) {
        var id = course.id + ':' + NS;
        if (A.stores[id]) return A.stores[id];
        seedLocal(course);
        var k = course.keys, docKey = course.id.toLowerCase();
        var S = {
            course: course, prof: NS, docKey: docKey,
            progress: A.lsGet(k.progress + NS, {}) || {},
            saved: new Set(A.lsGet(k.bookmarks + NS, []) || []),
            mocks: A.lsGet('t261_mocks_' + course.id + '_' + NS, []) || [],
            meta: (function (m) { m = m || {}; return { del: m.del || {}, bk: m.bk || {}, resetAt: +m.resetAt || 0 }; })(A.lsGet('t261_syncmeta_' + course.id + '_' + NS, null)),
            status: cloudOn() ? 'syncing' : 'this device', lastPush: 0, full: true
        };
        /* every saved question carries a dated entry, so saving and unsaving sync both ways */
        S.saved.forEach(function (q) { if (!S.meta.bk[q]) S.meta.bk[q] = [1, 1]; });
        /* re-check MCQ answers against the current key, so a corrected key also fixes old attempts */
        S.rec = function (qid) {
            var r = S.progress[qid]; if (!r) return null;
            var q = course.byId && course.byId[qid], sel = r.selected || r.chosenOrigLetter;
            if (q && q.format === 'mcq' && q.answer && sel) r.correct = sel === q.answer;
            return r;
        };
        S.shown = function (qid) { var r = S.progress[qid]; return !!r && r.shown !== false; };
        S.markShown = function (qid) { var r = S.progress[qid]; if (!r || r.shown !== false) return; var now = Date.now(); r.shown = true; r.timestamp = r.ts = now; S.persist(); };
        S.picked = function (qid) { var r = S.progress[qid]; return r ? (r.selected || r.chosenOrigLetter || '') : ''; };
        S.stateOf = function (q) {
            var r = S.rec(q.id); if (!r) return '';
            if (q.format === 'written' || r.shown === false) return 'dn';
            return r.correct ? 'ok' : 'bad';
        };
        S.answer = function (q, letter, correct, extra) {
            var now = Date.now();
            var r = { selected: letter, correct: !!correct, timestamp: now, ts: now };
            if (extra) Object.keys(extra).forEach(function (x) { r[x] = extra[x]; });
            if (course.id === 'EE201') r.chosenOrigLetter = letter;
            S.progress[q.id] = r; S.persist();
        };
        S.clear = function (qid) { delete S.progress[qid]; S.meta.del[qid] = Date.now(); S.persist(); };
        S.clearAll = function () { S.progress = {}; S.meta.resetAt = Date.now(); S.meta.del = {}; S.persist(); };
        S.toggleSaved = function (qid) {
            var on = !S.saved.has(qid);
            if (on) S.saved.add(qid); else S.saved.delete(qid);
            S.meta.bk[qid] = [on ? 1 : 0, Date.now()];
            S.persist(); return on;
        };
        S.addMock = function (m) { S.mocks.unshift(m); S.mocks = S.mocks.slice(0, 40); A.lsSet('t261_mocks_' + course.id + '_' + NS, S.mocks); S.newMocks = S.newMocks || {}; S.newMocks[m.id] = 1; };
        S.persist = function (noSync) {
            A.lsSet(k.progress + NS, S.progress);
            A.lsSet(k.bookmarks + NS, Array.from(S.saved));
            A.lsSet('t261_syncmeta_' + course.id + '_' + NS, S.meta);
            A.lsSet('t261_mocks_' + course.id + '_' + NS, S.mocks);
            A.emit('progress', course.id);
            if (!noSync) S.schedule();
        };
        S.setStatus = function (s) { S.status = s; A.emit('sync', S); };
        /* Folds another copy in, newest record wins. A partial copy (a live change
           from another device) is only applied; a full copy is also compared, and
           anything newer here is sent back. Returns true when this copy changed. */
        S.merge = function (data, partial) {
            if (!data || typeof data !== 'object') return false;
            var ch = false, ahead = false, M = S.meta;
            var cm = (data.meta && typeof data.meta === 'object') ? data.meta : {};
            var cDel = cm.del || {}, cBk = cm.bk || {}, cReset = +cm.resetAt || 0;
            var cProg = (data.progress && typeof data.progress === 'object') ? data.progress : {};
            if (cReset > M.resetAt) {
                M.resetAt = cReset;
                Object.keys(S.progress).forEach(function (q) { if (tsOf(S.progress[q]) <= cReset) { delete S.progress[q]; ch = true; } });
            } else if (M.resetAt > cReset) ahead = true;
            Object.keys(cDel).forEach(function (q) {
                var t = +cDel[q] || 0;
                if (t > (M.del[q] || 0)) M.del[q] = t;
                if (S.progress[q] && tsOf(S.progress[q]) <= t) { delete S.progress[q]; ch = true; }
            });
            Object.keys(M.del).forEach(function (q) { if ((+cDel[q] || 0) < M.del[q]) ahead = true; });
            Object.keys(cProg).forEach(function (q) {
                var p = cProg[q], a = tsOf(p);
                if (!p || typeof p !== 'object' || a <= M.resetAt || a <= (M.del[q] || 0)) return;
                if (!S.progress[q] || a > tsOf(S.progress[q])) { S.progress[q] = p; ch = true; }
            });
            Object.keys(S.progress).forEach(function (q) { if (!cProg[q] || tsOf(S.progress[q]) > tsOf(cProg[q])) ahead = true; });
            Object.keys(cBk).forEach(function (q) {
                var v = cBk[q] || [], t = +v[1] || 0, l = M.bk[q];
                if (!l || t > (+l[1] || 0)) {
                    M.bk[q] = [v[0] ? 1 : 0, t];
                    if (v[0] && !S.saved.has(q)) { S.saved.add(q); ch = true; }
                    if (!v[0] && S.saved.has(q)) { S.saved.delete(q); ch = true; }
                }
            });
            Object.keys(M.bk).forEach(function (q) { var c = cBk[q]; if (!c || (+M.bk[q][1] || 0) > (+c[1] || 0)) ahead = true; });
            if (Array.isArray(data.bookmarks)) data.bookmarks.forEach(function (q) { if (!M.bk[q] && !S.saved.has(q)) { S.saved.add(q); M.bk[q] = [1, 1]; ch = true; } });
            var cMk = data.mocks && typeof data.mocks === 'object' ? data.mocks : null;
            if (cMk) {
                var have = {}; S.mocks.forEach(function (m) { have[m.id] = 1; });
                Object.keys(cMk).forEach(function (mid) { var m = cMk[mid]; if (m && typeof m === 'object' && !have[mid]) { S.mocks.push(m); have[mid] = 1; ch = true; } });
                S.mocks.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
                if (S.mocks.length > 40) S.mocks = S.mocks.slice(0, 40);
            }
            if (!partial && S.mocks.some(function (m) { return !cMk || !cMk[m.id]; })) ahead = true;
            var cp = data.prefs && typeof data.prefs === 'object' ? data.prefs : null;
            if (cp && cp.v && (+cp.ts || 0) > A.prefsTs()) { A.adoptPrefs(cp.v, +cp.ts); if (cloudOn()) Sync.pushPrefs(); }
            if (ch) { S.persist(true); A.emit('remote', { course: course.id, qids: Object.keys(cProg).concat(Object.keys(cDel)) }); }
            else A.lsSet('t261_syncmeta_' + course.id + '_' + NS, M);
            if (!partial) {
                if (ahead) { S.full = true; S.schedule(); }
                else { S.full = false; S.lastPush = Date.now(); S.setStatus('synced'); }
            }
            return ch;
        };
        /* what changed here since the last send (everything, after a full compare) */
        S.patchSince = function (since) {
            var M = S.meta, p = {}, del = {}, bk = {}, mk = {}, n = 0;
            Object.keys(S.progress).forEach(function (q) { if (tsOf(S.progress[q]) >= since) { p[q] = S.progress[q]; n++; } });
            Object.keys(M.del).forEach(function (q) { if (M.del[q] >= since) { del[q] = M.del[q]; n++; } });
            Object.keys(M.bk).forEach(function (q) { if ((+M.bk[q][1] || 0) >= since) { bk[q] = M.bk[q]; n++; } });
            S.mocks.forEach(function (m) { if (!since || (S.newMocks && S.newMocks[m.id])) { mk[m.id] = m; n++; } });
            var meta = { del: del, bk: bk };
            if (M.resetAt && M.resetAt >= since) { meta.resetAt = M.resetAt; n++; }
            return n ? { progress: p, meta: meta, mocks: mk } : null;
        };
        var timer = 0, inFlight = false, again = false, fails = 0;
        S.schedule = function () { if (!cloudOn()) return; clearTimeout(timer); S.setStatus('syncing'); timer = setTimeout(S.push, 350); };
        S.push = function () {
            if (!cloudOn()) return;
            if (inFlight) { again = true; return; }
            var mark = Date.now(), sentMocks = S.newMocks, patch = S.patchSince(S.full ? 0 : S.lastPush);
            if (!patch) { S.setStatus('synced'); return; }
            inFlight = true; S.newMocks = null;
            Sync.send(docKey, patch).then(function () { fails = 0; S.full = false; S.lastPush = mark; S.setStatus('synced'); })
                .catch(function (e) {
                    if (sentMocks) S.newMocks = Object.assign(sentMocks, S.newMocks || {});
                    if (!cloudOn()) return;
                    S.setStatus('offline');
                    /* keep trying: 2 s, 4 s, 8 s ... up to a minute; coming back online retries at once */
                    if (e && e.status !== 413) { clearTimeout(timer); timer = setTimeout(S.push, Math.min(60000, 2000 * Math.pow(2, fails++))); }
                })
                .then(function () { inFlight = false; if (again) { again = false; S.push(); } });
        };
        A.stores[id] = S;
        /* one-time copy of what the old access-code profile kept online */
        if (OLD && !A.lsGet('t261_kvimp_' + course.id, 0) && (location.protocol === 'https:' && !LOCALHOST)) {
            fetch(KV_BASE + encodeURIComponent(k.cloud + OLD), { cache: 'no-store' }).then(function (r) { return r.status === 404 ? {} : (r.ok ? r.json() : null); })
                .then(function (d) { if (!d) return; A.lsSet('t261_kvimp_' + course.id, Date.now()); if (d.progress || d.meta) { delete d.prefs; S.merge(d, true); if (cloudOn()) { S.full = true; S.schedule(); } } })
                .catch(function () {});
        }
        return S;
    };

    /* ---------------- live sync ----------------
       One WebSocket per page to the account's room; every change made on
       another device arrives here within a moment, and changes made here are
       sent as small patches. While offline, changes wait in this browser. */
    var Sync = A.sync = { ws: null, state: 'off', cid: Math.random().toString(36).slice(2, 10), retry: 0, rt: 0, ping: 0 };
    function setState(s) { if (Sync.state !== s) { Sync.state = s; A.emit('syncstate', s); } }
    function api(method, path, body) {
        var a = A.account(), h = { 'Content-Type': 'application/json' };
        if (a) h.Authorization = 'Bearer ' + a.token;
        return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then(function (r) {
            return r.json().catch(function () { return {}; }).then(function (j) {
                if (r.ok) return j;
                var e = new Error((j && j.message) || 'Something went wrong. Try again.'); e.code = j && j.error; e.status = r.status;
                if (r.status === 401 && a && (e.code === 'expired' || e.code === 'auth')) lost(e.code);
                throw e;
            });
        }, function () { var e = new Error('No connection. Check your internet and try again.'); e.code = 'offline'; throw e; });
    }
    A.api = api;
    function allStores() { (A.COURSES || []).forEach(function (c) { A.store(c); }); }
    function lost(why) {
        if (!A.account()) return;
        Sync.stop(); setAccount(null);
        A.lsSet(NOTE_KEY, why === 'auth' ? 'signedout' : 'expired');
        A.toast(why === 'auth' ? 'Signed out of sync. Your progress stays on this device.' : 'Your sync account expired and was deleted. Your progress stays on this device.', 'cloud');
        if (A.render && A.route && A.route.page === 'home') A.render();
    }
    function updateAccount(acc) { var a = A.account(); if (a && acc) setAccount(Object.assign({}, a, acc)); }
    Sync.send = function (key, patch) { return api('POST', '/v1/doc/' + key, { patch: patch, cid: Sync.cid }); };
    var prefTimer = 0;
    Sync.pushPrefs = function () {
        if (!cloudOn()) return;
        clearTimeout(prefTimer);
        prefTimer = setTimeout(function () { Sync.send('prefs', { prefs: { v: A.syncedPrefs(), ts: A.prefsTs() } }).catch(function () { Sync.prefsDirty = true; }); }, 300);
    };
    /* full compare with the account's copy: on sign-in, on load and after a reconnect */
    Sync.resync = function () {
        if (!cloudOn()) return Promise.resolve();
        allStores();
        setState(Sync.ws && Sync.ws.readyState === 1 ? 'live' : 'syncing');
        return api('GET', '/v1/state').then(function (j) {
            if (!A.account()) return;
            updateAccount(j.account);
            var docs = j.docs || {};
            (A.COURSES || []).forEach(function (c) { var S = A.store(c), d = docs[S.docKey]; S.merge(d ? d.doc : {}, false); });
            var pd = docs.prefs && docs.prefs.doc && docs.prefs.doc.prefs, lpt = A.prefsTs();
            if (pd && pd.v && (+pd.ts || 0) > lpt) A.adoptPrefs(pd.v, +pd.ts);
            else if (lpt && (!pd || lpt > (+pd.ts || 0) || Sync.prefsDirty)) { Sync.prefsDirty = false; Sync.pushPrefs(); }
            Sync.synced = Date.now();
            setState(Sync.ws && Sync.ws.readyState === 1 ? 'live' : 'syncing');
            A.emit('progress');
        }).catch(function (e) { if (A.account()) setState('offline'); throw e; });
    };
    Sync.connect = function () {
        if (!cloudOn() || Sync.ws || typeof WebSocket === 'undefined') return;
        clearTimeout(Sync.rt);
        var ws;
        try { ws = new WebSocket(API.replace(/^http/, 'ws') + '/v1/live?token=' + encodeURIComponent(A.account().token) + '&cid=' + Sync.cid); } catch (e) { return; }
        Sync.ws = ws;
        var opened = false;
        ws.onopen = function () {
            opened = true; Sync.retry = 0; setState('live');
            clearInterval(Sync.ping); Sync.ping = setInterval(function () { try { ws.send('ping'); } catch (e) {} }, 25000);
            if (Sync.missed) { Sync.missed = false; Sync.resync().catch(function () {}); }
            /* anything that failed to send while offline goes now */
            Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; if (S.status === 'offline') S.schedule(); });
        };
        ws.onmessage = function (e) {
            if (e.data === 'pong') return;
            var m; try { m = JSON.parse(e.data); } catch (x) { return; }
            if (m.t === 'patch') {
                if (m.k === 'prefs') { var p = m.patch && m.patch.prefs; if (p && p.v && (+p.ts || 0) > A.prefsTs()) A.adoptPrefs(p.v, +p.ts); return; }
                var c = (A.COURSES || []).filter(function (x) { return x.id.toLowerCase() === m.k; })[0];
                if (c) A.store(c).merge(m.patch, true);
            } else if (m.t === 'account') updateAccount(m.account);
            else if (m.t === 'gone' || m.t === 'auth') lost(m.t === 'gone' ? 'expired' : 'auth');
        };
        ws.onclose = function () {
            clearInterval(Sync.ping);
            if (Sync.ws === ws) Sync.ws = null;
            if (!cloudOn()) return;
            setState('offline'); Sync.missed = true;
            var wait = [1, 2, 4, 8, 15, 30][Math.min(Sync.retry++, 5)] * 1000;
            if (!opened && Sync.retry > 6) wait = 60000;
            if (!doc.hidden) Sync.rt = setTimeout(Sync.connect, wait);
        };
    };
    Sync.start = function () {
        if (!cloudOn()) { setState('off'); return; }
        Sync.resync().catch(function () {});
        Sync.connect();
    };
    Sync.stop = function () {
        clearTimeout(Sync.rt); clearInterval(Sync.ping);
        var ws = Sync.ws; Sync.ws = null;
        if (ws) { ws.onclose = null; try { ws.close(1000, 'bye'); } catch (e) {} }
        Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; S.full = true; S.lastPush = 0; S.setStatus('this device'); });
        setState('off');
    };
    function wake() {
        if (!cloudOn()) return;
        if (!Sync.ws) { Sync.retry = 0; Sync.missed = false; Sync.resync().catch(function () {}); Sync.connect(); }
        Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; if (S.status === 'offline') S.push(); });
        if (Sync.prefsDirty) { Sync.prefsDirty = false; Sync.pushPrefs(); }
    }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') wake(); });
    window.addEventListener('online', wake);
    /* the same account signed in or out in another tab of this browser */
    window.addEventListener('storage', function (e) {
        if (e.key !== ACCT_KEY) return;
        if (A.account()) { if (!Sync.ws) Sync.start(); } else Sync.stop();
        A.emit('account');
    });

    /* ---------------- sign up, sign in, extend ---------------- */
    var USER_RE = /^[a-z0-9][a-z0-9._-]{2,23}$/;
    A.checkUser = function (u) { return USER_RE.test(String(u || '').trim().toLowerCase()); };
    /* the password is stretched here (PBKDF2, 150k rounds) and never leaves the browser */
    function stretch(u, pw) {
        var te = new TextEncoder();
        if (!window.crypto || !crypto.subtle) return Promise.reject(new Error('This browser cannot create accounts. Update it and try again.'));
        return crypto.subtle.importKey('raw', te.encode(pw), 'PBKDF2', false, ['deriveBits']).then(function (key) {
            return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('term261|' + u), iterations: 150000 }, key, 256);
        }).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return (x < 16 ? '0' : '') + x.toString(16); }).join(''); });
    }
    function adopt(j) {
        setAccount(Object.assign({ token: j.token }, j.account));
        A.lsSet(NOTE_KEY, '');
        Object.keys(A.stores).forEach(function (id) { A.stores[id].full = true; });
        Sync.start();
        return j.account;
    }
    A.signup = function (u, pw, weeks) {
        u = String(u || '').trim().toLowerCase();
        return stretch(u, pw).then(function (key) { return api('POST', '/v1/signup', { username: u, key: key, weeks: weeks }); }).then(adopt);
    };
    A.login = function (u, pw) {
        u = String(u || '').trim().toLowerCase();
        return stretch(u, pw).then(function (key) { return api('POST', '/v1/login', { username: u, key: key }); }).then(adopt);
    };
    A.logout = function () { var p = api('POST', '/v1/logout').catch(function () {}); Sync.stop(); setAccount(null); return p; };
    A.extendAccount = function (weeks) { return api('POST', '/v1/extend', { weeks: weeks }).then(function (j) { updateAccount(j.account); return j.account; }); };
    A.deleteAccount = function () { return api('DELETE', '/v1/account').then(function () { Sync.stop(); setAccount(null); }); };
    A.acctNote = function (v) { if (v !== undefined) A.lsSet(NOTE_KEY, v); return A.lsGet(NOTE_KEY, ''); };
    /* days until expiry, and whether extending is open */
    A.acctTime = function (a) {
        a = a || A.account(); if (!a) return null;
        var now = Date.now(), left = a.expiresAt - now;
        return { left: left, days: Math.max(0, Math.ceil(left / 864e5)), canExtend: now >= a.extendFrom, from: a.extendFrom };
    };

    /* ---------------- backup file ---------------- */
    A.exportProgress = function () {
        allStores();
        var out = { app: 't261', version: 1, exported: Date.now(), prefs: { v: A.syncedPrefs(), ts: A.prefsTs() }, courses: {} };
        A.COURSES.forEach(function (c) { var S = A.store(c); out.courses[c.id] = { progress: S.progress, saved: Array.from(S.saved), meta: S.meta, mocks: S.mocks }; });
        var d = new Date(), name = 't261-progress-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.json';
        var url = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
        var a = doc.createElement('a'); a.href = url; a.download = name; doc.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        return name;
    };
    A.importProgress = function (file) {
        return file.text().then(function (t) {
            var d = JSON.parse(t);
            if (!d || d.app !== 't261' || !d.courses) throw new Error('That file is not a 261 progress backup.');
            allStores();
            var n = 0;
            A.COURSES.forEach(function (c) {
                var x = d.courses[c.id]; if (!x) return;
                var S = A.store(c), before = Object.keys(S.progress).length, mk = {};
                (x.mocks || []).forEach(function (m) { if (m && m.id != null) mk[m.id] = m; });
                (x.mocks || []).forEach(function (m) { if (m && m.id != null && !S.mocks.some(function (y) { return y.id === m.id; })) { S.newMocks = S.newMocks || {}; S.newMocks[m.id] = 1; } });
                S.merge({ progress: x.progress || {}, meta: x.meta || {}, bookmarks: x.saved || [], mocks: mk }, true);
                if (cloudOn()) { S.full = true; S.schedule(); }
                n += Math.max(0, Object.keys(S.progress).length - before);
            });
            if (d.prefs && d.prefs.v && (+d.prefs.ts || 0) > A.prefsTs()) A.adoptPrefs(d.prefs.v, +d.prefs.ts);
            A.emit('progress');
            return n;
        });
    };

    /* ---------------- maths ---------------- */
    var katexP = null;
    A.katex = function () {
        if (window.renderMathInElement) return Promise.resolve(true);
        if (!katexP) {
            var l = doc.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css'; doc.head.appendChild(l);
            katexP = A.load('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js')
                .then(function () { return A.load('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js'); })
                .then(function () { return true; }).catch(function () { katexP = null; return false; });
        }
        return katexP;
    };
    var MATH_RE = /\$|\\\(|\\\[/;
    A.typeset = function (node) {
        if (!node || !MATH_RE.test(node.textContent || '')) return;
        A.katex().then(function (ok) {
            if (!ok || !node.isConnected) return;
            try {
                window.renderMathInElement(node, {
                    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }],
                    throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'], ignoredClasses: ['no-math']
                });
            } catch (e) {}
        });
    };

    /* long lists (the print preview): only what is near the screen is typeset; the rest waits */
    var KX_OPTS = function () { return { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'], ignoredClasses: ['no-math'] }; };
    A.typesetLazy = function (box, sel) {
        if (!box) return;
        if (box._io) box._io.disconnect();
        var items = A.$$(sel, box).filter(function (n) { return MATH_RE.test(n.textContent || ''); });
        if (items.length < 24 || !('IntersectionObserver' in window)) { A.typeset(box); return; }
        var io = box._io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting && !e.target.dataset.tx) { io.unobserve(e.target); e.target.dataset.tx = '1'; A.typeset(e.target); } });
        }, { rootMargin: '900px 0px' });
        items.forEach(function (n) { io.observe(n); });
    };
    A.typesetAll = function (box, sel) {
        if (!box || !MATH_RE.test(box.textContent || '')) return Promise.resolve();
        return A.katex().then(function (ok) {
            if (!ok) return;
            if (box._io) { box._io.disconnect(); box._io = null; }
            A.$$(sel, box).forEach(function (n) { if (!n.dataset.tx && MATH_RE.test(n.textContent || '')) { n.dataset.tx = '1'; try { window.renderMathInElement(n, KX_OPTS()); } catch (e) {} } });
        });
    };

    /* ---------------- toasts ---------------- */
    var toastBox;
    A.toast = function (msg, ic) {
        if (!toastBox) { toastBox = A.el('<div class="toasts" role="status" aria-live="polite"></div>'); doc.body.appendChild(toastBox); }
        var t = A.el('<div class="toast">' + (ic ? A.icon(ic) : '') + '<span>' + A.esc(msg) + '</span></div>');
        toastBox.appendChild(t);
        while (toastBox.children.length > 3) toastBox.removeChild(toastBox.firstChild);
        setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 260); }, 1900);
    };

    /* ---------------- layers (panel, modal, palette) with focus trap ---------------- */
    var stack = [];
    A.layerOpen = function () { return stack.length > 0; };
    A.openLayer = function (inner, opts) {
        opts = opts || {};
        var L = A.el('<div class="layer open" role="dialog" aria-modal="true"' + (opts.label ? ' aria-label="' + A.esc(opts.label) + '"' : '') + '><div class="scrim"></div>' + inner + '</div>');
        doc.body.appendChild(L);
        var rec = { el: L, prev: doc.activeElement, onClose: opts.onClose };
        stack.push(rec);
        root.classList.add('locked');
        L.querySelector('.scrim').addEventListener('click', function () { A.closeLayer(); });
        L.addEventListener('click', function (e) {
            if (e.target.closest('[data-close]')) A.closeLayer();
            else if (e.target.classList.contains('modal-wrap') || e.target.classList.contains('pal-wrap')) A.closeLayer();
        });
        L.addEventListener('keydown', function (e) {
            if (e.key !== 'Tab') return;
            var f = A.$$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', L).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
            if (!f.length) return;
            if (e.shiftKey && doc.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && doc.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        });
        setTimeout(function () { var t = opts.focus ? L.querySelector(opts.focus) : L.querySelector('input, button:not([data-close]), [href]'); if (t) t.focus({ preventScroll: true }); }, 40);
        return L;
    };
    A.closeLayer = function () {
        var rec = stack.pop(); if (!rec) return;
        rec.el.classList.add('closing');
        setTimeout(function () { rec.el.remove(); }, 230);
        if (!stack.length) root.classList.remove('locked');
        if (rec.onClose) rec.onClose();
        if (rec.prev && rec.prev.focus && rec.prev.isConnected) try { rec.prev.focus({ preventScroll: true }); } catch (e) {}
    };
    A.confirm = function (title, text, okLabel, danger) {
        return new Promise(function (res) {
            var done = false;
            var L = A.openLayer('<div class="modal-wrap"><div class="modal"><h2>' + A.esc(title) + '</h2><p>' + A.esc(text) + '</p><div class="acts"><button class="btn ghost" data-close>Cancel</button><button class="btn ' + (danger ? 'danger' : 'primary') + '" data-ok>' + A.esc(okLabel || 'OK') + '</button></div></div></div>',
                { focus: '[data-ok]', onClose: function () { if (!done) res(false); } });
            L.querySelector('[data-ok]').addEventListener('click', function () { done = true; res(true); A.closeLayer(); });
        });
    };

    /* ---------------- appearance panel ---------------- */
    A.openAppearance = function (opts) {
        var L = A.openLayer('<div class="panel"><div class="panel-head"><h2>Settings</h2><button class="btn icon ghost" data-close aria-label="Close">' + A.icon('close') + '</button></div><div class="panel-body" data-body></div></div>', { label: 'Settings' });
        var body = L.querySelector('[data-body]');
        function draw() {
            var p = A.prefs, cur = A.theme();
            var seg = function (key, opts) {
                return '<div class="seg small" role="group">' + opts.map(function (o) { return '<button type="button" data-set="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (String(p[key]) === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
            };
            body.innerHTML =
                '<div class="psec"><div class="lbl">Style</div><div class="styles">' + Object.keys(STYLES).map(function (s) {
                    return '<button type="button" class="style-card" data-style="' + s + '" aria-pressed="' + (p.style === s) + '"><span class="pv pv-' + s + '">' + (s === 'paper' ? 'Aa' : '') + '</span>' + STYLES[s].label + '</button>';
                }).join('') + '</div></div>' +
                '<div class="psec"><div class="lbl">Theme</div><div class="themes">' + STYLES[p.style].themes.map(function (t) {
                    return '<button type="button" class="theme-row" data-theme="' + t + '" aria-pressed="' + (cur === t) + '">' + A.icon('check', 'ck') + STYLES[p.style].label + ' ' + THEMES[t].label +
                        '<span class="dots">' + THEMES[t].dots.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span></button>';
                }).join('') + '</div>' +
                '<div class="row-set" style="margin-top:8px"><span>Match my device<small>Switch between the light and dark theme of this style with your system setting.</small></span><button type="button" class="switch" role="switch" data-auto aria-checked="' + p.auto + '" aria-label="Match my device"></button></div></div>' +
                '<div class="psec"><div class="lbl">Text size</div>' + seg('size', [['s', 'Small'], ['m', 'Default'], ['l', 'Large'], ['xl', 'Larger']]) + '</div>' +
                '<div class="psec"><div class="lbl">Motion</div>' + seg('motion', [['full', 'Full'], ['reduced', 'Reduced'], ['off', 'Off']]) + '<p class="muted" style="font-size:12.5px;margin:8px 0 0">Full keeps the slow background light and every transition. Off stops all animation.</p></div>' +
                '<div class="psec"><div class="lbl">Background effects</div>' + seg('effects', [['on', 'On'], ['off', 'Off']]) + '<p class="muted" style="font-size:12.5px;margin:8px 0 0">Off removes the floating light and the frosted glass. Use it on slower devices.</p></div>' +
                '<div class="psec"><div class="lbl">Practice answers</div>' + seg('reveal', [['check', 'When I press Check'], ['instant', 'Right after I pick']]) + '<p class="muted" style="font-size:12.5px;margin:8px 0 0">With Check, you can change your pick until you check it, and the solution stays hidden until then.</p></div>' +
                '<div class="psec" id="set-courses"><div class="lbl">Courses</div><div class="corder">' + A.COURSES.map(function (c, i) {
                    var hid = (p.hidden || []).indexOf(c.id) >= 0;
                    return '<div class="corder-row' + (hid ? ' off' : '') + '" data-c="' + c.id + '"><span class="corder-n">' + (i + 1) + '</span><span class="corder-t"><b>' + A.esc(c.code) + '</b><small>' + A.esc(c.name) + '</small></span>' +
                        '<button type="button" class="btn icon ghost sm" data-mv="-1" aria-label="Move ' + A.esc(c.code) + ' up"' + (i ? '' : ' disabled') + '>' + A.icon('up') + '</button>' +
                        '<button type="button" class="btn icon ghost sm" data-mv="1" aria-label="Move ' + A.esc(c.code) + ' down"' + (i < A.COURSES.length - 1 ? '' : ' disabled') + '>' + A.icon('down') + '</button>' +
                        '<button type="button" class="btn icon ghost sm" data-hide aria-pressed="' + hid + '" aria-label="' + (hid ? 'Show ' : 'Hide ') + A.esc(c.code) + '" title="' + (hid ? 'Hidden from home and sidebar' : 'Hide from home and sidebar') + '">' + A.icon(hid ? 'eyeoff' : 'eye') + '</button></div>';
                }).join('') + '</div><p class="muted" style="font-size:12.5px;margin:8px 0 0">The order sets the home page, the sidebar and Alt 1 to 5. Hidden courses stay reachable from search.</p>' +
                ((p.order || []).length || (p.hidden || []).length ? '<button type="button" class="btn sm ghost" data-corder-reset style="margin-top:8px">' + A.icon('reset') + 'Default order</button>' : '') + '</div>';
        }
        draw();
        if (opts && opts.section) setTimeout(function () { var t = body.querySelector('#' + opts.section); if (t) t.scrollIntoView({ block: 'start' }); }, 60);
        body.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.style) { A.prefs.style = b.dataset.style; A.savePrefs(); }
            else if (b.dataset.theme) { A.setTheme(b.dataset.theme); }
            else if (b.hasAttribute('data-auto')) { A.prefs.auto = !A.prefs.auto; A.savePrefs(); }
            else if (b.dataset.set) { A.prefs[b.dataset.set] = b.dataset.v; A.savePrefs(); }
            else if (b.dataset.mv || b.hasAttribute('data-hide')) {
                var id = b.closest('[data-c]').dataset.c;
                if (b.dataset.mv) {
                    var ord = A.COURSES.map(function (c) { return c.id; }), i = ord.indexOf(id), j = i + (+b.dataset.mv);
                    if (j < 0 || j >= ord.length) return;
                    ord.splice(i, 1); ord.splice(j, 0, id); A.prefs.order = ord;
                } else {
                    var hid = (A.prefs.hidden || []).slice(), k = hid.indexOf(id);
                    if (k >= 0) hid.splice(k, 1); else if (hid.length < A.COURSES.length - 1) hid.push(id); else { A.toast('Keep at least one course on the home page'); return; }
                    A.prefs.hidden = hid;
                }
                A.savePrefs();
                draw();
                var row = body.querySelector('[data-c="' + id + '"] [data-' + (b.dataset.mv ? 'mv="' + b.dataset.mv + '"' : 'hide') + ']');
                if (row && !row.disabled) row.focus(); else { var r2 = body.querySelector('[data-c="' + id + '"] button:not([disabled])'); if (r2) r2.focus(); }
                return;
            }
            else if (b.hasAttribute('data-corder-reset')) { A.prefs.order = []; A.prefs.hidden = []; A.savePrefs(); }
            draw();
        });
    };

    /* ---------------- shortcut sheet ---------------- */
    A.SHORTCUTS = [
        ['Everywhere', [[[A.mod, 'K'], 'Search and commands (also /)'], [['?'], 'This list'], [['Esc'], 'Close or go back'], [['Alt', '1–5'], 'Open a course'], [['Alt', '0'], 'All courses'],
            [['\\'], 'Hide or show the sidebar'], [['Shift', 'D'], 'Light or dark'], [['Shift', 'T'], 'Appearance'], [['G', 'O / P / M / R / N'], 'Go to Overview, Practice, Mock exam, Print or Notes']]],
        ['Notes', [[['[', ']'], 'Previous or next chapter'], [['C'], 'Chapter list'], [['J', 'K'], 'Next or previous heading']]],
        ['Practice', [[['J', 'K'], 'Next or previous question (also arrows)'], [['A–E'], 'Choose an option (or 1–5)'], [['Space'], 'Show or hide the solution'], [['S'], 'Save the question'],
            [['R'], 'Reset the question'], [['F'], 'Focus mode'], [['M'], 'Question map'], [['X'], 'Shuffle or exam order'], [['L'], 'One at a time or list'], [['/'], 'Search questions']]],
        ['Mock exam', [[['J', 'K'], 'Next or previous'], [['A–E'], 'Answer'], [['X'], 'Flag for review'], [['P'], 'Pause or resume']]]
    ];
    A.openKeys = function () {
        A.openLayer('<div class="panel"><div class="panel-head"><h2>Keyboard shortcuts</h2><button class="btn icon ghost" data-close aria-label="Close">' + A.icon('close') + '</button></div><div class="panel-body">' +
            A.SHORTCUTS.map(function (g) {
                return '<div class="psec"><div class="lbl">' + g[0] + '</div><div class="keys">' + g[1].map(function (r) {
                    return '<div class="key-row"><span>' + A.esc(r[1]) + '</span><span class="kk">' + r[0].map(function (k) { return '<span class="kbd">' + A.esc(k) + '</span>'; }).join('') + '</span></div>';
                }).join('') + '</div></div>';
            }).join('') + '<p class="muted" style="font-size:12.5px;margin-top:20px">Shortcuts pause while you type in a field.</p></div></div>', { label: 'Keyboard shortcuts' });
    };

    /* ---------------- account panel ---------------- */
    A.fmtWhen = function (t) {
        var d = new Date(t);
        return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    };
    A.leftText = function (t) {
        if (t.left <= 0) return 'Expired';
        if (t.left < 36e5) return 'Less than an hour left';
        if (t.left < 864e5) return Math.ceil(t.left / 36e5) + ' hours left';
        return t.days + ' days left';
    };
    var STATE_TXT = { live: 'Live: changes reach your other devices right away', syncing: 'Syncing', offline: 'Offline: changes stay here and sync when you are back', off: 'Not syncing' };
    A.syncText = function () { return STATE_TXT[Sync.state] || ''; };
    var WEEKS = [1, 2, 3, 4];
    A.openProfile = A.openAccount = function (opts) {
        opts = opts || {};
        var mode = opts.mode || 'new', weeks = 2, extW = 1, busy = false;
        var L = A.openLayer('<div class="panel"><div class="panel-head"><h2>Account</h2><button class="btn icon ghost" data-close aria-label="Close">' + A.icon('close') + '</button></div><div class="panel-body" data-body></div></div>',
            { label: 'Account', onClose: function () { A.off('syncstate', live); A.off('account', live); } });
        var body = L.querySelector('[data-body]');
        function wk(n) { return n + (n > 1 ? ' weeks' : ' week'); }
        function seg(attr, cur) { return '<div class="seg small acct-weeks" role="group">' + WEEKS.map(function (n) { return '<button type="button" data-' + attr + '="' + n + '" aria-pressed="' + (n === cur) + '">' + wk(n) + '</button>'; }).join('') + '</div>'; }
        function draw() {
            var a = A.account(), c = A.route && A.route.course, h = '';
            if (a) {
                var t = A.acctTime(a), total = Math.max(1, a.expiresAt - a.createdAt), frac = Math.max(0, Math.min(1, t.left / total));
                h += '<div class="acct-card"><div class="mark acct-av">' + A.esc(a.username.slice(0, 2).toUpperCase()) + '</div><div class="acct-id"><b>' + A.esc(a.username) + '</b>' +
                    '<span class="acct-st" data-state="' + Sync.state + '"><i></i>' + A.esc(A.syncText()) + '</span></div></div>' +
                    '<div class="psec"><div class="lbl">Account time</div><div class="acct-exp' + (t.canExtend ? ' soon' : '') + '">' +
                    '<div class="acct-exp-top"><b>' + A.leftText(t) + '</b><span>Ends ' + A.esc(A.fmtWhen(a.expiresAt)) + '</span></div>' +
                    '<div class="acct-bar"><i style="width:' + (frac * 100).toFixed(1) + '%"></i></div>' +
                    (t.canExtend
                        ? '<p>Extend it now, or the account and its synced copy are deleted the moment it ends. Your progress stays on each device.</p>' + seg('extw', extW) +
                          '<button type="button" class="btn primary" data-extend style="margin-top:12px">' + A.icon('clock') + 'Extend by ' + wk(extW) + '</button>'
                        : '<p>You can extend it from ' + A.esc(A.fmtWhen(t.from)) + ', in its last 3 days. If it is not extended, it is deleted when it ends. Your progress stays on each device.</p>') +
                    '</div></div>' +
                    '<div class="acct-acts"><button type="button" class="btn" data-sync>' + A.icon('cloud') + 'Sync now</button><button type="button" class="btn" data-out>' + A.icon('lock') + 'Sign out on this device</button></div>';
            } else {
                if (A.acctNote() === 'expired') h += '<div class="acct-note">' + A.icon('clock') + '<span>Your sync account expired and was deleted. Your progress is still on this device. Create a new account to sync again.</span></div>';
                h += '<div class="acct-intro">' + A.icon('cloud') + '<div><b>Sync across your devices</b><p>Everything works without an account, and your progress is saved in this browser. A free account keeps it in step, live, on your phone, laptop and any other device.</p></div></div>' +
                    '<div class="seg small acct-tabs" role="group"><button type="button" data-mode="new" aria-pressed="' + (mode === 'new') + '">Create account</button><button type="button" data-mode="in" aria-pressed="' + (mode === 'in') + '">Sign in</button></div>' +
                    '<form class="acct-form" novalidate>' +
                    '<label class="fld"><span>Username</span><input class="input" name="u" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="24" placeholder="for example sara.k" required></label>' +
                    '<label class="fld"><span>Password</span><span class="pw"><input class="input" name="p" type="password" autocomplete="' + (mode === 'new' ? 'new-password' : 'current-password') + '" minlength="8" placeholder="' + (mode === 'new' ? 'At least 8 characters' : 'Your password') + '" required>' +
                    '<button type="button" class="btn icon ghost sm" data-pwshow aria-label="Show password">' + A.icon('eye') + '</button></span></label>' +
                    (mode === 'new' ? '<div class="fld"><span>Keep it for</span>' + seg('weeks', weeks) + '<small>You can extend it in its last 3 days. If you do not, the account and its synced copy are deleted the moment it ends. Your progress stays on each device.</small></div>' : '') +
                    '<p class="form-err" role="alert" hidden></p>' +
                    '<button class="btn primary acct-go" type="submit">' + (mode === 'new' ? 'Create account' : 'Sign in') + '</button>' +
                    '<p class="muted acct-fine">No email needed. There is no password reset, so keep your password somewhere safe.</p></form>';
            }
            if (c) h += '<div class="psec"><div class="lbl">' + A.esc(c.code) + ' progress</div><p class="muted acct-p">Clears your answers in this course' + (a ? ' on every device' : '') + '. Saved questions and mock results stay.</p><button type="button" class="btn" data-resetc>' + A.icon('reset') + 'Reset ' + A.esc(c.code) + ' answers</button></div>';
            h += '<div class="psec"><div class="lbl">Backup</div><p class="muted acct-p">A file with every answer, saved question and mock result in all courses. Restoring adds it to what is already here.</p>' +
                '<div class="acct-acts"><button type="button" class="btn" data-export>' + A.icon('down') + 'Download backup</button><button type="button" class="btn" data-import>' + A.icon('up') + 'Restore from file</button></div><input type="file" accept="application/json,.json" data-file hidden></div>';
            if (a) h += '<div class="psec"><div class="lbl">Delete</div><p class="muted acct-p">Deletes the account and its synced copy right away. Your progress stays on this device.</p><button type="button" class="btn danger" data-del>' + A.icon('x') + 'Delete account now</button></div>';
            var keep = {}, f0 = body.querySelector('.acct-form');
            if (f0) { keep.u = f0.u.value; keep.p = f0.p.value; }
            body.innerHTML = h;
            var f = body.querySelector('.acct-form');
            if (f) { if (keep.u) f.u.value = keep.u; if (keep.p) f.p.value = keep.p; f.addEventListener('submit', submit); }
        }
        function live() { if (!busy && A.account()) { var st = body.querySelector('.acct-st'); if (st && !body.contains(document.activeElement)) draw(); else if (st) { st.dataset.state = Sync.state; st.lastChild.textContent = A.syncText(); } } else if (!A.account() && body.querySelector('.acct-card')) draw(); }
        A.on('syncstate', live); A.on('account', live);
        function fail(f, msg) {
            var e = f.querySelector('.form-err'); e.textContent = msg; e.hidden = false;
            f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
        }
        function submit(e) {
            e.preventDefault();
            var f = e.target, u = f.u.value.trim().toLowerCase(), p = f.p.value, btn = f.querySelector('.acct-go');
            if (busy) return;
            if (!A.checkUser(u)) return fail(f, 'Pick a username of 3 to 24 letters, numbers, dots, dashes or underscores.');
            if (p.length < 8) return fail(f, 'Use a password of at least 8 characters.');
            busy = true; btn.disabled = true; btn.textContent = mode === 'new' ? 'Creating your account' : 'Signing in';
            (mode === 'new' ? A.signup(u, p, weeks) : A.login(u, p)).then(function () {
                busy = false; draw();
                A.toast(mode === 'new' ? 'Account created. Sync is on.' : 'Signed in. Sync is on.', 'check');
                if (A.render && A.route && A.route.page === 'home') A.render();
            }, function (err) {
                busy = false; btn.disabled = false; btn.textContent = mode === 'new' ? 'Create account' : 'Sign in';
                fail(f, err.message || 'Something went wrong. Try again.');
            });
        }
        body.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b || b.disabled) return;
            var c = A.route && A.route.course;
            if (b.dataset.mode) { mode = b.dataset.mode; draw(); var u = body.querySelector('input[name="u"]'); if (u) u.focus(); }
            else if (b.dataset.weeks) { weeks = +b.dataset.weeks; A.$$('[data-weeks]', body).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
            else if (b.dataset.extw) { extW = +b.dataset.extw; draw(); }
            else if (b.hasAttribute('data-pwshow')) { var pi = b.parentNode.querySelector('input'), show = pi.type === 'password'; pi.type = show ? 'text' : 'password'; b.innerHTML = A.icon(show ? 'eyeoff' : 'eye'); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); }
            else if (b.hasAttribute('data-extend')) {
                busy = true; b.disabled = true;
                A.extendAccount(extW).then(function (acc) { busy = false; draw(); A.toast('Extended. It now ends ' + A.fmtWhen(acc.expiresAt), 'check'); if (A.route && A.route.page === 'home') A.render(); },
                    function (err) { busy = false; b.disabled = false; A.toast(err.message); draw(); });
            }
            else if (b.hasAttribute('data-sync')) { b.disabled = true; Sync.resync().then(function () { A.toast('Synced', 'cloud'); }, function (err) { A.toast(err.message || 'Could not sync'); }).then(function () { b.disabled = false; }); }
            else if (b.hasAttribute('data-out')) { A.logout(); draw(); A.toast('Signed out. Your progress stays on this device.'); if (A.route && A.route.page === 'home') A.render(); }
            else if (b.hasAttribute('data-del')) {
                A.confirm('Delete your account now?', 'The account and its synced copy are deleted right away. Your progress stays on this device. This cannot be undone.', 'Delete account', true).then(function (ok) {
                    if (!ok) return;
                    A.deleteAccount().then(function () { draw(); A.toast('Account deleted. Your progress stays on this device.'); if (A.route && A.route.page === 'home') A.render(); }, function (err) { A.toast(err.message); });
                });
            }
            else if (b.hasAttribute('data-resetc') && c) {
                A.confirm('Reset ' + c.code + ' answers?', 'Every answer in this course is cleared' + (A.account() ? ' here and on your other devices' : '') + '. This cannot be undone.', 'Reset answers', true).then(function (ok) {
                    if (!ok) return; A.store(c).clearAll(); A.closeLayer(); A.toast(c.code + ' answers reset', 'reset'); A.render();
                });
            }
            else if (b.hasAttribute('data-export')) { A.toast('Saved ' + A.exportProgress(), 'down'); }
            else if (b.hasAttribute('data-import')) body.querySelector('[data-file]').click();
        });
        body.addEventListener('change', function (e) {
            if (!e.target.matches('[data-file]') || !e.target.files[0]) return;
            A.importProgress(e.target.files[0]).then(function (n) { A.toast('Backup restored' + (n ? ': ' + n + ' answers added' : ''), 'check'); if (A.render) A.render(); }, function (err) { A.toast(err instanceof SyntaxError ? 'That file is not a 261 progress backup.' : err.message); });
            e.target.value = '';
        });
        draw();
        if (opts.focus !== false) setTimeout(function () { var u = body.querySelector('input[name="u"]'); if (u) u.focus({ preventScroll: true }); }, 60);
    };

    /* ---------------- command palette ---------------- */
    function score(q, s) {
        q = q.toLowerCase(); s = s.toLowerCase();
        if (!q) return 1;
        var i = s.indexOf(q); if (i === 0) return 100; if (i > 0) return 80 - Math.min(i, 40);
        var w = q.split(/\s+/).filter(Boolean);
        if (w.every(function (x) { return s.indexOf(x) >= 0; })) return 50;
        var j = 0; for (var k = 0; k < s.length && j < q.length; k++) if (s[k] === q[j]) j++;
        return j === q.length ? 20 : 0;
    }
    A.openPalette = function (seed) {
        var cmds = A.commands(), sel = 0, items = [];
        var L = A.openLayer('<div class="pal-wrap"><div class="pal" role="combobox" aria-expanded="true"><div class="pal-in">' + A.icon('search') + '<input type="text" placeholder="Jump to a course, page, section, question or setting" aria-label="Search" autocomplete="off" spellcheck="false"><span class="kbd">Esc</span></div><div class="pal-list" role="listbox"></div>' +
            '<div class="pal-foot"><span><span class="kbd">↑</span><span class="kbd">↓</span>move</span><span><span class="kbd">Enter</span>open</span><span><span class="kbd">?</span>all shortcuts</span></div></div></div>', { label: 'Search and commands', focus: 'input' });
        var inp = L.querySelector('input'), list = L.querySelector('.pal-list');
        if (seed) inp.value = seed;
        function draw() {
            var q = inp.value.trim();
            items = cmds.map(function (c) { return { c: c, s: c.dyn ? (q ? 1 : 0) : Math.max(score(q, c.label), score(q, (c.group || '') + ' ' + c.label) * .8) + (c.rank || 0) }; })
                .filter(function (x) { return x.s > 0; });
            if (q) items.sort(function (a, b) { return b.s - a.s; });
            items = items.slice(0, q ? 40 : 60).map(function (x) { return x.c; });
            sel = A.clamp(sel, 0, Math.max(0, items.length - 1));
            var html = '', g = null;
            items.forEach(function (c, i) {
                if (!q && c.group !== g) { g = c.group; html += '<div class="pal-group lbl">' + A.esc(g) + '</div>'; }
                var lab = c.dyn ? c.label + ' <small>“' + A.esc(q) + '”</small>' : A.esc(c.label) + (c.hint ? ' <small>' + A.esc(c.hint) + '</small>' : '');
                html += '<button type="button" role="option" class="pal-item" data-i="' + i + '"><span class="ic">' + A.icon(c.ic || 'arrow') + '</span><span class="lab">' + lab + '</span>' + (c.sub ? '<span class="sub">' + A.esc(c.sub) + '</span>' : (q ? '<span class="sub">' + A.esc(c.group) + '</span>' : '')) + '</button>';
            });
            list.innerHTML = html || '<div class="empty"><b>No matches</b>Try a course code, a section number or a word from a question.</div>';
            paint();
            A.typeset(list);
        }
        function paint() {
            A.$$('.pal-item', list).forEach(function (b, i) { b.classList.toggle('sel', i === sel); b.setAttribute('aria-selected', i === sel); });
            var it = list.querySelector('.pal-item.sel');
            if (it) { var t = it.offsetTop, b2 = t + it.offsetHeight; if (t < list.scrollTop + 8) list.scrollTop = t - 40; else if (b2 > list.scrollTop + list.clientHeight) list.scrollTop = b2 - list.clientHeight + 8; }
        }
        function run(i) { var c = items[i]; if (!c) return; var q = inp.value.trim(); A.closeLayer(); setTimeout(function () { c.run(q); }, 10); }
        inp.addEventListener('input', function () { sel = 0; draw(); });
        inp.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); paint(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
            else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
        });
        list.addEventListener('click', function (e) { var b = e.target.closest('.pal-item'); if (b) run(+b.dataset.i); });
        list.addEventListener('mousemove', function (e) { var b = e.target.closest('.pal-item'); if (b && +b.dataset.i !== sel) { sel = +b.dataset.i; paint(); } });
        draw();
    };

    /* ---------------- keyboard ---------------- */
    function typing(t) { return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable); }
    var gAt = 0;
    window.addEventListener('keydown', function (e) {
        var k = e.key, mod = e.ctrlKey || e.metaKey;
        if (mod && !e.altKey && (k === 'k' || k === 'K')) { e.preventDefault(); if (!A.layerOpen()) A.openPalette(); else if (A.$('.pal')) A.closeLayer(); return; }
        if (A.layerOpen()) { if (k === 'Escape') { e.preventDefault(); A.closeLayer(); } return; }
        if (typing(e.target)) { if (k === 'Escape') e.target.blur(); return; }
        if (e.altKey && !mod && /^Digit[0-5]$/.test(e.code)) {
            e.preventDefault(); var n = +e.code.slice(5);
            var vc = A.visibleCourses(); if (n > vc.length) return;
            A.go(n === 0 ? '#/' : '#/' + vc[n - 1].slug); return;
        }
        if (mod || e.altKey) return;
        if (A.view && A.view.keys && A.view.keys(e)) { e.preventDefault(); return; }
        if (k === '?') { e.preventDefault(); A.openKeys(); return; }
        if (k === '\\') { e.preventDefault(); A.toggleRail(); return; }
        if (k === '/') { e.preventDefault(); A.openPalette(); return; }
        if (e.shiftKey && (k === 'D' || k === 'd')) { e.preventDefault(); A.toggleDark(); return; }
        if (e.shiftKey && (k === 'T' || k === 't')) { e.preventDefault(); A.openAppearance(); return; }
        if (k === 'Escape') { if (root.classList.contains('focus')) { A.setFocus(false); return; } if (A.route.course && A.route.page !== 'overview') A.go('#/' + A.route.course.slug); return; }
        var lk = k.toLowerCase();
        if (lk === 'g' && !e.shiftKey) { gAt = Date.now(); return; }
        if (gAt && Date.now() - gAt < 1200 && A.route.course) {
            gAt = 0;
            var map = { o: 'overview', p: 'practice', m: 'mock', r: 'print', n: 'notes' };
            if (map[lk]) { e.preventDefault(); A.go('#/' + A.route.course.slug + (map[lk] === 'overview' ? '' : '/' + map[lk])); }
            return;
        }
    });

    /* ---------------- sidebar (rail) ---------------- */
    A.toggleRail = function (show) {
        if (typeof show !== 'boolean') show = A.prefs.rail === 'hide';
        A.prefs.rail = show ? 'show' : 'hide'; A.savePrefs(); A.applyPrefs();
        A.toast(show ? 'Sidebar shown' : 'Sidebar hidden. Press \\ to bring it back.', 'layers');
    };

    /* ---------------- focus mode ---------------- */
    A.setFocus = function (on) {
        root.classList.toggle('focus', on);
        try { sessionStorage.setItem('t261_focus', on ? '1' : ''); } catch (e) {}
        A.toast(on ? 'Focus mode. Press F or Esc to leave.' : 'Focus mode off', 'focus');
        A.emit('focus', on);
    };

    /* ---------------- router ---------------- */
    A.route = { course: null, page: 'home', params: {} };
    A.go = function (hash, replace) {
        if (location.hash === hash) { A.render(); return; }
        if (replace) { history.replaceState(null, '', hash); A.render(); } else location.hash = hash;
    };
    A.parse = function () {
        var h = (location.hash || '').replace(/^#\/?/, ''), qi = h.indexOf('?'), qs = qi >= 0 ? h.slice(qi + 1) : '';
        if (qi >= 0) h = h.slice(0, qi);
        var parts = h.split('/').filter(Boolean), params = {};
        qs.split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
        var c = parts[0] ? A.COURSES.filter(function (x) { return x.slug === parts[0].toLowerCase() || x.id.toLowerCase() === parts[0].toLowerCase(); })[0] : null;
        return { course: c || null, page: c ? (parts[1] || 'overview') : 'home', sub: parts[2] ? decodeURIComponent(parts[2]) : '', params: params, bad: !!parts[0] && !c };
    };
    A.setParams = function (p) {
        var base = location.hash.split('?')[0], qs = Object.keys(p).filter(function (k) { return p[k] !== '' && p[k] != null; }).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(p[k]); }).join('&');
        history.replaceState(null, '', base + (qs ? '?' + qs : ''));
        A.route.params = p;
    };
    window.addEventListener('hashchange', function () { A.render(); });
})();
