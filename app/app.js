/* =====================================================================
   Term 261 · app.js
   Views: frame, home, course overview, practice, mock exam, print.
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A, doc = document, root = doc.documentElement, I = A.icon, esc = A.esc;
    var main, rail, topbar, toTop;
    /* every view change sets its own scroll, so a reload must not jump to an old offset */
    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}

    /* ---------------- frame ----------------
       One sticky header (.chead) holds the phone top bar and the course tabs,
       so the tabs stay on screen on every page; views swap below it. */
    var views, chead, cbar, cbarFor = null;
    var TABS = [['overview', '', 'overview', 'Overview'], ['notes', '/notes', 'book', 'Notes'], ['practice', '/practice', 'practice', 'Practice'], ['mock', '/mock', 'clock', 'Mock<span class="tl-x"> exam</span>'], ['print', '/print', 'printer', 'Print']];
    var PAGES = TABS.map(function (t) { return t[0]; });
    function frame() {
        doc.body.insertAdjacentHTML('afterbegin', '<div class="amb" aria-hidden="true"></div>');
        rail = A.el('<nav class="rail glass" aria-label="Main"></nav>');
        main = A.el('<main class="main" id="main"></main>');
        chead = A.el('<div class="chead"></div>');
        topbar = A.el('<header class="topbar"></header>');
        cbar = A.el('<header class="cbar" hidden></header>');
        views = A.el('<div class="views"></div>');
        toTop = A.el('<button class="to-top" type="button" aria-label="Back to top">' + I('up') + '</button>');
        chead.appendChild(topbar); chead.appendChild(cbar); main.appendChild(chead); main.appendChild(views);
        doc.body.appendChild(rail); doc.body.appendChild(main); doc.body.appendChild(toTop);
        doc.body.appendChild(A.el('<div id="printRoot"></div>'));
        doc.body.appendChild(A.el('<button class="rail-peek" type="button" data-act="rail" title="Show sidebar (\\)" aria-label="Show sidebar">' + I('sidebar') + '</button>'));
        toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: A.motionOK() ? 'smooth' : 'auto' }); });
        var lastY = 0, raf = 0, holdUntil = 0;
        /* a jump to a heading keeps the phone top bar tucked away until it lands,
           so the header height (and the landing spot) does not change mid-scroll */
        A.holdHeader = function (ms) { holdUntil = Date.now() + (ms || 1600); root.classList.add('scroll-down'); };
        window.addEventListener('scroll', function () {
            if (raf) return;
            raf = requestAnimationFrame(function () {
                raf = 0; var y = window.scrollY;
                /* the page reads its layout first; class changes come after, so a frame never lays out twice */
                if (A.view && A.view.onScroll) A.view.onScroll();
                toTop.classList.toggle('on', y > innerHeight * 1.4);
                if (Date.now() < holdUntil) lastY = y;
                else if (Math.abs(y - lastY) > 8) { root.classList.toggle('scroll-down', y > lastY && y > 140); lastY = y; }
                root.classList.toggle('scrolled', y > 4);
            });
        }, { passive: true });
        /* Auto glass, second check: time real frames while the user scrolls. If this
           device cannot keep up (median frame slower than ~36 fps over a few scrolls),
           switch to the light look and remember it for two weeks. */
        (function () {
            try { var t = +localStorage.getItem('t261_fxslow_at') || 0; if (t && Date.now() - t > 14 * 864e5) { localStorage.removeItem('t261_fxslow'); localStorage.removeItem('t261_fxslow_at'); } } catch (e) {}
            var samples = [], gestures = 0, running = false, done = false;
            function measure() {
                if (done || running || A.prefs.fx !== 'auto' || A.fxLevel() !== 'on') return;
                running = true; gestures++;
                var last = 0, until = performance.now() + 700;
                requestAnimationFrame(function f(t) {
                    if (doc.hidden || root.classList.contains('vt-on')) { running = false; return; }
                    if (last) samples.push(t - last); last = t;
                    if (t < until) return requestAnimationFrame(f);
                    running = false;
                    if (samples.length < 45 || gestures < 2) return;
                    done = true; window.removeEventListener('scroll', measure);
                    var s2 = samples.slice().sort(function (a, b) { return a - b; });
                    if (s2[Math.floor(s2.length / 2)] > 28) { try { localStorage.setItem('t261_fxslow_at', String(Date.now())); } catch (e) {} A.markSlow(); }
                });
            }
            window.addEventListener('scroll', measure, { passive: true });
        })();
        /* the header's height drives every sticky offset below it */
        var setH = function () { root.style.setProperty('--chead-h', chead.offsetHeight + 'px'); root.style.setProperty('--tb-h', (topbar.offsetHeight || 0) + 'px'); };
        if (window.ResizeObserver) new ResizeObserver(setH).observe(chead); else window.addEventListener('resize', setH);
        setH();
        doc.addEventListener('click', function (e) {
            var b = e.target.closest('[data-act]'); if (!b) return;
            var a = b.dataset.act;
            if (a === 'pal') A.openPalette(); else if (a === 'appear') A.openSettings(); else if (a === 'keys') A.openKeys();
            else if (a === 'dark') A.toggleDark(); else if (a === 'profile') A.openProfile(); else if (a === 'rail') A.toggleRail();
            else if (a === 'cmenu') courseMenu(b); else if (a === 'archived') archMenu(b);
        });
        doc.addEventListener('visibilitychange', function () { root.classList.toggle('paused', doc.hidden); });
        railInteractions();
        focusCapsule();
        var sig = '';
        A.on('prefs', function () {
            A.sortCourses();
            var p = A.prefs, s2 = A.COURSES.map(function (c) { return c.id; }).join() + '|' + (p.hidden || []).join() + '|' + p.name + '|' + p.railStyle + '|' + p.railPos + '|' + p.tabStyle;
            if (sig && s2 !== sig && A.route) {
                var homeSig = sig.split('|').slice(0, 3).join('|') !== s2.split('|').slice(0, 3).join('|');
                drawChrome(true);
                if (A.route.page === 'home' && homeSig && !A.layerOpen()) A.render();
            }
            sig = s2;
            var d = A.$('[data-act="dark"]', topbar), dk = A.THEMES[A.theme()].dark ? 'sun' : 'moon'; if (d && d.dataset.ic !== dk) { d.dataset.ic = dk; d.innerHTML = I(dk); }
            requestAnimationFrame(function () { segInd(cbar, true); });
        });
        A.on('syncstate', function (st) { A.$$('.sdot').forEach(function (d) { d.dataset.state = st; }); });
        A.on('account', function () { if (!A.route) return; drawChrome(true); if (A.route.page === 'home' && !A.layerOpen()) A.render(); });
        A.on('progress', function (id) { if (A.route && A.route.course && A.route.course.id === id) cbarProgress(A.route.course); });
    }
    /* focus capsule: a 25-minute timer ring while focus mode is on, with a summary at the end */
    function focusCapsule() {
        var KEY = 't261_fcap', DUR = 25 * 60e3;
        var el = A.el('<button type="button" class="fcap" aria-label="Focus timer. Click to pause or resume"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" pathLength="100"></circle><circle class="v" cx="20" cy="20" r="16" pathLength="100" transform="rotate(-90 20 20)"></circle></svg><span class="fcap-t"><b>25:00</b><small>Focus</small></span></button>');
        doc.body.appendChild(el);
        function get() { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
        function put(v) { try { if (v) sessionStorage.setItem(KEY, JSON.stringify(v)); else sessionStorage.removeItem(KEY); } catch (e) {} }
        function used(f) { return f.used + (f.paused || f.done ? 0 : Date.now() - f.at); }
        function tally(f) {
            var n = 0, k = 0;
            Object.keys(A.stores || {}).forEach(function (id) { var S = A.stores[id], pr = S.progress; Object.keys(pr).forEach(function (q) { var r = pr[q], t = r && (r.timestamp || r.ts); if (t >= f.start) { n++; if (r.shown !== false && r.correct) k++; } }); });
            return { n: n, k: k };
        }
        function summary(f, why) {
            var t = tally(f), mins = Math.max(1, Math.round(used(f) / 60e3));
            A.toast(why + ': ' + mins + ' min · ' + t.n + ' answered' + (t.n ? ' · ' + t.k + ' correct' : ''), 'focus');
        }
        function start() { var f = { start: Date.now(), at: Date.now(), used: 0, paused: false, done: false }; put(f); return f; }
        function draw() {
            var f = get(), on = root.classList.contains('focus');
            el.classList.toggle('on', on);
            if (!on) return;
            if (!f) f = start();
            var u = Math.min(DUR, used(f)), left = Math.max(0, DUR - u);
            if (!f.done && left <= 0) { f.used = DUR; f.done = true; put(f); summary(f, 'Focus session complete'); }
            var m = Math.floor(left / 60e3), sec = Math.floor(left / 1e3) % 60;
            el.querySelector('b').textContent = f.done ? 'Done' : m + ':' + (sec < 10 ? '0' : '') + sec;
            el.querySelector('small').textContent = f.done ? 'Click for another 25' : (f.paused ? 'Paused' : 'Focus');
            el.querySelector('.v').setAttribute('stroke-dasharray', (100 - u / DUR * 100).toFixed(2) + ' 100');
            el.classList.toggle('paused', !!f.paused); el.classList.toggle('done', !!f.done);
        }
        el.addEventListener('click', function () {
            var f = get(); if (!f) return;
            if (f.done) start();
            else if (f.paused) { f.paused = false; f.at = Date.now(); put(f); }
            else { f.used = used(f); f.paused = true; put(f); }
            draw();
        });
        A.on('focus', function (on) {
            var f = get();
            if (on) { if (!f || f.done) start(); }
            else if (f) { if (!f.done && used(f) >= 60e3) summary(f, 'Focus session'); put(null); }
            draw();
        });
        setInterval(function () { if (root.classList.contains('focus') && !doc.hidden) draw(); }, 1000);
        setTimeout(draw, 300);
    }

    /* ---------------- sidebar ---------------- */
    function railItem(x, i, c) {
        return '<div class="ritem" data-c="' + x.id + '" role="listitem"><a class="rbtn" href="#/' + x.slug + '" data-c="' + x.id + '" draggable="false" title="' + esc(x.code + ' · ' + x.name) + ' (Alt ' + (i + 1) + ')"' + (c === x ? ' aria-current="page"' : '') + '><span class="mono">' + x.short + '</span><span class="rl">' + x.code.split(' ')[1] + '</span><span class="rw"><b>' + esc(x.code) + '</b><small>' + esc(x.name) + '</small></span></a>' +
            '<button type="button" class="rmore" data-rmore="' + x.id + '" data-nodrag tabindex="-1" aria-label="Options for ' + esc(x.code) + '">' + I('more') + '</button></div>';
    }
    function drawRail(c) {
        var vis = A.visibleCourses(), hid = A.prefs.hidden || [], arch = A.COURSES.filter(function (x) { return hid.indexOf(x.id) >= 0; });
        var nm = A.displayName(), acct = A.account();
        rail.innerHTML = '<a class="mark" href="#/" aria-label="Home (Alt 0)" title="Home (Alt 0)"' + (c ? '' : ' aria-current="page"') + '>261</a><div class="rail-sep"></div>' +
            '<div class="rail-courses" role="list" aria-label="Courses. Drag to reorder.">' + vis.map(function (x, i) { return railItem(x, i, c); }).join('') + '</div>' +
            (arch.length ? '<button class="rbtn rarch" type="button" data-act="archived" aria-haspopup="menu" title="Archived courses">' + I('archive') + '<span class="rl">Archive</span><span class="rw"><b>Archived</b><small>' + arch.length + ' course' + (arch.length > 1 ? 's' : '') + '</small></span><span class="rbadge">' + arch.length + '</span></button>' : '') +
            '<div class="rail-grow"></div>' +
            '<button class="rbtn" type="button" data-act="pal" title="Search (' + A.mod + ' K)">' + I('search') + '<span class="rl">Search</span><span class="rw"><b>Search</b><small>' + A.mod + ' K</small></span></button>' +
            '<button class="rbtn" type="button" data-act="appear" title="Settings (Shift T)">' + I('gear') + '<span class="rl">Settings</span><span class="rw"><b>Settings</b><small>Look, layout, motion</small></span></button>' +
            '<button class="rbtn rkeys" type="button" data-act="keys" title="Shortcuts (?)">' + I('keyboard') + '<span class="rl">Keys</span><span class="rw"><b>Shortcuts</b><small>Press ?</small></span></button>' +
            '<button class="rbtn acct-rb" type="button" data-act="profile" title="' + esc(nm ? nm + (acct ? ' · synced as ' + acct.username : ' · this device') : 'Account and sync') + '">' + (nm ? '<span class="av">' + esc(nm.slice(0, 2).toUpperCase()) + '</span>' : I('user')) + '<i class="sdot" data-state="' + A.sync.state + '"></i><span class="rl acct-rl">' + esc(nm || 'Account') + '</span><span class="rw"><b>' + esc(nm || 'Account') + '</b><small>' + (acct ? 'Synced as ' + esc(acct.username) : 'Sync is off') + '</small></span></button>' +
            '<div class="rail-sep"></div><button class="rbtn" type="button" data-act="rail" title="Hide sidebar (\\)" aria-label="Hide sidebar">' + I('sidebar') + '<span class="rl">Hide</span><span class="rw"><b>Hide sidebar</b><small>Press \\</small></span></button>';
    }
    function moveCourse(id, d) {
        var ids = A.visibleCourses().map(function (x) { return x.id; }), i = ids.indexOf(id), j = i + d;
        if (i < 0 || j < 0 || j >= ids.length) return;
        ids.splice(i, 1); ids.splice(j, 0, id); saveOrder(ids);
    }
    function saveOrder(ids, placed) {
        var hid = A.prefs.hidden || [];
        var before = {}; A.$$('.ritem', rail).forEach(function (x, i) { before[x.dataset.c] = placed ? placed[i] : x.getBoundingClientRect(); });
        A.prefs.order = ids.concat(A.COURSES.map(function (x) { return x.id; }).filter(function (id) { return hid.indexOf(id) >= 0; }));
        A.savePrefs();
        if (!A.ui.full()) return;
        A.$$('.ritem', rail).forEach(function (x) {
            var r0 = before[x.dataset.c]; if (!r0) return;
            var r1 = x.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
            if (Math.abs(dx) + Math.abs(dy) < 1) return;
            A.ui.anim(x, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: A.ui.ms(480), easing: 'cubic-bezier(.2, .9, .1, 1)' });
        });
    }
    function railMenu(id, anchor, point) {
        var x = A.courseById(id); if (!x) return;
        var vis = A.visibleCourses(), i = vis.indexOf(x), vert = A.prefs.railPos === 'top' || A.prefs.railPos === 'bottom';
        A.ui.menu(anchor, [
            { head: x.code + ' · ' + x.name },
            { label: 'Overview', icon: 'overview', run: function () { A.go('#/' + x.slug); } },
            { label: x.notes ? 'Notes' : 'Papers', icon: 'book', run: function () { A.go('#/' + x.slug + '/notes'); } },
            { label: 'Practice', icon: 'practice', run: function () { A.go('#/' + x.slug + '/practice'); } },
            { label: 'Mock exam', icon: 'clock', run: function () { A.go('#/' + x.slug + '/mock'); } },
            { sep: true },
            { label: vert ? 'Move left' : 'Move up', icon: vert ? 'prev' : 'up', disabled: i <= 0, run: function () { moveCourse(id, -1); } },
            { label: vert ? 'Move right' : 'Move down', icon: vert ? 'next' : 'down', disabled: i < 0 || i >= vis.length - 1, run: function () { moveCourse(id, 1); } },
            { label: 'Archive', icon: 'archive', run: function () { A.archive(id, true); } }
        ], { point: point, label: x.code + ' options', side: point ? null : (A.prefs.railPos === 'right' ? 'left' : null) });
    }
    function archMenu(anchor) {
        var hid = A.prefs.hidden || [], arch = A.COURSES.filter(function (x) { return hid.indexOf(x.id) >= 0; });
        var items = [{ head: 'Archived courses' }];
        if (!arch.length) items.push({ note: 'Nothing archived. Right-click a course in the sidebar to archive it.' });
        arch.forEach(function (x) { items.push({ label: x.code, sub: x.name, mono: x.short, c: x.id, after: '<span class="mi-chip">' + I('unarchive') + 'Restore</span>', run: function () { A.archive(x.id, false); } }); });
        if (arch.length) { items.push({ sep: true }); arch.forEach(function (x) { items.push({ label: 'Open ' + x.code + ' without restoring', icon: 'arrow', run: function () { A.go('#/' + x.slug); } }); }); }
        items.push({ sep: true }, { label: 'Manage courses in Settings', icon: 'gear', run: function () { A.openSettings({ section: 'courses' }); } });
        A.ui.menu(anchor, items, { label: 'Archived courses', side: A.prefs.railPos === 'right' ? 'left' : null });
    }
    function courseMenu(anchor) {
        var c = A.route && A.route.course, hid = A.prefs.hidden || [];
        var items = [{ label: 'Home', icon: 'home', on: !c, run: function () { A.go('#/'); } }, { head: 'Courses' }];
        A.visibleCourses().forEach(function (x) { items.push({ label: x.code, sub: x.name, mono: x.short, c: x.id, on: x === c, run: function () { A.go('#/' + x.slug); } }); });
        var arch = A.COURSES.filter(function (x) { return hid.indexOf(x.id) >= 0; });
        if (arch.length) { items.push({ head: 'Archived' }); arch.forEach(function (x) { items.push({ label: x.code, sub: 'Archived · tap to open', mono: x.short, c: x.id, on: x === c, run: function () { A.go('#/' + x.slug); } }); }); }
        items.push({ sep: true }, { label: 'Reorder and archive', icon: 'grip', run: function () { A.openSettings({ section: 'courses' }); } });
        A.ui.menu(anchor, items, { label: 'Switch course', below: true });
    }
    function railInteractions() {
        A.ui.sortable(rail, '.rail-courses > .ritem', {
            axis: function () { return A.prefs.railPos === 'top' || A.prefs.railPos === 'bottom' ? 'x' : 'y'; },
            onDrop: function (ids, id, placed) { saveOrder(ids, placed); A.toast('Course order saved', 'grip'); },
            onHold: function (it) { railMenu(it.dataset.c, it); }
        });
        rail.addEventListener('contextmenu', function (e) {
            var it = e.target.closest('.ritem'); if (!it) return;
            e.preventDefault(); railMenu(it.dataset.c, it, e.clientX || e.clientY ? [e.clientX, e.clientY] : null);
        });
        rail.addEventListener('click', function (e) {
            var b = e.target.closest('[data-rmore]'); if (!b) return;
            e.preventDefault(); railMenu(b.dataset.rmore, b);
        });
    }

    /* ---------------- top bar (phones) and course tabs ---------------- */
    function drawTopbar(c) {
        var nm = A.displayName();
        topbar.innerHTML = '<a class="mark" href="#/" aria-label="Home">261</a>' +
            '<button type="button" class="topbar-title" data-act="cmenu" aria-haspopup="menu" title="Switch course">' + (c ? '<span class="tt-mono" data-c="' + c.id + '">' + c.short + '</span><span class="tt-t">' + esc(c.code) + '<small>' + esc(c.name) + '</small></span>' : '<span class="tt-t">Term 261<small>' + esc(nm ? nm + ' · study portal' : 'Study portal') + '</small></span>') + I('chev', 'tt-chev') + '</button>' +
            '<button class="btn icon ghost" data-act="pal" aria-label="Search">' + I('search') + '</button><button class="btn icon ghost" data-act="dark" aria-label="Light or dark">' + I(A.THEMES[A.theme()].dark ? 'sun' : 'moon') + '</button><button class="btn icon ghost" data-act="appear" aria-label="Settings">' + I('gear') + '</button>' +
            '<button class="btn icon ghost acct-tb" data-act="profile" aria-label="Account and sync">' + (nm ? '<span class="av">' + esc(nm.slice(0, 2).toUpperCase()) + '</span>' : I('user')) + '<i class="sdot" data-state="' + A.sync.state + '"></i></button>';
    }
    function drawCbar(c, page, force) {
        if (!c) { cbar.hidden = true; root.classList.remove('has-cbar'); cbarFor = null; return; }
        var fresh = cbarFor !== c.id || force;
        if (fresh) {
            cbar.innerHTML = '<div class="cbar-in"><a class="cbar-id" href="#/' + c.slug + '" title="' + esc(c.code) + ' overview"><span class="cbar-mono">' + c.short + '</span><span class="cbar-name"><b>' + esc(c.code) + '</b><small>' + esc(c.name) + '</small></span></a>' +
                '<nav class="ctabs" data-seg aria-label="' + esc(c.code) + ' sections"><span class="seg-ind"></span>' + TABS.map(function (t) {
                    return '<a class="ctab" data-pg="' + t[0] + '" href="#/' + c.slug + t[1] + '">' + I(t[2]) + '<span>' + (t[0] === 'notes' && !c.notes ? 'Papers' : t[3]) + '</span></a>';
                }).join('') + '</nav><span class="sp"></span><span class="cbar-prog" data-cprog></span>' +
                '<button class="cbar-search" type="button" data-act="pal">' + I('search') + '<span>Search</span><span class="kbd">' + A.mod + ' K</span></button></div>';
            cbarFor = c.id;
        }
        var was = cbar.hidden;
        cbar.hidden = false; root.classList.add('has-cbar');
        A.$$('.ctab', cbar).forEach(function (a) { if (a.dataset.pg === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
        segInd(cbar, fresh || was);
        cbarProgress(c);
        if (was && A.ui.full()) A.ui.anim(cbar.querySelector('.cbar-in'), [{ opacity: 0, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'none' }], { duration: A.ui.ms(480), easing: 'cubic-bezier(.2, .9, .1, 1)' });
    }
    function cbarProgress(c) {
        var box = cbar.querySelector('[data-cprog]'); if (!box || !c.questions) { if (box) box.innerHTML = ''; return; }
        var S = A.store(c), d = c.questions.filter(function (q) { return S.rec(q.id); }).length, pc = A.pct(d, c.questions.length);
        box.innerHTML = ringSVG(pc, false, 30) + '<span><b>' + pc + '%</b><small>' + d + ' of ' + c.questions.length + '</small></span>';
        box.title = d + ' of ' + c.questions.length + ' questions answered';
    }
    function drawChrome(force) {
        var r = A.route, c = r.course;
        root.setAttribute('data-course', c ? c.key : '');
        drawRail(c); drawTopbar(c); drawCbar(c, r.page, force);
    }
    function subnav() { return ''; }
    function notes(h, c, S, params) { return A.notesView(h, c, S, params); }
    function segInd(scope, still) {
        /* reads first, then writes: one layout for all the indicators instead of one per indicator */
        var jobs = [];
        A.$$('[data-seg]', scope).forEach(function (s) {
            var ind = s.querySelector('.seg-ind'), cur = s.querySelector('[aria-current="page"], [aria-pressed="true"]');
            if (!ind) return;
            if (!cur || !s.offsetWidth) { jobs.push({ ind: ind, none: !cur }); return; }
            jobs.push({ ind: ind, x: cur.offsetLeft, w: cur.offsetWidth });
        });
        jobs.forEach(function (j) {
            var ind = j.ind;
            if (j.none !== undefined) { if (j.none && ind.style.width !== '0px') ind.style.width = '0'; return; }
            var x = j.x, w = j.w, ox = +ind.dataset.x, ow = +ind.dataset.w;
            if (ox === x && ow === w && ind.style.width === w + 'px' && !ind.classList.contains('stretch')) { if (ind.classList.contains('still') !== !!still) ind.classList.toggle('still', !!still); return; }
            ind.dataset.x = x; ind.dataset.w = w;
            clearTimeout(ind._t); ind.classList.remove('stretch');
            /* liquid move: the pill first stretches over both tabs, then springs onto the new one */
            if (!still && A.motionOK() && ow && (ox !== x || ow !== w)) {
                var l = Math.min(ox, x), r = Math.max(ox + ow, x + w);
                ind.classList.remove('still'); ind.classList.add('stretch');
                ind.style.width = (r - l) + 'px'; ind.style.transform = 'translateX(' + l + 'px)';
                ind._t = setTimeout(function () { ind.classList.remove('stretch'); ind.style.width = w + 'px'; ind.style.transform = 'translateX(' + x + 'px)'; }, A.ui.ms(170));
                return;
            }
            ind.classList.toggle('still', !!still);
            ind.style.width = w + 'px'; ind.style.transform = 'translateX(' + x + 'px)';
        });
    }
    A.segInd = segInd; A.subnav = subnav;
    window.addEventListener('resize', A.debounce(function () { segInd(doc, true); }, 120));

    /* ---------------- render ---------------- */
    var lastKey = '', lastRoute = null, renderTok = 0;
    function routeKey(r) {
        if (!r.course) return 'home';
        var k = r.course.id + '/' + r.page;
        if (r.page === 'notes') k += '/' + (r.sub || '');
        if (r.page === 'mock') k += '/' + (r.params.r ? 'r' + r.params.r : (A.lsGet('t261_mockrun_' + r.course.id + '_local', null) ? 'run' : 'setup'));
        return k;
    }
    function noteDir(c, a, b) {
        if (!a) return 1; if (!b) return -1;
        var l = (c._nlist || []).map(function (x) { return x.id; });
        return l.indexOf(b) >= l.indexOf(a) ? 1 : -1;
    }
    A.render = function () {
        var r = A.parse();
        if (r.bad) { A.go('#/', true); return; }
        var tok = ++renderTok, prev = lastRoute; lastRoute = r;
        var key = routeKey(r), same = key === lastKey; lastKey = key;
        var origin = same ? null : A.ui.takeOrigin();
        var old = views && views.querySelector('.view');
        function update() {
            if (tok !== renderTok) return { el: null };
            var prevView = A.view;
            A.route = r; A.view = null;
            if (prevView && prevView.destroy) prevView.destroy();
            root.classList.remove('in-exam', 'map-open', 'split-open');
            if (!r.course || (r.page !== 'practice' && r.page !== 'notes')) root.classList.remove('focus');
            if (!r.course || r.page !== 'practice') root.classList.remove('view-list');
            drawChrome();
            A.$$('.view', views).forEach(function (n) { n.remove(); });
            var holder = A.el('<div class="view" data-page="' + (r.course ? r.page : 'home') + '"></div>');
            views.appendChild(holder);
            if (!same) window.scrollTo(0, 0);
            document.title = r.course ? r.course.code + ' · ' + ({ overview: 'Overview', notes: 'Notes', practice: 'Practice', mock: 'Mock exam', print: 'Print' }[r.page] || '') + ' · 261' : '261 · Term 261 study portal';
            return { el: holder, ready: build(holder, r) };
        }
        if (same || !old || A.ui.level() === 'off') { update(); return; }
        var o = { origin: origin };
        if (prev && prev.course && r.course === prev.course) {
            var a = PAGES.indexOf(prev.page), b = PAGES.indexOf(r.page);
            o.dir = b > a ? 1 : b < a ? -1 : 0;
            if (r.page === 'notes' && prev.page === 'notes') o.dir = noteDir(r.course, prev.sub, r.sub);
            if (!o.origin) o.origin = cbar.querySelector('.ctab[data-pg="' + r.page + '"]');
        } else if (!r.course && prev && prev.course) {
            var cid = prev.course.id;
            o.origin = null;
            o.back = function () { return views.querySelector('.dtile[data-c="' + cid + '"]'); };
        } else if (r.course && !o.origin) {
            o.origin = rail.querySelector('.rbtn[data-c="' + r.course.id + '"]');
        }
        A.ui.swap(old, update, o);
    };
    /* builds a view into its holder; returns a promise when the content is moments away (data already loaded) */
    function build(h, r) {
        if (!r.course) { home(h); return null; }
        var c = r.course, wasLoading = !c.questions;
        try { localStorage.setItem('term261_course', c.id); } catch (e) {}
        if (wasLoading) h.innerHTML = '<div class="loading"><div class="spin"></div><span>Loading ' + esc(c.code) + '</span></div>';
        var p = A.ensure(c).then(function () {
            if (A.route !== r) return;
            var qn = A.lsGet('t261_qn', {}) || {}; if (qn[c.id] !== c.questions.length) { qn[c.id] = c.questions.length; A.lsSet('t261_qn', qn); }
            var S = A.store(c);
            if (c.notes && !c._nlist) A.notesIndex(c).then(function (l) { c._nlist = l; }).catch(function () {});
            var V = { overview: overview, notes: notes, practice: practice, mock: mock, print: print }[r.page];
            if (!V) { A.go('#/' + c.slug, true); return; }
            h.innerHTML = '';
            var res = V(h, c, S, r.params);
            segInd(h, true);
            cbarProgress(c);
            if (wasLoading) A.ui.stagger(h.children);
            return res;
        }).catch(function (e) {
            console.error(e);
            h.innerHTML = '<div class="empty"><b>Could not load ' + esc(c.code) + '</b>Check your connection and try again.<br><br><button class="btn" onclick="location.reload()">Reload</button></div>';
        });
        return wasLoading ? null : p;
    }
    A.on('progress', function () { if (A.view && A.view.onProgress) A.view.onProgress(); });

    /* ---------------- home: a dashboard ---------------- */
    var DAY = 864e5;
    function midnight() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
    function csum(c) {
        var S = A.store(c), qn = A.lsGet('t261_qn', {}) || {}, tot = c.questions ? c.questions.length : (qn[c.id] || 0), d0 = midnight();
        var o = { S: S, tot: tot, done: 0, shown: 0, ok: 0, wrong: 0, today: 0, tShown: 0, tOk: 0, saved: S.saved.size };
        Object.keys(S.progress).forEach(function (k) {
            var r = S.progress[k]; if (!r || (c.byId && !c.byId[k])) return;
            o.done++;
            var mcq = r.selected && r.selected !== 'DONE', checked = mcq && r.shown !== false, ok = checked && (c.byId ? !!S.rec(k).correct : !!r.correct);
            if (checked) { o.shown++; if (ok) o.ok++; else o.wrong++; }
            if ((r.timestamp || r.ts) >= d0) { o.today++; if (checked) { o.tShown++; if (ok) o.tOk++; } }
        });
        o.acc = A.pct(o.ok, o.shown);
        return o;
    }
    function days14(courses) {
        var start = midnight() - 13 * DAY, days = [];
        for (var i = 0; i < 14; i++) days.push(0);
        courses.forEach(function (c) {
            var S = A.store(c);
            Object.keys(S.progress).forEach(function (k) { var r = S.progress[k], t = r && (r.timestamp || r.ts); if (!t || t < start) return; var j = Math.floor((t - start) / DAY); if (j >= 0 && j < 14) days[j]++; });
        });
        var streak = 0; for (var j = 13; j >= 0; j--) { if (days[j]) streak++; else if (j < 13) break; }
        return { days: days, start: start, streak: streak, total: days.reduce(function (a, b) { return a + b; }, 0) };
    }
    function greeting() { var h = new Date().getHours(); return h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }
    function lastPlace() {
        var l = A.lsGet('t261_last', null), c = l && A.courseById(l.c);
        if (!c) { var id = null; try { id = localStorage.getItem('term261_course'); } catch (e) {} c = id && A.courseById(id); l = c ? { c: c.id, page: 'practice', ts: 0 } : null; }
        return c ? { c: c, page: l.page || 'overview', sub: l.sub || '', q: l.q || '', label: l.label || '', ts: l.ts || 0 } : null;
    }
    function home(h) {
        var nm = A.displayName(), vis = A.visibleCourses(), hid = A.prefs.hidden || [], arch = A.COURSES.filter(function (x) { return hid.indexOf(x.id) >= 0; });
        var sums = {}; A.COURSES.forEach(function (c) { sums[c.id] = csum(c); });
        var today = 0, tShown = 0, tOk = 0; A.COURSES.forEach(function (c) { var s = sums[c.id]; today += s.today; tShown += s.tShown; tOk += s.tOk; });
        var m = days14(A.COURSES), goal = A.prefs.goal, lp = lastPlace();
        var date = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
        var PN = { overview: 'Overview', notes: 'Notes', practice: 'Practice', mock: 'Mock exam', print: 'Print' };
        var resume;
        if (lp) {
            var c = lp.c, s = sums[c.id], href = '#/' + c.slug + (lp.page === 'overview' ? '' : '/' + lp.page) + (lp.page === 'notes' && lp.sub ? '/' + encodeURIComponent(lp.sub) : '');
            var what = lp.page === 'practice' ? (lp.label ? 'Question ' + lp.label : 'Your next question') : (lp.page === 'notes' && lp.sub ? 'Chapter' : 'Course overview');
            resume = '<a class="dash-resume" data-c="' + c.id + '" href="' + href + '"><span class="dr-glow" aria-hidden="true"></span><span class="lbl">Pick up where you left off</span>' +
                '<span class="dr-main"><span class="dr-mono">' + c.short + '</span><span class="dr-t"><b>' + esc(c.code) + ' · ' + esc(PN[lp.page] || 'Overview') + '</b><small data-drsub>' + esc(what) + (lp.ts ? ' · ' + A.ago(lp.ts) : '') + '</small></span></span>' +
                '<span class="dr-foot"><span class="dr-prog"><span class="meter"><i style="width:' + (s.tot ? A.pct(s.done, s.tot) : 0) + '%"></i></span><small>' + s.done + (s.tot ? ' of ' + s.tot : '') + ' answered' + (s.shown ? ' · ' + s.acc + '% right' : '') + '</small></span><span class="btn primary dr-go">Resume' + I('arrow') + '</span></span></a>';
        } else {
            var f = vis[0];
            resume = '<a class="dash-resume" data-c="' + f.id + '" href="#/' + f.slug + '"><span class="dr-glow" aria-hidden="true"></span><span class="lbl">Start here</span><span class="dr-main"><span class="dr-mono">' + f.short + '</span><span class="dr-t"><b>' + esc(f.code + ' · ' + f.name) + '</b><small>' + esc(f.desc) + '</small></span></span><span class="dr-foot"><span></span><span class="btn primary dr-go">Open' + I('arrow') + '</span></span></a>';
        }
        var gp = goal ? Math.min(100, A.pct(today, goal)) : 0, max = Math.max.apply(null, m.days.concat([1])), names = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        var todayCard = '<section class="card dash-today"><div class="card-title">' + I('bolt') + 'Today<span class="sp"></span><span class="lbl">' + esc(date) + '</span></div>' +
            '<div class="dt-row">' + (goal ? '<div class="goal-ring" style="--p:' + gp + '" title="' + today + ' of ' + goal + ' questions today">' + ringSVG(gp, false, 92) + '<span><b>' + today + '</b><small>of ' + goal + '</small></span></div>' : '') +
            '<div class="today-stats"><div><b>' + today + '</b><small>answered today</small></div><div><b>' + (tShown ? A.pct(tOk, tShown) + '%' : '–') + '</b><small>right today</small></div><div><b>' + m.streak + '</b><small>day streak</small></div></div></div>' +
            '<div class="mbars mini" role="img" aria-label="Answers in the last 14 days: ' + m.days.join(', ') + '">' + m.days.map(function (n, i) {
                var dt = new Date(m.start + i * DAY);
                return '<span class="mbar' + (i === 13 ? ' today' : '') + '" title="' + dt.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + ': ' + n + '"><i style="height:' + Math.max(n ? 10 : 4, Math.round(n / max * 100)) + '%"></i><small>' + names[dt.getDay()] + '</small></span>';
            }).join('') + '</div></section>';
        var tiles = vis.map(function (c, i) {
            var s = sums[c.id], pc = s.tot ? A.pct(s.done, s.tot) : 0;
            return '<div class="dtile-w" data-c="' + c.id + '"><a class="dtile" data-c="' + c.id + '" href="#/' + c.slug + '"><span class="dt-glow" aria-hidden="true"></span>' +
                '<span class="dt-top"><span class="dt-mono">' + c.short + '</span><span class="dt-code">' + esc(c.code) + '</span><span class="kbd k">Alt ' + (i + 1) + '</span></span>' +
                '<span class="dt-name">' + esc(c.name) + '</span>' +
                '<span class="dt-prog"><span class="meter"><i style="width:' + pc + '%"></i></span><small>' + (s.tot ? pc + '%' : s.done + ' done') + '</small></span>' +
                '<span class="dt-meta">' + (s.tot ? s.done + ' of ' + s.tot + ' answered' : s.done ? s.done + ' answered' : 'Not opened yet') + (s.shown ? ' · ' + s.acc + '% right' : '') + (s.today ? ' · <b>' + s.today + ' today</b>' : '') + '</span></a>' +
                '<span class="dt-acts"><a class="qa" href="#/' + c.slug + '/practice" title="Practice" aria-label="' + esc(c.code) + ' practice">' + I('practice') + '</a><a class="qa" href="#/' + c.slug + '/notes" title="' + (c.notes ? 'Notes' : 'Papers') + '" aria-label="' + esc(c.code) + ' notes">' + I('book') + '</a><a class="qa" href="#/' + c.slug + '/mock" title="Mock exam" aria-label="' + esc(c.code) + ' mock exam">' + I('clock') + '</a></span></div>';
        }).join('');
        var wr = vis.slice().sort(function (a, b) { return sums[b.id].wrong - sums[a.id].wrong; })[0], sv = vis.slice().sort(function (a, b) { return sums[b.id].saved - sums[a.id].saved; })[0];
        var mc = lp ? lp.c : vis[0];
        var running = A.COURSES.filter(function (x) { return A.lsGet('t261_mockrun_' + x.id + '_local', null); })[0];
        var quick = '<div class="qas">' + (running ? '<a class="qa-tile hot" href="#/' + running.slug + '/mock"><span class="qi">' + I('clock') + '</span><span><b>Resume mock exam</b><small>In progress in ' + esc(running.code) + '</small></span></a>' : '') +
            (sums[wr.id].wrong ? '<a class="qa-tile" href="#/' + wr.slug + '/practice?status=incorrect"><span class="qi bad">' + I('target') + '</span><span><b>Review mistakes</b><small>' + sums[wr.id].wrong + ' in ' + esc(wr.code) + '</small></span></a>' : '<a class="qa-tile" href="#/' + mc.slug + '/practice?status=unattempted"><span class="qi">' + I('sparkle') + '</span><span><b>New questions</b><small>In ' + esc(mc.code) + '</small></span></a>') +
            '<a class="qa-tile" href="#/' + mc.slug + '/mock"><span class="qi">' + I('clock') + '</span><span><b>Mock exam</b><small>Timed, in ' + esc(mc.code) + '</small></span></a>' +
            (sums[sv.id].saved ? '<a class="qa-tile" href="#/' + sv.slug + '/practice?status=saved"><span class="qi warn">' + I('star') + '</span><span><b>Saved questions</b><small>' + sums[sv.id].saved + ' in ' + esc(sv.code) + '</small></span></a>' : '<a class="qa-tile" href="#/' + mc.slug + '/notes"><span class="qi">' + I('book') + '</span><span><b>' + (mc.notes ? 'Read notes' : 'Papers') + '</b><small>' + esc(mc.code) + '</small></span></a>') +
            '<button type="button" class="qa-tile" data-act="pal"><span class="qi">' + I('search') + '</span><span><b>Search everything</b><small>Courses, chapters, questions</small></span></button></div>';
        h.innerHTML = '<section class="dash">' +
            '<header class="dash-head"><div class="dash-hi"><div class="eyebrow">' + esc(date) + ' · Term 261</div><h1>' + greeting() + (nm ? ',<span class="hi-name"> ' + esc(nm) + '</span>' : '') + '.</h1>' +
            (A.account() ? '<p class="sync-line"><i class="sdot" data-state="' + A.sync.state + '"></i>Synced across your devices as <b>' + esc(A.account().username) + '</b></p>'
                : '<p class="sync-line"><button type="button" class="linkish" data-acct>' + I('cloud') + 'Sync your progress across devices</button></p>') + '</div>' +
            '<div class="dash-tools"><button type="button" class="btn" data-act="pal">' + I('search') + 'Search<span class="kbd">' + A.mod + ' K</span></button><button type="button" class="btn icon" data-act="appear" aria-label="Settings">' + I('gear') + '</button></div></header>' +
            acctNotice() +
            '<div class="dash-top">' + resume + todayCard + '</div>' +
            '<div class="dash-h"><h2>Your courses</h2><span class="sp"></span><button type="button" class="btn sm ghost" data-customize>' + I('grip') + 'Reorder and archive</button></div>' +
            '<section class="dtiles">' + tiles + '</section>' +
            '<div class="dash-h"><h2>Quick actions</h2></div>' + quick +
            (arch.length ? '<div class="dash-arch">' + I('archive') + '<span>Archived: ' + arch.map(function (x) { return '<button type="button" class="linkish" data-restore="' + x.id + '" title="Restore ' + esc(x.code) + '">' + esc(x.code) + '</button>'; }).join(', ') + '</span><small>Click one to restore it.</small></div>' : '') +
            '<p class="hint-line">Press <span class="kbd">Alt</span><span class="kbd">1</span> to <span class="kbd">' + vis.length + '</span> to open a course, <span class="kbd">' + A.mod + '</span><span class="kbd">K</span> to search everything and <span class="kbd">?</span> for every shortcut. Drag courses in the sidebar to reorder them.</p></section>';
        h.addEventListener('click', function (e) {
            var b;
            if (e.target.closest('[data-acct]')) A.openAccount();
            else if (e.target.closest('[data-note-x]')) { A.acctNote(''); A.render(); }
            else if (e.target.closest('[data-customize]')) A.openSettings({ section: 'courses' });
            else if ((b = e.target.closest('[data-restore]'))) A.archive(b.dataset.restore, false);
        });
        /* the chapter name for "continue reading" */
        if (lp && lp.page === 'notes' && lp.sub && lp.c.notes) A.notesIndex(lp.c).then(function (l) {
            var ch = l.filter(function (x) { return x.id === lp.sub; })[0], el = h.querySelector('[data-drsub]');
            if (ch && el) el.textContent = (ch.label ? ch.label + ' · ' : '') + ch.short + (lp.ts ? ' · ' + A.ago(lp.ts) : '');
        }).catch(function () {});
        A.ui.stagger(h.querySelectorAll('.dash-head, .notice, .dash-top > *, .dash-h, .dtile-w, .qa-tile, .dash-arch'));
        /* warm up a course's data when the pointer rests on it, so its page opens at once */
        vis.forEach(function (c) {
            if (c.questions) return;
            var t = h.querySelector('.dtile-w[data-c="' + c.id + '"]'); if (t) t.addEventListener('pointerenter', function () { A.ensure(c); }, { once: true });
        });
        A.view = { name: 'home' };
    }

    /* expiry reminder in the account's last days, and a note once it is gone */
    function acctNotice() {
        var a = A.account();
        if (a) {
            var t = A.acctTime(a); if (!t.canExtend) return '';
            return '<div class="notice warn"><span class="ic">' + I('clock') + '</span><span class="tx"><b>Your sync account ends ' + (t.left < 864e5 ? 'within a day' : 'in ' + t.days + ' days') + '</b><small>Extend it to keep syncing. When it ends, the account and its synced copy are deleted; progress stays on each device.</small></span><button type="button" class="btn sm primary" data-acct>Extend</button></div>';
        }
        if (A.acctNote() === 'expired') return '<div class="notice"><span class="ic">' + I('cloud') + '</span><span class="tx"><b>Your sync account expired and was deleted</b><small>Your progress is still on this device. Create a new account any time to sync again.</small></span><button type="button" class="btn sm" data-acct>New account</button><button type="button" class="btn icon ghost sm" data-note-x aria-label="Dismiss">' + I('close') + '</button></div>';
        return '';
    }

    /* ---------------- momentum, mastery and chains ---------------- */
    /* questions answered on each of the last 14 days, from the timestamps saved with every answer */
    function momentumCard(courses, title, sub) {
        var DAY = 864e5, d0 = new Date(); d0.setHours(0, 0, 0, 0); var start = d0.getTime() - 13 * DAY, days = [];
        for (var i = 0; i < 14; i++) days.push(0);
        courses.forEach(function (c) {
            var S = A.store(c);
            Object.keys(S.progress).forEach(function (k) { var r = S.progress[k], t = r && (r.timestamp || r.ts); if (!t || t < start) return; var j = Math.floor((t - start) / DAY); if (j >= 0 && j < 14) days[j]++; });
        });
        var max = Math.max.apply(null, days.concat([1])), total = days.reduce(function (a, b) { return a + b; }, 0), streak = 0;
        for (var j = 13; j >= 0; j--) { if (days[j]) streak++; else if (j < 13) break; }
        var names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        if (!total) return '<section class="card pad momentum empty-m"><div class="card-title">' + I('bolt') + esc(title) + '</div><p class="muted" style="margin:0;font-size:13.5px">No answers in the last 14 days yet. Answer a question and today\'s bar starts to grow.</p></section>';
        return '<section class="card pad momentum"><div class="card-title">' + I('bolt') + esc(title) + '<span class="sp"></span><span class="lbl">' + total + ' in 14 days' + (streak > 1 ? ' · ' + streak + '-day streak' : '') + '</span></div>' +
            '<div class="mbars" role="img" aria-label="' + esc(sub + ': ' + days.join(', ')) + '">' + days.map(function (n, i) {
                var dt = new Date(start + i * DAY);
                return '<span class="mbar' + (i === 13 ? ' today' : '') + '" title="' + names[dt.getDay()] + ' ' + dt.getDate() + '/' + (dt.getMonth() + 1) + ': ' + n + ' answered"><i style="height:' + Math.max(n ? 8 : 3, Math.round(n / max * 100)) + '%"></i><small>' + (i === 13 ? 'Today' : names[dt.getDay()].charAt(0)) + '</small></span>';
            }).join('') + '</div><p class="muted" style="margin:10px 0 0;font-size:12.5px">' + esc(sub) + '. Today\'s bar grows as you answer.</p></section>';
    }
    /* per-section mastery: answered, correct, and the share of the section answered correctly */
    function secMastery(c, S) {
        var m = {};
        Object.keys(c.secs).forEach(function (k) { m[k] = { n: c.secs[k].n, d: 0, k: 0 }; });
        c.questions.forEach(function (q) { var r = S.rec(q.id); if (!r || r.shown === false) return; var x = m[q.sec]; x.d++; if (r.correct) x.k++; });
        Object.keys(m).forEach(function (k) { var x = m[k]; x.p = A.pct(x.k, x.n); x.acc = x.d ? A.pct(x.k, x.d) : -1; });
        return m;
    }
    function ringSVG(p, weak, size) {
        size = size || 18;
        return '<svg class="mring' + (weak ? ' weak' : '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" pathLength="100"></circle><circle class="v" cx="10" cy="10" r="7.5" pathLength="100" stroke-dasharray="' + Math.max(0, Math.min(100, p)) + ' 100" transform="rotate(-90 10 10)"></circle></svg>';
    }
    function constellation(c, S) {
        var m = secMastery(c, S);
        return '<section class="card pad stars-card"><div class="card-title">' + I('target') + 'Mastery map<span class="sp"></span><span class="lbl">Brighter star, stronger section</span></div><div class="stars">' +
            c.topics.map(function (t) {
                return '<div class="star-group"><div class="lbl">' + esc(t.title) + '</div><div class="star-row">' + t.secs.map(function (sc) {
                    var x = m[sc.key], lv = x.p >= 70 ? 3 : x.p >= 40 ? 2 : x.d ? 1 : 0;
                    return '<a class="star lv' + lv + (x.acc >= 0 && x.acc < 50 ? ' weak' : '') + '" style="--p:' + x.p + '" href="#/' + c.slug + '/practice?sec=' + encodeURIComponent(sc.key) + '" title="' + esc(sc.label + ' ' + sc.title + ': ' + x.k + ' of ' + x.n + ' correct' + (x.d ? ', ' + x.d + ' answered' : ', not started')) + '"><i></i><span>' + esc(sc.label) + '</span></a>';
                }).join('') + '</div></div>';
            }).join('') + '</div><div class="legend"><span><i class="sl lv0"></i>Not started</span><span><i class="sl lv1"></i>Started</span><span><i class="sl lv2"></i>40%+</span><span><i class="sl lv3"></i>70%+ mastered</span><span><i class="sl weak"></i>Under 50% right</span></div></section>';
    }
    /* chained questions share one data table or stem (ISE DF_C, COE multi-part); keep them together */
    function chainKey(q) { return q.chain ? 'r:' + q.chain : q.ctx ? 'c:' + (q.ctxTitle || '') + ':' + q.ctx.length + ':' + q.ctx.slice(0, 80) : (q.group ? 'g:' + q.src + ':' + q.group : ''); }
    A.chainKey = chainKey;
    /* map buttons, with each run of chained questions drawn as one linked block */
    function chainWrap(list, btn) {
        var out = '', i = 0;
        while (i < list.length) {
            var k = chainKey(list[i]), j = i + 1;
            if (k) while (j < list.length && chainKey(list[j]) === k) j++;
            if (j - i > 1) {
                var q = list[i], name = q.ctxTitle || A.strip(q.group || '') || 'Shared information';
                out += '<span class="qchain" title="' + esc('Linked: ' + (j - i) + ' questions share ' + name) + '">';
                for (var x = i; x < j; x++) out += btn(list[x], x);
                out += '</span>';
            } else out += btn(list[i], i);
            i = j;
        }
        return out;
    }
    function shuffleChains(list, rnd) {
        var blocks = [], at = {};
        list.forEach(function (q) { var k = chainKey(q); if (k && at[k] != null) blocks[at[k]].push(q); else { if (k) at[k] = blocks.length; blocks.push([q]); } });
        blocks.forEach(function (b) { b.sort(function (x, y) { return (x.order - y.order) || (x.i - y.i); }); });
        return rnd(blocks).reduce(function (a, b) { return a.concat(b); }, []);
    }

    /* ---------------- shared question rendering ---------------- */
    var LET = 'ABCDEFGHIJ';
    /* exam shortcuts (course.examSets): each selects the sections one exam covers */
    function examSets(c) {
        return (c.examSets || []).map(function (e) {
            var secs = e.secs ? e.secs.filter(function (k) { return c.secs[k]; }) : null;
            var n = secs ? secs.reduce(function (a, k) { return a + c.secs[k].n; }, 0) : c.questions.length;
            return { key: e.key, label: e.label, hint: e.hint || '', secs: secs, n: n };
        });
    }
    function sameSecs(a, b) {
        if (!a || !b) return !a && !b;
        return a.length === b.length && a.every(function (k) { return b.indexOf(k) >= 0; });
    }
    function examRow(c, cur) {
        var sets = examSets(c); if (!sets.length) return '';
        return '<div class="wrap-tog exam-sets">' + sets.map(function (e) {
            var empty = e.secs && !e.secs.length;
            return '<button type="button" class="tog" data-exam="' + esc(e.key) + '" aria-pressed="' + (!empty && sameSecs(cur, e.secs)) + '"' + (empty ? ' disabled title="No ' + esc(e.label) + ' questions in the bank yet"' : (e.hint ? ' title="' + esc(e.hint) + '"' : '')) + '>' + esc(e.label) + '<span class="n">' + (empty ? 'none yet' : e.n) + '</span></button>';
        }).join('') + '</div>';
    }
    function examSecs(c, key) {
        var e = examSets(c).filter(function (x) { return x.key === key; })[0];
        if (!e || !e.secs) return null;
        return e.secs.length === Object.keys(c.secs).length ? null : e.secs.slice();
    }
    function head(q, c, extra) {
        var s = c.secs[q.sec];
        return '<div class="q-head"><div class="q-meta"><span class="q-num">' + esc(q.n || '') + '</span><span class="q-sec"><b>' + esc(s.label) + '</b>' + esc(s.title) + '</span>' +
            '<button type="button" class="q-sec-hid" data-hidesec title="Show the chapter (H)">' + I('eyeoff') + 'Chapter hidden</button></div>' + (extra || '') + '</div>' +
            '<div class="q-src">' + esc(q.src) + (q.points ? ' · ' + q.points + ' pt' + (q.points > 1 ? 's' : '') : '') + (q.tag ? '<span class="q-tag"> · ' + esc(q.tag) + '</span>' : '') + '</div>';
    }
    function body(q) {
        return (q.ctx ? '<div class="q-ctx rich"><span class="lbl">' + esc(q.ctxTitle || 'Shared information') + '</span>' + q.ctx + '</div>' : '') +
            (q.group && !q.ctx ? '<div class="lbl" style="margin:-6px 0 12px">' + esc(A.strip(q.group)) + '</div>' : '') +
            '<div class="q-body rich">' + q.html + '</div>';
    }
    function longOpts(q) { return q.choices.some(function (c) { return A.strip(c).length > 46 || /<img|<table|<pre/.test(c); }); }
    /* crossed-out choices, kept per question for this browser session */
    var STRUCK = A.lsGet('t261_struck', null) || {};
    function struckOf(qid) { return STRUCK[qid] || {}; }
    function toggleStrike(qid, L) {
        var m = Object.assign({}, struckOf(qid)); if (m[L]) delete m[L]; else m[L] = 1;
        if (Object.keys(m).length) STRUCK[qid] = m; else delete STRUCK[qid];
        A.lsSet('t261_struck', STRUCK);
        if (A.route && A.route.course && A.store) A.store(A.route.course).setStruck(qid, m);
    }
    /* Scrambled choice order, per question, for this browser session. data-opt keeps the paper's letter,
       so answers, keys and crossed-out choices are unaffected; only the shown letter follows the new order.
       "All/None of the above" stays where it is; a question whose choices name other letters is never scrambled. */
    var ORD;
    try { ORD = JSON.parse(sessionStorage.getItem('t261_ord') || '{}') || {}; } catch (e) { ORD = {}; }
    function ordOf(q) {
        var o = ORD[q.id];
        return o && o.length === q.choices.length ? o : null;
    }
    function scramble(q) {
        if (!q || q.format !== 'mcq' || q.choices.length < 2) return false;
        var txt = q.choices.map(function (ch) { return A.strip(ch); });
        if (txt.some(function (t) { return /\b(both|neither|either)\b.*\b[A-E]\b|\(?\b[A-E]\)?\s*(,|and|or|&)\s*\(?[A-E]\b\)?|\b(choices?|options?)\s+\(?[A-E]\b/i.test(t) && /\b[A-E]\b/.test(t); })) return false;
        var pin = txt.map(function (t) { return /\b(all|none|any)\s+of\s+the\s+(above|preceding)|\ball\s+of\s+these|\bnone\s+of\s+these/i.test(t); });
        var free = [], i; for (i = 0; i < txt.length; i++) if (!pin[i]) free.push(i);
        if (free.length < 2) return false;
        var prev = ordOf(q) || txt.map(function (_, k) { return k; }), next, tries = 0;
        do {
            var mix = free.slice();
            for (i = mix.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = mix[i]; mix[i] = mix[j]; mix[j] = t; }
            next = []; var f = 0; for (i = 0; i < txt.length; i++) next.push(pin[i] ? i : mix[f++]);
        } while (next.join() === prev.join() && ++tries < 8);
        if (next.every(function (v, k) { return v === k; })) delete ORD[q.id]; else ORD[q.id] = next;
        try { sessionStorage.setItem('t261_ord', JSON.stringify(ORD)); } catch (e) {}
        return true;
    }
    /* letter as shown on screen for the paper's letter L, and the paper's letter at shown position k */
    function paperNote(q) { var d = shownL(q, q.answer); return d !== q.answer ? ' (' + q.answer + ' in the paper and the solution)' : ''; }
    function shownL(q, L) { var o = ordOf(q), i = LET.indexOf(L); return o && i >= 0 ? LET[o.indexOf(i)] || L : L; }
    function paperL(q, k) { var o = ordOf(q); return LET[o ? o[k] : k]; }
    function optsHTML(q, picked, mode, scr) {
        /* mode: 'practice' (feedback), 'exam' (no feedback), 'review'; scr: use the scrambled order (practice only) */
        if (!q.choices.length) return '';
        var show = mode === 'review' || (mode === 'practice' && picked);
        var canStrike = !show && mode !== 'review', st = canStrike ? struckOf(q.id) : {};
        var o = scr ? ordOf(q) : null;
        return '<div class="opts' + (longOpts(q) ? '' : ' cols2') + '" role="group" aria-label="Options">' + (o || q.choices.map(function (_, k) { return k; })).map(function (i, pos) {
            var ch = q.choices[i], L = LET[i], D = LET[pos], cls = '';
            if (show) { if (L === q.answer) cls = 'right'; else if (L === picked) cls = 'wrong'; }
            else if (L === picked) cls = 'picked';
            var mk = cls === 'right' ? I('check') : (cls === 'wrong' ? I('x') : '');
            var off = !!st[L] && L !== picked;
            return '<div class="optw' + (off ? ' struck' : '') + '"><button type="button" class="opt ' + cls + '" data-opt="' + L + '"' + (off ? ' aria-describedby="strk-note"' : '') + '><span class="L">' + D + '</span><span class="rich">' + ch + '</span><span class="mk">' + mk + '</span></button>' +
                (canStrike ? '<button type="button" class="opt-x" data-strike="' + L + '" title="' + (off ? 'Bring back ' : 'Cross out ') + D + ' (right-click works too)" aria-label="' + (off ? 'Bring back choice ' : 'Cross out choice ') + D + '" aria-pressed="' + off + '">' + I(off ? 'reset' : 'x') + '</button>' : '') + '</div>';
        }).join('') + '</div>';
    }
    A.toggleStrike = toggleStrike;
    function solutionHTML(q) {
        var out = '';
        if (q.format === 'written' && q.keyText) out += '<div class="exp-sec"><div class="written-ans rich"><span class="lbl">Answer</span>' + q.keyText + '</div></div>';
        if (q.intuition) out += '<div class="exp-sec callout hue rich"><span class="lbl">Intuition</span>' + q.intuition + '</div>';
        if (q.solution) out += '<div class="exp-sec rich">' + q.solution + '</div>';
        if (q.explanation) out += '<div class="exp-sec rich">' + q.explanation + '</div>';
        if (q.ref) {
            var r = q.ref, f = [['Chapter', r.chapter], ['Section', r.section], ['Concept', r.concept], ['Example', r.example], ['Similar problem', r.similar_problem], ['Textbook pages', r.tb_pages]].filter(function (x) { return x[1]; });
            if (f.length) out += '<div class="exp-sec callout"><span class="lbl">Textbook reference</span><div class="ref-grid">' + f.map(function (x) { return '<div><span>' + x[0] + '</span>' + esc(x[1]) + '</div>'; }).join('') + '</div></div>';
        }
        return out || '<div class="muted">No worked solution for this question.</div>';
    }
    A.qParts = { head: head, body: body, opts: optsHTML, solution: solutionHTML };

    /* ---------------- overview: progress, what to do next, weak sections; the rest folds away ---------------- */
    function stats(c, S) {
        var done = 0, ok = 0, mcqDone = 0;
        c.questions.forEach(function (q) { var r = S.rec(q.id); if (!r) return; done++; if (q.format === 'mcq' && r.shown !== false) { mcqDone++; if (r.correct) ok++; } });
        return { done: done, ok: ok, mcqDone: mcqDone, acc: A.pct(ok, mcqDone), n: c.questions.length };
    }
    var ACC_KEY = 't261_acc';
    function accOpen(id, def) { var m = A.lsGet(ACC_KEY, {}) || {}; return m[id] == null ? !!def : !!m[id]; }
    function acc(id, title, sub, icon, bodyHTML, def) {
        var on = accOpen(id, def);
        return '<section class="acc' + (on ? ' open' : '') + '" data-acc="' + id + '"><button type="button" class="acc-h" aria-expanded="' + on + '" aria-controls="acc-' + id.replace(/[^a-z0-9]/gi, '') + '">' +
            '<span class="acc-ic">' + I(icon) + '</span><span class="acc-t"><b>' + esc(title) + '</b><small>' + sub + '</small></span><span class="acc-chev">' + I('chev') + '</span></button>' +
            '<div class="acc-b" id="acc-' + id.replace(/[^a-z0-9]/gi, '') + '"><div class="acc-in">' + bodyHTML + '</div></div></section>';
    }
    A.accordions = function (h) {
        h.addEventListener('click', function (e) {
            var b = e.target.closest('.acc-h'); if (!b || !h.contains(b)) return;
            var a = b.parentNode, on = !a.classList.contains('open'), m = A.lsGet(ACC_KEY, {}) || {};
            a.classList.toggle('open', on); b.setAttribute('aria-expanded', on);
            m[a.dataset.acc] = on ? 1 : 0; A.lsSet(ACC_KEY, m);
            if (on) { A.ui.stagger(a.querySelectorAll('.acc-in > *, .acc-in .sec-group')); var r = a.getBoundingClientRect(); if (r.bottom > innerHeight - 40) setTimeout(function () { a.scrollIntoView({ block: 'nearest', behavior: A.motionOK() ? 'smooth' : 'auto' }); }, A.ui.ms(260)); }
        });
    };
    function nextSteps(c, S, st, m) {
        var out = [], pf = pstate(c), pos = pf.pos && c.byId[pf.pos];
        var weakest = null;
        Object.keys(m).forEach(function (k) { var x = m[k]; if (x.d >= 3 && x.acc < 60 && (!weakest || x.acc < m[weakest].acc)) weakest = k; });
        var fresh = null;
        c.topics.some(function (t) { return t.secs.some(function (s) { if (!m[s.key].d && !c.questions.some(function (q) { return q.sec === s.key && S.rec(q.id); })) { fresh = s; return true; } return false; }); });
        var wrong = st.mcqDone - st.ok;
        if (!st.done) out.push({ href: '#/' + c.slug + '/practice', icon: 'practice', t: 'Start practising', s: 'One question at a time, ' + st.n + ' in the bank. Your answers are saved as you go.' });
        else if (pos) out.push({ href: '#/' + c.slug + '/practice?q=' + encodeURIComponent(pos.id), icon: 'practice', t: 'Continue at question ' + (pos.n ? String(pos.n).replace(/^T\d+\s+/, '') : ''), s: (c.secs[pos.sec] ? c.secs[pos.sec].label + ' ' + c.secs[pos.sec].title : pos.src) + ' · ' + (st.n - st.done) + ' left in the bank' });
        if (wrong > 0) out.push({ href: '#/' + c.slug + '/practice?status=incorrect', icon: 'target', tone: 'bad', t: 'Fix ' + wrong + ' mistake' + (wrong > 1 ? 's' : ''), s: 'Try the questions you got wrong until they stick.' });
        if (weakest && out.length < 3) { var ws = c.secs[weakest]; out.push({ href: '#/' + c.slug + '/practice?sec=' + encodeURIComponent(weakest), icon: 'bolt', tone: 'warn', t: 'Strengthen ' + ws.label, s: ws.title + ' · ' + m[weakest].acc + '% right so far' }); }
        if (fresh && out.length < 3 && st.done) out.push({ href: '#/' + c.slug + '/practice?sec=' + encodeURIComponent(fresh.key), icon: 'sparkle', t: 'Start ' + fresh.label, s: fresh.title + ' · ' + fresh.n + (fresh.n === 1 ? ' question' : ' questions') + ', none tried yet' });
        var lastMock = S.mocks[0] && S.mocks[0].ts || 0;
        if (out.length < 3 && st.done >= Math.min(30, st.n * .2) && Date.now() - lastMock > 5 * 864e5) out.push({ href: '#/' + c.slug + '/mock', icon: 'clock', t: 'Take a timed mock exam', s: lastMock ? 'Your last one was ' + A.ago(lastMock) + '.' : 'See how you do under exam conditions.' });
        if (out.length < 3 && S.saved.size) out.push({ href: '#/' + c.slug + '/practice?status=saved', icon: 'star', tone: 'warn', t: 'Go over ' + S.saved.size + ' saved question' + (S.saved.size > 1 ? 's' : ''), s: 'The ones you starred to come back to.' });
        if (out.length < 3 && c.notes) out.push({ href: '#/' + c.slug + '/notes', icon: 'book', t: 'Read the notes', s: 'Every chapter with worked examples and exam traps.', notes: 1 });
        if (out.length < 3) out.push({ href: '#/' + c.slug + '/print', icon: 'printer', t: 'Print a paper', s: 'Choose sections and print a clean copy.' });
        return out.slice(0, 3);
    }
    function overview(h, c, S) {
        var st = stats(c, S), m = secMastery(c, S), pc = A.pct(st.done, st.n);
        var best = S.mocks.reduce(function (x, y) { return Math.max(x, A.pct(y.correct, y.n)); }, 0);
        var steps = nextSteps(c, S, st, m);
        /* weak sections: answered at least 3, under 60% right, weakest first; else the least covered ones */
        var weak = Object.keys(m).filter(function (k) { return m[k].d >= 3 && m[k].acc < 60; }).sort(function (a, b) { return m[a].acc - m[b].acc; }).slice(0, 5);
        var weakHTML = weak.length ? weak.map(function (k) {
            var s = c.secs[k], x = m[k];
            return '<a class="weak-row" href="#/' + c.slug + '/practice?sec=' + encodeURIComponent(k) + '"><span class="wr-id">' + esc(s.label) + '</span><span class="wr-t"><b>' + esc(s.title) + '</b><small>' + x.k + ' of ' + x.d + ' right · ' + (x.n - x.d) + ' not tried</small></span><span class="wr-acc"><span class="meter"><i class="bad" style="width:' + x.acc + '%"></i></span><b>' + x.acc + '%</b></span><span class="wr-go">Practise' + I('arrow') + '</span></a>';
        }).join('') : '<div class="weak-empty">' + I('check') + '<span>' + (st.mcqDone >= 5 ? '<b>No weak sections right now.</b> Every section you have tried is at 60% or better.' : '<b>Nothing to flag yet.</b> Answer a few questions per section and your weakest ones show up here.') + '</span></div>';
        var secRows = c.topics.map(function (t) {
            var tDone = 0;
            var rows = t.secs.map(function (s) {
                var qs = c.questions.filter(function (q) { return q.sec === s.key; });
                var d = qs.filter(function (q) { return S.rec(q.id); }).length, k = qs.filter(function (q) { var r = S.rec(q.id); return r && r.shown !== false && r.correct; }).length; tDone += d;
                return '<a class="sec" href="#/' + c.slug + '/practice?sec=' + encodeURIComponent(s.key) + '"><span class="id">' + esc(s.label) + '</span><span class="t">' + esc(s.title) + '<small>' + s.n + ' questions' + (d ? ' · ' + k + ' correct' : '') + '</small></span>' +
                    '<div class="meter"><i class="ok" style="width:' + A.pct(k, s.n) + '%"></i><i class="bad" style="width:' + A.pct(d - k, s.n) + '%"></i></div><span class="pc">' + A.pct(d, s.n) + '%</span></a>';
            }).join('');
            return '<div class="sec-group"><div class="lbl"><span>' + esc(t.title) + '</span><span>' + tDone + '/' + t.n + '</span></div>' + rows + '</div>';
        }).join('');
        var mocks = S.mocks.slice(0, 6);
        var mockHTML = (mocks.length ? '<div class="hist">' + mocks.map(function (x) {
            var p = A.pct(x.correct, x.n);
            return '<a href="#/' + c.slug + '/mock?r=' + x.id + '"><span class="ring" style="--p:' + p + '">' + p + '</span><span><b>' + x.correct + ' / ' + x.n + ' correct</b><small>' + A.ago(x.ts) + ' · ' + A.fmtTime(x.time) + '</small></span></a>';
        }).join('') + '</div>' : '<p class="muted acc-p">Timed papers with a score and a full review at the end.</p>') + '<a class="btn" href="#/' + c.slug + '/mock">' + I('clock') + (mocks.length ? 'New mock exam' : 'Take a mock exam') + '</a>';
        var notesHTML = (c.notes ? '<p class="muted acc-p">Every chapter with worked examples, exam traps and figures.</p>' : '<p class="muted acc-p">The original question booklet as a PDF.</p>') +
            '<div class="links" data-ovlinks></div><a class="btn" href="#/' + c.slug + '/notes">' + (c.notes ? 'Open the notes' : 'Open the papers') + I('arrow') + '</a>';
        var wrong = st.mcqDone - st.ok;
        h.innerHTML = '<section class="ov-hero">' +
            '<div class="ov-ring" style="--p:' + pc + '">' + ringSVG(pc, false, 132) + '<span><b>' + pc + '<i>%</i></b><small>answered</small></span></div>' +
            '<div class="ov-hi"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · ' + esc(c.bankLabel) + '</div><h1>' + esc(c.name) + '</h1>' +
            '<div class="ov-stats"><span><b>' + st.done + '</b> of ' + st.n + ' answered</span><span><b>' + (st.mcqDone ? st.acc + '%' : '–') + '</b> right</span>' + (wrong ? '<span><b>' + wrong + '</b> to fix</span>' : '') + '<span><b>' + S.saved.size + '</b> saved</span>' + (S.mocks.length ? '<span><b>' + best + '%</b> best mock</span>' : '') + '</div>' +
            '<div class="cta"><a class="btn primary lg" href="#/' + c.slug + '/practice">' + I('practice') + (st.done ? 'Continue practice' : 'Start practising') + '</a><a class="btn lg" href="#/' + c.slug + '/mock">' + I('clock') + 'Mock exam</a></div></div></section>' +
            '<div class="ov-main"><section class="ov-next"><div class="ov-h"><h2>What to do next</h2></div><div class="next-list">' + steps.map(function (x, i) {
                return '<a class="next' + (i === 0 ? ' first' : '') + (x.tone ? ' ' + x.tone : '') + '" href="' + x.href + '"><span class="nx-ic">' + I(x.icon) + '</span><span class="nx-t"><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></span><span class="nx-go">' + I('arrow') + '</span></a>';
            }).join('') + '</div></section>' +
            '<section class="ov-weak"><div class="ov-h"><h2>Weak sections</h2><span class="sp"></span>' + (weak.length ? '<span class="lbl">Under 60% right</span>' : '') + '</div><div class="weak-list">' + weakHTML + '</div></section></div>' +
            '<div class="accs">' +
            acc(c.id + ':secs', 'All sections', Object.keys(c.secs).length + ' sections · progress and accuracy for each', 'list', '<div class="secs">' + secRows + '</div>') +
            acc(c.id + ':map', 'Mastery map', 'Every section as a star; brighter means stronger', 'target', constellation(c, S)) +
            acc(c.id + ':mom', 'Momentum', 'Questions answered each day', 'bolt', momentumCard([c], 'Last 14 days', 'Questions answered each day in ' + c.code)) +
            acc(c.id + ':mocks', 'Mock exams', S.mocks.length ? S.mocks.length + ' taken · best ' + best + '%' : 'None taken yet', 'clock', mockHTML) +
            acc(c.id + ':notes', c.notes ? 'Notes' : 'Papers', c.notes ? 'Chapters, continue reading' : 'The original booklets', 'book', notesHTML) +
            (c.notes && c.papers && c.papers.length ? acc(c.id + ':files', 'Study files & PDFs', c.papers.length + ' files · Syllabus, Ch 9–10 suggested, HWs, Majors & slides', 'file', (function () {
                var groups = [], byG = {};
                c.papers.forEach(function (p) {
                    var g = p[0] || 'Files';
                    if (!byG[g]) { byG[g] = []; groups.push(g); }
                    byG[g].push(p);
                });
                return groups.map(function (g) {
                    return '<div style="margin:10px 0 4px;font:700 11px var(--f-ui);letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3)">' + esc(g) + '</div>' +
                        '<div class="links">' + byG[g].map(function (p) {
                            return '<a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + I('file') + esc(p[1]) + I('ext', 'ext') + '</a>';
                        }).join('') + '</div>';
                }).join('');
            })()) : '') +
            '</div>';
        A.accordions(h);
        if (c.notes) A.notesIndex(c).then(function (list) {
            var box = h.querySelector('[data-ovlinks]'); if (!box) return;
            var last = A.lastNote(c), read = A.notesRead(c), lc = last && list.filter(function (x) { return x.id === last.id; })[0];
            var picks = lc ? [lc] : [];
            list.forEach(function (x) { if (picks.length < 4 && picks.indexOf(x) < 0 && !read[x.id] && x.group !== 'Exam and quiz guides') picks.push(x); });
            box.innerHTML = picks.map(function (x, i) { return '<a href="#/' + c.slug + '/notes/' + x.id + '">' + I(i === 0 && lc ? 'book' : 'notes') + '<span>' + (i === 0 && lc ? '<small class="muted" style="display:block;font-size:11.5px;font-weight:500">Continue reading</small>' : '') + esc((x.label ? x.label + ' · ' : '') + x.short) + '</span></a>'; }).join('');
            var done = list.filter(function (x) { return read[x.id]; }).length;
            if (done) box.insertAdjacentHTML('beforebegin', '<div class="meter" style="margin:-4px 0 12px"><i style="width:' + A.pct(done, list.length) + '%"></i></div>');
            /* a "continue reading" next step, when the notes were the fallback */
            var nx = h.querySelector('.next[href="#/' + c.slug + '/notes"]');
            if (nx && lc) { nx.setAttribute('href', '#/' + c.slug + '/notes/' + lc.id); nx.querySelector('b').textContent = 'Continue reading'; nx.querySelector('small').textContent = (lc.label ? lc.label + ' · ' : '') + lc.short; }
        }).catch(function () {});
        else h.querySelector('[data-ovlinks]').innerHTML = (c.papers || []).map(function (p) { return '<a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + I('file') + esc(p[1]) + I('ext', 'ext') + '</a>'; }).join('');
        A.ui.stagger(h.querySelectorAll('.ov-hero, .next, .weak-row, .weak-empty, .acc'));
        A.view = { name: 'overview' };
    }

    /* ---------------- practice ---------------- */
    function pkey(c) { return 't261_practice_' + c.id; }
    function pstate(c) {
        var s = A.lsGet(pkey(c), null) || {};
        var changed = false;
        var secs = s.secs || null, srcs = s.srcs || null, tags = s.tags || null;
        if (secs && c.secs) {
            var ns = secs.filter(function (k) { return !!c.secs[k]; });
            if (ns.length !== secs.length) { secs = ns.length ? ns : null; changed = true; }
        }
        if (srcs && c.srcs) {
            var validSrc = c.srcs.map(function (x) { return x.key; });
            var nsr = srcs.filter(function (k) { return validSrc.indexOf(k) >= 0; });
            if (nsr.length !== srcs.length) { srcs = nsr.length ? nsr : null; changed = true; }
        }
        if (tags && c.tagList) {
            var validTag = c.tagList.map(function (x) { return x.key; });
            var nt = tags.filter(function (k) { return validTag.indexOf(k) >= 0; });
            if (nt.length !== tags.length) { tags = nt.length ? nt : null; changed = true; }
        }
        var out = { secs: secs, srcs: srcs, tags: tags, status: s.status || 'all', q: s.q || '', shuffle: !!s.shuffle, seed: s.seed || 1, view: s.view || 'one', pos: s.pos || '', page: s.page || 0, map: s.map !== false, split: !!s.split };
        if (changed) A.lsSet(pkey(c), out);
        return out;
    }
    function savePstate(c, p) { A.lsSet(pkey(c), p); }
    function seeded(arr, seed) {
        var a = arr.slice(), s = seed >>> 0 || 1;
        for (var i = a.length - 1; i > 0; i--) { s = (s * 1664525 + 1013904223) >>> 0; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
    }
    function filterList(c, S, p) {
        var q = (p.q || '').trim().toLowerCase(), terms = q.split(/\s+/).filter(Boolean);
        var list = c.questions.filter(function (x) {
            if (p.secs && p.secs.indexOf(x.sec) < 0) return false;
            if (p.srcs && p.srcs.indexOf(x.srcKey) < 0) return false;
            if (p.tags && !x.tags.some(function (t) { return p.tags.indexOf(t) >= 0; })) return false;
            var r = S.rec(x.id);
            if (p.status === 'unattempted' && r) return false;
            if (p.status === 'saved' && !S.saved.has(x.id)) return false;
            if (p.status === 'correct' && !(r && r.shown !== false && r.correct)) return false;
            if (p.status === 'incorrect' && !(r && r.shown !== false && !r.correct)) return false;
            if (terms.length) {
                if (!x._t) x._t = (x.n + ' ' + x.src + ' ' + x.sec + ' ' + x.secTitle + ' ' + x.tag + ' ' + x.id + ' ' + A.strip(x.html + ' ' + x.ctx + ' ' + x.choices.join(' '))).toLowerCase();
                if (!terms.every(function (t) { return x._t.indexOf(t) >= 0; })) return false;
            }
            return true;
        });
        if (p.shuffle) return shuffleChains(list, function (b) { return seeded(b, p.seed); });
        /* one exam (picked in Filters, or all results from one exam): keep the paper's own order */
        var one = list.length && list.every(function (x) { return x.srcKey === list[0].srcKey; });
        if (p.srcs || one) {
            var rank = {}; (c.srcs || []).forEach(function (s, i) { rank[s.key] = i; });
            list = list.slice().sort(function (a, b) { return ((rank[a.srcKey] || 0) - (rank[b.srcKey] || 0)) || (a.order - b.order) || (a.i - b.i); });
        }
        return list;
    }
    var PER = 20;

    function practice(h, c, S, params) {
        var p = pstate(c);
        if (params.sec) { p.secs = [params.sec]; p.status = 'all'; p.q = ''; p.pos = ''; }
        if (params.status) { p.status = params.status; p.pos = ''; }
        if (params.search != null) { p.q = params.search; p.pos = ''; }
        if (params.q && c.byId[params.q]) { p.pos = params.q; p.secs = p.secs && p.secs.indexOf(c.byId[params.q].sec) < 0 ? null : p.secs; }
        if (params.sec || params.status || params.search != null) A.setParams(params.q ? { q: params.q } : {});
        var list = [], idx = 0, revealed = {}, dir = 1;
        try { if (sessionStorage.getItem('t261_focus') === '1') root.classList.add('focus'); } catch (e) {}
        root.classList.toggle('view-list', p.view === 'list');
        root.classList.toggle('map-open', p.map);

        h.innerHTML =
            '<header class="ph compact"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · Practice</div><h1>Practice questions</h1></header>' +
            '<section class="tools" aria-label="Practice controls">' +
            '<div class="tools-main"><div class="field">' + I('search') + '<input class="input" type="search" data-search placeholder="Search questions, sections or sources" aria-label="Search questions" value="' + esc(p.q) + '"><span class="kbd field-kbd">/</span></div>' +
            '<button class="btn" data-filters>' + I('filter') + 'Filters<span class="chip hue" data-fc hidden></span></button></div>' +
            '<div class="tools-sub">' +
            '<div class="tgroup"><span class="tlabel">Show</span><div class="seg small" data-seg data-status><span class="seg-ind"></span>' + [['all', 'All'], ['unattempted', 'New'], ['incorrect', 'Wrong'], ['saved', 'Saved']].map(function (x) { return '<button type="button" data-st="' + x[0] + '" aria-pressed="' + (p.status === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
            '<span class="count" data-count></span><span class="sp"></span>' +
            '<div class="tgroup"><span class="tlabel">View</span><div class="iset" role="group" aria-label="Layout">' +
            '<button type="button" data-layout="one" title="One at a time (L)" aria-label="One at a time" aria-pressed="' + (p.view === 'one') + '">' + I('single') + '</button>' +
            '<button type="button" data-layout="list" title="List (L)" aria-label="List" aria-pressed="' + (p.view === 'list') + '">' + I('list') + '</button></div>' +
            '<span class="tdiv"></span><button type="button" class="tbtn" data-shuf title="Shuffle the order (X)" aria-pressed="' + !!p.shuffle + '">' + I('shuffle') + '<span>Shuffle</span></button>' +
            '<button type="button" class="tbtn" data-map title="Question map (M)" aria-pressed="' + p.map + '">' + I('map') + '<span>Map</span></button>' +
            '<button type="button" class="tbtn" data-focus title="Focus mode (F)" aria-pressed="false">' + I('focus') + '<span>Focus</span></button>' +
            '<button type="button" class="tbtn" data-hidesec title="Hide the chapter and topic of each question (H)" aria-pressed="' + !!A.prefs.hideSec + '">' + I('eyeoff') + '<span>Hide chapter</span></button>' +
            (c.notes ? '<button type="button" class="tbtn" data-split title="Notes beside the question" aria-pressed="' + !!p.split + '">' + I('book') + '<span>Notes beside</span></button>' : '') + '</div>' +
            '</div></section>' +
            '<div class="focus-bar"><button type="button" class="focus-pill" data-hidesec title="Hide the chapter and topic (H)" aria-pressed="' + !!A.prefs.hideSec + '">' + I('eyeoff') + 'Hide chapter<span class="kbd">H</span></button>' +
            '<button type="button" class="focus-pill" data-map title="Question map (M)" aria-pressed="' + p.map + '">' + I('map') + 'Map<span class="kbd">M</span></button>' +
            '<button type="button" class="focus-pill" data-focus>' + I('close') + 'Leave focus mode<span class="kbd">Esc</span></button></div>' +
            '<div class="active-filters" data-af></div>' +
            '<div class="pwrap"><div class="reader" data-reader></div>' +
            (c.notes ? '<aside class="split-pane" data-splitpane hidden aria-label="Notes"><div class="split-handle" data-splithandle role="separator" tabindex="0" aria-orientation="vertical" aria-valuemin="25" aria-valuemax="75" aria-label="Resize the notes pane" title="Drag to resize. Double-click to reset."><i></i></div><div class="split-head"><label class="split-pick">' + I('book') + '<select data-splitsel aria-label="Chapter"></select></label><a class="btn sm ghost" data-splitopen href="#">Open</a><button class="btn icon ghost sm split-swap" data-splitswap title="Move the notes to the other side" aria-label="Move the notes to the other side">' + I('swap') + '</button><button class="btn icon ghost sm" data-split title="Close notes" aria-label="Close notes">' + I('close') + '</button></div><div class="notes split-body" data-splitbody></div></aside>' : '') +
            '<aside class="qmap-panel"' + (p.map ? '' : ' hidden') + '><div class="card qmap"><div class="card-title">Question map<span class="sp"></span><span class="lbl" data-mapn></span></div><div class="qmap-grid" data-grid></div>' +
            '<div class="legend"><span><i style="background:var(--ok-soft);border:1px solid var(--ok)"></i>Correct</span><span><i style="background:var(--bad-soft);border:1px solid var(--bad)"></i>Wrong</span><span><i style="background:var(--hue-soft);border:1px solid var(--hue)"></i>Not checked</span><span><i style="background:var(--warn)"></i>Saved</span></div></div></aside></div>';
        var reader = h.querySelector('[data-reader]'), grid = h.querySelector('[data-grid]'), search = h.querySelector('[data-search]');
        /* split view: the notes chapter for the current question's section, beside the question */
        var pane = h.querySelector('[data-splitpane]'), splitCh = null, splitPinned = false;
        function splitShow(on) {
            if (!pane) return;
            p.split = on; root.classList.toggle('split-open', on); pane.hidden = !on;
            A.$$('.tools [data-split]', h).forEach(function (x) { x.setAttribute('aria-pressed', on); });
            if (on) splitSync(true);
            savePstate(c, p);
        }
        function splitLoad(ch) {
            var bodyEl = pane.querySelector('[data-splitbody]');
            if (!ch) { bodyEl.innerHTML = '<div class="empty"><b>No notes for this section</b>Pick a chapter above.</div>'; return; }
            if (splitCh === ch.id) return; splitCh = ch.id;
            pane.querySelector('[data-splitsel]').value = ch.id;
            pane.querySelector('[data-splitopen]').setAttribute('href', '#/' + c.slug + '/notes/' + ch.id);
            bodyEl.innerHTML = '<div class="loading"><div class="spin"></div></div>';
            A.noteHTML(c, ch.id).then(function (html) {
                if (splitCh !== ch.id) return;
                bodyEl.innerHTML = html; bodyEl.scrollTop = 0;
                A.$$('table', bodyEl).forEach(function (t) { if (!t.closest('.n-tbl, .scroll, .m2-table-wrap, .qwrap')) { var w = doc.createElement('div'); w.className = 'n-tbl'; t.parentNode.insertBefore(w, t); w.appendChild(t); } });
                A.typeset(bodyEl);
            }).catch(function () { bodyEl.innerHTML = '<div class="empty"><b>Could not load this chapter</b>Check your connection.</div>'; });
        }
        function splitSync(force) {
            if (!pane || !p.split || !list[idx]) return;
            if (splitPinned && !force) return;
            A.noteForSec(c, list[idx].sec).then(function (r) {
                var sel = pane.querySelector('[data-splitsel]');
                if (!sel.options.length) sel.innerHTML = r.list.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc((x.label ? x.label + ' · ' : '') + x.short) + '</option>'; }).join('');
                if (r.ch && !A.prefs.hideSec) { splitPinned = false; splitLoad(r.ch); }
                else if (!splitCh) splitLoad(r.list.filter(function (x) { return x.group === 'Chapters'; })[0] || r.list[0]);
            }).catch(function () {});
        }
        if (pane) pane.querySelector('[data-splitsel]').addEventListener('change', function (e) {
            splitPinned = true;
            A.notesIndex(c).then(function (l) { splitLoad(l.filter(function (x) { return x.id === e.target.value; })[0]); });
        });
        /* drag the pane's inner edge to resize it (width on wide screens, height on phones); the size is remembered */
        if (pane) (function () {
            var hd = pane.querySelector('[data-splithandle]'), wrap = h.querySelector('.pwrap');
            var phone = function () { return innerWidth <= 1000; };
            var PH = 't261_splith';
            function setF(f, save) {
                f = A.clamp(f, .25, .75);
                A.splitCss(f);
                hd.setAttribute('aria-valuenow', Math.round(f * 100));
                if (save && Math.abs(f - A.prefs.splitW) > .004) { A.prefs.splitW = +f.toFixed(3); A.savePrefs(); }
            }
            function setH(v, save) {
                v = A.clamp(v, 28, 88); pane.style.setProperty('--split-h', v + 'vh');
                if (save) A.lsSet(PH, Math.round(v));
            }
            setH(A.lsGet(PH, 62) || 62);
            hd.setAttribute('aria-valuenow', Math.round(A.prefs.splitW * 100));
            hd.addEventListener('pointerdown', function (e) {
                if (e.button) return;
                e.preventDefault(); hd.setPointerCapture(e.pointerId); root.classList.add('split-drag');
                var r = wrap.getBoundingClientRect(), left = A.prefs.splitSide === 'left', f = A.prefs.splitW, ph = phone(), hv = 62;
                function mv(ev) {
                    if (ph) { hv = (innerHeight - ev.clientY) / innerHeight * 100; setH(hv); }
                    else { var x = (ev.clientX - r.left) / r.width; f = left ? x : 1 - x; setF(f); }
                }
                function up() {
                    hd.removeEventListener('pointermove', mv); hd.removeEventListener('pointerup', up); hd.removeEventListener('pointercancel', up);
                    root.classList.remove('split-drag');
                    if (ph) setH(hv, true); else setF(f, true);
                }
                hd.addEventListener('pointermove', mv); hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
            });
            hd.addEventListener('dblclick', function () { if (phone()) setH(62, true); else setF(.5, true); A.toast('Notes pane size reset', 'width'); });
            hd.addEventListener('keydown', function (e) {
                var step = e.shiftKey ? .1 : .03, left = A.prefs.splitSide === 'left', f = A.prefs.splitW, d = 0;
                if (e.key === 'ArrowLeft') d = left ? -step : step; else if (e.key === 'ArrowRight') d = left ? step : -step;
                else if (e.key === 'Home') { setF(.25, true); e.preventDefault(); return; } else if (e.key === 'End') { setF(.75, true); e.preventDefault(); return; }
                if (!d) return;
                e.preventDefault(); e.stopPropagation(); setF(f + d, true);
            });
            pane.querySelector('[data-splitswap]').addEventListener('click', function () {
                var to = A.prefs.splitSide === 'left' ? 'right' : 'left';
                var before = pane.getBoundingClientRect(), rd = reader.getBoundingClientRect();
                A.prefs.splitSide = to; A.savePrefs();
                if (A.ui.full() && !phone()) {
                    var a1 = pane.getBoundingClientRect(), b1 = reader.getBoundingClientRect(), E = { duration: A.ui.ms(520), easing: 'cubic-bezier(.2, .9, .1, 1)' };
                    A.ui.anim(pane, [{ transform: 'translateX(' + (before.left - a1.left) + 'px)' }, { transform: 'none' }], E);
                    A.ui.anim(reader, [{ transform: 'translateX(' + (rd.left - b1.left) + 'px)' }, { transform: 'none' }], E);
                }
                A.toast('Notes on the ' + to, 'swap');
            });
        })();

        function persist() {
            p.pos = list[idx] ? list[idx].id : ''; savePstate(c, p); if (p.split) splitSync(false);
            if (list[idx]) A.lsSet('t261_last', { c: c.id, page: 'practice', sub: '', q: list[idx].id, label: mapLabel(list[idx], idx), ts: Date.now() });
        }
        function rebuild(keepPos) {
            var cur = keepPos !== false && list[idx] ? list[idx].id : p.pos;
            list = filterList(c, S, p);
            var at = -1; if (cur) for (var i = 0; i < list.length; i++) if (list[i].id === cur) { at = i; break; }
            idx = at >= 0 ? at : 0;
            if (p.view === 'list') p.page = Math.floor(idx / PER);
            h.querySelector('[data-count]').textContent = list.length === c.questions.length ? list.length + ' questions' : list.length + ' of ' + c.questions.length + ' questions';
            var sb = h.querySelector('[data-shuf]'); if (sb) sb.setAttribute('aria-pressed', !!p.shuffle);
            drawFilters(); draw(); drawMap(); persist();
        }
        function fcount() { return (p.secs ? 1 : 0) + (p.srcs ? 1 : 0) + (p.tags ? 1 : 0); }
        function drawFilters() {
            var fc = h.querySelector('[data-fc]'), n = fcount(); fc.hidden = !n; fc.textContent = n;
            var chips = [];
            if (p.secs) chips.push(['secs', p.secs.length === 1 ? c.secs[p.secs[0]].label + ' ' + c.secs[p.secs[0]].title : p.secs.length + ' sections']);
            if (p.srcs) chips.push(['srcs', p.srcs.length === 1 ? (c.srcs.filter(function (s) { return s.key === p.srcs[0]; })[0] || {}).label : p.srcs.length + ' sources']);
            if (p.tags) chips.push(['tags', p.tags.join(', ')]);
            if (p.q) chips.push(['q', '“' + p.q + '”']);
            if (p.shuffle) chips.push(['shuffle', 'Shuffled']);
            h.querySelector('[data-af]').innerHTML = chips.map(function (x) { return '<span class="chip hue">' + esc(x[1]) + '<button type="button" data-clear="' + x[0] + '" aria-label="Remove">' + I('close') + '</button></span>'; }).join('') +
                (chips.length > 1 ? '<button class="btn ghost sm" data-clear="all">Clear all</button>' : '');
            segInd(h, false);
        }
        function qCard(q, pos) {
            var picked = S.picked(q.id), r = S.rec(q.id), saved = S.saved.has(q.id);
            var checked = q.format === 'mcq' && !!picked && S.shown(q.id), pending = q.format === 'mcq' && !!picked && !checked;
            var open = revealed[q.id] || checked;
            var verdict = '';
            if (pending) verdict = '<div class="verdict pend">' + I('target') + 'You picked ' + shownL(q, picked) + '. Change it or press Check.</div>';
            if (checked) verdict = picked === q.answer ? '<div class="verdict ok">' + I('check') + 'Correct. The answer is ' + shownL(q, q.answer) + paperNote(q) + '.</div>' : '<div class="verdict bad">' + I('x') + 'Not quite. You chose ' + shownL(q, picked) + ', the answer is ' + shownL(q, q.answer) + paperNote(q) + '.</div>';
            if (q.format === 'written' && r) verdict = '<div class="verdict done">' + I('check') + 'Marked as done.</div>';
            return '<article class="q' + (checked ? ' done' : '') + '" id="q-' + esc(q.id) + '" data-q="' + esc(q.id) + '">' +
                head(q, c, '<div class="q-acts" role="group" aria-label="Question actions"><button class="btn' + (saved ? ' saved' : '') + '" data-save title="' + (saved ? 'Saved (S)' : 'Save (S)') + '" aria-label="Save" aria-pressed="' + saved + '">' + I('star') + '</button><button class="btn" data-reset title="Reset (R)" aria-label="Reset">' + I('reset') + '</button><button class="btn" data-share title="Copy link" aria-label="Copy link">' + I('link') + '</button></div>') +
                body(q) + optsHTML(q, picked, pending ? 'exam' : 'practice', true) + verdict +
                '<div class="q-foot">' + (pending ? '<button class="btn sm hue" data-check>' + I('check') + 'Check<span class="kbd">Enter</span></button>' : '') +
                '<button class="btn sm" data-reveal>' + I('eye') + (open ? 'Hide solution' : (q.format === 'written' ? 'Show answer and solution' : (pending ? 'Check and show solution' : 'Show solution'))) + '</button>' +
                (q.format === 'written' ? '<button class="btn sm' + (r ? ' on' : '') + '" data-done>' + I('check') + (r ? 'Done' : 'Mark as done') + '</button>' : '') +
                '<span class="sp"></span>' + (pos && p.view === 'list' ? '<span class="q-pos">' + pos + '</span>' : '') + '</div>' +
                (open ? '<div class="exp">' + solutionHTML(q) + '</div>' : '') + '</article>';
        }
        function draw(anim) {
            if (!list.length) {
                reader.innerHTML = '<div class="card empty"><b>No questions match</b>Change the filters or search to see more.<br><br><button class="btn" data-clear="all">Clear filters</button></div>';
                return;
            }
            if (p.view === 'one') {
                var q = list[idx];
                var fill = function () {
                    reader.innerHTML = qCard(q, (idx + 1) + ' / ' + list.length) +
                        '<div class="stepper"><button class="btn" data-prev ' + (idx ? '' : 'disabled') + '>' + I('prev') + 'Previous</button><span class="sp"></span><span class="pos">' + (idx + 1) + ' of ' + list.length + '</span><span class="sp"></span><button class="btn primary" data-next ' + (idx < list.length - 1 ? '' : 'disabled') + '>Next' + I('next') + '</button></div>';
                };
                if (anim) A.ui.cardSwap(reader, '.q:not(.q-ghost)', dir, fill); else fill();
            } else {
                var pages = Math.ceil(list.length / PER); p.page = A.clamp(p.page, 0, pages - 1);
                var s = p.page * PER;
                reader.innerHTML = list.slice(s, s + PER).map(function (q, i) { return qCard(q, (s + i + 1) + ' / ' + list.length); }).join('') + pager(pages);
                markCur();
            }
            A.typeset(reader);
        }
        function pager(pages) {
            if (pages < 2) return '';
            var out = '<nav class="pager" aria-label="Pages"><button class="btn" data-pg="' + (p.page - 1) + '" ' + (p.page ? '' : 'disabled') + '>' + I('prev') + '</button>';
            for (var i = 0; i < pages; i++) {
                if (pages > 9 && i > 1 && i < pages - 2 && Math.abs(i - p.page) > 1) { if (i === 2 || i === pages - 3) out += '<span class="gap">…</span>'; continue; }
                out += '<button class="btn' + (i === p.page ? ' cur' : '') + '" data-pg="' + i + '">' + (i + 1) + '</button>';
            }
            return out + '<button class="btn" data-pg="' + (p.page + 1) + '" ' + (p.page < pages - 1 ? '' : 'disabled') + '>' + I('next') + '</button></nav>';
        }
        function drawMap() {
            if (!p.map) return;
            h.querySelector('[data-mapn]').textContent = list.length;
            grid.innerHTML = chainWrap(list.slice(0, 600), function (q, i) {
                return '<button type="button" data-go="' + i + '" class="' + S.stateOf(q) + (S.saved.has(q.id) ? ' sv' : '') + (i === idx ? ' cur' : '') + '" title="' + esc((q.n ? q.n + ' · ' : '') + q.src + (A.prefs.hideSec ? '' : ' · ' + c.secs[q.sec].label) + ' · ' + (i + 1) + ' of ' + list.length) + '">' + esc(mapLabel(q, i)) + '</button>';
            });
            var cur = grid.querySelector('.cur'); if (cur) { var t = cur.offsetTop - grid.clientHeight / 2; grid.scrollTop = t; }
        }
        /* the paper's own number (2C, 14, Q1.8, W1); ENGL labels carry the paper's term, which the tooltip already names */
        function toggleHideSec() {
            A.prefs.hideSec = !A.prefs.hideSec; A.savePrefs();
            A.$$('[data-hidesec][aria-pressed]', h).forEach(function (x) { x.setAttribute('aria-pressed', A.prefs.hideSec); });
            drawMap(); if (!A.prefs.hideSec) splitSync(true);
            A.toast(A.prefs.hideSec ? 'Chapter hidden' : 'Chapter shown', A.prefs.hideSec ? 'eyeoff' : 'eye');
        }
        function mapLabel(q, i) { var n = String(q.n || '').replace(/^T\d+\s+/, '').trim(); return n || String(i + 1); }
        function markCur() {
            A.$$('.q', reader).forEach(function (n) { n.classList.toggle('cur', list[idx] && n.dataset.q === list[idx].id); });
            A.$$('button', grid).forEach(function (b) { b.classList.toggle('cur', +b.dataset.go === idx); });
        }
        function goTo(i, scroll) {
            if (!list.length) return;
            i = A.clamp(i, 0, list.length - 1); dir = i >= idx ? 1 : -1; idx = i;
            if (p.view === 'one') { draw(true); drawMapCur(); window.scrollTo({ top: 0, behavior: 'auto' }); }
            else {
                var pg = Math.floor(i / PER);
                if (pg !== p.page) { p.page = pg; draw(); }
                markCur();
                var el = reader.querySelector('[data-q="' + CSS.escape(list[i].id) + '"]');
                if (el && scroll !== false) { lock = Date.now() + 700; if (A.holdHeader && window.scrollY > 140) A.holdHeader(1000); el.scrollIntoView({ block: 'start', behavior: A.motionOK() ? 'smooth' : 'auto' }); }
            }
            persist();
        }
        function drawMapCur() { A.$$('button', grid).forEach(function (b) { b.classList.toggle('cur', +b.dataset.go === idx); }); }
        function refreshCard(q) {
            var el = reader.querySelector('[data-q="' + CSS.escape(q.id) + '"]'); if (!el) return;
            var pos = list.indexOf(q); var nw = A.el(qCard(q, pos >= 0 ? (pos + 1) + ' / ' + list.length : ''));
            el.replaceWith(nw); A.typeset(nw); if (p.view === 'list') markCur();
            var b = grid.querySelector('[data-go="' + list.indexOf(q) + '"]');
            if (b) { var cl = S.stateOf(q) + (S.saved.has(q.id) ? ' sv' : '') + (list.indexOf(q) === idx ? ' cur' : ''); if (b.className !== cl) { b.className = cl; A.ui.pop(b); } }
        }
        function curQ() { return list[idx]; }
        function choose(q, L) {
            if (!q || q.format !== 'mcq') return false;
            var had = S.picked(q.id);
            if (had && S.shown(q.id)) return false;        /* checked answers are final; Reset to try again */
            if (LET.indexOf(L) >= q.choices.length) return false;
            if (had === L) return false;
            if (A.prefs.reveal === 'instant') S.answer(q, L, L === q.answer);
            else S.answer(q, L, L === q.answer, { shown: false });
            refreshCard(q); return true;
        }
        function resetQ(q) {
            S.clear(q.id); revealed[q.id] = false;
            var mixed = scramble(q); refreshCard(q);
            A.toast(mixed ? 'Question reset, choices shuffled' : 'Question reset', 'reset');
        }
        function check(q) {
            if (!q || q.format !== 'mcq' || !S.picked(q.id) || S.shown(q.id)) return false;
            S.markShown(q.id); refreshCard(q); return true;
        }
        var lock = 0;
        function trackScroll() {
            if (p.view !== 'list' || Date.now() < lock) return;
            var line = innerHeight * .3, best = null, bd = 1e9;
            A.$$('.q', reader).forEach(function (n) { var r = n.getBoundingClientRect(); var d = r.top <= line && r.bottom >= line ? 0 : Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line)); if (d < bd) { bd = d; best = n; } });
            if (best) { var i = list.findIndex(function (q) { return q.id === best.dataset.q; }); if (i >= 0 && i !== idx) { idx = i; markCur(); persist(); } }
        }

        /* events */
        h.addEventListener('click', function (e) {
            var t = e.target, b;
            if ((b = t.closest('[data-strike]'))) { var qs0 = c.byId[b.closest('[data-q]').dataset.q]; toggleStrike(qs0.id, b.dataset.strike); refreshCard(qs0); return; }
            if ((b = t.closest('[data-opt]'))) { var art = b.closest('[data-q]'); var q = c.byId[art.dataset.q]; idx = list.indexOf(q); choose(q, b.dataset.opt); persist(); return; }
            if ((b = t.closest('[data-check]'))) { check(c.byId[b.closest('[data-q]').dataset.q]); return; }
            if ((b = t.closest('[data-reveal]'))) { var q2 = c.byId[b.closest('[data-q]').dataset.q]; if (check(q2)) return; revealed[q2.id] = !(revealed[q2.id] || (q2.format === 'mcq' && S.picked(q2.id))); if (!revealed[q2.id] && S.picked(q2.id)) revealed[q2.id] = false; refreshCardToggle(q2); return; }
            if ((b = t.closest('[data-done]'))) { var q3 = c.byId[b.closest('[data-q]').dataset.q]; if (S.rec(q3.id)) S.clear(q3.id); else S.answer(q3, 'DONE', true); refreshCard(q3); return; }
            if ((b = t.closest('[data-save]'))) { var q4 = c.byId[b.closest('[data-q]').dataset.q]; A.toast(S.toggleSaved(q4.id) ? 'Saved' : 'Removed from saved', 'star'); refreshCard(q4); return; }
            if ((b = t.closest('[data-reset]'))) { var q5 = c.byId[b.closest('[data-q]').dataset.q]; resetQ(q5); return; }
            if ((b = t.closest('[data-share]'))) { var q6 = b.closest('[data-q]').dataset.q; var url = location.href.split('#')[0] + '#/' + c.slug + '/practice?q=' + encodeURIComponent(q6); (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { A.toast('Link copied', 'link'); }, function () { prompt('Copy this link', url); }); return; }
            if (t.closest('[data-next]')) return goTo(idx + 1);
            if (t.closest('[data-prev]')) return goTo(idx - 1);
            if ((b = t.closest('[data-go]'))) return goTo(+b.dataset.go);
            if ((b = t.closest('[data-pg]'))) { p.page = +b.dataset.pg; idx = p.page * PER; draw(); persist(); window.scrollTo({ top: reader.offsetTop - 80 }); return; }
            if ((b = t.closest('[data-st]'))) { p.status = b.dataset.st; A.$$('[data-st]', h).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); rebuild(); return; }
            if (t.closest('[data-filters]')) return openFilters();
            if ((b = t.closest('[data-layout]'))) { if (b.dataset.layout !== p.view) toggleLayout(); return; }
            if (t.closest('[data-shuf]')) return toggleShuffle();
            if (t.closest('[data-map]')) return toggleMap();
            if (t.closest('[data-focus]')) return A.setFocus(!root.classList.contains('focus'));
            if (t.closest('[data-split]')) return splitShow(!p.split);
            if (t.closest('[data-hidesec]')) return toggleHideSec();
            if ((b = t.closest('[data-clear]'))) {
                var k = b.dataset.clear;
                if (k === 'all') { p.secs = p.srcs = p.tags = null; p.q = ''; p.status = 'all'; p.shuffle = false; search.value = ''; A.$$('[data-st]', h).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.st === 'all'); }); }
                else if (k === 'q') { p.q = ''; search.value = ''; } else if (k === 'shuffle') p.shuffle = false; else p[k] = null;
                rebuild(); return;
            }
        });
        function refreshCardToggle(q) { refreshCard(q); }
        h.addEventListener('contextmenu', function (e) {
            var b = e.target.closest('.optw [data-opt]'), art = b && b.closest('[data-q]'); if (!art) return;
            var q = c.byId[art.dataset.q]; if (!q || S.picked(q.id) || !b.parentNode.querySelector('[data-strike]')) return;
            e.preventDefault(); toggleStrike(q.id, b.dataset.opt); refreshCard(q);
        });
        search.addEventListener('input', A.debounce(function () { p.q = search.value; rebuild(false); }, 180));
        search.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); search.blur(); } });
        function toggleLayout() {
            p.view = p.view === 'one' ? 'list' : 'one'; root.classList.toggle('view-list', p.view === 'list');
            A.$$('[data-layout]', h).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.layout === p.view); });
            if (p.view === 'list') p.page = Math.floor(idx / PER);
            draw(); persist(); if (p.view === 'list') goTo(idx); A.toast(p.view === 'list' ? 'List view' : 'One at a time', p.view === 'list' ? 'list' : 'single');
        }
        function toggleShuffle() {
            p.shuffle = !p.shuffle; if (p.shuffle) p.seed = (Math.random() * 1e9) | 0;
            h.querySelector('[data-shuf]').setAttribute('aria-pressed', p.shuffle);
            p.pos = ''; idx = 0; rebuild(false);
            A.toast(p.shuffle ? 'Shuffled' : 'Back to the exam order', 'shuffle');
        }
        function toggleMap() {
            p.map = !p.map; root.classList.toggle('map-open', p.map); h.querySelector('.qmap-panel').hidden = !p.map; A.$$('[data-map]', h).forEach(function (x) { x.setAttribute('aria-pressed', p.map); }); drawMap(); persist();
            if (p.map) A.ui.stagger(A.$$('.qmap-grid > *', h).slice(0, 80));
        }
        function syncFocus() { var f = h.querySelector('.tools [data-focus]'); if (f) f.setAttribute('aria-pressed', root.classList.contains('focus')); }
        A.on('focus', syncFocus);

        function openFilters() {
            var tmp = { secs: p.secs ? p.secs.slice() : null, srcs: p.srcs ? p.srcs.slice() : null, tags: p.tags ? p.tags.slice() : null, shuffle: p.shuffle };
            var L = A.openLayer('<div class="panel"><div class="panel-head"><h2>Filters</h2><button class="btn icon ghost" data-close aria-label="Close">' + I('close') + '</button></div><div class="panel-body" data-fb></div>' +
                '<div class="panel-foot"><button class="btn ghost" data-reset-f>Reset</button><span class="sp"></span><button class="btn primary" data-apply>Show questions</button></div></div>', { label: 'Filters' });
            var fb = L.querySelector('[data-fb]');
            function has(arr, k) { return !arr || arr.indexOf(k) >= 0; }
            function count() {
                return filterList(c, S, { secs: tmp.secs, srcs: tmp.srcs, tags: tmp.tags, status: p.status, q: p.q }).length;
            }
            var N = { sec: {}, top: {}, src: {}, grp: {} };
            function tally() {
                N = { sec: {}, top: {}, src: {}, grp: {} };
                var gOf = {}; (c.srcGroups || []).forEach(function (g) { g.srcs.forEach(function (x) { gOf[x.key] = g.key; }); });
                c.questions.forEach(function (q) {
                    if (tmp.tags && !q.tags.some(function (t) { return tmp.tags.indexOf(t) >= 0; })) return;
                    if (has(tmp.srcs, q.srcKey)) { N.sec[q.sec] = (N.sec[q.sec] || 0) + 1; N.top[q.topicKey] = (N.top[q.topicKey] || 0) + 1; }
                    if (has(tmp.secs, q.sec)) { N.src[q.srcKey] = (N.src[q.srcKey] || 0) + 1; var g = gOf[q.srcKey]; if (g) N.grp[g] = (N.grp[g] || 0) + 1; }
                });
            }
            function nTag(n) { return '<span class="n">' + (n || 0) + '</span>'; }
            function zero(n) { return n ? '' : ' is-empty'; }
            function srcBtn(s) { var n = N.src[s.key]; return '<button type="button" class="tog' + zero(n) + '" data-src="' + esc(s.key) + '" aria-pressed="' + has(tmp.srcs, s.key) + '">' + esc(s.label) + nTag(n) + '</button>'; }
            var mast = secMastery(c, S);
            function drawF() {
                var allSec = Object.keys(c.secs);
                tally();
                fb.innerHTML = '<div class="psec"><div class="lbl"><span>Order</span></div><div class="wrap-tog"><button type="button" class="tog" data-order="0" aria-pressed="' + !tmp.shuffle + '">Original order</button><button type="button" class="tog" data-order="1" aria-pressed="' + !!tmp.shuffle + '">' + I('shuffle') + 'Shuffled</button></div></div>' +
                    (c.examSets ? '<div class="psec"><div class="lbl"><span>By exam</span></div>' + examRow(c, tmp.secs) + '</div>' : '') +
                    '<div class="psec"><div class="lbl"><span>Sections</span><button type="button" data-all="secs">' + (tmp.secs ? 'Select all' : 'Clear') + '</button></div>' +
                    c.topics.map(function (t) {
                        var on = t.secs.filter(function (s) { return has(tmp.secs, s.key); }).length;
                        return '<div class="topic-row"><button type="button" class="topic" data-topic="' + esc(t.key) + '" aria-pressed="' + (on === t.secs.length ? 'true' : (on ? 'mixed' : 'false')) + '"><span class="box">' + I('check') + '</span>' + esc(t.title) + ' ' + nTag(N.top[t.key]) + '</button><div class="wrap-tog">' +
                            t.secs.map(function (s) { var x = mast[s.key]; return '<button type="button" class="tog ring-tog' + zero(N.sec[s.key]) + '" data-sec=""' + esc(s.key) + '" aria-pressed="' + has(tmp.secs, s.key) + '" title="' + esc(x.k + ' of ' + x.n + ' correct' + (x.d ? ' · ' + x.d + ' answered' : ' · not started')) + '">' + ringSVG(x.p, x.acc >= 0 && x.acc < 50) + '<b style="font-family:var(--f-mono);font-size:11.5px">' + esc(s.label) + '</b>' + esc(s.title) + nTag(N.sec[s.key]) + '</button>'; }).join('') + '</div></div>';
                    }).join('') + '</div>' +
                    (c.srcs.length > 1 ? '<div class="psec"><div class="lbl"><span>Sources</span><button type="button" data-all="srcs">' + (tmp.srcs ? 'Select all' : 'Clear') + '</button></div>' +
                        (c.srcGroups ? c.srcGroups.map(function (g) {
                            var on = g.srcs.filter(function (s) { return has(tmp.srcs, s.key); }).length;
                            return '<div class="topic-row"><button type="button" class="topic" data-sgroup="' + esc(g.key) + '" aria-pressed="' + (on === g.srcs.length ? 'true' : (on ? 'mixed' : 'false')) + '"><span class="box">' + I('check') + '</span>' + esc(g.title) + ' ' + nTag(N.grp[g.key]) + '</button><div class="wrap-tog">' +
                                g.srcs.map(srcBtn).join('') + '</div></div>';
                        }).join('') : '<div class="wrap-tog">' + c.srcs.map(srcBtn).join('') + '</div>') + '</div>' : '') +
                    (c.tagList.length ? '<div class="psec"><div class="lbl"><span>Focus sets</span></div><div class="wrap-tog">' + c.tagList.map(function (t) { return '<button type="button" class="tog" data-tag="' + esc(t.key) + '" aria-pressed="' + !!(tmp.tags && tmp.tags.indexOf(t.key) >= 0) + '">' + esc(t.key) + '<span class="n">' + t.n + '</span></button>'; }).join('') + '</div></div>' : '');
                L.querySelector('[data-apply]').textContent = 'Show ' + count() + ' questions';
                void allSec;
            }
            function tog(field, key, all) {
                var arr = tmp[field] ? tmp[field].slice() : all.slice(), i = arr.indexOf(key);
                if (i >= 0) arr.splice(i, 1); else arr.push(key);
                tmp[field] = arr.length === all.length ? null : arr;
            }
            fb.addEventListener('click', function (e) {
                var b = e.target.closest('button'); if (!b) return;
                var allSecs = Object.keys(c.secs), allSrc = c.srcs.map(function (s) { return s.key; });
                if (b.dataset.order != null) tmp.shuffle = b.dataset.order === '1';
                else if (b.dataset.exam) tmp.secs = examSecs(c, b.dataset.exam);
                else if (b.dataset.sec) tog('secs', b.dataset.sec, allSecs);
                else if (b.dataset.src) tog('srcs', b.dataset.src, allSrc);
                else if (b.dataset.tag) { var t = tmp.tags ? tmp.tags.slice() : [], j = t.indexOf(b.dataset.tag); if (j >= 0) t.splice(j, 1); else t.push(b.dataset.tag); tmp.tags = t.length ? t : null; }
                else if (b.dataset.sgroup) {
                    var gp = c.srcGroups.filter(function (x) { return x.key === b.dataset.sgroup; })[0], gk = gp.srcs.map(function (s) { return s.key; });
                    var cs = tmp.srcs ? tmp.srcs.slice() : allSrc.slice(), gOn = gk.every(function (k) { return cs.indexOf(k) >= 0; });
                    cs = cs.filter(function (k) { return gk.indexOf(k) < 0; }); if (!gOn) cs = cs.concat(gk);
                    tmp.srcs = cs.length === allSrc.length ? null : cs;
                }
                else if (b.dataset.topic) {
                    var tp = c.topics.filter(function (x) { return x.key === b.dataset.topic; })[0], keys = tp.secs.map(function (s) { return s.key; });
                    var cur = tmp.secs ? tmp.secs.slice() : allSecs.slice(), allOn = keys.every(function (k) { return cur.indexOf(k) >= 0; });
                    cur = cur.filter(function (k) { return keys.indexOf(k) < 0; }); if (!allOn) cur = cur.concat(keys);
                    tmp.secs = cur.length === allSecs.length ? null : cur;
                } else if (b.dataset.all) { tmp[b.dataset.all] = tmp[b.dataset.all] ? null : []; }
                drawF();
            });
            L.querySelector('[data-reset-f]').addEventListener('click', function () { tmp = { secs: null, srcs: null, tags: null, shuffle: false }; drawF(); });
            L.querySelector('[data-apply]').addEventListener('click', function () {
                if (tmp.shuffle && !p.shuffle) p.seed = (Math.random() * 1e9) | 0;
                p.secs = tmp.secs && tmp.secs.length ? tmp.secs : (tmp.secs ? [] : null); p.srcs = tmp.srcs; p.tags = tmp.tags; p.shuffle = tmp.shuffle; A.closeLayer(); rebuild(false);
            });
            drawF();
        }

        /* an answer made on another device: redraw what is on screen */
        var remoteT = 0;
        function onRemote(e) { if (!e || e.course !== c.id) return; clearTimeout(remoteT); remoteT = setTimeout(function () { if (A.view && A.view.name === 'practice') { draw(false); drawMap(); } }, 120); }
        function onStruck(e) { if (!e || e.course !== c.id || !e.remote) return; STRUCK = A.lsGet('t261_struck', null) || {}; if (A.view && A.view.name === 'practice') draw(false); }
        A.on('remote', onRemote);
        A.on('struck', onStruck);
        A.view = {
            name: 'practice',
            onScroll: trackScroll,
            onProgress: function () { drawMap(); },
            destroy: function () { persist(); A.off('focus', syncFocus); A.off('remote', onRemote); A.off('struck', onStruck); },
            keys: function (e) {
                var k = e.key, lk = k.length === 1 ? k.toLowerCase() : k, q = curQ();
                if (e.shiftKey && k !== '?') return false;
                if (lk === 'j' || (p.view === 'one' && k === 'ArrowRight')) { goTo(idx + 1); return true; }
                if (lk === 'k' || (p.view === 'one' && k === 'ArrowLeft')) { goTo(idx - 1); return true; }
                var li = 'abcde'.indexOf(lk); if (li < 0 && /^[1-9]$/.test(lk)) li = +lk - 1;
                if (li >= 0 && q) { if (li < q.choices.length && choose(q, paperL(q, li))) { A.toast(S.shown(q.id) ? 'Chose ' + LET[li] : 'Picked ' + LET[li] + '. Press Enter to check.'); } return true; }
                if ((k === ' ' || k === 'Enter') && q) {
                    var tg = e.target; if (tg && tg.closest && tg.closest('button, a') && !tg.closest('[data-opt]')) return false;
                    if (check(q)) return true;
                    revealed[q.id] = !(revealed[q.id] || (q.format === 'mcq' && S.picked(q.id))); refreshCard(q); return true;
                }
                if (lk === 's' && q) { A.toast(S.toggleSaved(q.id) ? 'Saved' : 'Removed from saved', 'star'); refreshCard(q); return true; }
                if (lk === 'r' && q) { resetQ(q); return true; }
                if (lk === 'f') { A.setFocus(!root.classList.contains('focus')); return true; }
                if (lk === 'm') { toggleMap(); return true; }
                if (lk === 'h') { toggleHideSec(); return true; }
                if (lk === 'x') { toggleShuffle(); return true; }
                if (lk === 'l') { toggleLayout(); return true; }
                if (k === '/') { search.focus(); search.select(); return true; }
                if (p.view === 'list' && (lk === 'n' || lk === 'p')) { var pg = p.page + (lk === 'n' ? 1 : -1); if (pg >= 0 && pg * PER < list.length) { p.page = pg; idx = pg * PER; draw(); persist(); window.scrollTo({ top: reader.offsetTop - 80 }); } return true; }
                return false;
            }
        };
        rebuild(false);
        if (p.split && pane) splitShow(true);
        if (p.view === 'list' && idx) setTimeout(function () { goTo(idx); }, 60);
    }

    /* ---------------- mock exam ---------------- */
    function runKey(c, S) { return 't261_mockrun_' + c.id + '_' + S.prof; }
    function mock(h, c, S, params) {
        var run = A.lsGet(runKey(c, S), null);
        if (params.r) { var m = S.mocks.filter(function (x) { return String(x.id) === String(params.r); })[0]; if (m) return results(h, c, S, m); }
        if (run && run.qids && run.qids.every(function (id) { return c.byId[id]; })) return exam(h, c, S, run);
        setup(h, c, S);
    }
    function setup(h, c, S) {
        var mcq = c.questions.filter(function (q) { return q.format === 'mcq'; });
        var cfg = A.lsGet('t261_mockcfg_' + c.id, null) || { n: 30, mpq: 1.5, pool: 'all', secs: null };
        function pool() {
            return mcq.filter(function (q) {
                if (cfg.secs && cfg.secs.indexOf(q.sec) < 0) return false;
                var r = S.rec(q.id);
                if (cfg.pool === 'new' && r) return false;
                if (cfg.pool === 'newwrong' && r && r.correct) return false;
                if (cfg.pool === 'wrong' && !(r && r.shown !== false && !r.correct)) return false;
                if (cfg.pool === 'saved' && !S.saved.has(q.id)) return false;
                return true;
            });
        }
        function draw() {
            var P = pool(), n = cfg.n === 'all' ? P.length : Math.min(cfg.n, P.length);
            var mins = cfg.mpq ? Math.round(n * cfg.mpq) : 0;
            h.innerHTML =
                '<header class="ph"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · Mock exam</div><h1>Sit a timed paper.</h1><p>Questions are drawn at random from the pool you choose. No answers are shown until you submit; then you get a score, a breakdown by section and a full review.</p></header>' +
                '<div class="setup"><div class="grid">' +
                '<div class="card pad"><div class="card-title">Length</div><div class="fmt-grid">' + [10, 20, 30, 40, 'all'].map(function (x) {
                    return '<button type="button" class="fmt" data-n="' + x + '" aria-pressed="' + (cfg.n === x) + '"><b>' + (x === 'all' ? 'All' : x) + '</b><span>' + (x === 'all' ? P.length + ' questions' : 'questions') + '</span></button>';
                }).join('') + '</div></div>' +
                '<div class="card pad"><div class="card-title">Time</div><div class="seg small" data-seg><span class="seg-ind"></span>' + [[1, '1 min per question'], [1.5, '1.5 min (exam pace)'], [2, '2 min'], [0, 'Untimed']].map(function (x) {
                    return '<button type="button" data-mpq="' + x[0] + '" aria-pressed="' + (cfg.mpq === x[0]) + '">' + x[1] + '</button>';
                }).join('') + '</div></div>' +
                '<div class="card pad"><div class="card-title">Question pool</div><div class="wrap-tog">' + [['all', 'All questions'], ['new', 'Not yet answered'], ['newwrong', 'New and mistakes'], ['wrong', 'Mistakes only'], ['saved', 'Saved']].map(function (x) {
                    return '<button type="button" class="tog" data-pool="' + x[0] + '" aria-pressed="' + (cfg.pool === x[0]) + '">' + x[1] + '</button>';
                }).join('') + '</div>' + (c.examSets ? '<div class="lbl" style="margin:20px 0 10px">By exam</div>' + examRow(c, cfg.secs) : '') + '<div class="lbl" style="margin:20px 0 10px">Sections</div><div class="wrap-tog"><button type="button" class="tog" data-secall aria-pressed="' + !cfg.secs + '">All sections</button>' +
                c.topics.map(function (t) { var on = !cfg.secs || t.secs.every(function (s) { return cfg.secs.indexOf(s.key) >= 0; }); return '<button type="button" class="tog" data-mt="' + esc(t.key) + '" aria-pressed="' + (on && !!cfg.secs) + '">' + esc(t.title) + '</button>'; }).join('') + '</div></div></div>' +
                '<div class="card pad" style="position:sticky;top:74px"><div class="card-title">Summary</div><div class="summary-list"><div><span>Questions</span><b>' + n + '</b></div><div><span>Time</span><b>' + (mins ? mins + ' min' : 'Untimed') + '</b></div><div><span>Pool</span><b>' + P.length + ' available</b></div>' +
                (mcq.length < c.questions.length ? '<div><span>Note</span><b style="font-weight:500;font-size:13px">Written questions stay in Practice</b></div>' : '') + '</div>' +
                '<button class="btn hue lg holo" data-start style="width:100%;margin-top:20px"' + (n ? '' : ' disabled') + '>' + I('play') + 'Start mock exam</button>' +
                (S.mocks.length ? '<div class="lbl" style="margin:22px 0 10px">Past results</div><div class="hist">' + S.mocks.slice(0, 4).map(function (m) { var p = A.pct(m.correct, m.n); return '<a href="#/' + c.slug + '/mock?r=' + m.id + '"><span class="ring" style="--p:' + p + '">' + p + '</span><span><b>' + m.correct + ' / ' + m.n + '</b><small>' + A.ago(m.ts) + '</small></span></a>'; }).join('') + '</div>' : '') + '</div></div>';
            segInd(h, true);
        }
        h.onclick = function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.n) cfg.n = b.dataset.n === 'all' ? 'all' : +b.dataset.n;
            else if (b.dataset.mpq != null) cfg.mpq = +b.dataset.mpq;
            else if (b.dataset.pool) cfg.pool = b.dataset.pool;
            else if (b.hasAttribute('data-secall')) cfg.secs = null;
            else if (b.dataset.exam) cfg.secs = examSecs(c, b.dataset.exam);
            else if (b.dataset.mt) {
                var t = c.topics.filter(function (x) { return x.key === b.dataset.mt; })[0], keys = t.secs.map(function (s) { return s.key; });
                var cur = cfg.secs ? cfg.secs.slice() : [], on = keys.every(function (k) { return cur.indexOf(k) >= 0; });
                cur = cur.filter(function (k) { return keys.indexOf(k) < 0; }); if (!on) cur = cur.concat(keys);
                cfg.secs = cur.length && cur.length < Object.keys(c.secs).length ? cur : null;
            } else if (b.hasAttribute('data-start')) {
                var P = pool(), n = cfg.n === 'all' ? P.length : Math.min(cfg.n, P.length);
                var qids = shuffleChains(P, A.shuffle).slice(0, n).map(function (q) { return q.id; });
                startRun(c, S, qids, cfg.mpq);
                return;
            } else return;
            A.lsSet('t261_mockcfg_' + c.id, cfg); draw();
        };
        draw();
        A.view = { name: 'mock-setup', keys: function (e) { if (e.key === 'Enter' && !e.target.closest('button')) { var s = h.querySelector('[data-start]'); if (s && !s.disabled) { s.click(); return true; } } return false; } };
    }
    function startRun(c, S, qids, mpq) {
        var run = { id: Date.now(), qids: qids, ans: {}, flags: [], idx: 0, limit: mpq ? Math.round(qids.length * mpq * 60) : 0, used: 0, paused: false, started: Date.now() };
        S.setMockRun(run);
        A.render();
    }
    function exam(h, c, S, run) {
        root.classList.add('in-exam');
        var qs = run.qids.map(function (id) { return c.byId[id]; });
        var tick = 0, last = Date.now();
        h.innerHTML = '<div class="exam-bar" style="position:sticky"><div class="title">' + esc(c.code) + ' mock exam<small data-prog></small></div><span class="sp"></span>' +
            '<span class="timer" data-timer>' + I('clock') + '<span></span></span><button class="btn icon" data-pause title="Pause (P)" aria-label="Pause">' + I('pause') + '</button>' +
            '<button class="btn primary" data-submit>Submit</button><button class="btn icon ghost" data-quit title="Leave" aria-label="Leave the exam">' + I('close') + '</button><div class="exam-prog"><i data-bar></i></div></div>' +
            '<div class="exam-wrap"><div data-stage></div><aside class="card exam-nav-side"><div class="card-title">Questions<span class="sp"></span><span class="lbl" data-ansn></span></div><div class="qmap-grid" data-grid></div>' +
            '<div class="legend"><span><i style="background:var(--hue-soft);border:1px solid var(--hue)"></i>Answered</span><span><i style="background:var(--warn)"></i>Flagged</span></div></div></aside></div>';
        var stage = h.querySelector('[data-stage]'), grid = h.querySelector('[data-grid]'), timerEl = h.querySelector('[data-timer]');
        function save(quiet) { S.setMockRun(run, quiet); }
        function draw(anim, back) {
            var q = qs[run.idx], picked = run.ans[q.id] || '', fl = run.flags.indexOf(q.id) >= 0;
            stage.innerHTML = '<article class="q' + (anim && A.motionOK() ? (back ? ' enter-back' : ' enter') : '') + '">' +
                '<div class="q-head"><span class="q-num">Question ' + (run.idx + 1) + ' of ' + qs.length + '</span><span class="chip mono q-secchip">' + esc(c.secs[q.sec].label) + '</span><span class="sp"></span><button class="btn sm' + (fl ? ' on' : '') + '" data-flag>' + I('flag') + (fl ? 'Flagged' : 'Flag') + '</button></div>' +
                body(q) + optsHTML(q, picked, 'exam') + '</article>' +
                '<div class="stepper"><button class="btn" data-prev ' + (run.idx ? '' : 'disabled') + '>' + I('prev') + 'Previous</button><span class="sp"></span>' +
                (run.idx < qs.length - 1 ? '<button class="btn primary" data-next>Next' + I('next') + '</button>' : '<button class="btn hue" data-submit>Finish and submit</button>') + '</div>';
            A.typeset(stage);
            var n = Object.keys(run.ans).length;
            h.querySelector('[data-prog]').textContent = n + ' of ' + qs.length + ' answered';
            h.querySelector('[data-ansn]').textContent = n + '/' + qs.length;
            h.querySelector('[data-bar]').style.width = A.pct(n, qs.length) + '%';
            grid.innerHTML = chainWrap(qs, function (x, i) { return '<button type="button" data-go="' + i + '" class="' + (run.ans[x.id] ? 'ans' : '') + (run.flags.indexOf(x.id) >= 0 ? ' flag' : '') + (i === run.idx ? ' cur' : '') + '">' + (i + 1) + '</button>'; });
        }
        function timeLeft() { return run.limit ? run.limit - run.used : 0; }
        function drawTimer() {
            var sp = timerEl.querySelector('span');
            if (run.paused) { sp.textContent = 'Paused'; timerEl.className = 'timer paused'; return; }
            if (!run.limit) { sp.textContent = A.fmtTime(run.used); timerEl.className = 'timer'; return; }
            var l = timeLeft(); sp.textContent = A.fmtTime(l); timerEl.className = 'timer' + (l < 60 ? ' low' : '');
        }
        function loop() {
            var now = Date.now(), dt = (now - last) / 1000; last = now;
            if (!run.paused && !doc.hidden) { run.used += dt; if (run.limit && timeLeft() <= 0) { run.used = run.limit; save(); return submit(true); } }
            drawTimer(); if ((tick++ % 5) === 0) save(true);
        }
        var iv = setInterval(loop, 1000);
        function go(i) { var back = i < run.idx; run.idx = A.clamp(i, 0, qs.length - 1); save(); draw(true, back); window.scrollTo({ top: 0 }); }
        function pick(L) { var q = qs[run.idx]; if (LET.indexOf(L) >= q.choices.length) return; run.ans[q.id] = L; save(); draw(); }
        function pause() { run.paused = !run.paused; save(); drawTimer(); h.querySelector('[data-pause]').innerHTML = I(run.paused ? 'play' : 'pause'); A.toast(run.paused ? 'Paused' : 'Resumed', run.paused ? 'pause' : 'play'); }
        function submit(auto) {
            var left = qs.length - Object.keys(run.ans).length;
            var p = auto ? Promise.resolve(true) : A.confirm('Submit the exam?', left ? left + ' question' + (left > 1 ? 's are' : ' is') + ' unanswered.' : 'You answered every question.', 'Submit', false);
            p.then(function (ok) {
                if (!ok) return;
                clearInterval(iv);
                var correct = 0;
                qs.forEach(function (q) { var a = run.ans[q.id]; if (!a) return; var k = a === q.answer; if (k) correct++; S.answer(q, a, k); });
                var m = { id: run.id, ts: Date.now(), n: qs.length, correct: correct, answered: Object.keys(run.ans).length, time: Math.round(run.used), limit: run.limit, qids: run.qids, ans: run.ans, flags: run.flags };
                S.addMock(m); S.setMockRun(null, true); S.persist();
                if (auto) A.toast('Time is up. Submitted.', 'clock');
                A.go('#/' + c.slug + '/mock?r=' + m.id);
            });
        }
        h.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.strike) { toggleStrike(qs[run.idx].id, b.dataset.strike); draw(); }
            else if (b.dataset.opt) pick(b.dataset.opt);
            else if (b.hasAttribute('data-next')) go(run.idx + 1);
            else if (b.hasAttribute('data-prev')) go(run.idx - 1);
            else if (b.dataset.go) go(+b.dataset.go);
            else if (b.hasAttribute('data-flag')) { var id = qs[run.idx].id, i = run.flags.indexOf(id); if (i >= 0) run.flags.splice(i, 1); else run.flags.push(id); save(); draw(); }
            else if (b.hasAttribute('data-pause')) pause();
            else if (b.hasAttribute('data-submit')) submit(false);
            else if (b.hasAttribute('data-quit')) A.confirm('Leave the exam?', 'Your answers and remaining time are kept. You can carry on from the Mock exam page.', 'Leave').then(function (ok) { if (ok) { save(); A.go('#/' + c.slug); } });
        });
        h.addEventListener('contextmenu', function (e) {
            var b = e.target.closest('.optw [data-opt]'); if (!b) return;
            e.preventDefault(); toggleStrike(qs[run.idx].id, b.dataset.opt); draw();
        });
        var onMockRun = function (e) {
            if (!e || e.course !== c.id || !e.remote) return;
            var nr = A.lsGet(runKey(c, S), null);
            if (!nr) { clearInterval(iv); A.go('#/' + c.slug + '/mock'); return; }
            run = nr; draw(); drawTimer();
        };
        var onStruckExam = function (e) {
            if (!e || e.course !== c.id || !e.remote) return;
            STRUCK = A.lsGet('t261_struck', null) || {}; draw();
        };
        A.on('mockrun', onMockRun); A.on('struck', onStruckExam);
        draw(); drawTimer();
        A.view = {
            name: 'exam',
            destroy: function () { clearInterval(iv); A.off('mockrun', onMockRun); A.off('struck', onStruckExam); save(true); },
            keys: function (e) {
                var k = e.key, lk = k.length === 1 ? k.toLowerCase() : k;
                if (e.shiftKey) return false;
                if (lk === 'j' || k === 'ArrowRight') { go(run.idx + 1); return true; }
                if (lk === 'k' || k === 'ArrowLeft') { go(run.idx - 1); return true; }
                var li = 'abcde'.indexOf(lk); if (li < 0 && /^[1-9]$/.test(lk)) li = +lk - 1;
                if (li >= 0) { pick(LET[li]); return true; }
                if (lk === 'x') { h.querySelector('[data-flag]').click(); return true; }
                if (lk === 'p') { pause(); return true; }
                if (k === 'Escape') { h.querySelector('[data-quit]').click(); return true; }
                return false;
            }
        };
    }
    function results(h, c, S, m) {
        var qs = m.qids.map(function (id) { return c.byId[id]; }).filter(Boolean), p = A.pct(m.correct, m.n);
        var by = {};
        qs.forEach(function (q) { var s = by[q.sec] = by[q.sec] || { n: 0, k: 0 }; s.n++; if (m.ans[q.id] === q.answer) s.k++; });
        var filter = 'wrong';
        function list() {
            return qs.filter(function (q) {
                var a = m.ans[q.id];
                if (filter === 'wrong') return a !== q.answer; if (filter === 'flag') return m.flags.indexOf(q.id) >= 0; return true;
            });
        }
        function drawReview() {
            var L = list(), box = h.querySelector('[data-review]');
            box.innerHTML = L.length ? L.map(function (q) {
                var a = m.ans[q.id] || '';
                return '<article class="q done" style="margin-top:14px" data-q="' + esc(q.id) + '">' + head(q, c, a ? (a === q.answer ? '<span class="chip ok">Correct</span>' : '<span class="chip bad">You chose ' + a + '</span>') : '<span class="chip warn">Unanswered</span>') +
                    body(q) + optsHTML(q, a, 'review') + '<div class="q-foot"><button class="btn sm" data-sol>' + I('eye') + 'Show solution</button></div><div data-solbox></div></article>';
            }).join('') : '<div class="card empty"><b>Nothing here</b>' + (filter === 'wrong' ? 'Every question was answered correctly.' : 'No questions in this view.') + '</div>';
            A.typeset(box);
        }
        var wrong = qs.filter(function (q) { return m.ans[q.id] !== q.answer; }).map(function (q) { return q.id; });
        h.innerHTML =
            '<header class="ph"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · Mock exam result</div><h1>' + (p >= 85 ? 'Excellent work.' : p >= 70 ? 'Solid result.' : p >= 50 ? 'Getting there.' : 'Keep practising.') + '</h1><p>' + new Date(m.ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) + '</p></header>' +
            '<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start" data-rg><div class="card pad result-hero"><span class="ring" style="--p:' + p + '">' + p + '%</span><div class="summary-list">' +
            '<div><span>Correct</span><b>' + m.correct + ' of ' + m.n + '</b></div><div><span>Answered</span><b>' + m.answered + '</b></div><div><span>Time used</span><b>' + A.fmtTime(m.time) + (m.limit ? ' of ' + A.fmtTime(m.limit) : '') + '</b></div>' +
            '<div style="gap:8px;justify-content:flex-start;flex-wrap:wrap;margin-top:6px">' + (wrong.length ? '<button class="btn hue" data-retry>' + I('reset') + 'Retake the ' + wrong.length + ' missed</button>' : '') + '<a class="btn" href="#/' + c.slug + '/mock?new=1" data-new>New mock exam</a></div></div></div>' +
            '<div class="card pad"><div class="card-title">By section</div>' + Object.keys(by).sort(function (a, b) { return c.secs[a].ord - c.secs[b].ord; }).map(function (k) {
                var s = by[k], pc = A.pct(s.k, s.n);
                return '<div class="bd-row"><span><b style="font-family:var(--f-mono);font-size:12px;color:var(--hue)">' + esc(c.secs[k].label) + '</b> ' + esc(c.secs[k].title) + '</span><div class="meter"><i class="' + (pc >= 70 ? 'ok' : 'bad') + '" style="width:' + pc + '%"></i></div><span class="pc">' + s.k + '/' + s.n + '</span></div>';
            }).join('') + '</div></div>' +
            '<div style="display:flex;align-items:center;gap:12px;margin:30px 0 4px;flex-wrap:wrap"><h2 style="margin:0;font:650 22px var(--f-display);letter-spacing:-.02em">Review</h2><span class="sp" style="flex:1"></span><div class="seg small" data-seg data-rf><span class="seg-ind"></span>' +
            [['wrong', 'Missed'], ['flag', 'Flagged'], ['all', 'All']].map(function (x) { return '<button type="button" data-f="' + x[0] + '" aria-pressed="' + (filter === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div><div data-review></div>';
        if (innerWidth < 900) h.querySelector('[data-rg]').style.gridTemplateColumns = '1fr';
        drawReview();
        h.addEventListener('click', function (e) {
            var b = e.target.closest('[data-f]'); if (b) { filter = b.dataset.f; A.$$('[data-f]', h).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); segInd(h); drawReview(); return; }
            b = e.target.closest('[data-sol]'); if (b) { var art = b.closest('[data-q]'), box = art.querySelector('[data-solbox]'); if (box.innerHTML) { box.innerHTML = ''; b.lastChild.textContent = 'Show solution'; } else { box.innerHTML = '<div class="exp">' + solutionHTML(c.byId[art.dataset.q]) + '</div>'; A.typeset(box); b.lastChild.textContent = 'Hide solution'; } return; }
            if (e.target.closest('[data-retry]')) { startRun(c, S, A.shuffle(wrong), m.limit ? m.limit / m.n / 60 : 0); return; }
            if (e.target.closest('[data-new]')) { e.preventDefault(); A.go('#/' + c.slug + '/mock', true); }
        });
        A.view = { name: 'results' };
    }

    /* ---------------- print ---------------- */
    function print(h, c, S) {
        var o = A.lsGet('t261_printcfg_' + c.id, null) || { kind: 'paper', scope: 'filters', sol: false, cols: true, title: '' };
        function qsFor() {
            if (o.scope === 'all') return c.questions.slice();
            if (o.scope === 'saved') return c.questions.filter(function (q) { return S.saved.has(q.id); });
            if (o.scope === 'wrong') return c.questions.filter(function (q) { var r = S.rec(q.id); return r && r.shown !== false && !r.correct; });
            return filterList(c, S, pstate(c));
        }
        function paper() {
            var qs = qsFor(), title = o.title || (c.code + ' · ' + c.name);
            var head = '<h1>' + esc(title) + '</h1><p class="sub">' + esc(c.bankLabel) + ' · ' + qs.length + ' questions' + (o.kind === 'key' ? ' · with answers' : '') + '</p>';
            if (o.kind === 'answers') {
                var rows = []; for (var i = 0; i < qs.length; i += 5) rows.push('<tr>' + qs.slice(i, i + 5).map(function (q, j) { return '<td><b>' + (i + j + 1) + '.</b> ' + (q.answer || 'written') + ' <span style="color:#777;font-size:10px">' + esc(q.n) + '</span></td>'; }).join('') + '</tr>');
                return '<div class="paper">' + head + '<table class="keytable">' + rows.join('') + '</table></div>';
            }
            return '<div class="paper' + (o.cols ? '' : ' one-col') + '">' + head + (o.kind === 'paper' ? '<div class="namebox"><span>Name: ______________________________</span><span>ID: ______________</span><span>Section: ______</span></div>' : '<div style="height:18px"></div>') +
                qs.map(function (q, i) {
                    var key = o.kind === 'key';
                    return '<div class="pq"><div class="pq-h"><span>' + (i + 1) + '.</span><small>' + esc(q.n + ' · ' + q.src + ' · ' + c.secs[q.sec].label) + '</small></div>' +
                        (q.ctx ? '<div class="rich" style="margin:4px 0;padding:6px 8px;background:#f6f6f6">' + q.ctx + '</div>' : '') + '<div class="pq-body rich">' + q.html + '</div>' +
                        (q.choices.length ? '<div class="pq-opts">' + q.choices.map(function (ch, j) { return '<div' + (key && LET[j] === q.answer ? ' class="key"' : '') + '><b>(' + LET[j].toLowerCase() + ')</b><span class="rich">' + ch + '</span></div>'; }).join('') + '</div>' : (key ? '' : '<div class="box-space"></div>')) +
                        (key ? '<div class="pq-ans rich">' + (q.answer ? '<b>Answer: (' + q.answer.toLowerCase() + ')</b>' : (q.keyText ? '<b>Answer:</b> ' + q.keyText : '')) + (o.sol ? '<div style="margin-top:6px">' + (q.solution || '') + (q.explanation || '') + '</div>' : '') + '</div>' : '') + '</div>';
                }).join('') + '</div>';
        }
        function draw() {
            var n = qsFor().length;
            h.innerHTML =
                '<header class="ph"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · Print</div><h1>Print a paper.</h1><p>Build an exam-style paper, an answer key or a key with full solutions, then print it or save it as a PDF.</p></header>' +
                '<div class="print-wrap"><div class="card pad print-opts"><div class="psec"><div class="lbl">Paper</div><div class="wrap-tog">' + [['paper', 'Questions only'], ['key', 'With answers'], ['answers', 'Answer table']].map(function (x) { return '<button type="button" class="tog" data-kind="' + x[0] + '" aria-pressed="' + (o.kind === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
                '<div class="psec"><div class="lbl">Questions</div><div class="wrap-tog">' + [['filters', 'My practice filters'], ['all', 'All ' + c.questions.length], ['wrong', 'My mistakes'], ['saved', 'Saved']].map(function (x) { return '<button type="button" class="tog" data-scope="' + x[0] + '" aria-pressed="' + (o.scope === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><p class="muted" style="font-size:12.5px;margin:8px 0 0">' + n + ' questions. Set sections and sources under Practice, then choose My practice filters.</p></div>' +
                '<div class="psec"><div class="row-set"><span>Include full solutions<small>For papers with answers</small></span><button type="button" class="switch" role="switch" data-sol aria-checked="' + o.sol + '"></button></div>' +
                '<div class="row-set"><span>Options in two columns</span><button type="button" class="switch" role="switch" data-cols aria-checked="' + o.cols + '"></button></div></div>' +
                '<div class="psec"><div class="lbl">Title</div><input class="input" data-title style="padding-left:14px" placeholder="' + esc(c.code + ' · ' + c.name) + '" value="' + esc(o.title) + '"></div>' +
                '<button class="btn primary lg" data-print style="width:100%;margin-top:22px"' + (n ? '' : ' disabled') + '>' + I('printer') + 'Print or save as PDF</button></div>' +
                '<div class="sheet-preview" data-prev>' + (n ? paper() : '<div class="empty"><b>No questions</b>Pick another set of questions.</div>') + '</div></div>';
            A.typesetLazy(h.querySelector('[data-prev]'), '.pq');
        }
        h.onclick = function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.kind) o.kind = b.dataset.kind; else if (b.dataset.scope) o.scope = b.dataset.scope;
            else if (b.hasAttribute('data-sol')) o.sol = !o.sol; else if (b.hasAttribute('data-cols')) o.cols = !o.cols;
            else if (b.hasAttribute('data-print')) { var pv = h.querySelector('[data-prev]'); b.disabled = true; A.typesetAll(pv, '.pq').then(function () { b.disabled = false; A.$('#printRoot').innerHTML = pv.innerHTML; setTimeout(function () { window.print(); }, 60); }); return; }
            else return;
            A.lsSet('t261_printcfg_' + c.id, o); draw();
        };
        h.oninput = A.debounce(function (e) { if (e.target.matches('[data-title]')) { o.title = e.target.value; A.lsSet('t261_printcfg_' + c.id, o); var pv = h.querySelector('[data-prev] .paper h1'); if (pv) pv.textContent = o.title || (c.code + ' · ' + c.name); } }, 200);
        draw();
        A.view = { name: 'print' };
    }
    window.addEventListener('afterprint', function () { var pr = A.$('#printRoot'); if (pr) pr.innerHTML = ''; });

    /* ---------------- palette commands ---------------- */
    A.commands = function () {
        var c = A.route.course, out = [];
        A.COURSES.forEach(function (x, i) { out.push({ group: 'Courses', label: x.code + ' · ' + x.name, sub: 'Alt ' + (i + 1), ic: 'book', rank: x === c ? -5 : 0, run: function () { A.go('#/' + x.slug); } }); });
        out.push({ group: 'Courses', label: 'All courses', sub: 'Alt 0', ic: 'grid', run: function () { A.go('#/'); } });
        if (c) {
            [['Overview', '', 'overview', 'G O'], [c.notes ? 'Notes' : 'Papers', '/notes', 'book', 'G N'], ['Practice', '/practice', 'practice', 'G P'], ['Mock exam', '/mock', 'clock', 'G M'], ['Print', '/print', 'printer', 'G R']].forEach(function (p) {
                out.push({ group: c.code, label: p[0], sub: p[3], ic: p[2], run: function () { A.go('#/' + c.slug + p[1]); } });
            });
            out.push({ group: c.code, label: 'Search questions', ic: 'search', dyn: true, run: function (q) { A.go('#/' + c.slug + '/practice?search=' + encodeURIComponent(q)); } });
            [['Practise mistakes', 'incorrect'], ['Practise saved questions', 'saved'], ['Practise new questions', 'unattempted']].forEach(function (s) {
                out.push({ group: c.code, label: s[0], ic: 'target', run: function () { A.go('#/' + c.slug + '/practice?status=' + s[1]); } });
            });
            if (c.topics) c.topics.forEach(function (t) { t.secs.forEach(function (s) { out.push({ group: 'Sections', label: s.label + ' ' + s.title, hint: s.n + ' Qs', ic: 'layers', run: function () { A.go('#/' + c.slug + '/practice?sec=' + encodeURIComponent(s.key)); } }); }); });
            if (c._nlist) {
                c._nlist.forEach(function (ch) { out.push({ group: 'Notes', label: (ch.label ? ch.label + ' · ' : '') + ch.short, hint: ch.group === 'Exam and quiz guides' ? 'Guide' : '', ic: 'book', run: function () { A.go('#/' + c.slug + '/notes/' + ch.id); } }); });
                out.push({ group: 'Notes', label: 'Search notes', ic: 'search', dyn: true, run: function (q) {
                    q = q.toLowerCase(); var hit = null;
                    c._nlist.some(function (ch) { return (ch.heads || []).some(function (hd) { if (hd.toLowerCase().indexOf(q) >= 0) { hit = [ch, hd]; return true; } }); });
                    if (hit) A.go('#/' + c.slug + '/notes/' + hit[0].id + '?h=' + encodeURIComponent(hit[1])); else A.toast('No heading matches "' + q + '"', 'search');
                } });
            } else if (c.notes) A.notesIndex(c).then(function (l) { c._nlist = l; }).catch(function () {});
            (c.papers || []).forEach(function (p) { out.push({ group: 'Papers', label: p[1], ic: 'file', run: function () { window.open(p[2], '_blank', 'noopener'); } }); });
        }
        out.push({ group: 'Settings', label: 'Settings', sub: 'Look, layout, motion · Shift T', ic: 'gear', run: function () { A.openSettings(); } });
        out.push({ group: 'Settings', label: 'Light or dark', sub: 'Shift D', ic: 'moon', run: A.toggleDark });
        out.push({ group: 'Settings', label: 'Keyboard shortcuts', sub: '?', ic: 'keyboard', run: A.openKeys });
        out.push({ group: 'Settings', label: A.prefs.rail === 'hide' ? 'Show the sidebar' : 'Hide the sidebar', sub: '\\', ic: 'sidebar', run: function () { A.toggleRail(); } });
        out.push({ group: 'Settings', label: 'Account and sync', sub: A.account() ? A.account().username : 'Optional', ic: 'user', run: A.openAccount });
        if (c && (A.route.page === 'practice' || A.route.page === 'notes')) out.push({ group: 'Settings', label: 'Focus mode', sub: 'F', ic: 'focus', run: function () { A.setFocus(!root.classList.contains('focus')); } });
        Object.keys(A.STYLES).forEach(function (s) { A.STYLES[s].themes.forEach(function (t) { out.push({ group: 'Themes', label: A.STYLES[s].label + ' ' + A.THEMES[t].label, ic: 'palette', run: function () { A.setTheme(t); } }); }); });
        return out;
    };

    /* ---------------- boot ---------------- */
    function boot() {
        A.sortCourses();
        A.COURSES.forEach(function (c) { A.store(c); });
        A.sync.start();
        var a = A.account(), t = a && A.acctTime(a);
        if (t && t.canExtend) try { if (!sessionStorage.getItem('t261_extnag')) { sessionStorage.setItem('t261_extnag', '1'); setTimeout(function () { A.toast('Your sync account ends ' + (t.left < 864e5 ? 'within a day' : 'in ' + t.days + ' days') + '. Extend it under Account.', 'clock'); }, 1200); } } catch (e) {}
        A.applyPrefs();
        frame();
        /* links from the old single-page shell: #coe202, #ise291 ... */
        var h = (location.hash || '').replace('#', '');
        if (h && h.charAt(0) !== '/' && A.courseById(h.toLowerCase())) history.replaceState(null, '', '#/' + h.toLowerCase());
        A.render();
        offline();
    }
    /* offline: a service worker keeps the last copy of every page, bank and note you opened */
    function offline() {
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || /[?&]sw=1/.test(location.search))) {
            var go = function () {
                navigator.serviceWorker.register('sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
                    var urls = performance.getEntriesByType('resource').map(function (e) { return e.name; }).concat([location.href.split('#')[0]]);
                    if (reg.active) reg.active.postMessage({ type: 'warm', urls: urls });
                }).catch(function () {});
            };
            if (doc.readyState === 'complete') setTimeout(go, 1500); else window.addEventListener('load', function () { setTimeout(go, 1500); });
        }
        window.addEventListener('offline', function () { A.toast('Offline. Pages you opened before still work, and progress is saved here.', 'cloud'); });
        window.addEventListener('online', function () { A.toast('Back online', 'cloud'); });
    }
    A.applyPrefs();
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot); else boot();
})();
