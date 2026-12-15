const KV_BASE = 'https://kvdb.io/Vc3nLuNA8mMdWRX5VSH33j/';
let cloudSyncTimeout = null;
let hasFetchedCloudOnce = false;
let hasLocalDirtyChanges = false;
let cloudSyncInFlight = false;
let cloudSyncPendingAfterFlight = false;
let lastCloudFetchAt = 0;
let lastFetchedProf = '';

const VALID_PROFILE_KEYS = ['pass', 'pine', 'full'];

/* the key entered on this device (shared by all 261 course pages); '' when locked */
function getStoredAuth() {
    try {
        const v = (localStorage.getItem('term261_shared_auth') || localStorage.getItem('coe202_portal_device_auth') || '').trim().toLowerCase();
        return VALID_PROFILE_KEYS.includes(v) ? v : '';
    } catch (e) { return ''; }
}

function isCloudSyncEnabled() {
    if (!getStoredAuth()) return false;   /* locked device: never read or write anyone's cloud progress */
    if (!KV_BASE || KV_BASE.indexOf('YOUR_KVDB') !== -1) return false;
    try {
        const loc = (typeof location !== 'undefined' ? location : (typeof window !== 'undefined' ? window.location : null));
        if (!loc || (loc.protocol !== 'http:' && loc.protocol !== 'https:')) return false;
        let host = (loc.hostname || '').toLowerCase();
        if (!host && loc.origin) {
            try { host = new URL(loc.origin).hostname.toLowerCase(); } catch (e) {}
        }
        const search = loc.search || '';
        if ((host === '127.0.0.1' || host === 'localhost' || host === '[::1]') && search.indexOf('cloudSync=1') === -1) {
            return false;
        }
        return true;
    } catch (e) {
        return false;
    }
}

function persistSharedAuth(val) {
    if (!['pass', 'pine', 'full'].includes(val)) return;
    try {
        localStorage.setItem('term261_shared_auth', val);
        localStorage.setItem('coe202_portal_device_auth', val);
        localStorage.setItem('math201_device_auth', val);
        localStorage.setItem('ee201_device_auth', val);
    } catch (e) {}
}

function clearSharedAuth() {
    try {
        localStorage.removeItem('term261_shared_auth');
        localStorage.removeItem('coe202_portal_device_auth');
        localStorage.removeItem('math201_device_auth');
        localStorage.removeItem('ee201_device_auth');
    } catch (e) {}
}

function getCurrentProfile() {
    let p = 'pass';
    try {
        const stored = (localStorage.getItem('coe202_portal_device_auth') || localStorage.getItem('term261_shared_auth') || '').trim().toLowerCase();
        if (['pass', 'pine', 'full'].includes(stored)) {
            p = stored;
        }
    } catch(e) {}
    return p;
}

function getProfileProgressKey(prof) {
    return 'ise291_progress_' + (prof || getCurrentProfile());
}

function getProfileBookmarksKey(prof) {
    return 'ise291_bookmarks_' + (prof || getCurrentProfile());
}

/* Per-profile sync metadata so deletions travel between devices:
   del[qid] = time an attempt was cleared, bk[qid] = [on(1/0), time], resetAt = time of "reset all" */
function syncMetaKey(prof) { return 'ise291_syncmeta_' + (prof || getCurrentProfile()); }
function loadSyncMeta(prof) {
    try {
        const m = JSON.parse(localStorage.getItem(syncMetaKey(prof)) || '{}') || {};
        return { del: m.del || {}, bk: m.bk || {}, resetAt: Number(m.resetAt) || 0 };
    } catch (e) { return { del: {}, bk: {}, resetAt: 0 }; }
}
function saveSyncMeta(prof) {
    if (typeof APP === 'undefined' || !APP.syncMeta) return;
    try { localStorage.setItem(syncMetaKey(prof), JSON.stringify(APP.syncMeta)); } catch (e) {}
}
function ensureSyncMeta() {
    if (typeof APP !== 'undefined' && !APP.syncMeta) APP.syncMeta = loadSyncMeta();
    return APP.syncMeta;
}
function noteProgressDeleted(qid) { ensureSyncMeta().del[qid] = Date.now(); saveSyncMeta(); }
function noteProgressResetAll() { const m = ensureSyncMeta(); m.resetAt = Date.now(); m.del = {}; saveSyncMeta(); }
function noteBookmark(qid, on) { ensureSyncMeta().bk[qid] = [on ? 1 : 0, Date.now()]; saveSyncMeta(); }
function entryTs(p) { return Number(p && (p.timestamp || p.ts)) || 0; }
function getLocalThemeState() {
    let name = '', ts = 0;
    try { name = localStorage.getItem('ise291_theme') || ''; ts = Number(localStorage.getItem('ise291_theme_ts')) || 0; } catch (e) {}
    return { name, ts };
}

function setSyncStatus(statusText) {
    const el = document.getElementById('profileSyncStatus');
    if (el) el.textContent = statusText;
    const detailEl = document.getElementById('profileCloudDetails');
    if (detailEl) detailEl.textContent = statusText;
}

function loadLocalProfileData(prof) {
    prof = prof || getCurrentProfile();
    const progKey = getProfileProgressKey(prof);
    const bkKey = getProfileBookmarksKey(prof);

    let progress = {};
    let bookmarks = new Set();

    try {
        const savedProg = localStorage.getItem(progKey);
        if (savedProg) {
            progress = JSON.parse(savedProg);
        } else if (prof === 'pass') {
            const oldProg = null;
            if (oldProg) {
                progress = JSON.parse(oldProg);
                localStorage.setItem(progKey, oldProg);
            }
        }
    } catch (e) { progress = {}; }

    try {
        const savedBk = localStorage.getItem(bkKey);
        if (savedBk) {
            bookmarks = new Set(JSON.parse(savedBk));
        } else if (prof === 'pass') {
            const oldBk = null;
            if (oldBk) {
                bookmarks = new Set(JSON.parse(oldBk));
                localStorage.setItem(bkKey, oldBk);
            }
        }
    } catch (e) { bookmarks = new Set(); }

    if (prof === 'full' && Object.keys(progress).length === 0) {
        const allQ = (window.ISE_BANK && window.ISE_BANK.all_questions) || (typeof APP !== 'undefined' && APP.questions) || [];
        if (allQ.length > 0) {
            allQ.forEach(q => {
                progress[q.id] = {
                    selected: q.correct_answer,
                    correct: true,
                    timestamp: Date.now()
                };
            });
            try {
                localStorage.setItem(progKey, JSON.stringify(progress));
            } catch(e) {}
        }
    }

    return { progress, bookmarks };
}

async function fetchCloudProfileData(prof, opts) {
    if (!isCloudSyncEnabled()) {
        setSyncStatus('• local');
        return null;
    }
    prof = prof || getCurrentProfile();
    const force = Boolean(opts && opts.force);
    const silent = Boolean(opts && opts.silent);
    const now = Date.now();
    if (!force && lastFetchedProf === prof && (now - lastCloudFetchAt) < 3000) {
        return null;
    }
    lastFetchedProf = prof;
    lastCloudFetchAt = now;
    if (!silent) setSyncStatus('syncing...');
    try {
        const key = 'ise291_portal_user_' + prof;
        const res = await fetch(KV_BASE + encodeURIComponent(key), { cache: 'no-store' });
        if (!res.ok) {
            if (res.status === 404) {
                hasFetchedCloudOnce = true;
                const hasLocalBank = (typeof APP !== 'undefined' && APP.progress && Object.keys(APP.progress).length > 0);
                const hasLocalRuns = (typeof APP !== 'undefined' && APP.sim && Array.isArray(APP.sim.library) && APP.sim.library.length > 0);
                if (prof === 'full' || hasLocalBank || hasLocalRuns) {
                    scheduleCloudSync();
                }
            }
            setSyncStatus('• synced');
            return null;
        }
        const data = await res.json();
        hasFetchedCloudOnce = true;
        if (data && typeof data === 'object' && prof === getCurrentProfile()) {
            mergeCloudData(data, prof);
            setSyncStatus('• synced');
            return data;
        }
    } catch (e) {
        console.warn('Cloud sync fetch warning:', e);
        if (!silent) setSyncStatus('• offline');
    }
    return null;
}

function mergeCloudData(cloudData, prof) {
    if (!cloudData) return;
    if (typeof APP === 'undefined') return;
    const meta = ensureSyncMeta();
    const cm = (cloudData.meta && typeof cloudData.meta === 'object') ? cloudData.meta : {};
    const cDel = cm.del || {}, cBk = cm.bk || {}, cReset = Number(cm.resetAt) || 0;
    const cProg = (cloudData.progress && typeof cloudData.progress === 'object') ? cloudData.progress : {};
    let changed = false, localAhead = false;

    /* "reset all progress" made on another device */
    if (cReset > meta.resetAt) {
        meta.resetAt = cReset;
        for (const qid of Object.keys(APP.progress)) {
            if (entryTs(APP.progress[qid]) <= cReset) { delete APP.progress[qid]; changed = true; }
        }
    } else if (meta.resetAt > cReset) localAhead = true;

    /* attempts cleared on another device */
    for (const [qid, t] of Object.entries(cDel)) {
        const ts = Number(t) || 0;
        if (ts > (meta.del[qid] || 0)) meta.del[qid] = ts;
        if (APP.progress[qid] && entryTs(APP.progress[qid]) <= ts) { delete APP.progress[qid]; changed = true; }
    }
    for (const [qid, t] of Object.entries(meta.del)) { if ((Number(cDel[qid]) || 0) < t) { localAhead = true; break; } }

    /* answers */
    for (const [qid, p] of Object.entries(cProg)) {
        const incTs = entryTs(p);
        if (incTs <= meta.resetAt || incTs <= (meta.del[qid] || 0)) continue;
        const local = APP.progress[qid];
        if (!local || incTs > entryTs(local)) { APP.progress[qid] = p; changed = true; }
    }
    for (const [qid, p] of Object.entries(APP.progress)) {
        if (!cProg[qid] || entryTs(p) > entryTs(cProg[qid])) { localAhead = true; break; }
    }

    /* bookmarks (latest on/off wins) */
    for (const [qid, v] of Object.entries(cBk)) {
        const ts = Number(v && v[1]) || 0;
        const loc = meta.bk[qid];
        if (!loc || ts > (Number(loc[1]) || 0)) {
            meta.bk[qid] = [v[0] ? 1 : 0, ts];
            const on = Boolean(v[0]);
            if (on && !APP.bookmarks.has(qid)) { APP.bookmarks.add(qid); changed = true; }
            if (!on && APP.bookmarks.has(qid)) { APP.bookmarks.delete(qid); changed = true; }
        }
    }
    for (const [qid, v] of Object.entries(meta.bk)) {
        const c = cBk[qid];
        if (!c || (Number(v[1]) || 0) > (Number(c[1]) || 0)) { localAhead = true; break; }
    }
    if (Array.isArray(cloudData.bookmarks)) {   /* bookmarks saved before sync metadata existed */
        cloudData.bookmarks.forEach(bk => {
            if (!meta.bk[bk] && !APP.bookmarks.has(bk)) { APP.bookmarks.add(bk); changed = true; }
        });
    }

    /* theme */
    const lt = getLocalThemeState();
    const ct = cloudData.theme && typeof cloudData.theme === 'object' ? cloudData.theme : null;
    if (ct && ct.name && (Number(ct.ts) || 0) > lt.ts) {
        try {
            localStorage.setItem('ise291_theme', ct.name);
            localStorage.setItem('ise291_theme_ts', String(Number(ct.ts) || 0));
        } catch (e) {}
        if (typeof applyPortalTheme === 'function') applyPortalTheme(ct.name);
    } else if (lt.ts && (!ct || lt.ts > (Number(ct.ts) || 0))) localAhead = true;

    if (cloudData.simLibrary && Array.isArray(cloudData.simLibrary) && typeof mergeSimLibraries === 'function') {
        if (mergeSimLibraries(APP.sim.library, cloudData.simLibrary)) {
            if (typeof saveSimLibraryLocal === 'function') saveSimLibraryLocal(prof);
            if (typeof renderSimLibrary === 'function') renderSimLibrary();
        }
    }

    saveSyncMeta(prof);
    if (changed) {
        try {
            localStorage.setItem(getProfileProgressKey(prof), JSON.stringify(APP.progress));
            localStorage.setItem(getProfileBookmarksKey(prof), JSON.stringify(Array.from(APP.bookmarks)));
        } catch(e) {}
        if (typeof updateProgressStats === 'function') updateProgressStats();
        if (APP.currentTab === 'practice' && typeof renderPracticeView === 'function') {
            const y = window.scrollY;
            renderPracticeView();
            window.scrollTo(0, y);
        }
    }
    /* another device overwrote the cloud copy without this device's newer changes: send them again */
    if (localAhead && !cloudSyncInFlight && !cloudSyncTimeout) scheduleCloudSync();
}

function scheduleCloudSync() {
    hasLocalDirtyChanges = true;
    if (!isCloudSyncEnabled()) {
        setSyncStatus('• local');
        return;
    }
    if (cloudSyncTimeout) clearTimeout(cloudSyncTimeout);
    setSyncStatus('syncing...');
    cloudSyncTimeout = setTimeout(() => {
        cloudSyncTimeout = null;
        syncProfileToCloud();
    }, 300);
}

function buildCloudSyncPayload(prof) {
    return {
        profile: prof,
        progress: (typeof APP !== 'undefined' && APP.progress) ? APP.progress : {},
        bookmarks: (typeof APP !== 'undefined' && APP.bookmarks) ? Array.from(APP.bookmarks) : [],
        simLibrary: (typeof APP !== 'undefined' && APP.sim && Array.isArray(APP.sim.library)) ? APP.sim.library : [],
        meta: (typeof APP !== 'undefined' && APP.syncMeta) ? APP.syncMeta : { del: {}, bk: {}, resetAt: 0 },
        theme: getLocalThemeState(),
        totalQuestions: (typeof APP !== 'undefined' && APP.questions) ? APP.questions.length : 0,
        attempted: (typeof APP !== 'undefined' && APP.progress) ? Object.keys(APP.progress).length : 0,
        updatedAt: Date.now()
    };
}

async function syncProfileToCloud(opts) {
    if (!isCloudSyncEnabled()) {
        setSyncStatus('• local');
        return;
    }
    const prof = getCurrentProfile();
    const key = 'ise291_portal_user_' + prof;
    const isKeepalive = Boolean(opts && opts.keepalive);

    if (isKeepalive) {
        if (!hasFetchedCloudOnce && !hasLocalDirtyChanges) return;
        const bodyStr = JSON.stringify(buildCloudSyncPayload(prof));
        hasLocalDirtyChanges = false;
        try {
            fetch(KV_BASE + encodeURIComponent(key), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: bodyStr,
                keepalive: bodyStr.length < 60000
            }).catch(() => {});
        } catch (e) {}
        return;
    }

    if (cloudSyncInFlight) {
        cloudSyncPendingAfterFlight = true;
        return;
    }
    cloudSyncInFlight = true;
    try {
        try {
            const getRes = await fetch(KV_BASE + encodeURIComponent(key), { cache: 'no-store' });
            if (getRes && getRes.ok) {
                const remoteData = await getRes.json();
                hasFetchedCloudOnce = true;
                if (remoteData && typeof remoteData === 'object' && prof === getCurrentProfile()) {
                    mergeCloudData(remoteData, prof);
                }
            } else if (getRes && getRes.status === 404) {
                hasFetchedCloudOnce = true;
            }
        } catch (e) {}

        const payload = buildCloudSyncPayload(prof);
        await fetch(KV_BASE + encodeURIComponent(key), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        hasLocalDirtyChanges = false;
        lastFetchedProf = prof;
        lastCloudFetchAt = Date.now();
        setSyncStatus('• synced');
    } catch (e) {
        console.warn('Cloud sync POST error:', e);
        setSyncStatus('• saved local');
    } finally {
        cloudSyncInFlight = false;
        if (cloudSyncPendingAfterFlight) {
            cloudSyncPendingAfterFlight = false;
            syncProfileToCloud();
        }
    }
}

function openProfileSwitchModal() {
    const modal = document.getElementById('profileModalOverlay');
    if (!modal) return;
    const curProf = getCurrentProfile();
    document.querySelectorAll('.profile-option-card').forEach(c => {
        c.classList.remove('active');
    });
    const activeCard = document.getElementById('profCard-' + curProf);
    if (activeCard) activeCard.classList.add('active');
    const curEl = document.getElementById('profileModalCurrent');
    if (curEl) curEl.textContent = curProf;
    modal.classList.add('open');
}

function closeProfileSwitchModal(e) {
    if (e && e.target && e.target !== e.currentTarget) return;
    const modal = document.getElementById('profileModalOverlay');
    if (modal) modal.classList.remove('open');
}

function switchActiveProfile(newProf) {
    if (!['pass', 'pine', 'full'].includes(newProf)) return;
    persistSharedAuth(newProf);
    hasFetchedCloudOnce = false;
    hasLocalDirtyChanges = false;
    lastFetchedProf = '';
    lastCloudFetchAt = 0;

    const label = document.getElementById('activeProfileLabel');
    if (label) label.textContent = newProf;

    if (typeof APP !== 'undefined') {
        if (APP.sim && APP.sim.active) {
            clearInterval(APP.sim.timerInterval);
            APP.sim.active = false;
            APP.sim.paused = false;
            APP.sim.viewingLibrary = false;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;
        }
        const { progress, bookmarks } = loadLocalProfileData(newProf);
        APP.progress = progress;
        APP.bookmarks = bookmarks;
        APP.syncMeta = loadSyncMeta(newProf);
        if (typeof loadLocalSimLibrary === 'function') loadLocalSimLibrary(newProf);

        try {
            localStorage.setItem(getProfileProgressKey(newProf), JSON.stringify(APP.progress));
            localStorage.setItem(getProfileBookmarksKey(newProf), JSON.stringify(Array.from(APP.bookmarks)));
        } catch(e) {}

        if (typeof updateProgressStats === 'function') updateProgressStats();
        if (typeof applyFilters === 'function') applyFilters();
        if (typeof renderSimLibrary === 'function') renderSimLibrary();
        if (typeof updateSimTabBadge === 'function') updateSimTabBadge();
        if (APP.currentTab === 'practice' && typeof renderPracticeView === 'function') {
            renderPracticeView();
        }
    }

    closeProfileSwitchModal();
    fetchCloudProfileData(newProf, { force: true });
}

window.addEventListener('focus', () => {
    if (typeof fetchCloudProfileData === 'function') {
        fetchCloudProfileData(getCurrentProfile(), { silent: true });
    }
});
window.addEventListener('online', () => {
    if (typeof fetchCloudProfileData === 'function') {
        fetchCloudProfileData(getCurrentProfile(), { force: true, silent: true });
    }
});
window.addEventListener('message', (ev) => {
    const d = ev && ev.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === '261-frame-hide') {
        if (typeof handleSimEnterBackground === 'function') handleSimEnterBackground('frame');
        if (hasLocalDirtyChanges) {
            syncProfileToCloud({ keepalive: true });
        }
    } else if (d.type === '261-frame-show') {
        if (typeof handleSimReturnFromBackground === 'function') handleSimReturnFromBackground('frame');
        fetchCloudProfileData(getCurrentProfile(), { silent: true });
    }
});
window.addEventListener('storage', (ev) => {
    if (!ev || (ev.key !== 'term261_shared_auth' && ev.key !== 'coe202_portal_device_auth')) return;
    const nextVal = (ev.newValue || '').trim().toLowerCase();
    if (['pass', 'pine', 'full'].includes(nextVal) && nextVal !== getCurrentProfile()) {
        switchActiveProfile(nextVal);
    }
});
window.addEventListener('DOMContentLoaded', () => {
    /* always armed: the checks inside skip work while locked or offline */
    setInterval(() => {
        if (document.visibilityState === 'visible' && !cloudSyncInFlight && isCloudSyncEnabled()) {
            fetchCloudProfileData(getCurrentProfile(), { silent: true });
        }
    }, 3500);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && getStoredAuth()) fetchCloudProfileData(getCurrentProfile(), { force: true, silent: true });
    });
});
function syncFilterDrawerState(forceState) {
    const card = document.getElementById('fxCard');
    const btn = document.getElementById('btnToggleFilterDrawer');
    const lbl = document.getElementById('fxDrawerLabel');
    if (!card) return;
    let collapsed;
    if (typeof forceState === 'boolean') {
        collapsed = forceState;
    } else if (card.dataset.userToggled === '1') {
        collapsed = card.classList.contains('filters-collapsed');
    } else {
        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 640;
        const activeTotalSecs = (typeof getActiveExamSections === 'function') ? getActiveExamSections().length : ALL_EXAM_SECTIONS.length;
        const secAll = typeof APP !== 'undefined' && APP.selectedSections && APP.selectedSections.size === activeTotalSecs;
        const termAll = typeof APP !== 'undefined' && APP.selectedTerms && APP.selectedTerms.size === ALL_EXAM_TERMS.length;
        collapsed = isMobile && secAll && termAll;
    }
    card.classList.toggle('filters-collapsed', collapsed);
    if (btn) btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    if (lbl && typeof APP !== 'undefined') {
        const activeTotalSecs = (typeof getActiveExamSections === 'function') ? getActiveExamSections().length : ALL_EXAM_SECTIONS.length;
        const sN = APP.selectedSections ? APP.selectedSections.size : activeTotalSecs;
        const tN = APP.selectedTerms ? APP.selectedTerms.size : ALL_EXAM_TERMS.length;
        lbl.textContent = collapsed ? `Filters (${sN}/${activeTotalSecs} · ${tN}/${ALL_EXAM_TERMS.length})` : 'Hide Filters';
    }
}

function toggleFilterDrawer() {
    const card = document.getElementById('fxCard');
    if (!card) return;
    card.dataset.userToggled = '1';
    syncFilterDrawerState(!card.classList.contains('filters-collapsed'));
    if (typeof invalidateScrollProgress === 'function') invalidateScrollProgress();
}

let examBankInitialized = false;

function initExamBank() {
    if (!examBankInitialized) {
        initData();
        renderPracticeView();
        syncFilterDrawerState();
        examBankInitialized = true;
    }
}


/* Global State */
        const APP = {
            questions: [],
            filtered: [],
            term: 'ALL',
            section: 'ALL',
            qType: 'ALL',
            activeConcept: null,
            lastConcept: null,
            status: 'ALL',
            search: '',
            page: 1,
            pageSize: 25,
            progress: {}, // { [id]: { selected: 'A'|'DONE', correct: true/false } }
            bookmarks: new Set(),
            revealedAnswers: new Set(),
            showAllAnswers: false,
            
            // Simulator State
            sim: {
                active: false,
                sessionId: null,
                paused: false,
                viewingLibrary: false,
                pauseReason: null,
                pauseAwaySeconds: 0,
                autoPauseAway: true,
                title: '',
                mode: 'custom',
                term: null,
                formatCount: 30,
                durationMinutes: 45,
                status: 'ALL',
                qType: 'ALL',
                selectedSections: null,
                selectedTerms: null,
                shuffle: true,
                timerInterval: null,
                remainingSeconds: 0,
                totalSeconds: 0,
                elapsedSeconds: 0,
                lastTickMs: 0,
                lastSavedElapsed: 0,
                hiddenAt: null,
                hiddenRemainingSeconds: null,
                hiddenElapsedSeconds: null,
                startTime: 0,
                questions: [],
                currentIndex: 0,
                answers: {}, // { [index]: 'A' }
                flags: new Set(),
                library: [],
                libTab: 'runs'
            }
        };

        /* ========================================================
           EXAM PAPER HELPERS (display-style math, letters, theme)
           ======================================================== */
        const CHOICE_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
        const PAPER_THEME_KEY = 'ise291_theme';
        // Alternation order matters: $$block$$ | escaped $\{f(x, y) \mid (x, y) \in D\}$ | inline $...$ (may contain \$ inside)
        const PAPER_MATH_RE = /(\$\$[\s\S]*?\$\$)|(\\\$)|\$((?:\\[\s\S]|[^$\\])+)\$/g;
        const PAPER_STYLE_RE = /\\(?:displaystyle|textstyle)(?![A-Za-z])/;

        function paperMathReplace(match, block, escaped, inline) {
            if (block !== undefined || escaped !== undefined) return match;
            return PAPER_STYLE_RE.test(inline) ? match : '$\\displaystyle ' + inline + '$';
        }

        /* LaTeX-PDF look: inline $...$ becomes display-style (stacked fractions); $$...$$ untouched */
        
        function formatQuestionStem(stem) {
            if (!stem) return '';
            if (/<(?:p|div|pre|table|figure|ul|ol)\b/i.test(stem)) {
                return stem;
            }
            let text = stem;
            text = text.replace(/([:?])\s*(\([I|V|X]+\)|[I|V|X]+\.)\s+/g, '$1\n$2 ');
            text = text.replace(/\s+(\([I|V|X]+\)|(?:I|II|III|IV|V|VI)\.)\s+/g, '\n$1 ');
            text = text.replace(/\n\s*(\n)+/g, '\n');

            const lines = text.split('\n');
            if (lines.length <= 1) return text;

            return lines.map((line, idx) => {
                const trimmed = line.trim();
                if (/^(\([I|V|X]+\)|(?:I|II|III|IV|V|VI)\.)/.test(trimmed)) {
                    return `<div class="q-stem-item">${trimmed}</div>`;
                }
                return (idx > 0 ? `<div class="q-stem-line">${trimmed}</div>` : `<div>${trimmed}</div>`);
            }).join('');
        }

        function paperMath(text) {
            const src = ensureMathDelimiters(text);
            if (src.indexOf('$') === -1) return src;
            // Skip KaTeX auto-delimiter transformation inside <code> and <pre> blocks (e.g., Verilog $display / $finish)
            if (/<(?:pre|code)\b/i.test(src)) {
                return src.replace(/(<(?:pre|code)\b[\s\S]*?<\/(?:pre|code)>)|([^<]+)/gi, (full, codeBlk, txt) => {
                    if (codeBlk) return codeBlk;
                    return txt.indexOf('$') === -1 ? txt : txt.replace(PAPER_MATH_RE, paperMathReplace);
                });
            }
            return src.replace(PAPER_MATH_RE, paperMathReplace);
        }

        

        /* Initialize from LocalStorage and Bank Data */
        function initPaperTheme() {
    if (typeof applyPortalTheme === 'function') {
        applyPortalTheme(document.documentElement.getAttribute('data-theme') || 'light');
    }
}

        window.addEventListener('DOMContentLoaded', () => {
            initPaperTheme();
            initExamBank();
            const tabParam = (new URLSearchParams(window.location.search).get('tab') || '').toLowerCase();
            if (['practice', 'simulator', 'mock', 'print'].includes(tabParam)) switchBankTab(tabParam === 'mock' ? 'simulator' : tabParam);
        });

        function initData() {
            APP.questions = (window.ISE_BANK && window.ISE_BANK.all_questions) || [];
            if (!APP.questions.length) console.error('ISE_BANK data not loaded');
            const badge = document.getElementById('bankCountBadge');
            if (badge && APP.questions.length) badge.textContent = `${APP.questions.length} Qs`;

            const prof = getCurrentProfile();
            const profLabel = document.getElementById('activeProfileLabel');
            if (profLabel) profLabel.textContent = prof;

            // Load local profile data
            migrateLegacyIseProgress(prof);
            const { progress, bookmarks } = loadLocalProfileData(prof);
            APP.progress = progress;
            APP.bookmarks = bookmarks;
            APP.syncMeta = loadSyncMeta(prof);
            if (typeof loadSimAutoPausePref === 'function') loadSimAutoPausePref();
            if (typeof loadLocalSimLibrary === 'function') loadLocalSimLibrary(prof);

            // Restore saved filter state from localStorage BEFORE applying filters
            initFilterState();

            // Apply initial filtering
            applyFilters();
            updateProgressStats();
            if (typeof renderSimFilterUI === 'function') renderSimFilterUI();
            if (typeof renderSimLibrary === 'function') renderSimLibrary();
            if (typeof updateSimTabBadge === 'function') updateSimTabBadge();

            // Asynchronously pull cloud data
            fetchCloudProfileData(prof);
        }

        /* Mode Tab Navigation */
        function switchBankTab(tabKey) {
            APP.currentTab = tabKey;
            document.querySelectorAll('.mode-tab-button').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.bank-view-panel').forEach(panel => {
                panel.classList.remove('active');
                panel.style.display = 'none';
            });

            if (tabKey === 'practice') {
                const btn = document.getElementById('tabPractice');
                const view = document.getElementById('viewPractice');
                if (btn) btn.classList.add('active');
                if (view) {
                    view.classList.add('active');
                    view.style.display = 'block';
                }
                if (typeof applyFilters === 'function') {
                    applyFilters();
                } else {
                    renderPracticeView();
                }
            } else if (tabKey === 'simulator') {
                const btn = document.getElementById('tabSimulator');
                const view = document.getElementById('viewSimulator');
                if (btn) btn.classList.add('active');
                if (view) {
                    view.classList.add('active');
                    view.style.display = 'block';
                }
                if (typeof APP !== 'undefined' && APP.sim && APP.sim.active && !APP.sim.viewingLibrary) {
                    showSimScreen('active');
                    updateSimPauseUI();
                    updateSimTimerDisplay();
                } else {
                    showSimScreen('setup');
                    if (typeof renderSimFilterUI === 'function') renderSimFilterUI();
                    if (typeof renderSimLibrary === 'function') renderSimLibrary();
                }
            } else if (tabKey === 'print') {
                const btn = document.getElementById('tabPrint');
                const view = document.getElementById('viewPrint');
                if (btn) btn.classList.add('active');
                if (view) {
                    view.classList.add('active');
                    view.style.display = 'block';
                }
                generatePrintLayout();
            }
            if (typeof invalidateScrollProgress === 'function') invalidateScrollProgress();
        }

        /* ========================================================
           PRACTICE MODE: EXTENSIVE MULTI-FILTERING & RENDERING
           ======================================================== */
        const ISE_META = window.ISE_BANK || { terms: [], sections: [], topics: {}, concepts: [] };
        const ALL_EXAM_TERMS = ISE_META.terms.slice();
        const ALL_EXAM_SECTIONS = ISE_META.sections.slice();

        function saveFilterState() {
            try {
                const pageSelectEl = document.getElementById('pageSizeSelect');
                const pageSizeSetting = pageSelectEl ? pageSelectEl.value : (APP.pageSizeSetting || (APP.pageSize >= 200 ? 'ALL' : APP.pageSize) || '25');
                const state = {
                    selectedTerms: Array.from(APP.selectedTerms || []),
                    selectedSections: Array.from(APP.selectedSections || []),
                    activeConcept: APP.activeConcept || null,
                    status: APP.status || 'ALL',
                    qType: APP.qType || 'ALL',
                    search: APP.search || '',
                    pageSizeSetting: pageSizeSetting,
                    pageSize: APP.pageSize || 25,
                    page: APP.page || 1
                };
                localStorage.setItem('ise291_filters', JSON.stringify(state));
            } catch(e) {}
        }

        function getActiveExamSections() {
            const counts = (typeof getBankCounts === 'function') ? getBankCounts().sec : {};
            const active = ALL_EXAM_SECTIONS.filter(s => (counts[s.sec] || 0) > 0);
            return active.length > 0 ? active : ALL_EXAM_SECTIONS;
        }

        function initFilterState() {
            const activeSecs = getActiveExamSections();
            const activeSecSet = new Set(activeSecs.map(s => s.sec));
            try {
                const raw = localStorage.getItem('ise291_filters');
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed.selectedTerms) && parsed.selectedTerms.length > 0) {
                        const validTerms = parsed.selectedTerms.filter(t => ALL_EXAM_TERMS.includes(t));
                        if (validTerms.length > 0) APP.selectedTerms = new Set(validTerms);
                    }
                    if (Array.isArray(parsed.selectedSections) && parsed.selectedSections.length > 0) {
                        const validSecs = parsed.selectedSections.filter(s => activeSecSet.has(s));
                        if (validSecs.length > 0) APP.selectedSections = new Set(validSecs);
                    }
                    if (parsed.activeConcept && parsed.activeConcept.id) {
                        const cEntry = getConceptIndex().byId[parsed.activeConcept.id];
                        if (cEntry && cEntry.count > 0) {
                            APP.activeConcept = { id: cEntry.id, label: cEntry.label, sec: cEntry.sec, vid: cEntry.vid };
                            APP.lastConcept = APP.activeConcept;
                        }
                    }
                    if (parsed.status && ['ALL', 'UNATTEMPTED', 'BOOKMARKED', 'CORRECT', 'INCORRECT'].includes(parsed.status)) {
                        APP.status = parsed.status;
                    }
                    if (parsed.qType && ['ALL', 'mcq', 'written'].includes(parsed.qType)) {
                        APP.qType = parsed.qType;
                    }
                    if (typeof parsed.search === 'string') {
                        APP.search = parsed.search;
                    }
                    if (parsed.pageSizeSetting) {
                        APP.pageSizeSetting = parsed.pageSizeSetting;
                        APP.pageSize = parsed.pageSizeSetting === 'ALL' ? (APP.questions.length || 25) : parseInt(parsed.pageSizeSetting, 10);
                    } else if (parsed.pageSize) {
                        APP.pageSize = parsed.pageSize;
                    }
                    if (parsed.page && Number.isInteger(parsed.page) && parsed.page > 0) {
                        APP.page = parsed.page;
                    }
                }
            } catch(e) {}

            if (!APP.selectedTerms || APP.selectedTerms.size === 0) APP.selectedTerms = new Set(ALL_EXAM_TERMS);
            if (!APP.selectedSections || APP.selectedSections.size === 0) APP.selectedSections = new Set(activeSecSet);
            if (!APP.status) APP.status = 'ALL';
            if (!APP.qType) APP.qType = 'ALL';
            if (!APP.search) APP.search = '';

            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = APP.search;

            const pageSelect = document.getElementById('pageSizeSelect');
            if (pageSelect) {
                pageSelect.value = APP.pageSizeSetting || (APP.pageSize >= 200 ? 'ALL' : (APP.pageSize || 25));
            }

            document.querySelectorAll('.status-pill-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.status === APP.status);
            });
            document.querySelectorAll('.type-pill-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.qtype === APP.qType);
            });

            renderSectionChips();
            renderConceptChips();
            renderTermChips();
        }

        const ISE_SHORT_TOPICS = { 6: 'EDA', 7: 'Regression', 8: 'Classification', 9: 'Clustering' };
        const SECTION_GROUPS = Object.keys(ISE_META.topics).map(t => ({ ch: 'T' + t, label: `Topic ${t} · ${ISE_SHORT_TOPICS[t] || ISE_META.topics[t]}` }));
        const TERM_GROUPS = [{ key: 'booklet', label: 'Practice booklet', terms: ALL_EXAM_TERMS.slice() }];

        // Question counts per section/term, cached until the bank array changes
        let bankCountsCache = null;
        function getBankCounts() {
            const qs = APP.questions || [];
            if (bankCountsCache && bankCountsCache.ref === qs && bankCountsCache.len === qs.length) return bankCountsCache;
            const sec = {};
            const term = {};
            for (const q of qs) {
                sec[q.section] = (sec[q.section] || 0) + 1;
                term[q.term] = (term[q.term] || 0) + 1;
            }
            bankCountsCache = { ref: qs, len: qs.length, sec, term };
            return bankCountsCache;
        }

        function groupStateClass(activeCount, total) {
            if (activeCount === total) return 'is-full';
            return activeCount > 0 ? 'is-partial' : '';
        }

        function buildFilterRow(label, total, state, isFull, groupOnclick, chipsHtml) {
            return `<div class="fx-row">` +
                `<button type="button" class="fx-group ${state}" aria-pressed="${isFull}" onclick="${groupOnclick}" title="Toggle ${label}">` +
                    `<span class="fx-check" aria-hidden="true"></span><span>${label}</span><span class="fx-group-n">${total}</span>` +
                `</button>` +
                `<div class="fx-chips">${chipsHtml}</div>` +
            `</div>`;
        }

        function renderSectionChips() {
            const container = document.getElementById('sectionsChipsContainer');
            if (!container) return;
            const counts = getBankCounts().sec;

            let html = '';
            for (const g of SECTION_GROUPS) {
                const secs = ALL_EXAM_SECTIONS.filter(s => s.ch === g.ch && (counts[s.sec] || 0) > 0);
                if (!secs.length) continue;
                let total = 0;
                let active = 0;
                let chips = '';
                for (const s of secs) {
                    const n = counts[s.sec] || 0;
                    const on = APP.selectedSections.has(s.sec);
                    total += n;
                    if (on) active++;
                    const name = s.title.slice(s.title.indexOf(' ') + 1);
                    chips += `<button type="button" class="filter-chip${on ? ' active' : ''}" data-sec="${s.sec}" aria-pressed="${on}" onclick="toggleSectionChip('${s.sec}', event)" title="Section ${s.sec} · ${n} questions">` +
                        `<span class="chip-code">${s.sec}</span><span class="chip-name">${name}</span><span class="chip-sub">${n}</span></button>`;
                }
                html += buildFilterRow(g.label, total, groupStateClass(active, secs.length), active === secs.length, `toggleChapterMulti('${g.ch}', event)`, chips);
            }

            container.innerHTML = html;
            updateSectionsBadge();
            if (typeof renderConceptChips === 'function') renderConceptChips();
        }

        function renderConceptChips() {
            const block = document.getElementById('conceptsFilterBlock');
            const container = document.getElementById('conceptsChipsContainer');
            const badge = document.getElementById('conceptsSelectedBadge');
            const allBtn = document.getElementById('presetConceptAll');
            if (!block || !container) return;

            const activeSec = (APP.selectedSections && APP.selectedSections.size === 1)
                ? Array.from(APP.selectedSections)[0]
                : (APP.activeConcept ? APP.activeConcept.sec : null);

            const idx = getConceptIndex();
            const list = activeSec ? (idx.bySec[activeSec] || []) : [];
            if (!activeSec || !list.length) {
                block.style.display = 'none';
                container.innerHTML = '';
                return;
            }

            block.style.display = 'block';
            let html = '';
            for (const c of list) {
                const on = Boolean(APP.activeConcept && APP.activeConcept.id === c.id);
                const chipName = c.shortLabel.length > 42 ? (c.shortLabel.slice(0, 40).trim() + '\u2026') : c.shortLabel;
                html += `<button type="button" class="filter-chip${on ? ' active' : ''}" data-concept="${escConceptHtml(c.id)}" aria-pressed="${on}" onclick="selectConceptChip('${escConceptHtml(c.id)}')" title="${escConceptHtml(c.label)} · ${c.count} questions">` +
                    `<span class="chip-name">${escConceptHtml(chipName)}</span><span class="chip-sub">${c.count}</span></button>`;
            }
            container.innerHTML = html;
            if (typeof renderMathOnElement === 'function') renderMathOnElement(container);
            if (badge) badge.textContent = APP.activeConcept ? '1/' + list.length : 'All (' + list.length + ')';
            if (allBtn) allBtn.classList.toggle('active', !APP.activeConcept);
        }

        function renderConceptBanner() {
            const banner = document.getElementById('conceptFilterBanner');
            if (!banner) return;
            if (!APP.activeConcept || !APP.activeConcept.id) {
                banner.style.display = 'none';
                banner.innerHTML = '';
                return;
            }
            const c = APP.activeConcept;
            const n = APP.filtered ? APP.filtered.length : 0;
            const sec = c.sec || 'Section';
            banner.style.display = 'flex';
            banner.innerHTML =
                `<div class="concept-banner-info">` +
                    `<span class="concept-banner-eyebrow">Filtered by Concept &bull; ${escConceptHtml(sec)}</span>` +
                    `<span class="concept-banner-title">${escConceptHtml(c.label)}</span>` +
                    `<span class="concept-banner-meta">${n} matching exam ${n === 1 ? 'question' : 'questions'}</span>` +
                `</div>` +
                `<div class="concept-banner-actions">` +
                    `<button type="button" class="concept-banner-btn" onclick="clearConceptFilter(true)">All ${escConceptHtml(sec)} Qs</button>` +
                    `<button type="button" class="concept-banner-btn concept-banner-close" onclick="clearConceptFilter(true)" aria-label="Clear concept filter" title="Clear concept filter">&times;</button>` +
                `</div>`;
            if (typeof renderMathOnElement === 'function') renderMathOnElement(banner);
        }

        function updateSectionsBadge() {
            const activeSecs = getActiveExamSections();
            const count = APP.selectedSections ? Array.from(APP.selectedSections).filter(s => activeSecs.some(x => x.sec === s)).length : 0;
            const total = activeSecs.length;
            const badge = document.getElementById('sectionsSelectedBadge');
            if (badge) badge.textContent = `${count}/${total}`;
            const allBtn = document.getElementById('presetSecAll');
            if (allBtn) allBtn.classList.toggle('active', count === total);
            if (typeof syncFilterDrawerState === 'function') syncFilterDrawerState();
        }

        function toggleChapterMulti(chap, e) {
            const activeSecs = getActiveExamSections();
            const chapSecs = activeSecs.filter(s => s.ch === chap).map(s => s.sec);
            const allSelected = APP.selectedSections.size === activeSecs.length;
            const multiKey = e && (e.shiftKey || e.ctrlKey || e.metaKey);

            if (allSelected && !multiKey) {
                // Everything selected: isolate this chapter
                APP.selectedSections = new Set(chapSecs);
            } else if (chapSecs.every(sec => APP.selectedSections.has(sec))) {
                chapSecs.forEach(sec => APP.selectedSections.delete(sec));
            } else {
                chapSecs.forEach(sec => APP.selectedSections.add(sec));
            }

            APP.activeConcept = null;
            APP.page = 1;
            renderSectionChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function toggleSectionChip(sec, e) {
            const activeSecs = getActiveExamSections();
            if (APP.selectedSections.size === activeSecs.length && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
                APP.selectedSections = new Set([sec]);
            } else {
                if (APP.selectedSections.has(sec)) {
                    APP.selectedSections.delete(sec);
                } else {
                    APP.selectedSections.add(sec);
                }
            }

            APP.activeConcept = null;
            APP.page = 1;
            renderSectionChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function setSectionPreset(presetKey) {
            if (presetKey === 'ALL') {
                APP.selectedSections = new Set(getActiveExamSections().map(s => s.sec));
            } else if (presetKey === 'CLEAR') {
                APP.selectedSections = new Set();
            }

            APP.activeConcept = null;
            APP.page = 1;
            renderSectionChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function renderTermChips() {
            const grid = document.getElementById('termsChipsGrid');
            if (!grid) return;
            const counts = getBankCounts().term;

            let html = '';
            for (const g of TERM_GROUPS) {
                let total = 0;
                let active = 0;
                let chips = '';
                for (const term of g.terms) {
                    const n = counts[term] || 0;
                    const on = APP.selectedTerms.has(term);
                    total += n;
                    if (on) active++;
                    const label = formatSimTermLabel(term);
                    chips += `<button type="button" class="filter-chip${on ? ' active' : ''}" id="chipTerm_${term}" data-term="${term}" aria-pressed="${on}" onclick="toggleTermChip('${term}', event)" title="${label} · ${n} questions">` +
                        `<span class="chip-code">${term}</span><span class="chip-name">${label}</span><span class="chip-sub">${n}</span></button>`;
                }
                html += buildFilterRow(g.label, total, groupStateClass(active, g.terms.length), active === g.terms.length, `toggleTermGroup('${g.key}', event)`, chips);
            }

            grid.innerHTML = html;
            updateTermsBadge();
        }

        function updateTermsBadge() {
            const count = APP.selectedTerms.size;
            const total = ALL_EXAM_TERMS.length;
            const badge = document.getElementById('termsSelectedBadge');
            if (badge) badge.textContent = `${count}/${total}`;
            const allBtn = document.getElementById('presetTermAll');
            if (allBtn) allBtn.classList.toggle('active', count === total);
        }

        function toggleTermGroup(key, e) {
            const group = TERM_GROUPS.find(g => g.key === key);
            if (!group) return;
            const allSelected = APP.selectedTerms.size === ALL_EXAM_TERMS.length;
            const multiKey = e && (e.shiftKey || e.ctrlKey || e.metaKey);

            if (allSelected && !multiKey) {
                // Everything selected: isolate this group
                APP.selectedTerms = new Set(group.terms);
            } else if (group.terms.every(t => APP.selectedTerms.has(t))) {
                group.terms.forEach(t => APP.selectedTerms.delete(t));
            } else {
                group.terms.forEach(t => APP.selectedTerms.add(t));
            }

            APP.page = 1;
            renderTermChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function toggleTermChip(term, e) {
            if (APP.selectedTerms.size === ALL_EXAM_TERMS.length && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
                APP.selectedTerms = new Set([term]);
            } else {
                if (APP.selectedTerms.has(term)) {
                    APP.selectedTerms.delete(term);
                } else {
                    APP.selectedTerms.add(term);
                }
            }

            APP.page = 1;
            renderTermChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function setTermPreset(presetKey) {
            if (presetKey === 'ALL') {
                APP.selectedTerms = new Set(ALL_EXAM_TERMS);
            } else if (presetKey === 'CLEAR') {
                APP.selectedTerms = new Set();
            }

            APP.page = 1;
            renderTermChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function setStatusFilter(status) {
            APP.status = status;
            APP.page = 1;
            document.querySelectorAll('.status-pill-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.status === status);
            });
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        function setTypeFilter(qType) {
            APP.qType = qType || 'ALL';
            APP.page = 1;
            document.querySelectorAll('.type-pill-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.qtype === APP.qType);
            });
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        let searchDebounce = null;
        function handleSearchInput() {
            clearTimeout(searchDebounce);
            searchDebounce = setTimeout(() => {
                APP.search = document.getElementById('searchInput').value.trim().toLowerCase();
                APP.page = 1;
                applyFilters();
                saveFilterState();
                renderPracticeView();
            }, 180);
        }

        function changePageSize() {
            const val = document.getElementById('pageSizeSelect').value;
            APP.pageSizeSetting = val;
            APP.pageSize = val === 'ALL' ? (APP.filtered ? APP.filtered.length : APP.questions.length) || 25 : parseInt(val, 10);
            APP.page = 1;
            saveFilterState();
            renderPracticeView();
        }

        function resetAllFilters() {
            const activeSecs = getActiveExamSections();
            APP.selectedSections = new Set(activeSecs.map(s => s.sec));
            APP.selectedTerms = new Set(ALL_EXAM_TERMS);
            APP.activeConcept = null;
            APP.status = 'ALL';
            APP.qType = 'ALL';
            APP.search = '';

            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = '';

            document.querySelectorAll('.status-pill-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.status === 'ALL');
            });
            document.querySelectorAll('.type-pill-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.qtype === 'ALL');
            });

            APP.practiceShuffleOrder = null;
            const shufBtn = document.getElementById('btnShufflePractice');
            if (shufBtn) {
                shufBtn.classList.remove('active');
                shufBtn.innerHTML = uiIcon('shuffle') + 'Shuffle';
            }

            APP.page = 1;
            renderSectionChips();
            renderTermChips();
            applyFilters();
            saveFilterState();
            renderPracticeView();
        }

        let practiceShuffleToastTimer = null;

        function shufflePracticeQuestions() {
            if (!APP.filtered || APP.filtered.length < 2) return;
            const prevFirstId = APP.filtered[0].id;
            let shuffled = shuffleKeepingGroups([...APP.filtered]);
            for (let tries = 0; tries < 5 && shuffled[0].id === prevFirstId; tries++) {
                shuffled = shuffleKeepingGroups([...APP.filtered]);
            }
            APP.filtered = shuffled;
            APP.practiceShuffleOrder = new Map(shuffled.map((q, i) => [q.id, i]));
            APP.page = 1;
            renderPracticeView();

            const btn = document.getElementById('btnShufflePractice');
            if (btn) {
                btn.classList.add('active');
                btn.innerHTML = uiIcon('shuffle') + 'Shuffled';
                clearTimeout(practiceShuffleToastTimer);
                practiceShuffleToastTimer = setTimeout(() => {
                    btn.innerHTML = uiIcon('shuffle') + 'Shuffle';
                }, 1200);
            }
        }

        function applyFilters() {
            const activeSecs = getActiveExamSections();
            if (!APP.selectedTerms) APP.selectedTerms = new Set(ALL_EXAM_TERMS);
            if (!APP.selectedSections) APP.selectedSections = new Set(activeSecs.map(s => s.sec));

            APP.filtered = APP.questions.filter(q => {
                // 1. Multi-Term Filter
                if (!APP.selectedTerms.has(q.term)) return false;

                // 2. Multi-Section Filter
                if (!APP.selectedSections.has(q.section)) return false;

                // 2b. Concept Filter
                if (APP.activeConcept && APP.activeConcept.id) {
                    if (!Array.isArray(q.conceptIds) || !q.conceptIds.includes(APP.activeConcept.id)) return false;
                }

                // 2c. Question Type Filter
                if (APP.qType && APP.qType !== 'ALL') {
                    const qt = (q.type || (Array.isArray(q.choices) && q.choices.length ? 'mcq' : 'written'));
                    if (qt !== APP.qType) return false;
                }

                // 3. Status Filter
                const qProg = APP.progress[q.id];
                const isBookmarked = APP.bookmarks.has(q.id);

                if (APP.status === 'UNATTEMPTED' && qProg) return false;
                if (APP.status === 'BOOKMARKED' && !isBookmarked) return false;
                if (APP.status === 'CORRECT' && (!qProg || !qProg.correct)) return false;
                if (APP.status === 'INCORRECT' && (!qProg || qProg.correct)) return false;

                // 4. Search Filter
                if (APP.search) {
                    const s = APP.search;
                    const plainQ = (q.question || '').replace(/<[^>]+>/g, ' ').toLowerCase();
                    const matchQ = plainQ.includes(s);
                    const matchTopic = (q.topic || '').toLowerCase().includes(s);
                    const matchId = q.id.toLowerCase().includes(s);
                    const matchTerm = q.term.toLowerCase().includes(s);
                    const matchSec = q.section.toLowerCase().includes(s);
                    const matchChoices = (q.choices || []).some(c => String(c || '').replace(/<[^>]+>/g, ' ').toLowerCase().includes(s));
                    if (!matchQ && !matchTopic && !matchId && !matchTerm && !matchSec && !matchChoices) return false;
                }

                return true;
            });

            if (APP.practiceShuffleOrder && APP.practiceShuffleOrder.size) {
                const order = APP.practiceShuffleOrder;
                APP.filtered.sort((a, b) => (order.has(a.id) ? order.get(a.id) : 1e9) - (order.has(b.id) ? order.get(b.id) : 1e9));
                APP.filtered = regroupInOrder(APP.filtered);
            }

            const countEl = document.getElementById('filterStatsCount');
            if (countEl) {
                countEl.textContent = `${APP.filtered.length} of ${APP.questions.length} questions`;
            }

            const summaryEl = document.getElementById('filterTagsSummary');
            const resetBtn = document.getElementById('btnClearAllFilters');
            const isFiltered = (
                APP.selectedTerms.size !== ALL_EXAM_TERMS.length ||
                APP.selectedSections.size !== activeSecs.length ||
                Boolean(APP.activeConcept && APP.activeConcept.id) ||
                APP.status !== 'ALL' ||
                (APP.qType && APP.qType !== 'ALL') ||
                Boolean(APP.search)
            );

            if (summaryEl) {
                if (isFiltered) {
                    const tags = [];
                    const sc = APP.selectedSections.size;
                    const tc = APP.selectedTerms.size;
                    if (sc !== activeSecs.length) tags.push(`${sc} section${sc === 1 ? '' : 's'}`);
                    if (APP.activeConcept && APP.activeConcept.label) {
                        const shortC = APP.activeConcept.label.replace(/^\d+\.\s*/, '');
                        tags.push(`Concept: ${shortC.length > 32 ? shortC.slice(0, 30).trim() + '\u2026' : shortC}`);
                    }
                    if (tc !== ALL_EXAM_TERMS.length) tags.push(`${tc} exam${tc === 1 ? '' : 's'}`);
                    if (APP.qType && APP.qType !== 'ALL') tags.push(APP.qType === 'mcq' ? 'MCQ' : 'Written');
                    if (APP.status !== 'ALL') tags.push(APP.status.charAt(0) + APP.status.slice(1).toLowerCase());
                    if (APP.search) tags.push(`“${APP.search}”`);
                    summaryEl.textContent = tags.join(' · ');
                } else {
                    summaryEl.textContent = '';
                }
            }

            if (resetBtn) {
                resetBtn.style.display = isFiltered ? 'inline-block' : 'none';
            }
            if (typeof renderConceptBanner === 'function') renderConceptBanner();
        }

        function getQuestionType(q) {
            return (q && (q.type === 'written' || !Array.isArray(q.choices) || q.choices.length === 0)) ? 'written' : 'mcq';
        }

        function formatPtsBadge(pts) {
            const val = Number(pts);
            if (!val || isNaN(val)) return '';
            const numStr = Number.isInteger(val) ? String(val) : String(val);
            return `[${numStr} ${val === 1 ? 'pt' : 'pts'}]`;
        }

        function toggleQuestionAnswer(qid) {
            const q = APP.questions.find(item => item.id === qid);
            if (!q) return;
            if (APP.revealedAnswers.has(qid)) {
                APP.revealedAnswers.delete(qid);
            } else {
                APP.revealedAnswers.add(qid);
            }
            renderPracticeView();
        }

        function toggleAllExamAnswers() {
            const btn = document.getElementById('btnToggleAllAnswers');
            APP.showAllAnswers = !APP.showAllAnswers;
            if (APP.showAllAnswers) {
                (APP.filtered || []).forEach(q => APP.revealedAnswers.add(q.id));
                if (btn) {
                    btn.classList.add('active');
                    btn.innerHTML = uiIcon('eyeoff') + 'Hide All Answers';
                }
            } else {
                APP.revealedAnswers.clear();
                if (btn) {
                    btn.classList.remove('active');
                    btn.innerHTML = uiIcon('eye') + 'Show All Answers';
                }
            }
            renderPracticeView();
        }

        function toggleWrittenDone(qid) {
            const q = APP.questions.find(item => item.id === qid);
            if (!q) return;
            if (APP.progress[qid] && APP.progress[qid].correct) {
                delete APP.progress[qid];
                noteProgressDeleted(qid);
            } else {
                APP.progress[qid] = { selected: 'DONE', correct: true, timestamp: Date.now() };
            }
            try {
                localStorage.setItem(getProfileProgressKey(), JSON.stringify(APP.progress));
            } catch(e) {}
            updateProgressStats();
            scheduleCloudSync();
            renderPracticeView();
        }

        function printExamBank(mode) {
            const printMode = (mode === 'key') ? 'key' : 'unsolved';
            if (!APP.filtered || APP.filtered.length === 0) {
                alert('No questions match your current filters to print.');
                return;
            }
            const prevPage = APP.page;
            const prevSize = APP.pageSize;
            const prevRevealed = new Set(APP.revealedAnswers);

            document.body.classList.add('is-printing-exambank');
            document.body.dataset.printMode = printMode;

            APP.page = 1;
            APP.pageSize = Math.max(APP.filtered.length, 1);
            if (printMode === 'key') {
                APP.filtered.forEach(q => APP.revealedAnswers.add(q.id));
            } else {
                APP.revealedAnswers.clear();
            }
            renderPracticeView();

            const cleanup = () => {
                document.body.classList.remove('is-printing-exambank');
                delete document.body.dataset.printMode;
                APP.page = prevPage;
                APP.pageSize = prevSize;
                APP.revealedAnswers = prevRevealed;
                renderPracticeView();
            };

            window.addEventListener('afterprint', cleanup, { once: true });
            setTimeout(() => {
                window.print();
            }, 60);
        }

        function renderPracticeView() {
            const container = document.getElementById('questionsContainer');
            if (!container) return;

            if (APP.filtered.length === 0) {
                container.innerHTML = `
                    <div class="paper-empty">
                        <h3>No questions match your filter criteria</h3>
                        <p>Try clearing search keywords or selecting "All Terms" / "All Sections".</p>
                    </div>
                `;
                renderPagination(0);
                if (typeof invalidateScrollProgress === 'function') invalidateScrollProgress();
                return;
            }

            const totalPages = Math.ceil(APP.filtered.length / APP.pageSize) || 1;
            if (APP.page > totalPages) APP.page = totalPages;

            const startIndex = (APP.page - 1) * APP.pageSize;
            const pageQuestions = APP.filtered.slice(startIndex, startIndex + APP.pageSize);

            const firstTerm = pageQuestions[0].term;
            const termLabel = pageQuestions.every(q => q.term === firstTerm) ? `ISE 291 – ${formatSimTermLabel(firstTerm)}` : 'ISE 291 – Final Exam Bank';
            const isKeyPrint = document.body.classList.contains('is-printing-exambank') && document.body.dataset.printMode === 'key';

            let html = `
                <div class="paper-pagehead">
                    <span>${termLabel}</span>
                    <span class="paper-pagehead-end">
                        ${isKeyPrint ? '<span style="color:#c80000;font-weight:700;margin-right:10px;">ANSWER KEY</span>' : ''}
                        <span>Page ${APP.page} of ${totalPages}</span>
                        <span class="paper-master-tag">TOPICS 6–9</span>
                    </span>
                </div>
            `;

            let lastGroupKey = null;
            let lastCtxKey = null, ctxSeenKey = null;
            pageQuestions.forEach(q => {
                const userProg = APP.progress[q.id];
                const isBookmarked = APP.bookmarks.has(q.id);
                const qType = getQuestionType(q);
                const isRevealed = APP.revealedAnswers.has(q.id);
                const ptsBadge = formatPtsBadge(q.points);
                const grpKey = `${q.term}::${q.qGroup || ''}`;
                lastCtxKey = ctxSeenKey; ctxSeenKey = q.context ? grpKey : null;
                let groupBannerHtml = '';
                if (q.qGroupTitle && grpKey !== lastGroupKey) {
                    const m = String(q.qGroupTitle).match(/^([^:\[]+:\s*(?:\[[^\]]+\]|\([^)]+\))?)\s*(.*)$/);
                    if (m) {
                        groupBannerHtml = `<div class="m2-q-group-header"><span class="m2-q-group-main">${m[1]}</span>${m[2] ? ` <span class="m2-q-group-sub">${m[2]}</span>` : ''}</div>`;
                    } else {
                        groupBannerHtml = `<div class="m2-q-group-header"><span class="m2-q-group-main">${q.qGroupTitle}</span></div>`;
                    }
                    lastGroupKey = grpKey;
                }

                let cardClass = 'q-card';
                if (userProg && (isRevealed || qType !== 'mcq')) {
                    cardClass += userProg.correct ? ' status-correct' : ' status-incorrect';
                }
                if (isBookmarked) cardClass += ' is-bookmarked';

                let bodyInteractionHtml = '';
                if (qType === 'mcq') {
                    let choicesHtml = '';
                    (q.choices || []).forEach((cText, idx) => {
                        const ltr = CHOICE_LETTERS[idx] || String.fromCharCode(65 + idx);
                        let btnClass = 'choice-btn';
                        if (userProg && !isRevealed) {
                            /* answer stays hidden until "Show Answer" is pressed: only mark the pick */
                            if (userProg.selected === ltr) btnClass += ' selected-pending';
                        } else if (userProg) {
                            if (userProg.selected === ltr) {
                                btnClass += userProg.correct ? ' selected-correct' : ' selected-incorrect';
                            } else if (!userProg.correct && ltr === q.correct_answer) {
                                btnClass += ' reveal-correct';
                            }
                        } else if (isRevealed && ltr === q.correct_answer) {
                            btnClass += ' m2-key-revealed';
                        }

                        choicesHtml += `
                            <button class="${btnClass}" onclick="selectPracticeChoice('${q.id}', '${ltr}')">
                                <span class="choice-letter">${ltr.toLowerCase()}.</span>
                                <span class="choice-text">${paperMath(cText)}</span>
                            </button>
                        `;
                    });
                    const mcqKeyHtml = isRevealed ? `
                        <div class="m2-mcq-key-box">
                            <div class="m2-key-content">
                                <div style="font-weight: 700; margin-bottom: 4px;">Official Answer: (${String(q.correct_answer || '').toLowerCase()})</div>
                                ${q.solution || ''}
                            </div>
                        </div>
                        ${explanationHtml(q)}
                    ` : '';
                    const hasRichChoices = (q.choices || []).some(c => /<(img|pre|table)\b/i.test(String(c || '')));
                    bodyInteractionHtml = `
                        <div class="choices-grid${hasRichChoices ? ' choices-grid--stack' : ''}">${choicesHtml}</div>
                        ${mcqKeyHtml}
                        <div class="q-card-qa-bar">
                            <button type="button" class="btn-toggle-ans ${isRevealed ? 'is-open' : ''}" onclick="toggleQuestionAnswer('${q.id}')">
                                ${isRevealed ? uiIcon('eyeoff') + 'Hide Answer' : uiIcon('eye') + 'Show Answer'}
                            </button>
                        </div>
                    `;
                } else {
                    const boxH = q.answerBoxHeight || '160px';
                    const isDone = Boolean(userProg && userProg.correct);
                    const boxInner = isRevealed
                        ? `<div class="m2-key-content">${q.solution || '<p><strong>Refer to official key.</strong></p>'}</div>`
                        : `<div class="m2-answer-placeholder">Blank M2 workspace — solve on paper or click “Show Answer” to check the official red key.</div>`;
                    bodyInteractionHtml = `
                        <div class="m2-answer-box ${isRevealed ? 'revealed' : ''}" style="min-height: ${boxH};">
                            ${boxInner}
                        </div>
                        <div class="q-card-qa-bar">
                            <button type="button" class="btn-toggle-ans ${isRevealed ? 'is-open' : ''}" onclick="toggleQuestionAnswer('${q.id}')">
                                ${isRevealed ? uiIcon('eyeoff') + 'Hide Answer' : uiIcon('eye') + 'Show Answer'}
                            </button>
                            <button type="button" class="btn-mark-done ${isDone ? 'is-done' : ''}" onclick="toggleWrittenDone('${q.id}')">
                                ${isDone ? '✓ Completed' : '○ Mark Done'}
                            </button>
                        </div>
                    `;
                }

                const numDisplay = q.number ? `${q.number}.` : '';
                html += `
                    ${groupBannerHtml}
                    <div class="${cardClass}" id="card-${q.id}">
                        <div class="q-card-header">
                            <div class="q-meta-badges">
                                <span class="badge-term">${q.number || ''} ${ptsBadge}</span>
                                <span class="badge-section">Topic ${q.topicId} · ${q.sectionTitle || q.section}</span>
                                <span class="badge-topic">${q.topic || ''}</span>
                                <span class="badge-qtype">${qType === 'mcq' ? 'MCQ' : 'Written'}</span>
                            </div>

                            <div class="q-header-actions">
                                <button class="btn-share" onclick="shareQuestion('${q.id}', this)" title="Copy question for AI chat" aria-label="Copy question for AI chat">
                                    <svg class="icon-share" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="18" cy="5" r="3"></circle>
                                        <circle cx="6" cy="12" r="3"></circle>
                                        <circle cx="18" cy="19" r="3"></circle>
                                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                                    </svg>
                                </button>
                                <button class="btn-retry" onclick="resetAndScrambleQuestion('${q.id}')" title="Reset attempt${qType === 'mcq' ? ' & scramble choices' : ''}" aria-label="Reset question">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="23 4 23 10 17 10"></polyline>
                                        <polyline points="1 20 1 14 7 14"></polyline>
                                        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                                    </svg>
                                </button>
                                <button class="btn-star ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${q.id}')" title="Bookmark question" aria-label="Bookmark question">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        ${contextBlockHtml(q, grpKey !== lastCtxKey)}
                        <div class="q-body-text"><span class="q-num">${numDisplay}&nbsp;</span><span class="q-stem">${paperMath(formatQuestionStem(q.question))}</span></div>

                        ${bodyInteractionHtml}
                    </div>
                `;
            });

            container.innerHTML = html;

            // Trigger KaTeX rendering on the container
            renderMathOnElement(container);

            // Render pagination
            renderPagination(totalPages);
            if (typeof invalidateScrollProgress === 'function') invalidateScrollProgress();
        }

        /* Choice Click in Practice Mode */
        function selectPracticeChoice(qid, choiceLetter) {
            const q = APP.questions.find(item => item.id === qid);
            if (!q) return;

            const isCorrect = (choiceLetter === q.correct_answer);
            APP.progress[qid] = {
                selected: choiceLetter,
                correct: isCorrect,
                timestamp: Date.now()
            };
            /* do not reveal automatically: the user presses "Show Answer" when ready */

            // Save to localStorage
            try {
                localStorage.setItem(getProfileProgressKey(), JSON.stringify(APP.progress));
            } catch(e) {}

            updateProgressStats();

            // Background cross-device sync
            scheduleCloudSync();

            renderPracticeView();
        }

        /* Repeat / Reset Attempt & Scramble Choices (MCQ only) */
        function resetAndScrambleQuestion(qid) {
            const q = APP.questions.find(item => item.id === qid);
            if (!q) return;

            // 1. Delete user progress & hide answer reveal for this question
            delete APP.progress[qid];
            noteProgressDeleted(qid);
            APP.revealedAnswers.delete(qid);
            try {
                localStorage.setItem(getProfileProgressKey(), JSON.stringify(APP.progress));
            } catch(e) {}
            
            // 2. Update progress stats & cloud sync
            updateProgressStats();
            scheduleCloudSync();

            // 3. Scramble choices randomly only when MCQ has >= 2 choices
            if (getQuestionType(q) === 'mcq' && Array.isArray(q.choices) && q.choices.length >= 2) {
                const origCorrectLetter = q.correct_answer;
                const correctIdx = CHOICE_LETTERS.indexOf(origCorrectLetter);
                const correctText = q.choices[correctIdx];

                const indices = q.choices.map((_, idx) => idx);
                for (let i = indices.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [indices[i], indices[j]] = [indices[j], indices[i]];
                }
                q.choices = indices.map(idx => q.choices[idx]);
                const newCorrectIdx = q.choices.indexOf(correctText);
                q.correct_answer = CHOICE_LETTERS[newCorrectIdx] || origCorrectLetter;
                if (q.solution) {
                    q.solution = q.solution.replace(/Choice\s*<strong>\([A-J]\)<\/strong>/gi, `Choice <strong>(${q.correct_answer})</strong>`);
                }
            }

            renderPracticeView();
            const card = document.getElementById(`card-${qid}`);
            if (card) {
                const retryBtn = card.querySelector('.btn-retry');
                if (retryBtn) {
                    retryBtn.classList.add('spinning');
                    setTimeout(() => retryBtn.classList.remove('spinning'), 500);
                }
            }
        }

        /* Accordion Toggle */
        function toggleAccordion(qid) {
            const acc = document.getElementById(`accordion-${qid}`);
            if (acc) {
                acc.classList.toggle('open');
                if (typeof invalidateScrollProgress === 'function') invalidateScrollProgress();
            }
        }

        /* ========================================================
           AI CHAT QUESTION SHARING & CLIPBOARD COPY
           ======================================================== */
        function copyTextToClipboard(text) {
            if (navigator.clipboard && window.isSecureContext) {
                return navigator.clipboard.writeText(text).catch(function() {
                    return fallbackCopyText(text);
                });
            }
            return fallbackCopyText(text);
        }

        function fallbackCopyText(text) {
            return new Promise(function(resolve, reject) {
                try {
                    const textArea = document.createElement('textarea');
                    textArea.value = text;
                    textArea.setAttribute('readonly', '');
                    textArea.style.position = 'fixed';
                    textArea.style.insetBlockStart = '0';
                    textArea.style.insetInlineStart = '0';
                    textArea.style.inlineSize = '2em';
                    textArea.style.blockSize = '2em';
                    textArea.style.padding = '0';
                    textArea.style.border = 'none';
                    textArea.style.outline = 'none';
                    textArea.style.boxShadow = 'none';
                    textArea.style.background = 'transparent';
                    document.body.appendChild(textArea);
                    textArea.focus();
                    textArea.select();
                    if (textArea.setSelectionRange) {
                        textArea.setSelectionRange(0, 99999);
                    }
                    const successful = document.execCommand('copy');
                    document.body.removeChild(textArea);
                    if (successful) {
                        resolve();
                    } else {
                        reject(new Error('execCommand copy failed'));
                    }
                } catch (err) {
                    reject(err);
                }
            });
        }

        const SHARE_ICON_SVG = '<svg class="icon-share" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>';
        const CHECK_ICON_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

        function showShareToast(message) {
            let toast = document.getElementById('shareToast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'shareToast';
                toast.className = 'share-toast';
                document.body.appendChild(toast);
            }
            toast.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${message || 'Question copied for AI chat!'}</span>`;
            toast.offsetHeight;
            toast.classList.add('show');
            clearTimeout(toast._timer);
            toast._timer = setTimeout(function() {
                toast.classList.remove('show');
            }, 2000);
        }

        function shareQuestion(qid, btnEl) {
            let q = (APP.questions || []).find(item => item.id === qid);
            if (!q && APP.sim && APP.sim.questions) {
                q = APP.sim.questions.find(item => item.id === qid);
            }
            if (!q) return;

            const letters = ['a', 'b', 'c', 'd', 'e'];
            const choicesFormatted = (q.choices || []).map((c, i) => {
                const ltr = letters[i] || String.fromCharCode(97 + i);
                const cleanC = htmlToPlain(c || '');
                return `(${ltr}) ${cleanC}`;
            }).join('\n');


            const ctxText = q.context ? htmlToPlain(q.context) + '\n\n' : '';
            const formattedText = `[ISE 291 Introduction to Data Science — Final practice ${q.number || ''} • ${q.topicTitle || ''} • ${q.sectionTitle || ''}: ${q.topic || ''}]\n\n${ctxText}Question:\n${htmlToPlain(q.question || '')}\n\nChoices:\n${choicesFormatted}`;

            copyTextToClipboard(formattedText).then(function() {
                if (btnEl) {
                    btnEl.classList.add('copied');
                    btnEl.innerHTML = CHECK_ICON_SVG;
                    clearTimeout(btnEl._shareTimer);
                    btnEl._shareTimer = setTimeout(function() {
                        btnEl.classList.remove('copied');
                        btnEl.innerHTML = SHARE_ICON_SVG;
                    }, 2000);
                }
                showShareToast("Question copied for AI chat!");
            }).catch(function(err) {
                console.error('Copy failed:', err);
                if (btnEl) {
                    btnEl.classList.add('copied');
                    btnEl.innerHTML = CHECK_ICON_SVG;
                    clearTimeout(btnEl._shareTimer);
                    btnEl._shareTimer = setTimeout(function() {
                        btnEl.classList.remove('copied');
                        btnEl.innerHTML = SHARE_ICON_SVG;
                    }, 2000);
                }
                showShareToast("Question copied for AI chat!");
            });
        }

        function shareSimActiveQuestion(btnEl) {
            const q = APP.sim && APP.sim.questions ? APP.sim.questions[APP.sim.currentIndex] : null;
            if (q) shareQuestion(q.id, btnEl);
        }

        /* Bookmark Toggle */
        function toggleBookmark(qid) {
            if (APP.bookmarks.has(qid)) {
                APP.bookmarks.delete(qid);
                noteBookmark(qid, false);
            } else {
                APP.bookmarks.add(qid);
                noteBookmark(qid, true);
            }

            try {
                localStorage.setItem(getProfileBookmarksKey(), JSON.stringify(Array.from(APP.bookmarks)));
            } catch(e) {}

            scheduleCloudSync();

            updateProgressStats();

            // Update card bookmark icon
            const card = document.getElementById(`card-${qid}`);
            if (card) {
                const btn = card.querySelector('.btn-star');
                const isBk = APP.bookmarks.has(qid);
                card.classList.toggle('is-bookmarked', isBk);
                if (btn) {
                    btn.classList.toggle('bookmarked', isBk);
                    const svg = btn.querySelector('svg');
                    if (svg) svg.setAttribute('fill', isBk ? 'currentColor' : 'none');
                }
            }

            // If in status filter BOOKMARKED, refresh
            if (APP.status === 'BOOKMARKED') {
                applyFilters();
                renderPracticeView();
            }
        }

        /* Update Progress Stats */
        function updateProgressStats() {
            const total = APP.questions.length;
            const attemptedKeys = Object.keys(APP.progress);
            const attemptedCount = attemptedKeys.length;
            let correctCount = 0;
            for (const k of attemptedKeys) {
                if (APP.progress[k].correct) correctCount++;
            }
            const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
            const attemptedPercent = total > 0 ? Math.round((attemptedCount / total) * 100) : 0;

            const attEl = document.getElementById('statAttempted');
            if (attEl) attEl.textContent = `${attemptedCount} / ${total}`;

            const attPctEl = document.getElementById('statAttemptedPercent');
            if (attPctEl) attPctEl.textContent = `${attemptedPercent}%`;

            const barEl = document.getElementById('statProgressBar');
            if (barEl) barEl.style.inlineSize = `${attemptedPercent}%`;

            const accEl = document.getElementById('statAccuracy');
            if (accEl) accEl.textContent = `${accuracy}%`;

            const ratioEl = document.getElementById('statScoreRatio');
            if (ratioEl) ratioEl.textContent = `${correctCount}/${attemptedCount} correct`;

            const bkEl = document.getElementById('statBookmarks');
            if (bkEl) bkEl.textContent = `${APP.bookmarks.size}`;
        }

        /* Reset All Progress */
        function resetAllProgress() {
            const prof = getCurrentProfile();
            if (confirm(`Are you sure you want to reset all practice progress for profile "${prof}"? Bookmarks will be preserved.`)) {
                APP.progress = {};
                noteProgressResetAll();
                try {
                    localStorage.removeItem(getProfileProgressKey(prof));
                } catch(e) {}
                updateProgressStats();
                applyFilters();
                renderPracticeView();
                scheduleCloudSync();
            }
        }

        /* Pagination Rendering */
        function renderPagination(totalPages) {
            const topEl = document.getElementById('paginationTop');
            const btmEl = document.getElementById('paginationBottom');

            if (totalPages <= 1) {
                if (topEl) topEl.innerHTML = '';
                if (btmEl) btmEl.innerHTML = '';
                return;
            }

            const html = `
                <div class="pagination-info">
                    Page <strong>${APP.page}</strong> of <strong>${totalPages}</strong> (${APP.filtered.length} total)
                </div>
                <div class="pagination-controls">
                    <button class="page-btn" ${APP.page <= 1 ? 'disabled' : ''} onclick="changePage(${APP.page - 1})">Prev</button>
                    ${buildPageNumbers(totalPages)}
                    <button class="page-btn" ${APP.page >= totalPages ? 'disabled' : ''} onclick="changePage(${APP.page + 1})">Next</button>
                </div>
            `;

            if (topEl) topEl.innerHTML = html;
            if (btmEl) btmEl.innerHTML = html;
        }

        function buildPageNumbers(total) {
            let btns = '';
            const maxVisible = 5;
            let start = Math.max(1, APP.page - 2);
            let end = Math.min(total, start + maxVisible - 1);
            if (end - start < maxVisible - 1) {
                start = Math.max(1, end - maxVisible + 1);
            }

            for (let i = start; i <= end; i++) {
                btns += `<button class="page-btn ${i === APP.page ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
            }
            return btns;
        }

        function changePage(p) {
            APP.page = p;
            saveFilterState();
            renderPracticeView();
            window.scrollTo({ top: 180, behavior: 'smooth' });
        }

        /* ========================================================
           MOCK EXAM SIMULATOR LOGIC
           ======================================================== */
        function ensureSimFiltersInit() {
            const activeSecs = (typeof getActiveExamSections === 'function') ? getActiveExamSections() : ALL_EXAM_SECTIONS;
            if (!APP.sim.selectedSections) {
                APP.sim.selectedSections = new Set(activeSecs.map(s => s.sec));
            }
            if (!APP.sim.selectedTerms) {
                APP.sim.selectedTerms = new Set(ALL_EXAM_TERMS);
            }
            if (!APP.sim.status) APP.sim.status = 'ALL';
            if (!APP.sim.qType) APP.sim.qType = 'ALL';
            if (typeof APP.sim.shuffle !== 'boolean') APP.sim.shuffle = true;
        }

        function matchesSimStatus(q, st) {
            const p = APP.progress[q.id];
            if (st === 'UNANSWERED') return !p;
            if (st === 'NEEDS_WORK') return !p || !p.correct;
            if (st === 'INCORRECT') return Boolean(p && !p.correct);
            if (st === 'BOOKMARKED') return APP.bookmarks.has(q.id);
            return true;
        }

        function matchesSimType(q, qt) {
            if (!qt || qt === 'ALL') return true;
            return getQuestionType(q) === qt;
        }

        function getSimMatchingPool() {
            ensureSimFiltersInit();
            return APP.questions.filter(q =>
                APP.sim.selectedSections.has(q.section) &&
                APP.sim.selectedTerms.has(q.term) &&
                matchesSimStatus(q, APP.sim.status) &&
                matchesSimType(q, APP.sim.qType)
            );
        }

        function renderSimFilterUI() {
            ensureSimFiltersInit();
            const statusRow = document.getElementById('simStatusRow');
            const secRow = document.getElementById('simSectionsRow');
            const termRow = document.getElementById('simTermsRow');
            const typeRow = document.getElementById('simTypeRow');
            if (!statusRow || !secRow || !termRow) return;

            const baseByAxis = APP.questions.filter(q =>
                APP.sim.selectedSections.has(q.section) &&
                APP.sim.selectedTerms.has(q.term) &&
                matchesSimType(q, APP.sim.qType)
            );
            const statusOpts = [
                ['ALL', 'All Questions'],
                ['UNANSWERED', 'Unanswered'],
                ['NEEDS_WORK', 'Unanswered + Mistakes'],
                ['INCORRECT', 'Mistakes Only'],
                ['BOOKMARKED', 'Bookmarked']
            ];
            statusRow.innerHTML = statusOpts.map(([k, lbl]) => {
                const cnt = baseByAxis.filter(q => matchesSimStatus(q, k)).length;
                return `<button type="button" class="sim-chip ${APP.sim.status === k ? 'active' : ''}" data-sim-status="${k}" onclick="setSimStatusFilter('${k}')"><span>${lbl}</span><span class="sim-chip-cnt">${cnt}</span></button>`;
            }).join('');

            const activeSecs = getActiveExamSections();
            const termAndStatusPool = APP.questions.filter(q => APP.sim.selectedTerms.has(q.term) && matchesSimStatus(q, APP.sim.status) && matchesSimType(q, APP.sim.qType));
            secRow.innerHTML = activeSecs.map(s => {
                const cnt = termAndStatusPool.filter(q => q.section === s.sec).length;
                const on = APP.sim.selectedSections.has(s.sec);
                return `<button type="button" class="sim-chip ${on ? 'active' : ''}" data-sim-sec="${s.sec}" onclick="toggleSimSection('${s.sec}')" title="${s.title}"><span>${s.title}</span><span class="sim-chip-cnt">${cnt}</span></button>`;
            }).join('');

            const secAndStatusPool = APP.questions.filter(q => APP.sim.selectedSections.has(q.section) && matchesSimStatus(q, APP.sim.status) && matchesSimType(q, APP.sim.qType));
            termRow.innerHTML = ALL_EXAM_TERMS.map(t => {
                const cnt = secAndStatusPool.filter(q => q.term === t).length;
                const on = APP.sim.selectedTerms.has(t);
                return `<button type="button" class="sim-chip ${on ? 'active' : ''}" data-sim-term="${t}" onclick="toggleSimTerm('${t}')"><span>${formatSimTermLabel(t)}</span><span class="sim-chip-cnt">${cnt}</span></button>`;
            }).join('');

            if (typeRow) {
                const baseAllType = APP.questions.filter(q =>
                    APP.sim.selectedSections.has(q.section) &&
                    APP.sim.selectedTerms.has(q.term) &&
                    matchesSimStatus(q, APP.sim.status)
                );
                const typeOpts = [
                    ['ALL', 'All Formats'],
                    ['mcq', 'MCQ Only'],
                    ['written', 'Written / Design Only']
                ];
                typeRow.innerHTML = typeOpts.map(([k, lbl]) => {
                    const cnt = baseAllType.filter(q => matchesSimType(q, k)).length;
                    return `<button type="button" class="sim-chip ${APP.sim.qType === k ? 'active' : ''}" data-sim-type="${k}" onclick="setSimTypeFilter('${k}')"><span>${lbl}</span><span class="sim-chip-cnt">${cnt}</span></button>`;
                }).join('');
            }

            const shuffleBtn = document.getElementById('simShuffleBtn');
            if (shuffleBtn) {
                shuffleBtn.classList.toggle('active', APP.sim.shuffle !== false);
                shuffleBtn.textContent = APP.sim.shuffle !== false ? 'Shuffle: ON' : 'Shuffle: OFF';
            }

            const pool = getSimMatchingPool();
            const count = APP.sim.formatCount >= 9999 ? pool.length : Math.min(APP.sim.formatCount, pool.length);
            const dur = APP.sim.durationMinutes > 0 ? APP.sim.durationMinutes : Math.max(5, Math.round(count * MIN_PER_Q));
            const sumEl = document.getElementById('simPoolSummary');
            const startBtn = document.getElementById('btnStartSimExam');
            if (sumEl) {
                sumEl.innerHTML = pool.length > 0
                    ? `Matched <strong>${pool.length}</strong> question${pool.length === 1 ? '' : 's'} &rarr; Launches <strong>${count} Q${count === 1 ? '' : 's'}</strong> (${dur} min)`
                    : 'Matched <strong>0</strong> questions &mdash; widen or reset filters';
            }
            if (startBtn) {
                startBtn.disabled = (pool.length === 0);
            }
        }

        function setSimStatusFilter(st) {
            APP.sim.status = st;
            renderSimFilterUI();
        }

        function setSimTypeFilter(qt) {
            APP.sim.qType = qt || 'ALL';
            renderSimFilterUI();
        }

        function toggleSimSection(sec) {
            ensureSimFiltersInit();
            const activeSecs = getActiveExamSections();
            if (APP.sim.selectedSections.size === activeSecs.length) {
                APP.sim.selectedSections = new Set([sec]);
            } else if (APP.sim.selectedSections.has(sec)) {
                APP.sim.selectedSections.delete(sec);
                if (APP.sim.selectedSections.size === 0) {
                    APP.sim.selectedSections = new Set(activeSecs.map(s => s.sec));
                }
            } else {
                APP.sim.selectedSections.add(sec);
            }
            renderSimFilterUI();
        }

        function setSimSectionPreset(chKey) {
            const activeSecs = getActiveExamSections();
            if (chKey === 'ALL') {
                APP.sim.selectedSections = new Set(activeSecs.map(s => s.sec));
            } else if (chKey === 'T67' || chKey === 'T89') {
                const pair = chKey === 'T67' ? ['T6', 'T7'] : ['T8', 'T9'];
                APP.sim.selectedSections = new Set(activeSecs.filter(s => pair.includes(s.ch)).map(s => s.sec));
            } else {
                APP.sim.selectedSections = new Set(activeSecs.filter(s => s.ch === chKey).map(s => s.sec));
            }
            renderSimFilterUI();
        }

        function toggleSimTerm(term) {
            ensureSimFiltersInit();
            if (APP.sim.selectedTerms.size === ALL_EXAM_TERMS.length) {
                APP.sim.selectedTerms = new Set([term]);
            } else if (APP.sim.selectedTerms.has(term)) {
                APP.sim.selectedTerms.delete(term);
                if (APP.sim.selectedTerms.size === 0) {
                    APP.sim.selectedTerms = new Set(ALL_EXAM_TERMS);
                }
            } else {
                APP.sim.selectedTerms.add(term);
            }
            renderSimFilterUI();
        }

        function setSimTermPreset(presetKey) {
            if (presetKey === 'ALL') APP.sim.selectedTerms = new Set(ALL_EXAM_TERMS);
            renderSimFilterUI();
        }

        function toggleSimShuffle() {
            APP.sim.shuffle = !APP.sim.shuffle;
            renderSimFilterUI();
        }

        function resetSimFilters() {
            APP.sim.status = 'ALL';
            APP.sim.qType = 'ALL';
            APP.sim.selectedSections = new Set(getActiveExamSections().map(s => s.sec));
            APP.sim.selectedTerms = new Set(ALL_EXAM_TERMS);
            APP.sim.shuffle = true;
            renderSimFilterUI();
        }

        function selectSimFormat(count, minutes) {
            APP.sim.formatCount = count;
            APP.sim.durationMinutes = minutes;
            document.querySelectorAll('.sim-option-card').forEach(c => c.classList.remove('selected'));
            const card = document.getElementById(count >= 9999 ? 'optFormatAll' : `optFormat${count}`);
            if (card) card.classList.add('selected');
            renderSimFilterUI();
            if (typeof updateSimTabBadge === 'function') updateSimTabBadge();
        }

        const SIM_AUTO_PAUSE_AWAY_SEC = 300;
        const SIM_AUTOPAUSE_PREF_KEY = 'ise291_sim_autopause_away';

        function loadSimAutoPausePref() {
            if (typeof APP === 'undefined' || !APP.sim) return true;
            let enabled = true;
            try {
                const raw = localStorage.getItem(SIM_AUTOPAUSE_PREF_KEY);
                if (raw === '0' || raw === 'false') enabled = false;
            } catch (e) {}
            APP.sim.autoPauseAway = enabled;
            return enabled;
        }

        function toggleSimAutoPauseAway() {
            if (typeof APP === 'undefined' || !APP.sim) return;
            APP.sim.autoPauseAway = !APP.sim.autoPauseAway;
            try {
                localStorage.setItem(SIM_AUTOPAUSE_PREF_KEY, APP.sim.autoPauseAway ? '1' : '0');
            } catch (e) {}
            renderSimLibrary();
        }

        function formatSimAwayDuration(sec) {
            const s = Math.max(0, Math.floor(Number(sec) || 0));
            const mins = Math.floor(s / 60);
            const rem = s % 60;
            if (mins >= 60) {
                const hrs = Math.floor(mins / 60);
                return `${hrs}h ${mins % 60}m`;
            }
            if (mins > 0) return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
            return `${s}s`;
        }

        function updateSimTabBadge() {
            const badgeEl = document.getElementById('simTabBadge');
            if (!badgeEl || typeof APP === 'undefined' || !APP.sim) return;
            badgeEl.classList.remove('sim-tab-badge-running', 'sim-tab-badge-paused');
            if (APP.sim.active) {
                const str = formatSimClock(APP.sim.remainingSeconds);
                badgeEl.textContent = (APP.sim.paused ? 'Paused · ' : '● ') + str;
                badgeEl.classList.add(APP.sim.paused ? 'sim-tab-badge-paused' : 'sim-tab-badge-running');
            } else {
                badgeEl.textContent = APP.sim.formatCount >= 9999 ? 'ALL' : String(APP.sim.formatCount || 15);
            }
        }

        function getSimLibraryKey(prof) {
            return 'ise291_sim_library_' + (prof || (typeof getCurrentProfile === 'function' ? getCurrentProfile() : 'pass'));
        }

        function formatSimTermLabel(term) {
            const off = OFFICIAL_SETS.find(o => o.key === term);
            if (off) return off.label;
            return String(term || 'Exam');
        }

        function loadLocalSimLibrary(prof) {
            if (typeof APP === 'undefined' || !APP.sim) return [];
            let list = [];
            try {
                const raw = localStorage.getItem(getSimLibraryKey(prof));
                const parsed = raw ? JSON.parse(raw) : [];
                if (Array.isArray(parsed)) list = parsed.filter(s => s && s.id);
            } catch (e) {}
            APP.sim.library = list;
            return list;
        }

        function pruneSimLibrary(list) {
            if (!Array.isArray(list)) return [];
            const now = Date.now();
            const sevenDays = 7 * 24 * 60 * 60 * 1000;
            const cleaned = list.filter(s => s && s.id && !(s.deleted && (now - (s.updatedAt || 0)) > sevenDays));
            const open = cleaned.filter(s => !s.deleted && (s.status === 'running' || s.status === 'paused'));
            const rest = cleaned.filter(s => s.deleted || (s.status !== 'running' && s.status !== 'paused'))
                .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
            return [...open, ...rest].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 25);
        }

        function saveSimLibraryLocal(prof) {
            if (typeof APP === 'undefined' || !APP.sim) return;
            APP.sim.library = pruneSimLibrary(APP.sim.library);
            try {
                localStorage.setItem(getSimLibraryKey(prof), JSON.stringify(APP.sim.library));
            } catch (e) {}
        }

        function mergeSimLibraries(localList, remoteList) {
            if (!Array.isArray(remoteList) || remoteList.length === 0) return false;
            const byId = new Map();
            let changed = false;
            (Array.isArray(localList) ? localList : []).forEach(s => {
                if (s && s.id) byId.set(s.id, s);
            });
            remoteList.forEach(r => {
                if (!r || !r.id) return;
                const l = byId.get(r.id);
                const rTs = Number(r.updatedAt) || 0;
                const lTs = Number(l && l.updatedAt) || 0;
                if (!l || rTs > lTs || (rTs === lTs && r.status === 'completed' && l.status !== 'completed')) {
                    byId.set(r.id, r);
                    changed = true;
                }
            });
            if (changed && typeof APP !== 'undefined' && APP.sim) {
                APP.sim.library = pruneSimLibrary(Array.from(byId.values()));
            }
            return changed;
        }

        function formatSimClock(totalSec) {
            const s = Math.max(0, Math.floor(Number(totalSec) || 0));
            const mins = Math.floor(s / 60);
            const secs = s % 60;
            return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }

        function formatSimRelativeTime(ts) {
            if (!ts) return '';
            const diffMin = Math.floor((Date.now() - ts) / 60000);
            if (diffMin < 1) return 'just now';
            if (diffMin < 60) return `${diffMin}m ago`;
            const diffHr = Math.floor(diffMin / 60);
            if (diffHr < 24) return `${diffHr}h ago`;
            return new Date(ts).toLocaleDateString();
        }

        function buildCurrentSimTitle() {
            if (APP.sim.title) return APP.sim.title;
            const qCount = APP.sim.questions.length;
            return simTitleFor(APP.sim.questions);
        }

        function saveCurrentSimSession(statusOverride, options) {
            if (!APP.sim || !APP.sim.sessionId || !Array.isArray(APP.sim.questions) || !APP.sim.questions.length) return;
            const status = statusOverride || (APP.sim.paused ? 'paused' : (APP.sim.active ? 'running' : 'completed'));
            const remSec = options && options.remainingSeconds !== undefined
                ? Math.max(0, Math.floor(options.remainingSeconds))
                : Math.max(0, Math.floor(APP.sim.remainingSeconds || 0));
            const elapSec = options && options.elapsedSeconds !== undefined
                ? Math.max(0, Math.floor(options.elapsedSeconds))
                : Math.max(0, Math.floor(APP.sim.elapsedSeconds || 0));
            const reason = options && options.pauseReason !== undefined
                ? options.pauseReason
                : (status === 'paused' ? (APP.sim.pauseReason || 'manual') : null);
            const entry = {
                id: APP.sim.sessionId,
                title: buildCurrentSimTitle(),
                mode: APP.sim.mode || 'custom',
                term: APP.sim.term || null,
                status,
                pauseReason: reason,
                questionIds: APP.sim.questions.map(q => q.id),
                currentIndex: APP.sim.currentIndex || 0,
                answers: Object.assign({}, APP.sim.answers),
                flags: Array.from(APP.sim.flags || []),
                totalSeconds: APP.sim.totalSeconds || remSec,
                remainingSeconds: remSec,
                elapsedSeconds: elapSec,
                scoreCorrect: status === 'completed' && options && options.scoreCorrect !== undefined ? options.scoreCorrect : null,
                scoreTotal: status === 'completed' && options && options.scoreTotal !== undefined ? options.scoreTotal : APP.sim.questions.length,
                createdAt: (options && options.createdAt) || Date.now(),
                updatedAt: Date.now(),
                completedAt: status === 'completed' ? Date.now() : null
            };
            const existingIdx = APP.sim.library.findIndex(s => s && s.id === entry.id);
            if (existingIdx >= 0) {
                entry.createdAt = APP.sim.library[existingIdx].createdAt || entry.createdAt;
                APP.sim.library[existingIdx] = entry;
            } else {
                APP.sim.library.unshift(entry);
            }
            saveSimLibraryLocal();
            if (options && options.keepaliveOnly) {
                if (typeof hasLocalDirtyChanges !== 'undefined') hasLocalDirtyChanges = true;
            } else if (!(options && options.skipCloud) && typeof scheduleCloudSync === 'function') {
                scheduleCloudSync();
            }
        }

        function showSimScreen(screen) {
            const setup = document.getElementById('simSetupContainer');
            const active = document.getElementById('simActiveContainer');
            const results = document.getElementById('simResultsContainer');
            if (setup) setup.style.display = screen === 'setup' ? 'block' : 'none';
            if (active) active.style.display = screen === 'active' ? 'block' : 'none';
            if (results) results.style.display = screen === 'results' ? 'block' : 'none';
        }

        function updateSimPauseUI() {
            const paused = Boolean(APP.sim.paused);
            const overlay = document.getElementById('simPausedOverlay');
            const titleEl = document.getElementById('simPausedTitle');
            const descEl = document.getElementById('simPausedDesc');
            const card = document.getElementById('simQuestionCard');
            const pal = document.getElementById('simPaletteContainer');
            const nav = document.querySelector('#simActiveContainer .sim-nav-actions');
            const btnPause = document.getElementById('btnSimPause');
            const badge = document.getElementById('simPauseBadge');

            if (overlay) overlay.classList.toggle('visible', paused);
            if (card) card.style.display = paused ? 'none' : 'block';
            if (pal) pal.style.display = paused ? 'none' : 'grid';
            if (nav) nav.style.display = paused ? 'none' : 'flex';
            if (badge) {
                badge.classList.toggle('visible', paused);
                badge.textContent = APP.sim.pauseReason === 'away' ? 'Auto-Paused' : 'Paused';
            }
            if (btnPause) {
                btnPause.classList.toggle('paused', paused);
                btnPause.innerHTML = paused ? uiIcon('play') + 'Resume' : uiIcon('pause') + 'Pause';
            }
            if (paused) {
                if (titleEl && descEl) {
                    if (APP.sim.pauseReason === 'away') {
                        titleEl.textContent = 'Auto-Paused While Away';
                        descEl.textContent = `You were away for ${formatSimAwayDuration(APP.sim.pauseAwaySeconds)}, so your timer was preserved at ${formatSimClock(APP.sim.remainingSeconds)} instead of running out.`;
                    } else {
                        titleEl.textContent = 'Mock Exam Paused';
                        descEl.textContent = 'Countdown timer is frozen and questions are hidden while paused. Your answers are saved locally and synced to your profile.';
                    }
                }
                const progPill = document.getElementById('simPausedProgressPill');
                const timePill = document.getElementById('simPausedTimePill');
                const ansCount = Object.keys(APP.sim.answers || {}).length;
                const total = APP.sim.questions.length;
                if (progPill) progPill.textContent = `${ansCount} / ${total} Answered`;
                if (timePill) timePill.textContent = `${formatSimClock(APP.sim.remainingSeconds)} Left`;
            }
            updateSimTabBadge();
        }

        function launchSimSession(cfg) {
            const qs = Array.isArray(cfg && cfg.questions) ? cfg.questions : [];
            if (!qs.length) return;
            if (APP.sim.active && APP.sim.sessionId) {
                clearInterval(APP.sim.timerInterval);
                APP.sim.paused = true;
                saveCurrentSimSession('paused', { pauseReason: APP.sim.pauseReason || 'manual', skipCloud: true });
            }
            const totalSecs = Math.max(60, Math.floor((cfg.durationMinutes || Math.round(qs.length * MIN_PER_Q)) * 60));
            APP.sim.sessionId = 'sim_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
            APP.sim.title = cfg.title || `Mock Exam (${qs.length} Qs)`;
            APP.sim.mode = cfg.mode || 'custom';
            APP.sim.term = cfg.term || null;
            APP.sim.questions = qs;
            APP.sim.currentIndex = 0;
            APP.sim.answers = {};
            APP.sim.flags = new Set();
            APP.sim.active = true;
            APP.sim.paused = false;
            APP.sim.viewingLibrary = false;
            APP.sim.pauseReason = null;
            APP.sim.pauseAwaySeconds = 0;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;
            APP.sim.totalSeconds = totalSecs;
            APP.sim.remainingSeconds = totalSecs;
            APP.sim.elapsedSeconds = 0;
            APP.sim.lastTickMs = Date.now();
            APP.sim.lastSavedElapsed = 0;
            APP.sim.startTime = Date.now();

            showSimScreen('active');
            clearInterval(APP.sim.timerInterval);
            APP.sim.timerInterval = setInterval(updateSimTimer, 1000);
            updateSimTimerDisplay();
            updateSimPauseUI();
            renderSimPalette();
            renderSimActiveQuestion();
            saveCurrentSimSession('running');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function startSimulatorExam() {
            let pool = getSimMatchingPool();
            if (pool.length === 0) {
                alert('No questions match your current simulator filters. Reset or widen your filters.');
                return;
            }
            pool = (APP.sim.shuffle !== false) ? shuffleKeepingGroups([...pool]) : regroupInOrder([...pool]);
            const count = APP.sim.formatCount >= 9999 ? pool.length : Math.min(APP.sim.formatCount, pool.length);
            const durMins = APP.sim.durationMinutes > 0 ? APP.sim.durationMinutes : Math.max(5, Math.round(count * MIN_PER_Q));
            const chosen = pool.slice(0, count);
            const title = simTitleFor(chosen);
            const mode = 'custom';
            const term = null;
            launchSimSession({ questions: chosen, title, mode, term, durationMinutes: durMins });
        }

        function startOfficialExamFromLibrary(term) {
            const qs = getOfficialSetQuestions(term);
            if (!qs.length) return;
            const durMins = Math.max(10, Math.round(qs.length * MIN_PER_Q));
            launchSimSession({
                questions: qs,
                title: formatSimTermLabel(term),
                mode: 'official',
                term,
                durationMinutes: durMins
            });
        }

        function pauseSimulatorExam(opts) {
            if (!APP.sim.active) return;
            clearInterval(APP.sim.timerInterval);
            APP.sim.paused = true;
            APP.sim.pauseReason = (opts && opts.reason) || 'manual';
            APP.sim.pauseAwaySeconds = (opts && opts.awaySeconds) || 0;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;
            updateSimPauseUI();
            updateSimTimerDisplay();
            saveCurrentSimSession('paused', { pauseReason: APP.sim.pauseReason });
            if (typeof renderSimLibrary === 'function') renderSimLibrary();
        }

        function togglePauseSimulator() {
            if (!APP.sim.active) return;
            if (APP.sim.paused) {
                resumeSimulatorExam();
            } else {
                pauseSimulatorExam({ reason: 'manual' });
            }
        }

        function resumeSimulatorExam() {
            if (!APP.sim.active) return;
            APP.sim.paused = false;
            APP.sim.pauseReason = null;
            APP.sim.pauseAwaySeconds = 0;
            APP.sim.viewingLibrary = false;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;
            APP.sim.lastTickMs = Date.now();
            APP.sim.startTime = Date.now() - ((APP.sim.elapsedSeconds || 0) * 1000);
            showSimScreen('active');
            updateSimPauseUI();
            renderSimActiveQuestion();
            clearInterval(APP.sim.timerInterval);
            APP.sim.timerInterval = setInterval(updateSimTimer, 1000);
            updateSimTimerDisplay();
            saveCurrentSimSession('running');
        }

        function syncSimWallClockNow() {
            if (!APP.sim || !APP.sim.active || APP.sim.paused || !APP.sim.lastTickMs) return;
            const now = Date.now();
            const deltaSec = Math.floor((now - APP.sim.lastTickMs) / 1000);
            if (deltaSec >= 1) {
                APP.sim.lastTickMs += deltaSec * 1000;
                const dec = Math.min(APP.sim.remainingSeconds, deltaSec);
                APP.sim.remainingSeconds = Math.max(0, APP.sim.remainingSeconds - dec);
                APP.sim.elapsedSeconds = (APP.sim.elapsedSeconds || 0) + dec;
                updateSimTimerDisplay();
            }
        }

        function handleSimEnterBackground() {
            if (typeof APP === 'undefined' || !APP.sim || !APP.sim.active || APP.sim.paused) return;
            if (APP.sim.hiddenAt) return;
            syncSimWallClockNow();
            APP.sim.hiddenAt = Date.now();
            APP.sim.hiddenRemainingSeconds = APP.sim.remainingSeconds;
            APP.sim.hiddenElapsedSeconds = APP.sim.elapsedSeconds;
            saveCurrentSimSession('running', { keepaliveOnly: true });
        }

        function handleSimReturnFromBackground() {
            if (typeof APP === 'undefined' || !APP.sim || !APP.sim.active || APP.sim.paused || !APP.sim.hiddenAt) return;
            if (document.visibilityState === 'hidden') return;
            const now = Date.now();
            const awaySec = Math.max(0, Math.floor((now - APP.sim.hiddenAt) / 1000));
            const savedRem = APP.sim.hiddenRemainingSeconds !== null ? APP.sim.hiddenRemainingSeconds : APP.sim.remainingSeconds;
            const savedElap = APP.sim.hiddenElapsedSeconds !== null ? APP.sim.hiddenElapsedSeconds : APP.sim.elapsedSeconds;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;

            if (APP.sim.autoPauseAway && (awaySec >= SIM_AUTO_PAUSE_AWAY_SEC || (savedRem > 0 && awaySec >= savedRem))) {
                APP.sim.remainingSeconds = savedRem;
                APP.sim.elapsedSeconds = savedElap;
                pauseSimulatorExam({ reason: 'away', awaySeconds: awaySec });
                return;
            }

            const dec = Math.min(savedRem, awaySec);
            APP.sim.remainingSeconds = Math.max(0, savedRem - dec);
            APP.sim.elapsedSeconds = savedElap + dec;
            APP.sim.lastTickMs = now;
            updateSimTimerDisplay();
            if (APP.sim.remainingSeconds <= 0) {
                clearInterval(APP.sim.timerInterval);
                alert('Time is up! Submitting exam now.');
                finishSimulatorExam();
            }
        }

        function checkpointSimBeforeUnload() {
            if (typeof APP === 'undefined' || !APP.sim || !APP.sim.active || APP.sim.paused) return;
            const rem = APP.sim.hiddenAt && APP.sim.hiddenRemainingSeconds !== null
                ? APP.sim.hiddenRemainingSeconds
                : APP.sim.remainingSeconds;
            const elap = APP.sim.hiddenAt && APP.sim.hiddenElapsedSeconds !== null
                ? APP.sim.hiddenElapsedSeconds
                : APP.sim.elapsedSeconds;
            saveCurrentSimSession('paused', {
                pauseReason: 'closed',
                remainingSeconds: rem,
                elapsedSeconds: elap,
                keepaliveOnly: true
            });
        }

        function openSimLibrary() {
            if (APP.sim.active) {
                APP.sim.viewingLibrary = true;
                syncSimWallClockNow();
                saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running', { skipCloud: true });
            }
            showSimScreen('setup');
            if (typeof renderSimFilterUI === 'function') renderSimFilterUI();
            renderSimLibrary();
            updateSimTimerDisplay();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function returnToActiveSim() {
            if (!APP.sim.active) return;
            APP.sim.viewingLibrary = false;
            showSimScreen('active');
            updateSimPauseUI();
            updateSimTimerDisplay();
            if (!APP.sim.paused) {
                clearInterval(APP.sim.timerInterval);
                APP.sim.lastTickMs = Date.now();
                APP.sim.timerInterval = setInterval(updateSimTimer, 1000);
            }
            renderSimPalette();
            renderSimActiveQuestion();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function pauseSimSessionFromLibrary(sessionId) {
            const session = APP.sim.library.find(s => s && s.id === sessionId && !s.deleted);
            if (!session) return;
            if (APP.sim.active && APP.sim.sessionId === sessionId) {
                pauseSimulatorExam({ reason: 'manual' });
            } else {
                session.status = 'paused';
                session.pauseReason = 'manual';
                session.updatedAt = Date.now();
                saveSimLibraryLocal();
                if (typeof scheduleCloudSync === 'function') scheduleCloudSync();
                renderSimLibrary();
                updateSimTabBadge();
            }
        }

        function resolveSimSessionQuestions(session) {
            if (!session || !Array.isArray(session.questionIds)) return [];
            const byId = new Map(APP.questions.map(q => [q.id, q]));
            return session.questionIds.map(id => byId.get(id)).filter(Boolean);
        }

        function hydrateSimStateFromSession(session) {
            const qs = resolveSimSessionQuestions(session);
            if (!qs.length) return false;
            APP.sim.sessionId = session.id;
            APP.sim.title = session.title || `Mock Exam (${qs.length} Qs)`;
            APP.sim.mode = session.mode || 'custom';
            APP.sim.term = session.term || null;
            APP.sim.questions = qs;
            APP.sim.currentIndex = Math.min(Math.max(0, Number(session.currentIndex) || 0), qs.length - 1);
            APP.sim.answers = Object.assign({}, session.answers || {});
            APP.sim.flags = new Set(Array.isArray(session.flags) ? session.flags : []);
            APP.sim.totalSeconds = session.totalSeconds || (qs.length * 300);
            APP.sim.remainingSeconds = session.remainingSeconds !== undefined ? session.remainingSeconds : APP.sim.totalSeconds;
            APP.sim.elapsedSeconds = Number(session.elapsedSeconds) || 0;
            APP.sim.lastSavedElapsed = APP.sim.elapsedSeconds;
            APP.sim.startTime = Date.now() - (APP.sim.elapsedSeconds * 1000);
            return true;
        }

        function continueSimSession(sessionId) {
            if (APP.sim.active && APP.sim.sessionId === sessionId && !APP.sim.paused) {
                returnToActiveSim();
                return;
            }
            const session = APP.sim.library.find(s => s && s.id === sessionId && !s.deleted);
            if (!session || !hydrateSimStateFromSession(session)) return;
            APP.sim.active = true;
            APP.sim.paused = false;
            APP.sim.viewingLibrary = false;
            APP.sim.pauseReason = null;
            APP.sim.pauseAwaySeconds = 0;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;
            APP.sim.lastTickMs = Date.now();
            showSimScreen('active');
            updateSimPauseUI();
            renderSimPalette();
            renderSimActiveQuestion();
            clearInterval(APP.sim.timerInterval);
            APP.sim.timerInterval = setInterval(updateSimTimer, 1000);
            updateSimTimerDisplay();
            saveCurrentSimSession('running');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function retakeSimSession(sessionId) {
            const session = APP.sim.library.find(s => s && s.id === sessionId && !s.deleted);
            if (!session) return;
            const qs = resolveSimSessionQuestions(session);
            if (!qs.length) return;
            const durMins = Math.max(5, Math.round((session.totalSeconds || (qs.length * 300)) / 60));
            launchSimSession({
                questions: qs,
                title: session.title,
                mode: session.mode || 'custom',
                term: session.term || null,
                durationMinutes: durMins
            });
        }

        function reviewSimSession(sessionId) {
            const session = APP.sim.library.find(s => s && s.id === sessionId && !s.deleted);
            if (!session || !hydrateSimStateFromSession(session)) return;
            APP.sim.active = false;
            APP.sim.paused = false;
            renderSimResultsScreen(session.elapsedSeconds || 0);
        }

        function deleteSimSession(sessionId) {
            const idx = APP.sim.library.findIndex(s => s && s.id === sessionId);
            if (idx < 0) return;
            if (APP.sim.sessionId === sessionId && APP.sim.active) {
                clearInterval(APP.sim.timerInterval);
                APP.sim.active = false;
                APP.sim.paused = false;
                APP.sim.viewingLibrary = false;
                APP.sim.hiddenAt = null;
                APP.sim.sessionId = null;
            }
            APP.sim.library[idx] = { id: sessionId, deleted: true, updatedAt: Date.now() };
            saveSimLibraryLocal();
            if (typeof scheduleCloudSync === 'function') scheduleCloudSync();
            renderSimLibrary();
            updateSimTabBadge();
        }

        function switchSimLibraryTab(tabKey) {
            APP.sim.libTab = (tabKey === 'official') ? 'official' : 'runs';
            renderSimLibrary();
        }

        function escapeSimHtml(str) {
            return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        }

        function renderSimLibrary() {
            const bannerEl = document.getElementById('simResumeBanner');
            const bodyEl = document.getElementById('simLibraryBody');
            const tabRuns = document.getElementById('simLibTabRuns');
            const tabOfficial = document.getElementById('simLibTabOfficial');
            const autoBtn = document.getElementById('simAutoPauseBtn');
            if (!APP || !APP.sim) return;

            if (autoBtn) {
                autoBtn.classList.toggle('active', Boolean(APP.sim.autoPauseAway));
                autoBtn.textContent = `Auto-pause away (5m): ${APP.sim.autoPauseAway ? 'ON' : 'OFF'}`;
            }

            const activeRuns = (APP.sim.library || [])
                .filter(s => s && !s.deleted && (s.status === 'running' || s.status === 'paused'))
                .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

            if (bannerEl) {
                if (activeRuns.length > 0) {
                    const top = activeRuns[0];
                    const totalQ = (top.questionIds && top.questionIds.length) || 0;
                    const ansCount = Object.keys(top.answers || {}).length;
                    const isLiveRunning = Boolean(APP.sim.active && !APP.sim.paused && APP.sim.sessionId === top.id);
                    const clockVal = isLiveRunning ? APP.sim.remainingSeconds : top.remainingSeconds;
                    const safeId = escapeSimHtml(top.id);
                    const statusLabel = isLiveRunning
                        ? '● Running Live'
                        : (top.pauseReason === 'away' ? 'Auto-Paused (Away)' : (top.pauseReason === 'closed' ? 'Saved on Exit' : 'Paused'));
                    bannerEl.style.display = 'flex';
                    bannerEl.className = 'sim-resume-banner' + (isLiveRunning ? ' is-running' : '');
                    bannerEl.innerHTML = `
                        <div class="sim-resume-info">
                            <span class="sim-resume-eyebrow">${statusLabel} • Mock Exam</span>
                            <div class="sim-resume-title">${escapeSimHtml(top.title || 'Mock Exam')}</div>
                            <div class="sim-resume-meta">${ansCount}/${totalQ} answered • <span ${isLiveRunning ? `data-sim-live-clock="${safeId}"` : ''}>${formatSimClock(clockVal)}</span> left • ${isLiveRunning ? 'Timer ticking live' : `Saved ${formatSimRelativeTime(top.updatedAt)}`}</div>
                        </div>
                        <div class="sim-resume-actions">
                            ${isLiveRunning
                                ? `<button type="button" class="sim-lib-btn-primary" onclick="returnToActiveSim()">Return to Exam</button>
                                   <button type="button" class="sim-lib-btn-secondary" onclick="pauseSimSessionFromLibrary('${safeId}')">${uiIcon('pause')}Pause</button>`
                                : `<button type="button" class="sim-lib-btn-primary" onclick="continueSimSession('${safeId}')">${uiIcon('play')}Continue Exam</button>`}
                            <button type="button" class="sim-lib-btn-danger" onclick="deleteSimSession('${safeId}')">Discard</button>
                        </div>
                    `;
                } else {
                    bannerEl.style.display = 'none';
                    bannerEl.innerHTML = '';
                }
            }

            if (tabRuns) tabRuns.classList.toggle('active', APP.sim.libTab !== 'official');
            if (tabOfficial) tabOfficial.classList.toggle('active', APP.sim.libTab === 'official');
            if (!bodyEl) return;

            if (APP.sim.libTab === 'official') {
                const cards = OFFICIAL_SETS.map(o => o.key).map(term => {
                    const qs = getOfficialSetQuestions(term);
                    if (!qs.length) return '';
                    const sections = new Set(qs.map(q => q.section).filter(Boolean));
                    const solved = qs.filter(q => APP.progress && APP.progress[q.id]).length;
                    const activeRun = activeRuns.find(r => r.mode === 'official' && r.term === term);
                    const isLiveOfficial = Boolean(activeRun && APP.sim.active && !APP.sim.paused && APP.sim.sessionId === activeRun.id);
                    const estMins = Math.max(10, Math.round(qs.length * MIN_PER_Q));
                    return `
                        <div class="sim-lib-item">
                            <div>
                                <div class="sim-lib-item-top">
                                    <div class="sim-lib-title">${escapeSimHtml(formatSimTermLabel(term))}</div>
                                    <span class="sim-status-badge catalog">${qs.length} Qs</span>
                                </div>
                                <div class="sim-lib-meta" style="margin-top: 6px;">
                                    ${estMins} mins suggested • ${sections.size} sections covered<br>
                                    Bank progress: ${solved}/${qs.length} completed
                                </div>
                            </div>
                            <div class="sim-lib-actions">
                                ${activeRun ? `<button type="button" class="sim-lib-btn-primary" onclick="continueSimSession('${escapeSimHtml(activeRun.id)}')">${isLiveOfficial ? 'Return' : 'Continue'}</button>` : ''}
                                <button type="button" class="${activeRun ? 'sim-lib-btn-secondary' : 'sim-lib-btn-primary'}" onclick="startOfficialExamFromLibrary('${escapeSimHtml(term)}')">${activeRun ? 'Start Fresh' : 'Start Exam'}</button>
                            </div>
                        </div>
                    `;
                }).filter(Boolean);
                bodyEl.innerHTML = cards.length ? `<div class="sim-lib-grid">${cards.join('')}</div>` : `<div class="sim-lib-empty">No official exams loaded yet.</div>`;
                return;
            }

            const visibleRuns = (APP.sim.library || [])
                .filter(s => s && !s.deleted)
                .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

            if (!visibleRuns.length) {
                bodyEl.innerHTML = `<div class="sim-lib-empty">No mock runs saved yet. Start a custom mock above or pick a set from Official Exams.</div>`;
                return;
            }

            bodyEl.innerHTML = `<div class="sim-lib-grid">${visibleRuns.map(run => {
                const totalQ = (run.questionIds && run.questionIds.length) || run.scoreTotal || 0;
                const ansCount = Object.keys(run.answers || {}).length;
                const isDone = run.status === 'completed';
                const isLive = Boolean(!isDone && APP.sim.active && !APP.sim.paused && APP.sim.sessionId === run.id);
                const safeId = escapeSimHtml(run.id);
                const clockVal = isLive ? APP.sim.remainingSeconds : run.remainingSeconds;
                const pct = isDone && totalQ ? Math.round(((run.scoreCorrect || 0) / totalQ) * 100) : null;
                const badgeText = isDone
                    ? `${run.scoreCorrect || 0}/${totalQ} (${pct}%)`
                    : (isLive ? '● Running' : (run.pauseReason === 'away' ? 'Auto-Paused' : 'Paused'));
                const badgeCls = isDone ? 'completed' : (isLive ? 'running' : 'paused');
                const metaLine = isDone
                    ? `Completed in ${formatSimClock(run.elapsedSeconds)} • ${formatSimRelativeTime(run.completedAt || run.updatedAt)}`
                    : `${ansCount}/${totalQ} answered • <span ${isLive ? `data-sim-live-clock="${safeId}"` : ''}>${formatSimClock(clockVal)}</span> left • ${isLive ? 'Live' : formatSimRelativeTime(run.updatedAt)}`;
                return `
                    <div class="sim-lib-item">
                        <div>
                            <div class="sim-lib-item-top">
                                <div class="sim-lib-title">${escapeSimHtml(run.title || 'Mock Exam')}</div>
                                <span class="sim-status-badge ${badgeCls}">${badgeText}</span>
                            </div>
                            <div class="sim-lib-meta" style="margin-top: 6px;">${metaLine}</div>
                        </div>
                        <div class="sim-lib-actions">
                            ${isDone
                                ? `<button type="button" class="sim-lib-btn-primary" onclick="reviewSimSession('${safeId}')">View Review</button>
                                   <button type="button" class="sim-lib-btn-secondary" onclick="retakeSimSession('${safeId}')">Retake</button>`
                                : (isLive
                                    ? `<button type="button" class="sim-lib-btn-primary" onclick="returnToActiveSim()">Return</button>
                                       <button type="button" class="sim-lib-btn-secondary" onclick="pauseSimSessionFromLibrary('${safeId}')">${uiIcon('pause')}Pause</button>`
                                    : `<button type="button" class="sim-lib-btn-primary" onclick="continueSimSession('${safeId}')">Continue</button>`)}
                            <button type="button" class="sim-lib-btn-danger" onclick="deleteSimSession('${safeId}')">Delete</button>
                        </div>
                    </div>
                `;
            }).join('')}</div>`;
        }

        function updateSimTimer() {
            if (!APP.sim.active || APP.sim.paused || APP.sim.hiddenAt) return;
            const now = Date.now();
            const deltaSec = Math.floor((now - (APP.sim.lastTickMs || now)) / 1000);
            if (deltaSec < 1) return;
            APP.sim.lastTickMs += deltaSec * 1000;
            const dec = Math.min(APP.sim.remainingSeconds, deltaSec);
            APP.sim.remainingSeconds = Math.max(0, APP.sim.remainingSeconds - dec);
            APP.sim.elapsedSeconds = (APP.sim.elapsedSeconds || 0) + dec;
            updateSimTimerDisplay();
            if (APP.sim.remainingSeconds <= 0) {
                clearInterval(APP.sim.timerInterval);
                alert('Time is up! Submitting exam now.');
                finishSimulatorExam();
                return;
            }
            if ((APP.sim.elapsedSeconds - (APP.sim.lastSavedElapsed || 0)) >= 15) {
                APP.sim.lastSavedElapsed = APP.sim.elapsedSeconds;
                saveCurrentSimSession('running');
            }
        }

        function updateSimTimerDisplay() {
            const str = formatSimClock(APP.sim.remainingSeconds);
            const timeEl = document.getElementById('simTimeRemaining');
            const pillEl = document.getElementById('simTimerDisplay');
            if (timeEl) timeEl.textContent = str;
            if (pillEl) {
                pillEl.classList.toggle('urgent', APP.sim.remainingSeconds < 600);
            }
            if (APP.sim.sessionId && APP.sim.active && !APP.sim.paused) {
                document.querySelectorAll(`[data-sim-live-clock="${APP.sim.sessionId}"]`).forEach(el => {
                    el.textContent = str;
                });
            }
            updateSimTabBadge();
        }

        function renderSimPalette() {
            const pal = document.getElementById('simPaletteContainer');
            if (!pal) return;

            let html = '';
            APP.sim.questions.forEach((q, idx) => {
                const isCurrent = (idx === APP.sim.currentIndex);
                const isAnswered = APP.sim.answers[idx] !== undefined;
                const isFlagged = APP.sim.flags.has(idx);

                let cls = 'palette-btn';
                if (isCurrent) cls += ' current';
                if (isAnswered) cls += ' answered';
                if (isFlagged) cls += ' flagged';

                html += `<button class="${cls}" onclick="jumpSimQuestion(${idx})">${idx + 1}</button>`;
            });
            pal.innerHTML = html;
        }

        function renderSimActiveQuestion() {
            const q = APP.sim.questions[APP.sim.currentIndex];
            if (!q) return;

            document.getElementById('simQuestionIndicator').textContent = `Question ${APP.sim.currentIndex + 1} of ${APP.sim.questions.length}`;
            document.getElementById('simBadgeTerm').textContent = `Mock Exam • Question ${APP.sim.currentIndex + 1}`;
            const secBadge = document.getElementById('simBadgeSection');
            if (secBadge) { secBadge.textContent = ''; secBadge.style.display = 'none'; }
            const topBadge = document.getElementById('simBadgeTopic');
            if (topBadge) { topBadge.textContent = ''; topBadge.style.display = 'none'; }

            // Share button setup
            const simShareBtn = document.getElementById('btnSimShare');
            if (simShareBtn) {
                simShareBtn.onclick = function() { shareQuestion(q.id, this); };
            }

            // Flag state
            const isFlagged = APP.sim.flags.has(APP.sim.currentIndex);
            const flagBtn = document.getElementById('btnSimFlag');
            if (flagBtn) flagBtn.classList.toggle('active', isFlagged);

            // Question body
            const bodyEl = document.getElementById('simQuestionBody');
            /* shared data/figures for chained questions (e.g. Q66-77 on DF_C) shown above the stem */
            let ctxEl = document.getElementById('simContextBlock');
            if (!ctxEl) {
                ctxEl = document.createElement('div');
                ctxEl.id = 'simContextBlock';
                bodyEl.parentNode.insertBefore(ctxEl, bodyEl);
            }
            ctxEl.innerHTML = contextBlockHtml(q, true);
            bodyEl.innerHTML = `<span class="q-num">${APP.sim.currentIndex + 1}.</span><span class="q-stem">${paperMath(formatQuestionStem(q.question))}</span>`;
            const pageNoEl = document.getElementById('simPageNo');
            if (pageNoEl) pageNoEl.textContent = `Page ${APP.sim.currentIndex + 1} of ${APP.sim.questions.length}`;

            // Choices or M2 Written Answer Workspace
            const container = document.getElementById('simChoicesContainer');
            const chosen = APP.sim.answers[APP.sim.currentIndex];
            const qType = getQuestionType(q);

            if (qType === 'mcq') {
                const hasRichChoices = (q.choices || []).some(c => /<(img|pre|table)\b/i.test(String(c || '')));
                container.classList.toggle('choices-grid--stack', hasRichChoices);
                let html = '';
                (q.choices || []).forEach((cText, idx) => {
                    const ltr = CHOICE_LETTERS[idx] || String.fromCharCode(65 + idx);
                    const isSelected = (chosen === ltr);
                    const formattedChoice = paperMath(cText);

                    html += `
                        <button class="choice-btn ${isSelected ? 'selected-correct' : ''}" onclick="selectSimChoice('${ltr}')">
                            <span class="choice-letter">${ltr.toLowerCase()}.</span>
                            <span class="choice-text">${formattedChoice}</span>
                        </button>
                    `;
                });
                container.innerHTML = html;
            } else {
                container.classList.remove('choices-grid--stack');
                const noteVal = (chosen && typeof chosen === 'object') ? (chosen.note || '') : (typeof chosen === 'string' ? chosen : '');
                const isDone = Boolean(chosen && typeof chosen === 'object' && chosen.done);
                container.innerHTML = `
                    <div class="m2-sim-written-box">
                        <textarea class="m2-sim-textarea" placeholder="Write your solution steps / notes here (or solve on paper)..." oninput="saveSimWrittenNote(this.value)">${escapeSimHtml(noteVal)}</textarea>
                        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                            <button type="button" class="btn-mark-done ${isDone ? 'is-done' : ''}" onclick="toggleSimWrittenDone()">
                                ${isDone ? '✓ Completed (Written)' : '○ Mark Written Complete'}
                            </button>
                        </div>
                    </div>
                `;
            }

            // Nav buttons state
            document.getElementById('btnSimPrev').disabled = (APP.sim.currentIndex === 0);
            document.getElementById('btnSimNext').disabled = (APP.sim.currentIndex === APP.sim.questions.length - 1);

            // Trigger math rendering
            renderMathOnElement(bodyEl);
            const ctxBlk = document.getElementById('simContextBlock'); if (ctxBlk) renderMathOnElement(ctxBlk);
            renderMathOnElement(container);
            renderSimPalette();
        }

        function saveSimWrittenNote(val) {
            const idx = APP.sim.currentIndex;
            const prev = APP.sim.answers[idx];
            const prevDone = Boolean(prev && typeof prev === 'object' && prev.done);
            if (!val && !prevDone) {
                delete APP.sim.answers[idx];
            } else {
                APP.sim.answers[idx] = { done: prevDone, note: val };
            }
            saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running', { skipCloud: true });
            renderSimPalette();
        }

        function toggleSimWrittenDone() {
            const idx = APP.sim.currentIndex;
            const q = APP.sim.questions[idx];
            if (!q) return;
            const prev = APP.sim.answers[idx];
            const prevDone = Boolean(prev && typeof prev === 'object' && prev.done);
            const note = (prev && typeof prev === 'object') ? (prev.note || '') : '';
            const nextDone = !prevDone;
            if (!nextDone && !note) {
                delete APP.sim.answers[idx];
            } else {
                APP.sim.answers[idx] = { done: nextDone, note };
            }
            if (nextDone) {
                recordSimulatorAnswerToBank(q, APP.sim.answers[idx], false);
            }
            saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running');
            renderSimActiveQuestion();
        }

        function isSimAnswerCorrect(q, userAns) {
            if (!q) return false;
            if (getQuestionType(q) === 'written') {
                return Boolean(userAns && typeof userAns === 'object' && userAns.done);
            }
            return userAns === q.correct_answer;
        }

        function recordSimulatorAnswerToBank(q, userAns, skipRender) {
            if (!q || !q.id || !userAns) return false;
            let isCorrect = false;
            let selectedVal = userAns;
            if (getQuestionType(q) === 'written') {
                if (!(typeof userAns === 'object' && userAns.done)) return false;
                isCorrect = true;
                selectedVal = 'DONE';
            } else {
                isCorrect = (userAns === q.correct_answer);
            }
            APP.progress[q.id] = {
                selected: selectedVal,
                correct: isCorrect,
                timestamp: Date.now()
            };
            try {
                localStorage.setItem(getProfileProgressKey(), JSON.stringify(APP.progress));
            } catch (e) {}
            if (typeof window !== 'undefined' && window.COE202StudioSync && typeof window.COE202StudioSync.recordBankAttempt === 'function') {
                window.COE202StudioSync.recordBankAttempt(q.id, isCorrect);
            }
            if (!skipRender) {
                if (typeof updateProgressStats === 'function') updateProgressStats();
                if (typeof scheduleCloudSync === 'function') scheduleCloudSync();
            }
            return true;
        }

        function selectSimChoice(ltr) {
            APP.sim.answers[APP.sim.currentIndex] = ltr;
            recordSimulatorAnswerToBank(APP.sim.questions[APP.sim.currentIndex], ltr, false);
            saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running');
            renderSimActiveQuestion();
        }

        function clearSimChoice() {
            delete APP.sim.answers[APP.sim.currentIndex];
            saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running');
            renderSimActiveQuestion();
        }

        function toggleSimFlag() {
            const idx = APP.sim.currentIndex;
            if (APP.sim.flags.has(idx)) {
                APP.sim.flags.delete(idx);
            } else {
                APP.sim.flags.add(idx);
            }
            saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running', { skipCloud: true });
            renderSimActiveQuestion();
        }

        function navigateSimQuestion(delta) {
            const nextIdx = APP.sim.currentIndex + delta;
            if (nextIdx >= 0 && nextIdx < APP.sim.questions.length) {
                APP.sim.currentIndex = nextIdx;
                saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running', { skipCloud: true });
                renderSimActiveQuestion();
            }
        }

        function jumpSimQuestion(idx) {
            APP.sim.currentIndex = idx;
            saveCurrentSimSession(APP.sim.paused ? 'paused' : 'running', { skipCloud: true });
            renderSimActiveQuestion();
        }

        function confirmSubmitSimulator() {
            const total = APP.sim.questions.length;
            const answered = Object.keys(APP.sim.answers).length;
            const unanswered = total - answered;

            let msg = `You have answered ${answered} of ${total} questions.`;
            if (unanswered > 0) {
                msg += `\n\nWarning: ${unanswered} question(s) are unanswered!`;
            }
            msg += `\n\nAre you sure you want to finish and submit the exam?`;

            if (confirm(msg)) {
                finishSimulatorExam();
            }
        }

        function renderSimResultsScreen(timeSpentSeconds) {
            const total = APP.sim.questions.length;
            const minsSpent = Math.floor(timeSpentSeconds / 60);
            const secsSpent = timeSpentSeconds % 60;
            let correctCount = 0;
            const secStats = {};

            APP.sim.questions.forEach((q, idx) => {
                const userAns = APP.sim.answers[idx];
                const isCorrect = isSimAnswerCorrect(q, userAns);
                if (isCorrect) correctCount++;
                if (!secStats[q.section]) secStats[q.section] = { total: 0, correct: 0 };
                secStats[q.section].total++;
                if (isCorrect) secStats[q.section].correct++;
            });

            const pct = total ? Math.round((correctCount / total) * 100) : 0;
            showSimScreen('results');

            document.getElementById('simFinalScore').textContent = `${correctCount} / ${total}`;
            const badgeEl = document.getElementById('simScorePercentBadge');
            badgeEl.textContent = `${pct}% • ${getGradeText(pct)}`;
            badgeEl.className = pct >= 75 ? 'score-percent-badge pass' : 'score-percent-badge warn';

            document.getElementById('simTimeElapsedText').textContent = `Completed in ${minsSpent} mins ${secsSpent} secs`;

            const secContainer = document.getElementById('simSectionBreakdown');
            let secHtml = '';
            for (const [sec, data] of Object.entries(secStats)) {
                const secPct = Math.round((data.correct / data.total) * 100);
                secHtml += `
                    <div class="sec-stat-row">
                        <div class="sec-stat-meta">
                            <span style="font-weight: 700; color: var(--text-main);">${sectionTitle(sec)}</span>
                            <span style="font-family: var(--font-mono); color: var(--accent-sky);">${data.correct}/${data.total} (${secPct}%)</span>
                        </div>
                        <div class="sec-progress-bar">
                            <div class="sec-progress-fill" style="width: ${secPct}%;"></div>
                        </div>
                    </div>
                `;
            }
            secContainer.innerHTML = secHtml;

            renderSimReviewCards();
            if (typeof renderSimFilterUI === 'function') renderSimFilterUI();
            if (typeof renderSimLibrary === 'function') renderSimLibrary();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function finishSimulatorExam() {
            clearInterval(APP.sim.timerInterval);
            APP.sim.active = false;
            APP.sim.paused = false;
            APP.sim.viewingLibrary = false;
            APP.sim.hiddenAt = null;
            APP.sim.hiddenRemainingSeconds = null;
            APP.sim.hiddenElapsedSeconds = null;
            APP.sim.pauseReason = null;
            updateSimTabBadge();

            const timeSpentSeconds = APP.sim.elapsedSeconds > 0
                ? APP.sim.elapsedSeconds
                : Math.max(0, Math.round((Date.now() - APP.sim.startTime) / 1000));

            let correctCount = 0;
            let recordedAny = false;

            APP.sim.questions.forEach((q, idx) => {
                const userAns = APP.sim.answers[idx];
                if (isSimAnswerCorrect(q, userAns)) correctCount++;
                if (userAns !== undefined && recordSimulatorAnswerToBank(q, userAns, true)) {
                    recordedAny = true;
                }
            });

            saveCurrentSimSession('completed', {
                scoreCorrect: correctCount,
                scoreTotal: APP.sim.questions.length
            });

            if (recordedAny) {
                if (typeof updateProgressStats === 'function') updateProgressStats();
                if (typeof applyFilters === 'function') applyFilters();
            }
            if (typeof scheduleCloudSync === 'function') scheduleCloudSync();

            renderSimResultsScreen(timeSpentSeconds);
        }

        function getGradeText(pct) {
            if (pct >= 90) return 'EXCELLENT (Grade A+)';
            if (pct >= 85) return 'VERY GOOD (Grade A)';
            if (pct >= 75) return 'GOOD (Grade B)';
            if (pct >= 60) return 'SATISFACTORY (Grade C)';
            return 'NEEDS PRACTICE';
        }

        function renderSimReviewCards() {
            const listEl = document.getElementById('simReviewQuestionsList');
            if (!listEl) return;

            // Running header, same as the paper in practice mode
            let html = `
                <div class="paper-pagehead">
                    <span>COE 202, Full Syllabus + Exam Bank + Major 2 Review</span>
                    <span class="paper-pagehead-end"><span>Review · ${APP.sim.questions.length} questions</span></span>
                </div>
            `;

            APP.sim.questions.forEach((q, idx) => {
                const userAns = APP.sim.answers[idx];
                const qType = getQuestionType(q);
                const isCorrect = isSimAnswerCorrect(q, userAns);

                let middleHtml = '';
                let statusBadge = '';
                if (qType === 'mcq') {
                    let choicesHtml = '';
                    (q.choices || []).forEach((cText, cIdx) => {
                        const ltr = CHOICE_LETTERS[cIdx] || String.fromCharCode(65 + cIdx);
                        let btnClass = 'choice-btn';
                        if (userAns === ltr) {
                            btnClass += isCorrect ? ' selected-correct' : ' selected-incorrect';
                        } else if (ltr === q.correct_answer) {
                            btnClass += ' reveal-correct';
                        }
                        choicesHtml += `
                            <div class="${btnClass}">
                                <span class="choice-letter">${ltr.toLowerCase()}.</span>
                                <span class="choice-text">${paperMath(cText)}</span>
                            </div>
                        `;
                    });
                    const hasRichChoices = (q.choices || []).some(c => /<(img|pre|table)\b/i.test(String(c || '')));
                    middleHtml = `<div class="choices-grid${hasRichChoices ? ' choices-grid--stack' : ''}">${choicesHtml}</div>`;
                    statusBadge = isCorrect ? '✓ Correct' : (userAns ? `✗ Incorrect (You chose ${userAns})` : '○ Unanswered');
                } else {
                    const note = (userAns && typeof userAns === 'object') ? (userAns.note || '') : '';
                    middleHtml = note ? `<div class="m2-answer-box" style="margin-bottom:8px;"><strong>Your Notes:</strong><pre style="margin-top:6px;">${escapeSimHtml(note)}</pre></div>` : '';
                    statusBadge = isCorrect ? '✓ Completed' : '○ Review Key';
                }

                html += `
                    <div class="q-card ${isCorrect ? 'status-correct' : 'status-incorrect'}">
                        <div class="q-card-header">
                            <div class="q-meta-badges">
                                <span class="badge-term">Q${idx + 1} (booklet ${q.number})</span>
                                <span class="badge-section">Topic ${q.topicId} · ${q.sectionTitle || q.section}</span>
                                <span class="badge-topic">${q.topic || ''}</span>
                            </div>
                            <div class="q-header-actions">
                                <button class="btn-share" onclick="shareQuestion('${q.id}', this)" title="Copy question for AI chat" aria-label="Copy question for AI chat">
                                    <svg class="icon-share" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="18" cy="5" r="3"></circle>
                                        <circle cx="6" cy="12" r="3"></circle>
                                        <circle cx="18" cy="19" r="3"></circle>
                                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                                    </svg>
                                </button>
                                <span class="q-review-status ${isCorrect ? 'ok' : 'bad'}">
                                    ${statusBadge}
                                </span>
                            </div>
                        </div>

                        ${contextBlockHtml(q, false)}
                        <div class="q-body-text"><span class="q-num">${idx + 1}.</span><span class="q-stem">${paperMath(formatQuestionStem(q.question))}</span></div>

                        ${middleHtml}

                        <div class="m2-answer-box revealed">
                            <div class="m2-key-content">
                                ${qType === 'mcq' ? `<div style="font-weight:700;margin-bottom:4px;">Official Answer: (${String(q.correct_answer || '').toLowerCase()})</div>` : ''}
                                ${q.solution || ''}
                            </div>
                        </div>
                        ${explanationHtml(q)}
                    </div>
                `;
            });

            listEl.innerHTML = html;
            renderMathOnElement(listEl);
        }

        function retakeSimulator() {
            showSimScreen('setup');
            if (typeof renderSimFilterUI === 'function') renderSimFilterUI();
            if (typeof renderSimLibrary === 'function') renderSimLibrary();
        }

        /* ========================================================
           PRINTABLE EXAM VIEW GENERATION
           ======================================================== */
        function generatePrintLayout() {
            const setVal = document.getElementById('printSetSelect').value;
            const incKey = document.getElementById('printIncludeKey').checked;

            let printQs = [];
            if (setVal.startsWith('RANDOM_')) {
                const count = parseInt(setVal.split('_')[1], 10);
                printQs = pickBalancedMock(count);
            } else {
                printQs = getOfficialSetQuestions(setVal);
            }

            const qListEl = document.getElementById('printQuestionsList');
            const keyTableEl = document.getElementById('printAnswerKeyBody');
            const keySection = document.getElementById('printAnswerKeySection');

            const headEl = document.getElementById('printPageHeadText');
            if (headEl) {
                headEl.textContent = `ISE 291, ${setVal.startsWith('RANDOM_') ? 'Random mock' : formatSimTermLabel(setVal)}`;
            }

            let qHtml = '';
            let keyHtml = '';

            let lastPrintCtx = null;
            printQs.forEach((q, idx) => {
                const qType = getQuestionType(q);
                let bodyPrintHtml = '';
                if (q.context && q.qGroup !== lastPrintCtx) {
                    qHtml += `<div class="print-question-item print-context-item">${paperMath(q.context)}</div>`;
                }
                lastPrintCtx = q.context ? q.qGroup : null;
                if (qType === 'mcq') {
                    let choicesHtml = '';
                    (q.choices || []).forEach((cText, cIdx) => {
                        const isCorr = (CHOICE_LETTERS[cIdx] === q.correct_answer);
                        choicesHtml += `
                            <div class="print-choice-col" style="${(incKey && isCorr) ? 'color:#b80000;font-weight:700;background:#fff3a1;padding:2px 4px;border-radius:3px;' : ''}">
                                <strong>${String.fromCharCode(97 + cIdx)}.</strong>
                                <span>${paperMath(cText)}</span>
                            </div>
                        `;
                    });
                    const hasRichChoices = (q.choices || []).some(c => /<(img|pre|table)\b/i.test(String(c || '')));
                    bodyPrintHtml = `<div class="print-choices-grid${hasRichChoices ? ' choices-grid--stack' : ''}">${choicesHtml}</div>`;
                } else {
                    const boxH = q.answerBoxHeight || '160px';
                    bodyPrintHtml = `
                        <div class="m2-answer-box" style="min-height:${boxH};margin-inline-start:0;background:#fff;">
                            ${incKey ? `<div class="m2-key-content">${q.solution || ''}</div>` : ''}
                        </div>
                    `;
                }

                qHtml += `
                    <div class="print-question-item">
                        <div class="print-q-meta">[Booklet ${q.number || ''} • Topic ${q.topicId} · ${q.sectionTitle || q.section} • ${q.topic || ''}]</div>
                        <div class="print-q-row"><span class="q-num">${idx + 1}.</span><span class="q-stem">${paperMath(formatQuestionStem(q.question))}</span></div>
                        ${bodyPrintHtml}
                    </div>
                `;

                keyHtml += `
                    <tr>
                        <td><strong>${idx + 1}</strong></td>
                        <td style="font-weight: 800; font-size: 13px;">${qType === 'mcq' ? q.correct_answer : 'See Box'}</td>
                        <td>${q.number}</td>
                        <td style="text-align: start;">${q.topic || ''}</td>
                    </tr>
                `;
            });

            qListEl.innerHTML = qHtml;
            keyTableEl.innerHTML = keyHtml;
            keySection.style.display = incKey ? 'block' : 'none';

            // KaTeX render print area
            renderMathOnElement(document.getElementById('printSheetPaper'));
            renderPrintOriginals(setVal);
            buildPdfPages(setVal, incKey);
        }

        /* ========================================================
           PRINT VIEW: original PDFs + paginated "real exam" pages
           ======================================================== */
        function renderPrintOriginals(setVal) {
            const box = document.getElementById('printOriginals');
            if (!box) return;
            const src = (window.ISE_BANK && window.ISE_BANK.source) || 'originals/ISE291_Final_Practice_Questions.pdf';
            box.innerHTML = '<b>Original file:</b> ' +
                '<a href="' + src + '" target="_blank" rel="noopener">Final Exam Practice Questions (PDF, questions + answer key)</a>' +
                '<span class="pdf-originals-hint">' + (setVal.startsWith('RANDOM_')
                    ? 'This is a random mock drawn evenly from Topics 6–9. Each question shows its booklet number so you can find it in the original.'
                    : 'Open the original next to this page to check every question was copied correctly.') + '</span>';
        }

        let pdfBuildToken = 0;
        function buildPdfPages(setVal, incKey) {
            const token = ++pdfBuildToken;
            const src = document.getElementById('printSheetPaper');
            const out = document.getElementById('printPages');
            if (!src || !out) return;
            const isMock = setVal.startsWith('RANDOM_');
            const termLabel = isMock ? 'Mock Final Exam' : 'Final Exam Practice – ' + formatSimTermLabel(setVal);

            const mkPage = (host) => {
                const p = document.createElement('div');
                p.className = 'pdf-page';
                p.innerHTML = '<div class="pdf-runhead"><span>ISE 291 – ' + termLabel + '</span><span>King Fahd University of Petroleum &amp; Minerals</span></div>' +
                    '<div class="pdf-content"></div><div class="pdf-foot"><span class="pdf-pn"></span></div>';
                host.appendChild(p);
                return p;
            };

            const run = () => {
                if (token !== pdfBuildToken) return;
                // cover block: a clean, realistic header (no colored badges / study metadata)
                const cover = document.createElement('div');
                cover.className = 'pdf-cover';
                cover.innerHTML =
                    '<div class="pdf-uni">King Fahd University of Petroleum &amp; Minerals</div>' +
                    '<div class="pdf-dept">Industrial &amp; Systems Engineering Department</div>' +
                    '<div class="pdf-course">ISE 291: Introduction to Data Science</div>' +
                    '<div class="pdf-exam">' + (isMock ? 'Mock Final Exam' : 'Final Exam Practice Questions') + '</div>' +
                    '<div class="pdf-term">Term 261 · ' + (isMock ? 'Random mixed questions, Topics 6–9' : formatSimTermLabel(setVal)) + '</div>' +
                    '<table class="pdf-info"><tr><td class="k">Name</td><td colspan="3"></td></tr>' +
                    '<tr><td class="k">Student ID</td><td></td><td class="k" style="width:16%">Section</td><td style="width:18%"></td></tr></table>' +
                    '<div class="pdf-rules"><b>Instructions:</b><ol><li>Write your name, ID and section above.</li>' +
                    '<li>Each question has five options and exactly one correct answer.</li>' +
                    '<li>Mobile phones and smart watches are <b>NOT</b> allowed in the exam hall.</li></ol></div>';
                const blocks = [{ node: cover }];
                src.querySelectorAll('#printQuestionsList > .print-question-item').forEach((q) => {
                    const c = q.cloneNode(true);
                    const stem = c.querySelector('.q-stem'), num = c.querySelector('.q-num');
                    if (stem && num && /^\s*(Q\s*)?\d+\s*[\.\)]/i.test(stem.textContent)) num.textContent = '';
                    blocks.push({ node: c });
                });
                const keySec = document.getElementById('printAnswerKeySection');
                if (incKey && keySec) blocks.push({ node: keySec.cloneNode(true), newPage: true });

                // measure inside an off-screen page so heights match the real page width
                const meas = document.createElement('div');
                meas.className = 'pdf-measure';
                document.body.appendChild(meas);
                const mc = mkPage(meas).querySelector('.pdf-content');
                blocks.forEach((b) => { b.node.removeAttribute('id'); b.node.style.display = ''; mc.appendChild(b.node); });
                const imgs = Array.from(mc.querySelectorAll('img'));
                Promise.all(imgs.map((i) => i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))).then(() => {
                    if (token !== pdfBuildToken) { meas.remove(); return; }
                    const limit = mc.clientHeight;
                    const hs = blocks.map((b) => {
                        const cs = getComputedStyle(b.node);
                        return b.node.offsetHeight + parseFloat(cs.marginTop || 0) + parseFloat(cs.marginBottom || 0);
                    });
                    out.innerHTML = '';
                    let page = mkPage(out), content = page.querySelector('.pdf-content'), used = 0;
                    const pages = [page];
                    blocks.forEach((b, i) => {
                        if ((b.newPage && used > 0) || (used + hs[i] > limit && used > 0)) {
                            page = mkPage(out); content = page.querySelector('.pdf-content'); used = 0; pages.push(page);
                        }
                        content.appendChild(b.node); used += hs[i];
                        // a single question taller than A4 (long worked key): let this page grow rather than cut it
                        if (used > limit) page.style.height = (used + 142) + 'px';
                    });
                    pages[0].querySelector('.pdf-runhead').style.visibility = 'hidden';
                    pages.forEach((p, i) => { p.querySelector('.pdf-pn').textContent = 'Page ' + (i + 1) + ' of ' + pages.length; });
                    meas.remove();
                    fitPdfPages();
                });
            };
            // let KaTeX finish (it may defer itself until the library loads)
            setTimeout(run, typeof renderMathInElement === 'function' ? 60 : 400);
        }

        function fitPdfPages() {
            const out = document.getElementById('printPages');
            if (!out) return;
            const avail = out.clientWidth - 16;
            const s = Math.min(1, avail / 794);
            out.querySelectorAll('.pdf-page').forEach((p) => {
                if (s < 1 && s > 0) { p.style.transform = 'scale(' + s + ')'; p.style.marginBottom = (22 - 1123 * (1 - s)) + 'px'; }
                else { p.style.transform = ''; p.style.marginBottom = ''; }
            });
        }
        window.addEventListener('resize', fitPdfPages);
        if (window.ResizeObserver) {
            const pp = document.getElementById('printPages');
            if (pp) new ResizeObserver(() => fitPdfPages()).observe(pp);
        }
        window.addEventListener('beforeprint', () => document.querySelectorAll('#printPages .pdf-page').forEach((p) => { p.style.transform = ''; p.style.marginBottom = ''; }));
        window.addEventListener('afterprint', fitPdfPages);

        /* ========================================================
           UTILITY FUNCTIONS: KATEX & SHUFFLE
           ======================================================== */
        function ensureMathDelimiters(text) {
            if (!text) return '';
            // If string has LaTeX commands like \frac, \sqrt, \partial but no $, wrap in $
            if (text.includes('\\') && !text.includes('$')) {
                return '$' + text + '$';
            }
            return text;
        }

        function renderMathOnElement(elem) {
            if (!elem) return;
            if (typeof renderMathInElement === 'function') {
                try {
                    renderMathInElement(elem, {
                        delimiters: [
                            { left: '$$', right: '$$', display: true },
                            { left: '$', right: '$', display: false },
                            { left: '\\(', right: '\\)', display: false },
                            { left: '\\[', right: '\\]', display: true }
                        ],
                        throwOnError: false
                    });
                } catch (err) {
                    console.warn('KaTeX render warning:', err);
                }
            } else {
                setTimeout(() => renderMathOnElement(elem), 50);
            }
        }

        
        function handleBackToNotes(e) {
            if (e) e.preventDefault();
            window.location.href = 'index.html';
            return false;
        }

        function onKaTeXLoaded() {
            if (typeof APP !== 'undefined') {
                if (APP.currentTab === 'practice') {
                    const container = document.getElementById('questionsContainer');
                    if (container) renderMathOnElement(container);
                } else if (APP.currentTab === 'simulator') {
                    const bodyEl = document.getElementById('simQuestionBody');
                    const choicesEl = document.getElementById('simChoicesContainer');
                    if (bodyEl) renderMathOnElement(bodyEl);
                    if (choicesEl) renderMathOnElement(choicesEl);
                }
            }
        }

        function shuffleArray(arr) {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
            return arr;
        }
