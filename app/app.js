/* =====================================================================
   Term 261 · app.js
   Views: frame, home, course overview, practice, mock exam, print.
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A, doc = document, root = doc.documentElement, I = A.icon, esc = A.esc;
    var main, rail, topbar, tabbar, toTop;

    /* ---------------- frame ---------------- */
    function frame() {
        doc.body.insertAdjacentHTML('afterbegin', '<div class="amb" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
        rail = A.el('<nav class="rail glass" aria-label="Main"></nav>');
        topbar = A.el('<header class="topbar"></header>');
        tabbar = A.el('<nav class="tabbar" aria-label="Sections"></nav>');
        main = A.el('<main class="main" id="main"></main>');
        toTop = A.el('<button class="to-top" type="button" aria-label="Back to top">' + I('up') + '</button>');
        doc.body.appendChild(rail); main.appendChild(topbar); doc.body.appendChild(main); doc.body.appendChild(tabbar); doc.body.appendChild(toTop);
        doc.body.appendChild(A.el('<div id="printRoot"></div>'));
        doc.body.appendChild(A.el('<button class="rail-peek" type="button" data-act="rail" title="Show sidebar (\\)" aria-label="Show sidebar">' + I('sidebar') + '</button>'));
        toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: A.motionOK() ? 'smooth' : 'auto' }); });
        var lastY = 0, raf = 0;
        window.addEventListener('scroll', function () {
            if (raf) return;
            raf = requestAnimationFrame(function () {
                raf = 0; var y = window.scrollY;
                toTop.classList.toggle('on', y > innerHeight * 1.4);
                if (Math.abs(y - lastY) > 8) { root.classList.toggle('scroll-down', y > lastY && y > 120); lastY = y; }
                if (A.view && A.view.onScroll) A.view.onScroll();
            });
        }, { passive: true });
        doc.addEventListener('click', function (e) {
            var b = e.target.closest('[data-act]'); if (!b) return;
            var a = b.dataset.act;
            if (a === 'pal') A.openPalette(); else if (a === 'appear') A.openAppearance(); else if (a === 'keys') A.openKeys();
            else if (a === 'dark') A.toggleDark(); else if (a === 'profile') A.openProfile(); else if (a === 'rail') A.toggleRail();
        });
        doc.addEventListener('visibilitychange', function () { root.classList.toggle('paused', doc.hidden); });
        focusCapsule();
        var courseSig = '';
        A.on('prefs', function () {
            A.sortCourses();
            var sig = A.COURSES.map(function (c) { return c.id; }).join() + '|' + (A.prefs.hidden || []).join();
            if (courseSig && sig !== courseSig && A.route) { drawChrome(); if (A.route.page === 'home') A.render(); }
            courseSig = sig;
        });
        A.on('prefs', function () { var d = A.$('[data-act="dark"]', topbar); if (d) d.innerHTML = I(A.THEMES[A.theme()].dark ? 'sun' : 'moon'); });
        A.on('syncstate', function (st) { A.$$('.sdot').forEach(function (d) { d.dataset.state = st; }); });
        A.on('account', function () { if (!A.route) return; drawChrome(); if (A.route.page === 'home' && !A.layerOpen()) A.render(); });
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
    function drawChrome() {
        var r = A.route, c = r.course;
        root.setAttribute('data-course', c ? c.key : '');
        rail.innerHTML = '<a class="mark" href="#/" aria-label="All courses (Alt 0)" title="All courses (Alt 0)">261</a><div class="rail-sep"></div>' +
            A.visibleCourses().map(function (x, i) {
                return '<a class="rbtn" data-c="' + x.id + '" href="#/' + x.slug + '" title="' + esc(x.code + ' · ' + x.name) + ' (Alt ' + (i + 1) + ')"' + (c === x ? ' aria-current="page"' : '') + '><span class="mono">' + x.short + '</span>' + x.code.split(' ')[1] + '</a>';
            }).join('') +
            '<div class="rail-grow"></div><button class="rbtn" data-act="pal" title="Search (' + A.mod + ' K)">' + I('search') + 'Search</button>' +
            '<button class="rbtn" data-act="appear" title="Settings: theme, answers, course order (Shift T)">' + I('gear') + 'Settings</button>' +
            '<button class="rbtn" data-act="keys" title="Shortcuts (?)">' + I('keyboard') + 'Keys</button>' +
            '<button class="rbtn acct-rb" data-act="profile" title="' + (A.account() ? esc(A.account().username) + ' · account and sync' : 'Account and sync') + '">' + I('user') + '<i class="sdot" data-state="' + A.sync.state + '"></i><span class="acct-rl">' + (A.account() ? esc(A.account().username) : 'Account') + '</span></button>' +
            '<div class="rail-sep"></div><button class="rbtn" data-act="rail" title="Hide sidebar (\\)" aria-label="Hide sidebar">' + I('sidebar') + 'Hide</button>';
        topbar.innerHTML = '<a class="mark" href="#/" aria-label="All courses">261</a><div class="topbar-title">' + (c ? esc(c.code) + '<small>' + esc(c.name) + '</small>' : 'Term 261<small>Study portal</small>') + '</div>' +
            '<button class="btn icon ghost" data-act="pal" aria-label="Search">' + I('search') + '</button><button class="btn icon ghost" data-act="dark" aria-label="Light or dark">' + I(A.THEMES[A.theme()].dark ? 'sun' : 'moon') + '</button><button class="btn icon ghost" data-act="appear" aria-label="Settings">' + I('gear') + '</button><button class="btn icon ghost acct-tb" data-act="profile" aria-label="Account and sync">' + I('user') + '<i class="sdot" data-state="' + A.sync.state + '"></i></button>';
        if (c) {
            var t = [['', 'overview', 'Overview'], ['/notes', 'book', c.notes ? 'Notes' : 'Papers'], ['/practice', 'practice', 'Practice'], ['/mock', 'clock', 'Mock'], ['/print', 'printer', 'Print']];
            tabbar.innerHTML = t.map(function (x) { var pg = x[0] ? x[0].slice(1) : 'overview'; return '<a href="#/' + c.slug + x[0] + '"' + (r.page === pg ? ' aria-current="page"' : '') + '>' + I(x[1]) + x[2] + '</a>'; }).join('');
            tabbar.hidden = false;
        } else tabbar.hidden = true;
    }
    function subnav(c, page) {
        var t = [['', 'overview', 'Overview'], ['/notes', 'notes', c.notes ? 'Notes' : 'Papers'], ['/practice', 'practice', 'Practice'], ['/mock', 'mock', 'Mock exam'], ['/print', 'print', 'Print']];
        return '<header class="cbar"><a class="cbar-id" href="#/' + c.slug + '" title="' + esc(c.code + ' overview') + '"><span class="cbar-mono">' + c.short + '</span><span class="cbar-name"><b>' + esc(c.code) + '</b><small>' + esc(c.name) + '</small></span></a>' +
            '<span class="cbar-div"></span><nav class="seg cbar-tabs" data-seg aria-label="' + esc(c.code) + ' sections"><span class="seg-ind"></span>' + t.map(function (x) {
                return '<a href="#/' + c.slug + x[0] + '"' + (page === x[1] ? ' aria-current="page"' : '') + '>' + x[2] + '</a>';
            }).join('') + '</nav><span class="sp"></span><button class="cbar-search" type="button" data-act="pal">' + I('search') + '<span>Search</span><span class="kbd">' + A.mod + ' K</span></button></header>';
    }
    function notes(h, c, S, params) { A.notesView(h, c, S, params); }
    function segInd(scope, still) {
        A.$$('[data-seg]', scope).forEach(function (s) {
            var ind = s.querySelector('.seg-ind'), cur = s.querySelector('[aria-current="page"], [aria-pressed="true"]');
            if (!ind) return;
            if (!cur) { ind.style.width = '0'; return; }
            var x = cur.offsetLeft, w = cur.offsetWidth, ox = +ind.dataset.x, ow = +ind.dataset.w;
            ind.dataset.x = x; ind.dataset.w = w;
            clearTimeout(ind._t); ind.classList.remove('stretch');
            /* liquid move: the pill first stretches over both tabs, then springs onto the new one */
            if (!still && A.motionOK() && ow && (ox !== x || ow !== w)) {
                var l = Math.min(ox, x), r = Math.max(ox + ow, x + w);
                ind.classList.remove('still'); ind.classList.add('stretch');
                ind.style.width = (r - l) + 'px'; ind.style.transform = 'translateX(' + l + 'px)';
                ind._t = setTimeout(function () { ind.classList.remove('stretch'); ind.style.width = w + 'px'; ind.style.transform = 'translateX(' + x + 'px)'; }, 170);
                return;
            }
            ind.classList.toggle('still', !!still);
            ind.style.width = w + 'px'; ind.style.transform = 'translateX(' + x + 'px)';
        });
    }
    A.segInd = segInd; A.subnav = subnav;
    window.addEventListener('resize', A.debounce(function () { segInd(doc, true); }, 120));

    /* ---------------- render ---------------- */
    var lastKey = '';
    A.render = function () {
        var r = A.parse();
        if (r.bad) { A.go('#/', true); return; }
        var prevView = A.view;
        A.route = r; A.view = null;
        if (prevView && prevView.destroy) prevView.destroy();
        root.classList.remove('in-exam', 'map-open', 'split-open');
        if (!r.course || (r.page !== 'practice' && r.page !== 'notes')) root.classList.remove('focus');
        if (!r.course || r.page !== 'practice') root.classList.remove('view-list');
        drawChrome();
        var key = (r.course ? r.course.id : '') + '/' + r.page + (r.page === 'notes' ? '/' + (r.sub || '') : '');
        var same = key === lastKey; lastKey = key;
        var holder = A.el('<div class="' + (same ? '' : 'view-enter') + '"></div>');
        A.$$('.main > :not(.topbar)').forEach(function (n) { n.remove(); });
        main.appendChild(holder);
        if (!same) window.scrollTo(0, 0);
        document.title = r.course ? r.course.code + ' · ' + ({ overview: 'Overview', notes: 'Notes', practice: 'Practice', mock: 'Mock exam', print: 'Print' }[r.page] || '') + ' · 261' : '261 · Term 261 study portal';
        if (!r.course) return home(holder);
        var c = r.course;
        try { localStorage.setItem('term261_course', c.id); } catch (e) {}
        if (!c.questions) holder.innerHTML = '<div class="loading"><div class="spin"></div></div>';
        A.ensure(c).then(function () {
            if (A.route !== r) return;
            var S = A.store(c);
            if (c.notes && !c._nlist) A.notesIndex(c).then(function (l) { c._nlist = l; }).catch(function () {});
            var V = { overview: overview, notes: notes, practice: practice, mock: mock, print: print }[r.page];
            if (!V) { A.go('#/' + c.slug, true); return; }
            holder.innerHTML = '';
            V(holder, c, S, r.params);
            segInd(holder, true);
        }).catch(function (e) {
            console.error(e);
            holder.innerHTML = '<div class="empty"><b>Could not load ' + esc(c.code) + '</b>Check your connection and try again.<br><br><button class="btn" onclick="location.reload()">Reload</button></div>';
        });
    };
    A.on('progress', function () { if (A.view && A.view.onProgress) A.view.onProgress(); });

    /* ---------------- home ---------------- */
    function home(h) {
        var last = null; try { last = localStorage.getItem('term261_course'); } catch (e) {}
        var lc = last && A.courseById(last);
        h.innerHTML = '<section class="home-hero"><div class="eyebrow">Term 261 · Study portal</div><h1>Pick a course.</h1>' +
            '<p>Practice past exam questions one at a time, sit timed mock exams, and print clean papers. Your progress is saved as you go.</p>' +
            (A.account() ? '<p class="sync-line"><i class="sdot" data-state="' + A.sync.state + '"></i>Synced across your devices as <b>' + esc(A.account().username) + '</b></p>'
                : '<p class="sync-line"><button type="button" class="linkish" data-acct>' + I('cloud') + 'Sync your progress across devices</button></p>') +
            (lc ? '<a class="resume" data-c="' + lc.id + '" href="#/' + lc.slug + '/practice"><span class="sw">' + lc.short + '</span><span class="tx"><small>Continue</small><b>' + esc(lc.code + ' · ' + lc.name) + '</b></span><span class="go">' + I('arrow') + '</span></a>' : '') +
            '</section>' + acctNotice() + '<div class="courses-head"><span class="lbl">Your courses</span><button type="button" class="btn sm ghost" data-customize>' + I('gear') + 'Reorder or hide</button></div><section class="courses">' + A.visibleCourses().map(function (c, i) {
                var S = c.questions ? A.store(c) : null, done = S ? Object.keys(S.progress).filter(function (k) { return c.byId[k]; }).length : 0;
                return '<a class="course" data-c="' + c.id + '" href="#/' + c.slug + '"><div class="top"><span class="dot"></span><span class="code">' + c.code + '</span><span class="kbd k">Alt ' + (i + 1) + '</span></div>' +
                    '<h2>' + esc(c.name) + '</h2><div class="d">' + esc(c.desc) + '</div><div class="foot">' +
                    (S ? '<div class="meter"><i style="width:' + A.pct(done, c.questions.length) + '%"></i></div><span>' + done + '/' + c.questions.length + '</span>' : '<span>Open</span><div style="flex:1"></div>') +
                    '<span class="arrow">' + I('arrow') + '</span></div></a>';
            }).join('') + '</section>' + momentumCard(A.COURSES, 'Your momentum', 'Questions answered each day, all courses') +
            '<p class="hint-line">Press <span class="kbd">Alt</span><span class="kbd">1</span> to <span class="kbd">' + A.visibleCourses().length + '</span> to open a course, <span class="kbd">' + A.mod + '</span><span class="kbd">K</span> to search everything and <span class="kbd">?</span> for every shortcut.</p>';
        h.querySelector('[data-customize]').addEventListener('click', function () { A.openAppearance({ section: 'set-courses' }); });
        h.addEventListener('click', function (e) {
            if (e.target.closest('[data-acct]')) A.openAccount();
            else if (e.target.closest('[data-note-x]')) { A.acctNote(''); A.render(); }
        });
        /* elastic accordion: the card under the pointer (or focus) widens, the rest compress */
        var cs = h.querySelector('.courses'); cs.classList.add('accordion');
        function openCard(el) { A.$$('.course', cs).forEach(function (x) { x.classList.toggle('open', x === el); }); }
        openCard((lc && cs.querySelector('[data-c="' + lc.id + '"]')) || cs.querySelector('.course'));
        A.$$('.course', cs).forEach(function (x) { x.addEventListener('pointerenter', function () { openCard(x); }); x.addEventListener('focus', function () { openCard(x); }); });
        /* warm up course data in the background so tiles show progress */
        A.visibleCourses().forEach(function (c) {
            if (c.questions) return;
            h.querySelector('[data-c="' + c.id + '"]').addEventListener('pointerenter', function () { A.ensure(c); }, { once: true });
        });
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
        return '<div class="q-head"><div class="q-meta"><span class="q-num">' + esc(q.n || '') + '</span><span class="q-sec"><b>' + esc(s.label) + '</b>' + esc(s.title) + '</span></div>' + (extra || '') + '</div>' +
            '<div class="q-src">' + esc(q.src) + (q.points ? ' · ' + q.points + ' pt' + (q.points > 1 ? 's' : '') : '') + (q.tag ? ' · ' + esc(q.tag) : '') + '</div>';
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
    }
    function optsHTML(q, picked, mode) {
        /* mode: 'practice' (feedback), 'exam' (no feedback), 'review' */
        if (!q.choices.length) return '';
        var show = mode === 'review' || (mode === 'practice' && picked);
        var canStrike = !show && mode !== 'review', st = canStrike ? struckOf(q.id) : {};
        return '<div class="opts' + (longOpts(q) ? '' : ' cols2') + '" role="group" aria-label="Options">' + q.choices.map(function (ch, i) {
            var L = LET[i], cls = '';
            if (show) { if (L === q.answer) cls = 'right'; else if (L === picked) cls = 'wrong'; }
            else if (L === picked) cls = 'picked';
            var mk = cls === 'right' ? I('check') : (cls === 'wrong' ? I('x') : '');
            var off = !!st[L] && L !== picked;
            return '<div class="optw' + (off ? ' struck' : '') + '"><button type="button" class="opt ' + cls + '" data-opt="' + L + '"' + (off ? ' aria-describedby="strk-note"' : '') + '><span class="L">' + L + '</span><span class="rich">' + ch + '</span><span class="mk">' + mk + '</span></button>' +
                (canStrike ? '<button type="button" class="opt-x" data-strike="' + L + '" title="' + (off ? 'Bring back ' : 'Cross out ') + L + ' (right-click works too)" aria-label="' + (off ? 'Bring back choice ' : 'Cross out choice ') + L + '" aria-pressed="' + off + '">' + I(off ? 'reset' : 'x') + '</button>' : '') + '</div>';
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

    /* ---------------- overview ---------------- */
    function stats(c, S) {
        var done = 0, ok = 0, mcqDone = 0;
        c.questions.forEach(function (q) { var r = S.rec(q.id); if (!r) return; done++; if (q.format === 'mcq' && r.shown !== false) { mcqDone++; if (r.correct) ok++; } });
        return { done: done, ok: ok, mcqDone: mcqDone, acc: A.pct(ok, mcqDone), n: c.questions.length };
    }
    function overview(h, c, S) {
        var st = stats(c, S), pf = pstate(c);
        var mocks = S.mocks.slice(0, 5);
        var best = S.mocks.reduce(function (m, x) { return Math.max(m, A.pct(x.correct, x.n)); }, 0);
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
        h.innerHTML = subnav(c, 'overview') +
            '<header class="ph"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · ' + esc(c.bankLabel) + '</div><h1>' + esc(c.name) + '</h1><p>' + esc(c.intro) + '</p>' +
            '<div class="cta"><a class="btn primary lg" href="#/' + c.slug + '/practice">' + I('practice') + (st.done ? 'Continue practice' : 'Start practising') + '</a>' +
            '<a class="btn lg" href="#/' + c.slug + '/mock">' + I('clock') + 'Mock exam</a><a class="btn lg ghost" href="#/' + c.slug + '/print">' + I('printer') + 'Print a paper</a></div></header>' +
            '<div class="grid g4" style="margin-bottom:16px">' +
            '<div class="card stat"><div class="lbl">Progress</div><b>' + st.done + '<span class="muted" style="font-size:.55em"> / ' + st.n + '</span></b><div class="meter" style="margin-top:10px"><i style="width:' + A.pct(st.done, st.n) + '%"></i></div></div>' +
            '<div class="card stat"><div class="lbl">Accuracy</div><b>' + st.acc + '%</b><small>' + st.ok + ' of ' + st.mcqDone + ' answered correctly</small></div>' +
            '<div class="card stat"><div class="lbl">Saved</div><b>' + S.saved.size + '</b><small><a href="#/' + c.slug + '/practice?status=saved">Practise saved questions</a></small></div>' +
            '<div class="card stat"><div class="lbl">Mock exams</div><b>' + S.mocks.length + '</b><small>' + (S.mocks.length ? 'Best score ' + best + '%' : 'None taken yet') + '</small></div></div>' +
            '<div class="ov-row">' + constellation(c, S) + momentumCard([c], 'Momentum', 'Questions answered each day in ' + c.code) + '</div>' +
            '<div class="ov"><div class="card pad"><div class="card-title">Sections<span class="sp"></span><span class="lbl">' + Object.keys(c.secs).length + ' sections</span></div><div class="secs">' + secRows + '</div></div>' +
            '<div class="grid">' +
            (st.done - st.ok > 0 ? '<div class="card pad"><div class="card-title">' + I('target') + 'Review your mistakes</div><p class="muted" style="margin:0 0 14px;font-size:14px">' + (st.mcqDone - st.ok) + ' questions answered wrongly. Try them again until they stick.</p><a class="btn" href="#/' + c.slug + '/practice?status=incorrect">Practise mistakes</a></div>' : '') +
            '<div class="card pad"><div class="card-title">' + I('clock') + 'Recent mock exams</div>' + (mocks.length ? '<div class="hist">' + mocks.map(function (m) {
                var p = A.pct(m.correct, m.n);
                return '<a href="#/' + c.slug + '/mock?r=' + m.id + '"><span class="ring" style="--p:' + p + '">' + p + '</span><span><b>' + m.correct + ' / ' + m.n + ' correct</b><small>' + A.ago(m.ts) + ' · ' + A.fmtTime(m.time) + '</small></span></a>';
            }).join('') + '</div>' : '<p class="muted" style="margin:0;font-size:14px">Timed papers with a score and a full review at the end.</p>') + '</div>' +
            '<div class="card pad" data-ovnotes><div class="card-title">' + I('book') + (c.notes ? 'Notes' : 'Papers') + '</div>' +
            (c.notes ? '<p class="muted" style="margin:0 0 14px;font-size:14px">Every chapter with worked examples, exam traps and figures.</p>' : '<p class="muted" style="margin:0 0 14px;font-size:14px">The original question booklet as a PDF.</p>') +
            '<div class="links" data-ovlinks></div><a class="btn" style="margin-top:12px" href="#/' + c.slug + '/notes">' + (c.notes ? 'Open notes' : 'Open papers') + I('arrow') + '</a></div></div></div>';
        if (c.notes) A.notesIndex(c).then(function (list) {
            var box = h.querySelector('[data-ovlinks]'); if (!box) return;
            var last = A.lastNote(c), read = A.notesRead(c), lc = last && list.filter(function (x) { return x.id === last.id; })[0];
            var picks = lc ? [lc] : [];
            list.forEach(function (x) { if (picks.length < 4 && picks.indexOf(x) < 0 && !read[x.id] && x.group !== 'Exam and quiz guides') picks.push(x); });
            box.innerHTML = picks.map(function (x, i) { return '<a href="#/' + c.slug + '/notes/' + x.id + '">' + I(i === 0 && lc ? 'book' : 'notes') + '<span>' + (i === 0 && lc ? '<small class="muted" style="display:block;font-size:11.5px;font-weight:500">Continue reading</small>' : '') + esc((x.label ? x.label + ' · ' : '') + x.short) + '</span></a>'; }).join('');
            var done = list.filter(function (x) { return read[x.id]; }).length;
            if (done) box.insertAdjacentHTML('beforebegin', '<div class="meter" style="margin:-4px 0 12px"><i style="width:' + A.pct(done, list.length) + '%"></i></div>');
        }).catch(function () {});
        else h.querySelector('[data-ovlinks]').innerHTML = (c.papers || []).map(function (p) { return '<a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + I('file') + esc(p[1]) + I('ext', 'ext') + '</a>'; }).join('');
        A.view = { name: 'overview' };
    }

    /* ---------------- practice ---------------- */
    function pkey(c) { return 't261_practice_' + c.id; }
    function pstate(c) {
        var s = A.lsGet(pkey(c), null) || {};
        return { secs: s.secs || null, srcs: s.srcs || null, tags: s.tags || null, status: s.status || 'all', q: s.q || '', shuffle: !!s.shuffle, seed: s.seed || 1, view: s.view || 'one', pos: s.pos || '', page: s.page || 0, map: s.map !== false, split: !!s.split };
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

        h.innerHTML = subnav(c, 'practice') +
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
            (c.notes ? '<button type="button" class="tbtn" data-split title="Notes beside the question" aria-pressed="' + !!p.split + '">' + I('book') + '<span>Notes beside</span></button>' : '') + '</div>' +
            '</div></section>' +
            '<div class="focus-bar"><button type="button" class="focus-pill" data-map title="Question map (M)" aria-pressed="' + p.map + '">' + I('map') + 'Map<span class="kbd">M</span></button>' +
            '<button type="button" class="focus-pill" data-focus>' + I('close') + 'Leave focus mode<span class="kbd">Esc</span></button></div>' +
            '<div class="active-filters" data-af></div>' +
            '<div class="pwrap"><div class="reader" data-reader></div>' +
            (c.notes ? '<aside class="split-pane" data-splitpane hidden aria-label="Notes"><div class="split-head"><label class="split-pick">' + I('book') + '<select data-splitsel aria-label="Chapter"></select></label><a class="btn sm ghost" data-splitopen href="#">Open</a><button class="btn icon ghost sm" data-split title="Close notes" aria-label="Close notes">' + I('close') + '</button></div><div class="notes split-body" data-splitbody></div></aside>' : '') +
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
                if (r.ch) { splitPinned = false; splitLoad(r.ch); }
                else if (!splitCh) splitLoad(r.list.filter(function (x) { return x.group === 'Chapters'; })[0] || r.list[0]);
            }).catch(function () {});
        }
        if (pane) pane.querySelector('[data-splitsel]').addEventListener('change', function (e) {
            splitPinned = true;
            A.notesIndex(c).then(function (l) { splitLoad(l.filter(function (x) { return x.id === e.target.value; })[0]); });
        });

        function persist() { p.pos = list[idx] ? list[idx].id : ''; savePstate(c, p); if (p.split) splitSync(false); }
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
            if (pending) verdict = '<div class="verdict pend">' + I('target') + 'You picked ' + picked + '. Change it or press Check.</div>';
            if (checked) verdict = picked === q.answer ? '<div class="verdict ok">' + I('check') + 'Correct. The answer is ' + q.answer + '.</div>' : '<div class="verdict bad">' + I('x') + 'Not quite. You chose ' + picked + ', the answer is ' + q.answer + '.</div>';
            if (q.format === 'written' && r) verdict = '<div class="verdict done">' + I('check') + 'Marked as done.</div>';
            return '<article class="q' + (checked ? ' done' : '') + '" id="q-' + esc(q.id) + '" data-q="' + esc(q.id) + '">' +
                head(q, c, '<div class="q-acts" role="group" aria-label="Question actions"><button class="btn' + (saved ? ' saved' : '') + '" data-save title="' + (saved ? 'Saved (S)' : 'Save (S)') + '" aria-label="Save" aria-pressed="' + saved + '">' + I('star') + '</button><button class="btn" data-reset title="Reset (R)" aria-label="Reset">' + I('reset') + '</button><button class="btn" data-share title="Copy link" aria-label="Copy link">' + I('link') + '</button></div>') +
                body(q) + optsHTML(q, picked, pending ? 'exam' : 'practice') + verdict +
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
                reader.innerHTML = qCard(q, (idx + 1) + ' / ' + list.length) +
                    '<div class="stepper"><button class="btn" data-prev ' + (idx ? '' : 'disabled') + '>' + I('prev') + 'Previous</button><span class="sp"></span><span class="pos">' + (idx + 1) + ' of ' + list.length + '</span><span class="sp"></span><button class="btn primary" data-next ' + (idx < list.length - 1 ? '' : 'disabled') + '>Next' + I('next') + '</button></div>';
                var art = reader.querySelector('.q');
                if (anim && A.motionOK()) art.classList.add(dir > 0 ? 'enter' : 'enter-back');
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
                return '<button type="button" data-go="' + i + '" class="' + S.stateOf(q) + (S.saved.has(q.id) ? ' sv' : '') + (i === idx ? ' cur' : '') + '" title="' + esc((q.n ? q.n + ' · ' : '') + q.src + ' · ' + c.secs[q.sec].label + ' · ' + (i + 1) + ' of ' + list.length) + '">' + esc(mapLabel(q, i)) + '</button>';
            });
            var cur = grid.querySelector('.cur'); if (cur) { var t = cur.offsetTop - grid.clientHeight / 2; grid.scrollTop = t; }
        }
        /* the paper's own number (2C, 14, Q1.8, W1); ENGL labels carry the paper's term, which the tooltip already names */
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
                if (el && scroll !== false) { lock = Date.now() + 700; el.scrollIntoView({ block: 'start', behavior: A.motionOK() ? 'smooth' : 'auto' }); }
            }
            persist();
        }
        function drawMapCur() { A.$$('button', grid).forEach(function (b) { b.classList.toggle('cur', +b.dataset.go === idx); }); }
        function refreshCard(q) {
            var el = reader.querySelector('[data-q="' + CSS.escape(q.id) + '"]'); if (!el) return;
            var pos = list.indexOf(q); var nw = A.el(qCard(q, pos >= 0 ? (pos + 1) + ' / ' + list.length : ''));
            el.replaceWith(nw); A.typeset(nw); if (p.view === 'list') markCur();
            var b = grid.querySelector('[data-go="' + list.indexOf(q) + '"]'); if (b) b.className = S.stateOf(q) + (S.saved.has(q.id) ? ' sv' : '') + (list.indexOf(q) === idx ? ' cur' : '');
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
            if ((b = t.closest('[data-reset]'))) { var q5 = c.byId[b.closest('[data-q]').dataset.q]; S.clear(q5.id); revealed[q5.id] = false; refreshCard(q5); A.toast('Question reset', 'reset'); return; }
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
        function toggleMap() { p.map = !p.map; root.classList.toggle('map-open', p.map); h.querySelector('.qmap-panel').hidden = !p.map; A.$$('[data-map]', h).forEach(function (x) { x.setAttribute('aria-pressed', p.map); }); drawMap(); persist(); }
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
            function srcBtn(s) { return '<button type="button" class="tog" data-src="' + esc(s.key) + '" aria-pressed="' + has(tmp.srcs, s.key) + '">' + esc(s.label) + '<span class="n">' + s.n + '</span></button>'; }
            var mast = secMastery(c, S);
            function drawF() {
                var allSec = Object.keys(c.secs);
                fb.innerHTML = '<div class="psec"><div class="lbl"><span>Order</span></div><div class="wrap-tog"><button type="button" class="tog" data-order="0" aria-pressed="' + !tmp.shuffle + '">Original order</button><button type="button" class="tog" data-order="1" aria-pressed="' + !!tmp.shuffle + '">' + I('shuffle') + 'Shuffled</button></div></div>' +
                    (c.examSets ? '<div class="psec"><div class="lbl"><span>By exam</span></div>' + examRow(c, tmp.secs) + '</div>' : '') +
                    '<div class="psec"><div class="lbl"><span>Sections</span><button type="button" data-all="secs">' + (tmp.secs ? 'Select all' : 'Clear') + '</button></div>' +
                    c.topics.map(function (t) {
                        var on = t.secs.filter(function (s) { return has(tmp.secs, s.key); }).length;
                        return '<div class="topic-row"><button type="button" class="topic" data-topic="' + esc(t.key) + '" aria-pressed="' + (on === t.secs.length ? 'true' : (on ? 'mixed' : 'false')) + '"><span class="box">' + I('check') + '</span>' + esc(t.title) + ' <span class="n">' + t.n + '</span></button><div class="wrap-tog">' +
                            t.secs.map(function (s) { var x = mast[s.key]; return '<button type="button" class="tog ring-tog" data-sec="' + esc(s.key) + '" aria-pressed="' + has(tmp.secs, s.key) + '" title="' + esc(x.k + ' of ' + x.n + ' correct' + (x.d ? ' · ' + x.d + ' answered' : ' · not started')) + '">' + ringSVG(x.p, x.acc >= 0 && x.acc < 50) + '<b style="font-family:var(--f-mono);font-size:11.5px">' + esc(s.label) + '</b>' + esc(s.title) + '<span class="n">' + s.n + '</span></button>'; }).join('') + '</div></div>';
                    }).join('') + '</div>' +
                    (c.srcs.length > 1 ? '<div class="psec"><div class="lbl"><span>Sources</span><button type="button" data-all="srcs">' + (tmp.srcs ? 'Select all' : 'Clear') + '</button></div>' +
                        (c.srcGroups ? c.srcGroups.map(function (g) {
                            var on = g.srcs.filter(function (s) { return has(tmp.srcs, s.key); }).length;
                            return '<div class="topic-row"><button type="button" class="topic" data-sgroup="' + esc(g.key) + '" aria-pressed="' + (on === g.srcs.length ? 'true' : (on ? 'mixed' : 'false')) + '"><span class="box">' + I('check') + '</span>' + esc(g.title) + ' <span class="n">' + g.n + '</span></button><div class="wrap-tog">' +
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
        A.on('remote', onRemote);
        A.view = {
            name: 'practice',
            onScroll: trackScroll,
            onProgress: function () { drawMap(); },
            destroy: function () { persist(); A.off('focus', syncFocus); A.off('remote', onRemote); },
            keys: function (e) {
                var k = e.key, lk = k.length === 1 ? k.toLowerCase() : k, q = curQ();
                if (e.shiftKey && k !== '?') return false;
                if (lk === 'j' || (p.view === 'one' && k === 'ArrowRight')) { goTo(idx + 1); return true; }
                if (lk === 'k' || (p.view === 'one' && k === 'ArrowLeft')) { goTo(idx - 1); return true; }
                var li = 'abcde'.indexOf(lk); if (li < 0 && /^[1-9]$/.test(lk)) li = +lk - 1;
                if (li >= 0 && q) { if (choose(q, LET[li])) { A.toast(S.shown(q.id) ? 'Chose ' + LET[li] : 'Picked ' + LET[li] + '. Press Enter to check.'); } return true; }
                if ((k === ' ' || k === 'Enter') && q) {
                    var tg = e.target; if (tg && tg.closest && tg.closest('button, a') && !tg.closest('[data-opt]')) return false;
                    if (check(q)) return true;
                    revealed[q.id] = !(revealed[q.id] || (q.format === 'mcq' && S.picked(q.id))); refreshCard(q); return true;
                }
                if (lk === 's' && q) { A.toast(S.toggleSaved(q.id) ? 'Saved' : 'Removed from saved', 'star'); refreshCard(q); return true; }
                if (lk === 'r' && q) { S.clear(q.id); revealed[q.id] = false; refreshCard(q); A.toast('Question reset', 'reset'); return true; }
                if (lk === 'f') { A.setFocus(!root.classList.contains('focus')); return true; }
                if (lk === 'm') { toggleMap(); return true; }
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
            h.innerHTML = subnav(c, 'mock') +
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
        A.lsSet(runKey(c, S), run);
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
        function save() { A.lsSet(runKey(c, S), run); }
        function draw(anim, back) {
            var q = qs[run.idx], picked = run.ans[q.id] || '', fl = run.flags.indexOf(q.id) >= 0;
            stage.innerHTML = '<article class="q' + (anim && A.motionOK() ? (back ? ' enter-back' : ' enter') : '') + '">' +
                '<div class="q-head"><span class="q-num">Question ' + (run.idx + 1) + ' of ' + qs.length + '</span><span class="chip mono">' + esc(c.secs[q.sec].label) + '</span><span class="sp"></span><button class="btn sm' + (fl ? ' on' : '') + '" data-flag>' + I('flag') + (fl ? 'Flagged' : 'Flag') + '</button></div>' +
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
            drawTimer(); if ((tick++ % 5) === 0) save();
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
                S.addMock(m); S.persist();
                try { localStorage.removeItem(runKey(c, S)); } catch (e) {}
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
        draw(); drawTimer();
        A.view = {
            name: 'exam',
            destroy: function () { clearInterval(iv); save(); },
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
        h.innerHTML = subnav(c, 'mock') +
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
            h.innerHTML = subnav(c, 'print') +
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
        out.push({ group: 'Settings', label: 'Appearance', sub: 'Shift T', ic: 'palette', run: A.openAppearance });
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
