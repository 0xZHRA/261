/* =====================================================================
   Term 261 · core.js
   Shared runtime: preferences and themes, progress store (compatible
   with the classic pages' storage keys and cloud sync), router, layers,
   command palette, keyboard shortcuts and maths typesetting.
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
        Object.keys(A.stores || {}).forEach(function (id) { var S = A.stores[id]; if (S && S.schedule) S.schedule(); });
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

    /* ---------------- profile and access ---------------- */
    var PROFILES = ['pass', 'pine', 'full'];
    var AUTH_KEYS = ['term261_shared_auth', 'coe202_portal_device_auth', 'math201_device_auth', 'ee201_device_auth'];
    A.profile = function () {
        try {
            for (var i = 0; i < AUTH_KEYS.length; i++) {
                var v = (localStorage.getItem(AUTH_KEYS[i]) || '').trim().toLowerCase();
                if (PROFILES.indexOf(v) >= 0) return v;
            }
        } catch (e) {}
        return '';
    };
    A.hasAccess = function () { return !!A.profile(); };
    A.signIn = function (code) {
        var v = String(code || '').trim().toLowerCase();
        if (PROFILES.indexOf(v) < 0) return false;
        AUTH_KEYS.forEach(function (k) { try { localStorage.setItem(k, v); } catch (e) {} });
        A.stores = {};
        A.emit('profile');
        return true;
    };
    A.signOut = function () { AUTH_KEYS.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); A.stores = {}; A.emit('profile'); };

    /* ---------------- progress store (per course, per profile) ----------------
       Same keys and record shape as the classic pages, so answers, saved
       questions and cloud sync carry over in both directions. */
    var KV_BASE = 'https://kvdb.io/Vc3nLuNA8mMdWRX5VSH33j/';
    function cloudOn() {
        if (!A.hasAccess()) return false;   /* locked device: never read or write anyone's cloud progress */
        var h = (location.hostname || '').toLowerCase();
        if (location.protocol !== 'https:' && location.protocol !== 'http:') return false;
        if ((h === 'localhost' || h === '127.0.0.1' || h === '[::1]') && location.search.indexOf('cloudSync=1') < 0) return false;
        return true;
    }
    A.stores = {};
    A.store = function (course) {
        /* no key entered on this device: a private local-only guest store, never the PASS profile */
        var prof = A.profile() || 'guest';
        var id = course.id + ':' + prof;
        if (A.stores[id]) return A.stores[id];
        var k = course.keys;
        var S = {
            course: course, prof: prof,
            progress: A.lsGet(k.progress + prof, {}) || {},
            saved: new Set(A.lsGet(k.bookmarks + prof, []) || []),
            mocks: A.lsGet('t261_mocks_' + course.id + '_' + prof, []) || [],
            meta: (function (m) { m = m || {}; return { del: m.del || {}, bk: m.bk || {}, resetAt: +m.resetAt || 0 }; })(A.lsGet('t261_syncmeta_' + course.id + '_' + prof, null)),
            status: cloudOn() ? 'local' : 'local only'
        };
        if (prof === 'full' && !Object.keys(S.progress).length && course.questions) {
            course.questions.forEach(function (q) { if (q.answer) S.progress[q.id] = { selected: q.answer, correct: true, timestamp: Date.now() }; });
        }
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
        S.addMock = function (m) { S.mocks.unshift(m); S.mocks = S.mocks.slice(0, 40); A.lsSet('t261_mocks_' + course.id + '_' + prof, S.mocks); };
        S.persist = function (noSync) {
            A.lsSet(k.progress + prof, S.progress);
            A.lsSet(k.bookmarks + prof, Array.from(S.saved));
            A.lsSet('t261_syncmeta_' + course.id + '_' + prof, S.meta);
            A.emit('progress', course.id);
            if (!noSync) S.schedule();
        };
        var timer = 0, inFlight = false, again = false;
        S.schedule = function () { if (!cloudOn()) return; clearTimeout(timer); S.setStatus('syncing'); timer = setTimeout(S.push, 300); };
        S.setStatus = function (s) { S.status = s; A.emit('sync', S); };
        S.merge = function (data) {
            if (!data || typeof data !== 'object') return false;
            var ch = false, ahead = false, M = S.meta;
            var ts = function (r) { return +(r && (r.timestamp || r.ts)) || 0; };
            var cm = (data.meta && typeof data.meta === 'object') ? data.meta : {};
            var cDel = cm.del || {}, cBk = cm.bk || {}, cReset = +cm.resetAt || 0;
            var cProg = (data.progress && typeof data.progress === 'object') ? data.progress : {};
            if (cReset > M.resetAt) {
                M.resetAt = cReset;
                Object.keys(S.progress).forEach(function (q) { if (ts(S.progress[q]) <= cReset) { delete S.progress[q]; ch = true; } });
            } else if (M.resetAt > cReset) ahead = true;
            Object.keys(cDel).forEach(function (q) {
                var t = +cDel[q] || 0;
                if (t > (M.del[q] || 0)) M.del[q] = t;
                if (S.progress[q] && ts(S.progress[q]) <= t) { delete S.progress[q]; ch = true; }
            });
            Object.keys(M.del).forEach(function (q) { if ((+cDel[q] || 0) < M.del[q]) ahead = true; });
            Object.keys(cProg).forEach(function (q) {
                var p = cProg[q], a = ts(p);
                if (a <= M.resetAt || a <= (M.del[q] || 0)) return;
                if (!S.progress[q] || a > ts(S.progress[q])) { S.progress[q] = p; ch = true; }
            });
            Object.keys(S.progress).forEach(function (q) { if (!cProg[q] || ts(S.progress[q]) > ts(cProg[q])) ahead = true; });
            Object.keys(cBk).forEach(function (q) {
                var v = cBk[q] || [], t = +v[1] || 0, l = M.bk[q];
                if (!l || t > (+l[1] || 0)) {
                    M.bk[q] = [v[0] ? 1 : 0, t];
                    if (v[0] && !S.saved.has(q)) { S.saved.add(q); ch = true; }
                    if (!v[0] && S.saved.has(q)) { S.saved.delete(q); ch = true; }
                }
            });
            Object.keys(M.bk).forEach(function (q) { var c = cBk[q]; if (!c || (+M.bk[q][1] || 0) > (+c[1] || 0)) ahead = true; });
            if (Array.isArray(data.bookmarks)) data.bookmarks.forEach(function (q) { if (!M.bk[q] && !S.saved.has(q)) { S.saved.add(q); ch = true; } });
            var cp = data.prefs && typeof data.prefs === 'object' ? data.prefs : null, lpt = A.prefsTs();
            if (cp && cp.v && (+cp.ts || 0) > lpt) A.adoptPrefs(cp.v, +cp.ts);
            else if (lpt && (!cp || lpt > (+cp.ts || 0))) ahead = true;
            if (ch) S.persist(true);
            else A.lsSet('t261_syncmeta_' + course.id + '_' + prof, M);
            if (ahead && !inFlight) S.schedule();
            return ch;
        };
        S.pull = function (quiet) {
            if (!cloudOn() || inFlight) return Promise.resolve();
            if (!quiet) S.setStatus('syncing');
            return fetch(KV_BASE + encodeURIComponent(k.cloud + prof), { cache: 'no-store' }).then(function (r) {
                if (r.status === 404) { S.setStatus('synced'); return null; }
                if (!r.ok) throw new Error('sync'); return r.json();
            }).then(function (d) { if (d) S.merge(d); S.setStatus('synced'); }).catch(function () { S.setStatus('offline'); });
        };
        S.payload = function () {
            var old = A.lsGet(k.sim ? k.sim + prof : '', null);
            return { profile: prof, progress: S.progress, bookmarks: Array.from(S.saved), simLibrary: Array.isArray(old) ? old : [],
                meta: S.meta, prefs: { v: A.syncedPrefs(), ts: A.prefsTs() },
                totalQuestions: course.questions ? course.questions.length : 0, attempted: Object.keys(S.progress).length, updatedAt: Date.now() };
        };
        S.push = function () {
            if (!cloudOn()) return;
            if (inFlight) { again = true; return; }
            inFlight = true;
            var url = KV_BASE + encodeURIComponent(k.cloud + prof);
            fetch(url, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
                .then(function (d) { if (d) S.merge(d); return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S.payload()) }); })
                .then(function () { S.setStatus('synced'); }).catch(function () { S.setStatus('saved here'); })
                .then(function () { inFlight = false; if (again) { again = false; S.push(); } });
        };
        A.stores[id] = S;
        return S;
    };

    /* real-time sync: while the page is visible, check the cloud copy of every open course every 3.5 s */
    setInterval(function () {
        if (document.visibilityState !== 'visible' || !cloudOn()) return;
        var prof = A.profile();
        Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; if (S && S.prof === prof && S._pulled) S.pull(true); });
    }, 3500);
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState !== 'visible' || !cloudOn()) return;
        Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; if (S && S._pulled) S.pull(true); });
    });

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

    /* ---------------- profile panel ---------------- */
    A.openProfile = function () {
        var prof = A.profile();
        var S = A.route.course ? A.store(A.route.course) : null;
        A.openLayer('<div class="panel"><div class="panel-head"><h2>Profile</h2><button class="btn icon ghost" data-close aria-label="Close">' + A.icon('close') + '</button></div><div class="panel-body">' +
            (prof ? '<div class="card pad" style="display:flex;gap:14px;align-items:center"><div class="mark" style="background:var(--hue);color:var(--hue-ink)">' + A.esc(prof.slice(0, 2).toUpperCase()) + '</div><div><b style="font-size:16px">' + A.esc(prof.toUpperCase()) + '</b><div class="muted" style="font-size:13px">Signed in on this device' + (S ? ' · progress ' + A.esc(S.status) : '') + '</div></div></div>' +
                '<p class="muted" style="font-size:13.5px;margin:16px 0">Your answers, saved questions and mock results are stored on this device and, on the live site, synced to your profile.</p>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap">' + (S ? '<button class="btn" data-sync>' + A.icon('cloud') + 'Sync now</button>' : '') + '<button class="btn danger" data-out>' + A.icon('lock') + 'Sign out on this device</button></div>' +
                (S ? '<div class="psec" style="margin-top:26px"><div class="lbl">' + A.esc(A.route.course.code) + ' progress</div><p class="muted" style="font-size:13px;margin:0 0 10px">Clears your answers in this course on every device. Saved questions and mock results stay.</p><button class="btn" data-resetc>' + A.icon('reset') + 'Reset ' + A.esc(A.route.course.code) + ' answers</button></div>' : '')
                : '<p class="muted">Not signed in. Enter your access code to keep your progress with your profile.</p>' + gateForm()) +
            '</div></div>', { label: 'Profile' });
        var L = A.$('.layer:last-child');
        var so = L.querySelector('[data-out]'); if (so) so.addEventListener('click', function () { A.signOut(); A.closeLayer(); A.toast('Signed out'); A.render(); });
        var rc = L.querySelector('[data-resetc]'); if (rc) rc.addEventListener('click', function () {
            A.confirm('Reset ' + A.route.course.code + ' answers?', 'Every answer in this course is cleared here and on your other devices. This cannot be undone.', 'Reset answers', true).then(function (ok) {
                if (!ok) return; S.clearAll(); A.closeLayer(); A.toast(A.route.course.code + ' answers reset', 'reset'); A.render();
            });
        });
        var sy = L.querySelector('[data-sync]'); if (sy) sy.addEventListener('click', function () { S.pull().then(function () { S.push(); A.toast('Synced', 'cloud'); A.render(); }); });
        bindGate(L, function () { A.closeLayer(); A.render(); });
    };
    function gateForm() {
        return '<form class="gate-form" style="display:flex;gap:8px;margin-top:14px"><input class="input" name="code" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Access code" aria-label="Access code" style="padding-left:16px"><button class="btn primary" type="submit">Unlock</button></form>';
    }
    function bindGate(scope, ok) {
        var f = scope.querySelector('.gate-form'); if (!f) return;
        f.addEventListener('submit', function (e) {
            e.preventDefault();
            var inp = f.querySelector('input');
            if (A.signIn(inp.value)) { A.toast('Unlocked', 'check'); ok(); }
            else { inp.classList.add('shake'); inp.value = ''; setTimeout(function () { inp.classList.remove('shake'); }, 420); }
        });
    }
    A.gateView = function (course) {
        return '<div class="gate view-enter"><div class="modal" style="text-align:center"><div class="mark" style="margin:0 auto 18px;background:var(--hue);color:var(--hue-ink)">' + A.esc(course.short) + '</div>' +
            '<h2>' + A.esc(course.code) + ' needs an access code</h2><p>Enter the code you were given. It unlocks every course on this device.</p>' + gateForm() + '</div></div>';
    };
    A.bindGate = bindGate;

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
