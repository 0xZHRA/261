/* 261 sync API: optional temporary accounts and live progress sync.
   - Accounts, sessions and rate limits live in D1.
   - Each account's synced documents (one per course, plus settings) live in
     that account's own Durable Object, which also holds the open WebSocket
     connections and pushes every change to the account's other devices.
   - An account expires at the end of the weeks chosen. It can be extended
     in its last days; once it expires, the account, its sessions and its
     synced data are deleted (at the next request or the minute cron, whichever
     comes first). Progress stays in each device's own browser storage.
   Passwords never reach the server: the browser stretches the password with
   PBKDF2 and sends the result, which the server salts and hashes again. */
import { DurableObject } from 'cloudflare:workers';

const MIN = 60e3, DAY = 864e5, WEEK = 7 * DAY;
const EXTEND_WINDOW = 3 * DAY;      /* extending opens this long before expiry */
const MAX_WEEKS = 4;                /* longest choice when creating or extending */
const MAX_ACCOUNTS = 2000;          /* keeps the free tier safe from mass sign-ups */
const DOC_MAX = 512 * 1024;
const USER_RE = /^[a-z0-9][a-z0-9._-]{2,23}$/;
const KEY_RE = /^[a-z0-9_]{1,24}$/;
const HEX64 = /^[0-9a-f]{64}$/;

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : null);
const ts = (r) => +(r && (r.timestamp || r.ts)) || 0;
const qok = (q) => typeof q === 'string' && q.length > 0 && q.length <= 80;

function allowedOrigin(o, env) {
    if (!o) return true;                                  /* not a browser */
    const list = String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
    return list.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}
function corsHeaders(req, env) {
    const o = req.headers.get('Origin');
    const h = { Vary: 'Origin' };
    if (o && allowedOrigin(o, env)) Object.assign(h, {
        'Access-Control-Allow-Origin': o,
        'Access-Control-Allow-Headers': 'Authorization, Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Max-Age': '86400'
    });
    return h;
}
const json = (data, status) => new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const fail = (status, code, message) => json({ error: code, message }, status);

async function readBody(req) {
    const t = await req.text();
    if (t.length > DOC_MAX + 16384) throw Object.assign(new Error('too large'), { status: 413 });
    try { return obj(JSON.parse(t || '{}')) || {}; } catch (e) { return {}; }
}

/* fixed-window counters in D1 */
async function hit(env, k, windowMs) {
    const now = Date.now();
    const r = await env.DB.prepare(
        'INSERT INTO limits (k, n, until) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET ' +
        'n = CASE WHEN until <= ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until <= ?3 THEN ?2 ELSE until END RETURNING n'
    ).bind(k, now + windowMs, now).first();
    return r ? r.n : 1;
}
async function over(env, k, max) {
    const r = await env.DB.prepare('SELECT n, until FROM limits WHERE k = ?').bind(k).first();
    return !!r && r.until > Date.now() && r.n >= max;
}
const ipKey = (req) => sha('ip|' + (req.headers.get('CF-Connecting-IP') || 'local'));

const isPerm = (a) => +a.expires_at === 0;
const pub = (a) => ({ username: a.username, createdAt: a.created_at, expiresAt: a.expires_at, permanent: isPerm(a), extendFrom: isPerm(a) ? 0 : a.expires_at - EXTEND_WINDOW, maxWeeks: MAX_WEEKS });
const room = (env, id) => env.ROOM.get(env.ROOM.idFromName(id));

async function newSession(env, accountId) {
    const token = rand(32);
    await env.DB.batch([
        env.DB.prepare('INSERT INTO sessions (token_hash, account_id, created_at) VALUES (?, ?, ?)').bind(await sha(token), accountId, Date.now()),
        /* at most 20 signed-in devices; the oldest sign-in drops off */
        env.DB.prepare('DELETE FROM sessions WHERE account_id = ?1 AND token_hash NOT IN (SELECT token_hash FROM sessions WHERE account_id = ?1 ORDER BY created_at DESC LIMIT 20)').bind(accountId)
    ]);
    return token;
}

/* deletes the synced data first; if that fails the account stays and the cron retries */
async function removeAccount(env, id) {
    await room(env, id).wipe();
    await env.DB.batch([
        env.DB.prepare('DELETE FROM sessions WHERE account_id = ?').bind(id),
        env.DB.prepare('DELETE FROM accounts WHERE id = ?').bind(id)
    ]);
}

async function auth(req, env, ctx) {
    const h = req.headers.get('Authorization') || '';
    const t = h.startsWith('Bearer ') ? h.slice(7).trim() : (new URL(req.url).searchParams.get('token') || '');
    if (!HEX64.test(t)) return null;
    const th = await sha(t);
    const a = await env.DB.prepare('SELECT a.* FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.token_hash = ?').bind(th).first();
    if (!a) return null;
    if (!isPerm(a) && a.expires_at <= Date.now()) { ctx.waitUntil(removeAccount(env, a.id).catch(() => {})); return { expired: true }; }
    a.th = th;
    return a;
}
const authFail = (a) => (a && a.expired ? fail(401, 'expired', 'This account expired and was deleted.') : fail(401, 'auth', 'Signed out. Sign in again.'));

async function signup(req, env) {
    const b = await readBody(req);
    const username = String(b.username || '').trim().toLowerCase(), key = String(b.key || ''), weeks = Math.floor(+b.weeks);
    if (!USER_RE.test(username)) return fail(400, 'username', 'Use 3 to 24 letters, numbers, dots, dashes or underscores, starting with a letter or number.');
    if (!HEX64.test(key)) return fail(400, 'key', 'The password could not be prepared. Reload the page and try again.');
    if (!(weeks >= 1 && weeks <= MAX_WEEKS)) return fail(400, 'weeks', 'Pick 1 to ' + MAX_WEEKS + ' weeks.');
    const now = Date.now();
    const old = await env.DB.prepare('SELECT id, expires_at FROM accounts WHERE username = ?').bind(username).first();
    if (old && (isPerm(old) || old.expires_at > now)) return fail(409, 'taken', 'That username is taken. Pick another one.');
    if (old) await removeAccount(env, old.id);
    const ip = await ipKey(req);
    if (await over(env, 'su:' + ip, 20)) return fail(429, 'rate', 'Too many new accounts from this network today. Try again tomorrow.');
    const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM accounts').first();
    if (count && count.n >= MAX_ACCOUNTS) return fail(503, 'full', 'No room for new accounts right now. Try again in a few days.');
    const id = rand(16), salt = rand(16), exp = now + weeks * WEEK;
    try {
        await env.DB.prepare('INSERT INTO accounts (id, username, salt, hash, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)')
            .bind(id, username, salt, await sha(salt + ':' + key), now, exp).run();
    } catch (e) {
        if (/UNIQUE/i.test(String(e && e.message))) return fail(409, 'taken', 'That username is taken. Pick another one.');
        throw e;
    }
    await hit(env, 'su:' + ip, DAY);
    return json({ token: await newSession(env, id), account: pub({ username, created_at: now, expires_at: exp }) });
}

async function login(req, env) {
    const b = await readBody(req);
    const username = String(b.username || '').trim().toLowerCase(), key = String(b.key || '');
    if (!USER_RE.test(username) || !HEX64.test(key)) return fail(401, 'login', 'Wrong username or password.');
    const ip = await ipKey(req), uk = 'lu:' + username, ik = 'li:' + ip;
    if ((await over(env, uk, 10)) || (await over(env, ik, 60))) return fail(429, 'rate', 'Too many tries. Wait 15 minutes, then try again.');
    let a = await env.DB.prepare('SELECT * FROM accounts WHERE username = ?').bind(username).first();
    if (a && !isPerm(a) && a.expires_at <= Date.now()) { await removeAccount(env, a.id); a = null; }
    if (!a || !same(await sha(a.salt + ':' + key), a.hash)) {
        await hit(env, uk, 15 * MIN); await hit(env, ik, 15 * MIN);
        return fail(401, 'login', 'Wrong username or password. Accounts are deleted when they expire.');
    }
    return json({ token: await newSession(env, a.id), account: pub(a) });
}

async function extend(req, env, a) {
    if (isPerm(a)) return json({ account: pub(a) });
    const b = await readBody(req), weeks = Math.floor(+b.weeks), now = Date.now();
    if (!(weeks >= 1 && weeks <= MAX_WEEKS)) return fail(400, 'weeks', 'Pick 1 to ' + MAX_WEEKS + ' weeks.');
    if (now < a.expires_at - EXTEND_WINDOW) return fail(409, 'early', 'You can extend in the last 3 days before the account expires.');
    const exp = a.expires_at + weeks * WEEK;
    const r = await env.DB.prepare('UPDATE accounts SET expires_at = ? WHERE id = ? AND expires_at = ?').bind(exp, a.id, a.expires_at).run();
    if (!r.meta || !r.meta.changes) return fail(409, 'retry', 'The account changed on another device. Try again.');
    const acc = pub(Object.assign({}, a, { expires_at: exp }));
    await room(env, a.id).announce({ t: 'account', account: acc });
    return json({ account: acc });
}

async function live(req, env, ctx, url) {
    if (req.headers.get('Upgrade') !== 'websocket') return fail(426, 'upgrade', 'Expected a WebSocket.');
    if (!allowedOrigin(req.headers.get('Origin'), env)) return fail(403, 'origin', 'Origin not allowed.');
    const a = await auth(req, env, ctx);
    if (!a || a.expired) {
        /* accept and close at once, so the page can tell "signed out" from "offline" */
        const pair = new WebSocketPair();
        pair[1].accept();
        pair[1].send(JSON.stringify({ t: a && a.expired ? 'gone' : 'auth' }));
        pair[1].close(4001, 'auth');
        return new Response(null, { status: 101, webSocket: pair[0] });
    }
    const fwd = new Request(req.url, req);
    fwd.headers.set('X-Cid', (url.searchParams.get('cid') || '').slice(0, 40));
    return room(env, a.id).fetch(fwd);
}

async function route(req, env, ctx) {
    const url = new URL(req.url), p = url.pathname.replace(/\/+$/, '') || '/', m = req.method;
    if (p === '/' || p === '/v1') return json({ ok: true, service: '261 sync' });
    if (p === '/v1/live') return live(req, env, ctx, url);
    if (p === '/v1/signup' && m === 'POST') return signup(req, env);
    if (p === '/v1/login' && m === 'POST') return login(req, env);
    const a = await auth(req, env, ctx);
    if (!a || a.expired) return authFail(a);
    if (p === '/v1/state' && m === 'GET') return json({ account: pub(a), docs: await room(env, a.id).getAll() });
    const dm = /^\/v1\/doc\/([a-z0-9_]{1,24})$/.exec(p);
    if (dm && m === 'POST') {
        const b = await readBody(req);
        const r = await room(env, a.id).put(dm[1], obj(b.patch) || {}, String(b.cid || '').slice(0, 40));
        if (r.error === 'size') return fail(413, 'size', 'This course has too much synced data.');
        if (r.error === 'rate') return fail(429, 'rate', 'Too many changes at once. Slow down a little.');
        return json(r);
    }
    if (p === '/v1/extend' && m === 'POST') return extend(req, env, a);
    if (p === '/v1/logout' && m === 'POST') { await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(a.th).run(); return json({ ok: true }); }
    if (p === '/v1/account' && m === 'DELETE') { if (isPerm(a)) return fail(403, 'permanent', 'This admin account cannot be deleted.'); await removeAccount(env, a.id); return json({ ok: true }); }
    return fail(404, 'route', 'Not found.');
}

export default {
    async fetch(req, env, ctx) {
        const h = corsHeaders(req, env);
        if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
        let res;
        try { res = await route(req, env, ctx); }
        catch (e) {
            console.log('error', e && (e.stack || e.message || e));
            res = fail(e && e.status === 413 ? 413 : 500, 'server', e && e.status === 413 ? 'Too much data in one request.' : 'Something went wrong. Try again.');
        }
        if (res.status === 101) return res;
        const out = new Response(res.body, res);
        Object.keys(h).forEach((k) => out.headers.set(k, h[k]));
        return out;
    },
    /* every minute: delete expired accounts with their data, and old rate-limit rows */
    async scheduled(ev, env, ctx) {
        const now = Date.now();
        const { results } = await env.DB.prepare('SELECT id FROM accounts WHERE expires_at > 0 AND expires_at <= ? LIMIT 200').bind(now).all();
        for (const r of results || []) {
            try { await removeAccount(env, r.id); } catch (e) { console.log('cleanup failed', r.id, e && e.message); }
        }
        await env.DB.prepare('DELETE FROM limits WHERE until <= ?').bind(now).run();
    }
};

/* Last-writer-wins merge, the same rules the page uses: answers by their
   timestamp, deletions and resets as dated tombstones, saved questions as
   [on, time], notes read/progress, watched videos, struck choices, active
   mock run, and finished mock exams by id. Returns only what actually changed
   (sent on to other devices), or null. */
export function mergeDoc(doc, p) {
    if (!obj(p)) return null;
    const eff = {};
    let ch = false;
    const pf = obj(p.prefs);
    if (pf && obj(pf.v) && (+pf.ts || 0) > (+(doc.prefs && doc.prefs.ts) || 0) && JSON.stringify(pf.v).length < 16000) {
        doc.prefs = { v: pf.v, ts: +pf.ts }; eff.prefs = doc.prefs; ch = true;
    }
    const pm = obj(p.meta), pp = obj(p.progress);
    if (pm || pp) {
        const M = doc.meta = obj(doc.meta) || {};
        M.del = obj(M.del) || {}; M.bk = obj(M.bk) || {}; M.resetAt = +M.resetAt || 0;
        const P = doc.progress = obj(doc.progress) || {};
        const em = {}, ep = {};
        if (pm) {
            const r = +pm.resetAt || 0;
            if (r > M.resetAt) { M.resetAt = r; em.resetAt = r; ch = true; for (const q in P) if (ts(P[q]) <= r) delete P[q]; }
            const dl = obj(pm.del) || {};
            for (const q in dl) {
                const t = +dl[q] || 0;
                if (!qok(q) || t <= (M.del[q] || 0)) continue;
                M.del[q] = t; (em.del = em.del || {})[q] = t; ch = true;
                if (P[q] && ts(P[q]) <= t) delete P[q];
            }
            const bk = obj(pm.bk) || {};
            for (const q in bk) {
                const v = bk[q];
                if (!qok(q) || !Array.isArray(v)) continue;
                const t = +v[1] || 0, cur = M.bk[q];
                if (cur && t <= (+cur[1] || 0)) continue;
                M.bk[q] = [v[0] ? 1 : 0, t]; (em.bk = em.bk || {})[q] = M.bk[q]; ch = true;
            }
        }
        if (pp) for (const q in pp) {
            const rec = obj(pp[q]);
            if (!qok(q) || !rec) continue;
            const a = ts(rec);
            if (!a || a <= M.resetAt || a <= (M.del[q] || 0)) continue;
            if (P[q] && a <= ts(P[q])) continue;
            if (JSON.stringify(rec).length > 4000) continue;
            P[q] = rec; ep[q] = rec; ch = true;
        }
        if (Object.keys(em).length) eff.meta = em;
        if (Object.keys(ep).length) eff.progress = ep;
    }
    /* notes read checkmarks and scroll progress */
    const nt = obj(p.notes);
    if (nt) {
        const N = doc.notes = obj(doc.notes) || {};
        const en = {};
        const nr = obj(nt.read);
        if (nr) {
            const DR = N.read = obj(N.read) || {}, er = {};
            for (const id in nr) {
                const v = nr[id];
                if (!id || id.length > 64 || !Array.isArray(v)) continue;
                const t = +v[1] || 0, cur = DR[id];
                if (cur && t <= (+cur[1] || 0)) continue;
                DR[id] = [v[0] ? 1 : 0, t]; er[id] = DR[id]; ch = true;
            }
            if (Object.keys(er).length) en.read = er;
        }
        const np = obj(nt.prog);
        if (np) {
            const DP = N.prog = obj(N.prog) || {}, ep = {};
            for (const id in np) {
                const v = np[id];
                if (!id || id.length > 64 || !Array.isArray(v)) continue;
                const f = Math.max(0, Math.min(1, +v[0] || 0)), t = +v[1] || 0, cur = DP[id];
                if (cur && (t < (+cur[1] || 0) || (t === (+cur[1] || 0) && f <= (+cur[0] || 0)))) continue;
                DP[id] = [f, t]; ep[id] = DP[id]; ch = true;
            }
            if (Object.keys(ep).length) en.prog = ep;
        }
        if (Object.keys(en).length) eff.notes = en;
    }
    /* watched lecture videos (e.g. EE 201 Watch Guide) */
    const wt = obj(p.watch);
    if (wt) {
        const W = doc.watch = obj(doc.watch) || {}, ew = {};
        for (const vid in wt) {
            const v = wt[vid];
            if (!vid || vid.length > 40 || !Array.isArray(v)) continue;
            const t = +v[1] || 0, cur = W[vid];
            if (cur && t <= (+cur[1] || 0)) continue;
            W[vid] = [v[0] ? 1 : 0, t]; ew[vid] = W[vid]; ch = true;
        }
        if (Object.keys(ew).length) eff.watch = ew;
    }
    /* struck-out MCQ choices per question */
    const st = obj(p.struck);
    if (st) {
        const S = doc.struck = obj(doc.struck) || {}, es = {};
        for (const q in st) {
            const e = obj(st[q]);
            if (!qok(q) || !e || !obj(e.v)) continue;
            const t = +e.ts || 0, cur = S[q];
            if (cur && t <= (+cur.ts || 0)) continue;
            if (JSON.stringify(e).length > 256) continue;
            S[q] = { v: e.v, ts: t }; es[q] = S[q]; ch = true;
        }
        if (Object.keys(es).length) eff.struck = es;
    }
    /* active/paused mock exam run */
    const mr = obj(p.mockRun);
    if (mr && (mr.v === null || obj(mr.v)) && (+mr.ts || 0) > (+(doc.mockRun && doc.mockRun.ts) || 0) && JSON.stringify(mr).length < 60000) {
        doc.mockRun = { v: mr.v, ts: +mr.ts }; eff.mockRun = doc.mockRun; ch = true;
    }
    /* finished mock exams: kept by id, newest 40 */
    const mk = obj(p.mocks);
    if (mk) {
        const D = doc.mocks = obj(doc.mocks) || {}, en = {};
        for (const id in mk) {
            const m = obj(mk[id]);
            if (!m || D[id] || id.length > 40 || JSON.stringify(m).length > 30000) continue;
            D[id] = m; en[id] = m; ch = true;
        }
        const ids = Object.keys(D);
        if (ids.length > 40) ids.sort((a, b) => (+D[b].ts || 0) - (+D[a].ts || 0)).slice(40).forEach((id) => { delete D[id]; });
        if (Object.keys(en).length) eff.mocks = en;
    }
    return ch ? eff : null;
}

/* One per account: its synced documents and its live connections. */
export class Room extends DurableObject {
    constructor(ctx, env) {
        super(ctx, env);
        this.ensure();
        ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
        this.win = 0; this.n = 0; this.gone = false;
    }
    ensure() { this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS docs (k TEXT PRIMARY KEY, body TEXT NOT NULL, rev INTEGER NOT NULL, at INTEGER NOT NULL)'); }
    async getAll() {
        const out = {};
        for (const r of this.ctx.storage.sql.exec('SELECT k, body, rev FROM docs')) out[r.k] = { doc: JSON.parse(r.body), rev: r.rev };
        return out;
    }
    async put(k, patch, from) {
        if (this.gone || !KEY_RE.test(k)) return { error: 'gone' };
        const now = Date.now();
        if (now - this.win > MIN) { this.win = now; this.n = 0; }
        if (++this.n > 300) return { error: 'rate' };
        const row = this.ctx.storage.sql.exec('SELECT body, rev FROM docs WHERE k = ?', k).toArray()[0];
        const doc = row ? JSON.parse(row.body) : {};
        const eff = mergeDoc(doc, patch);
        if (!eff) return { rev: row ? row.rev : 0, changed: false };
        const body = JSON.stringify(doc);
        if (body.length > DOC_MAX) return { error: 'size' };
        const rev = (row ? row.rev : 0) + 1;
        this.ctx.storage.sql.exec('INSERT INTO docs (k, body, rev, at) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET body = excluded.body, rev = excluded.rev, at = excluded.at', k, body, rev, now);
        this.send({ t: 'patch', k, patch: eff, rev }, from);
        return { rev, changed: true };
    }
    async announce(msg) { this.send(msg); }
    async wipe() {
        this.gone = true;
        this.send({ t: 'gone' });
        for (const ws of this.ctx.getWebSockets()) { try { ws.close(4001, 'deleted'); } catch (e) {} }
        await this.ctx.storage.deleteAll();
    }
    send(msg, except) {
        const s = JSON.stringify(msg);
        for (const ws of this.ctx.getWebSockets()) {
            if (except && this.ctx.getTags(ws).indexOf(except) >= 0) continue;
            try { ws.send(s); } catch (e) {}
        }
    }
    async fetch(req) {
        if (req.headers.get('Upgrade') !== 'websocket') return new Response('expected a websocket', { status: 426 });
        const open = this.ctx.getWebSockets();
        if (open.length >= 40) { try { open[0].close(4002, 'too many'); } catch (e) {} }
        const pair = new WebSocketPair();
        this.ctx.acceptWebSocket(pair[1], [req.headers.get('X-Cid') || 'x']);
        return new Response(null, { status: 101, webSocket: pair[0] });
    }
    async webSocketMessage() { /* pages only send "ping", answered without waking this object */ }
    async webSocketClose(ws, code) { try { ws.close([1005, 1006, 1015].indexOf(code) >= 0 ? 1000 : code, 'bye'); } catch (e) {} }
    async webSocketError() {}
}
