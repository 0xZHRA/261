/* ISE 291 glue for the exam-bank engine ported from COE202 (js/bank_app.js).
   Everything COE-specific (lesson pages, videos, chapter list) is replaced here by
   data from bank.js: topics 6-9, their sections, concepts and the shared data blocks. */

/* MCQ timing: about 1.5 minutes per question (the booklet is 120 single-answer MCQs) */
const MIN_PER_Q = 1.5;

/* "Official exams": the whole booklet, then each topic as its own set */
const OFFICIAL_SETS = [{ key: 'T261', label: 'Final practice booklet (all topics)', topic: null }].concat(
    Object.keys((window.ISE_BANK && window.ISE_BANK.topics) || {}).map(t => ({
        key: 'T261-T' + t, label: `Topic ${t}: ${window.ISE_BANK.topics[t]}`, topic: Number(t)
    }))
);

function getOfficialSetQuestions(key) {
    const set = OFFICIAL_SETS.find(o => o.key === key);
    const qs = (typeof APP !== 'undefined' && APP.questions && APP.questions.length) ? APP.questions : ((window.ISE_BANK && window.ISE_BANK.all_questions) || []);
    if (!set) return qs.filter(q => q.term === key);
    return set.topic == null ? qs.slice() : qs.filter(q => q.topicId === set.topic);
}

/* Random mock spread evenly over the four topics, printed in booklet order so shared data blocks stay together */
function pickBalancedMock(n) {
    const by = {};
    APP.questions.forEach(q => { (by[q.topicId] = by[q.topicId] || []).push(q); });
    const keys = Object.keys(by);
    keys.forEach(k => shuffleArray(by[k]));
    const out = [];
    let i = 0;
    while (out.length < n && keys.some(k => by[k].length)) {
        const k = keys[i++ % keys.length];
        if (by[k].length) out.push(by[k].pop());
    }
    return out.sort((a, b) => a.examOrder - b.examOrder);
}

function sectionTitle(sec) {
    const s = ALL_EXAM_SECTIONS.find(x => x.sec === sec);
    return s ? s.title : sec;
}

/* HTML -> readable plain text (for "copy question for AI chat"): keeps code lines and table rows */
function htmlToPlain(html) {
    const d = document.createElement('div');
    d.innerHTML = String(html || '');
    d.querySelectorAll('img').forEach(img => img.replaceWith(document.createTextNode(`\n[Figure: ${img.alt || 'see booklet'}]\n`)));
    d.querySelectorAll('tr').forEach(tr => {
        const cells = Array.from(tr.children).map(c => c.textContent.trim());
        tr.replaceWith(document.createTextNode(cells.join(' | ') + '\n'));
    });
    d.querySelectorAll('pre').forEach(pre => pre.replaceWith(document.createTextNode('\n' + pre.textContent + '\n')));
    d.querySelectorAll('p, div, figure').forEach(el => el.appendChild(document.createTextNode('\n')));
    return d.textContent.replace(/\$\\?([^$]*)\$/g, '$1').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

/* Shared data (DF_A, DF_C, distance matrix, figures) shown above every question that needs it.
   Open for the first question of a group on the page, folded for the rest. */
function contextBlockHtml(q, open) {
    if (!q || !q.context) return '';
    return `<details class="q-context"${open ? ' open' : ''}><summary>${q.qGroupTitle || 'Shared data for this question'}</summary>` +
        `<div class="q-context-body">${paperMath(q.context)}</div></details>`;
}

/* Progress saved by the previous ISE page (single profile) is moved into the shared-profile format once */
function migrateLegacyIseProgress(prof) {
    try {
        const raw = localStorage.getItem('ise291_practice_v2');
        if (!raw || localStorage.getItem('ise291_practice_v2_migrated')) return;
        const old = JSON.parse(raw) || {};
        const progKey = getProfileProgressKey(prof), bkKey = getProfileBookmarksKey(prof);
        const prog = JSON.parse(localStorage.getItem(progKey) || '{}');
        const bks = new Set(JSON.parse(localStorage.getItem(bkKey) || '[]'));
        const byN = {};
        ((window.ISE_BANK && window.ISE_BANK.all_questions) || []).forEach(q => { byN[q.examOrder] = q; });
        Object.entries(old.a || {}).forEach(([n, letter]) => {
            const q = byN[n];
            if (q && !prog[q.id]) prog[q.id] = { selected: letter, correct: letter === q.correct_answer, timestamp: Date.now() };
        });
        Object.keys(old.saved || {}).forEach(n => { if (byN[n]) bks.add(byN[n].id); });
        localStorage.setItem(progKey, JSON.stringify(prog));
        localStorage.setItem(bkKey, JSON.stringify(Array.from(bks)));
        localStorage.setItem('ise291_practice_v2_migrated', '1');
    } catch (e) {}
}

/* ---------------- concepts (sub-topics inside a section) ---------------- */
function escConceptHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getLiveBankList() {
    if (typeof APP !== 'undefined' && Array.isArray(APP.questions) && APP.questions.length) return APP.questions;
    return (window.ISE_BANK && window.ISE_BANK.all_questions) || [];
}

let conceptIndexCache = null;
function getConceptIndex() {
    const qs = getLiveBankList();
    if (conceptIndexCache && conceptIndexCache.len === qs.length) return conceptIndexCache;
    const counts = {};
    qs.forEach(q => (q.conceptIds || []).forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
    const byId = {}, bySec = {};
    ((window.ISE_BANK && window.ISE_BANK.concepts) || []).forEach(c => {
        const entry = { id: c.id, label: c.label, shortLabel: c.label, sec: c.sec, vid: null, count: counts[c.id] || 0 };
        byId[c.id] = entry;
        (bySec[c.sec] = bySec[c.sec] || []).push(entry);
    });
    conceptIndexCache = { len: qs.length, byId, bySec, counts };
    return conceptIndexCache;
}

function selectConceptChip(conceptId) {
    const entry = getConceptIndex().byId[conceptId];
    if (!entry) return;
    if (APP.activeConcept && APP.activeConcept.id === conceptId) {
        APP.activeConcept = null;
    } else {
        APP.activeConcept = { id: entry.id, label: entry.label, sec: entry.sec, vid: null };
        APP.lastConcept = APP.activeConcept;
        APP.selectedSections = new Set([entry.sec]);
    }
    APP.page = 1;
    renderSectionChips();
    renderConceptChips();
    applyFilters();
    saveFilterState();
    renderPracticeView();
}

function clearConceptFilter(keepSection) {
    const prevSec = APP.activeConcept && APP.activeConcept.sec;
    APP.activeConcept = null;
    if (!keepSection && prevSec) {
        APP.selectedSections = new Set(ALL_EXAM_SECTIONS.map(s => s.sec));
        renderSectionChips();
    }
    APP.page = 1;
    renderConceptChips();
    applyFilters();
    saveFilterState();
    renderPracticeView();
}

/* ---------------- themes (same five as the COE 202 portal) ---------------- */
const PORTAL_THEMES = {
    'light':        { label: 'Studio Paper',   shortLabel: 'Paper',       scheme: 'light' },
    'sepia':        { label: 'Warm Parchment', shortLabel: 'Parchment',   scheme: 'light' },
    'dark':         { label: 'Carbon OLED',    shortLabel: 'OLED',        scheme: 'dark'  },
    'tokyo-night':  { label: 'Tokyo Night',    shortLabel: 'Tokyo Night', scheme: 'dark'  },
    'gruvbox-dark': { label: 'Gruvbox Dark',   shortLabel: 'Gruvbox',     scheme: 'dark'  }
};

function normalizePortalTheme(theme) {
    let t = String(theme || 'light').trim().toLowerCase();
    if (t === 'paper') t = 'light';
    if (t === 'oled') t = 'dark';
    return PORTAL_THEMES[t] ? t : 'light';
}

function applyPortalTheme(theme) {
    const t = normalizePortalTheme(theme);
    const meta = PORTAL_THEMES[t];
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.setAttribute('data-scheme', meta.scheme);
    document.documentElement.style.colorScheme = meta.scheme;
    const btn = document.getElementById('btnThemeToggle');
    if (btn) {
        btn.setAttribute('aria-pressed', meta.scheme === 'dark' ? 'true' : 'false');
        btn.title = 'Theme: ' + meta.label + ' (click to switch)';
    }
    const label = document.getElementById('themeToggleText');
    if (label) label.textContent = meta.shortLabel;
    document.querySelectorAll('.theme-opt-btn').forEach(opt => {
        const isAct = (opt.getAttribute('data-theme-choice') === t);
        opt.classList.toggle('active', isAct);
        opt.setAttribute('aria-checked', isAct ? 'true' : 'false');
    });
}

function closeThemeMenu() {
    const menu = document.getElementById('themePickerMenu');
    const btn = document.getElementById('btnThemeToggle');
    if (menu) menu.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
}

function toggleThemeMenu(e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const menu = document.getElementById('themePickerMenu');
    const btn = document.getElementById('btnThemeToggle');
    if (!menu) return;
    const willOpen = !menu.classList.contains('open');
    menu.classList.toggle('open', willOpen);
    if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
}

function selectPortalTheme(theme) {
    const t = normalizePortalTheme(theme);
    applyPortalTheme(t);
    try {
        localStorage.setItem(PAPER_THEME_KEY, t);
        localStorage.setItem('ise291_theme_ts', String(Date.now()));   /* newest theme choice wins on every device */
    } catch (e) {}
    closeThemeMenu();
    if (typeof getStoredAuth === 'function' && getStoredAuth()) scheduleCloudSync();
}

document.addEventListener('click', (e) => {
    const wrap = document.getElementById('themePickerWrap');
    if (wrap && !wrap.contains(e.target)) closeThemeMenu();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeThemeMenu();
        closeProfileSwitchModal();
    }
});

/* ---------------- thin top scroll-progress bar ---------------- */
let scrollProgressRaf = 0;
function invalidateScrollProgress() {
    if (scrollProgressRaf) return;
    scrollProgressRaf = requestAnimationFrame(() => {
        scrollProgressRaf = 0;
        const bar = document.getElementById('scrollProgressBar');
        if (!bar) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
    });
}
window.addEventListener('scroll', invalidateScrollProgress, { passive: true });
window.addEventListener('resize', invalidateScrollProgress);

/* KaTeX loads deferred; renderMathOnElement already retries until it is there */
function initKaTeXWhenReady() {
    ['questionsContainer', 'simQuestionBody', 'simChoicesContainer', 'simReviewQuestionsList'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.innerHTML) renderMathOnElement(el);
    });
}

/* Mock titles name the topics they cover, e.g. "Topic 7 mock (20 Qs)" or "Topics 6–9 mock (30 Qs)" */
function simTitleFor(qs) {
    const ts = Array.from(new Set((qs || []).map(q => q.topicId))).sort();
    const n = (qs || []).length;
    if (!ts.length) return `Custom Mock (${n} Qs)`;
    const label = ts.length === 1 ? `Topic ${ts[0]}` : (ts.every((t, i) => i === 0 || t === ts[i - 1] + 1) ? `Topics ${ts[0]}–${ts[ts.length - 1]}` : `Topics ${ts.join(', ')}`);
    return `${label} mock (${n} Qs)`;
}

/* Grouped questions (shared data/figure blocks such as Q66–77) always stay together and in booklet order */
function questionGroupKey(q) {
    if (!q || !q.qGroup) return null;
    return q.qGroup === 'RF' ? 'DF_C' : q.qGroup; /* Q76–77 also use DF_C, keep them with 66–75 */
}

/* Shuffle whole units: a lone question or a full group (members kept in booklet order) */
function shuffleKeepingGroups(list) {
    const units = [];
    const byKey = new Map();
    list.forEach(q => {
        const k = questionGroupKey(q);
        if (!k) { units.push([q]); return; }
        if (!byKey.has(k)) { const u = []; byKey.set(k, u); units.push(u); }
        byKey.get(k).push(q);
    });
    units.forEach(u => u.sort((a, b) => (a.examOrder || 0) - (b.examOrder || 0)));
    return shuffleArray(units).flat();
}

/* Pull members of each group together (at the first member's position), in booklet order */
function regroupInOrder(list) {
    const byKey = new Map();
    list.forEach(q => { const k = questionGroupKey(q); if (k) { if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(q); } });
    byKey.forEach(u => u.sort((a, b) => (a.examOrder || 0) - (b.examOrder || 0)));
    const out = [], done = new Set();
    list.forEach(q => {
        const k = questionGroupKey(q);
        if (!k) { out.push(q); return; }
        if (done.has(k)) return;
        done.add(k); out.push(...byKey.get(k));
    });
    return out;
}

/* Tutorial walkthrough shown under a revealed answer (practice) and in mock-exam review */
function explanationHtml(q) {
    if (!q || !q.explanation) return '';
    return `<details class="ise-walk-box" open><summary>${uiIcon('book')}Walkthrough &amp; explanation</summary>${q.explanation}</details>`;
}

/* Line icons (no emoji anywhere in the UI) */
const UI_ICON_PATHS = {"eye": "<path d=\"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "eyeoff": "<path d=\"M9.88 9.88a3 3 0 1 0 4.24 4.24\"/><path d=\"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68\"/><path d=\"M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61\"/><line x1=\"2\" y1=\"2\" x2=\"22\" y2=\"22\"/>", "shuffle": "<path d=\"M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 6h1.9c1.5 0 2.9.9 3.6 2.2\"/><path d=\"M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8\"/><path d=\"m18 14 4 4-4 4\"/>", "key": "<circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/><path d=\"m21 2-9.6 9.6\"/><path d=\"m15.5 7.5 3 3L22 7l-3-3\"/>", "printer": "<polyline points=\"6 9 6 2 18 2 18 9\"/><path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\"/>", "pause": "<rect x=\"6\" y=\"4\" width=\"4\" height=\"16\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\"/>", "play": "<polygon points=\"6 3 20 12 6 21 6 3\"/>", "book": "<path d=\"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z\"/><path d=\"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z\"/>"};
function uiIcon(name) {
    const d = UI_ICON_PATHS[name];
    return d ? `<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>` : '';
}


/* ---------------- Device lock (shared key with the other 261 course pages) ---------------- */
function unlockWithKey(raw) {
    const val = String(raw || '').trim().toLowerCase();
    if (!VALID_PROFILE_KEYS.includes(val)) return false;
    persistSharedAuth(val);
    document.documentElement.classList.add('auth-passed');
    switchActiveProfile(val);
    return true;
}

function shakeInput(inp) {
    inp.classList.add('auth-shake');
    inp.value = '';
    setTimeout(() => inp.classList.remove('auth-shake'), 400);
}

function handleDeviceAuth(e) {
    if (e) e.preventDefault();
    const inp = document.getElementById('gateKeyInput');
    if (!inp) return;
    if (!unlockWithKey(inp.value)) shakeInput(inp);
    else inp.value = '';
}

function handleProfileKeySwitch(e) {
    if (e) e.preventDefault();
    const inp = document.getElementById('profileKeyInput');
    if (!inp) return;
    if (!unlockWithKey(inp.value)) shakeInput(inp);
    else { inp.value = ''; closeProfileSwitchModal(); }
}

function lockThisDevice() {
    if (!confirm('Lock this device? Your progress stays saved in your profile; you will need your key to open it again.')) return;
    try {
        const prof = getStoredAuth();
        if (typeof syncProfileToCloud === 'function' && prof) syncProfileToCloud({ keepalive: true });
        clearSharedAuth();
        /* remove this profile's local copy so nothing is readable on this device while locked */
        ['ise291_progress_', 'ise291_bookmarks_', 'ise291_syncmeta_', 'ise291_sim_library_'].forEach(k => localStorage.removeItem(k + prof));
    } catch (e) {}
    location.reload();
}

/* another tab on this device locked or switched */
window.addEventListener('storage', (ev) => {
    if (ev && ev.key === 'term261_shared_auth' && !getStoredAuth()) location.reload();
});
