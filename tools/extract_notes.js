/* Extracts the study notes and guides from the classic course pages into
   clean per-chapter HTML fragments for the new app (app/notes/<course>/).
   Run from the repo root with a static server on :8261:
       python3 -m http.server 8261 &
       node tools/extract_notes.js
   Only content is kept: text, maths source, figures, tables, worked
   examples, quick checks, videos and lab mount points. All old layout,
   inline styles, buttons and navigation are dropped. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:8261/';
const OUT = path.join(__dirname, '..', 'app', 'notes');

/* old class -> new tag/class. A tag of '' keeps the element's tag. */
const MAP = {
    'section-card': ['section', 'n-sec'], 'concept-card': null, 'lesson': null, 'card-header': ['div', 'n-head'], 'concept-header': null,
    'tag-pill': ['div', 'n-kick'], 'tag-concept': null, 'card-title': ['h2', ''], 'section-title': null,
    'body-text': ['div', 'n-body'], 'prior-knowledge-box': ['div', 'n-box n-prior'],
    'formula-box': ['div', 'n-box n-formula'], 'formula-card-note': ['div', 'n-box n-formula'], 'block-title': ['div', 'n-bt'],
    'why': ['div', 'n-box n-why'], 'example': ['div', 'n-box n-example'], 'problem': ['div', 'n-problem'], 'answer': ['div', 'n-answer'],
    'step': ['div', 'n-step'], 'quick-check': ['div', 'n-box n-qc'], 'options': ['div', 'n-opts'], 'quick-check-ans': ['div', 'n-qca'],
    'quick-check-details': ['', 'n-reveal'], 'trap-compare-grid': ['div', 'n-tgrid'], 'trap-wrong': ['div', 'n-wrong'], 'trap-right': ['div', 'n-right'],
    'trap-col-label': ['span', 'n-tl'], 'trap-box': ['div', 'n-box n-trap'], 'note-diff-line': ['div', 'n-box n-warn'],
    'svg-figure-card': ['figure', 'n-fig'], 'svg-legend': ['figcaption', 'n-legend'], 'code-block': ['pre', 'n-code'],
    'source-tag': ['div', 'n-src'], 'intuition-box': ['div', 'n-box n-intuition'], 'prereq-box': ['div', 'n-box n-prereq'],
    'hw-gap-callout': ['div', 'n-box n-note'], 'q-figure-wrap': ['figure', 'n-fig'], 'q-figure-cap': ['figcaption', ''], 'q-figure-img': null,
    'coe-widget-card': ['div', 'coe-widget-card n-widget'], 'tbl-wrap': ['div', 'n-tbl'], 'callout': ['div', 'n-box n-note'],
    'coe-w-scroll': ['div', 'n-tbl'], 'table-wrap': ['div', 'n-tbl'], 'table-scroll': ['div', 'n-tbl'],
    'warn': ['div', 'n-box n-warn'], 'tip': ['div', 'n-box n-note'], 'note': ['div', 'n-box n-note'], 'key': ['div', 'n-box n-formula'],
    'card': ['section', 'n-sec'], 'drill': ['ol', 'n-drill'], 'dt': ['div', 'n-dt'], 'dq': ['div', 'n-dq'], 'da': ['div', 'n-da'],
    'svg-legend-item': ['span', 'n-lgi'], 'svg-swatch': ['i', 'n-sw'], 'svg-caption': ['figcaption', ''], 'page-header': null, 'page-stream': null, 'note-learn-pane': null,
    'question-card': ['div', 'n-box n-example'], 'q-header': ['div', 'n-bt'], 'tag-q': null, 'tag-pitfall': null, 'tag-rule': null, 'rule-header': ['div', 'n-bt'],
    'exam-five-box': ['div', 'n-box n-formula'], 'exam-five-list': ['ol', ''],
    'intro': ['p', 'n-lead'], 'lead': ['p', 'n-lead'], 'katex-src': null
};

async function extract(page, cfg) {
    return page.evaluate(({ cfg, MAP }) => {
        const unknown = {};
        const SITE = location.origin + '/';
        function rel(u) { try { const a = new URL(u, location.href).href; return a.startsWith(SITE) ? a.slice(SITE.length) : a; } catch (e) { return u; } }
        function videoBlock(el) {
            const vids = [];
            el.querySelectorAll('.lv-tab-btn, [onclick*="selectLessonVideo"], [onclick*="loadLessonVideoFrame"]').forEach(b => {
                const m = (b.getAttribute('onclick') || '').match(/'([\w-]{11})'/); if (!m) return;
                if (vids.some(v => v.id === m[1])) return;
                const paneId = ((b.getAttribute('onclick') || '').match(/'(v\d+-vm-\d+)'/) || [])[1];
                const pane = paneId && el.querySelector('#' + CSS.escape(paneId));
                vids.push({ id: m[1], title: (b.dataset.title || b.textContent || '').replace(/^Video \d+:\s*/, '').trim(), sum: pane ? pane.textContent.replace(/\s+/g, ' ').trim() : '' });
            });
            el.querySelectorAll('iframe[src*="youtube"]').forEach(f => { const m = f.src.match(/embed\/([\w-]{11})/); if (m && !vids.some(v => v.id === m[1])) vids.push({ id: m[1], title: f.title || 'Lecture video', sum: '' }); });
            const d = document.createElement('div'); d.className = 'n-video'; d.setAttribute('data-v', JSON.stringify(vids));
            return vids.length ? d : null;
        }
        function guideTransforms(node) {
            const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
            /* quiz78: rendered cards with data-a, buttons .ch button[data-k], .sol */
            node.querySelectorAll('.card[data-a]').forEach(card => {
                const m = mk('div', 'n-mcq'); m.setAttribute('data-a', card.dataset.a);
                const src = card.querySelector('.src'); if (src) m.appendChild(mk('div', 'n-tagline', src.innerHTML));
                const stem = card.querySelector('.qwrap, .stem'); if (stem) m.appendChild(mk('div', 'n-stem', stem.innerHTML));
                const ch = mk('div', 'n-ch');
                card.querySelectorAll('.ch button').forEach(b => { const x = mk('button', '', b.innerHTML); x.type = 'button'; x.setAttribute('data-k', b.dataset.k); ch.appendChild(x); });
                m.appendChild(ch);
                const sol = card.querySelector('.sol'); if (sol) { sol.querySelectorAll('.verdict').forEach(v => v.remove()); m.appendChild(mk("div", "n-sol", sol.innerHTML)); }
                card.replaceWith(m);
            });
            node.querySelectorAll('.tip').forEach(t => { t.className = 'n-box n-note'; });
            /* quiz678 / quiz9: .q blocks with .ch li.ok and an .ans */
            node.querySelectorAll('.q').forEach(q => {
                const lis = [...q.querySelectorAll(':scope .ch > li')]; const ok = lis.findIndex(l => l.classList.contains('ok'));
                if (!lis.length || ok < 0) return;
                const m = mk('div', 'n-mcq'); m.setAttribute('data-a', 'ABCDEFGH'[ok]);
                [...q.childNodes].forEach(ch => {
                    if (ch.nodeType !== 1) { m.appendChild(ch.cloneNode(true)); return; }
                    if (ch.classList.contains('src')) { m.appendChild(mk('div', 'n-tagline', ch.innerHTML)); return; }
                    if (ch.classList.contains('ch')) {
                        const c = mk('div', 'n-ch');
                        [...ch.children].forEach((li, i) => { const x = mk('button', '', '<b>' + 'ABCDEFGH'[i] + '</b> ' + li.innerHTML.replace(/^\s*\(?[A-Ha-h][).]\s*/, '')); x.type = 'button'; x.setAttribute('data-k', 'ABCDEFGH'[i]); c.appendChild(x); });
                        m.appendChild(c); return;
                    }
                    if (ch.classList.contains('ans')) { m.appendChild(mk("div", "n-sol", ch.innerHTML)); return; }
                    m.appendChild(ch.cloneNode(true));
                });
                q.replaceWith(m);
            });
            node.querySelectorAll('.next, nav').forEach(e => e.remove());
        }
        function clean(src) {
            const node = src.cloneNode(true);
            const rm = ['script', 'style', 'link', 'noscript', 'button', 'input', 'select', 'textarea', 'nav', 'iframe:not([src*="youtube"])', '.no-print', '.teleport-strip', '.chip-done-badge', '.badge-slot',
                '.chapter-mode-bar', '.note-practice-pane', '.chapter-mastery-card', '.mastery-unlock-banner', '.chapter-nav-footer', '.stage-section-header', '.note-drawer-list',
                '.mini-toc', '.part-foot', '.drill-tools', '[hidden]'].concat(cfg.remove || []);
            if (cfg.guide) guideTransforms(node);
            node.querySelectorAll('.lesson-video-block, .lesson-video, .video-block').forEach(v => { const r = videoBlock(v); if (r) v.replaceWith(r); else v.remove(); });
            node.querySelectorAll(rm.join(',')).forEach(e => { if (cfg.guide && e.matches('button, input, select, textarea, label') && e.closest('.tool, .n-mcq')) return; e.remove(); });
            node.querySelectorAll('svg[aria-hidden="true"]').forEach(s => { if (!s.closest('.svg-figure-card, figure')) s.remove(); });
            node.querySelectorAll('[data-widget]').forEach(w => { w.innerHTML = ''; });
            node.querySelectorAll('.code-block').forEach(c => { c.textContent = c.textContent; });
            node.querySelectorAll('*').forEach(e => {
                const isSvg = e instanceof SVGElement;
                [...e.attributes].forEach(a => {
                    const n = a.name;
                    if (n.startsWith('on')) e.removeAttribute(n);
                    else if (n === 'style' && !isSvg) {
                        if (e.classList.contains('svg-swatch')) { const bg = a.value.match(/background[^;]*/); if (bg) e.setAttribute('style', bg[0]); else e.removeAttribute('style'); return; }
                        const keep = (a.value.match(/(text-align|vertical-align)\s*:[^;]+/g) || []).join(';');
                        if (keep) e.setAttribute('style', keep); else e.removeAttribute('style');
                    }
                    else if (n.startsWith('data-') && !isSvg && !cfg.guide && !e.hasAttribute('data-widget') && n !== 'data-v') e.removeAttribute(n);
                    else if (['aria-expanded', 'tabindex', 'role', 'contenteditable', 'draggable', 'width', 'height'].includes(n) && !isSvg && e.tagName !== 'IMG' && e.tagName !== 'TD' && e.tagName !== 'TH') { if (n !== 'role') e.removeAttribute(n); }
                });
                if (isSvg) return;
                if (e.tagName === 'IMG') { e.setAttribute('src', rel(e.getAttribute('src'))); e.setAttribute('loading', 'lazy'); e.removeAttribute('srcset'); }
                if (e.tagName === 'A') {
                    const h = e.getAttribute('href') || '';
                    if (!h || h.startsWith('#') || h.startsWith('javascript')) { const s = document.createElement('span'); s.innerHTML = e.innerHTML; e.replaceWith(s); return; }
                    e.setAttribute('href', rel(h)); e.setAttribute('target', '_blank'); e.setAttribute('rel', 'noopener');
                }
                const cls = [...e.classList];
                if (!cls.length) return;
                let tag = '', out = [];
                cls.forEach(c => {
                    if (c in MAP && !(cfg.guide && !c.startsWith('n-'))) { const m = MAP[c]; if (m) { if (m[0] && !tag) tag = m[0]; if (m[1]) out.push(m[1]); } }
                    else if (c.startsWith('n-') || c === 'katex' || cfg.guide) out.push(c);
                    else unknown[c] = (unknown[c] || 0) + 1;
                });
                if (e.dataset && e.dataset.widget) out.push('coe-widget-card');
                const keepTag = ['DETAILS', 'SUMMARY', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TD', 'TH', 'UL', 'OL', 'LI', 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'PRE', 'CODE', 'IMG', 'FIGURE', 'FIGCAPTION', 'SPAN', 'STRONG', 'EM', 'B', 'I', 'SUB', 'SUP', 'BLOCKQUOTE'];
                let t = e;
                if (tag && tag.toUpperCase() !== e.tagName && !keepTag.includes(e.tagName)) {
                    t = document.createElement(tag);
                    [...e.attributes].forEach(a => { if (a.name !== 'class') t.setAttribute(a.name, a.value); });
                    while (e.firstChild) t.appendChild(e.firstChild);
                    e.replaceWith(t);
                } else if (tag === 'h2' && e.tagName !== 'H2' && /^H[1-6]$/.test(e.tagName)) {
                    /* keep heading level the author chose */
                }
                if (out.length) t.setAttribute('class', [...new Set(out.join(' ').split(' '))].join(' ')); else t.removeAttribute('class');
            });
            /* drop ids except section anchors and svg internals */
            if (!cfg.guide) node.querySelectorAll('[id]').forEach(e => { if (e instanceof SVGElement) return; if (!(e.matches('section, h2, h3, h4') || e.classList.contains('n-box'))) e.removeAttribute('id'); });
            /* strip empty wrappers */
            node.querySelectorAll('div, span, p').forEach(e => { if (!e.children.length && !e.textContent.trim() && !e.hasAttribute('data-widget') && !e.classList.contains('n-video') && !e.id && !(cfg.guide && e.attributes.length)) e.remove(); });
            return node.innerHTML.replace(/\n\s*\n+/g, '\n').replace(/[ \t]+\n/g, '\n');
        }
        const chapters = [];
        const T = s => (s || '').replace(/\s+/g, ' ').trim();
        document.querySelectorAll(cfg.chapter).forEach((el, i) => {
            const q = s => s ? el.querySelector(s) : null;
            const title = T((q(cfg.title) || {}).textContent);
            const body = cfg.body ? q(cfg.body) || el : el;
            if (cfg.strip) cfg.strip.forEach(s => body.querySelectorAll(s).forEach(x => x.remove()));
            [cfg.title, cfg.kicker, cfg.desc].forEach(s => { /* removed from body copy below */ });
            const clone = body.cloneNode(true);
            [cfg.title, cfg.kicker, cfg.desc, cfg.ref].filter(Boolean).forEach(s => { const x = clone.querySelector(s); if (x) x.remove(); });
            chapters.push({
                id: cfg.idFrom ? cfg.idFrom(el, i) : (el.id || ('c' + (i + 1))).replace(/^(page-|note_)/, ''),
                title: title, kicker: T((q(cfg.kicker) || {}).textContent), desc: T((q(cfg.desc) || {}).textContent), ref: cfg.ref ? T((q(cfg.ref) || {}).textContent) : '',
                html: clean(clone)
            });
        });
        return { chapters, unknown };
    }, { cfg: { ...cfg, idFrom: undefined }, MAP });
}

async function page(browser, url, auth, js) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: !!js });
    const p = await ctx.newPage();
    await p.addInitScript(a => { try { for (const k in a) localStorage.setItem(k, a[k]); } catch (e) {} }, auth || {});
    await p.route(/jsdelivr|googleapis|gstatic|youtube|ytimg|kvdb/, r => r.abort());
    await p.goto(BASE + url, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(js ? 1500 : 200);
    return p;
}

const AUTH = { term261_shared_auth: 'pass', coe202_portal_device_auth: 'pass', math201_device_auth: 'pass', ee201_device_auth: 'pass' };
const JOBS = [
    { course: 'coe202', url: 'COE202/index.html', group: 'Chapters', cfg: { chapter: 'section.topic-page-unit', title: '.page-title', kicker: '.page-meta-badge', desc: '.page-desc', body: null } },
    { course: 'math201', url: 'MATH201/index.html', group: 'Chapters', cfg: { chapter: 'section.topic-page-unit', title: '.page-title', kicker: '.page-meta-badge', desc: '.page-desc', body: null } },
    { course: 'ee201', url: 'EE201/index.html', group: 'Chapters', cfg: { chapter: 'article.ee-note-view', title: '.card-header .card-title', kicker: '.card-header .tag-pill', desc: null, ref: '.card-header > div[style*="font-size:12px"]', body: null } },
    { course: 'ee201', url: 'EE201/index.html', group: 'Start here', cfg: { chapter: '#chapter0Card', title: '.card-title', kicker: '.tag-pill', desc: null, body: null } },
    { course: 'engl214', url: 'ENGL214/notes/index.html', group: 'Revision notes', cfg: { chapter: 'section.part', title: '.part-head h1', kicker: '.part-kicker', desc: null, body: null } },
    { course: 'coe202', url: 'COE202/sections/major2_review.html', group: 'Exam and quiz guides', single: { id: 'major2', title: 'Major 2 review' }, cfg: { chapter: 'body', title: 'h1', body: null, guide: true } },
    { course: 'coe202', url: 'COE202/quiz_crash_course.html', group: 'Exam and quiz guides', script: true, single: { id: 'quiz-night', title: 'Quiz night crash course' }, cfg: { chapter: 'body', title: 'h1', body: null, guide: true } },
    { course: 'coe202', url: 'COE202/quiz78_exam_practice.html', group: 'Exam and quiz guides', js: true, single: { id: 'quiz78', title: 'Quiz 7 and 8 exam practice' }, cfg: { chapter: 'body', title: 'h1', body: null, guide: true } },
    { course: 'coe202', url: 'COE202/quiz678_gaps_visual.html', group: 'Exam and quiz guides', single: { id: 'quiz678', title: 'Quiz 6 to 8 gaps, with pictures' }, cfg: { chapter: 'body', title: 'h1', body: null, guide: true } },
    { course: 'coe202', url: 'COE202/quiz9_registers_visual.html', group: 'Exam and quiz guides', single: { id: 'quiz9', title: 'Quiz 9 registers, with pictures' }, cfg: { chapter: 'body', title: 'h1', body: null, guide: true } }
];

(async () => {
    const only = process.argv[2];
    const browser = await chromium.launch();
    const index = {};
    const unknownAll = {};
    for (const job of JOBS) {
        if (only && job.course !== only) continue;
        const p = await page(browser, job.url, AUTH, job.js);
        const r = await extract(p, job.cfg);
        await p.close();
        const dir = path.join(OUT, job.course); fs.mkdirSync(dir, { recursive: true });
        const ix = index[job.course] = index[job.course] || [];
        r.chapters.forEach((c, i) => {
            if (job.single) { c.id = job.single.id; c.title = c.title || job.single.title; c.title = job.single.title; }
            if (job.course === 'ee201' && job.group === 'Start here') c.id = 'v0';
            const heads = [];
            c.html.replace(/<(h2|h3|h4)([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, txt) => { heads.push({ l: tag, t: txt.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() }); return m; });
            fs.writeFileSync(path.join(dir, c.id + '.html'), c.html);
            if (job.script) {
                const raw = fs.readFileSync(path.join(__dirname, '..', job.url), 'utf8');
                let js = raw.slice(raw.lastIndexOf('<script>') + 8, raw.lastIndexOf('</script>'));
                js = js.replace(/\/\* -+ one section at a time -+ \*\/[\s\S]*$/, '}');
                fs.writeFileSync(path.join(dir, c.id + '.js'), '/* Interactive tools for this guide, carried over unchanged. */\n' + js + '\n');
                c.script = c.id + '.js';
            }
            ix.push({ id: c.id, group: job.group, title: c.title, kicker: c.kicker, desc: c.desc, ref: c.ref, bytes: c.html.length, script: c.script || undefined, guide: !!job.cfg.guide || undefined, heads: heads.filter(h => h.t).slice(0, 80).map(h => h.t) });
        });
        Object.keys(r.unknown).forEach(k => { unknownAll[job.course + ':' + k] = (unknownAll[job.course + ':' + k] || 0) + r.unknown[k]; });
        console.log(job.course, job.url, r.chapters.length, 'chapters', Math.round(r.chapters.reduce((s, c) => s + c.html.length, 0) / 1024) + ' KB');
    }
    for (const c in index) {
        const file = path.join(OUT, c, 'index.json');
        let prev = [];
        if (only) try { prev = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
        fs.writeFileSync(file, JSON.stringify(index[c].length ? index[c] : prev));
    }
    const top = Object.entries(unknownAll).sort((a, b) => b[1] - a[1]).slice(0, 70);
    fs.writeFileSync('/tmp/claude-0/s/042865750849/scratchpad/unknown.txt', top.map(x => x[1] + ' ' + x[0]).join('\n'));
    await browser.close();
})();
