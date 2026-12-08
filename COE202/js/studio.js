/* COE 202 "Studio" UI engine — sidebar, progress, XP/streak, on-this-page rail, drawer, shortcuts.
   Plain ES5, no dependencies. Everything is built once and only touched on user actions,
   with IntersectionObserver for reading progress, so it stays light on phones and tablets. */
(function () {
    'use strict';
    var root = document.documentElement;
    var UI_KEY = 'coe202_portal_ui';
    var KEY = 'coe202_portal_studio_v1';
    var GROUPS = [['Major 1', 1, 5], ['Major 2', 6, 9], ['Final', 10, 13]];
    var ICONS = {
        learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>',
        bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
        m2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
        menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
    };

    /* ---------------- state ---------------- */
    function currentProf() {
        try {
            if (typeof getCurrentProfile === 'function') return getCurrentProfile();
            var s = (localStorage.getItem('coe202_portal_device_auth') || localStorage.getItem('term261_shared_auth') || '').trim().toLowerCase();
            if (s === 'pass' || s === 'pine' || s === 'full') return s;
        } catch (e) {}
        return 'pass';
    }
    function profileKey(prof) { return KEY + '_' + (prof || currentProf()); }
    function loadState(prof) {
        var p = prof || currentProf(), out = null;
        try {
            var raw = localStorage.getItem(profileKey(p));
            if (raw) out = JSON.parse(raw);
            else if (p === 'pass') {
                var legacy = localStorage.getItem(KEY);
                if (legacy) {
                    out = JSON.parse(legacy);
                    localStorage.setItem(profileKey(p), legacy);
                }
            }
        } catch (e) { out = null; }
        out = (out && typeof out === 'object') ? out : {};
        out.read = out.read || {}; out.qc = out.qc || {}; out.bank = out.bank || {}; out.xp = Number(out.xp) || 0; out.days = Array.isArray(out.days) ? out.days : [];
        return out;
    }
    var S = loadState();
    var saveTimer = null;
    function writeLocalState() {
        try {
            var p = currentProf(), json = JSON.stringify(S);
            localStorage.setItem(profileKey(p), json);
            if (p === 'pass') localStorage.setItem(KEY, json);
        } catch (e) {}
    }
    function save(skipCloud) {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            writeLocalState();
            if (!skipCloud && typeof scheduleCloudSync === 'function') scheduleCloudSync();
        }, 300);
    }
    function dayStr(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
    function touchDay() {
        var t = dayStr(new Date());
        if (S.days[S.days.length - 1] !== t) { S.days.push(t); if (S.days.length > 90) S.days = S.days.slice(-90); save(); }
    }
    function streak() {
        var set = {}, n = 0, d = new Date();
        S.days.forEach(function (x) { set[x] = 1; });
        if (!set[dayStr(d)]) d.setDate(d.getDate() - 1);
        while (set[dayStr(d)]) { n++; d.setDate(d.getDate() - 1); }
        return n;
    }

    /* ---------------- look switch ---------------- */
    function isStudio() { return root.getAttribute('data-ui') === 'studio'; }
    function syncToggle() {
        var b = document.getElementById('uiToggle');
        if (!b) return;
        b.setAttribute('aria-checked', isStudio() ? 'true' : 'false');
        b.title = isStudio() ? 'Switch back to the classic look' : 'Try the new look';
    }
    window.toggleStudioUI = function () {
        var next = isStudio() ? 'classic' : 'studio';
        root.setAttribute('data-ui', next);
        try { localStorage.setItem(UI_KEY, next); } catch (e) {}
        root.classList.remove('st-drawer-open');
        syncToggle();
        if (next === 'studio') { build(); refresh(); }
        if (typeof invalidateScrollProgress === 'function') invalidateScrollProgress();
    };

    /* ---------------- helpers ---------------- */
    function $(s, r) { return (r || document).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
    function activeVid() {
        try { if (typeof portalState !== 'undefined' && portalState.activeTopic) return portalState.activeTopic; } catch (e) {}
        var p = $('.topic-page-unit[style*="block"]');
        return p ? p.id.replace('page-', '') : 'v1';
    }
    function activeTab() {
        try { if (typeof portalState !== 'undefined' && portalState.activeTab) return portalState.activeTab; } catch (e) {}
        return 'notes';
    }
    function cardsOf(vid) {
        var page = document.getElementById('page-' + vid);
        return page ? $$('.page-stream > .section-card[id]:not(.lesson-video-block)', page) : [];
    }
    var infoCache = {};
    function info(vid) {
        if (!infoCache[vid]) {
            var page = document.getElementById('page-' + vid);
            infoCache[vid] = {
                cards: cardsOf(vid).map(function (c) { return c.id; }),
                qcs: page ? page.querySelectorAll('.quick-check').length : 0,
                examples: page ? page.querySelectorAll('.example').length : 0,
                minutes: 0
            };
        }
        return infoCache[vid];
    }
    function pct(vid) {
        var i = info(vid), r = S.read[vid] || {}, q = S.qc[vid] || {};
        var done = i.cards.filter(function (id) { return r[id]; }).length + Object.keys(q).length;
        var total = i.cards.length + i.qcs;
        return total ? Math.min(100, Math.round(100 * done / total)) : 0;
    }
    function bankAnswered() {
        try { if (typeof APP !== 'undefined' && APP.progress) return Object.keys(APP.progress).length; } catch (e) {}
        return 0;
    }
    function bankTotal() { return (window.COURSE_BANK || []).length; }

    /* ---------------- toast ---------------- */
    var toastEl, toastTimer;
    function toast(msg) {
        if (!isStudio()) return;
        if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'st-toast st-only'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
        toastEl.textContent = msg;
        toastEl.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
    }
    function addXp(n, why) {
        var before = S.xp;
        S.xp += n; touchDay(); save();
        if (why) toast('+' + n + ' XP · ' + why);
        if (Math.floor(before / 250) !== Math.floor(S.xp / 250)) setTimeout(function () { toast('Level ' + (Math.floor(S.xp / 250) + 1) + ' reached — keep going!'); }, 2300);
    }

    /* ---------------- build (once) ---------------- */
    var built = false, sidebar, toc, chapterBtns = {}, modeBtns = {};
    function build() {
        if (built || !isStudio()) return;
        built = true;
        var nav = $('.nav-inner-container');
        if (nav && !document.getElementById('stMenuBtn')) {
            var mb = document.createElement('button');
            mb.type = 'button'; mb.id = 'stMenuBtn'; mb.className = 'st-menu-btn st-only';
            mb.setAttribute('aria-label', 'Open chapters and progress'); mb.innerHTML = ICONS.menu;
            mb.addEventListener('click', function () { root.classList.toggle('st-drawer-open'); });
            nav.insertBefore(mb, nav.firstChild);
        }

        sidebar = document.createElement('aside');
        sidebar.className = 'st-sidebar st-only'; sidebar.setAttribute('aria-label', 'Chapters and progress');
        var h = '<div class="st-side-scroll"><div class="st-me">' +
            '<div class="st-ring-wrap"><svg class="st-ring" viewBox="0 0 60 60"><circle class="st-ring-bg" cx="30" cy="30" r="25"/>' +
            '<circle class="st-ring-fg" cx="30" cy="30" r="25" stroke-dasharray="157.1" stroke-dashoffset="157.1"/></svg><b id="stRingPct">0%</b></div>' +
            '<div class="st-me-text"><div class="st-me-title">Your COE 202 journey</div><div class="st-me-sub" id="stMeSub"></div>' +
            '<div class="st-chips"><span class="st-chip" id="stStreak"></span><span class="st-chip" id="stXp"></span></div></div></div>' +
            '<div class="st-modes">' +
            '<button type="button" class="st-mode" data-tab="notes">' + ICONS.learn + 'Learn</button>' +
            '<button type="button" class="st-mode" data-tab="exambank">' + ICONS.bank + 'Practice</button>' +
            '<button type="button" class="st-mode" data-tab="major2">' + ICONS.m2 + 'Major 2</button></div>';
        var titles = (typeof SHORT_TITLES !== 'undefined') ? SHORT_TITLES : [];
        GROUPS.forEach(function (g) {
            h += '<div class="st-group"><span>' + g[0] + '</span><span id="stGrp' + g[1] + '"></span></div>';
            for (var k = g[1]; k <= g[2]; k++) {
                var t = (titles[k - 1] || ('Chapter ' + k)).replace(/^\d+\.\s*Ch\d+\s*/, '');
                h += '<button type="button" class="st-ch" data-vid="v' + k + '"><span class="st-ch-num">' + k + '</span>' +
                    '<span><span class="st-ch-title">' + t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span><span class="st-ch-bar"><i></i></span></span>' +
                    '<span class="st-ch-pct">0%</span></button>';
            }
        });
        h += '</div><div class="st-side-foot"><span><kbd>[</kbd> <kbd>]</kbd> chapters &middot; <kbd>F</kbd> focus</span>' +
            '<button type="button" class="st-link-btn" id="stFocusBtn">Focus</button></div>';
        sidebar.innerHTML = h;
        document.body.appendChild(sidebar);

        var scrim = document.createElement('div');
        scrim.className = 'st-scrim st-only';
        scrim.addEventListener('click', function () { root.classList.remove('st-drawer-open'); });
        document.body.appendChild(scrim);

        $$('.st-ch', sidebar).forEach(function (b) {
            chapterBtns[b.getAttribute('data-vid')] = b;
            b.addEventListener('click', function () {
                var vid = b.getAttribute('data-vid');
                if (activeTab() !== 'notes' && typeof switchTab === 'function') switchTab('notes');
                if (typeof switchTopic === 'function') switchTopic(vid);
                window.scrollTo(0, 0);
                root.classList.remove('st-drawer-open');
            });
        });
        $$('.st-mode', sidebar).forEach(function (b) {
            modeBtns[b.getAttribute('data-tab')] = b;
            b.addEventListener('click', function () {
                if (typeof switchTab === 'function') switchTab(b.getAttribute('data-tab'));
                root.classList.remove('st-drawer-open');
            });
        });
        document.getElementById('stFocusBtn').addEventListener('click', toggleFocus);

        toc = document.createElement('nav');
        toc.className = 'st-toc st-only'; toc.setAttribute('aria-label', 'On this page');
        document.body.appendChild(toc);

        $$('.page-header').forEach(function (hd) {
            var sec = hd.closest('.topic-page-unit');
            if (!sec || hd.querySelector('.st-hero-meta')) return;
            var vid = sec.id.replace('page-', '');
            var m = document.createElement('div');
            m.className = 'st-hero-meta st-only'; m.setAttribute('data-vid', vid);
            m.innerHTML = '<div class="st-hero-bar"><i></i></div><div class="st-hero-stats"></div>';
            hd.appendChild(m);
        });
    }

    /* ---------------- refresh (cheap, on events) ---------------- */
    function refreshHero(vid) {
        var m = $('.st-hero-meta[data-vid="' + vid + '"]');
        if (!m) return;
        var i = info(vid), p = pct(vid), r = S.read[vid] || {}, q = S.qc[vid] || {};
        if (!i.minutes) {   // counted lazily, only for the chapter being viewed
            var page = document.getElementById('page-' + vid);
            i.minutes = Math.max(5, Math.round(((page && page.textContent) || '').split(/\s+/).length / 180));
        }
        var read = i.cards.filter(function (id) { return r[id]; }).length;
        m.firstChild.firstChild.style.width = p + '%';
        m.lastChild.innerHTML = '<span><b>' + p + '%</b> complete</span><span><b>' + read + '/' + i.cards.length + '</b> sections read</span>' +
            '<span><b>' + Object.keys(q).length + '/' + i.qcs + '</b> quick checks</span><span><b>' + i.examples + '</b> worked examples</span>' +
            '<span>about <b>' + i.minutes + ' min</b></span>';
    }
    function refresh() {
        if (!built || !isStudio()) return;
        var vid = activeVid(), tab = activeTab(), sum = 0;
        Object.keys(chapterBtns).forEach(function (v) {
            var b = chapterBtns[v], p = pct(v); sum += p;
            b.classList.toggle('is-active', tab === 'notes' && v === vid);
            b.classList.toggle('is-done', p >= 100);
            b.querySelector('.st-ch-bar i').style.width = p + '%';
            b.querySelector('.st-ch-pct').textContent = p >= 100 ? '✓' : p + '%';
        });
        GROUPS.forEach(function (g) {
            var s = 0, n = 0;
            for (var k = g[1]; k <= g[2]; k++) { s += pct('v' + k); n++; }
            var el = document.getElementById('stGrp' + g[1]); if (el) el.textContent = Math.round(s / n) + '%';
        });
        Object.keys(modeBtns).forEach(function (t) { modeBtns[t].classList.toggle('is-active', t === tab); });
        var overall = Math.round(sum / 13);
        var fg = $('.st-ring-fg', sidebar); if (fg) fg.style.strokeDashoffset = (157.1 * (1 - overall / 100)).toFixed(1);
        document.getElementById('stRingPct').textContent = overall + '%';
        var sk = streak();
        document.getElementById('stStreak').textContent = sk + '-day streak';
        document.getElementById('stXp').textContent = S.xp + ' XP · Lv ' + (Math.floor(S.xp / 250) + 1);
        document.getElementById('stMeSub').textContent = bankAnswered() + ' of ' + bankTotal() + ' bank questions tried';
        refreshHero(vid);
    }

    /* ---------------- reading tracker + on-this-page rail ---------------- */
    var io = null, tocLinks = {}, dwell = {};
    function markRead(vid, id) {
        S.read[vid] = S.read[vid] || {};
        if (S.read[vid][id]) return;
        S.read[vid][id] = 1;
        var c = document.getElementById(id); if (c) c.classList.add('st-read');
        if (tocLinks[id]) tocLinks[id].classList.add('is-read');
        addXp(2);
        var p = pct(vid);
        if (p >= 100) toast('Chapter complete — brilliant work!');
        refresh();
    }
    function watch() {
        if (!built || !isStudio()) return;
        var vid = activeVid(), cards = cardsOf(vid), r = S.read[vid] || {};
        cards.forEach(function (c) { c.classList.toggle('st-read', !!r[c.id]); });
        // rail
        tocLinks = {};
        var h = '<div class="st-toc-title">On this page</div>';
        cards.forEach(function (c) {
            var t = c.querySelector('.card-title');
            h += '<a data-id="' + c.id + '"' + (r[c.id] ? ' class="is-read"' : '') + '>' + (t ? t.textContent.replace(/</g, '&lt;') : c.id) + '</a>';
        });
        toc.innerHTML = h;
        $$('a', toc).forEach(function (a) {
            var id = a.getAttribute('data-id'); tocLinks[id] = a;
            a.addEventListener('click', function () { if (typeof teleportTo === 'function') teleportTo(id); });
        });
        toc.classList.toggle('is-on', activeTab() === 'notes' && cards.length > 0);
        // observer
        if (io) io.disconnect();
        Object.keys(dwell).forEach(function (k) { clearTimeout(dwell[k]); }); dwell = {};
        if (!('IntersectionObserver' in window) || activeTab() !== 'notes') return;
        io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                var id = e.target.id;
                if (e.isIntersecting && tocLinks[id]) {
                    Object.keys(tocLinks).forEach(function (k) { tocLinks[k].classList.toggle('is-active', k === id); });
                }
                var need = Math.min(e.boundingClientRect.height * 0.6, window.innerHeight * 0.55);
                if (e.isIntersecting && e.intersectionRect.height >= need) {
                    if (!dwell[id]) dwell[id] = setTimeout(function () { dwell[id] = null; markRead(vid, id); }, 1500);
                } else if (dwell[id]) { clearTimeout(dwell[id]); dwell[id] = null; }
            });
        }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
        cards.forEach(function (c) { io.observe(c); });
    }

    /* ---------------- hook the portal's own navigation ---------------- */
    function wrap(name, after) {
        var orig = window[name];
        if (typeof orig !== 'function') return;
        window[name] = function () {
            var res = orig.apply(this, arguments);
            try { after.apply(this, arguments); } catch (e) {}
            return res;
        };
    }
    wrap('switchTopic', function () { refresh(); watch(); });
    wrap('switchTab', function () { refresh(); watch(); });
    wrap('selectPracticeChoice', function (qid) {
        var p = (typeof APP !== 'undefined' && APP.progress) ? APP.progress[qid] : null;
        S.bank = S.bank || {};
        if (p && !S.bank[qid]) { S.bank[qid] = 1; addXp(p.correct ? 5 : 1, p.correct ? 'correct!' : 'keep practising'); }
        refresh();
    });

    // Quick checks (graded by the portal; we only record the outcome)
    document.addEventListener('click', function (ev) {
        var opt = ev.target && ev.target.closest ? ev.target.closest('.quick-check .options > div') : null;
        if (!opt) return;
        setTimeout(function () {
            var qc = opt.closest('.quick-check'), page = opt.closest('.topic-page-unit');
            if (!qc || !page || !qc.querySelector('.is-correct')) return;
            var vid = page.id.replace('page-', ''), idx = $$('.quick-check', page).indexOf(qc);
            S.qc[vid] = S.qc[vid] || {};
            if (S.qc[vid][idx] !== undefined) return;
            var ok = opt.classList.contains('is-correct');
            S.qc[vid][idx] = ok ? 1 : 0;
            addXp(ok ? 10 : 3, ok ? 'nailed it' : 'good try — read the reason');
            refresh();
        }, 0);
    }, true);

    /* ---------------- focus mode + shortcuts ---------------- */
    function toggleFocus() {
        root.classList.toggle('st-focus');
        toast(root.classList.contains('st-focus') ? 'Focus mode on (press F to exit)' : 'Focus mode off');
    }
    document.addEventListener('keydown', function (e) {
        if (!isStudio() || e.ctrlKey || e.metaKey || e.altKey) return;
        var t = e.target, tag = t && t.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
        if (e.key === 'Escape') { root.classList.remove('st-drawer-open'); return; }
        if (activeTab() !== 'notes') return;
        var n = parseInt(activeVid().slice(1), 10);
        if (e.key === ']' && n < 13 && typeof switchTopic === 'function') { switchTopic('v' + (n + 1)); window.scrollTo(0, 0); }
        else if (e.key === '[' && n > 1 && typeof switchTopic === 'function') { switchTopic('v' + (n - 1)); window.scrollTo(0, 0); }
        else if (e.key === 'f' || e.key === 'F') toggleFocus();
    });

    window.COE202StudioSync = {
        getState: function () {
            return {
                read: S.read || {},
                qc: S.qc || {},
                bank: S.bank || {},
                xp: Number(S.xp) || 0,
                days: Array.isArray(S.days) ? S.days.slice(-90) : []
            };
        },
        mergeState: function (incoming) {
            if (!incoming || typeof incoming !== 'object') return false;
            var changed = false;
            if (incoming.read && typeof incoming.read === 'object') {
                Object.keys(incoming.read).forEach(function (vid) {
                    var incVid = incoming.read[vid];
                    if (!incVid || typeof incVid !== 'object') return;
                    S.read[vid] = S.read[vid] || {};
                    Object.keys(incVid).forEach(function (id) {
                        if (incVid[id] && !S.read[vid][id]) { S.read[vid][id] = 1; changed = true; }
                    });
                });
            }
            if (incoming.qc && typeof incoming.qc === 'object') {
                Object.keys(incoming.qc).forEach(function (vid) {
                    var incQc = incoming.qc[vid];
                    if (!incQc || typeof incQc !== 'object') return;
                    S.qc[vid] = S.qc[vid] || {};
                    Object.keys(incQc).forEach(function (idx) {
                        if (S.qc[vid][idx] === undefined || (incQc[idx] === 1 && S.qc[vid][idx] === 0)) {
                            S.qc[vid][idx] = incQc[idx];
                            changed = true;
                        }
                    });
                });
            }
            if (incoming.bank && typeof incoming.bank === 'object') {
                S.bank = S.bank || {};
                Object.keys(incoming.bank).forEach(function (qid) {
                    if (incoming.bank[qid] && !S.bank[qid]) { S.bank[qid] = 1; changed = true; }
                });
            }
            if (typeof incoming.xp === 'number' && incoming.xp > (S.xp || 0)) {
                S.xp = incoming.xp;
                changed = true;
            }
            if (Array.isArray(incoming.days)) {
                var dayMap = {};
                (S.days || []).forEach(function (d) { dayMap[d] = 1; });
                incoming.days.forEach(function (d) { if (d && !dayMap[d]) { dayMap[d] = 1; changed = true; } });
                if (changed) S.days = Object.keys(dayMap).sort().slice(-90);
            }
            if (changed) {
                writeLocalState();
                if (built && isStudio()) { refresh(); watch(); }
            }
            return changed;
        },
        reloadProfile: function (prof) {
            S = loadState(prof);
            touchDay();
            if (built && isStudio()) { refresh(); watch(); }
        },
        recordBankAttempt: function (qid, isCorrect) {
            if (!qid) return;
            S.bank = S.bank || {};
            if (!S.bank[qid]) {
                S.bank[qid] = 1;
                addXp(isCorrect ? 5 : 1, isCorrect ? 'correct!' : 'keep practising');
            }
            refresh();
        }
    };

    /* ---------------- start ---------------- */
    function start() {
        syncToggle();
        touchDay();
        if (isStudio()) { build(); refresh(); watch(); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); });
    else start();
})();
