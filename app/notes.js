/* =====================================================================
   Term 261 · notes.js
   Notes library and chapter reader. Chapters are plain HTML fragments in
   app/notes/<course>/<id>.html, listed in app/notes/<course>/index.json.
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A, doc = document, root = doc.documentElement, I = A.icon, esc = A.esc;
    var V = '5';

    /* ---------- data ---------- */
    var idxCache = {}, htmlCache = {};
    A.notesIndex = function (c) {
        if (!c.notes) return Promise.resolve([]);
        if (idxCache[c.id]) return idxCache[c.id];
        idxCache[c.id] = fetch('app/notes/' + c.slug + '/index.json?v=' + V).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (list) {
            var order = { 'Start here': 0, 'Final exam core (60% · Ch 9–10)': 1, 'Chapters': 1, 'Revision notes': 1, 'Comprehensive review (40% · Ch 4, 6, 7)': 2, 'Exam and quiz guides': 3 };
            list.forEach(function (ch, i) {
                ch.i0 = i;
                var lab = '', t = ch.title || '';
                var m = t.match(/^Ch(\d+)\.\s*(.*)$/); if (m) { lab = 'Ch ' + m[1]; t = m[2]; }
                m = !lab && t.match(/^(\d+\.\d+)\s+(.*)$/); if (m) { lab = m[1]; t = m[2]; }
                m = !lab && (ch.kicker || '').match(/Sec\s+([\d.–-]+)/); if (m) lab = m[1];
                m = !lab && (ch.kicker || '').match(/^Part\s+(\d+)/i); if (m) lab = 'Part ' + m[1];
                if (!lab && ch.id === 'v0') lab = 'Ch 0';
                ch.label = lab; ch.short = t;
                var sk = (ch.kicker || '').match(/SECTION\s+(\S+)/i);
                ch.sec = c.id === 'EE201' ? ch.id : (sk ? sk[1] : '');
            });
            list.sort(function (a, b) { return ((order[a.group] != null ? order[a.group] : 3) - (order[b.group] != null ? order[b.group] : 3)) || a.i0 - b.i0; });
            return list;
        }).catch(function (e) { delete idxCache[c.id]; throw e; });
        return idxCache[c.id];
    };
    function chapterHTML(c, id) {
        var k = c.slug + '/' + id;
        if (!htmlCache[k]) htmlCache[k] = fetch('app/notes/' + k + '.html?v=' + V).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).catch(function (e) { delete htmlCache[k]; throw e; });
        return htmlCache[k];
    }
    /* the chapter for a question's section, for Practice's split view */
    A.noteHTML = chapterHTML;
    A.noteForSec = function (c, sec) {
        return A.notesIndex(c).then(function (list) {
            var hit = list.filter(function (x) { return x.sec && x.sec === sec; })[0] || list.filter(function (x) { return x.label && x.label === sec; })[0] || null;
            return { list: list, ch: hit };
        });
    };
    function readKey(c) { return 't261_read_' + c.id; }
    A.notesRead = function (c) { return A.lsGet(readKey(c), {}) || {}; };
    function setRead(c, id, on) { var r = A.notesRead(c); if (on) r[id] = Date.now(); else delete r[id]; A.lsSet(readKey(c), r); if (A.store) A.store(c).setNoteRead(id, on); }
    function progKey(c) { return 't261_nprog_' + c.id; }
    A.notesProg = function (c) { return A.lsGet(progKey(c), {}) || {}; };
    function setProg(c, id, f) { var m = A.notesProg(c); if ((m[id] || 0) >= f - .004) return; f = Math.round(f * 1000) / 1000; m[id] = f; A.lsSet(progKey(c), m); if (A.store) A.store(c).setNoteProg(id, f); }
    function chProg(c, id, read, prog) { return read[id] ? 1 : Math.min(.99, prog[id] || 0); }
    function lastKey(c) { return 't261_lastnote_' + c.id; }
    A.lastNote = function (c) { return A.lsGet(lastKey(c), null); };
    function secQs(c, ch) { return ch.sec && c.secs && c.secs[ch.sec] ? c.secs[ch.sec].n : 0; }

    /* ---------- widgets and scripts carried over from the classic pages ---------- */
    var widgetsP = null, eeWgP = null;
    function widgets() { if (!widgetsP) widgetsP = A.load('COE202/js/interactive_widgets.js?v=2'); return widgetsP; }
    function eeWatchGuide() { if (window.EE201WatchGuide) return Promise.resolve(); if (!eeWgP) eeWgP = A.load('app/notes/ee201/watch-guide.js?v=2').catch(function (e) { eeWgP = null; throw e; }); return eeWgP; }
    function runScript(src) {
        return new Promise(function (res) {
            var s = doc.createElement('script'); s.src = src + '?v=' + V + '&r=' + Date.now(); s.onload = s.onerror = function () { s.remove(); res(); };
            doc.body.appendChild(s);
        });
    }

    /* ---------- video component ---------- */
    function ytEnv() {
        var ua = navigator.userAgent || '';
        var mtp = navigator.maxTouchPoints || 0;
        var mm = window.matchMedia;
        var coarse = !!(mm && mm('(pointer: coarse)').matches);
        var anyCoarse = !!(mm && mm('(any-pointer: coarse)').matches);
        var noHover = !!(mm && mm('(hover: none)').matches);
        if (/Android/i.test(ua)) return { touch: true, platform: 'android' };
        if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && mtp > 1)) return { touch: true, platform: 'ios' };
        if (/Linux/i.test(ua) && !/Windows|CrOS|Mac/i.test(ua) && mtp > 0 && (coarse || noHover || (mtp > 1 && anyCoarse))) {
            return { touch: true, platform: 'android' };
        }
        if ((navigator.userAgentData && navigator.userAgentData.mobile) || /Mobile|Tablet|Silk|Kindle|HarmonyOS/i.test(ua) || (coarse && noHover && !/Windows|Macintosh/i.test(ua))) {
            return { touch: true, platform: 'other' };
        }
        return { touch: false, platform: 'desktop' };
    }
    function ytStartSec(title) {
        var m = String(title || '').match(/(?:from|starts\s*at)\s+(\d{1,2}):(\d{2})\b/i);
        if (!m) return 0;
        var sec = parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
        return sec > 0 ? sec : 0;
    }
    function ytAppLink(id, title) {
        if (!/^[\w-]{11}$/.test(id || '')) return null;
        var sec = ytStartSec(title);
        return 'https://www.youtube.com/watch?v=' + id + (sec ? '&t=' + sec + 's' : '');
    }
    function videoPoster(box, v) {
        var st = box && box.querySelector('.nv-stage');
        if (!st || !v) return;
        st.innerHTML = '<button type="button" class="nv-poster" data-play="' + esc(v.id) + '" aria-label="Play ' + esc(v.title || 'lecture video') + '"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy"><span class="nv-play">' + I('play') + 'Play here</span></button>';
    }
    function videoHTML(vs) {
        var env = ytEnv();
        return '<div class="nv-head">' + I('video') + '<span class="nv-title">Lecture video' + (vs.length > 1 ? 's' : '') + '</span><span class="nv-meta">' +
            (vs.length > 1 ? '<span class="nv-n">' + vs.length + '</span>' : '') +
            (env.touch ? '<a class="btn sm nv-yt" data-yt-open hidden><span>Open in YouTube</span>' + I('ext') + '</a>' : '') +
            '</span></div>' +
            (vs.length > 1 ? '<div class="nv-tabs" role="tablist">' + vs.map(function (v, i) { return '<button type="button" role="tab" data-vi="' + i + '" aria-selected="' + (i === 0) + '">' + esc(v.title || 'Video ' + (i + 1)) + '</button>'; }).join('') + '</div>' : '') +
            '<div class="nv-stage"></div><p class="nv-sum"></p>';
    }
    function videoShow(box, vs, i) {
        var v = vs[i];
        box._vi = i;
        A.$$('[data-vi]', box).forEach(function (b) { b.setAttribute('aria-selected', +b.dataset.vi === i); });
        videoPoster(box, v);
        var s = box.querySelector('.nv-sum'); s.textContent = v.sum || ''; s.hidden = !v.sum;
        if (vs.length === 1 && v.title) box.querySelector('.nv-title').textContent = v.title;
        var a = box.querySelector('[data-yt-open]');
        if (a) {
            var href = ytAppLink(v.id, v.title);
            if (href) {
                a.hidden = false;
                a.href = href;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.setAttribute('aria-label', 'Open ' + (v.title || 'lecture video') + ' in YouTube');
            } else {
                a.hidden = true;
                a.removeAttribute('href');
            }
        }
    }

    /* ---------- library: a book cover, then a table of contents ---------- */
    function library(h, c, S, list) {
        var read = A.notesRead(c), prog = A.notesProg(c), last = A.lastNote(c), lastCh = last && list.filter(function (x) { return x.id === last.id; })[0];
        var groups = [];
        list.forEach(function (ch) { var g = groups.filter(function (x) { return x.name === ch.group; })[0]; if (!g) groups.push(g = { name: ch.group, items: [] }); g.items.push(ch); });
        var nRead = list.filter(function (x) { return read[x.id]; }).length;
        var papers = c.papers || [], pg = [];
        papers.forEach(function (p) { var g = pg.filter(function (x) { return x.name === p[0]; })[0]; if (!g) pg.push(g = { name: p[0], items: [] }); g.items.push(p); });
        var total = list.reduce(function (a, x) { return a + chProg(c, x.id, read, prog); }, 0), pc = list.length ? Math.round(total / list.length * 100) : 0;
        var nextCh = lastCh && !read[lastCh.id] ? lastCh : list.filter(function (x) { return !read[x.id] && x.group !== 'Exam and quiz guides'; })[0] || lastCh || list[0];
        var secs = list.reduce(function (a, x) { return a + (x.heads ? x.heads.length : 0); }, 0);
        var paperHTML = pg.length ? '<section class="nlib-group"><div class="nlib-h"><h2>' + (c.notes ? 'Original papers' : 'Booklet') + '</h2><span class="lbl">' + papers.length + '</span></div>' + pg.map(function (g) {
            return '<div class="card papers">' + (pg.length > 1 || g.name !== 'Booklet' ? '<div class="card-title">' + esc(g.name) + '</div>' : '') + g.items.map(function (p) {
                return '<div class="paper-row"><span class="pr-ic">' + I('file') + '</span><span class="pr-t"><b>' + esc(p[1]) + '</b>' + (p[4] ? '<small>' + esc(p[4]) + '</small>' : '') + '</span>' +
                    '<span class="pr-acts"><a class="btn sm" href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + (/\.md$/.test(p[2]) ? 'Text' : 'Paper') + I('ext', 'ext') + '</a>' + (p[3] ? '<a class="btn sm ghost" href="' + esc(p[3]) + '" target="_blank" rel="noopener">Key' + I('ext', 'ext') + '</a>' : '') + '</span></div>';
            }).join('') + '</div>';
        }).join('') + '</section>' : '';
        if (!c.notes) {
            h.innerHTML = '<header class="ph"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · Papers</div><h1>Original papers.</h1><p>The original question booklet as a PDF.</p></header>' + paperHTML;
            A.view = { name: 'notes-lib' };
            return;
        }
        var cont = nextCh ? '#/' + c.slug + '/notes/' + nextCh.id : '#/' + c.slug + '/notes';
        var started = lastCh || nRead;
        var n = 0;
        h.innerHTML = '<section class="book">' +
            '<a class="book-cover" href="' + cont + '" data-ch="' + (nextCh ? esc(nextCh.id) : '') + '"><span class="bk-spine" aria-hidden="true"></span><span class="bk-shine" aria-hidden="true"></span>' +
            '<span class="bk-top"><span class="bk-mono">' + c.short + '</span><span class="bk-kick">' + esc(c.code) + ' · Course notes</span></span>' +
            '<span class="bk-title">' + esc(c.name) + '</span>' +
            '<span class="bk-sub">' + list.length + ' chapters and guides · ' + secs + ' sections · worked examples, exam traps and figures</span>' +
            '<span class="bk-prog"><span class="meter"><i style="width:' + pc + '%"></i></span><small>' + (nRead ? nRead + ' of ' + list.length + ' finished · ' : '') + pc + '% read</small></span>' +
            '<span class="bk-cta"><span class="btn primary lg">' + I('book') + (started && nextCh ? (lastCh === nextCh ? 'Continue reading' : 'Read next') : 'Start reading') + I('arrow') + '</span>' +
            (nextCh ? '<span class="bk-next"><small>' + (lastCh === nextCh ? 'You stopped at' : 'Up next') + '</small><b>' + esc((nextCh.label ? nextCh.label + ' · ' : '') + nextCh.short) + '</b></span>' : '') + '</span></a>' +
            '</section>' +
            (c.id === 'EE201' ? '<section class="wg-slot" data-ee-wg></section>' : '') +
            '<section class="toc" aria-label="Contents"><div class="toc-h"><h2>Contents</h2><span class="sp"></span><div class="seg small" data-seg data-tocf><span class="seg-ind"></span><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="unread" aria-pressed="false">Unread</button><button type="button" data-f="started" aria-pressed="false">In progress</button></div></div>' +
            groups.map(function (g) {
                return '<div class="toc-group">' + (groups.length > 1 ? '<div class="toc-gh"><span>' + esc(g.name) + '</span><i></i><small>' + g.items.length + '</small></div>' : '') + g.items.map(function (ch) {
                    n++;
                    var q = secQs(c, ch), f = chProg(c, ch.id, read, prog), done = f >= 1, cur = lastCh === ch, p100 = Math.round(f * 100);
                    var stTxt = done ? I('check') + 'Read' : cur ? 'Continue' : f > .02 ? p100 + '%' : 'New';
                    var state = done ? 'read' : f > .02 ? 'started' : 'unread';
                    return '<a class="toc-row ' + state + (cur ? ' cur' : '') + '" data-state="' + state + '" href="#/' + c.slug + '/notes/' + ch.id + '">' +
                        '<span class="toc-num">' + (ch.label ? esc(ch.label.replace(/^Ch\s*/, '').replace(/^Part\s*/, 'P')) : (ch.guide ? I('bolt') : I('book'))) + '</span>' +
                        '<span class="toc-main"><span class="toc-line"><b>' + esc(ch.short) + '</b><i class="toc-dots" aria-hidden="true"></i><span class="toc-meta">' + (ch.heads ? ch.heads.length + (ch.heads.length === 1 ? ' section' : ' sections') : '') + (q ? ' · ' + q + (q === 1 ? ' question' : ' questions') : '') + (ch.script ? ' · interactive' : '') + '</span></span>' +
                        (ch.desc ? '<small class="toc-desc">' + esc(ch.desc) + '</small>' : '') +
                        '<span class="toc-bar" title="' + p100 + '% read"><i style="width:' + p100 + '%"></i></span></span>' +
                        '<span class="toc-st">' + stTxt + '</span></a>';
                }).join('') + '</div>';
            }).join('') + '<p class="toc-empty" hidden>Nothing here. Every chapter in this list is ' + 'finished or not started yet.</p></section>' + paperHTML;
        A.typeset(h);
        var wgLib = h.querySelector('[data-ee-wg]');
        if (wgLib) eeWatchGuide().then(function () { if (wgLib.isConnected && window.EE201WatchGuide) window.EE201WatchGuide.mount(wgLib, { collapsible: true }); }).catch(function () {});
        var tf = h.querySelector('[data-tocf]');
        tf.addEventListener('click', function (e) {
            var b = e.target.closest('[data-f]'); if (!b) return;
            A.$$('[data-f]', tf).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
            A.segInd(tf.parentNode, false);
            var f = b.dataset.f, shown = [];
            A.$$('.toc-row', h).forEach(function (r) { var ok = f === 'all' || (f === 'unread' ? r.dataset.state === 'unread' : r.dataset.state === 'started'); r.hidden = !ok; if (ok) shown.push(r); });
            A.$$('.toc-group', h).forEach(function (g) { g.hidden = !g.querySelector('.toc-row:not([hidden])'); });
            h.querySelector('.toc-empty').hidden = !!shown.length;
            A.ui.stagger(shown.slice(0, 18));
        });
        A.ui.stagger(h.querySelectorAll('.book-cover, .toc-h, .toc-gh, .toc-row'));
        function onNotes(ev) {
            if (!ev || ev.course !== c.id || !ev.remote) return;
            var rd = A.notesRead(c), pg2 = A.notesProg(c), nr = list.filter(function (x) { return rd[x.id]; }).length;
            var tot = list.reduce(function (a, x) { return a + chProg(c, x.id, rd, pg2); }, 0), p = list.length ? Math.round(tot / list.length * 100) : 0;
            var pm = h.querySelector('.bk-prog .meter i'); if (pm) pm.style.width = p + '%';
            var ps = h.querySelector('.bk-prog small'); if (ps) ps.textContent = (nr ? nr + ' of ' + list.length + ' finished · ' : '') + p + '% read';
            A.$$('.toc-row', h).forEach(function (row) {
                var href = row.getAttribute('href') || '', id = href.split('/').pop(), f = chProg(c, id, rd, pg2), dn = f >= 1, p1 = Math.round(f * 100);
                var st = dn ? 'read' : f > .02 ? 'started' : 'unread';
                row.classList.remove('read', 'started', 'unread'); row.classList.add(st); row.dataset.state = st;
                var bi = row.querySelector('.toc-bar i'); if (bi) bi.style.width = p1 + '%';
                var stEl = row.querySelector('.toc-st'); if (stEl) stEl.innerHTML = dn ? I('check') + 'Read' : (row.classList.contains('cur') ? 'Continue' : f > .02 ? p1 + '%' : 'New');
            });
        }
        A.on('notes', onNotes);
        A.view = { name: 'notes-lib', destroy: function () { A.off('notes', onNotes); } };
    }

    /* ---------- reader ---------- */
    function reader(h, c, S, list, ch, params) {
        var at = list.indexOf(ch), prev = list[at - 1], next = list[at + 1];
        var read = A.notesRead(c);
        var sideOpen = A.lsGet('t261_nside', true) !== false;
        root.classList.toggle('nside-off', !sideOpen);
        A.lsSet(lastKey(c), { id: ch.id, ts: Date.now() });
        A.lsSet('t261_last', { c: c.id, page: 'notes', sub: ch.id, q: '', label: '', ts: Date.now() });
        var n = secQs(c, ch);
        function chapterList(curId) {
            var groups = [];
            list.forEach(function (x) { var g = groups.filter(function (y) { return y.name === x.group; })[0]; if (!g) groups.push(g = { name: x.group, items: [] }); g.items.push(x); });
            var rd = A.notesRead(c);
            return groups.map(function (g) {
                return '<div class="nl-group">' + (groups.length > 1 && g.name !== 'Chapters' ? '<div class="lbl">' + esc(g.name) + '</div>' : '') + g.items.map(function (x) {
                    return '<a class="nl' + (x.id === curId ? ' cur' : '') + (rd[x.id] ? ' read' : '') + '" href="#/' + c.slug + '/notes/' + x.id + '"' + (x.id === curId ? ' aria-current="page"' : '') + '><span class="nl-lab">' + (x.label ? esc(x.label) : I(x.guide ? 'bolt' : 'book')) + '</span><span class="nl-t">' + esc(x.short) + '</span>' + (rd[x.id] ? '<span class="nl-ck">' + I('check') + '</span>' : '') + '</a>';
                }).join('') + '</div>';
            }).join('');
        }
        var nm = function (x) { return esc((x.label ? x.label + ' · ' : '') + x.short); };
        h.innerHTML =
            '<div class="nwrap">' +
            '<aside class="nside" aria-label="Chapters"><div class="nside-head"><span>' + esc(c.code) + ' notes</span><button class="btn icon ghost sm" data-nside title="Hide chapter list (C)" aria-label="Hide chapter list">' + I('prev') + '</button></div><div class="nside-list">' + chapterList(ch.id) + '</div></aside>' +
            '<article class="nread">' +
            '<div class="nbar" role="toolbar" aria-label="Chapter navigation"><a class="btn sm ghost nb-all" href="#/' + c.slug + '/notes" title="All notes">' + I('grid') + '<span>All notes</span></a>' +
            '<button type="button" class="btn sm nb-ch" data-nside-show title="Chapter list (C)">' + I('list') + '<span>Chapters</span></button>' +
            '<span class="nbar-t" title="' + nm(ch) + '"><small>' + (at + 1) + ' of ' + list.length + '</small><b>' + nm(ch) + '</b></span>' +
            (prev ? '<a class="btn sm icon ghost" data-nb="prev" href="#/' + c.slug + '/notes/' + prev.id + '" title="Previous: ' + nm(prev) + ' ([)" aria-label="Previous chapter">' + I('prev') + '</a>' : '<span class="btn sm icon ghost" aria-disabled="true">' + I('prev') + '</span>') +
            (next ? '<a class="btn sm nb-next" data-nb="next" href="#/' + c.slug + '/notes/' + next.id + '" title="Next: ' + nm(next) + ' (])" aria-label="Next chapter"><span>Next</span>' + I('next') + '</a>' : '<span class="btn sm icon ghost" aria-disabled="true">' + I('next') + '</span>') +
            '<i class="nbar-prog" aria-hidden="true"><i data-prog2></i></i></div>' +
            '<header class="nhead">' +
            '<div class="ph-kicker"><i></i>' + esc(c.code) + (ch.label ? ' · ' + esc(ch.label) : '') + (ch.group !== 'Chapters' ? ' · ' + esc(ch.group) : '') + '</div>' +
            '<h1>' + esc(ch.short) + '</h1>' + (ch.desc ? '<p class="nhead-desc">' + esc(ch.desc) + '</p>' : '') + (ch.ref ? '<p class="nhead-ref">' + I('book') + esc(ch.ref.replace(/^Textbook Reference:\s*/i, '')) + '</p>' : '') +
            '<div class="nhead-acts">' + (n ? '<a class="btn hue" href="#/' + c.slug + '/practice?sec=' + encodeURIComponent(ch.sec) + '">' + I('practice') + 'Practise this chapter<span class="n">' + n + '</span></a>' : '') +
            '<button class="btn' + (read[ch.id] ? ' on' : '') + '" data-mark>' + I('check') + '<span class="mk-l"><span>Mark as finished</span><span>Finished</span></span></button></div></header>' +
            '<div class="notes" data-body><div class="loading"><div class="spin"></div></div></div>' +
            '<nav class="nnext" aria-label="Chapters">' +
            (prev ? '<a class="nn prev" href="#/' + c.slug + '/notes/' + prev.id + '"><small>' + I('prev') + 'Previous</small><b>' + esc((prev.label ? prev.label + ' · ' : '') + prev.short) + '</b></a>' : '<span></span>') +
            (next ? '<a class="nn next" href="#/' + c.slug + '/notes/' + next.id + '"><small>Next' + I('next') + '</small><b>' + esc((next.label ? next.label + ' · ' : '') + next.short) + '</b></a>' : '<span></span>') + '</nav>' +
            '</article>' +
            '<aside class="ntoc" aria-label="On this page"><div class="lbl">On this page</div><nav data-toc></nav><div class="ntoc-prog"><i data-prog></i></div></aside>' +
            '</div>';
        var body = h.querySelector('[data-body]'), toc = h.querySelector('[data-toc]'), heads = [], io = null, ro = null, alive = true;
        var anchors = [], tops = [], docH = 1, secEls = [], bodyLen = 0, lastP = -1;
        var nbarEl = h.querySelector('.nbar'), bar = h.querySelector('[data-prog]'), bar2 = h.querySelector('[data-prog2]');
        A.typeset(h.querySelector('.nhead'));
        var cur = h.querySelector('.nside .cur'); if (cur) setTimeout(function () { var L = h.querySelector('.nside-list'); L.scrollTop = cur.offsetTop - L.clientHeight / 3; }, 0);

        function plain(t) { return t.replace(/\$+([^$]*)\$+/g, function (m, x) { return x.replace(/\\(text|mathrm|mathbf)\{([^}]*)\}/g, '$2').replace(/\\[a-zA-Z]+\s?/g, '').replace(/[{}^_]/g, ''); }).replace(/\s+/g, ' ').trim(); }
        function slug(t) { return t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }
        var ready = chapterHTML(c, ch.id).then(function (html) {
            if (!alive) return;
            body.innerHTML = html;
            if (ch.guide) body.classList.add('guide');
            /* tables scroll on small screens */
            A.$$('table', body).forEach(function (t) { if (!t.closest('.n-tbl, .scroll, .m2-table-wrap, .qwrap, .n-km, .km')) { var w = doc.createElement('div'); w.className = 'n-tbl'; t.parentNode.insertBefore(w, t); w.appendChild(t); } });
            /* choice buttons: keep text shrinkable */
            A.$$('.n-ch button', body).forEach(function (bt) { var sp = doc.createElement('span'); sp.className = 'n-cht'; [].slice.call(bt.childNodes).forEach(function (nd, i) { if (i === 0 && nd.nodeType === 1 && nd.tagName === 'B') return; sp.appendChild(nd); }); bt.appendChild(sp); });
            /* videos */
            A.$$('.n-video', body).forEach(function (box) {
                var vs = []; try { vs = JSON.parse(box.getAttribute('data-v')) || []; } catch (e) {}
                if (!vs.length) { box.remove(); return; }
                box._vs = vs; box.innerHTML = videoHTML(vs); videoShow(box, vs, 0);
            });
            /* headings for the contents list */
            var used = {};
            var hs = A.$$('h2', body); if (hs.length < 3) hs = A.$$('h2, h3', body); if (hs.length < 3) hs = A.$$('h2, h3, h4', body);
            heads = hs.filter(function (x) { return x.textContent.trim(); });
            heads.forEach(function (x) { var id = x.id || slug(x.textContent) || 'h'; while (used[id] || (doc.getElementById(id) && doc.getElementById(id) !== x)) id += '-2'; used[id] = 1; x.id = id; });
            toc.innerHTML = heads.map(function (x, i) { return '<a href="#" data-h="' + i + '" class="t-' + x.tagName.toLowerCase() + '">' + esc(plain(x.textContent)) + '</a>'; }).join('');
            if (!heads.length) h.querySelector('.ntoc').hidden = true;
            var after = [];
            var wgIn = body.querySelector('[data-ee-wg]');
            if (wgIn) after.push(eeWatchGuide().then(function () { if (alive && window.EE201WatchGuide) window.EE201WatchGuide.mount(wgIn, { collapsible: false }); }).catch(function () {}));
            if (body.querySelector('[data-widget]')) after.push(widgets().then(function () { if (alive && window.COE202Widgets) { try { window.COE202Widgets.mountInContainer(body); } catch (e) { console.error(e); } } }));
            if (ch.script) after.push(runScript('app/notes/' + c.slug + '/' + ch.script));
            var afterP = Promise.all(after);
            bodyLen = body.textContent.length;
            secEls = A.$$('.n-sec', body);
            /* scrollspy: positions come from the section boxes (cheap even while a
               section is not drawn yet) and are measured again only when sizes change */
            anchors = heads.map(function (x) { var s = x.closest('.n-sec'); return s && heads.filter(function (y) { return s.contains(y); }).length === 1 ? s : x; });
            measure();
            if ('ResizeObserver' in window) { ro = new ResizeObserver(function () { if (alive) { measure(); onScroll(); } }); ro.observe(body); }
            /* jump to a heading or restore the last position */
            var target = params.h ? heads.filter(function (x) { return x.id === params.h || slug(x.textContent) === params.h || x.textContent.toLowerCase().indexOf(String(params.h).toLowerCase()) >= 0; })[0] : null;
            var pos = A.lsGet('t261_npos', {}) || {}, saved = pos[c.id + '/' + ch.id];
            requestAnimationFrame(function () {
                var sy = savedY(saved), back = null;
                if (target) scrollToEl(target, false);
                else if (sy > 200) { window.scrollTo(0, sy); back = saved; A.toast('Picked up where you left off', 'book'); }
                afterP.then(function () { if (alive) typesetBody(back); });
            });
        }).catch(function (e) {
            console.error(e);
            body.innerHTML = '<div class="card empty"><b>Could not load this chapter</b>Check your connection and try again.<br><br><button class="btn" onclick="location.reload()">Reload</button></div>';
        });
        A.ui.stagger(h.querySelectorAll('.nbar, .nhead, .nside, .ntoc'));

        /* a section that was never drawn stands in with an estimated height. Before a jump, the sections above
           the target are drawn for real once, so the target's position is exact; after a few frames they go back
           to being drawn only near the screen, and the browser keeps their real size. Done again for a section
           only when its formulas were typeset since, as that changes its height. */
        function sizeAbove(el) {
            var forced = [];
            for (var i = 0; i < secEls.length; i++) {
                var s = secEls[i], inside = s.contains(el);
                if (!inside && !(s.compareDocumentPosition(el) & 4)) break;
                var st = s.dataset.tx || '-';
                if (s._sized !== st) { s._sized = st; s.style.contentVisibility = 'visible'; s.style.contain = 'layout style paint'; forced.push(s); }
                if (inside) break;
            }
            if (!forced.length) return;
            var n = 0;
            (function back() { if (++n < 4) { requestAnimationFrame(back); return; } forced.forEach(function (s) { s.style.contentVisibility = ''; s.style.contain = ''; }); })();
        }
        function scrollToEl(el, smooth) {
            sizeAbove(el);
            /* the page's scroll padding follows the pinned header and the heading's own margin clears the chapter bar */
            if (A.holdHeader && el.getBoundingClientRect().top + window.scrollY > innerHeight / 2) A.holdHeader(smooth ? 1800 : 400);
            el.scrollIntoView({ block: 'start', behavior: smooth && A.motionOK() ? 'smooth' : 'auto' });
        }
        /* formulas: the block on screen first, then outwards, in idle moments */
        /* back: a saved reading position. Its section is typeset first, then the position is set again exactly,
           because formulas change the height of the text above it (skipped once the reader scrolls on their own) */
        function typesetBody(back) {
            if (back && typeof back === 'object' && secEls[back.s] && A.typesetChunks) {
                var moved = false, stop = function () { moved = true; };
                ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) { window.addEventListener(ev, stop, { once: true, passive: true }); });
                A.typesetChunks([secEls[back.s]]).then(function () {
                    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) { window.removeEventListener(ev, stop); });
                    if (!alive) return;
                    if (!moved) window.scrollTo(0, savedY(back));
                    typesetBody();
                });
                return;
            }
            if (secEls.length < 3 || !A.typesetChunks) { A.typeset(body); return; }
            var par = secEls[0].parentNode, units = A.$$(':scope > *', par), pre = [];
            A.$$(':scope > *', body).forEach(function (n) { if (!n.contains(par)) pre.push(n); });
            units = pre.concat(units);
            var k = 0; for (var i = 0; i < units.length; i++) { if (units[i].getBoundingClientRect().bottom > 0) { k = i; break; } }
            var order = [units[k]]; for (var d = 1; order.length < units.length; d++) { if (units[k + d]) order.push(units[k + d]); if (units[k - d]) order.push(units[k - d]); }
            A.typesetChunks(order);
        }
        function measure() {
            var y = window.scrollY;
            tops = anchors.map(function (a) { return a.getBoundingClientRect().top + y; });
            docH = Math.max(1, doc.documentElement.scrollHeight - innerHeight);
        }
        /* the reading position is kept per section, so it comes back right even
           before the sections above it have been drawn */
        function placeNow() {
            var y = Math.round(window.scrollY);
            if (!secEls.length) return y;
            for (var i = secEls.length - 1; i >= 0; i--) { var t = secEls[i].getBoundingClientRect().top + y; if (t <= y) return { s: i, o: Math.round(y - t), y: y }; }
            return y;
        }
        function savedY(sv) {
            if (typeof sv === 'number') return sv;
            if (sv && secEls[sv.s]) return secEls[sv.s].getBoundingClientRect().top + window.scrollY + (sv.o || 0);
            return sv && sv.y || 0;
        }
        var curH = -1;
        function spy() {
            if (!heads.length || !tops.length) return;
            var line = window.scrollY + (nbarEl ? nbarEl.getBoundingClientRect().bottom : 60) + 100, k = 0;
            for (var i = 0; i < tops.length; i++) { if (tops[i] <= line) k = i; else break; }
            /* at the very end of the chapter the last headings cannot reach the line: the last one on screen counts */
            if (window.scrollY >= docH - 2) { var vis = window.scrollY + innerHeight - 80; for (var j = k + 1; j < tops.length; j++) { if (tops[j] <= vis) k = j; } }
            if (k !== curH) {
                curH = k;
                A.$$('[data-h]', toc).forEach(function (a) { a.classList.toggle('on', +a.dataset.h === k); });
                var on = toc.querySelector('.on'); if (on) { var tb = toc.getBoundingClientRect(), ob = on.getBoundingClientRect(); if (ob.top < tb.top || ob.bottom > tb.bottom) toc.scrollTop += ob.top - tb.top - tb.height / 3; }
            }
        }
        var saveT = 0, markedAuto = false;
        function onScroll() {
            /* reads first, then writes: nothing here forces an extra layout */
            spy();
            var y = window.scrollY, p = Math.min(1, y / docH);
            if (Math.abs(p - lastP) > .001) { lastP = p; var sx = 'scaleX(' + p.toFixed(4) + ')'; if (bar) bar.style.transform = sx; if (bar2) bar2.style.transform = sx; }
            if (nbarEl) nbarEl.classList.toggle('stuck', y > 40);
            clearTimeout(saveT); saveT = setTimeout(function () { if (!alive) return; var pos = A.lsGet('t261_npos', {}) || {}; pos[c.id + '/' + ch.id] = placeNow(); A.lsSet('t261_npos', pos); if (bodyLen > 400) setProg(c, ch.id, p); }, 250);
            if (p > .92 && !markedAuto && bodyLen > 400 && !A.notesRead(c)[ch.id]) { markedAuto = true; mark(true, true); }
        }
        function mark(on, auto) {
            setRead(c, ch.id, on); if (on) setProg(c, ch.id, 1);
            var b = h.querySelector('[data-mark]'); b.classList.toggle('on', on);
            h.querySelector('.nside-list').innerHTML = chapterList(ch.id);
            if (on) A.toast(auto ? 'Chapter finished. Nice work.' : 'Marked as finished', 'check');
        }
        function setSide(open) { sideOpen = open; root.classList.toggle('nside-off', !open); A.lsSet('t261_nside', open); }
        function openChapters() {
            if (innerWidth > 1100) { setSide(!sideOpen); return; }
            A.openLayer('<div class="panel left"><div class="panel-head"><h2>Chapters</h2><button class="btn icon ghost" data-close aria-label="Close">' + I('close') + '</button></div><div class="panel-body nside-list">' + chapterList(ch.id) + '</div></div>', { label: 'Chapters' });
            var L = A.$('.layer:last-child'); L.addEventListener('click', function (e) { if (e.target.closest('a.nl')) A.closeLayer(); });
            var c2 = L.querySelector('.cur'); if (c2) c2.scrollIntoView({ block: 'center' });
        }
        h.addEventListener('click', function (e) {
            var t = e.target, b;
            if ((b = t.closest('[data-h]'))) { e.preventDefault(); var el = heads[+b.dataset.h]; if (el) scrollToEl(el, true); return; }
            if (t.closest('[data-nside]')) return setSide(false);
            if (t.closest('[data-nside-show]')) return openChapters();
            if (t.closest('[data-mark]')) return mark(!A.notesRead(c)[ch.id]);
            if ((b = t.closest('[data-vi]'))) { var box = b.closest('.n-video'); videoShow(box, box._vs, +b.dataset.vi); return; }
            if ((b = t.closest('[data-yt-open]'))) {
                var vbox = b.closest('.n-video');
                if (vbox && vbox.querySelector('.nv-stage iframe') && vbox._vs) {
                    videoPoster(vbox, vbox._vs[vbox._vi || 0]);
                }
                return;
            }
            if ((b = t.closest('[data-play]'))) {
                var id = b.dataset.play;
                b.parentNode.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(id) + '?autoplay=1&rel=0" title="Lecture video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
                return;
            }
            if ((b = t.closest('.n-mcq [data-k]'))) {
                var m = b.closest('.n-mcq'); if (m.dataset.done) return; m.dataset.done = '1';
                var ok = b.dataset.k === m.dataset.a;
                A.$$('[data-k]', m).forEach(function (x) { if (x.dataset.k === m.dataset.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); x.setAttribute('aria-disabled', 'true'); });
                var sol = m.querySelector('.n-sol');
                var v = A.el('<div class="verdict ' + (ok ? 'ok' : 'bad') + '">' + I(ok ? 'check' : 'x') + (ok ? 'Correct.' : 'Not quite. The answer is ' + m.dataset.a + '.') + '</div>');
                if (sol) { sol.hidden = false; sol.parentNode.insertBefore(v, sol); A.typeset(sol); } else m.appendChild(v);
                return;
            }
        });
        function onNotes(ev) {
            if (!ev || ev.course !== c.id || !ev.remote) return;
            var mk = h.querySelector('[data-mark]'); if (mk) mk.classList.toggle('on', !!A.notesRead(c)[ch.id]);
            var nl = h.querySelector('.nside-list'); if (nl) nl.innerHTML = chapterList(ch.id);
        }
        A.on('notes', onNotes);
        A.view = {
            name: 'notes',
            onScroll: onScroll,
            destroy: function () { alive = false; A.off('notes', onNotes); if (io) io.disconnect(); if (ro) ro.disconnect(); root.classList.remove('nside-off'); },
            keys: function (e) {
                var k = e.key, lk = k.length === 1 ? k.toLowerCase() : k;
                if (e.shiftKey) return false;
                if (k === '[' && prev) { A.go('#/' + c.slug + '/notes/' + prev.id); return true; }
                if (k === ']' && next) { A.go('#/' + c.slug + '/notes/' + next.id); return true; }
                if (lk === 'c') { openChapters(); return true; }
                if ((lk === 'j' || lk === 'k') && heads.length) { var i = A.clamp(curH + (lk === 'j' ? 1 : -1), 0, heads.length - 1); scrollToEl(heads[i], true); return true; }
                return false;
            }
        };
        return ready;
    }

    A.notesView = function (h, c, S, params) {
        if (!c.notes) { library(h, c, S, []); return; }
        h.innerHTML = '<div class="loading"><div class="spin"></div></div>';
        var r = A.route;
        return A.notesIndex(c).then(function (list) {
            if (A.route !== r) return;
            var sub = r.sub, ch = sub && list.filter(function (x) { return x.id === sub; })[0];
            if (sub && !ch) { A.go('#/' + c.slug + '/notes', true); return; }
            var res = ch ? reader(h, c, S, list, ch, params) : library(h, c, S, list);
            A.segInd(h, true);
            return res;
        }).catch(function (e) {
            console.error(e);
            h.innerHTML = '<div class="card empty" style="margin-top:30px"><b>Could not load the notes</b>Check your connection and try again.<br><br><button class="btn" onclick="location.reload()">Reload</button></div>';
        });
    };
})();
