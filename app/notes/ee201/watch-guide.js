/* =====================================================================
   EE 201 · Interactive Final Exam Watch Guide (Term 261 Scope Only)
   Maps Eng. Karim's lecture videos directly to the included Final Exam
   topics and clickable notes chapters, with persistent watch progress.
   ===================================================================== */
(function () {
    'use strict';
    var WATCH_KEY = 't261_eewatch_EE201';
    var OPEN_KEY = 't261_eewg_open';

    var GROUPS = [
        { id: 'ch9', scope: 'core', badge: 'Core 60%', label: 'Ch 9', title: 'Ch 9 · Sinusoids, Phasors & AC Analysis' },
        { id: 'xfmr', scope: 'core', badge: 'Core 60%', label: 'Sec 9.11', title: 'Sec 9.11 · Ideal Transformers' },
        { id: 'ch10', scope: 'core', badge: 'Core 60%', label: 'Ch 10', title: 'Ch 10 · AC Power Analysis' },
        { id: 'ch14', scope: 'review', badge: 'Review 40%', label: 'Ch 1–4', title: 'Ch 1–4 · DC Laws, Nodal/Mesh & Circuit Theorems' },
        { id: 'ch6', scope: 'review', badge: 'Review 40%', label: 'Ch 6', title: 'Ch 6 · Inductors, Capacitors & Mutual Inductance' },
        { id: 'ch7', scope: 'review', badge: 'Review 40%', label: 'Ch 7', title: 'Ch 7 · First-Order RL & RC Circuits' }
    ];

    var VIDEOS = [
        /* Ch 9 · Sinusoids, Phasors & AC Analysis */
        { id: 'Ksj8jMcU3kc', g: 'ch9', m: 50, course: 'Circuits 2', title: 'Ch 9 Pt 1/3: Sinusoids & Phasors', covers: 'Sinusoids, phase shift, complex numbers, and time-to-phasor conversion.', lessons: [['v15', 'Sec 9.1–9.4']] },
        { id: 'VOzKDP8hHnQ', g: 'ch9', m: 54, course: 'Circuits 2', title: 'Ch 9 Pt 2/3: Phasor R, L, C & Impedance', covers: 'Phasor voltage-current relations for R, L, C; impedance and admittance.', lessons: [['v15', 'Sec 9.1–9.4'], ['v16', 'Sec 9.5–9.7']] },
        { id: 'bmqHtc058Es', g: 'ch9', m: 59, course: 'Circuits 2', title: 'Ch 9 Pt 3/3: Impedance Combinations & AC Circuits', covers: 'Series/parallel impedance reduction and frequency-domain circuit simplification.', lessons: [['v16', 'Sec 9.5–9.7']] },
        { id: 'PudJKnFBeKg', g: 'ch9', m: 23, course: 'Circuits 2', title: 'Ch 10 Pt 1/5: Ch 9 Revision & Frequency Domain', covers: 'Quick recap of transforming sinusoidal circuits into the phasor domain.', lessons: [['v15', 'Sec 9.1–9.4'], ['v17', 'Sec 9.8–9.9']] },
        { id: 'SHz9zfJaGWk', g: 'ch9', m: 15, course: 'Circuits 2', title: 'Ch 10 Pt 2/5: AC Nodal Analysis', covers: 'Phasor node-voltage equations with complex impedances (Ex 10.1).', lessons: [['v17', 'Sec 9.8–9.9']] },
        { id: 'I20eYZPFusM', g: 'ch9', m: 9, course: 'Circuits 2', title: 'Ch 10 Pt 3/5: AC Mesh Analysis', covers: 'Phasor mesh-current equations with complex impedances (Ex 10.3).', lessons: [['v17', 'Sec 9.8–9.9']] },
        { id: 'RwIsaH7gMks', g: 'ch9', m: 28, course: 'Circuits 2', title: 'Ch 10 Pt 4/5: AC/DC Superposition', covers: 'Multi-frequency superposition combining AC and DC sources (Ex 10.6).', lessons: [['v16', 'Sec 9.5–9.7']] },
        { id: 'I9HWieVlXt4', g: 'ch9', m: 24, course: 'Circuits 2', title: 'Ch 10 Pt 5/5: AC Source Transform & AC Thevenin', covers: 'Frequency-domain source transformation (Ex 10.7) and AC Thevenin equivalent (Ex 10.9).', lessons: [['v16', 'Sec 9.5–9.7']] },

        /* Sec 9.11 · Ideal Transformers */
        { id: 'dsP7RkpN7Qs', g: 'xfmr', m: 64, course: 'Circuits 2', title: 'Ch 13 Pt 4/4: Ideal Transformers & Reflected Impedance', covers: 'Ideal transformer voltage/current dot ratios and reflecting impedances/sources across turns (Ex 13.7–13.9).', lessons: [['v18', 'Sec 9.11']] },

        /* Ch 10 · AC Power Analysis */
        { id: '8nBSuuLiUq4', g: 'ch10', m: 33, course: 'Circuits 2', title: 'Ch 11 Pt 1/7: Instantaneous & Average Power', covers: 'Instantaneous power p(t) and average (real) power P.', lessons: [['v19', 'Sec 10.1–10.3']] },
        { id: 'iBOnTVXsqJo', g: 'ch10', m: 25, course: 'Circuits 2', title: "Ch 11 Pt 1/7 Cont'd: Average Power Examples", covers: 'Worked average power problem (Ex 11.1) and impedance refresher.', lessons: [['v19', 'Sec 10.1–10.3']] },
        { id: 'L2w_JUgXbc0', g: 'ch10', m: 32, course: 'Circuits 2', title: 'Ch 11 Pt 3/7: Sinusoidal Effective (RMS) Values', covers: 'Sinusoidal RMS voltage and current relationship Vrms = Vm / sqrt(2).', lessons: [['v19', 'Sec 10.1–10.3']] },
        { id: 'HtybxA5O40E', g: 'ch10', m: 53, course: 'Circuits 2', title: 'Ch 11 Pt 4/7: Apparent Power, Power Factor & Q', covers: 'Apparent power |S|, leading/lagging power factor, and reactive power Q (Ex 11.9–11.10).', lessons: [['v19', 'Sec 10.1–10.3'], ['v20', 'Sec 10.4–10.6']] },
        { id: 'll0F4rIA9Z8', g: 'ch10', m: 48, course: 'Circuits 2', title: 'Ch 11 Pt 5/7: Complex Power (S = P + jQ)', covers: 'Power triangle, S = Vrms Irms*, and complex power calculations (Ex 11.10–11.12).', lessons: [['v20', 'Sec 10.4–10.6']] },
        { id: 'yfAcgN2Pyq0', g: 'ch10', m: 34, course: 'Circuits 2', title: 'Ch 11 Pt 2/7: Maximum Average Power Transfer (AC)', covers: 'Conjugate load matching ZL = Zth* and maximum average power Pmax (Ex 11.5–11.6).', lessons: [['v20', 'Sec 10.4–10.6']] },
        { id: 'rAqinXfhol0', g: 'ch10', m: 46, course: 'Circuits 2', title: 'Ch 11 Pt 6/7: Conservation of AC Power', covers: 'Summing real and reactive powers across sources and loads (Ex 11.12–11.13).', lessons: [['v20', 'Sec 10.4–10.6']] },
        { id: 'jdysIidZPw8', g: 'ch10', m: 59, course: 'Circuits 2', title: 'Ch 11 Pt 7/7: Conservation of AC Power Practice', covers: 'Worked complex power conservation problems (watch Ex 11.14 and Prob 11.74).', lessons: [['v20', 'Sec 10.4–10.6']] },

        /* Ch 1–4 · DC Laws, Nodal/Mesh & Circuit Theorems */
        { id: '80XRTMIZeZc', g: 'ch14', m: 32, course: 'Circuits 1', title: "Ch 2 Pt 1/6: Basic Laws & Ohm's Law", covers: "Voltage, current, Ohm's law, KVL/KCL, and resistor combinations.", lessons: [['v0', 'Ch 1–4 Toolkit']] },
        { id: 'zXgnEb5W2XE', g: 'ch14', m: 50, course: 'Circuits 1', title: 'Ch 3 Pt 1/6: Nodal Analysis', covers: 'Node-voltage equations, reference nodes, and supernodes.', lessons: [['v0', 'Ch 1–4 Toolkit']] },
        { id: 'riwsXSb1KFg', g: 'ch14', m: 44, course: 'Circuits 1', title: 'Ch 3 Pt 5/6: Mesh Analysis', covers: 'Mesh-current equations and supermesh analysis.', lessons: [['v0', 'Ch 1–4 Toolkit']] },
        { id: 'vD14J0jOWSs', g: 'ch14', m: 20, course: 'Circuits 1', title: 'Ch 4 Pt 1/7: Linearity & Circuit Theorems', covers: 'Linearity property, scaling, and theorem overview.', lessons: [['v4', 'Sec 4.13']] },
        { id: '_IlK2U2DJ-k', g: 'ch14', m: 28, course: 'Circuits 1', title: 'Ch 4 Pt 2/7: Superposition Theorem', covers: 'Independent-source superposition while keeping dependent sources active.', lessons: [['v4', 'Sec 4.13']] },
        { id: 'cCgSxsZ2hho', g: 'ch14', m: 28, course: 'Circuits 1', title: 'Ch 4 Pt 3/7: Source Transformation', covers: 'Converting between voltage-series and current-parallel sources.', lessons: [['v1', 'Sec 4.9']] },
        { id: 'Jq_8k-YxgS4', g: 'ch14', m: 27, course: 'Circuits 1', title: 'Ch 4 Pt 4/7: Thevenin Equivalent (Independent Sources)', covers: 'Finding Vth and Rth when all sources are independent.', lessons: [['v2', 'Sec 4.10–4.11']] },
        { id: 'cFyDnJgL_bA', g: 'ch14', m: 24, course: 'Circuits 1', title: 'Ch 4 Pt 5/7: Thevenin Equivalent (Dependent Sources)', covers: 'Test-source method (1 V or 1 A) to compute Rth with dependent sources.', lessons: [['v2', 'Sec 4.10–4.11']] },
        { id: 'NMY4nbgPI4w', g: 'ch14', m: 21, course: 'Circuits 1', title: 'Ch 4 Pt 6/7: Norton Equivalent', covers: 'Short-circuit current In and Thevenin-Norton conversion.', lessons: [['v2', 'Sec 4.10–4.11']] },
        { id: '8_BuQ4ACSiE', g: 'ch14', m: 26, course: 'Circuits 1', title: 'Ch 4 Pt 7/7: Maximum Power Transfer (DC)', covers: 'Resistive load matching RL = Rth and Pmax = Vth^2 / (4 Rth).', lessons: [['v3', 'Sec 4.12']] },

        /* Ch 6 · Inductors, Capacitors & Mutual Inductance */
        { id: 'EmmeS7QFOP0', g: 'ch6', m: 17, course: 'Circuits 1', title: 'Ch 6 Pt 1/5: Capacitors & Inductors Intro', covers: 'Fundamental v-i laws and voltage/current continuity rules.', lessons: [['v5', 'Sec 6.1'], ['v6', 'Sec 6.2']] },
        { id: 'COp0p9W43V0', g: 'ch6', m: 19, course: 'Circuits 1', title: 'Ch 6 Pt 2/5: Capacitor V, I & Energy', covers: 'Capacitor current, voltage, power, and stored energy exercises.', lessons: [['v6', 'Sec 6.2']] },
        { id: 'ZWdeB4-D4Gs', g: 'ch6', m: 31, course: 'Circuits 1', title: 'Ch 6 Pt 3/5: DC Steady State & C Combinations', covers: 'Capacitors as open circuits in DC steady state and series/parallel combinations.', lessons: [['v7', 'Sec 6.3']] },
        { id: 'RiWiOGgOFNw', g: 'ch6', m: 32, course: 'Circuits 1', title: 'Ch 6 Pt 4/5: Piecewise Waveforms & Slopes', covers: 'Differentiating and integrating piecewise-linear capacitor waveforms.', lessons: [['v6', 'Sec 6.2']] },
        { id: 'YVnQ0thh4WE', g: 'ch6', m: 37, course: 'Circuits 1', title: 'Ch 6 Pt 5/5: Inductors & L Combinations', covers: 'Inductor v-i relations, DC short-circuit behavior, and series/parallel L.', lessons: [['v5', 'Sec 6.1'], ['v7', 'Sec 6.3']] },
        { id: 'h7SEU6UBEwk', g: 'ch6', m: 57, course: 'Circuits 2', title: 'Ch 13 Pt 1/4: Mutual Inductance & Dot Convention', covers: 'Mutually coupled coils, dot polarity signs, and KVL voltage equations (Ex 13.1).', lessons: [['v8', 'Sec 6.4–6.5']] },
        { id: 'e3tLoxqZisM', g: 'ch6', m: 43, course: 'Circuits 2', title: 'Ch 13 Pt 2/4: Series & Parallel Coupled Coils', covers: 'Series aiding/opposing and parallel coupled inductance equivalents (Ex 13.2).', lessons: [['v8', 'Sec 6.4–6.5']] },
        { id: '6ZkfQ_XenWE', g: 'ch6', m: 54, course: 'Circuits 2', title: 'Ch 13 Pt 3/4: Stored Energy & Coupling Coefficient (k)', covers: 'Stored magnetic energy W and coupling coefficient k = M / sqrt(L1 L2) (Ex 13.3, first half of video).', lessons: [['v8', 'Sec 6.4–6.5']] },

        /* Ch 7 · First-Order RL & RC Circuits */
        { id: 'sG8ItyLILFk', g: 'ch7', m: 46, course: 'Circuits 2', title: 'Ch 7 Pt 1/4: Natural Response of RC', covers: 'Source-free RC circuits and time constant tau = RC (Ex 7.1–7.2).', lessons: [['v10', 'Sec 7.2']] },
        { id: '3aGwKOzulrw', g: 'ch7', m: 48, course: 'Circuits 2', title: 'Ch 7 Pt 2/4: Natural Response of RL & RC', covers: 'Source-free RL (tau = L/R) and RC worked problems (Ex 7.2–7.4).', lessons: [['v9', 'Sec 7.1'], ['v10', 'Sec 7.2']] },
        { id: 'hmEavmuma-Q', g: 'ch7', m: 50, course: 'Circuits 2', title: 'Ch 7 Pt 3/4: Step Response of RC & Two-Switch Circuit', covers: 'General first-order step response for RC circuits and two-switch RC switching (Ex 7.10–7.11).', lessons: [['v9', 'Sec 7.1'], ['v11', 'Sec 7.3–7.4'], ['v12', 'Sec 7.5']] },
        { id: 'Yr3u6YM0lGI', g: 'ch7', m: 26, course: 'Circuits 2', title: 'Ch 7 Pt 4/4: Step Response of RL', covers: 'Step response of RL circuits and switching practice (Ex 7.12–7.13).', lessons: [['v11', 'Sec 7.3–7.4'], ['v12', 'Sec 7.5']] }
    ];

    var GMAP = {};
    GROUPS.forEach(function (g) { GMAP[g.id] = g; });
    VIDEOS.forEach(function (v) {
        var g = GMAP[v.g];
        v.scope = g.scope;
        v.search = (v.title + ' ' + v.covers + ' ' + v.course + ' ' + g.title + ' ' + v.lessons.map(function (l) { return l[1]; }).join(' ')).toLowerCase();
    });

    function lsGet(k, fb) {
        if (window.A && A.lsGet) return A.lsGet(k, fb);
        try { var r = localStorage.getItem(k); return r == null ? fb : JSON.parse(r); } catch (e) { return fb; }
    }
    function lsSet(k, v) {
        if (window.A && A.lsSet) { A.lsSet(k, v); return; }
        try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }
    function esc(s) {
        if (window.A && A.esc) return A.esc(s);
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function ic(name) { return (window.A && A.icon) ? A.icon(name) : ''; }
    function fmtDur(mins) {
        if (mins <= 0) return '0m';
        var h = Math.floor(mins / 60), r = mins % 60;
        return h ? (h + 'h ' + r + 'm') : (r + 'm');
    }

    function mount(el, opts) {
        if (!el) return;
        opts = opts || {};
        var collapsible = !!opts.collapsible;
        var state = { scope: 'all', topic: 'all', q: '', activeVid: '', open: !collapsible || lsGet(OPEN_KEY, true) !== false };
        var watched = lsGet(WATCH_KEY, {}) || {};

        function stats() {
            var done = 0, remMin = 0, totalMin = 0;
            VIDEOS.forEach(function (v) {
                totalMin += v.m;
                if (watched[v.id]) done++;
                else remMin += v.m;
            });
            return { done: done, total: VIDEOS.length, remMin: remMin, totalMin: totalMin, pct: VIDEOS.length ? Math.round(done * 100 / VIDEOS.length) : 0 };
        }

        function filtered() {
            var q = state.q.trim().toLowerCase();
            return VIDEOS.filter(function (v) {
                if (state.scope === 'core' && v.scope !== 'core') return false;
                if (state.scope === 'review' && v.scope !== 'review') return false;
                if (state.scope === 'unwatched' && watched[v.id]) return false;
                if (state.topic !== 'all' && v.g !== state.topic) return false;
                if (q && v.search.indexOf(q) < 0) return false;
                return true;
            });
        }

        function renderShell() {
            var st = stats();
            el.innerHTML =
                '<div class="wg' + (opts.collapsible ? '' : ' wg-inline') + (state.open ? '' : ' is-collapsed') + '">' +
                '<div class="wg-head">' +
                '<div class="wg-head-top">' +
                '<div class="wg-title-wrap">' +
                '<span class="wg-ic">' + ic('video') + '</span>' +
                '<div>' +
                '<div class="wg-kicker">Eng. Karim · Term 261 Exam Scope Only</div>' +
                '<h3 class="wg-title">Final Exam Video Watch Guide</h3>' +
                '</div>' +
                '</div>' +
                '<div class="wg-actions">' +
                '<div class="wg-stat" data-wg-stat>' +
                '<b>' + st.done + ' / ' + st.total + ' watched</b>' +
                '<small>' + (st.remMin ? fmtDur(st.remMin) + ' left' : 'All caught up') + '</small>' +
                '</div>' +
                (collapsible ? '<button type="button" class="btn sm ghost wg-toggle" data-wg-toggle aria-expanded="' + state.open + '"><span>' + (state.open ? 'Hide guide' : 'Show guide') + '</span>' + ic('chev') + '</button>' : '') +
                '</div>' +
                '</div>' +
                '<div class="wg-bar" aria-hidden="true"><i data-wg-bar style="width:' + st.pct + '%"></i></div>' +
                '</div>' +
                '<div class="wg-body" data-wg-body' + (state.open ? '' : ' hidden') + '>' +
                '<div class="wg-controls">' +
                '<div class="wg-row">' +
                '<div class="wg-pills" role="group" aria-label="Filter by exam weight">' +
                '<button type="button" class="wg-pill" data-wg-scope="all" aria-pressed="' + (state.scope === 'all') + '">All (' + VIDEOS.length + ')</button>' +
                '<button type="button" class="wg-pill" data-wg-scope="core" aria-pressed="' + (state.scope === 'core') + '">Core 60% (17)</button>' +
                '<button type="button" class="wg-pill" data-wg-scope="review" aria-pressed="' + (state.scope === 'review') + '">Review 40% (22)</button>' +
                '<button type="button" class="wg-pill" data-wg-scope="unwatched" aria-pressed="' + (state.scope === 'unwatched') + '">Unwatched</button>' +
                '</div>' +
                '<label class="wg-search">' + ic('search') + '<input type="search" data-wg-search placeholder="Filter topic or lesson (e.g. Phasor, 9.11, Thevenin)..." aria-label="Search watch guide" value="' + esc(state.q) + '" /></label>' +
                '</div>' +
                '<div class="wg-topics" role="group" aria-label="Filter by chapter">' +
                '<button type="button" class="wg-tbtn" data-wg-topic="all" aria-pressed="' + (state.topic === 'all') + '">All topics</button>' +
                GROUPS.map(function (g) {
                    return '<button type="button" class="wg-tbtn" data-wg-topic="' + esc(g.id) + '" aria-pressed="' + (state.topic === g.id) + '">' + esc(g.label) + '</button>';
                }).join('') +
                '</div>' +
                '</div>' +
                '<div class="wg-list" data-wg-list></div>' +
                '</div>' +
                '</div>';
            renderList();
        }

        function updateStatsUI() {
            var st = stats();
            var statEl = el.querySelector('[data-wg-stat]');
            if (statEl) {
                statEl.innerHTML = '<b>' + st.done + ' / ' + st.total + ' watched</b><small>' + (st.remMin ? fmtDur(st.remMin) + ' left' : 'All caught up') + '</small>';
            }
            var bar = el.querySelector('[data-wg-bar]');
            if (bar) bar.style.width = st.pct + '%';
        }

        function syncButtonStates() {
            el.querySelectorAll('[data-wg-scope]').forEach(function (b) {
                b.setAttribute('aria-pressed', b.getAttribute('data-wg-scope') === state.scope ? 'true' : 'false');
            });
            el.querySelectorAll('[data-wg-topic]').forEach(function (b) {
                b.setAttribute('aria-pressed', b.getAttribute('data-wg-topic') === state.topic ? 'true' : 'false');
            });
        }

        function cardHTML(v) {
            var g = GMAP[v.g];
            var isDone = !!watched[v.id];
            var isOpen = state.activeVid === v.id;
            var ytUrl = 'https://www.youtube.com/watch?v=' + v.id;
            return '<article class="wg-card' + (isDone ? ' is-done' : '') + (isOpen ? ' is-playing' : '') + '" data-vid="' + v.id + '">' +
                '<div class="wg-card-top">' +
                '<button type="button" class="wg-check' + (isDone ? ' on' : '') + '" data-wg-done="' + v.id + '" aria-pressed="' + isDone + '" aria-label="Mark ' + esc(v.title) + ' as watched" title="' + (isDone ? 'Watched' : 'Mark as watched') + '">' + ic('check') + '</button>' +
                '<div class="wg-card-main">' +
                '<div class="wg-card-meta">' +
                '<span class="wg-badge ' + (g.scope === 'core' ? 'core' : 'review') + '">' + esc(g.badge) + '</span>' +
                '<span class="wg-meta-pill">' + esc(v.course) + '</span>' +
                '<span class="wg-meta-pill">' + v.m + ' min</span>' +
                '</div>' +
                '<h5 class="wg-card-title">' + esc(v.title) + '</h5>' +
                '<p class="wg-card-covers">' + esc(v.covers) + '</p>' +
                '<div class="wg-card-foot">' +
                '<div class="wg-lessons">' +
                '<span class="wg-lbl">Lessons:</span>' +
                v.lessons.map(function (ls) {
                    return '<a class="wg-lesson" href="#/ee201/notes/' + esc(ls[0]) + '">' + ic('book') + '<span>' + esc(ls[1]) + '</span></a>';
                }).join('') +
                '</div>' +
                '<div class="wg-vacts">' +
                '<button type="button" class="btn sm ' + (isOpen ? 'primary' : '') + '" data-wg-play="' + v.id + '">' + ic(isOpen ? 'close' : 'play') + '<span>' + (isOpen ? 'Close player' : 'Watch here') + '</span></button>' +
                '<a class="btn sm ghost" href="' + ytUrl + '" target="_blank" rel="noopener noreferrer">' + ic('ext') + '<span>YouTube</span></a>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                (isOpen ? '<div class="wg-embed"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.id) + '?autoplay=1&rel=0" title="' + esc(v.title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>' : '') +
                '</article>';
        }

        function renderList() {
            var listEl = el.querySelector('[data-wg-list]');
            if (!listEl) return;
            var items = filtered();
            if (!items.length) {
                listEl.innerHTML = '<div class="wg-empty">No matching videos. Clear the search or switch filters to see the full 39-video exam playlist.</div>';
                return;
            }
            var grouped = [];
            GROUPS.forEach(function (g) {
                var sub = items.filter(function (v) { return v.g === g.id; });
                if (sub.length) grouped.push({ group: g, items: sub });
            });
            listEl.innerHTML = grouped.map(function (blk) {
                var g = blk.group;
                var doneCount = blk.items.filter(function (v) { return !!watched[v.id]; }).length;
                var minsCount = blk.items.reduce(function (a, v) { return a + v.m; }, 0);
                return '<section class="wg-group">' +
                    '<div class="wg-gh">' +
                    '<span class="wg-gh-title">' + esc(g.title) + '</span>' +
                    '<i></i>' +
                    '<small>' + doneCount + '/' + blk.items.length + ' · ' + fmtDur(minsCount) + '</small>' +
                    '</div>' +
                    '<div class="wg-grid">' + blk.items.map(cardHTML).join('') + '</div>' +
                    '</section>';
            }).join('');
        }

        el.addEventListener('click', function (e) {
            var t = e.target, b;
            if ((b = t.closest('[data-wg-toggle]'))) {
                state.open = !state.open;
                lsSet(OPEN_KEY, state.open);
                var wrap = el.querySelector('.wg');
                var body = el.querySelector('[data-wg-body]');
                if (wrap) wrap.classList.toggle('is-collapsed', !state.open);
                if (body) body.hidden = !state.open;
                b.setAttribute('aria-expanded', state.open ? 'true' : 'false');
                var sp = b.querySelector('span');
                if (sp) sp.textContent = state.open ? 'Hide guide' : 'Show guide';
                return;
            }
            if ((b = t.closest('[data-wg-scope]'))) {
                state.scope = b.getAttribute('data-wg-scope');
                syncButtonStates();
                renderList();
                return;
            }
            if ((b = t.closest('[data-wg-topic]'))) {
                state.topic = b.getAttribute('data-wg-topic');
                syncButtonStates();
                renderList();
                return;
            }
            if ((b = t.closest('[data-wg-done]'))) {
                var id = b.getAttribute('data-wg-done');
                watched = lsGet(WATCH_KEY, {}) || {};
                var on = !watched[id];
                if (on) watched[id] = Date.now();
                else delete watched[id];
                var eeC = window.A && A.courseById && A.courseById('EE201');
                if (eeC && A.store) A.store(eeC).setWatch(id, on);
                else lsSet(WATCH_KEY, watched);
                updateStatsUI();
                renderList();
                return;
            }
            if ((b = t.closest('[data-wg-play]'))) {
                var pid = b.getAttribute('data-wg-play');
                state.activeVid = (state.activeVid === pid) ? '' : pid;
                renderList();
                return;
            }
        });

        var qTimer = 0;
        el.addEventListener('input', function (e) {
            if (!e.target.matches('[data-wg-search]')) return;
            var val = e.target.value || '';
            clearTimeout(qTimer);
            qTimer = setTimeout(function () {
                state.q = val;
                renderList();
            }, 90);
        });

        if (window.A && A.on) {
            var onWatch = function (ev) {
                if (!el.isConnected) { A.off('watch', onWatch); return; }
                if (!ev || ev.course !== 'EE201') return;
                watched = lsGet(WATCH_KEY, {}) || {};
                updateStatsUI();
                renderList();
            };
            A.on('watch', onWatch);
        }

        renderShell();
    }

    window.EE201WatchGuide = { mount: mount, videos: VIDEOS, groups: GROUPS };
})();
