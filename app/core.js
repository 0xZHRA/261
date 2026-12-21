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
    var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    A.mlevel = function () { var m = A.prefs.motion; if (m === 'off') return 'off'; if (m === 'reduced' || (reduceMQ && reduceMQ.matches)) return 'reduced'; return 'full'; };
    A.motionOK = function () { return A.mlevel() === 'full'; };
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
        eyeoff: '<path d="M3 3l18 18M10.6 5.6A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 6.6C3.9 8.4 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
        archive: '<rect x="3.5" y="4" width="17" height="4.5" rx="1.2"/><path d="M5 8.5v10A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-10M10 12.5h4"/>',
        unarchive: '<rect x="3.5" y="4" width="17" height="4.5" rx="1.2"/><path d="M5 8.5v10A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-10M12 17.5v-6M9.5 14L12 11.5l2.5 2.5"/>',
        grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
        swap: '<path d="M7 7h13M16 3l4 4-4 4M17 17H4M8 13l-4 4 4 4"/>',
        chev: '<path d="M6 9l6 6 6-6"/>',
        sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
        motion: '<path d="M4 12h6M4 7h9M4 17h4"/><circle cx="16.5" cy="12" r="3.5"/>',
        type: '<path d="M5 6.5V5h14v1.5M12 5v14M9.5 19h5"/>',
        width: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
        sparkle: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
        sun2: '<path d="M4 18h16M6.5 14a5.5 5.5 0 0 1 11 0"/><path d="M12 4v2.5M4.9 7.4l1.6 1.6M19.1 7.4l-1.6 1.6"/>',
        moon2: '<path d="M18.5 14.5A7 7 0 0 1 9.5 5.5a7 7 0 1 0 9 9z"/><path d="M17 4v3M15.5 5.5h3"/>'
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
    /* type choices: the style's own fonts, or one font for everything */
    var FONT_OPTS = {
        auto: { label: 'Style default', sample: 'Aa' },
        inter: { label: 'Inter', css: 'family=Inter:wght@400;450;500;550;600;650;700', ui: '"Inter"' },
        geist: { label: 'Geist', css: 'family=Geist:wght@400;450;500;550;600;650;700', ui: '"Geist"' },
        system: { label: 'System', ui: 'system-ui, -apple-system, "Segoe UI", Roboto' },
        atkinson: { label: 'Atkinson Hyperlegible', css: 'family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400', ui: '"Atkinson Hyperlegible"' },
        lexend: { label: 'Lexend', css: 'family=Lexend:wght@400;500;600;700', ui: '"Lexend"' },
        serif: { label: 'Newsreader', css: 'family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400', ui: '"Newsreader", Georgia', serif: true }
    };
    var ACCENTS = [['course', 'Course colour', ''], ['indigo', 'Indigo', '#4f46e5'], ['violet', 'Violet', '#7c3aed'], ['blue', 'Blue', '#2563eb'], ['sky', 'Sky', '#0284c7'],
        ['teal', 'Teal', '#0d9488'], ['green', 'Green', '#16a34a'], ['amber', 'Amber', '#d97706'], ['orange', 'Orange', '#ea580c'], ['red', 'Red', '#dc2626'], ['rose', 'Rose', '#e11d48'], ['pink', 'Pink', '#db2777'], ['slate', 'Graphite', '#475569']];
    A.FONT_OPTS = FONT_OPTS; A.ACCENTS = ACCENTS;
    var PREF_KEY = 't261_prefs';
    var DEF = { style: 'glass', themes: { glass: 'glass-light', paper: 'paper-ivory', plain: 'plain-light' }, auto: true,
        motion: 'full', strength: 'bold', speed: 'normal', size: 'm', fx: 'auto', reveal: 'instant', order: [], hidden: [],
        width: 100, density: 'comfortable', font: 'auto', radius: 'default', accent: 'course',
        railPos: 'left', railStyle: 'labels', tabStyle: 'both', hints: 'on', goal: 20,
        sideSettings: 'right', sideAccount: 'right', sideSearch: 'center', splitSide: 'right', splitW: 0.5, hideSec: false, name: '' };
    var ENUMS = { motion: ['full', 'reduced', 'off'], strength: ['gentle', 'standard', 'bold'], speed: ['slow', 'normal', 'fast'], size: ['s', 'm', 'l', 'xl'], fx: ['auto', 'on', 'off'],
        reveal: ['instant', 'check'], density: ['compact', 'comfortable', 'spacious'], font: Object.keys(FONT_OPTS), radius: ['square', 'soft', 'default', 'round'],
        railPos: ['left', 'right', 'top', 'bottom'], railStyle: ['icons', 'labels', 'wide'], tabStyle: ['both', 'labels'], hints: ['on', 'off'],
        sideSettings: ['right', 'left'], sideAccount: ['right', 'left'], sideSearch: ['center', 'left', 'right'], splitSide: ['right', 'left'] };
    A.PREF_DEF = DEF;
    function readPrefs() {
        var p = A.lsGet(PREF_KEY, {}) || {}, o = JSON.parse(JSON.stringify(DEF));
        if (STYLES[p.style]) o.style = p.style;
        if (p.themes) Object.keys(STYLES).forEach(function (s) { if (STYLES[s].themes.indexOf(p.themes[s]) >= 0) o.themes[s] = p.themes[s]; });
        if (typeof p.auto === 'boolean') o.auto = p.auto;
        /* glass effects: the old on/off switch only carries over when it was turned off */
        if (!p.fx && (p.effects || p.transparency) === 'off') p.fx = 'off';
        Object.keys(ENUMS).forEach(function (k) { if (ENUMS[k].indexOf(p[k]) >= 0) o[k] = p[k]; });
        o.rail = p.rail === 'hide' ? 'hide' : 'show';
        /* answers now show right after a pick; older saved prefs held the former default, so move them over once */
        if (p.revealV !== 2) o.reveal = 'instant';
        o.revealV = 2;
        o.hideSec = p.hideSec === true;
        var ids = function (a) { return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string' && x.length < 20; }).slice(0, 30) : []; };
        o.order = ids(p.order); o.hidden = ids(p.hidden);
        if (typeof p.width === 'number' && isFinite(p.width)) o.width = Math.round(A.clamp(p.width, 0, 100));
        if (typeof p.splitW === 'number' && isFinite(p.splitW)) o.splitW = A.clamp(p.splitW, .25, .75);
        if ([0, 10, 20, 30, 50].indexOf(p.goal) >= 0) o.goal = p.goal;
        if (typeof p.accent === 'string' && (/^#[0-9a-f]{6}$/i.test(p.accent) || ACCENTS.some(function (a) { return a[0] === p.accent; }))) o.accent = p.accent;
        if (typeof p.name === 'string') o.name = p.name.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24);
        return o;
    }
    A.accentHex = function (a) { a = a || A.prefs.accent; if (/^#/.test(a)) return a; var x = ACCENTS.filter(function (y) { return y[0] === a; })[0]; return x ? x[2] : ''; };
    A.prefs = readPrefs();
    var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    A.theme = function () {
        var st = STYLES[A.prefs.style], chosen = A.prefs.themes[A.prefs.style];
        if (!A.prefs.auto) return chosen;
        var want = !!(mq && mq.matches);
        return THEMES[chosen].dark === want ? chosen : (want ? st.dark : st.light);
    };
    var fontsDone = {};
    function loadFont(q) {
        if (!q || fontsDone[q]) return; fontsDone[q] = 1;
        var l = doc.createElement('link'); l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?' + q + '&display=swap';
        doc.head.appendChild(l);
    }
    A.loadFont = function (k) { var f = FONT_OPTS[k]; if (f) loadFont(f.css); };
    var MK = { gentle: .45, standard: 1, bold: 1.5 }, MT = { slow: 1.45, normal: 1, fast: .62 };
    var RK = { square: .3, soft: .65, default: 1, round: 1.35 }, PILL = { square: '6px', soft: '12px', default: '999px', round: '999px' };
    /* Auto glass: live blur costs a lot of drawing, so phones, low-core or
       low-memory devices, data saver, and devices that measured slow frames
       get the light look (same colours, no live blur). */
    var weak = null;
    A.weakDevice = function () {
        if (weak !== null) return weak;
        var n = navigator, c = n.connection || {};
        weak = !!(c.saveData || (n.hardwareConcurrency && n.hardwareConcurrency <= 4) || (n.deviceMemory && n.deviceMemory <= 4) ||
            (window.matchMedia && matchMedia('(pointer: coarse)').matches));
        try { if (localStorage.getItem('t261_fxslow') === '1') weak = true; } catch (e) {}
        return weak;
    };
    A.fxLevel = function () { var f = A.prefs.fx; return f === 'auto' ? (A.weakDevice() ? 'lite' : 'on') : f; };
    A.markSlow = function () { try { localStorage.setItem('t261_fxslow', '1'); } catch (e) {} weak = true; A.applyPrefs(); };
    /* every write below is skipped when the value is already in place: a changed attribute on <html>
       makes the browser restyle the whole page, so a slider tick only pays for what it really changed */
    function setA(k, v) { v = String(v); if (root.getAttribute(k) !== v) root.setAttribute(k, v); }
    function setV(k, v) { var st = root.style; if (v == null || v === '') { if (st.getPropertyValue(k)) st.removeProperty(k); } else if (st.getPropertyValue(k) !== String(v)) st.setProperty(k, v); }
    A.setVar = setV;
    /* page width and the notes pane split live in tiny style sheets of their own: changing one restyles only
       the elements its rule names, where a variable on <html> would restyle every element on the page */
    var dynEls = {};
    A.dynCss = function (key, css) {
        var el = dynEls[key];
        if (!el) { el = dynEls[key] = doc.createElement('style'); el.setAttribute('data-dyn', key); doc.head.appendChild(el); }
        if (el.textContent !== css) el.textContent = css;
    };
    A.splitCss = function (f) { f = +f; A.dynCss('split', '@media (min-width: 1001px) { html.split-open .pwrap { grid-template-columns: minmax(0, ' + (1 - f).toFixed(3) + 'fr) minmax(0, ' + f.toFixed(3) + 'fr) !important; } }'); };
    A.applyPrefs = function () {
        var t = A.theme(), p = A.prefs;
        setA('data-style', p.style);
        setA('data-theme', t);
        setA('data-dark', THEMES[t].dark ? '1' : '0');
        setA('data-motion', A.mlevel());
        setA('data-size', p.size);
        setA('data-effects', A.fxLevel());
        setA('data-rail', p.rail || 'show');
        A.splitCss(p.splitW);
        root.classList.toggle('hide-sec', !!p.hideSec);
        ['strength', 'speed', 'density', 'radius', 'railPos', 'railStyle', 'tabStyle', 'hints', 'font', 'splitSide'].forEach(function (k) { setA('data-' + k.toLowerCase(), p[k]); });
        setV('--mk', MK[p.strength]); setV('--mt', MT[p.speed]);
        setV('--rk', RK[p.radius]); setV('--pill', PILL[p.radius]);
        A.dynCss('width', '.views > .view, .views > .view[data-page="notes"] { max-width: ' + (p.width >= 100 ? 'none' : Math.round(720 + p.width * 12) + 'px') + '; }');
        var ac = p.accent !== 'course' ? A.accentHex() : '';
        if (ac) { setA('data-accent', ''); setV('--accent', ac); } else { if (root.hasAttribute('data-accent')) root.removeAttribute('data-accent'); setV('--accent', ''); }
        var f = FONT_OPTS[p.font];
        if (p.font !== 'auto' && f) {
            var stack = f.ui + (f.serif ? ', serif' : ', ui-sans-serif, system-ui, sans-serif');
            setV('--f-ui', stack); setV('--f-read', stack); setV('--f-display', stack);
            loadFont(f.css);
        } else { setV('--f-ui', ''); setV('--f-read', ''); setV('--f-display', ''); }
        var m = doc.querySelector('meta[name="theme-color"]'); if (m && m.getAttribute('content') !== THEMES[t].meta) m.setAttribute('content', THEMES[t].meta);
        loadFont(FONTS[p.style]);
        A.emit('prefs');
    };
    var PREF_TS_KEY = 't261_prefs_ts';
    var maxTs = 0;
    function bumpTs(t) { t = +t || 0; if (t > maxTs) maxTs = t; return t; }
    function nextTs(cur) { var t = Math.max(Date.now(), maxTs + 1, (+cur || 0) + 1); maxTs = t; return t; }
    A.nextTs = nextTs;
    A.prefsTs = function () { return bumpTs(+A.lsGet(PREF_TS_KEY, 0) || 0); };
    A.savePrefs = function () {
        var ts = nextTs(A.prefsTs());
        A.lsSet(PREF_KEY, A.prefs); A.lsSet(PREF_TS_KEY, ts); A.applyPrefs();
        if (A.sync) A.sync.pushPrefs();
    };
    /* the appearance that travels between devices (the sidebar state stays per device) */
    A.syncedPrefs = function () { var o = JSON.parse(JSON.stringify(A.prefs)); delete o.rail; return o; };
    A.adoptPrefs = function (v, ts) {
        var rail = A.prefs.rail;
        bumpTs(ts);
        if (v && v.name === undefined && A.prefs.name) v = Object.assign({}, v, { name: A.prefs.name });
        A.lsSet(PREF_KEY, Object.assign({}, v, { rail: rail })); A.lsSet(PREF_TS_KEY, +ts);
        A.prefs = readPrefs(); A.applyPrefs();
    };
    if (mq) { var onMq = function () { if (A.prefs.auto) A.applyPrefs(); }; mq.addEventListener ? mq.addEventListener('change', onMq) : mq.addListener(onMq); }
    if (reduceMQ) { var onRm = function () { A.applyPrefs(); }; reduceMQ.addEventListener ? reduceMQ.addEventListener('change', onRm) : reduceMQ.addListener(onRm); }
    /* the name shown on the home page and in the sidebar: the display name, else the account's username */
    A.displayName = function () { var a = A.account && A.account(); return A.prefs.name || (a ? a.username : ''); };
    window.addEventListener('storage', function (e) { if (e.key === PREF_KEY || e.key === PREF_TS_KEY) { A.prefsTs(); A.prefs = readPrefs(); A.applyPrefs(); } });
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
    A.oldCode = OLD;
    if (OLD && !A.lsGet('t261_name_seed', 0)) {
        A.lsSet('t261_name_seed', 1);
        if (!A.prefs.name) { A.prefs.name = OLD.toUpperCase(); A.lsSet(PREF_KEY, A.prefs); }
    }
    /* how much of the old code's progress is in this browser's copy now */
    A.legacyReport = function () {
        if (!OLD) return null;
        var out = { code: OLD.toUpperCase(), total: 0, here: 0, cleared: 0, courses: [] };
        (A.COURSES || []).forEach(function (c) {
            var old = A.lsGet(c.keys.progress + OLD, null); if (!old || typeof old !== 'object') return;
            var S = A.store(c), ids = Object.keys(old), here = 0, cleared = 0;
            ids.forEach(function (q) {
                if (S.progress[q]) here++;
                else { var t = tsOf(old[q]); if (t <= S.meta.resetAt || t <= (S.meta.del[q] || 0)) cleared++; }
            });
            out.total += ids.length; out.here += here; out.cleared += cleared;
            if (ids.length) out.courses.push({ code: c.code, total: ids.length, here: here, cleared: cleared });
        });
        return out;
    };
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
            meta: (function (m) { m = m || {}; return { del: m.del || {}, bk: m.bk || {}, resetAt: +m.resetAt || 0, nr: m.nr || {}, np: m.np || {}, wt: m.wt || {}, st: m.st || {}, mr: m.mr || null }; })(A.lsGet('t261_syncmeta_' + course.id + '_' + NS, null)),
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
        S.markShown = function (qid) { var r = S.progress[qid]; if (!r || r.shown !== false) return; var now = nextTs(); r.shown = true; r.timestamp = r.ts = now; S.persist(); };
        S.picked = function (qid) { var r = S.progress[qid]; return r ? (r.selected || r.chosenOrigLetter || '') : ''; };
        S.stateOf = function (q) {
            var r = S.rec(q.id); if (!r) return '';
            if (q.format === 'written' || r.shown === false) return 'dn';
            return r.correct ? 'ok' : 'bad';
        };
        S.answer = function (q, letter, correct, extra) {
            var now = nextTs();
            var r = { selected: letter, correct: !!correct, timestamp: now, ts: now };
            if (extra) Object.keys(extra).forEach(function (x) { r[x] = extra[x]; });
            if (course.id === 'EE201') r.chosenOrigLetter = letter;
            S.progress[q.id] = r; S.persist();
        };
        S.clear = function (qid) { delete S.progress[qid]; S.meta.del[qid] = nextTs(); S.persist(); };
        S.clearAll = function () { S.progress = {}; S.meta.resetAt = nextTs(); S.meta.del = {}; S.persist(); };
        S.toggleSaved = function (qid) {
            var on = !S.saved.has(qid);
            if (on) S.saved.add(qid); else S.saved.delete(qid);
            S.meta.bk[qid] = [on ? 1 : 0, nextTs()];
            S.persist(); return on;
        };
        S.setNoteRead = function (chId, on) {
            var rk = 't261_read_' + course.id, r = A.lsGet(rk, {}) || {};
            var t = nextTs(S.meta.nr[chId] && S.meta.nr[chId][1]);
            if (on) r[chId] = t; else delete r[chId];
            A.lsSet(rk, r);
            S.meta.nr[chId] = [on ? 1 : 0, t];
            A.lsSet('t261_syncmeta_' + course.id + '_' + NS, S.meta);
            A.emit('notes', { course: course.id });
            S.schedule();
        };
        S.setNoteProg = function (chId, frac) {
            var pk = 't261_nprog_' + course.id, m = A.lsGet(pk, {}) || {};
            frac = Math.round(A.clamp(+frac || 0, 0, 1) * 1000) / 1000;
            if ((m[chId] || 0) >= frac - .004 && frac < 1) return;
            var t = nextTs(S.meta.np[chId] && S.meta.np[chId][1]);
            m[chId] = frac;
            A.lsSet(pk, m);
            S.meta.np[chId] = [frac, t];
            A.lsSet('t261_syncmeta_' + course.id + '_' + NS, S.meta);
            S.schedule();
        };
        S.setWatch = function (vid, on) {
            var wk = 't261_eewatch_' + course.id, w = A.lsGet(wk, {}) || {};
            var t = nextTs(S.meta.wt[vid] && S.meta.wt[vid][1]);
            if (on) w[vid] = t; else delete w[vid];
            A.lsSet(wk, w);
            S.meta.wt[vid] = [on ? 1 : 0, t];
            A.lsSet('t261_syncmeta_' + course.id + '_' + NS, S.meta);
            A.emit('watch', { course: course.id });
            S.schedule();
        };
        S.setStruck = function (qid, map) {
            var v = map && typeof map === 'object' ? Object.assign({}, map) : {};
            var t = nextTs(S.meta.st[qid] && S.meta.st[qid].ts);
            S.meta.st[qid] = { v: v, ts: t };
            A.lsSet('t261_syncmeta_' + course.id + '_' + NS, S.meta);
            S.schedule();
        };
        S.setMockRun = function (run, quiet) {
            var mk = 't261_mockrun_' + course.id + '_' + NS;
            if (run) A.lsSet(mk, run); else try { localStorage.removeItem(mk); } catch (e) {}
            var t = nextTs(S.meta.mr && S.meta.mr.ts);
            S.meta.mr = { v: run || null, ts: t };
            A.lsSet('t261_syncmeta_' + course.id + '_' + NS, S.meta);
            if (!quiet) S.schedule();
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
            var ch = false, chNotes = false, chWatch = false, chStruck = false, chMockRun = false, ahead = false, M = S.meta;
            var cm = (data.meta && typeof data.meta === 'object') ? data.meta : {};
            var cDel = cm.del || {}, cBk = cm.bk || {}, cReset = +cm.resetAt || 0;
            var cProg = (data.progress && typeof data.progress === 'object') ? data.progress : {};
            if (cReset > M.resetAt) {
                bumpTs(cReset);
                M.resetAt = cReset;
                Object.keys(S.progress).forEach(function (q) { if (tsOf(S.progress[q]) <= cReset) { delete S.progress[q]; ch = true; } });
            } else if (M.resetAt > cReset) ahead = true;
            Object.keys(cDel).forEach(function (q) {
                var t = +cDel[q] || 0; bumpTs(t);
                if (t > (M.del[q] || 0)) M.del[q] = t;
                if (S.progress[q] && tsOf(S.progress[q]) <= t) { delete S.progress[q]; ch = true; }
            });
            Object.keys(M.del).forEach(function (q) { if ((+cDel[q] || 0) < M.del[q]) ahead = true; });
            Object.keys(cProg).forEach(function (q) {
                var p = cProg[q], a = tsOf(p); bumpTs(a);
                if (!p || typeof p !== 'object' || a <= M.resetAt || a <= (M.del[q] || 0)) return;
                if (!S.progress[q] || a > tsOf(S.progress[q])) { S.progress[q] = p; ch = true; }
            });
            Object.keys(S.progress).forEach(function (q) { if (!cProg[q] || tsOf(S.progress[q]) > tsOf(cProg[q])) ahead = true; });
            Object.keys(cBk).forEach(function (q) {
                var v = cBk[q] || [], t = +v[1] || 0, l = M.bk[q]; bumpTs(t);
                if (!l || t > (+l[1] || 0)) {
                    M.bk[q] = [v[0] ? 1 : 0, t];
                    if (v[0] && !S.saved.has(q)) { S.saved.add(q); ch = true; }
                    if (!v[0] && S.saved.has(q)) { S.saved.delete(q); ch = true; }
                }
            });
            Object.keys(M.bk).forEach(function (q) { var c = cBk[q]; if (!c || (+M.bk[q][1] || 0) > (+c[1] || 0)) ahead = true; });
            if (Array.isArray(data.bookmarks)) data.bookmarks.forEach(function (q) { if (!M.bk[q] && !S.saved.has(q)) { S.saved.add(q); M.bk[q] = [1, 1]; ch = true; } });
            /* notes read & progress */
            var cnt = data.notes && typeof data.notes === 'object' ? data.notes : null;
            if (cnt) {
                var cr = cnt.read && typeof cnt.read === 'object' ? cnt.read : null;
                if (cr) {
                    var rk = 't261_read_' + course.id, rMap = A.lsGet(rk, {}) || {}, rCh = false;
                    Object.keys(cr).forEach(function (id) {
                        var v = cr[id], t = +(v && v[1]) || 0, l = M.nr[id]; bumpTs(t);
                        if (!Array.isArray(v) || (l && t <= (+l[1] || 0))) return;
                        M.nr[id] = [v[0] ? 1 : 0, t];
                        if (v[0]) rMap[id] = t; else delete rMap[id];
                        rCh = true; chNotes = true;
                    });
                    if (rCh) A.lsSet(rk, rMap);
                }
                var cp2 = cnt.prog && typeof cnt.prog === 'object' ? cnt.prog : null;
                if (cp2) {
                    var pk = 't261_nprog_' + course.id, pMap = A.lsGet(pk, {}) || {}, pCh = false;
                    Object.keys(cp2).forEach(function (id) {
                        var v = cp2[id], f = +(v && v[0]) || 0, t = +(v && v[1]) || 0, l = M.np[id]; bumpTs(t);
                        if (!Array.isArray(v) || (l && (t < (+l[1] || 0) || (t === (+l[1] || 0) && f <= (+l[0] || 0))))) return;
                        M.np[id] = [f, t]; pMap[id] = f; pCh = true; chNotes = true;
                    });
                    if (pCh) A.lsSet(pk, pMap);
                }
            }
            if (!partial) {
                var crAll = (cnt && cnt.read) || {}, cpAll = (cnt && cnt.prog) || {};
                if (Object.keys(M.nr).some(function (id) { return !crAll[id] || (+M.nr[id][1] || 0) > (+crAll[id][1] || 0); })) ahead = true;
                if (Object.keys(M.np).some(function (id) { return !cpAll[id] || (+M.np[id][1] || 0) > (+cpAll[id][1] || 0); })) ahead = true;
            }
            /* watch guide */
            var cwt = data.watch && typeof data.watch === 'object' ? data.watch : null;
            if (cwt) {
                var wk = 't261_eewatch_' + course.id, wMap = A.lsGet(wk, {}) || {}, wCh = false;
                Object.keys(cwt).forEach(function (vid) {
                    var v = cwt[vid], t = +(v && v[1]) || 0, l = M.wt[vid]; bumpTs(t);
                    if (!Array.isArray(v) || (l && t <= (+l[1] || 0))) return;
                    M.wt[vid] = [v[0] ? 1 : 0, t];
                    if (v[0]) wMap[vid] = t; else delete wMap[vid];
                    wCh = true; chWatch = true;
                });
                if (wCh) A.lsSet(wk, wMap);
            }
            if (!partial && Object.keys(M.wt).some(function (vid) { return !cwt || !cwt[vid] || (+M.wt[vid][1] || 0) > (+cwt[vid][1] || 0); })) ahead = true;
            /* struck choices */
            var cst = data.struck && typeof data.struck === 'object' ? data.struck : null;
            if (cst) {
                var sMap = A.lsGet('t261_struck', {}) || {}, sCh = false;
                Object.keys(cst).forEach(function (q) {
                    var e = cst[q], t = +(e && e.ts) || 0, l = M.st[q]; bumpTs(t);
                    if (!e || typeof e.v !== 'object' || (l && t <= (+l.ts || 0))) return;
                    M.st[q] = { v: e.v, ts: t };
                    if (Object.keys(e.v).length) sMap[q] = e.v; else delete sMap[q];
                    sCh = true; chStruck = true;
                });
                if (sCh) A.lsSet('t261_struck', sMap);
            }
            if (!partial && Object.keys(M.st).some(function (q) { return !cst || !cst[q] || (+M.st[q].ts || 0) > (+cst[q].ts || 0); })) ahead = true;
            /* active/paused mock run */
            var cmr = data.mockRun && typeof data.mockRun === 'object' ? data.mockRun : null;
            if (cmr && (cmr.v === null || typeof cmr.v === 'object')) {
                var mrt = +cmr.ts || 0; bumpTs(mrt);
                if (!M.mr || mrt > (+M.mr.ts || 0)) {
                    M.mr = { v: cmr.v, ts: mrt };
                    var mrk = 't261_mockrun_' + course.id + '_' + NS;
                    if (cmr.v) A.lsSet(mrk, cmr.v); else try { localStorage.removeItem(mrk); } catch (e) {}
                    chMockRun = true;
                }
            }
            if (!partial && M.mr && (!cmr || (+M.mr.ts || 0) > (+cmr.ts || 0))) ahead = true;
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
            if (chNotes) A.emit('notes', { course: course.id, remote: true });
            if (chWatch) A.emit('watch', { course: course.id, remote: true });
            if (chStruck) A.emit('struck', { course: course.id, remote: true });
            if (chMockRun) A.emit('mockrun', { course: course.id, remote: true });
            if (!partial) {
                if (ahead) { S.full = true; S.schedule(); }
                else { S.full = false; S.lastPush = Date.now(); S.setStatus('synced'); }
            }
            return ch || chNotes || chWatch || chStruck || chMockRun;
        };
        /* what changed here since the last send (everything, after a full compare) */
        S.patchSince = function (since) {
            var M = S.meta, p = {}, del = {}, bk = {}, mk = {}, nr = {}, np = {}, wt = {}, st = {}, n = 0;
            Object.keys(S.progress).forEach(function (q) { if (tsOf(S.progress[q]) >= since) { p[q] = S.progress[q]; n++; } });
            Object.keys(M.del).forEach(function (q) { if (M.del[q] >= since) { del[q] = M.del[q]; n++; } });
            Object.keys(M.bk).forEach(function (q) { if ((+M.bk[q][1] || 0) >= since) { bk[q] = M.bk[q]; n++; } });
            Object.keys(M.nr).forEach(function (id) { if ((+M.nr[id][1] || 0) >= since) { nr[id] = M.nr[id]; n++; } });
            Object.keys(M.np).forEach(function (id) { if ((+M.np[id][1] || 0) >= since) { np[id] = M.np[id]; n++; } });
            Object.keys(M.wt).forEach(function (vid) { if ((+M.wt[vid][1] || 0) >= since) { wt[vid] = M.wt[vid]; n++; } });
            Object.keys(M.st).forEach(function (q) { if ((+M.st[q].ts || 0) >= since) { st[q] = M.st[q]; n++; } });
            S.mocks.forEach(function (m) { if (!since || (S.newMocks && S.newMocks[m.id])) { mk[m.id] = m; n++; } });
            var meta = { del: del, bk: bk };
            if (M.resetAt && M.resetAt >= since) { meta.resetAt = M.resetAt; n++; }
            var out = { progress: p, meta: meta, mocks: mk };
            if (Object.keys(nr).length || Object.keys(np).length) out.notes = { read: nr, prog: np };
            if (Object.keys(wt).length) out.watch = wt;
            if (Object.keys(st).length) out.struck = st;
            if (M.mr && (+M.mr.ts || 0) >= since) { out.mockRun = M.mr; n++; }
            return n ? out : null;
        };
        var timer = 0, inFlight = false, again = false, fails = 0;
        S.schedule = function () { if (!cloudOn()) return; clearTimeout(timer); S.setStatus('syncing'); timer = setTimeout(S.push, 200); };
        S.push = function () {
            if (!cloudOn()) return;
            if (inFlight) { again = true; return; }
            var mark = Math.min(Date.now(), S.lastPush ? S.lastPush : Date.now());
            var sentAt = Date.now(), sentMocks = S.newMocks, patch = S.patchSince(S.full ? 0 : Math.min(mark, sentAt));
            if (!patch) { S.setStatus('synced'); return; }
            inFlight = true; S.newMocks = null;
            Sync.send(docKey, patch).then(function () { fails = 0; S.full = false; S.lastPush = sentAt; S.setStatus('synced'); })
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
        return S;
    };

    /* ---------------- live sync ----------------
       One WebSocket per page to the account's room; every change made on
       another device arrives here within a moment, and changes made here are
       sent as small patches. While offline, changes wait in this browser. */
    var Sync = A.sync = { ws: null, state: 'off', cid: Math.random().toString(36).slice(2, 10), retry: 0, rt: 0, ping: 0, poll: 0, lastPong: 0, lastWake: 0 };
    function setState(s) { if (Sync.state !== s) { Sync.state = s; A.emit('syncstate', s); } }
    function api(method, path, body, opts) {
        var a = A.account(), h = { 'Content-Type': 'application/json' };
        if (a) h.Authorization = 'Bearer ' + a.token;
        var init = { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' };
        if (opts && opts.keepalive) init.keepalive = true;
        return fetch(API + path, init).then(function (r) {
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
    Sync.send = function (key, patch, opts) { return api('POST', '/v1/doc/' + key, { patch: patch, cid: Sync.cid }, opts); };
    var prefTimer = 0;
    Sync.pushPrefs = function () {
        if (!cloudOn()) return;
        clearTimeout(prefTimer);
        prefTimer = setTimeout(function () { prefTimer = 0; Sync.send('prefs', { prefs: { v: A.syncedPrefs(), ts: A.prefsTs() } }).catch(function () { Sync.prefsDirty = true; }); }, 80);
    };
    Sync.flushPrefs = function () {
        if (!cloudOn() || (!prefTimer && !Sync.prefsDirty)) return;
        clearTimeout(prefTimer); prefTimer = 0; Sync.prefsDirty = false;
        Sync.send('prefs', { prefs: { v: A.syncedPrefs(), ts: A.prefsTs() } }, { keepalive: true }).catch(function () { Sync.prefsDirty = true; });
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
        Sync.lastPong = Date.now();
        ws.onopen = function () {
            opened = true; Sync.retry = 0; Sync.lastPong = Date.now(); setState('live');
            clearInterval(Sync.ping);
            Sync.ping = setInterval(function () {
                if (Date.now() - Sync.lastPong > 30000) { try { ws.close(); } catch (e) {} return; }
                try { ws.send('ping'); } catch (e) {}
            }, 20000);
            if (Sync.missed) { Sync.missed = false; Sync.resync().catch(function () {}); }
            /* anything that failed to send while offline goes now */
            Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; if (S.status === 'offline') S.schedule(); });
            if (Sync.prefsDirty) { Sync.prefsDirty = false; Sync.pushPrefs(); }
        };
        ws.onmessage = function (e) {
            Sync.lastPong = Date.now();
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
        clearInterval(Sync.poll);
        Sync.poll = setInterval(function () {
            if (!cloudOn() || doc.hidden) return;
            if (Sync.state !== 'live') Sync.resync().catch(function () {});
        }, 12000);
    };
    Sync.stop = function () {
        clearTimeout(Sync.rt); clearInterval(Sync.ping); clearInterval(Sync.poll); clearTimeout(prefTimer); prefTimer = 0; Sync.poll = 0;
        var ws = Sync.ws; Sync.ws = null;
        if (ws) { ws.onclose = null; try { ws.close(1000, 'bye'); } catch (e) {} }
        Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; S.full = true; S.lastPush = 0; S.setStatus('this device'); });
        setState('off');
    };
    function wake(force) {
        if (!cloudOn()) return;
        var now = Date.now();
        if (!force && now - Sync.lastWake < 4000) return;
        Sync.lastWake = now;
        if (!Sync.ws || Sync.ws.readyState !== 1) { Sync.retry = 0; Sync.missed = false; Sync.connect(); }
        Sync.resync().catch(function () {});
        Object.keys(A.stores).forEach(function (id) { var S = A.stores[id]; if (S.status === 'offline') S.push(); });
        if (Sync.prefsDirty) { Sync.prefsDirty = false; Sync.pushPrefs(); }
    }
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') wake();
        else Sync.flushPrefs();
    });
    window.addEventListener('pagehide', function () { Sync.flushPrefs(); });
    window.addEventListener('focus', function () { wake(); });
    window.addEventListener('online', function () { wake(true); });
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
    /* long chapters: typeset one block at a time in idle moments, nearest
       first, so opening a chapter never waits for hundreds of formulas */
    var idle = window.requestIdleCallback ? function (f) { return requestIdleCallback(f, { timeout: 120 }); } : function (f) { return setTimeout(function () { f({ timeRemaining: function () { return 8; } }); }, 16); };
    A.typesetChunks = function (nodes, first) {
        nodes = nodes.filter(function (n) { return n && !n.dataset.tx && MATH_RE.test(n.textContent || ''); });
        if (!nodes.length) return Promise.resolve();
        if (first) nodes.sort(function (a, b) { return (a === first ? -1 : 0) - (b === first ? -1 : 0); });
        return A.katex().then(function (ok) {
            if (!ok) return;
            return new Promise(function (res) {
                var i = 0, opts = KX_OPTS();
                function one(n) { if (n.isConnected && !n.dataset.tx) { n.dataset.tx = '1'; try { window.renderMathInElement(n, opts); } catch (e) {} } }
                /* the block on screen right away, the rest when the browser is idle */
                one(nodes[i++]);
                (function step(dl) {
                    while (i < nodes.length && (!dl || dl.timeRemaining() > 4)) { one(nodes[i++]); if (!dl) break; }
                    if (i < nodes.length) idle(step); else res();
                })();
            });
        });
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
        setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, Math.round(320 * (A.ui ? A.ui.t() : 1))); }, 2300);
    };

    /* ---------------- layers (panel, modal, palette) with focus trap ---------------- */
    var stack = [];
    A.layerOpen = function () { return stack.length > 0; };
    A.openLayer = function (inner, opts) {
        opts = opts || {};
        if (A.ui) A.ui.closeMenu();
        var origin = opts.origin !== undefined ? opts.origin : (A.ui ? A.ui.takeOrigin(800) : null);
        var L = A.el('<div class="layer open' + (opts.cls ? ' ' + opts.cls : '') + '" role="dialog" aria-modal="true"' + (opts.label ? ' aria-label="' + A.esc(opts.label) + '"' : '') + '><div class="scrim"></div>' + inner + '</div>');
        doc.body.appendChild(L);
        if (A.ui) A.ui.layerIn(L, origin);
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
        rec.el.classList.add('closing'); rec.el.style.pointerEvents = 'none';
        (A.ui ? A.ui.layerOut(rec.el) : new Promise(function (r) { setTimeout(r, 230); })).then(function () { rec.el.remove(); });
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

    /* ---------------- settings panel ---------------- */
    var SET_GROUPS = {
        look: ['style', 'themes', 'auto', 'accent', 'font', 'size', 'radius', 'density', 'width'],
        layout: ['railPos', 'railStyle', 'tabStyle', 'sideSettings', 'sideAccount', 'sideSearch', 'hints'],
        motion: ['motion', 'strength', 'speed', 'fx'],
        practice: ['reveal', 'goal', 'splitSide', 'splitW']
    };
    A.resetPrefs = function (keys) {
        keys.forEach(function (k) { A.prefs[k] = JSON.parse(JSON.stringify(DEF[k])); });
        A.savePrefs();
    };
    var SET_NAV = [['look', 'Look'], ['layout', 'Layout'], ['motion', 'Motion'], ['practice', 'Practice'], ['courses', 'Courses'], ['you', 'You']];
    A.openAppearance = A.openSettings = function (opts) {
        opts = opts || {};
        var ic = A.icon, esc = A.esc;
        var L = A.openLayer('<div class="panel set-panel' + (A.prefs.sideSettings === 'left' ? ' left' : '') + '">' +
            '<div class="panel-head"><h2>Settings</h2><button type="button" class="btn icon ghost" data-peek title="Hold to look at the page behind" aria-label="Hold to look at the page behind">' + ic('eye') + '</button><button class="btn icon ghost" data-close aria-label="Close">' + ic('close') + '</button></div>' +
            '<nav class="set-nav seg small" data-seg aria-label="Settings sections"><span class="seg-ind"></span>' + SET_NAV.map(function (n, i) { return '<button type="button" data-nav="' + n[0] + '" aria-pressed="' + (i === 0) + '">' + n[1] + '</button>'; }).join('') + '</nav>' +
            '<div class="panel-body set-body" data-body></div>' +
            '<div class="panel-foot"><button type="button" class="btn ghost" data-reset-all>' + ic('reset') + 'Reset to default</button><span class="sp"></span><button type="button" class="btn primary" data-close>Done</button></div></div>',
            { label: 'Settings', cls: 'layer-light', onClose: function () { A.off('prefs', onPrefs); } });
        var panel = L.querySelector('.set-panel'), body = L.querySelector('[data-body]'), nav = L.querySelector('.set-nav');
        function seg(key, list, cls) {
            return '<div class="seg small' + (cls ? ' ' + cls : '') + '" data-seg role="group"><span class="seg-ind"></span>' + list.map(function (o) {
                return '<button type="button" data-set="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (String(A.prefs[key]) === String(o[0])) + '"' + (o[2] ? ' title="' + esc(o[2]) + '"' : '') + '>' + o[1] + '</button>';
            }).join('') + '</div>';
        }
        function row(title, sub, ctrl, cls) { return '<div class="set-row' + (cls ? ' ' + cls : '') + '"><div class="set-t"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>' + ctrl + '</div>'; }
        function head(id, title, icn, sub) {
            return '<div class="set-h"><span class="set-hi">' + ic(icn) + '</span><div><h3>' + title + '</h3>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (SET_GROUPS[id] ? '<button type="button" class="linkish set-rs" data-reset-sec="' + id + '">' + ic('reset') + 'Reset</button>' : '') + '</div>';
        }
        function fxLabel() { var l = A.fxLevel(); return (A.prefs.fx === 'auto' ? 'Auto: ' : '') + (l === 'on' ? 'full glass' : l === 'lite' ? 'light' : 'off'); }
        function widthLabel() { var w = A.prefs.width; return w >= 100 ? 'Full width' : Math.round(720 + w * 12) + ' px'; }
        function themesHTML() {
            var p = A.prefs, cur = A.theme();
            return STYLES[p.style].themes.map(function (t) {
                return '<button type="button" class="theme-row" data-theme="' + t + '" aria-pressed="' + (cur === t) + '">' + ic('check', 'ck') + STYLES[p.style].label + ' ' + THEMES[t].label +
                    '<span class="dots">' + THEMES[t].dots.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span></button>';
            }).join('');
        }
        function coursesHTML() {
            var hid = A.prefs.hidden || [], on = A.COURSES.filter(function (c) { return hid.indexOf(c.id) < 0; }), off = A.COURSES.filter(function (c) { return hid.indexOf(c.id) >= 0; });
            return '<div class="corder" data-corder>' + on.map(function (c, i) {
                return '<div class="corder-row" data-c="' + c.id + '"><span class="corder-grip" title="Drag to reorder">' + ic('grip') + '</span><span class="corder-n">' + (i + 1) + '</span><span class="mono-chip" data-c="' + c.id + '">' + c.short + '</span><span class="corder-t"><b>' + esc(c.code) + '</b><small>' + esc(c.name) + '</small></span>' +
                    '<button type="button" class="btn icon ghost sm" data-mv="-1" data-nodrag aria-label="Move ' + esc(c.code) + ' up"' + (i ? '' : ' disabled') + '>' + ic('up') + '</button>' +
                    '<button type="button" class="btn icon ghost sm" data-mv="1" data-nodrag aria-label="Move ' + esc(c.code) + ' down"' + (i < on.length - 1 ? '' : ' disabled') + '>' + ic('down') + '</button>' +
                    '<button type="button" class="btn icon ghost sm" data-arch="' + c.id + '" data-nodrag title="Archive ' + esc(c.code) + '" aria-label="Archive ' + esc(c.code) + '">' + ic('archive') + '</button></div>';
            }).join('') + '</div>' +
                (off.length ? '<div class="lbl" style="margin:16px 0 8px">Archived</div><div class="corder">' + off.map(function (c) {
                    return '<div class="corder-row off" data-c="' + c.id + '"><span class="mono-chip" data-c="' + c.id + '">' + c.short + '</span><span class="corder-t"><b>' + esc(c.code) + '</b><small>' + esc(c.name) + '</small></span><button type="button" class="btn sm" data-restore="' + c.id + '">' + ic('unarchive') + 'Restore</button></div>';
                }).join('') + '</div>' : '') +
                '<p class="set-note">Drag to reorder, here or right in the sidebar. The order sets the home page, the sidebar and Alt 1 to ' + on.length + '. Archived courses leave the home page and sidebar; search still finds them.</p>' +
                ((A.prefs.order || []).length || hid.length ? '<button type="button" class="btn sm ghost" data-corder-reset>' + ic('reset') + 'Default order, nothing archived</button>' : '');
        }
        function legacyHTML() {
            var lg = A.legacyReport && A.legacyReport();
            if (!lg || !lg.total) return '';
            var all = lg.here + lg.cleared >= lg.total;
            return '<div class="legacy"><span class="ic">' + ic(all ? 'check' : 'clock') + '</span><div><b>' + (all ? 'Your ' + esc(lg.code) + ' progress is all here' : lg.here + ' of ' + lg.total + ' ' + esc(lg.code) + ' answers are here') + '</b><small>' +
                lg.here + ' answers saved under the old code ' + esc(lg.code) + ' are in this browser' + (lg.cleared ? ', and ' + lg.cleared + ' were cleared later by a reset' : '') + ': ' + lg.courses.map(function (x) { return esc(x.code) + ' ' + x.here; }).join(' · ') + '.</small></div></div>';
        }
        function draw() {
            var p = A.prefs, acct = A.account && A.account();
            var reduce = reduceMQ && reduceMQ.matches;
            body.innerHTML =
                '<div class="set-preview' + (A.lsGet('t261_pvmin', false) ? ' min' : '') + '" aria-label="Live preview"><div class="pv-top"><span class="lbl">Live preview</span><span class="sp"></span><button type="button" class="linkish" data-pvmin>' + (A.lsGet('t261_pvmin', false) ? 'Show' : 'Hide') + '</button></div>' +
                '<div class="pv-frame"><div class="pv-bar"><span class="pv-mono">' + ((A.route && A.route.course) ? A.route.course.short : '261') + '</span><div class="seg small pv-tabs" data-seg role="group" aria-label="Preview tabs"><span class="seg-ind"></span><button type="button" data-pvtab="0" aria-pressed="true">' + ic('overview') + '<span>Overview</span></button><button type="button" data-pvtab="1" aria-pressed="false">' + ic('book') + '<span>Notes</span></button><button type="button" data-pvtab="2" aria-pressed="false">' + ic('practice') + '<span>Practice</span></button></div></div>' +
                '<div class="pv-stage" data-pvstage><div class="pv-page on"><div class="card pad pv-card"><div class="card-title">' + ic('target') + 'Mastery<span class="sp"></span><span class="chip hue">62%</span></div><div class="meter"><i style="width:62%"></i></div><div class="pv-row"><button type="button" class="btn sm primary" tabindex="-1">Continue' + ic('arrow') + '</button><button type="button" class="btn sm" tabindex="-1">Mock exam</button><span class="switch" role="presentation" aria-checked="true"></span></div></div></div>' +
                '<div class="pv-page"><div class="card pad pv-card"><div class="pv-toc"><span>1</span><b>Number systems</b><i></i><em>Read</em></div><div class="pv-toc"><span>2</span><b>Boolean algebra</b><i></i><em>45%</em></div><div class="meter"><i style="width:45%"></i></div></div></div>' +
                '<div class="pv-page"><div class="card pad pv-card"><div class="opt picked"><span class="L">B</span><span class="rich">The choice you picked</span><span class="mk"></span></div><div class="opt right"><span class="L">C</span><span class="rich">The right answer</span><span class="mk">' + ic('check') + '</span></div></div></div></div>' +
                '<p class="pv-cap">Every change shows here and on the page behind. Click a tab to see the motion.</p></div></div>' +

                '<section class="set-sec" id="set-look">' + head('look', 'Look', 'palette', 'Style, colour, type and spacing.') +
                '<div class="lbl">Style</div><div class="styles">' + Object.keys(STYLES).map(function (s) {
                    return '<button type="button" class="style-card" data-style="' + s + '" aria-pressed="' + (p.style === s) + '"><span class="pv pv-' + s + '">' + (s === 'paper' ? 'Aa' : '') + '</span>' + STYLES[s].label + '</button>';
                }).join('') + '</div>' +
                '<div class="lbl">Theme</div><div class="themes" data-themes>' + themesHTML() + '</div>' +
                row('Match my device', 'Switch between this style\'s light and dark theme with your system.', '<button type="button" class="switch" role="switch" data-auto aria-checked="' + p.auto + '" aria-label="Match my device"></button>') +
                '<div class="lbl">Accent colour</div><div class="swatches">' + ACCENTS.map(function (a) {
                    return '<button type="button" class="swatch' + (a[0] === 'course' ? ' course-sw' : '') + '" data-accent="' + a[0] + '" aria-pressed="' + (p.accent === a[0]) + '" title="' + esc(a[1]) + '" aria-label="' + esc(a[1]) + '"' + (a[2] ? ' style="--sw:' + a[2] + '"' : '') + '>' + ic('check') + '</button>';
                }).join('') + '<label class="swatch custom" title="Pick any colour" aria-pressed="' + /^#/.test(p.accent) + '"' + (/^#/.test(p.accent) ? ' style="--sw:' + p.accent + '"' : '') + '><input type="color" data-accent-custom value="' + (/^#/.test(p.accent) ? p.accent : '#4f46e5') + '" aria-label="Custom accent colour">' + ic('palette') + '</label></div>' +
                '<p class="set-note">Course colour gives every course its own colour. Any other choice uses one colour everywhere.</p>' +
                '<div class="lbl">Font</div><div class="fonts">' + Object.keys(FONT_OPTS).map(function (k) {
                    var f = FONT_OPTS[k];
                    return '<button type="button" class="font-card" data-set="font" data-v="' + k + '" aria-pressed="' + (p.font === k) + '"' + (f.ui ? ' style="font-family:' + esc(f.ui) + (f.serif ? ', serif' : ', sans-serif') + '"' : '') + '><span class="fc-aa">Aa</span><span class="fc-t">' + esc(f.label) + '</span></button>';
                }).join('') + '</div>' +
                '<div class="lbl">Text size</div>' + seg('size', [['s', 'Small'], ['m', 'Default'], ['l', 'Large'], ['xl', 'Larger']]) +
                '<div class="lbl">Corners</div>' + seg('radius', [['square', 'Square'], ['soft', 'Soft'], ['default', 'Default'], ['round', 'Round']]) +
                '<div class="lbl">Density</div>' + seg('density', [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']]) +
                '<div class="lbl"><span>Content width</span><b class="set-val" data-wval>' + widthLabel() + '</b></div>' +
                '<div class="range-w"><span>' + ic('notes') + '</span><input type="range" min="0" max="100" step="1" value="' + p.width + '" data-range="width" aria-label="Content width"><span>' + ic('width') + '</span></div>' +
                '<div class="wbar" aria-hidden="true"><i style="width:' + (p.width >= 100 ? 100 : Math.round(30 + p.width * .62)) + '%"></i></div>' +
                '</section>' +

                '<section class="set-sec" id="set-layout">' + head('layout', 'Layout', 'sidebar', 'Where things sit and open.') +
                '<div class="lbl">Sidebar position</div><div class="pos-cards">' + [['left', 'Left'], ['right', 'Right'], ['top', 'Top'], ['bottom', 'Bottom']].map(function (o) {
                    return '<button type="button" class="pos-card" data-set="railPos" data-v="' + o[0] + '" aria-pressed="' + (p.railPos === o[0]) + '"><span class="pos-pv pos-' + o[0] + '"><i></i><b></b></span>' + o[1] + '</button>';
                }).join('') + '</div><p class="set-note">On phones the course tabs sit at the top and courses open from the title.</p>' +
                '<div class="lbl">Sidebar style</div>' + seg('railStyle', [['icons', 'Icons only'], ['labels', 'Icons and labels'], ['wide', 'Wide']]) +
                '<div class="lbl">Course tabs</div>' + seg('tabStyle', [['both', 'Icons and labels'], ['labels', 'Labels only']]) +
                '<div class="lbl">Panels slide in from</div>' +
                row('Settings', '', seg('sideSettings', [['left', 'Left'], ['right', 'Right']], 'tight')) +
                row('Account', '', seg('sideAccount', [['left', 'Left'], ['right', 'Right']], 'tight')) +
                row('Search', '', seg('sideSearch', [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']], 'tight')) +
                '<div class="lbl">Keyboard hints</div>' + seg('hints', [['on', 'Show'], ['off', 'Hide']]) + '</section>' +

                '<section class="set-sec" id="set-motion">' + head('motion', 'Motion', 'motion', 'Page changes grow out of what you click.') +
                '<div class="lbl">Motion</div>' + seg('motion', [['full', 'Full'], ['reduced', 'Reduced'], ['off', 'Off']]) +
                (reduce && p.motion === 'full' ? '<p class="set-note warn">Your device asks apps to reduce motion, so pages fade instead of moving. Turn that off in your system settings to see the full motion.</p>' : '<p class="set-note">Reduced keeps quick fades only. Off stops every animation.</p>') +
                '<div class="lbl">Strength</div>' + seg('strength', [['gentle', 'Gentle'], ['standard', 'Standard'], ['bold', 'Bold']]) +
                '<div class="lbl">Speed</div>' + seg('speed', [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']]) +
                '<div class="lbl"><span>Glass effects</span><b class="set-val" data-fxval>' + fxLabel() + '</b></div>' + seg('fx', [['auto', 'Auto'], ['on', 'Full'], ['off', 'Off']]) +
                '<p class="set-note">Auto keeps the frosted glass on fast computers and uses a lighter look that is quicker to draw on phones and slower devices. Off also removes the background light.</p>' +
                '<button type="button" class="btn" data-demo style="margin-top:14px">' + ic('play') + 'Play a page change</button></section>' +

                '<section class="set-sec" id="set-practice">' + head('practice', 'Practice', 'practice', 'Answers, goals and the notes pane.') +
                '<div class="lbl">Show the answer</div>' + seg('reveal', [['instant', 'Right after I pick'], ['check', 'When I press Check']]) +
                '<p class="set-note">With Check, you can change your pick until you check it, and the solution stays hidden until then.</p>' +
                '<div class="lbl">Daily goal</div>' + seg('goal', [[0, 'Off'], [10, '10'], [20, '20'], [30, '30'], [50, '50']]) +
                '<p class="set-note">Questions a day. The home page fills a ring as you go.</p>' +
                '<div class="lbl">Notes beside the question</div>' + row('Side', '', seg('splitSide', [['left', 'Left'], ['right', 'Right']], 'tight')) +
                '<div class="lbl"><span>Notes pane width</span><b class="set-val" data-sval>' + Math.round(p.splitW * 100) + '%</b></div>' +
                '<div class="range-w"><span>' + ic('practice') + '</span><input type="range" min="25" max="75" step="1" value="' + Math.round(p.splitW * 100) + '" data-range="splitW" aria-label="Notes pane width"><span>' + ic('book') + '</span></div>' +
                '<p class="set-note">You can also drag the divider in Practice. Your size is remembered.</p></section>' +

                '<section class="set-sec" id="set-courses">' + head('courses', 'Courses', 'grid', 'Order, archive and restore.') + '<div data-courses>' + coursesHTML() + '</div></section>' +

                '<section class="set-sec" id="set-you">' + head('you', 'You', 'user', 'Your name and your account.') +
                '<label class="fld"><span>Display name</span><input class="input" data-name maxlength="24" autocomplete="nickname" placeholder="' + (acct ? esc(acct.username) : 'For example Sara') + '" value="' + esc(p.name) + '"></label>' +
                '<p class="set-note">Shown on the home page and in the sidebar' + (acct ? ', and synced with your account' : '') + '.</p>' + legacyHTML() +
                '<button type="button" class="btn" data-open-acct style="margin-top:12px">' + ic('user') + (acct ? 'Account: ' + esc(acct.username) : 'Account and sync') + '</button></section>';
            var cs = body.querySelector('[data-corder]');
            if (cs && A.ui) A.ui.sortable(cs, '.corder-row', { axis: 'y', onDrop: function (ids) { reorder(ids); } });
            refresh(true);
        }
        function reorder(visibleIds) {
            var hid = A.prefs.hidden || [], all = visibleIds.concat(A.COURSES.map(function (c) { return c.id; }).filter(function (id) { return hid.indexOf(id) >= 0; }));
            A.prefs.order = all; A.savePrefs(); redrawCourses();
        }
        function redrawCourses() { var box = body.querySelector('[data-courses]'); if (!box) return; box.innerHTML = coursesHTML(); var cs = box.querySelector('[data-corder]'); if (cs && A.ui) A.ui.sortable(cs, '.corder-row', { axis: 'y', onDrop: function (ids) { reorder(ids); } }); }
        function attr(el, k, v) { v = String(v); if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
        function text(el, v) { if (el && el.textContent !== v) el.textContent = v; }
        var thSig = '';
        /* the live values beside the sliders: all a slider tick needs */
        function refreshRanges() {
            var p = A.prefs;
            text(body.querySelector('[data-wval]'), widthLabel());
            var wb = body.querySelector('.wbar i'); if (wb) { var w = (p.width >= 100 ? 100 : Math.round(30 + p.width * .62)) + '%'; if (wb.style.width !== w) wb.style.width = w; }
            text(body.querySelector('[data-sval]'), Math.round(p.splitW * 100) + '%');
        }
        function refresh(still) {
            var p = A.prefs;
            A.$$('[data-set]', body).forEach(function (b) { attr(b, 'aria-pressed', String(p[b.dataset.set]) === b.dataset.v); });
            A.$$('[data-style]', body).forEach(function (b) { attr(b, 'aria-pressed', p.style === b.dataset.style); });
            A.$$('[data-accent]', body).forEach(function (b) { attr(b, 'aria-pressed', p.accent === b.dataset.accent); });
            var cu = body.querySelector('.swatch.custom'); if (cu) { attr(cu, 'aria-pressed', /^#/.test(p.accent)); if (/^#/.test(p.accent) && cu.style.getPropertyValue('--sw') !== p.accent) cu.style.setProperty('--sw', p.accent); }
            var cInp = body.querySelector('[data-accent-custom]'); if (cInp && doc.activeElement !== cInp && /^#/.test(p.accent) && cInp.value.toLowerCase() !== p.accent.toLowerCase()) cInp.value = p.accent;
            var au = body.querySelector('[data-auto]'); if (au) attr(au, 'aria-checked', p.auto);
            var wInp = body.querySelector('[data-range="width"]'); if (wInp && doc.activeElement !== wInp) wInp.value = String(p.width);
            var sInp = body.querySelector('[data-range="splitW"]'); if (sInp && doc.activeElement !== sInp) sInp.value = String(Math.round(p.splitW * 100));
            var nInp = body.querySelector('[data-name]'); if (nInp && doc.activeElement !== nInp && nInp.value !== p.name) nInp.value = p.name;
            refreshRanges();
            text(body.querySelector('[data-fxval]'), fxLabel());
            var th = body.querySelector('[data-themes]'), ts = p.style + '|' + A.theme();
            if (th && (ts !== thSig || !th.firstChild)) { thSig = ts; th.innerHTML = themesHTML(); }
            if (panel.classList.contains('left') !== (p.sideSettings === 'left')) panel.classList.toggle('left', p.sideSettings === 'left');
            var ordSig = (p.order || []).join(',') + '|' + (p.hidden || []).join(',');
            if (ordSig !== lastOrdSig) { lastOrdSig = ordSig; redrawCourses(); }
            if (A.segInd) A.segInd(L, !!still);
        }
        var lastOrdSig = (A.prefs.order || []).join(',') + '|' + (A.prefs.hidden || []).join(',');
        function onPrefs() { if (!busy) refresh(false); }
        var busy = false;
        A.on('prefs', onPrefs);
        function set(k, v) { busy = true; A.prefs[k] = v; A.savePrefs(); busy = false; refresh(false); }
        draw();
        if (A.ui) A.ui.stagger(body.querySelectorAll('.set-preview, .set-sec'));
        if (opts.section) setTimeout(function () { var t = body.querySelector('#set-' + opts.section); if (t) body.scrollTo({ top: t.offsetTop - 8, behavior: A.motionOK() ? 'smooth' : 'auto' }); }, 80);
        /* the section in view lights up in the nav */
        body.addEventListener('scroll', function () {
            var cur = 'look';
            A.$$('.set-sec', body).forEach(function (s) { if (s.offsetTop - body.scrollTop <= 90) cur = s.id.slice(4); });
            var b = nav.querySelector('[data-nav="' + cur + '"]');
            if (b && b.getAttribute('aria-pressed') !== 'true') { A.$$('[data-nav]', nav).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); if (A.segInd) A.segInd(nav); }
        }, { passive: true });
        nav.addEventListener('click', function (e) {
            var b = e.target.closest('[data-nav]'); if (!b) return;
            var t = body.querySelector('#set-' + b.dataset.nav); if (t) body.scrollTo({ top: t.offsetTop - 8, behavior: A.motionOK() ? 'smooth' : 'auto' });
        });
        /* hold to look at the page behind */
        var peek = L.querySelector('[data-peek]');
        function peekOn(on) { L.classList.toggle('peek', on); }
        peek.addEventListener('pointerdown', function () { peekOn(true); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { peek.addEventListener(ev, function () { peekOn(false); }); });
        peek.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); peekOn(true); } });
        peek.addEventListener('keyup', function () { peekOn(false); });
        L.querySelector('[data-reset-all]').addEventListener('click', function () {
            A.confirm('Reset all settings?', 'Look, layout, motion and practice go back to their defaults. Your course order, archived courses and name stay.', 'Reset settings').then(function (ok) {
                if (!ok) return;
                busy = true; A.resetPrefs([].concat(SET_GROUPS.look, SET_GROUPS.layout, SET_GROUPS.motion, SET_GROUPS.practice)); busy = false;
                draw(); A.toast('Settings reset to default', 'reset');
            });
        });
        body.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b || b.disabled) return;
            var d = b.dataset;
            if (d.set) { var v = d.set === 'goal' ? +d.v : d.v; if (d.set === 'font') A.loadFont(v); set(d.set, v); if (d.set === 'motion' || d.set === 'railPos') draw(); }
            else if (d.style) { set('style', d.style); }
            else if (d.theme) { A.setTheme(d.theme); refresh(false); }
            else if (b.hasAttribute('data-auto')) set('auto', !A.prefs.auto);
            else if (d.accent) set('accent', d.accent);
            else if (d.resetSec) { busy = true; A.resetPrefs(SET_GROUPS[d.resetSec]); busy = false; draw(); A.toast(b.closest('.set-sec').querySelector('h3').textContent + ' reset', 'reset'); }
            else if (d.mv) {
                var id = b.closest('[data-c]').dataset.c, ids = A.visibleCourses().map(function (c) { return c.id; }), i = ids.indexOf(id), j = i + (+d.mv);
                if (j < 0 || j >= ids.length) return;
                ids.splice(i, 1); ids.splice(j, 0, id); reorder(ids);
                var nb = body.querySelector('[data-courses] [data-c="' + id + '"] [data-mv="' + d.mv + '"]'); if (nb && !nb.disabled) nb.focus(); else { nb = body.querySelector('[data-courses] [data-c="' + id + '"] button:not([disabled])'); if (nb) nb.focus(); }
            }
            else if (d.arch) { if (!A.archive(d.arch, true)) return; redrawCourses(); }
            else if (d.restore) { A.archive(d.restore, false); redrawCourses(); }
            else if (b.hasAttribute('data-corder-reset')) { A.prefs.order = []; A.prefs.hidden = []; A.savePrefs(); redrawCourses(); }
            else if (b.hasAttribute('data-open-acct')) { A.closeLayer(); setTimeout(function () { A.openAccount(); }, 60); }
            else if (b.hasAttribute('data-pvmin')) { var pv = body.querySelector('.set-preview'), mn = !pv.classList.contains('min'); pv.classList.toggle('min', mn); A.lsSet('t261_pvmin', mn); b.textContent = mn ? 'Show' : 'Hide'; }
            else if (d.pvtab != null || b.hasAttribute('data-demo')) {
                var tabs = A.$$('[data-pvtab]', body), cur = tabs.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })[0], nx = d.pvtab != null ? b : tabs[(tabs.indexOf(cur) + 1) % tabs.length];
                if (nx === cur) return;
                var pvb = body.querySelector('.set-preview'); if (pvb.classList.contains('min')) { pvb.classList.remove('min'); A.lsSet('t261_pvmin', false); }
                if (b.hasAttribute('data-demo')) body.scrollTo({ top: 0, behavior: A.motionOK() ? 'smooth' : 'auto' });
                tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === nx); });
                if (A.segInd) A.segInd(body.querySelector('.pv-tabs'));
                var stage = body.querySelector('[data-pvstage]'), pages = A.$$('.pv-page', stage);
                if (A.ui) A.ui.demoSwap(stage, nx, tabs.indexOf(nx) > tabs.indexOf(cur) ? 1 : -1, pages[tabs.indexOf(nx)]);
            }
        });
        var nameT = 0, liveRaf = 0, liveFull = false;
        /* a slider fires many input events per frame: apply the newest value once per frame, save once it settles */
        function live(full) {
            liveFull = liveFull || full;
            if (!liveRaf) liveRaf = requestAnimationFrame(function () {
                liveRaf = 0; busy = true; A.applyPrefs(); busy = false;
                if (liveFull) refresh(true); else refreshRanges();
                liveFull = false;
            });
            clearTimeout(nameT); nameT = setTimeout(function () { A.savePrefs(); }, 250);
        }
        body.addEventListener('input', function (e) {
            var t = e.target;
            if (t.dataset.range === 'width') { A.prefs.width = +t.value; live(false); }
            else if (t.dataset.range === 'splitW') { A.prefs.splitW = +t.value / 100; live(false); }
            else if (t.hasAttribute('data-accent-custom')) { A.prefs.accent = t.value.toLowerCase(); live(true); }
            else if (t.hasAttribute('data-name')) { clearTimeout(nameT); nameT = setTimeout(function () { busy = true; A.prefs.name = t.value.replace(/[<>]/g, '').trim().slice(0, 24); A.savePrefs(); busy = false; }, 300); }
        });
    };
    /* archive or restore a course: it leaves the home page and the sidebar, search still finds it */
    A.archive = function (id, on) {
        var hid = (A.prefs.hidden || []).slice(), k = hid.indexOf(id), c = A.courseById(id);
        if (on) {
            if (k >= 0) return true;
            if (hid.length >= A.COURSES.length - 1) { A.toast('Keep at least one course out of the archive'); return false; }
            hid.push(id);
        } else { if (k < 0) return true; hid.splice(k, 1); }
        A.prefs.hidden = hid; A.savePrefs();
        if (c) A.toast(on ? c.code + ' archived. Restore it from the sidebar or Settings.' : c.code + ' restored', on ? 'archive' : 'unarchive');
        return true;
    };

    /* ---------------- shortcut sheet ---------------- */
    A.SHORTCUTS = [
        ['Everywhere', [[[A.mod, 'K'], 'Search and commands (also /)'], [['?'], 'This list'], [['Esc'], 'Close or go back'], [['Alt', '1–5'], 'Open a course'], [['Alt', '0'], 'All courses'],
            [['\\'], 'Hide or show the sidebar'], [['Shift', 'D'], 'Light or dark'], [['Shift', 'T'], 'Settings'], [['G', 'O / P / M / R / N'], 'Go to Overview, Practice, Mock exam, Print or Notes']]],
        ['Notes', [[['[', ']'], 'Previous or next chapter'], [['C'], 'Chapter list'], [['J', 'K'], 'Next or previous heading']]],
        ['Practice', [[['J', 'K'], 'Next or previous question (also arrows)'], [['A–E'], 'Choose an option (or 1–5)'], [['Space'], 'Show or hide the solution'], [['S'], 'Save the question'],
            [['R'], 'Reset the question'], [['F'], 'Focus mode'], [['M'], 'Question map'], [['H'], 'Hide or show the chapter'], [['X'], 'Shuffle or exam order'], [['L'], 'One at a time or list'], [['/'], 'Search questions']]],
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
        var L = A.openLayer('<div class="panel' + (A.prefs.sideAccount === 'left' ? ' left' : '') + '"><div class="panel-head"><h2>Account</h2><button class="btn icon ghost" data-close aria-label="Close">' + A.icon('close') + '</button></div><div class="panel-body" data-body></div></div>',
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
                var nm = A.prefs.name;
                if (nm) h += '<div class="acct-card me"><div class="mark acct-av">' + A.esc(nm.slice(0, 2).toUpperCase()) + '</div><div class="acct-id"><b>' + A.esc(nm) + '</b><span class="acct-st"><i></i>Progress saved in this browser</span></div><button type="button" class="btn sm ghost" data-rename>Change</button></div>';
                if (A.acctNote() === 'expired') h += '<div class="acct-note">' + A.icon('clock') + '<span>Your sync account expired and was deleted. Your progress is still on this device. Create a new account to sync again.</span></div>';
                h += '<div class="acct-intro">' + A.icon('cloud') + '<div><b>Sync across your devices</b><p>Everything works without an account, and your progress is saved in this browser. A free account keeps it in step, live, on your phone, laptop and any other device.</p></div></div>' +
                    '<div class="seg small acct-tabs" role="group"><button type="button" data-mode="new" aria-pressed="' + (mode === 'new') + '">Create account</button><button type="button" data-mode="in" aria-pressed="' + (mode === 'in') + '">Sign in</button></div>' +
                    '<form class="acct-form" novalidate>' +
                    '<label class="fld"><span>Username</span><input class="input" name="u" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="24" placeholder="for example sara.k" required></label>' +
                    '<label class="fld"><span>Password</span><span class="pw"><input class="input" name="p" type="password" autocomplete="' + (mode === 'new' ? 'new-password' : 'current-password') + '"' + (mode === 'new' ? ' minlength="8"' : '') + ' placeholder="' + (mode === 'new' ? 'At least 8 characters' : 'Your password') + '" required>' +
                    '<button type="button" class="btn icon ghost sm" data-pwshow aria-label="Show password">' + A.icon('eye') + '</button></span></label>' +
                    (mode === 'new' ? '<div class="fld"><span>Keep it for</span>' + seg('weeks', weeks) + '<small>You can extend it in its last 3 days. If you do not, the account and its synced copy are deleted the moment it ends. Your progress stays on each device.</small></div>' : '') +
                    '<p class="form-err" role="alert" hidden></p>' +
                    '<button class="btn primary acct-go" type="submit">' + (mode === 'new' ? 'Create account' : 'Sign in') + '</button>' +
                    '<p class="muted acct-fine">No email needed. There is no password reset, so keep your password somewhere safe.</p></form>';
            }
            var lg = A.legacyReport && A.legacyReport();
            if (lg && lg.total) {
                var all = lg.here + lg.cleared >= lg.total;
                h += '<div class="legacy"><span class="ic">' + A.icon(all ? 'check' : 'clock') + '</span><div><b>' + (all ? 'Your ' + A.esc(lg.code) + ' progress is all here' : lg.here + ' of ' + lg.total + ' ' + A.esc(lg.code) + ' answers are here') + '</b><small>' +
                    lg.here + ' answers from the old code ' + A.esc(lg.code) + ' are in this browser' + (lg.cleared ? ' (' + lg.cleared + ' more were cleared later by a reset)' : '') + ': ' + lg.courses.map(function (x) { return A.esc(x.code) + ' ' + x.here; }).join(' · ') + '.' +
                    (a ? '' : ' Create an account to keep it on every device.') + '</small>' +
                    (!a && OLD ? '<button type="button" class="btn sm primary" data-usecode>' + A.icon('user') + 'Use the name ' + A.esc(OLD) + '</button>' : '') + '</div></div>';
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
            if (mode === 'new' && p.length < 8) return fail(f, 'Use a password of at least 8 characters.');
            if (mode !== 'new' && !p) return fail(f, 'Enter your password.');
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
            else if (b.hasAttribute('data-usecode')) {
                mode = 'new'; draw();
                var fu = body.querySelector('input[name="u"]'), fp = body.querySelector('input[name="p"]');
                if (fu) { fu.value = OLD; fu.closest('.fld').classList.add('flash'); }
                if (fp) fp.focus();
                var fm = body.querySelector('.acct-form'); if (fm) fm.scrollIntoView({ block: 'nearest', behavior: A.motionOK() ? 'smooth' : 'auto' });
            }
            else if (b.hasAttribute('data-rename')) { A.closeLayer(); setTimeout(function () { A.openSettings({ section: 'you' }); }, 60); }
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
        var ps = A.prefs.sideSearch;
        var L = A.openLayer('<div class="pal-wrap' + (ps !== 'center' ? ' side ' + ps : '') + '"><div class="pal" role="combobox" aria-expanded="true"><div class="pal-in">' + A.icon('search') + '<input type="text" placeholder="Jump to a course, page, section, question or setting" aria-label="Search" autocomplete="off" spellcheck="false"><span class="kbd">Esc</span></div><div class="pal-list" role="listbox"></div>' +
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
        if (k === 'Escape' && A.ui && A.ui.menuOpen()) { e.preventDefault(); A.ui.closeMenu(); return; }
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
