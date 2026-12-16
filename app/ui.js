/* =====================================================================
   Term 261 · ui.js
   Motion and interaction: pages that grow out of what you clicked,
   panels that open from their button, ripples, menus, drag to reorder
   and staggered entrances. Every effect follows Settings > Motion
   (level, strength and speed).
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A, doc = document, root = doc.documentElement;
    var U = A.ui = {};
    var SPRING = 'cubic-bezier(.2, .9, .1, 1)', SOFT = 'cubic-bezier(.3, .7, .2, 1)', OUT = 'cubic-bezier(.5, 0, .75, .25)';

    /* ---------------- motion settings ---------------- */
    U.level = function () { return root.getAttribute('data-motion') || 'full'; };
    U.full = function () { return U.level() === 'full'; };
    U.k = function () { return { gentle: .45, standard: 1, bold: 1.5 }[A.prefs.strength] || 1; };
    U.t = function () { return { slow: 1.45, normal: 1, fast: .62 }[A.prefs.speed] || 1; };
    U.ms = function (base) { return Math.round(base * U.t()); };
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function shown(el) {
        if (!el || !el.isConnected) return null;
        var r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return null;
        return r;
    }
    U.shown = shown;
    function anim(el, frames, o) {
        if (!el || !el.animate) return { finished: Promise.resolve(), cancel: function () {} };
        var a = el.animate(frames, o);
        if (!a.finished) { var f = new Promise(function (r) { a.onfinish = r; }); try { Object.defineProperty(a, 'finished', { value: f }); } catch (e) {} }
        return a;
    }
    U.anim = anim;

    /* ---------------- where a navigation came from ---------------- */
    var lastEl = null, lastAt = 0;
    doc.addEventListener('click', function (e) {
        var t = e.target && e.target.closest && e.target.closest('a, button, [data-origin]');
        if (t) { lastEl = t; lastAt = performance.now(); }
    }, true);
    U.takeOrigin = function (maxAge) {
        var el = lastEl; lastEl = null;
        if (!el || performance.now() - lastAt > (maxAge || 900)) return null;
        el = el.closest('[data-origin-up]') || el;
        return shown(el) ? el : null;
    };

    /* ---------------- page change ----------------
       old: the view on screen. update(): builds the new view and returns { el, ready }.
       o.origin: the element the new page grows out of (a tab, a card, a row).
       o.dir: -1 or 1, the side the old page moves away to.
       o.back(): in the new state, the element the old page shrinks into (course tile on home). */
    var vtNames = [];
    function vtName(el, n) { if (!el) return; el.style.viewTransitionName = n; vtNames.push(el); }
    function vtClear() { vtNames.forEach(function (el) { el.style.viewTransitionName = ''; }); vtNames = []; }
    U.swap = function (old, update, o) {
        o = o || {};
        var lvl = U.level();
        if (lvl === 'off' || !old) return update();
        if (lvl === 'reduced') {
            var r0 = update();
            anim(r0.el, [{ opacity: 0 }, { opacity: 1 }], { duration: U.ms(200), easing: 'ease-out' });
            return r0;
        }
        var k = U.k(), origin = o.origin && shown(o.origin) ? o.origin : null;
        var ro = old.getBoundingClientRect();
        /* written on the transition's own layers, not on <html>: a variable on <html> would restyle every element */
        var vtv = '--vt-dx: ' + (-(o.dir || 0) * 80 * k).toFixed(1) + 'px; --vt-ox: ' + Math.round(innerWidth / 2 - ro.left) + 'px; --vt-oy: ' + Math.round(innerHeight / 2 - ro.top) + 'px;';
        if (A.dynCss) A.dynCss('vt', 'html.vt-on::view-transition-old(pgo), html.vt-on::view-transition-old(pgb) { ' + vtv + ' }');
        if (doc.startViewTransition && !U.noVT) {
            vtClear();
            var back = !!o.back;
            vtName(old, back ? 'pgb' : 'pgo');
            if (origin && !back) vtName(origin, 'pg');
            root.classList.add('vt-on'); root.classList.toggle('vt-from', !!origin && !back); root.classList.toggle('vt-back', back);
            var out = null, vt;
            try {
                vt = doc.startViewTransition(function () {
                    vtClear();
                    try { out = update(); } catch (e) { console.error(e); out = { el: null }; }
                    if (!out || !out.el) return null;
                    var tgt = back ? o.back() : null;
                    if (tgt && shown(tgt)) vtName(tgt, 'pgb');
                    else { vtName(out.el, 'pg'); if (back) root.classList.remove('vt-back'); }
                    return out.ready ? Promise.race([out.ready, wait(280)]) : null;
                });
            } catch (e) { vt = null; }
            if (vt) {
                var done = function () { vtClear(); root.classList.remove('vt-on', 'vt-from', 'vt-back'); };
                vt.finished.then(done, done);
                if (vt.ready) vt.ready.catch(function () {});
                if (vt.updateCallbackDone) vt.updateCallbackDone.catch(function () {});
                return { el: null, get: function () { return out; } };
            }
            vtClear(); root.classList.remove('vt-on', 'vt-from', 'vt-back');
        }
        return fallbackSwap(old, update, origin, o);
    };
    /* browsers without view transitions: the old page is frozen in place and moves away, the new one grows from the origin */
    function fallbackSwap(old, update, origin, o) {
        var k = U.k(), r = old.getBoundingClientRect(), top = Math.max(0, r.top);
        doc.body.appendChild(old);
        old.classList.add('view-ghost');
        old.style.cssText = 'position:fixed;z-index:30;left:' + r.left + 'px;top:' + top + 'px;width:' + r.width + 'px;height:' + Math.max(0, innerHeight - top) + 'px;overflow:hidden;pointer-events:none;margin:0';
        old.scrollTop = top - r.top;
        var oa = anim(old, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate(' + (-(o.dir || 0) * 80 * k) + 'px,' + (24 * k) + 'px) scale(' + (1 - .07 * k) + ')' }], { duration: U.ms(420), easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
        oa.finished.then(function () { old.remove(); });
        var out = update(), el = out.el, rn = el.getBoundingClientRect();
        if (origin) {
            var ro = origin.getBoundingClientRect(), ox = ro.left + ro.width / 2 - rn.left, oy = ro.top + ro.height / 2 - rn.top;
            el.style.transformOrigin = ox + 'px ' + oy + 'px';
            var rad = Math.hypot(Math.max(ox, rn.width - ox), Math.max(oy, innerHeight - rn.top)) + 40;
            anim(el, [{ opacity: 0, transform: 'scale(' + (1 - .12 * k) + ')', clipPath: 'circle(24px at ' + ox + 'px ' + oy + 'px)' },
                { opacity: 1, offset: .35 },
                { opacity: 1, transform: 'none', clipPath: 'circle(' + rad + 'px at ' + ox + 'px ' + oy + 'px)' }], { duration: U.ms(560), easing: SPRING }).finished.then(function () { el.style.transformOrigin = ''; });
        } else anim(el, [{ opacity: 0, transform: 'translateY(' + (40 * k) + 'px) scale(' + (1 - .04 * k) + ')' }, { opacity: 1, transform: 'none' }], { duration: U.ms(520), easing: SPRING });
        return out;
    }

    /* ---------------- panels, dialogs and the palette open from their button ---------------- */
    U.layerIn = function (L, origin) {
        var lvl = U.level(); if (lvl === 'off') return;
        var box = L.querySelector('.panel, .modal, .pal'), scrim = L.querySelector('.scrim');
        if (!box) return;
        L.classList.add('js-anim');
        L._origin = origin && origin.isConnected ? origin : null;
        anim(scrim, [{ opacity: 0 }, { opacity: 1 }], { duration: U.ms(280), easing: 'ease-out' });
        var r = origin && shown(origin);
        if (lvl === 'reduced' || !r) {
            anim(box, [{ opacity: 0, transform: 'translateY(' + (lvl === 'reduced' ? 0 : 18 * U.k()) + 'px) scale(' + (lvl === 'reduced' ? 1 : .96) + ')' }, { opacity: 1, transform: 'none' }], { duration: U.ms(lvl === 'reduced' ? 160 : 460), easing: SPRING });
            return;
        }
        var b = box.getBoundingClientRect(), f = Math.min(1, U.k() / 1.5);
        var sx = 1 - (1 - Math.max(r.width / b.width, .06)) * f, sy = 1 - (1 - Math.max(r.height / b.height, .04)) * f;
        var dx = (r.left + r.width / 2 - (b.left + b.width / 2)) * f, dy = (r.top + r.height / 2 - (b.top + b.height / 2)) * f;
        anim(box, [{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', opacity: 0 },
            { opacity: 1, offset: .22 },
            { transform: 'none', opacity: 1 }], { duration: U.ms(560), easing: SPRING });
        [].forEach.call(box.children, function (c, i) {
            anim(c, [{ opacity: 0, transform: 'translateY(' + (10 * U.k()) + 'px)' }, { opacity: 0, offset: .28 }, { opacity: 1, transform: 'none' }], { duration: U.ms(520 + i * 60), easing: SOFT });
        });
    };
    U.layerOut = function (L) {
        var lvl = U.level(), box = L.querySelector('.panel, .modal, .pal'), scrim = L.querySelector('.scrim');
        if (lvl === 'off' || !box || !L.classList.contains('js-anim')) return wait(lvl === 'off' ? 0 : 220);
        anim(scrim, [{ opacity: 1 }, { opacity: 0 }], { duration: U.ms(240), easing: 'ease-in', fill: 'forwards' });
        var r = L._origin && shown(L._origin), b = box.getBoundingClientRect(), a;
        if (lvl === 'full' && r) {
            var f = Math.min(1, U.k() / 1.5);
            var sx = 1 - (1 - Math.max(r.width / b.width, .06)) * f, sy = 1 - (1 - Math.max(r.height / b.height, .04)) * f;
            var dx = (r.left + r.width / 2 - (b.left + b.width / 2)) * f, dy = (r.top + r.height / 2 - (b.top + b.height / 2)) * f;
            a = anim(box, [{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .6 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', opacity: 0 }], { duration: U.ms(340), easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'forwards' });
        } else a = anim(box, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: lvl === 'full' ? 'translateY(' + (14 * U.k()) + 'px) scale(.97)' : 'none' }], { duration: U.ms(lvl === 'full' ? 220 : 140), easing: 'ease-in', fill: 'forwards' });
        return Promise.race([a.finished, wait(U.ms(400))]);
    };

    /* ---------------- ripple on press ---------------- */
    var RIPPLE = '.btn, .tog, .tbtn, .seg > a, .seg > button, .rbtn, .opt, .pal-item, .theme-row, .style-card, .fmt, .iset button, .dtile, .qa, .toc-row, .menu-item, .swatch, .nl, .sec, .acc-h, .font-card, .wk, .resume, .course, .nn, .ncard, .qmap-grid button';
    doc.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || !U.full()) return;
        var t = e.target.closest && e.target.closest(RIPPLE); if (!t || t.disabled || t.closest('.vt-on')) return;
        var r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        var d = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) * 2;
        if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
        var w = doc.createElement('x-rpl'), i = doc.createElement('x-dot');
        i.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (x - d / 2) + 'px;top:' + (y - d / 2) + 'px';
        w.appendChild(i); t.insertBefore(w, t.firstChild);
        anim(i, [{ transform: 'scale(0)', opacity: .34 }, { transform: 'scale(1)', opacity: .18, offset: .55 }, { transform: 'scale(1)', opacity: 0 }], { duration: U.ms(700), easing: 'cubic-bezier(.2, .7, .3, 1)' }).finished.then(function () { w.remove(); });
    }, { passive: true });

    /* ---------------- staggered entrance ---------------- */
    /* only the items on screen take part: rows below the fold would animate unseen and cost every frame */
    U.stagger = function (els, from) {
        if (U.level() === 'off' || !els) return;
        els = [].slice.call(els);
        els.forEach(function (el) { el.classList.remove('st-in'); });
        if (!els.length) return;
        var vh = innerHeight, vw = innerWidth;
        els = els.filter(function (el) {
            var r = el.getBoundingClientRect();
            return (r.width || r.height) && r.bottom > -20 && r.top < vh + 20 && r.right > -20 && r.left < vw + 20;
        }).slice(0, 24);
        els.forEach(function (el, i) {
            el.style.setProperty('--i', Math.min(i + (from || 0), 18));
            el.classList.add('st-in');
            el.addEventListener('animationend', function f(e) { if (e.target !== el) return; el.classList.remove('st-in'); el.removeEventListener('animationend', f); });
        });
    };

    /* ---------------- FLIP: animate elements from where they were ---------------- */
    U.flip = function (els, mutate, o) {
        o = o || {};
        var before = new Map();
        [].forEach.call(els, function (el) { before.set(el.dataset.c || el.dataset.id || el, el.getBoundingClientRect()); });
        mutate();
        if (!U.full()) return;
        [].forEach.call(o.after ? o.after() : els, function (el) {
            var r0 = before.get(el.dataset.c || el.dataset.id || el); if (!r0) return;
            var r1 = el.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
            if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
            anim(el, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: U.ms(o.ms || 480), easing: SPRING });
        });
    };

    /* ---------------- menus (context menu, course switcher, archive list) ---------------- */
    var openMenu = null;
    U.closeMenu = function () {
        var m = openMenu; if (!m) return; openMenu = null;
        doc.removeEventListener('pointerdown', m._outside, true); window.removeEventListener('resize', U.closeMenu); window.removeEventListener('scroll', m._scroll, true);
        var a = U.full() ? anim(m.el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.92)' }], { duration: U.ms(150), easing: 'ease-in', fill: 'forwards' }) : null;
        (a ? a.finished : Promise.resolve()).then(function () { m.el.remove(); });
        if (m.prev && m.prev.isConnected && m.restore !== false) try { m.prev.focus({ preventScroll: true }); } catch (e) {}
    };
    U.menu = function (anchor, items, o) {
        o = o || {};
        U.closeMenu();
        var el = A.el('<div class="menu glass" role="menu"' + (o.label ? ' aria-label="' + A.esc(o.label) + '"' : '') + '>' + (o.title ? '<div class="menu-h lbl">' + A.esc(o.title) + '</div>' : '') +
            items.map(function (it, i) {
                if (it.sep) return '<div class="menu-sep" role="separator"></div>';
                if (it.head) return '<div class="menu-h lbl">' + A.esc(it.head) + '</div>';
                if (it.note) return '<div class="menu-note">' + A.esc(it.note) + '</div>';
                return '<button type="button" class="menu-item' + (it.danger ? ' danger' : '') + (it.on ? ' on' : '') + '" role="menuitem" data-mi="' + i + '"' + (it.disabled ? ' disabled' : '') + '>' +
                    (it.icon ? A.icon(it.icon) : (it.mono ? '<span class="mi-mono" data-c="' + A.esc(it.c || '') + '">' + A.esc(it.mono) + '</span>' : '')) + '<span class="mi-t">' + A.esc(it.label) + (it.sub ? '<small>' + A.esc(it.sub) + '</small>' : '') + '</span>' +
                    (it.kbd ? '<span class="kbd">' + A.esc(it.kbd) + '</span>' : '') + (it.after ? '<span class="mi-after">' + it.after + '</span>' : '') + '</button>';
            }).join('') + '</div>');
        doc.body.appendChild(el);
        var ar = o.point ? { left: o.point[0], right: o.point[0], top: o.point[1], bottom: o.point[1], width: 0, height: 0 } : anchor.getBoundingClientRect();
        var mw = el.offsetWidth, mh = el.offsetHeight, pad = 8, x, y, ox, oy;
        var side = o.side || (ar.right + mw + pad < innerWidth && ar.width < 120 && !o.point && !o.below ? 'right' : 'below');
        if (side === 'right') { x = ar.right + 8; y = ar.top; ox = 'left'; }
        else if (side === 'left') { x = ar.left - mw - 8; y = ar.top; ox = 'right'; }
        else { x = o.alignRight ? ar.right - mw : ar.left; y = ar.bottom + 6; ox = o.alignRight ? 'right' : 'left'; }
        oy = 'top';
        if (y + mh > innerHeight - pad) { if (side === 'below' && ar.top - mh - 6 > pad) { y = ar.top - mh - 6; oy = 'bottom'; } else y = Math.max(pad, innerHeight - mh - pad); }
        x = Math.max(pad, Math.min(innerWidth - mw - pad, x));
        el.style.left = x + 'px'; el.style.top = y + 'px';
        el.style.transformOrigin = (o.point ? (o.point[0] - x) + 'px ' + (o.point[1] - y) + 'px' : (ox + ' ' + oy));
        if (U.level() !== 'off') {
            anim(el, [{ opacity: 0, transform: 'scale(' + (1 - .14 * U.k()) + ')' }, { opacity: 1, transform: 'none' }], { duration: U.ms(U.full() ? 380 : 120), easing: SPRING });
            if (U.full()) U.stagger(el.querySelectorAll('.menu-item, .menu-h'));
        }
        var m = openMenu = { el: el, prev: doc.activeElement };
        m._outside = function (e) { if (!el.contains(e.target) && !(anchor && anchor.contains && anchor.contains(e.target))) { m.restore = false; U.closeMenu(); } };
        m._scroll = function (e) { if (!el.contains(e.target)) U.closeMenu(); };
        setTimeout(function () { if (openMenu !== m) return; doc.addEventListener('pointerdown', m._outside, true); window.addEventListener('resize', U.closeMenu); window.addEventListener('scroll', m._scroll, true); }, 0);
        el.addEventListener('click', function (e) {
            var b = e.target.closest('[data-mi]'); if (!b || b.disabled) return;
            var it = items[+b.dataset.mi]; m.restore = false; U.closeMenu();
            if (it && it.run) setTimeout(function () { it.run(b); }, 0);
        });
        el.addEventListener('keydown', function (e) {
            var bs = A.$$('.menu-item:not([disabled])', el), i = bs.indexOf(doc.activeElement);
            if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
            else if (e.key === 'Home') { e.preventDefault(); bs[0].focus(); }
            else if (e.key === 'End') { e.preventDefault(); bs[bs.length - 1].focus(); }
            else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); U.closeMenu(); }
            else if (e.key === 'Tab') { m.restore = false; U.closeMenu(); }
        });
        var first = el.querySelector('.menu-item.on:not([disabled])') || el.querySelector('.menu-item:not([disabled])');
        if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 20);
        return el;
    };
    U.menuOpen = function () { return !!openMenu; };

    /* ---------------- drag to reorder ----------------
       Mouse: drag after a few pixels. Touch and pen: press and hold, then drag.
       A hold released without moving calls onHold (the item's menu). */
    U.sortable = function (box, sel, o) {
        var axis = function () { return typeof o.axis === 'function' ? o.axis() : (o.axis || 'y'); };
        var st = null, suppress = 0;
        box.addEventListener('pointerdown', function (e) {
            var it = e.target.closest(sel); if (!it || !box.contains(it) || e.button !== 0) return;
            if (e.target.closest('[data-nodrag]')) return;
            st = { it: it, id: it.dataset.c, x: e.clientX, y: e.clientY, pid: e.pointerId, touch: e.pointerType !== 'mouse', on: false, held: false };
            if (st.touch) st.timer = setTimeout(function () { if (!st) return; st.held = true; if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {} begin(); }, 380);
        });
        function begin() {
            var a = axis(), items = A.$$(sel, box);
            st.on = true; st.items = items; st.idx = items.indexOf(st.it); st.to = st.idx;
            st.rects = items.map(function (x) { return x.getBoundingClientRect(); });
            st.size = a === 'y' ? st.rects[st.idx].height : st.rects[st.idx].width;
            if (items.length > 1) { var r0 = st.rects[0], r1 = st.rects[1]; st.step = a === 'y' ? r1.top - r0.top : r1.left - r0.left; } else st.step = st.size;
            try { st.it.setPointerCapture(st.pid); } catch (x) {}
            st.it.classList.add('dragging'); box.classList.add('sorting'); root.classList.add('is-dragging');
        }
        box.addEventListener('pointermove', function (e) {
            if (!st || e.pointerId !== st.pid) return;
            var dx = e.clientX - st.x, dy = e.clientY - st.y;
            if (!st.on) {
                if (st.touch) { if (Math.hypot(dx, dy) > 10) { clearTimeout(st.timer); st = null; } return; }
                if (Math.hypot(dx, dy) < 6) return;
                begin();
            }
            e.preventDefault();
            var a = axis(), d = a === 'y' ? dy : dx;
            var lo = -st.idx * st.step - 6, hi = (st.items.length - 1 - st.idx) * st.step + 6;
            d = Math.max(lo, Math.min(hi, d));
            st.it.style.transform = (a === 'y' ? 'translateY(' : 'translateX(') + d + 'px) scale(1.06)';
            var to = A.clamp(st.idx + Math.round(d / st.step), 0, st.items.length - 1);
            if (to !== st.to) {
                st.to = to;
                st.items.forEach(function (x, i) {
                    if (x === st.it) return;
                    var s = 0; if (st.idx < to && i > st.idx && i <= to) s = -st.step; else if (st.idx > to && i < st.idx && i >= to) s = st.step;
                    x.style.transform = s ? (a === 'y' ? 'translateY(' : 'translateX(') + s + 'px)' : '';
                });
            }
        });
        function end(e, cancel) {
            if (!st || (e && e.pointerId !== st.pid)) return;
            clearTimeout(st.timer);
            var s = st; st = null;
            if (!s.on) return;
            suppress = Date.now();
            s.it.classList.remove('dragging'); box.classList.remove('sorting'); root.classList.remove('is-dragging');
            var moved = !cancel && s.to !== s.idx;
            if (!moved) {
                s.items.forEach(function (x) { x.style.transform = ''; });
                if (s.held && !cancel && o.onHold) o.onHold(s.it);
                return;
            }
            var ids = s.items.map(function (x) { return x.dataset.c; });
            ids.splice(s.idx, 1); ids.splice(s.to, 0, s.id);
            var placed = s.items.map(function (x) { return x.getBoundingClientRect(); });
            s.items.forEach(function (x) { x.style.transform = ''; x.style.transition = 'none'; });
            o.onDrop(ids, s.id, placed);
        }
        box.addEventListener('pointerup', function (e) { end(e); });
        box.addEventListener('pointercancel', function (e) { end(e, true); });
        box.addEventListener('click', function (e) { if (Date.now() - suppress < 400) { e.preventDefault(); e.stopPropagation(); } }, true);
        box.addEventListener('contextmenu', function (e) { if (st && st.touch) e.preventDefault(); });
        doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && st && st.on) end({ pointerId: st.pid }, true); });
    };

    /* ---------------- question cards: the old one leaves as the new one arrives ---------------- */
    U.cardSwap = function (box, sel, dir, build) {
        var old = U.full() && box.querySelector(sel), ghost = null, k = U.k();
        if (old) {
            var r = old.getBoundingClientRect(), pr = box.getBoundingClientRect();
            ghost = old.cloneNode(true); ghost.removeAttribute('id'); ghost.removeAttribute('data-q'); ghost.classList.add('q-ghost'); ghost.setAttribute('aria-hidden', 'true');
            ghost.style.cssText = 'position:absolute;z-index:0;left:' + (r.left - pr.left) + 'px;top:' + (r.top - pr.top) + 'px;width:' + r.width + 'px;height:' + r.height + 'px;margin:0;pointer-events:none';
        }
        build();
        var nw = box.querySelector(sel);
        if (!U.full() || !nw) { if (U.level() === 'reduced' && nw) anim(nw, [{ opacity: 0 }, { opacity: 1 }], { duration: U.ms(160) }); return; }
        if (ghost) {
            box.appendChild(ghost);
            anim(ghost, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-dir * 110 * k) + 'px) scale(' + (1 - .06 * k) + ') rotate(' + (-dir * 1.4 * k) + 'deg)' }], { duration: U.ms(380), easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' }).finished.then(function () { ghost.remove(); });
        }
        anim(nw, [{ opacity: 0, transform: 'translateX(' + (dir * 110 * k) + 'px) scale(' + (1 - .04 * k) + ')' }, { opacity: 1, offset: .5 }, { opacity: 1, transform: 'none' }], { duration: U.ms(540), easing: SPRING });
    };

    /* ---------------- small pops (answer marked, map square changed) ---------------- */
    U.pop = function (el, big) {
        if (!el || !U.full()) return;
        var k = U.k();
        anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(' + (1 + (big ? .12 : .22) * k) + ')', offset: .35 }, { transform: 'scale(1)' }], { duration: U.ms(460), easing: SOFT });
    };

    /* a short demo of the page change, used by the live preview in Settings */
    U.demoSwap = function (stage, tab, dir, nx) {
        var lvl = U.level(), cur = stage.querySelector('.pv-page.on');
        if (!nx || nx === cur) return;
        A.$$('.pv-page.leaving', stage).forEach(function (x) { x.getAnimations().forEach(function (a) { a.finish(); }); });
        cur.classList.remove('on'); nx.classList.add('on');
        if (lvl === 'off') return;
        if (lvl === 'reduced') { anim(nx, [{ opacity: 0 }, { opacity: 1 }], { duration: U.ms(180) }); return; }
        var k = U.k(), sr = stage.getBoundingClientRect(), tr = tab.getBoundingClientRect();
        var ox = tr.left + tr.width / 2 - sr.left, oy = tr.top + tr.height / 2 - sr.top;
        cur.classList.add('leaving');
        anim(cur, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-dir * 34 * k) + 'px) scale(' + (1 - .08 * k) + ')' }], { duration: U.ms(420), easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished.then(function () { cur.classList.remove('leaving'); });
        nx.style.transformOrigin = ox + 'px ' + oy + 'px';
        anim(nx, [{ opacity: 0, transform: 'scale(' + (1 - .2 * k) + ')', clipPath: 'circle(8px at ' + ox + 'px ' + oy + 'px)' },
            { opacity: 1, offset: .3 }, { opacity: 1, transform: 'none', clipPath: 'circle(' + Math.round(sr.width + sr.height) + 'px at ' + ox + 'px ' + oy + 'px)' }], { duration: U.ms(580), easing: SPRING });
    };
})();
