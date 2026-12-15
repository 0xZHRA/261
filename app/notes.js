/* =====================================================================
   Term 261 · notes.js
   Notes library and chapter reader. Chapters are plain HTML fragments in
   app/notes/<course>/<id>.html, listed in app/notes/<course>/index.json.
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A, doc = document, root = doc.documentElement, I = A.icon, esc = A.esc;
    var V = '1';

    /* ---------- data ---------- */
    var idxCache = {}, htmlCache = {};
    A.notesIndex = function (c) {
        if (!c.notes) return Promise.resolve([]);
        if (idxCache[c.id]) return idxCache[c.id];
        idxCache[c.id] = fetch('app/notes/' + c.slug + '/index.json?v=' + V).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (list) {
            var order = { 'Start here': 0, 'Chapters': 1, 'Revision notes': 1, 'Exam and quiz guides': 2 };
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
    function readKey(c) { return 't261_read_' + c.id; }
    A.notesRead = function (c) { return A.lsGet(readKey(c), {}) || {}; };
    function setRead(c, id, on) { var r = A.notesRead(c); if (on) r[id] = Date.now(); else delete r[id]; A.lsSet(readKey(c), r); }
    function lastKey(c) { return 't261_lastnote_' + c.id; }
    A.lastNote = function (c) { return A.lsGet(lastKey(c), null); };
    function secQs(c, ch) { return ch.sec && c.secs && c.secs[ch.sec] ? c.secs[ch.sec].n : 0; }

    /* ---------- widgets and scripts carried over from the classic pages ---------- */
    var widgetsP = null;
    function widgets() { if (!widgetsP) widgetsP = A.load('COE202/js/interactive_widgets.js?v=2'); return widgetsP; }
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
    function ytAppLink(id, title, env) {
        if (!/^[\w-]{11}$/.test(id || '')) return null;
        var sec = ytStartSec(title);
        var webUrl = 'https://www.youtube.com/watch?v=' + id + (sec ? '&t=' + sec + 's' : '');
        if (env && env.platform === 'android') {
            return {
                href: 'intent://www.youtube.com/watch?v=' + id + (sec ? '&t=' + sec + 's' : '') + '#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=' + encodeURIComponent(webUrl) + ';end',
                blank: false
            };
        }
        return { href: webUrl, blank: true };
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
            var link = ytAppLink(v.id, v.title, ytEnv());
            if (link) {
                a.hidden = false;
                a.href = link.href;
                if (link.blank) {
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                } else {
                    a.removeAttribute('target');
                    a.removeAttribute('rel');
                }
                a.setAttribute('aria-label', 'Open ' + (v.title || 'lecture video') + ' in YouTube app');
            } else {
                a.hidden = true;
                a.removeAttribute('href');
            }
        }
    }

    /* ---------- library ---------- */
    function library(h, c, S, list) {
        var read = A.notesRead(c), last = A.lastNote(c), lastCh = last && list.filter(function (x) { return x.id === last.id; })[0];
        var groups = [];
        list.forEach(function (ch) { var g = groups.filter(function (x) { return x.name === ch.group; })[0]; if (!g) groups.push(g = { name: ch.group, items: [] }); g.items.push(ch); });
        var nRead = list.filter(function (x) { return read[x.id]; }).length;
        var papers = c.papers || [], pg = [];
        papers.forEach(function (p) { var g = pg.filter(function (x) { return x.name === p[0]; })[0]; if (!g) pg.push(g = { name: p[0], items: [] }); g.items.push(p); });
        h.innerHTML = A.subnav(c, 'notes') +
            '<header class="ph"><div class="ph-kicker"><i></i>' + esc(c.code) + ' · ' + (c.notes ? 'Notes' : 'Papers') + '</div><h1>' + (c.notes ? 'Read, then practise.' : 'Original papers.') + '</h1>' +
            '<p>' + (c.notes ? list.length + ' chapters and guides, with every worked example, exam trap and figure. ' + (nRead ? 'You have finished ' + nRead + ' of them.' : 'Chapters you finish are ticked off here.') : 'The original question booklet as a PDF.') + '</p>' +
            (lastCh ? '<div class="cta"><a class="btn primary lg" href="#/' + c.slug + '/notes/' + lastCh.id + '">' + I('book') + 'Continue: ' + esc((lastCh.label ? lastCh.label + ' · ' : '') + lastCh.short) + '</a></div>' : (list[0] ? '<div class="cta"><a class="btn primary lg" href="#/' + c.slug + '/notes/' + list[0].id + '">' + I('book') + 'Start reading</a></div>' : '')) +
            '</header>' +
            groups.map(function (g) {
                return '<section class="nlib-group"><div class="nlib-h"><h2>' + esc(g.name) + '</h2><span class="lbl">' + g.items.length + '</span></div><div class="nlib">' + g.items.map(function (ch) {
                    var n = secQs(c, ch), done = !!read[ch.id];
                    return '<a class="ncard' + (done ? ' read' : '') + '" href="#/' + c.slug + '/notes/' + ch.id + '"><div class="ncard-top">' + (ch.label ? '<span class="ncard-lab">' + esc(ch.label) + '</span>' : '<span class="ncard-lab">' + I(ch.guide ? 'bolt' : 'book') + '</span>') +
                        (done ? '<span class="ncard-done">' + I('check') + 'Read</span>' : '') + '</div><h3>' + esc(ch.short) + '</h3>' + (ch.desc ? '<p>' + esc(ch.desc) + '</p>' : '') +
                        '<div class="ncard-foot"><span>' + (ch.heads ? ch.heads.length : 0) + ' sections</span>' + (n ? '<span>' + n + (n === 1 ? ' question' : ' questions') + '</span>' : '') + (ch.script ? '<span>' + I('lab') + 'Interactive</span>' : '') + '<span class="arrow">' + I('arrow') + '</span></div></a>';
                }).join('') + '</div></section>';
            }).join('') +
            (pg.length ? '<section class="nlib-group"><div class="nlib-h"><h2>' + (c.notes ? 'Original papers' : 'Booklet') + '</h2><span class="lbl">' + papers.length + '</span></div>' + pg.map(function (g) {
                return '<div class="card papers">' + (pg.length > 1 || g.name !== 'Booklet' ? '<div class="card-title">' + esc(g.name) + '</div>' : '') + g.items.map(function (p) {
                    return '<div class="paper-row"><span class="pr-ic">' + I('file') + '</span><span class="pr-t"><b>' + esc(p[1]) + '</b>' + (p[4] ? '<small>' + esc(p[4]) + '</small>' : '') + '</span>' +
                        '<span class="pr-acts"><a class="btn sm" href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + (/\.md$/.test(p[2]) ? 'Text' : 'Paper') + I('ext', 'ext') + '</a>' + (p[3] ? '<a class="btn sm ghost" href="' + esc(p[3]) + '" target="_blank" rel="noopener">Key' + I('ext', 'ext') + '</a>' : '') + '</span></div>';
                }).join('') + '</div>';
            }).join('') + '</section>' : '');
        A.typeset(h);
        A.view = { name: 'notes-lib' };
    }

    /* ---------- reader ---------- */
    function reader(h, c, S, list, ch, params) {
        var at = list.indexOf(ch), prev = list[at - 1], next = list[at + 1];
        var read = A.notesRead(c);
        var sideOpen = A.lsGet('t261_nside', true) !== false;
        root.classList.toggle('nside-off', !sideOpen);
        A.lsSet(lastKey(c), { id: ch.id, ts: Date.now() });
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
        h.innerHTML = A.subnav(c, 'notes') +
            '<div class="nwrap">' +
            '<aside class="nside" aria-label="Chapters"><div class="nside-head"><span>' + esc(c.code) + ' notes</span><button class="btn icon ghost sm" data-nside title="Hide chapter list (C)" aria-label="Hide chapter list">' + I('prev') + '</button></div><div class="nside-list">' + chapterList(ch.id) + '</div></aside>' +
            '<article class="nread">' +
            '<header class="nhead"><div class="nhead-tools"><button class="btn sm" data-nside-show title="Show chapter list (C)">' + I('list') + 'Chapters</button><a class="btn sm ghost" href="#/' + c.slug + '/notes">' + I('grid') + 'All notes</a></div>' +
            '<div class="ph-kicker"><i></i>' + esc(c.code) + (ch.label ? ' · ' + esc(ch.label) : '') + (ch.group !== 'Chapters' ? ' · ' + esc(ch.group) : '') + '</div>' +
            '<h1>' + esc(ch.short) + '</h1>' + (ch.desc ? '<p class="nhead-desc">' + esc(ch.desc) + '</p>' : '') + (ch.ref ? '<p class="nhead-ref">' + I('book') + esc(ch.ref.replace(/^Textbook Reference:\s*/i, '')) + '</p>' : '') +
            '<div class="nhead-acts">' + (n ? '<a class="btn hue" href="#/' + c.slug + '/practice?sec=' + encodeURIComponent(ch.sec) + '">' + I('practice') + 'Practise this chapter<span class="n">' + n + '</span></a>' : '') +
            '<button class="btn' + (read[ch.id] ? ' on' : '') + '" data-mark>' + I('check') + (read[ch.id] ? 'Finished' : 'Mark as finished') + '</button></div></header>' +
            '<div class="notes" data-body><div class="loading"><div class="spin"></div></div></div>' +
            '<nav class="nnext" aria-label="Chapters">' +
            (prev ? '<a class="nn prev" href="#/' + c.slug + '/notes/' + prev.id + '"><small>' + I('prev') + 'Previous</small><b>' + esc((prev.label ? prev.label + ' · ' : '') + prev.short) + '</b></a>' : '<span></span>') +
            (next ? '<a class="nn next" href="#/' + c.slug + '/notes/' + next.id + '"><small>Next' + I('next') + '</small><b>' + esc((next.label ? next.label + ' · ' : '') + next.short) + '</b></a>' : '<span></span>') + '</nav>' +
            '</article>' +
            '<aside class="ntoc" aria-label="On this page"><div class="lbl">On this page</div><nav data-toc></nav><div class="ntoc-prog"><i data-prog></i></div></aside>' +
            '</div>';
        var body = h.querySelector('[data-body]'), toc = h.querySelector('[data-toc]'), heads = [], io = null, alive = true;
        A.typeset(h.querySelector('.nhead'));
        var cur = h.querySelector('.nside .cur'); if (cur) setTimeout(function () { var L = h.querySelector('.nside-list'); L.scrollTop = cur.offsetTop - L.clientHeight / 3; }, 0);

        function plain(t) { return t.replace(/\$+([^$]*)\$+/g, function (m, x) { return x.replace(/\\(text|mathrm|mathbf)\{([^}]*)\}/g, '$2').replace(/\\[a-zA-Z]+\s?/g, '').replace(/[{}^_]/g, ''); }).replace(/\s+/g, ' ').trim(); }
        function slug(t) { return t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }
        chapterHTML(c, ch.id).then(function (html) {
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
            if (body.querySelector('[data-widget]')) after.push(widgets().then(function () { if (alive && window.COE202Widgets) { try { window.COE202Widgets.mountInContainer(body); } catch (e) { console.error(e); } } }));
            if (ch.script) after.push(runScript('app/notes/' + c.slug + '/' + ch.script));
            Promise.all(after).then(function () { if (alive) A.typeset(body); });
            if (!after.length) A.typeset(body);
            /* scrollspy */
            if ('IntersectionObserver' in window && heads.length) {
                io = new IntersectionObserver(function () { spy(); }, { rootMargin: '-80px 0px -70% 0px' });
                heads.forEach(function (x) { io.observe(x); });
            }
            /* jump to a heading or restore the last position */
            var target = params.h ? heads.filter(function (x) { return x.id === params.h || slug(x.textContent) === params.h || x.textContent.toLowerCase().indexOf(String(params.h).toLowerCase()) >= 0; })[0] : null;
            var pos = A.lsGet('t261_npos', {}) || {}, saved = pos[c.id + '/' + ch.id];
            requestAnimationFrame(function () {
                if (target) scrollToEl(target, false);
                else if (saved && saved > 200) { window.scrollTo(0, saved); A.toast('Picked up where you left off', 'book'); }
            });
        }).catch(function (e) {
            console.error(e);
            body.innerHTML = '<div class="card empty"><b>Could not load this chapter</b>Check your connection and try again.<br><br><button class="btn" onclick="location.reload()">Reload</button></div>';
        });

        function scrollToEl(el, smooth) {
            var y = el.getBoundingClientRect().top + window.scrollY - (innerWidth <= 760 ? 70 : 84);
            window.scrollTo({ top: y, behavior: smooth && A.motionOK() ? 'smooth' : 'auto' });
        }
        var curH = -1;
        function spy() {
            if (!heads.length) return;
            var line = 120, k = 0;
            for (var i = 0; i < heads.length; i++) { if (heads[i].getBoundingClientRect().top - line <= 0) k = i; else break; }
            if (k !== curH) {
                curH = k;
                A.$$('[data-h]', toc).forEach(function (a) { a.classList.toggle('on', +a.dataset.h === k); });
                var on = toc.querySelector('.on'); if (on) { var tb = toc.getBoundingClientRect(), ob = on.getBoundingClientRect(); if (ob.top < tb.top || ob.bottom > tb.bottom) toc.scrollTop += ob.top - tb.top - tb.height / 3; }
            }
        }
        var saveT = 0, markedAuto = false;
        function onScroll() {
            spy();
            var docH = doc.documentElement.scrollHeight - innerHeight, p = docH > 0 ? Math.min(1, window.scrollY / docH) : 1;
            var bar = h.querySelector('[data-prog]'); if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
            clearTimeout(saveT); saveT = setTimeout(function () { var pos = A.lsGet('t261_npos', {}) || {}; pos[c.id + '/' + ch.id] = Math.round(window.scrollY); A.lsSet('t261_npos', pos); }, 250);
            if (p > .92 && !markedAuto && !A.notesRead(c)[ch.id] && body.textContent.length > 400) { markedAuto = true; mark(true, true); }
        }
        function mark(on, auto) {
            setRead(c, ch.id, on);
            var b = h.querySelector('[data-mark]'); b.classList.toggle('on', on); b.innerHTML = I('check') + (on ? 'Finished' : 'Mark as finished');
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
        A.view = {
            name: 'notes',
            onScroll: onScroll,
            destroy: function () { alive = false; if (io) io.disconnect(); root.classList.remove('nside-off'); },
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
    }

    A.notesView = function (h, c, S, params) {
        if (!c.notes) { library(h, c, S, []); return; }
        h.innerHTML = A.subnav(c, 'notes') + '<div class="loading"><div class="spin"></div></div>';
        var r = A.route;
        A.notesIndex(c).then(function (list) {
            if (A.route !== r) return;
            var sub = r.sub, ch = sub && list.filter(function (x) { return x.id === sub; })[0];
            if (sub && !ch) { A.go('#/' + c.slug + '/notes', true); return; }
            if (ch) reader(h, c, S, list, ch, params); else library(h, c, S, list);
            A.segInd(h, true);
        }).catch(function (e) {
            console.error(e);
            h.innerHTML = A.subnav(c, 'notes') + '<div class="card empty" style="margin-top:30px"><b>Could not load the notes</b>Check your connection and try again.<br><br><button class="btn" onclick="location.reload()">Reload</button></div>';
        });
    };
})();
