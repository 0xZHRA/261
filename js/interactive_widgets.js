/* ==========================================================================
   COE 202 — Digital Logic Design Interactive Simulations Engine
   Declarative [data-widget] mount engine for chapters v1..v13.
   Zero eval(), zero external dependencies, 100% portal CSS-variable themed.
   ========================================================================== */
(function (global) {
    'use strict';

    var STYLE_ID = 'coe202-widgets-styles';

    function esc(s) {
        return String(s === undefined || s === null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function injectStyles() {
        if (typeof document === 'undefined' || !document.head) return;
        if (document.getElementById(STYLE_ID)) return;
        var st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = [
            '.coe-w-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: lining-nums tabular-nums; }',
            '.coe-w-sub { font-size: 12.5px; color: var(--text-secondary); margin-bottom: 10px; line-height: 1.5; }',
            '.coe-w-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; margin-bottom: 10px; }',
            '.coe-w-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; margin-bottom: 10px; }',
            '.coe-w-box { background: var(--bg-subtle); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 9px 11px; min-width: 0; }',
            '.coe-w-box-lbl { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 3px; }',
            '.coe-w-box-val { font-size: 14px; font-weight: 700; color: var(--text-primary); word-break: break-word; }',
            '.coe-w-label { font-size: 12px; font-weight: 700; color: var(--text-secondary); display: inline-flex; align-items: center; gap: 6px; }',
            '.coe-w-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 10px; }',
            '.coe-w-pre { background: var(--bg-body); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 10px 12px; font-size: 12.5px; line-height: 1.55; overflow-x: auto; max-width: 100%; color: var(--text-primary); white-space: pre; }',
            '.coe-w-pill { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 700; border: 1px solid var(--border-subtle); background: var(--bg-elevated); color: var(--text-primary); }',
            '.coe-w-pill.ok { background: var(--status-ok-bg); border-color: var(--status-ok-border); color: var(--status-ok); }',
            '.coe-w-pill.err { background: var(--status-err-bg); border-color: var(--status-err-border); color: var(--status-err); }',
            '.coe-w-bit { min-width: 32px; height: 32px; padding: 0 6px; border-radius: 6px; border: 1px solid var(--border-strong); background: var(--bg-card); color: var(--text-primary); font-weight: 700; cursor: pointer; font-size: 13px; }',
            '.coe-w-bit.is-1 { background: var(--accent-primary); color: var(--accent-fg); border-color: var(--accent-primary); }',
            '.coe-w-bit.is-x { background: var(--surface-2); color: var(--accent); border-style: dashed; border-color: var(--accent); }',
            '.coe-w-kmap { border-collapse: collapse; margin: 4px auto; }',
            '.coe-w-kmap th, .coe-w-kmap td { border: 1px solid var(--border-strong); text-align: center; }',
            '.coe-w-kmap th { background: var(--bg-subtle); color: var(--text-secondary); font-size: 11.5px; padding: 4px 8px; }',
            '.coe-w-kcell { width: 46px; height: 42px; position: relative; cursor: pointer; background: var(--bg-card); color: var(--text-primary); font-weight: 800; font-size: 15px; transition: background-color 0.12s ease; }',
            '.coe-w-kcell:hover { background: var(--bg-elevated); }',
            '.coe-w-kcell .k-idx { position: absolute; top: 2px; left: 4px; font-size: 9.5px; font-weight: 600; color: var(--text-muted); }',
            '.coe-w-kcell.is-hl { outline: 2.5px solid var(--accent); outline-offset: -3px; background: var(--surface-2); }',
            '.coe-w-svg { width: 100%; height: auto; display: block; color: var(--text-primary); }',
            '.coe-w-tr-err { background: var(--status-err-bg); color: var(--status-err); }',
            '.coe-w-tr-ok { background: var(--status-ok-bg); }',
            '.coe-w-over { text-decoration: overline; }',
            '@media (max-width: 560px) { .coe-w-grid, .coe-w-grid-2 { grid-template-columns: 1fr; } .coe-w-kcell { width: 42px; height: 38px; font-size: 14px; } }'
        ].join('\n');
        document.head.appendChild(st);
    }

    function renderShell(el, title, badgeText, bodyHtml) {
        var hdrTitle = title || el.getAttribute('data-title') || 'Interactive Simulation';
        el.innerHTML =
            '<div class="coe-widget-header">' +
                '<div class="coe-widget-title">' + esc(hdrTitle) + '</div>' +
                '<span class="coe-widget-badge">' + esc(badgeText) + '</span>' +
            '</div>' +
            '<div class="coe-widget-body">' + bodyHtml + '</div>';
    }

    function popcount(n) {
        var c = 0;
        var x = n >>> 0;
        while (x) {
            c += (x & 1);
            x >>>= 1;
        }
        return c;
    }

    /* ======================================================================
       1. BASE CONVERTER & BINARY CODES (v1)
       ====================================================================== */
    var DIGITS = '0123456789ABCDEF';

    function parseRationalInBase(rawStr, base) {
        var s = String(rawStr || '').trim().toUpperCase();
        if (!s) return { error: 'Enter a number to convert (e.g. 26.625 or -18).' };
        if (!/^-?[0-9A-Z]+(\.[0-9A-Z]+)?$/.test(s)) {
            return { error: 'Invalid format. Use digits 0-9 / A-F with optional leading "-" and one ".".' };
        }
        var sign = 1;
        if (s.charAt(0) === '-') {
            sign = -1;
            s = s.slice(1);
        }
        var parts = s.split('.');
        var intPart = parts[0];
        var fracPart = parts[1] || '';
        var b = BigInt(base);
        var i, d;
        var intVal = 0n;
        for (i = 0; i < intPart.length; i++) {
            d = DIGITS.indexOf(intPart.charAt(i));
            if (d < 0 || d >= base) {
                return { error: 'Digit "' + intPart.charAt(i) + '" is invalid for base ' + base + '.' };
            }
            intVal = intVal * b + BigInt(d);
        }
        var fracNum = 0n;
        var fracDen = 1n;
        for (i = 0; i < fracPart.length; i++) {
            d = DIGITS.indexOf(fracPart.charAt(i));
            if (d < 0 || d >= base) {
                return { error: 'Digit "' + fracPart.charAt(i) + '" is invalid for base ' + base + '.' };
            }
            fracNum = fracNum * b + BigInt(d);
            fracDen = fracDen * b;
        }
        if (intVal === 0n && fracNum === 0n) sign = 1;
        return { sign: sign, intVal: intVal, fracNum: fracNum, fracDen: fracDen };
    }

    function convertRationalToBase(parsed, targetBase, maxFracDigits) {
        var R = BigInt(targetBase);
        var intSteps = [];
        var intDigits = [];
        var cur = parsed.intVal;
        if (cur === 0n) {
            intDigits.push('0');
            intSteps.push({ val: '0', q: '0', rem: '0' });
        } else {
            while (cur > 0n) {
                var q = cur / R;
                var rem = cur % R;
                intSteps.push({ val: cur.toString(), q: q.toString(), rem: DIGITS.charAt(Number(rem)) });
                intDigits.push(DIGITS.charAt(Number(rem)));
                cur = q;
            }
            intDigits.reverse();
        }
        var fracSteps = [];
        var fracDigits = [];
        var fNum = parsed.fracNum;
        var fDen = parsed.fracDen;
        var fracStatus = 'Exact';
        if (fNum > 0n) {
            var seen = new Set();
            var limit = maxFracDigits || 8;
            for (var k = 0; k < limit; k++) {
                if (fNum === 0n) break;
                var key = fNum.toString();
                if (seen.has(key)) {
                    fracStatus = 'Repeating';
                    break;
                }
                seen.add(key);
                var prod = fNum * R;
                var digit = prod / fDen;
                var nextNum = prod % fDen;
                fracSteps.push({
                    num: fNum.toString() + '/' + fDen.toString(),
                    prod: prod.toString() + '/' + fDen.toString(),
                    digit: DIGITS.charAt(Number(digit)),
                    rem: nextNum.toString() + '/' + fDen.toString()
                });
                fracDigits.push(DIGITS.charAt(Number(digit)));
                fNum = nextNum;
            }
            if (fNum !== 0n && fracStatus === 'Exact') fracStatus = 'Repeating / Truncated';
        }
        var signStr = parsed.sign < 0 ? '-' : '';
        var suffix = fracStatus !== 'Exact' ? '...' : '';
        var str = signStr + intDigits.join('') + (fracDigits.length ? '.' + fracDigits.join('') : '') + suffix;
        return { text: str, intSteps: intSteps, fracSteps: fracSteps, fracStatus: fracStatus };
    }

    function mountBaseConverter(el, data) {
        var state = { inputStr: '26.625', fromBase: 10, traceBase: 2, signedBits: 8 };
        var title = (data && data.title) || 'Number Systems, Fractions & Codes Lab';

        function padBinBig(val, width) {
            var s = val.toString(2);
            while (s.length < width) s = '0' + s;
            return s;
        }

        function render() {
            var parsed = parseRationalInBase(state.inputStr, state.fromBase);
            var body =
                '<div class="coe-widget-controls">' +
                    '<label class="coe-w-label">Input <input type="text" class="coe-widget-input coe-w-mono" data-bc-in value="' + esc(state.inputStr) + '" style="width:140px;" aria-label="Number input" /></label>' +
                    '<label class="coe-w-label">Base <select class="coe-widget-select" data-bc-from>' +
                        [10, 2, 8, 16].map(function (b) {
                            var nm = { 10: 'Dec (10)', 2: 'Bin (2)', 8: 'Oct (8)', 16: 'Hex (16)' }[b];
                            return '<option value="' + b + '"' + (state.fromBase === b ? ' selected' : '') + '>' + nm + '</option>';
                        }).join('') +
                    '</select></label>' +
                    '<label class="coe-w-label">Trace Base <select class="coe-widget-select" data-bc-trace>' +
                        [2, 8, 16].map(function (b) {
                            return '<option value="' + b + '"' + (state.traceBase === b ? ' selected' : '') + '>Base ' + b + '</option>';
                        }).join('') +
                    '</select></label>' +
                    '<div class="coe-w-row" style="margin:0;">' +
                        [4, 8].map(function (w) {
                            return '<button type="button" class="coe-widget-btn' + (state.signedBits === w ? ' active' : '') + '" data-bc-bits="' + w + '">' + w + '-bit</button>';
                        }).join('') +
                    '</div>' +
                '</div>' +
                '<div class="coe-w-row">' +
                    '<span class="coe-w-label">Presets:</span>' +
                    ['26.625', '19.75', '-18', '94'].map(function (p) {
                        return '<button type="button" class="coe-widget-btn" data-bc-preset="' + esc(p) + '">' + esc(p) + '</button>';
                    }).join('') +
                '</div>';

            if (parsed.error) {
                body += '<div class="coe-widget-output is-err">' + esc(parsed.error) + '</div>';
            } else {
                var rDec = convertRationalToBase(parsed, 10, 8);
                var rBin = convertRationalToBase(parsed, 2, 10);
                var rOct = convertRationalToBase(parsed, 8, 8);
                var rHex = convertRationalToBase(parsed, 16, 8);
                var trace = convertRationalToBase(parsed, state.traceBase, 8);

                var decIntStr = parsed.intVal.toString(10);
                var bcdStr = 'N/A (non-neg int only)';
                var xs3Str = 'N/A (non-neg int only)';
                if (parsed.sign > 0 && parsed.fracNum === 0n && decIntStr.length <= 6) {
                    bcdStr = decIntStr.split('').map(function (ch) {
                        return parseInt(ch, 10).toString(2).padStart(4, '0');
                    }).join(' ');
                    xs3Str = decIntStr.split('').map(function (ch) {
                        return (parseInt(ch, 10) + 3).toString(2).padStart(4, '0');
                    }).join(' ');
                }

                var w = BigInt(state.signedBits);
                var min2c = -(1n << (w - 1n));
                var max2c = (1n << (w - 1n)) - 1n;
                var signedStr = 'N/A (integer only)';
                if (parsed.fracNum === 0n) {
                    var sVal = parsed.sign < 0 ? -parsed.intVal : parsed.intVal;
                    if (sVal >= min2c && sVal <= max2c) {
                        var twoc = sVal < 0n ? (1n << w) + sVal : sVal;
                        var twocBin = padBinBig(twoc, state.signedBits);
                        var maxMag = (1n << (w - 1n)) - 1n;
                        if (parsed.intVal <= maxMag) {
                            var magBin = padBinBig(parsed.intVal, state.signedBits - 1);
                            var sm = (parsed.sign < 0 ? '1' : '0') + magBin;
                            var onec = parsed.sign < 0 ? padBinBig((1n << w) - 1n - parsed.intVal, state.signedBits) : padBinBig(parsed.intVal, state.signedBits);
                            signedStr = '2C: ' + twocBin + ' | 1C: ' + onec + ' | SM: ' + sm;
                        } else {
                            signedStr = '2C: ' + twocBin + ' (SM/1C out of range)';
                        }
                    } else {
                        signedStr = 'Out of ' + state.signedBits + '-bit range [' + min2c + ', ' + max2c + ']';
                    }
                }

                var binMag = parsed.intVal.toString(2);
                var ones = 0;
                for (var idx = 0; idx < binMag.length; idx++) if (binMag.charAt(idx) === '1') ones++;
                var pEven = ones % 2;
                var pOdd = 1 - pEven;

                body +=
                    '<div class="coe-w-grid">' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Decimal (10)</div><div class="coe-w-box-val coe-w-mono">' + esc(rDec.text) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Binary (2)</div><div class="coe-w-box-val coe-w-mono">' + esc(rBin.text) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Octal (8)</div><div class="coe-w-box-val coe-w-mono">' + esc(rOct.text) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Hex (16)</div><div class="coe-w-box-val coe-w-mono">' + esc(rHex.text) + '</div></div>' +
                    '</div>' +
                    '<div class="coe-w-grid">' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">BCD (8421)</div><div class="coe-w-box-val coe-w-mono">' + esc(bcdStr) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Excess-3</div><div class="coe-w-box-val coe-w-mono">' + esc(xs3Str) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Signed (' + state.signedBits + '-bit)</div><div class="coe-w-box-val coe-w-mono">' + esc(signedStr) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Int Parity</div><div class="coe-w-box-val coe-w-mono">P_even=' + pEven + ' &middot; P_odd=' + pOdd + '</div></div>' +
                    '</div>' +
                    '<div class="coe-w-grid-2">' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Integer &divide; ' + state.traceBase + ' Trace (Read Bottom-to-Top)</div>' +
                            '<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono"><thead><tr><th>Value</th><th>Quotient</th><th>Rem</th></tr></thead><tbody>' +
                            trace.intSteps.map(function (st) {
                                return '<tr><td>' + esc(st.val) + '</td><td>' + esc(st.q) + '</td><td><strong>' + esc(st.rem) + '</strong></td></tr>';
                            }).join('') +
                            '</tbody></table></div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Fraction &times; ' + state.traceBase + ' Trace (' + esc(trace.fracStatus) + ')</div>' +
                            (trace.fracSteps.length
                                ? '<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono"><thead><tr><th>Frac</th><th>Product</th><th>Digit</th></tr></thead><tbody>' +
                                  trace.fracSteps.map(function (st) {
                                      return '<tr><td>' + esc(st.num) + '</td><td>' + esc(st.prod) + '</td><td><strong>' + esc(st.digit) + '</strong></td></tr>';
                                  }).join('') +
                                  '</tbody></table></div>'
                                : '<div class="coe-w-sub" style="margin:6px 0 0;">No fractional part in input.</div>') +
                        '</div>' +
                    '</div>';
            }

            renderShell(el, title, 'Ch 1 · BigInt Exact', body);

            var inp = el.querySelector('[data-bc-in]');
            if (inp) inp.addEventListener('input', function () {
                var pos = inp.selectionStart;
                state.inputStr = inp.value;
                render();
                var nextInp = el.querySelector('[data-bc-in]');
                if (nextInp) {
                    nextInp.focus();
                    try { nextInp.setSelectionRange(pos, pos); } catch (e) {}
                }
            });
            var selFrom = el.querySelector('[data-bc-from]');
            if (selFrom) selFrom.addEventListener('change', function () {
                state.fromBase = parseInt(selFrom.value, 10);
                render();
            });
            var selTr = el.querySelector('[data-bc-trace]');
            if (selTr) selTr.addEventListener('change', function () {
                state.traceBase = parseInt(selTr.value, 10);
                render();
            });
            el.querySelectorAll('[data-bc-bits]').forEach(function (b) {
                b.addEventListener('click', function () {
                    state.signedBits = parseInt(b.getAttribute('data-bc-bits'), 10);
                    render();
                });
            });
            el.querySelectorAll('[data-bc-preset]').forEach(function (b) {
                b.addEventListener('click', function () {
                    state.inputStr = b.getAttribute('data-bc-preset');
                    state.fromBase = 10;
                    render();
                });
            });
        }

        render();
    }

    /* ======================================================================
       2. BOOLEAN ALGEBRA EVALUATOR & DEMORGAN COMPARATOR (v2)
       ====================================================================== */
    function tokenizeBoolean(expr) {
        var tokens = [];
        var s = String(expr || '');
        var i = 0;
        while (i < s.length) {
            var ch = s.charAt(i);
            if (/\s/.test(ch)) { i++; continue; }
            if (ch === '(' || ch === ')') { tokens.push({ type: ch, pos: i }); i++; continue; }
            if (ch === "'" || ch === '~' || ch === '!') { tokens.push({ type: ch === "'" ? 'POSTNOT' : 'PRENOT', pos: i }); i++; continue; }
            if (ch === '*' || ch === '&' || ch === '\u00b7' || ch === '.') { tokens.push({ type: 'AND', pos: i }); i++; continue; }
            if (ch === '^' || ch === '\u2295') { tokens.push({ type: 'XOR', pos: i }); i++; continue; }
            if (ch === '+' || ch === '|') { tokens.push({ type: 'OR', pos: i }); i++; continue; }
            if (ch === '0' || ch === '1') { tokens.push({ type: 'CONST', val: ch === '1' ? 1 : 0, pos: i }); i++; continue; }
            if (/[A-Da-d]/.test(ch)) { tokens.push({ type: 'VAR', val: ch.toUpperCase(), pos: i }); i++; continue; }
            return { error: 'Unexpected character "' + ch + '" at position ' + (i + 1) + '.' };
        }
        return { tokens: tokens };
    }

    function parseBooleanExpr(expr) {
        var tokRes = tokenizeBoolean(expr);
        if (tokRes.error) return { error: tokRes.error };
        var tokens = tokRes.tokens;
        if (!tokens.length) return { error: 'Expression is empty.' };
        var pos = 0;

        function peek() { return tokens[pos] || null; }
        function consume() { return tokens[pos++]; }

        function startsFactor(t) {
            return t && (t.type === 'VAR' || t.type === 'CONST' || t.type === '(' || t.type === 'PRENOT');
        }

        function parseOr() {
            var left = parseXor();
            while (peek() && peek().type === 'OR') {
                consume();
                left = { type: 'OR', left: left, right: parseXor() };
            }
            return left;
        }
        function parseXor() {
            var left = parseAnd();
            while (peek() && peek().type === 'XOR') {
                consume();
                left = { type: 'XOR', left: left, right: parseAnd() };
            }
            return left;
        }
        function parseAnd() {
            var left = parseUnary();
            while (peek()) {
                var t = peek();
                if (t.type === 'AND') {
                    consume();
                    left = { type: 'AND', left: left, right: parseUnary() };
                } else if (startsFactor(t)) {
                    left = { type: 'AND', left: left, right: parseUnary() };
                } else {
                    break;
                }
            }
            return left;
        }
        function parseUnary() {
            var t = peek();
            if (!t) throw new Error('Unexpected end of expression.');
            if (t.type === 'PRENOT') {
                consume();
                return { type: 'NOT', child: parseUnary() };
            }
            var node = parsePrimary();
            while (peek() && peek().type === 'POSTNOT') {
                consume();
                node = { type: 'NOT', child: node };
            }
            return node;
        }
        function parsePrimary() {
            var t = peek();
            if (!t) throw new Error('Unexpected end of expression.');
            if (t.type === 'VAR') { consume(); return { type: 'VAR', val: t.val }; }
            if (t.type === 'CONST') { consume(); return { type: 'CONST', val: t.val }; }
            if (t.type === '(') {
                consume();
                var inner = parseOr();
                if (!peek() || peek().type !== ')') {
                    throw new Error('Missing closing ")" for "(" at position ' + (t.pos + 1) + '.');
                }
                consume();
                return inner;
            }
            throw new Error('Unexpected token at position ' + (t.pos + 1) + '.');
        }

        try {
            var ast = parseOr();
            if (pos < tokens.length) {
                throw new Error('Unexpected token at position ' + (tokens[pos].pos + 1) + '.');
            }
            return { ast: ast };
        } catch (err) {
            return { error: err.message };
        }
    }

    function collectVars(ast, outSet) {
        if (!ast) return;
        if (ast.type === 'VAR') outSet.add(ast.val);
        if (ast.child) collectVars(ast.child, outSet);
        if (ast.left) collectVars(ast.left, outSet);
        if (ast.right) collectVars(ast.right, outSet);
    }

    function evalAst(ast, env) {
        switch (ast.type) {
            case 'CONST': return ast.val;
            case 'VAR': return env[ast.val] ? 1 : 0;
            case 'NOT': return evalAst(ast.child, env) ? 0 : 1;
            case 'AND': return (evalAst(ast.left, env) & evalAst(ast.right, env));
            case 'XOR': return (evalAst(ast.left, env) ^ evalAst(ast.right, env));
            case 'OR': return (evalAst(ast.left, env) | evalAst(ast.right, env));
            default: return 0;
        }
    }

    function dualAst(ast) {
        if (!ast) return null;
        if (ast.type === 'CONST') return { type: 'CONST', val: ast.val ? 0 : 1 };
        if (ast.type === 'VAR') return { type: 'VAR', val: ast.val };
        if (ast.type === 'NOT') return { type: 'NOT', child: dualAst(ast.child) };
        if (ast.type === 'AND') return { type: 'OR', left: dualAst(ast.left), right: dualAst(ast.right) };
        if (ast.type === 'OR') return { type: 'AND', left: dualAst(ast.left), right: dualAst(ast.right) };
        if (ast.type === 'XOR') return { type: 'NOT', child: { type: 'XOR', left: dualAst(ast.left), right: dualAst(ast.right) } };
        return ast;
    }

    function formatAst(ast, parentPrec) {
        var prec = { OR: 1, XOR: 2, AND: 3, NOT: 4, VAR: 5, CONST: 5 }[ast.type] || 5;
        var s = '';
        if (ast.type === 'VAR' || ast.type === 'CONST') return String(ast.val);
        if (ast.type === 'NOT') {
            var c = ast.child;
            var inner = formatAst(c, 4);
            s = (c.type === 'VAR' || c.type === 'CONST' || c.type === 'NOT') ? (inner + "'") : ('(' + inner + ")'");
            return s;
        }
        var op = ast.type === 'AND' ? '·' : (ast.type === 'XOR' ? ' ⊕ ' : ' + ');
        s = formatAst(ast.left, prec) + op + formatAst(ast.right, prec);
        return (parentPrec && prec < parentPrec) ? '(' + s + ')' : s;
    }

    function mountBooleanEvaluator(el, data) {
        var state = { expr1: "(A*B)'", expr2: "A' + B'" };
        var presets = [
            { label: 'DeMorgan 1', e1: "(A*B)'", e2: "A' + B'" },
            { label: 'DeMorgan 2', e1: "(A+B)'", e2: "A'*B'" },
            { label: 'Consensus', e1: "AB + A'C + BC", e2: "AB + A'C" },
            { label: 'Absorption', e1: "A + AB", e2: "A" },
            { label: 'Distributive', e1: "A + BC", e2: "(A+B)(A+C)" },
            { label: 'Trap: (A+B)\' vs A\'+B\'', e1: "(A+B)'", e2: "A' + B'" }
        ];
        var title = (data && data.title) || 'Boolean Algebra Evaluator & DeMorgan Comparator';

        function render() {
            var p1 = parseBooleanExpr(state.expr1);
            var p2 = parseBooleanExpr(state.expr2);
            var body =
                '<div class="coe-w-grid-2">' +
                    '<div><label class="coe-w-label" style="display:block;margin-bottom:4px;">Expression F1</label>' +
                        '<input type="text" class="coe-widget-input coe-w-mono" data-be-e1 value="' + esc(state.expr1) + '" style="width:100%;" aria-label="Expression F1" /></div>' +
                    '<div><label class="coe-w-label" style="display:block;margin-bottom:4px;">Expression F2</label>' +
                        '<input type="text" class="coe-widget-input coe-w-mono" data-be-e2 value="' + esc(state.expr2) + '" style="width:100%;" aria-label="Expression F2" /></div>' +
                '</div>' +
                '<div class="coe-w-row">' +
                    presets.map(function (pr, idx) {
                        return '<button type="button" class="coe-widget-btn" data-be-pre="' + idx + '">' + esc(pr.label) + '</button>';
                    }).join('') +
                '</div>';

            if (p1.error || p2.error) {
                body += '<div class="coe-widget-output is-err">' +
                    (p1.error ? '<div><strong>F1 Error:</strong> ' + esc(p1.error) + '</div>' : '') +
                    (p2.error ? '<div><strong>F2 Error:</strong> ' + esc(p2.error) + '</div>' : '') +
                '</div>';
            } else {
                var vset = new Set();
                collectVars(p1.ast, vset);
                collectVars(p2.ast, vset);
                var vars = Array.from(vset).sort();
                if (vars.length === 0) vars = ['A', 'B'];
                if (vars.length === 1) vars = [vars[0], vars[0] === 'A' ? 'B' : 'A'].sort();

                var nRows = 1 << vars.length;
                var diffs = [];
                var rowsHtml = '';
                for (var r = 0; r < nRows; r++) {
                    var env = {};
                    var varCells = '';
                    for (var vi = 0; vi < vars.length; vi++) {
                        var bit = (r >> (vars.length - 1 - vi)) & 1;
                        env[vars[vi]] = bit;
                        varCells += '<td>' + bit + '</td>';
                    }
                    var v1 = evalAst(p1.ast, env);
                    var v2 = evalAst(p2.ast, env);
                    var eq = v1 === v2;
                    if (!eq) diffs.push('m' + r);
                    rowsHtml += '<tr class="' + (eq ? '' : 'coe-w-tr-err') + '">' +
                        '<td>m' + r + '</td>' + varCells +
                        '<td><strong>' + v1 + '</strong></td><td><strong>' + v2 + '</strong></td>' +
                        '<td>' + (eq ? '&#10003;' : '&#10007;') + '</td></tr>';
                }

                var isEq = diffs.length === 0;
                var dualStr = formatAst(dualAst(p1.ast), 0);
                body +=
                    '<div class="coe-widget-output ' + (isEq ? 'is-ok' : 'is-err') + '" style="margin-bottom:10px;">' +
                        (isEq
                            ? '<strong>&equiv; Identically Equivalent</strong> across all ' + nRows + ' truth-table rows.'
                            : '<strong>&nequiv; Not Equivalent</strong> &mdash; differs at ' + esc(diffs.join(', ')) + '.') +
                        '<div class="coe-w-mono" style="margin-top:5px;font-size:12.5px;">Dual(F1) = ' + esc(dualStr) + '</div>' +
                    '</div>' +
                    '<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono"><thead><tr><th>Row</th>' +
                        vars.map(function (v) { return '<th>' + esc(v) + '</th>'; }).join('') +
                        '<th>F1</th><th>F2</th><th>Match</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>';
            }

            renderShell(el, title, 'Ch 2 · AST & Truth Table', body);

            var i1 = el.querySelector('[data-be-e1]');
            var i2 = el.querySelector('[data-be-e2]');
            if (i1) i1.addEventListener('input', function () {
                var pos = i1.selectionStart;
                state.expr1 = i1.value;
                render();
                var n1 = el.querySelector('[data-be-e1]');
                if (n1) { n1.focus(); try { n1.setSelectionRange(pos, pos); } catch (e) {} }
            });
            if (i2) i2.addEventListener('input', function () {
                var pos = i2.selectionStart;
                state.expr2 = i2.value;
                render();
                var n2 = el.querySelector('[data-be-e2]');
                if (n2) { n2.focus(); try { n2.setSelectionRange(pos, pos); } catch (e) {} }
            });
            el.querySelectorAll('[data-be-pre]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var pr = presets[parseInt(btn.getAttribute('data-be-pre'), 10)];
                    if (pr) {
                        state.expr1 = pr.e1;
                        state.expr2 = pr.e2;
                        render();
                    }
                });
            });
        }

        render();
    }

    /* ======================================================================
       3. CANONICAL FORMS BUILDER (v3)
       ====================================================================== */
    function mountCanonicalBuilder(el, data) {
        var state = { nVars: 3, outputs: [0, 1, 0, 1, 1, 0, 1, 0] };
        var title = (data && data.title) || 'Canonical Forms Builder (Minterms, Maxterms, SOP & POS)';

        function render() {
            var vars = state.nVars === 2 ? ['A', 'B'] : ['A', 'B', 'C'];
            var nRows = 1 << state.nVars;
            var minterms = [];
            var maxterms = [];
            var sopTerms = [];
            var posTerms = [];

            var rowsHtml = '';
            for (var i = 0; i < nRows; i++) {
                var f = state.outputs[i] ? 1 : 0;
                var bits = [];
                var mLit = '';
                var MParts = [];
                for (var b = 0; b < state.nVars; b++) {
                    var bit = (i >> (state.nVars - 1 - b)) & 1;
                    bits.push(bit);
                    mLit += bit ? vars[b] : (vars[b] + "'");
                    MParts.push(bit ? (vars[b] + "'") : vars[b]);
                }
                if (f === 1) {
                    minterms.push(i);
                    sopTerms.push(mLit);
                } else {
                    maxterms.push(i);
                    posTerms.push('(' + MParts.join(' + ') + ')');
                }
                rowsHtml += '<tr>' +
                    '<td>m<sub>' + i + '</sub> / M<sub>' + i + '</sub></td>' +
                    bits.map(function (bt) { return '<td>' + bt + '</td>'; }).join('') +
                    '<td><button type="button" class="coe-w-bit' + (f ? ' is-1' : '') + '" data-cb-row="' + i + '">' + f + '</button></td>' +
                    '<td class="coe-w-mono">' + esc(mLit) + '</td>' +
                    '<td class="coe-w-mono">' + esc('(' + MParts.join('+') + ')') + '</td>' +
                '</tr>';
            }

            var sopStr = minterms.length === 0 ? '0' : (minterms.length === nRows ? '1' : sopTerms.join(' + '));
            var posStr = maxterms.length === 0 ? '1' : (maxterms.length === nRows ? '0' : posTerms.join(' · '));
            var fPrimeStr = maxterms.length === 0 ? '0' : ('Σm(' + maxterms.join(', ') + ')');
            var sopGates = (minterms.length === 0 || minterms.length === nRows) ? 0 : (minterms.length === 1 ? 1 : minterms.length + 1);
            var posGates = (maxterms.length === 0 || maxterms.length === nRows) ? 0 : (maxterms.length === 1 ? 1 : maxterms.length + 1);

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.nVars === 2 ? ' active' : '') + '" data-cb-vars="2">2-Var (A,B)</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.nVars === 3 ? ' active' : '') + '" data-cb-vars="3">3-Var (A,B,C)</button>' +
                    '<button type="button" class="coe-widget-btn" data-cb-pre="zero">All 0</button>' +
                    '<button type="button" class="coe-widget-btn" data-cb-pre="one">All 1</button>' +
                    '<button type="button" class="coe-widget-btn" data-cb-pre="odd">Odd Parity</button>' +
                    '<button type="button" class="coe-widget-btn" data-cb-pre="maj">Majority</button>' +
                    '<button type="button" class="coe-widget-btn" data-cb-pre="inv">Invert F</button>' +
                '</div>' +
                '<div class="coe-w-scroll" style="margin-bottom:10px;">' +
                    '<table class="coe-widget-table coe-w-mono"><thead><tr><th>Index</th>' +
                        vars.map(function (v) { return '<th>' + v + '</th>'; }).join('') +
                        '<th>F (click)</th><th>Minterm (1)</th><th>Maxterm (0)</th></tr></thead><tbody>' +
                        rowsHtml + '</tbody></table>' +
                '</div>' +
                '<div class="coe-w-grid-2">' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Sum of Minterms (&Sigma;m)</div><div class="coe-w-box-val coe-w-mono">' +
                        (minterms.length ? '&Sigma;m(' + minterms.join(', ') + ')' : '&empty; (0)') + '</div></div>' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Product of Maxterms (&Pi;M)</div><div class="coe-w-box-val coe-w-mono">' +
                        (maxterms.length ? '&Pi;M(' + maxterms.join(', ') + ')' : '&empty; (1)') + '</div></div>' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Canonical SOP (' + sopGates + ' gates)</div><div class="coe-w-box-val coe-w-mono">F = ' + esc(sopStr) + '</div></div>' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Canonical POS (' + posGates + ' gates)</div><div class="coe-w-box-val coe-w-mono">F = ' + esc(posStr) + '</div></div>' +
                '</div>' +
                '<div class="coe-widget-output coe-w-mono">Complement F\' = ' + esc(fPrimeStr) + '</div>';

            renderShell(el, title, 'Ch 3 · Canonical Forms', body);

            el.querySelectorAll('[data-cb-vars]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var nv = parseInt(btn.getAttribute('data-cb-vars'), 10);
                    if (nv !== state.nVars) {
                        state.nVars = nv;
                        state.outputs = nv === 2 ? [0, 1, 1, 0] : [0, 1, 0, 1, 1, 0, 1, 0];
                        render();
                    }
                });
            });
            el.querySelectorAll('[data-cb-row]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var idx = parseInt(btn.getAttribute('data-cb-row'), 10);
                    state.outputs[idx] = state.outputs[idx] ? 0 : 1;
                    render();
                });
            });
            el.querySelectorAll('[data-cb-pre]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var kind = btn.getAttribute('data-cb-pre');
                    var n = 1 << state.nVars;
                    var arr = [];
                    for (var r = 0; r < n; r++) {
                        if (kind === 'zero') arr.push(0);
                        else if (kind === 'one') arr.push(1);
                        else if (kind === 'odd') arr.push(popcount(r) % 2);
                        else if (kind === 'maj') arr.push(popcount(r) >= Math.ceil(state.nVars / 2 + (state.nVars === 2 ? 0.5 : 0)) ? 1 : 0);
                        else if (kind === 'inv') arr.push(state.outputs[r] ? 0 : 1);
                    }
                    state.outputs = arr;
                    render();
                });
            });
        }

        render();
    }

    /* ======================================================================
       4. GATE TIMING & HAZARD SIMULATOR (v4)
       ====================================================================== */
    function mountGateTimingSim(el, data) {
        var state = { mode: 'hazard', tInv: 4, tAnd: 3, tOr: 3, pulseStart: 15, pulseEnd: 40 };
        var title = (data && data.title) || 'Gate Propagation Delay & Static-1 Hazard Simulator';

        function buildWavePath(samples, x0, xW, yHigh, yLow) {
            var d = '';
            for (var i = 0; i < samples.length; i++) {
                var x = x0 + (i / (samples.length - 1)) * xW;
                var y = samples[i] ? yHigh : yLow;
                if (i === 0) {
                    d += 'M ' + x.toFixed(1) + ' ' + y.toFixed(1);
                } else {
                    var prevY = samples[i - 1] ? yHigh : yLow;
                    if (prevY !== y) d += ' L ' + x.toFixed(1) + ' ' + prevY.toFixed(1) + ' L ' + x.toFixed(1) + ' ' + y.toFixed(1);
                    else d += ' L ' + x.toFixed(1) + ' ' + y.toFixed(1);
                }
            }
            return d;
        }

        function render() {
            var tMax = 60;
            var step = 0.5;
            var n = Math.round(tMax / step) + 1;
            var times = [];
            for (var k = 0; k < n; k++) times.push(k * step);

            function aSig(t) {
                var tc = t < 0 ? 0 : t;
                if (state.mode === 'hazard') return (tc < state.pulseStart || tc >= state.pulseEnd) ? 1 : 0;
                return (tc >= state.pulseStart && tc < state.pulseEnd) ? 1 : 0;
            }
            function cSig(t) {
                var tc = t < 0 ? 0 : t;
                if (state.mode === 'cascade') return tc >= 25 ? 1 : 0;
                if (state.mode === 'nand2') return tc >= 35 ? 1 : 0;
                return 1;
            }

            var lanes = [];
            var glitchMask = [];
            var i;

            if (state.mode === 'hazard') {
                // F = A*B + A'*C with B=1, C=1
                var sA = [], sAinv = [], sP1 = [], sP2 = [], sFi = [], sFa = [];
                for (i = 0; i < n; i++) {
                    var t = times[i];
                    var a0 = aSig(t);
                    var aInv = aSig(t - state.tInv) ^ 1;
                    var p1 = aSig(t - state.tAnd);
                    var p2 = (aSig(t - state.tInv - state.tAnd) ^ 1);
                    var fa = (aSig(t - state.tAnd - state.tOr) | (aSig(t - state.tInv - state.tAnd - state.tOr) ^ 1));
                    var fi = 1;
                    sA.push(a0); sAinv.push(aInv); sP1.push(p1); sP2.push(p2); sFi.push(fi); sFa.push(fa);
                    glitchMask.push(fa !== fi ? 1 : 0);
                }
                lanes = [
                    { name: 'A (input)', data: sA, color: 'var(--accent)' },
                    { name: "A' (t_INV)", data: sAinv, color: 'var(--text-secondary)' },
                    { name: 'P1 = A·B', data: sP1, color: 'var(--text-secondary)' },
                    { name: "P2 = A'·C", data: sP2, color: 'var(--text-secondary)' },
                    { name: 'F_ideal', data: sFi, color: 'var(--status-ok)', dashed: true },
                    { name: 'F_actual', data: sFa, color: 'var(--status-err)' }
                ];
            } else if (state.mode === 'cascade') {
                // Y = (A*B)' ^ C, B=1
                var cA = [], cC = [], cNand = [], cYi = [], cYa = [];
                for (i = 0; i < n; i++) {
                    var tc = times[i];
                    var ai = aSig(tc);
                    var ci = cSig(tc);
                    var nand = aSig(tc - state.tAnd) ^ 1;
                    var ya = (aSig(tc - state.tAnd - state.tOr) ^ 1) ^ cSig(tc - state.tOr);
                    var yi = (ai ^ 1) ^ ci;
                    cA.push(ai); cC.push(ci); cNand.push(nand); cYi.push(yi); cYa.push(ya);
                    glitchMask.push(ya !== yi ? 1 : 0);
                }
                lanes = [
                    { name: 'A (B=1)', data: cA, color: 'var(--accent)' },
                    { name: 'C (step@25)', data: cC, color: 'var(--text-secondary)' },
                    { name: "(A·B)'", data: cNand, color: 'var(--text-secondary)' },
                    { name: 'Y_ideal', data: cYi, color: 'var(--status-ok)', dashed: true },
                    { name: 'Y_actual', data: cYa, color: 'var(--status-err)' }
                ];
            } else {
                // 2-level AND-OR vs NAND-NAND for F = A*B + C (B=1)
                var nA = [], nC = [], nAO = [], nNN = [];
                for (i = 0; i < n; i++) {
                    var tn = times[i];
                    var ao = aSig(tn - state.tAnd - state.tOr) | cSig(tn - state.tOr);
                    var nn = aSig(tn - state.tAnd - state.tAnd) | cSig(tn - state.tInv - state.tAnd);
                    nA.push(aSig(tn)); nC.push(cSig(tn)); nAO.push(ao); nNN.push(nn);
                    glitchMask.push(ao !== nn ? 1 : 0);
                }
                lanes = [
                    { name: 'A (B=1)', data: nA, color: 'var(--accent)' },
                    { name: 'C (step@35)', data: nC, color: 'var(--text-secondary)' },
                    { name: 'AND-OR', data: nAO, color: 'var(--status-ok)' },
                    { name: 'NAND-NAND', data: nNN, color: 'var(--status-err)' }
                ];
            }

            var svgW = 640, x0 = 100, xW = 520, laneH = 38, topPad = 20;
            var svgH = topPad + lanes.length * laneH + 22;

            var gridHtml = '';
            for (var gt = 0; gt <= tMax; gt += 10) {
                var gx = x0 + (gt / tMax) * xW;
                gridHtml += '<line x1="' + gx + '" y1="' + topPad + '" x2="' + gx + '" y2="' + (svgH - 18) + '" stroke="var(--border-subtle)" stroke-dasharray="3,3" />' +
                    '<text x="' + gx + '" y="' + (svgH - 4) + '" font-size="10" fill="var(--text-muted)" text-anchor="middle">' + gt + 'ns</text>';
            }

            var hazardRects = '';
            var inHaz = false, hStart = 0;
            for (i = 0; i <= n; i++) {
                var on = i < n && glitchMask[i] === 1;
                if (on && !inHaz) { inHaz = true; hStart = times[i]; }
                else if (!on && inHaz) {
                    inHaz = false;
                    var rx1 = x0 + (hStart / tMax) * xW;
                    var rx2 = x0 + ((i < n ? times[i] : tMax) / tMax) * xW;
                    hazardRects += '<rect x="' + rx1.toFixed(1) + '" y="' + topPad + '" width="' + Math.max(2, rx2 - rx1).toFixed(1) + '" height="' + (lanes.length * laneH) + '" fill="var(--status-err-bg)" />';
                }
            }

            var lanesHtml = lanes.map(function (ln, li) {
                var yTop = topPad + li * laneH + 6;
                var yBot = topPad + (li + 1) * laneH - 8;
                var p = buildWavePath(ln.data, x0, xW, yTop, yBot);
                return '<text x="8" y="' + ((yTop + yBot) / 2 + 4) + '" font-size="11.5" font-weight="700" fill="var(--text-primary)">' + esc(ln.name) + '</text>' +
                    '<path d="' + p + '" fill="none" stroke="' + ln.color + '" stroke-width="2.2"' + (ln.dashed ? ' stroke-dasharray="5,4"' : '') + ' />';
            }).join('');

            var glitchCount = glitchMask.reduce(function (a, b) { return a + b; }, 0);
            var statusMsg = state.mode === 'hazard'
                ? (glitchCount > 0
                    ? 'Static-1 Hazard Detected: F_actual drops to 0 for ' + state.tInv + ' ns when A falls (1->0) because A\' lags by t_INV=' + state.tInv + ' ns.'
                    : (state.tInv === 0
                        ? 'No Static-1 Hazard: with ideal t_INV = 0 ns, A\' switches instantaneously with A so P1 and P2 overlap cleanly.'
                        : 'No Static-1 Hazard (try pulseStart < pulseEnd).'))
                : (state.mode === 'cascade'
                    ? 'Skew / Delay: Output Y_actual lags Y_ideal by critical path t_AND + t_OR = ' + (state.tAnd + state.tOr) + ' ns.'
                    : 'AND-OR delay = ' + (state.tAnd + state.tOr) + ' ns vs NAND-NAND = ' + (2 * state.tAnd) + ' ns (C path adds t_INV=' + state.tInv + ' ns).');

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'hazard' ? ' active' : '') + '" data-gt-mode="hazard">1. Static-1 Hazard (AB+A\'C)</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'cascade' ? ' active' : '') + '" data-gt-mode="cascade">2. 3-Gate Cascade</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'nand2' ? ' active' : '') + '" data-gt-mode="nand2">3. NAND-NAND vs AND-OR</button>' +
                '</div>' +
                '<div class="coe-w-grid">' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">t_INV: ' + state.tInv + ' ns</span><input type="range" min="0" max="8" value="' + state.tInv + '" data-gt-rng="tInv" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">t_AND / NAND: ' + state.tAnd + ' ns</span><input type="range" min="1" max="8" value="' + state.tAnd + '" data-gt-rng="tAnd" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">t_OR / XOR: ' + state.tOr + ' ns</span><input type="range" min="1" max="8" value="' + state.tOr + '" data-gt-rng="tOr" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">A edge: ' + state.pulseStart + '..' + state.pulseEnd + ' ns</span><input type="range" min="5" max="25" value="' + state.pulseStart + '" data-gt-rng="pulseStart" style="width:100%;" /></label>' +
                '</div>' +
                '<div class="coe-w-scroll" style="margin-bottom:10px;">' +
                    '<svg class="coe-w-svg" viewBox="0 0 ' + svgW + ' ' + svgH + '" style="min-width:520px;">' +
                        hazardRects + gridHtml + lanesHtml +
                    '</svg>' +
                '</div>' +
                '<div class="coe-widget-output ' + (state.mode === 'hazard' && glitchCount > 0 ? 'is-err' : 'is-ok') + '">' + esc(statusMsg) + '</div>';

            renderShell(el, title, 'Ch 4 · Timing & Hazards', body);

            el.querySelectorAll('[data-gt-mode]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    state.mode = btn.getAttribute('data-gt-mode');
                    render();
                });
            });
            el.querySelectorAll('[data-gt-rng]').forEach(function (rng) {
                rng.addEventListener('input', function () {
                    var k = rng.getAttribute('data-gt-rng');
                    state[k] = parseInt(rng.value, 10);
                    render();
                });
            });
        }

        render();
    }

    /* ======================================================================
       5. KARNAUGH MAP SOLVER (v5) — QUINE-MCCLUSKEY + PETRICK'S METHOD
       ====================================================================== */
    function solveKMapExact(nVars, cells, mode) {
        var n = 1 << nVars;
        var targets = [];
        var dcs = [];
        var i;
        for (i = 0; i < n; i++) {
            var c = cells[i];
            if (mode === 'SOP') {
                if (c === 1) targets.push(i);
                else if (c === 'X') dcs.push(i);
            } else {
                if (c === 0) targets.push(i);
                else if (c === 'X') dcs.push(i);
            }
        }
        if (targets.length === 0) {
            return { constant: mode === 'SOP' ? '0' : '1', pis: [], selected: [], epis: [] };
        }
        if (targets.length + dcs.length === n) {
            return { constant: mode === 'SOP' ? '1' : '0', pis: [], selected: [], epis: [] };
        }

        var allOnes = targets.concat(dcs);
        var current = allOnes.map(function (m) {
            return { val: m, mask: 0, covers: [m] };
        });

        var primeMap = new Map();
        while (current.length > 0) {
            var used = new Set();
            var nextMap = new Map();
            var groups = new Map();
            for (i = 0; i < current.length; i++) {
                var pc = popcount(current[i].val & ~current[i].mask);
                if (!groups.has(pc)) groups.set(pc, []);
                groups.get(pc).push(i);
            }
            for (i = 0; i < current.length; i++) {
                var t1 = current[i];
                var pc1 = popcount(t1.val & ~t1.mask);
                var cand = groups.get(pc1 + 1) || [];
                for (var jIdx = 0; jIdx < cand.length; jIdx++) {
                    var j = cand[jIdx];
                    var t2 = current[j];
                    if (t1.mask !== t2.mask) continue;
                    var diff = (t1.val ^ t2.val) & ~t1.mask;
                    if (diff !== 0 && (diff & (diff - 1)) === 0) {
                        used.add(i);
                        used.add(j);
                        var newMask = t1.mask | diff;
                        var newVal = t1.val & ~newMask;
                        var key = newVal + ':' + newMask;
                        if (!nextMap.has(key)) {
                            var covSet = new Set(t1.covers.concat(t2.covers));
                            nextMap.set(key, { val: newVal, mask: newMask, covers: Array.from(covSet).sort(function (a, b) { return a - b; }) });
                        }
                    }
                }
            }
            for (i = 0; i < current.length; i++) {
                if (!used.has(i)) {
                    var pi = current[i];
                    var pKey = pi.val + ':' + pi.mask;
                    if (!primeMap.has(pKey)) primeMap.set(pKey, pi);
                }
            }
            current = Array.from(nextMap.values());
        }

        var targetSet = new Set(targets);
        var pis = Array.from(primeMap.values()).filter(function (pi) {
            // Strictly reject pure-X prime implicants covering zero target cells
            return pi.covers.some(function (m) { return targetSet.has(m); });
        }).map(function (pi, idx) {
            var tCov = pi.covers.filter(function (m) { return targetSet.has(m); });
            var lits = nVars - popcount(pi.mask);
            return { id: idx, val: pi.val, mask: pi.mask, covers: pi.covers, targetCovers: tCov, literals: lits, isEPI: false };
        });

        // Essential Prime Implicants (check ONLY target cells, never X cells)
        var selectedIds = new Set();
        var coveredTargets = new Set();
        targets.forEach(function (m) {
            var covering = pis.filter(function (p) { return p.targetCovers.indexOf(m) !== -1; });
            if (covering.length === 1) {
                var epi = covering[0];
                epi.isEPI = true;
                selectedIds.add(epi.id);
                epi.targetCovers.forEach(function (tm) { coveredTargets.add(tm); });
            }
        });

        var remTargets = targets.filter(function (m) { return !coveredTargets.has(m); });
        if (remTargets.length > 0) {
            // Petrick's Method on remaining targets
            var product = [new Set()];
            remTargets.forEach(function (m) {
                var clause = pis.filter(function (p) { return !selectedIds.has(p.id) && p.targetCovers.indexOf(m) !== -1; }).map(function (p) { return p.id; });
                var nextProd = [];
                for (var a = 0; a < product.length; a++) {
                    for (var b = 0; b < clause.length; b++) {
                        var s = new Set(product[a]);
                        s.add(clause[b]);
                        nextProd.push(s);
                    }
                }
                // Deduplicate & prune supersets
                var uniq = [];
                nextProd.sort(function (x, y) { return x.size - y.size; });
                for (var u = 0; u < nextProd.length; u++) {
                    var candSet = nextProd[u];
                    var subsumed = uniq.some(function (prev) {
                        var allIn = true;
                        prev.forEach(function (el) { if (!candSet.has(el)) allIn = false; });
                        return allIn;
                    });
                    if (!subsumed) uniq.push(candSet);
                }
                product = uniq.slice(0, 64);
            });

            if (product.length > 0) {
                product.sort(function (a, b) {
                    if (a.size !== b.size) return a.size - b.size;
                    var la = 0, lb = 0;
                    a.forEach(function (id) { la += pis[id].literals; });
                    b.forEach(function (id) { lb += pis[id].literals; });
                    return la - lb;
                });
                product[0].forEach(function (id) { selectedIds.add(id); });
            }
        }

        var selected = pis.filter(function (p) { return selectedIds.has(p.id); });
        var epis = pis.filter(function (p) { return p.isEPI; });
        return { constant: null, pis: pis, selected: selected, epis: epis };
    }

    function formatKMapTerm(pi, nVars, mode) {
        var vars = ['A', 'B', 'C', 'D'].slice(0, nVars);
        var parts = [];
        for (var b = 0; b < nVars; b++) {
            var bitPos = nVars - 1 - b;
            if ((pi.mask >> bitPos) & 1) continue;
            var valBit = (pi.val >> bitPos) & 1;
            if (mode === 'SOP') {
                parts.push(valBit ? vars[b] : (vars[b] + "'"));
            } else {
                parts.push(valBit ? (vars[b] + "'") : vars[b]);
            }
        }
        if (mode === 'SOP') return parts.join('') || '1';
        return '(' + (parts.join(' + ') || '0') + ')';
    }

    function mountKMapSolver(el, data) {
        var state = {
            nVars: 4,
            mode: 'SOP',
            cells: [1, 0, 1, 0, 1, 1, 1, 0, 'X', 0, 1, 'X', 0, 1, 1, 0],
            hlPi: -1
        };
        var title = (data && data.title) || '2/3/4-Variable Karnaugh Map & Quine-McCluskey Solver';
        var gray2 = [0, 1, 3, 2];

        function render() {
            var sopRes = solveKMapExact(state.nVars, state.cells, 'SOP');
            var posRes = solveKMapExact(state.nVars, state.cells, 'POS');
            var activeRes = state.mode === 'SOP' ? sopRes : posRes;

            var sopFormula = sopRes.constant !== null
                ? sopRes.constant
                : sopRes.selected.map(function (p) { return formatKMapTerm(p, state.nVars, 'SOP'); }).join(' + ');
            var posFormula = posRes.constant !== null
                ? posRes.constant
                : posRes.selected.map(function (p) { return formatKMapTerm(p, state.nVars, 'POS'); }).join(' · ');

            var hlSet = new Set();
            if (state.hlPi >= 0 && activeRes.pis[state.hlPi]) {
                activeRes.pis[state.hlPi].covers.forEach(function (m) { hlSet.add(m); });
            }

            var rowCodes = state.nVars === 4 ? gray2 : [0, 1];
            var colCodes = state.nVars === 2 ? [0, 1] : gray2;
            var rowLabel = state.nVars === 4 ? 'AB' : 'A';
            var colLabel = state.nVars === 2 ? 'B' : (state.nVars === 3 ? 'BC' : 'CD');
            var colShift = state.nVars === 2 ? 1 : 2;

            var tblHtml = '<table class="coe-w-kmap coe-w-mono"><thead><tr><th>' + rowLabel + '\\' + colLabel + '</th>' +
                colCodes.map(function (c) {
                    return '<th>' + (state.nVars === 2 ? c : c.toString(2).padStart(2, '0')) + '</th>';
                }).join('') + '</tr></thead><tbody>';

            for (var rIdx = 0; rIdx < rowCodes.length; rIdx++) {
                var r = rowCodes[rIdx];
                var rText = state.nVars === 4 ? r.toString(2).padStart(2, '0') : String(r);
                tblHtml += '<tr><th>' + rText + '</th>';
                for (var cIdx = 0; cIdx < colCodes.length; cIdx++) {
                    var c = colCodes[cIdx];
                    var mIdx = (r << colShift) | c;
                    var val = state.cells[mIdx];
                    var cls = 'coe-w-kcell' + (val === 1 ? ' is-1' : (val === 'X' ? ' is-x' : '')) + (hlSet.has(mIdx) ? ' is-hl' : '');
                    tblHtml += '<td class="' + cls + '" data-km-cell="' + mIdx + '"><span class="k-idx">' + mIdx + '</span>' + esc(val) + '</td>';
                }
                tblHtml += '</tr>';
            }
            tblHtml += '</tbody></table>';

            var piPills = activeRes.pis.map(function (p, idx) {
                var inSel = activeRes.selected.some(function (s) { return s.id === p.id; });
                var termTxt = formatKMapTerm(p, state.nVars, state.mode);
                return '<button type="button" class="coe-widget-btn' + (state.hlPi === idx ? ' active' : '') + '" data-km-pi="' + idx + '">' +
                    esc(termTxt) + (p.isEPI ? ' [EPI]' : (inSel ? ' [Sel]' : ' [PI]')) + '</button>';
            }).join('');

            var body =
                '<div class="coe-widget-controls">' +
                    [2, 3, 4].map(function (nv) {
                        return '<button type="button" class="coe-widget-btn' + (state.nVars === nv ? ' active' : '') + '" data-km-vars="' + nv + '">' + nv + '-Var</button>';
                    }).join('') +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'SOP' ? ' active' : '') + '" data-km-mode="SOP">SOP (1s)</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'POS' ? ' active' : '') + '" data-km-mode="POS">POS (0s)</button>' +
                '</div>' +
                '<div class="coe-w-row">' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="all0" data-preset="0">All 0</button>' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="all1" data-preset="1">All 1</button>' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="allx" data-preset="X">All X</button>' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="clear">Clear</button>' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="nonepi">4-Var Non-EPI + DC</button>' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="xor">XOR Checkerboard</button>' +
                    '<button type="button" class="coe-widget-btn" data-km-pre="corners">4 Corners Wrap</button>' +
                '</div>' +
                '<div class="coe-w-sub">Click any cell to cycle <strong>0 &rarr; 1 &rarr; X &rarr; 0</strong>. Click a PI/EPI pill below to highlight its wrap-around group.</div>' +
                '<div class="coe-w-scroll" style="margin-bottom:10px;">' + tblHtml + '</div>' +
                '<div class="coe-w-row">' + (piPills || '<span class="coe-w-sub" style="margin:0;">Constant function (no prime implicants needed).</span>') + '</div>' +
                '<div class="coe-w-grid-2">' +
                    '<div class="coe-widget-output is-ok"><div class="coe-w-box-lbl">Minimal SOP</div><div class="coe-w-mono"><strong>F = ' + esc(sopFormula) + '</strong></div></div>' +
                    '<div class="coe-widget-output"><div class="coe-w-box-lbl">Minimal POS</div><div class="coe-w-mono"><strong>F = ' + esc(posFormula) + '</strong></div></div>' +
                '</div>';

            renderShell(el, title, 'Ch 5 · QM + Petrick', body);

            el.querySelectorAll('[data-km-vars]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var nv = parseInt(b.getAttribute('data-km-vars'), 10);
                    if (nv !== state.nVars) {
                        state.nVars = nv;
                        state.cells = Array(1 << nv).fill(0);
                        if (nv === 2) state.cells = [0, 1, 1, 'X'];
                        if (nv === 3) state.cells = [0, 1, 1, 0, 1, 0, 1, 'X'];
                        if (nv === 4) state.cells = [1, 0, 1, 0, 1, 1, 1, 0, 'X', 0, 1, 'X', 0, 1, 1, 0];
                        state.hlPi = -1;
                        render();
                    }
                });
            });
            el.querySelectorAll('[data-km-mode]').forEach(function (b) {
                b.addEventListener('click', function () {
                    state.mode = b.getAttribute('data-km-mode');
                    state.hlPi = -1;
                    render();
                });
            });
            el.querySelectorAll('[data-km-cell]').forEach(function (cell) {
                cell.addEventListener('click', function () {
                    var idx = parseInt(cell.getAttribute('data-km-cell'), 10);
                    var v = state.cells[idx];
                    state.cells[idx] = v === 0 ? 1 : (v === 1 ? 'X' : 0);
                    state.hlPi = -1;
                    render();
                });
            });
            el.querySelectorAll('[data-km-pi]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var idx = parseInt(b.getAttribute('data-km-pi'), 10);
                    state.hlPi = state.hlPi === idx ? -1 : idx;
                    render();
                });
            });
            el.querySelectorAll('[data-km-pre]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var p = b.getAttribute('data-km-pre');
                    var n = 1 << state.nVars;
                    state.hlPi = -1;
                    if (p === 'clear' || p === 'all0') state.cells = Array(n).fill(0);
                    else if (p === 'all1') state.cells = Array(n).fill(1);
                    else if (p === 'allx') state.cells = Array(n).fill('X');
                    else if (p === 'xor') {
                        state.cells = Array.from({ length: n }, function (_, i) { return popcount(i) % 2; });
                    } else if (p === 'corners') {
                        state.nVars = 4;
                        state.cells = [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0];
                    } else if (p === 'nonepi') {
                        state.nVars = 4;
                        state.cells = [1, 1, 0, 0, 0, 1, 1, 0, 'X', 0, 1, 1, 1, 0, 0, 'X'];
                    }
                    render();
                });
            });
        }

        render();
    }

    /* ======================================================================
       6. VERILOG PART 1 — #DELAY EVENT QUEUE TRACER (v6)
       ====================================================================== */
    function mountVerilog1Tracer(el, data) {
        var state = { preset: 'gate', d1: 2, d2: 3, d3: 2, scrubT: 15 };
        var title = (data && data.title) || 'Verilog Pt.1 Structural & Dataflow #Delay Tracer';

        function simulate() {
            var tMax = 45;
            var stim = [
                { t: 0, A: 0, B: 0, C: 0 },
                { t: 10, A: 1, B: 0, C: 0 },
                { t: 20, A: 1, B: 1, C: 0 },
                { t: 30, A: 1, B: 1, C: 1 }
            ];
            var cur = { A: 0, B: 0, C: 0, w1: 0, w2: 1, F: 1 };
            var history = { A: [{ t: 0, v: 0 }], B: [{ t: 0, v: 0 }], C: [{ t: 0, v: 0 }], w1: [{ t: 0, v: 0 }], w2: [{ t: 0, v: 1 }], F: [{ t: 0, v: 1 }] };
            var logs = [];
            var queue = [];
            var seq = 0;

            function pushEv(t, wire, val, reason) {
                if (t > tMax) return;
                queue.push({ t: t, seq: ++seq, wire: wire, val: val, reason: reason });
            }

            // Schedule initial input edges (skip t=0 init except propagation check)
            stim.forEach(function (st) {
                if (st.t === 0) return;
                ['A', 'B', 'C'].forEach(function (w) {
                    pushEv(st.t, w, st[w], 'testbench stimulus');
                });
            });

            var safety = 0;
            while (queue.length && safety++ < 400) {
                queue.sort(function (a, b) { return a.t !== b.t ? a.t - b.t : a.seq - b.seq; });
                var ev = queue.shift();
                if (cur[ev.wire] === ev.val) continue;
                cur[ev.wire] = ev.val;
                history[ev.wire].push({ t: ev.t, v: ev.val });
                logs.push({ t: ev.t, wire: ev.wire, val: ev.val, reason: ev.reason });

                if (ev.wire === 'A' || ev.wire === 'B') {
                    var nw1 = cur.A & cur.B;
                    if (nw1 !== cur.w1) pushEv(ev.t + state.d1, 'w1', nw1, 'w1 <= A & B (#' + state.d1 + ')');
                }
                if (ev.wire === 'C') {
                    var nw2 = cur.C ^ 1;
                    if (nw2 !== cur.w2) pushEv(ev.t + state.d2, 'w2', nw2, 'w2 <= ~C (#' + state.d2 + ')');
                }
                if (ev.wire === 'w1' || ev.wire === 'w2') {
                    var nf = state.preset === 'dataflow' ? (cur.w1 ^ cur.w2) : (cur.w1 | cur.w2);
                    if (nf !== cur.F) pushEv(ev.t + state.d3, 'F', nf, 'F <= w1 ' + (state.preset === 'dataflow' ? '^' : '|') + ' w2 (#' + state.d3 + ')');
                }
            }

            function valAt(wire, t) {
                var arr = history[wire];
                var v = arr[0].v;
                for (var i = 0; i < arr.length; i++) {
                    if (arr[i].t <= t) v = arr[i].v;
                    else break;
                }
                return v;
            }
            return { valAt: valAt, logs: logs };
        }

        function render() {
            var sim = simulate();
            var wires = ['A', 'B', 'C', 'w1', 'w2', 'F'];
            var tMax = 45, svgW = 620, x0 = 60, xW = 540, laneH = 28, topPad = 14;
            var svgH = topPad + wires.length * laneH + 22;

            var waveSvg = '<svg class="coe-w-svg" viewBox="0 0 ' + svgW + ' ' + svgH + '" style="min-width:480px;">';
            for (var gt = 0; gt <= tMax; gt += 5) {
                var gx = x0 + (gt / tMax) * xW;
                waveSvg += '<line x1="' + gx + '" y1="' + topPad + '" x2="' + gx + '" y2="' + (svgH - 18) + '" stroke="var(--border-subtle)" stroke-dasharray="2,3" />' +
                    '<text x="' + gx + '" y="' + (svgH - 4) + '" font-size="9.5" fill="var(--text-muted)" text-anchor="middle">' + gt + '</text>';
            }
            wires.forEach(function (w, li) {
                var yHi = topPad + li * laneH + 5;
                var yLo = topPad + (li + 1) * laneH - 5;
                var d = '';
                for (var t = 0; t <= tMax; t += 0.5) {
                    var x = x0 + (t / tMax) * xW;
                    var v = sim.valAt(w, t);
                    var y = v ? yHi : yLo;
                    if (t === 0) d += 'M ' + x.toFixed(1) + ' ' + y.toFixed(1);
                    else {
                        var pv = sim.valAt(w, t - 0.5);
                        var py = pv ? yHi : yLo;
                        if (py !== y) d += ' L ' + x.toFixed(1) + ' ' + py.toFixed(1) + ' L ' + x.toFixed(1) + ' ' + y.toFixed(1);
                        else d += ' L ' + x.toFixed(1) + ' ' + y.toFixed(1);
                    }
                }
                waveSvg += '<text x="8" y="' + ((yHi + yLo) / 2 + 4) + '" font-size="11.5" font-weight="700" fill="var(--text-primary)">' + w + '</text>' +
                    '<path d="' + d + '" fill="none" stroke="' + (w === 'F' ? 'var(--accent)' : 'var(--text-secondary)') + '" stroke-width="2" />';
            });
            var sx = x0 + (state.scrubT / tMax) * xW;
            waveSvg += '<line x1="' + sx.toFixed(1) + '" y1="' + topPad + '" x2="' + sx.toFixed(1) + '" y2="' + (svgH - 18) + '" stroke="var(--status-err)" stroke-width="2" /></svg>';

            var codeText = state.preset === 'gate'
                ? 'module top_gate(output F, input A, B, C);\n  wire w1, w2;\n  and #' + state.d1 + ' g1(w1, A, B);   // w1=' + sim.valAt('w1', state.scrubT) + '\n  not #' + state.d2 + ' g2(w2, C);      // w2=' + sim.valAt('w2', state.scrubT) + '\n  or  #' + state.d3 + ' g3(F, w1, w2);  // F=' + sim.valAt('F', state.scrubT) + '\nendmodule'
                : (state.preset === 'dataflow'
                    ? 'module top_dataflow(output F, input A, B, C);\n  wire w1, w2;\n  assign #' + state.d1 + ' w1 = A & B;  // w1=' + sim.valAt('w1', state.scrubT) + '\n  assign #' + state.d2 + ' w2 = ~C;     // w2=' + sim.valAt('w2', state.scrubT) + '\n  assign #' + state.d3 + ' F  = w1 ^ w2;// F=' + sim.valAt('F', state.scrubT) + '\nendmodule'
                    : 'initial begin\n  A=0; B=0; C=0;\n  #10 A=1;\n  #10 B=1;\n  #10 C=1;\nend');

            var badges = wires.map(function (w) {
                var v = sim.valAt(w, state.scrubT);
                return '<span class="coe-w-pill ' + (v ? 'ok' : '') + ' coe-w-mono">' + w + '=' + v + '</span>';
            }).join(' ');

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.preset === 'gate' ? ' active' : '') + '" data-v1-pre="gate">Gate Netlist #(d1,d2,d3)</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.preset === 'dataflow' ? ' active' : '') + '" data-v1-pre="dataflow">Dataflow assign #delay</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.preset === 'tb' ? ' active' : '') + '" data-v1-pre="tb">Testbench Stimulus</button>' +
                '</div>' +
                '<div class="coe-w-grid">' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">d1 (AND): #' + state.d1 + '</span><input type="range" min="0" max="10" value="' + state.d1 + '" data-v1-d="d1" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">d2 (NOT): #' + state.d2 + '</span><input type="range" min="0" max="10" value="' + state.d2 + '" data-v1-d="d2" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">d3 (OUT): #' + state.d3 + '</span><input type="range" min="0" max="10" value="' + state.d3 + '" data-v1-d="d3" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">Scrub Time t = ' + state.scrubT + '</span><input type="range" min="0" max="45" value="' + state.scrubT + '" data-v1-d="scrubT" style="width:100%;" /></label>' +
                '</div>' +
                '<div class="coe-w-row">' + badges + '</div>' +
                '<div class="coe-w-grid-2">' +
                    '<pre class="coe-w-pre coe-w-mono">' + esc(codeText) + '</pre>' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Scheduled Event Queue</div><div style="max-height:130px;overflow-y:auto;font-size:12px;" class="coe-w-mono">' +
                        (sim.logs.map(function (lg) {
                            return '<div>t=' + lg.t + ': <strong>' + lg.wire + ' &larr; ' + lg.val + '</strong> (' + esc(lg.reason) + ')</div>';
                        }).join('') || '<div>No transitions</div>') +
                    '</div></div>' +
                '</div>' +
                '<div class="coe-w-scroll">' + waveSvg + '</div>';

            renderShell(el, title, 'Ch 6 · Verilog #Delay', body);

            el.querySelectorAll('[data-v1-pre]').forEach(function (b) {
                b.addEventListener('click', function () { state.preset = b.getAttribute('data-v1-pre'); render(); });
            });
            el.querySelectorAll('[data-v1-d]').forEach(function (r) {
                r.addEventListener('input', function () { state[r.getAttribute('data-v1-d')] = parseInt(r.value, 10); render(); });
            });
        }

        render();
    }

    /* ======================================================================
       7. COMBINATIONAL DESIGN: BCD TO 7-SEGMENT & EXCESS-3 (v7)
       ====================================================================== */
    function mountComb7SegLab(el, data) {
        var state = { bits: [0, 1, 0, 1], commonAnode: false, blankInvalid: false };
        var title = (data && data.title) || 'BCD-to-7-Segment & Excess-3 Combinational Lab';
        // Standard 7-seg active-high patterns [a,b,c,d,e,f,g] for 0..9
        var SEG_VALID = [
            [1,1,1,1,1,1,0], [0,1,1,0,0,0,0], [1,1,0,1,1,0,1], [1,1,1,1,0,0,1], [0,1,1,0,0,1,1],
            [1,0,1,1,0,1,1], [1,0,1,1,1,1,1], [1,1,1,0,0,0,0], [1,1,1,1,1,1,1], [1,1,1,1,0,1,1]
        ];
        // Minimized 7-seg equations exploiting 10-15 don't-cares (to illustrate X behavior on 10..15)
        function evalMin7Seg(A, B, C, D) {
            return [
                (A | C | (B & D) | ((B ^ 1) & (D ^ 1))) & 1,
                ((B ^ 1) | ((C ^ 1) & (D ^ 1)) | (C & D)) & 1,
                (B | (C ^ 1) | D) & 1,
                (((B ^ 1) & (D ^ 1)) | (C & (D ^ 1)) | (B & (C ^ 1) & D) | ((B ^ 1) & C) | A) & 1,
                (((B ^ 1) & (D ^ 1)) | (C & (D ^ 1))) & 1,
                (A | ((C ^ 1) & (D ^ 1)) | (B & (C ^ 1)) | (B & (D ^ 1))) & 1,
                (A | (B & (C ^ 1)) | ((B ^ 1) & C) | (C & (D ^ 1))) & 1
            ];
        }

        function render() {
            var D3 = state.bits[0], D2 = state.bits[1], D1 = state.bits[2], D0 = state.bits[3];
            var val = (D3 << 3) | (D2 << 2) | (D1 << 1) | D0;
            var isValid = val <= 9;
            var ahSeg = isValid ? SEG_VALID[val] : (state.blankInvalid ? [0,0,0,0,0,0,0] : evalMin7Seg(D3, D2, D1, D0));
            var outSeg = state.commonAnode ? ahSeg.map(function (s) { return s ^ 1; }) : ahSeg.slice();
            var names = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

            var onColor = 'var(--accent)';
            var offColor = 'var(--border-subtle)';
            function segFill(idx) { return ahSeg[idx] ? onColor : offColor; }

            var svg =
                '<svg viewBox="0 0 140 210" width="130" height="195" aria-label="7-Segment Display">' +
                    '<polygon points="30,18 110,18 100,30 40,30" fill="' + segFill(0) + '" />' +
                    '<polygon points="114,22 124,32 124,96 114,104 104,94 104,32" fill="' + segFill(1) + '" />' +
                    '<polygon points="114,108 124,116 124,180 114,190 104,180 104,118" fill="' + segFill(2) + '" />' +
                    '<polygon points="30,192 110,192 100,180 40,180" fill="' + segFill(3) + '" />' +
                    '<polygon points="26,108 36,118 36,180 26,190 16,180 16,116" fill="' + segFill(4) + '" />' +
                    '<polygon points="26,22 36,32 36,94 26,104 16,96 16,32" fill="' + segFill(5) + '" />' +
                    '<polygon points="30,105 40,97 100,97 110,105 100,113 40,113" fill="' + segFill(6) + '" />' +
                    '<text x="70" y="14" font-size="10" text-anchor="middle" fill="var(--text-muted)">a</text>' +
                    '<text x="131" y="65" font-size="10" text-anchor="middle" fill="var(--text-muted)">b</text>' +
                    '<text x="131" y="152" font-size="10" text-anchor="middle" fill="var(--text-muted)">c</text>' +
                    '<text x="70" y="206" font-size="10" text-anchor="middle" fill="var(--text-muted)">d</text>' +
                    '<text x="9" y="152" font-size="10" text-anchor="middle" fill="var(--text-muted)">e</text>' +
                    '<text x="9" y="65" font-size="10" text-anchor="middle" fill="var(--text-muted)">f</text>' +
                    '<text x="70" y="108" font-size="10" text-anchor="middle" fill="var(--bg-body)">g</text>' +
                '</svg>';

            var xs3Val = (val + 3) & 15;
            var xs3Bin = xs3Val.toString(2).padStart(4, '0');
            var bitLabels = ['D3', 'D2', 'D1', 'D0'];

            var body =
                '<div class="coe-widget-controls">' +
                    bitLabels.map(function (lb, bi) {
                        return '<button type="button" class="coe-w-bit' + (state.bits[bi] ? ' is-1' : '') + '" data-7s-bit="' + bi + '">' + lb + '=' + state.bits[bi] + '</button>';
                    }).join('') +
                    '<button type="button" class="coe-widget-btn' + (state.commonAnode ? ' active' : '') + '" data-7s-ca>' +
                        (state.commonAnode ? 'Common Anode (Active-Low)' : 'Common Cathode (Active-High)') + '</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.blankInvalid ? ' active' : '') + '" data-7s-blk>' +
                        (state.blankInvalid ? 'Blank Invalid: ON' : 'Blank Invalid: OFF (X)') + '</button>' +
                '</div>' +
                '<div class="coe-w-row">' +
                    Array.from({ length: 16 }, function (_, d) {
                        return '<button type="button" class="coe-widget-btn' + (val === d ? ' active' : '') + '" data-7s-d="' + d + '" style="padding:4px 8px;">' + d + '</button>';
                    }).join('') +
                '</div>' +
                '<div class="coe-w-grid-2" style="align-items:center;">' +
                    '<div class="coe-w-box" style="display:flex;justify-content:center;">' + svg + '</div>' +
                    '<div>' +
                        '<div class="coe-widget-output ' + (isValid ? 'is-ok' : 'is-err') + '" style="margin-bottom:8px;">' +
                            (isValid
                                ? '<strong>Valid BCD Digit: ' + val + '</strong> (' + state.bits.join('') + ')'
                                : '<strong>INVALID BCD (' + val + ' = ' + state.bits.join('') + ' &mdash; Don\'t Care X)</strong>: ' +
                                  (state.blankInvalid ? 'Display blanked.' : 'Showing K-map minimized don\'t-care artifact.')) +
                        '</div>' +
                        '<div class="coe-w-box" style="margin-bottom:8px;"><div class="coe-w-box-lbl">Excess-3 Output (w x y z = BCD + 0011)</div>' +
                            '<div class="coe-w-box-val coe-w-mono">' + (isValid ? (state.bits.join('') + ' + 0011 = ' + xs3Bin + ' (' + (val + 3) + ')') : 'Don\'t-Care (X) for BCD 10..15') + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">Segment Pins (' + (state.commonAnode ? '0 = ON' : '1 = ON') + ')</div>' +
                            '<div class="coe-w-box-val coe-w-mono">' + names.map(function (nm, i) { return nm + ':' + outSeg[i]; }).join('  ') + '</div></div>' +
                    '</div>' +
                '</div>';

            renderShell(el, title, 'Ch 7 · BCD / 7-Seg / XS-3', body);

            el.querySelectorAll('[data-7s-bit]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var idx = parseInt(b.getAttribute('data-7s-bit'), 10);
                    state.bits[idx] ^= 1;
                    render();
                });
            });
            el.querySelectorAll('[data-7s-d]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var d = parseInt(b.getAttribute('data-7s-d'), 10);
                    state.bits = [(d >> 3) & 1, (d >> 2) & 1, (d >> 1) & 1, d & 1];
                    render();
                });
            });
            var ca = el.querySelector('[data-7s-ca]');
            if (ca) ca.addEventListener('click', function () { state.commonAnode = !state.commonAnode; render(); });
            var blk = el.querySelector('[data-7s-blk]');
            if (blk) blk.addEventListener('click', function () { state.blankInvalid = !state.blankInvalid; render(); });
        }

        render();
    }

    /* ======================================================================
       8. ARITHMETIC CIRCUITS: RCA ADDER/SUBTRACTOR, OVERFLOW & DELAY (v8)
       ====================================================================== */
    function mountArithmeticRcaSim(el, data) {
        var state = { bits: 4, mode: 0, aVal: 5, bVal: 4, tXor: 2, tAnd: 1, tOr: 1 };
        var title = (data && data.title) || 'Ripple-Carry Adder/Subtractor, Overflow & Delay Analyzer';

        function toSigned(u, bits) {
            var signBit = 1 << (bits - 1);
            return (u & signBit) ? (u - (1 << bits)) : u;
        }

        function render() {
            var n = state.bits;
            var mask = (1 << n) - 1;
            var aU = state.aVal & mask;
            var bU = state.bVal & mask;
            var c = [state.mode];
            var sBits = [];
            var pBits = [];
            var gBits = [];
            var i;
            for (i = 0; i < n; i++) {
                var ai = (aU >> i) & 1;
                var bi = ((bU >> i) & 1) ^ state.mode;
                var pi = ai ^ bi;
                var gi = ai & bi;
                var si = pi ^ c[i];
                var cNext = gi | (pi & c[i]);
                pBits.push(pi); gBits.push(gi); sBits.push(si); c.push(cNext);
            }
            var sumU = 0;
            for (i = 0; i < n; i++) sumU |= (sBits[i] << i);
            var overflowV = c[n] ^ c[n - 1];
            var aS = toSigned(aU, n), bS = toSigned(bU, n), sumS = toSigned(sumU, n);

            var tBinv = state.mode ? state.tXor : 0;
            var tP = tBinv + state.tXor;
            var tStage = state.tAnd + state.tOr;
            var tCn = tP + n * tStage;
            var tSn1 = tP + (n - 1) * tStage + state.tXor;
            var rcaMax = Math.max(tCn, tSn1);
            var claCarry = tP + tStage;

            function bitBtns(which, val) {
                var h = '';
                for (var b = n - 1; b >= 0; b--) {
                    var bt = (val >> b) & 1;
                    h += '<button type="button" class="coe-w-bit' + (bt ? ' is-1' : '') + '" data-ar-bit="' + which + ':' + b + '">' + bt + '</button>';
                }
                return h;
            }

            var stageCols = '';
            for (var st = n - 1; st >= 0; st--) {
                stageCols += '<th>FA<sub>' + st + '</sub></th>';
            }
            var carryRow = '';
            for (var cr = n - 1; cr >= 0; cr--) {
                carryRow += '<td>C<sub>' + (cr + 1) + '</sub>=' + c[cr + 1] + ' &larr; C<sub>' + cr + '</sub>=' + c[cr] + '</td>';
            }
            var sumRow = '';
            for (var sr = n - 1; sr >= 0; sr--) {
                sumRow += '<td><strong>' + sBits[sr] + '</strong> (P=' + pBits[sr] + ',G=' + gBits[sr] + ')</td>';
            }

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (n === 4 ? ' active' : '') + '" data-ar-w="4">4-bit</button>' +
                    '<button type="button" class="coe-widget-btn' + (n === 8 ? ' active' : '') + '" data-ar-w="8">8-bit</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 0 ? ' active' : '') + '" data-ar-m="0">Add (M=0)</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 1 ? ' active' : '') + '" data-ar-m="1">Sub (M=1)</button>' +
                    '<button type="button" class="coe-widget-btn" data-ar-pre="ovf">Signed Overflow</button>' +
                    '<button type="button" class="coe-widget-btn" data-ar-pre="borrow">Sub Borrow</button>' +
                    '<button type="button" class="coe-widget-btn" data-ar-pre="ripple">Worst-Case Ripple</button>' +
                '</div>' +
                '<div class="coe-w-grid-2">' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Operand A (' + aU + ' unsigned / ' + aS + ' signed)</div><div class="coe-w-row" style="margin:4px 0 0;">' + bitBtns('a', aU) + '</div></div>' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">Operand B (' + bU + ' unsigned / ' + bS + ' signed)</div><div class="coe-w-row" style="margin:4px 0 0;">' + bitBtns('b', bU) + '</div></div>' +
                '</div>' +
                '<div class="coe-w-scroll" style="margin-bottom:10px;">' +
                    '<table class="coe-widget-table coe-w-mono"><thead><tr>' + stageCols + '</tr></thead>' +
                    '<tbody><tr>' + carryRow + '</tr><tr>' + sumRow + '</tr></tbody></table>' +
                '</div>' +
                '<div class="coe-w-grid-2">' +
                    '<div class="coe-widget-output">' +
                        '<div class="coe-w-box-lbl">Unsigned Interpretation</div>' +
                        '<div class="coe-w-mono">Result = <strong>' + sumU + '</strong> (' + sumU.toString(2).padStart(n, '0') + '), C<sub>' + n + '</sub> = ' + c[n] +
                        (state.mode === 0 ? (c[n] ? ' (Carry out)' : ' (No carry)') : (c[n] ? ' (No borrow: A&ge;B)' : ' (Borrow: A&lt;B)')) + '</div>' +
                    '</div>' +
                    '<div class="coe-widget-output ' + (overflowV ? 'is-err' : 'is-ok') + '">' +
                        '<div class="coe-w-box-lbl">Signed 2\'s Complement</div>' +
                        '<div class="coe-w-mono">Result = <strong>' + sumS + '</strong> | V = C<sub>' + n + '</sub> &oplus; C<sub>' + (n - 1) + '</sub> = ' + c[n] + ' &oplus; ' + c[n - 1] + ' = <strong>' + overflowV + '</strong> ' +
                        (overflowV ? '(OVERFLOW!)' : '(Valid)') + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="coe-w-grid">' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">t_XOR: ' + state.tXor + ' ns</span><input type="range" min="1" max="5" value="' + state.tXor + '" data-ar-t="tXor" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">t_AND: ' + state.tAnd + ' ns</span><input type="range" min="1" max="5" value="' + state.tAnd + '" data-ar-t="tAnd" style="width:100%;" /></label>' +
                    '<label class="coe-w-box"><span class="coe-w-box-lbl">t_OR: ' + state.tOr + ' ns</span><input type="range" min="1" max="5" value="' + state.tOr + '" data-ar-t="tOr" style="width:100%;" /></label>' +
                '</div>' +
                '<div class="coe-widget-output coe-w-mono">RCA Critical Delay: t(C<sub>' + n + '</sub>)=' + tCn + 'ns, t(S<sub>' + (n - 1) + '</sub>)=' + tSn1 + 'ns (max ' + rcaMax + 'ns) &nbsp;|&nbsp; CLA Carry Delay: ' + claCarry + 'ns</div>';

            renderShell(el, title, 'Ch 8 · RCA & Overflow', body);

            el.querySelectorAll('[data-ar-w]').forEach(function (b) {
                b.addEventListener('click', function () { state.bits = parseInt(b.getAttribute('data-ar-w'), 10); render(); });
            });
            el.querySelectorAll('[data-ar-m]').forEach(function (b) {
                b.addEventListener('click', function () { state.mode = parseInt(b.getAttribute('data-ar-m'), 10); render(); });
            });
            el.querySelectorAll('[data-ar-bit]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var parts = b.getAttribute('data-ar-bit').split(':');
                    var bit = parseInt(parts[1], 10);
                    if (parts[0] === 'a') state.aVal ^= (1 << bit);
                    else state.bVal ^= (1 << bit);
                    render();
                });
            });
            el.querySelectorAll('[data-ar-t]').forEach(function (r) {
                r.addEventListener('input', function () { state[r.getAttribute('data-ar-t')] = parseInt(r.value, 10); render(); });
            });
            el.querySelectorAll('[data-ar-pre]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var p = b.getAttribute('data-ar-pre');
                    if (p === 'ovf') { state.bits = 4; state.mode = 0; state.aVal = 5; state.bVal = 4; }
                    else if (p === 'borrow') { state.bits = 4; state.mode = 1; state.aVal = 3; state.bVal = 6; }
                    else if (p === 'ripple') { state.mode = 0; state.aVal = (1 << state.bits) - 1; state.bVal = 1; }
                    render();
                });
            });
        }

        render();
    }

    /* ======================================================================
       9. MSI FUNCTIONAL BLOCKS: DECODER, 4-TO-1 MUX, PRIORITY ENCODER (v9)
       ====================================================================== */
    function mountMsiDecoderMuxSim(el, data) {
        var state = {
            tab: 'decoder',
            decEn: 1,
            decActiveLow: false,
            decIn: [1, 0, 1],
            decMinterms: new Set([1, 3, 5, 7]),
            muxSel: [1, 0],
            muxInputs: ['0', '1', 'Z', "Z'"],
            muxZ: 1,
            pencReq: [0, 1, 1, 0],
            pencHighFirst: true
        };
        var title = (data && data.title) || 'MSI Functional Blocks — Decoder, MUX & Priority Encoder';

        function evalMuxCh(token, z) {
            if (token === '0') return 0;
            if (token === '1') return 1;
            if (token === 'Z') return z;
            return z ^ 1;
        }

        function render() {
            var subHtml = '';
            if (state.tab === 'decoder') {
                var idx = (state.decIn[0] << 2) | (state.decIn[1] << 1) | state.decIn[2];
                var outs = [];
                for (var m = 0; m < 8; m++) {
                    var asserted = state.decEn === 1 && m === idx;
                    outs.push(state.decActiveLow ? (asserted ? 0 : 1) : (asserted ? 1 : 0));
                }
                var fVal = state.decEn === 1 && state.decMinterms.has(idx) ? 1 : 0;
                var mCount = state.decMinterms.size;
                var gateNote = mCount === 0
                    ? 'Constant 0 (tie F to GND)'
                    : (state.decActiveLow
                        ? (mCount <= 4 ? 'Active-Low Outputs: use NAND(' + Array.from(state.decMinterms).sort().map(function (x) { return 'Y' + x; }).join(', ') + ') for F!' : 'Active-Low + >4 minterms: use AND on maxterms for F\' or NAND.')
                        : (mCount <= 4 ? 'Active-High Outputs: use OR(' + Array.from(state.decMinterms).sort().map(function (x) { return 'Y' + x; }).join(', ') + ').' : 'Active-High + >4 minterms: use NOR on 0-minterms (fewer inputs)!'));

                subHtml =
                    '<div class="coe-widget-controls">' +
                        '<button type="button" class="coe-w-bit' + (state.decEn ? ' is-1' : '') + '" data-msi-en>EN=' + state.decEn + '</button>' +
                        ['A2', 'A1', 'A0'].map(function (lb, bi) {
                            return '<button type="button" class="coe-w-bit' + (state.decIn[bi] ? ' is-1' : '') + '" data-msi-din="' + bi + '">' + lb + '=' + state.decIn[bi] + '</button>';
                        }).join('') +
                        '<button type="button" class="coe-widget-btn' + (state.decActiveLow ? ' active' : '') + '" data-msi-al>' +
                            (state.decActiveLow ? 'Active-Low Outputs' : 'Active-High Outputs') + '</button>' +
                    '</div>' +
                    '<div class="coe-w-row"><span class="coe-w-label">F = &Sigma;m:</span>' +
                        [0,1,2,3,4,5,6,7].map(function (m) {
                            return '<button type="button" class="coe-widget-btn' + (state.decMinterms.has(m) ? ' active' : '') + '" data-msi-m="' + m + '" style="padding:4px 8px;">m' + m + '</button>';
                        }).join('') +
                    '</div>' +
                    '<div class="coe-w-scroll" style="margin-bottom:8px;"><table class="coe-widget-table coe-w-mono"><thead><tr>' +
                        [0,1,2,3,4,5,6,7].map(function (m) { return '<th>Y<sub>' + m + '</sub></th>'; }).join('') +
                        '<th>F</th></tr></thead><tbody><tr>' +
                        outs.map(function (o, m) {
                            var hot = state.decEn && m === idx;
                            return '<td class="' + (hot ? 'coe-w-tr-ok' : '') + '"><strong>' + o + '</strong></td>';
                        }).join('') +
                        '<td class="' + (fVal ? 'coe-w-tr-ok' : '') + '"><strong>' + fVal + '</strong></td></tr></tbody></table></div>' +
                    '<div class="coe-widget-output coe-w-mono">' + esc(gateNote) + '</div>';
            } else if (state.tab === 'mux') {
                var sel = (state.muxSel[0] << 1) | state.muxSel[1];
                var opts = ['0', '1', 'Z', "Z'"];
                var activeOut = evalMuxCh(state.muxInputs[sel], state.muxZ);
                var ttRows = '';
                for (var r = 0; r < 8; r++) {
                    var s1 = (r >> 2) & 1, s0 = (r >> 1) & 1, z = r & 1;
                    var ch = (s1 << 1) | s0;
                    var fv = evalMuxCh(state.muxInputs[ch], z);
                    var cur = (s1 === state.muxSel[0] && s0 === state.muxSel[1] && z === state.muxZ);
                    ttRows += '<tr class="' + (cur ? 'coe-w-tr-ok' : '') + '"><td>m' + r + '</td><td>' + s1 + '</td><td>' + s0 + '</td><td>' + z + '</td><td>I' + ch + '=' + esc(state.muxInputs[ch]) + '</td><td><strong>' + fv + '</strong></td></tr>';
                }
                var svgMux = '<svg viewBox="0 0 300 135" class="coe-w-svg" style="max-width:300px;margin:0 auto;">' +
                    '<polygon points="95,15 205,32 205,103 95,120" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2" />' +
                    [0,1,2,3].map(function (ci) {
                        var y = 30 + ci * 24;
                        var act = ci === sel;
                        return '<line x1="25" y1="' + y + '" x2="95" y2="' + y + '" stroke="' + (act ? 'var(--accent)' : 'var(--border-strong)') + '" stroke-width="' + (act ? 3 : 1.5) + '" />' +
                            '<text x="12" y="' + (y + 4) + '" font-size="11" fill="var(--text-primary)">I' + ci + '=' + esc(state.muxInputs[ci]) + '</text>';
                    }).join('') +
                    '<line x1="205" y1="67" x2="270" y2="67" stroke="var(--accent)" stroke-width="3" />' +
                    '<text x="275" y="71" font-size="12" font-weight="700" fill="var(--accent)">F=' + activeOut + '</text>' +
                    '<text x="150" y="72" font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--text-primary)">4:1 MUX</text>' +
                    '<text x="150" y="128" font-size="11" text-anchor="middle" fill="var(--text-secondary)">S1S0 = ' + state.muxSel.join('') + '</text>' +
                    '</svg>';

                subHtml =
                    '<div class="coe-widget-controls">' +
                        '<button type="button" class="coe-w-bit' + (state.muxSel[0] ? ' is-1' : '') + '" data-mx-s="0">S1=' + state.muxSel[0] + '</button>' +
                        '<button type="button" class="coe-w-bit' + (state.muxSel[1] ? ' is-1' : '') + '" data-mx-s="1">S0=' + state.muxSel[1] + '</button>' +
                        '<button type="button" class="coe-w-bit' + (state.muxZ ? ' is-1' : '') + '" data-mx-z>Z=' + state.muxZ + '</button>' +
                        [0,1,2,3].map(function (ci) {
                            return '<label class="coe-w-label">I' + ci + '<select class="coe-widget-select" data-mx-in="' + ci + '">' +
                                opts.map(function (o) { return '<option value="' + esc(o) + '"' + (state.muxInputs[ci] === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
                            '</select></label>';
                        }).join('') +
                    '</div>' +
                    '<div class="coe-w-grid-2" style="align-items:center;">' +
                        '<div class="coe-w-box">' + svgMux + '</div>' +
                        '<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono"><thead><tr><th>Row</th><th>S1</th><th>S0</th><th>Z</th><th>Input</th><th>F</th></tr></thead><tbody>' + ttRows + '</tbody></table></div>' +
                    '</div>';
            } else {
                var winner = -1;
                if (state.pencHighFirst) {
                    for (var i = 3; i >= 0; i--) if (state.pencReq[i]) { winner = i; break; }
                } else {
                    for (var j = 0; j < 4; j++) if (state.pencReq[j]) { winner = j; break; }
                }
                var valid = winner !== -1;
                var y1 = valid ? ((winner >> 1) & 1) : 0;
                var y0 = valid ? (winner & 1) : 0;
                subHtml =
                    '<div class="coe-widget-controls">' +
                        [3,2,1,0].map(function (di) {
                            return '<button type="button" class="coe-w-bit' + (state.pencReq[di] ? ' is-1' : '') + '" data-pe-d="' + di + '">D' + di + '=' + state.pencReq[di] + '</button>';
                        }).join('') +
                        '<button type="button" class="coe-widget-btn" data-pe-dir>Priority: ' + (state.pencHighFirst ? 'D3 Highest' : 'D0 Highest') + '</button>' +
                    '</div>' +
                    '<div class="coe-widget-output ' + (valid ? 'is-ok' : 'is-err') + ' coe-w-mono">' +
                        (valid
                            ? 'Active Winner: <strong>D' + winner + '</strong> &rarr; (Y1, Y0) = (' + y1 + ', ' + y0 + '), Valid V = 1'
                            : 'All inputs 0 &rarr; <strong>Valid V = 0</strong> (Y1, Y0 are don\'t-care X).') +
                    '</div>';
            }

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'decoder' ? ' active' : '') + '" data-msi-tab="decoder">3-to-8 Decoder</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'mux' ? ' active' : '') + '" data-msi-tab="mux">4-to-1 MUX</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'penc' ? ' active' : '') + '" data-msi-tab="penc">Priority Encoder</button>' +
                '</div>' + subHtml;

            renderShell(el, title, 'Ch 9 · MSI Blocks', body);

            el.querySelectorAll('[data-msi-tab]').forEach(function (b) {
                b.addEventListener('click', function () { state.tab = b.getAttribute('data-msi-tab'); render(); });
            });
            var en = el.querySelector('[data-msi-en]');
            if (en) en.addEventListener('click', function () { state.decEn ^= 1; render(); });
            el.querySelectorAll('[data-msi-din]').forEach(function (b) {
                b.addEventListener('click', function () { state.decIn[parseInt(b.getAttribute('data-msi-din'), 10)] ^= 1; render(); });
            });
            var al = el.querySelector('[data-msi-al]');
            if (al) al.addEventListener('click', function () { state.decActiveLow = !state.decActiveLow; render(); });
            el.querySelectorAll('[data-msi-m]').forEach(function (b) {
                b.addEventListener('click', function () {
                    var m = parseInt(b.getAttribute('data-msi-m'), 10);
                    if (state.decMinterms.has(m)) state.decMinterms.delete(m); else state.decMinterms.add(m);
                    render();
                });
            });
            el.querySelectorAll('[data-mx-s]').forEach(function (b) {
                b.addEventListener('click', function () { state.muxSel[parseInt(b.getAttribute('data-mx-s'), 10)] ^= 1; render(); });
            });
            var mz = el.querySelector('[data-mx-z]');
            if (mz) mz.addEventListener('click', function () { state.muxZ ^= 1; render(); });
            el.querySelectorAll('[data-mx-in]').forEach(function (s) {
                s.addEventListener('change', function () { state.muxInputs[parseInt(s.getAttribute('data-mx-in'), 10)] = s.value; render(); });
            });
            el.querySelectorAll('[data-pe-d]').forEach(function (b) {
                b.addEventListener('click', function () { state.pencReq[parseInt(b.getAttribute('data-pe-d'), 10)] ^= 1; render(); });
            });
            var pdir = el.querySelector('[data-pe-dir]');
            if (pdir) pdir.addEventListener('click', function () { state.pencHighFirst = !state.pencHighFirst; render(); });
        }

        render();
    }

    /* ======================================================================
       10. VERILOG PART 2 — BEHAVIORAL & LATCH DETECTOR (v10)
       ====================================================================== */
    function mountVerilog2BehavioralSim(el, data) {
        var state = { preset: 'mux', omitDefault: false, sel: 3, a: 5, b: 3, op: 0, req: [0, 1, 0, 1], prevOut: 9 };
        var title = (data && data.title) || 'Verilog Pt.2 Behavioral always @(*) & Latch Detector';

        function render() {
            var assigned = true;
            var outVal = 0;
            var reason = '';
            var codeStr = '';
            var ctrlHtml = '';

            if (state.preset === 'mux') {
                if (state.sel < 3) {
                    outVal = [state.a, state.b, (state.a ^ state.b) & 0xF][state.sel];
                    reason = 'Matched case item ' + state.sel + '.';
                } else if (state.omitDefault) {
                    assigned = false;
                    outVal = state.prevOut;
                    reason = 'sel=' + state.sel + ' hit NO case arm and default was omitted -> Y retains prevOut=' + state.prevOut + '!';
                } else {
                    outVal = 0;
                    reason = 'Matched default: Y = 0 (combinational).';
                }
                codeStr =
                    'always @(*) begin\n' +
                    '  case (sel) // sel = ' + state.sel + '\n' +
                    '    2\'d0: Y = A;\n' +
                    '    2\'d1: Y = B;\n' +
                    '    2\'d2: Y = A ^ B;\n' +
                    (state.omitDefault ? '    // WARNING: no case for 2\'d3 and no default!\n' : '    default: Y = 4\'d0;\n') +
                    '  endcase\nend';
                ctrlHtml = '<label class="coe-w-label">sel (0..3)<select class="coe-widget-select" data-v2-f="sel">' +
                    [0,1,2,3].map(function (v) { return '<option value="' + v + '"' + (state.sel === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') +
                    '</select></label>';
            } else if (state.preset === 'penc') {
                var r = state.req;
                if (r[3]) { outVal = 3; reason = 'Matched if (req[3]).'; }
                else if (r[2]) { outVal = 2; reason = 'Matched else if (req[2]).'; }
                else if (r[1]) { outVal = 1; reason = 'Matched else if (req[1]).'; }
                else if (r[0]) { outVal = 0; reason = 'Matched else if (req[0]).'; }
                else if (state.omitDefault) {
                    assigned = false;
                    outVal = state.prevOut;
                    reason = 'req=0000 and final else omitted -> Y holds prevOut=' + state.prevOut + ' (INFERRED LATCH)!';
                } else {
                    outVal = 0;
                    reason = 'Matched final else branch: Y = 0.';
                }
                codeStr =
                    'always @(*) begin\n' +
                    '  if (req[3])      Y = 2\'d3;\n' +
                    '  else if (req[2]) Y = 2\'d2;\n' +
                    '  else if (req[1]) Y = 2\'d1;\n' +
                    '  else if (req[0]) Y = 2\'d0;\n' +
                    (state.omitDefault ? '  // WARNING: missing final else!\n' : '  else             Y = 2\'d0;\n') +
                    'end';
                ctrlHtml = [3,2,1,0].map(function (i) {
                    return '<button type="button" class="coe-w-bit' + (state.req[i] ? ' is-1' : '') + '" data-v2-req="' + i + '">req[' + i + ']=' + state.req[i] + '</button>';
                }).join('');
            } else {
                var good = ((state.a << 1) + state.a) & 0xF;
                var trap = (state.a << (1 + state.a)) & 0xF;
                if (state.op === 0) {
                    outVal = (state.a + state.b) & 0xF;
                    reason = 'Matched 2\'d0: Y = (A + B) mod 16 = ' + outVal + '. Precedence check for 3*A (op=2): (A<<1)+A = ' + good + ' vs buggy A<<1+A = A<<(1+A) = ' + trap + '.';
                } else if (state.op === 1) {
                    outVal = (state.a - state.b) & 0xF;
                    reason = 'Matched 2\'d1: Y = (A - B) mod 16 = ' + outVal + '. Precedence check for 3*A (op=2): (A<<1)+A = ' + good + ' vs buggy A<<1+A = A<<(1+A) = ' + trap + '.';
                } else if (state.op === 2) {
                    outVal = good;
                    reason = 'Precedence check for 3*A: (A<<1)+A = ' + good + ' vs buggy A<<1+A = A<<(1+A) = ' + trap + '.';
                } else if (state.omitDefault) {
                    assigned = false;
                    outVal = state.prevOut;
                    reason = 'op=3 with omitted default -> Latch holds ' + state.prevOut + '!';
                } else {
                    outVal = 0;
                    reason = 'Matched default: Y = 4\'d0 (pure combinational).';
                }
                codeStr =
                    'always @(*) begin\n' +
                    '  case (op) // A=' + state.a + ', B=' + state.b + ', op=' + state.op + '\n' +
                    '    2\'d0: Y = A + B;\n' +
                    '    2\'d1: Y = A - B;\n' +
                    '    2\'d2: Y = (A << 1) + A; // + binds tighter than <<!\n' +
                    (state.omitDefault ? '    // WARNING: op=3 unhandled!\n' : '    default: Y = 4\'d0;\n') +
                    '  endcase\nend';
                ctrlHtml =
                    '<label class="coe-w-label">A<input type="number" min="0" max="15" value="' + state.a + '" class="coe-widget-input" style="width:62px;" data-v2-f="a" /></label>' +
                    '<label class="coe-w-label">B<input type="number" min="0" max="15" value="' + state.b + '" class="coe-widget-input" style="width:62px;" data-v2-f="b" /></label>' +
                    '<label class="coe-w-label">op<select class="coe-widget-select" data-v2-f="op">' +
                        [0,1,2,3].map(function (v) { return '<option value="' + v + '"' + (state.op === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') +
                    '</select></label>';
            }

            if (assigned) state.prevOut = outVal;

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.preset === 'mux' ? ' active' : '') + '" data-v2-pre="mux">4:1 MUX case</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.preset === 'penc' ? ' active' : '') + '" data-v2-pre="penc">Priority Encoder if/else</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.preset === 'alu' ? ' active' : '') + '" data-v2-pre="alu">ALU + Precedence</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.omitDefault ? ' active' : '') + '" data-v2-omit>' +
                        (state.omitDefault ? 'Omit else/default: ON (Bug)' : 'Omit else/default: OFF') + '</button>' +
                '</div>' +
                '<div class="coe-w-row">' + ctrlHtml + '</div>' +
                '<pre class="coe-w-pre coe-w-mono" style="margin-bottom:10px;">' + esc(codeStr) + '</pre>' +
                '<div class="coe-widget-output ' + (state.omitDefault ? 'is-err' : 'is-ok') + ' coe-w-mono">' +
                    (state.omitDefault ? '<strong>&#9888; INFERRED LATCH RISK</strong>' : '<strong>&#10003; Pure Combinational Logic</strong>') +
                    ' &mdash; Y = ' + outVal + ' (' + outVal.toString(2).padStart(4, '0') + ')<div style="margin-top:4px;">' + esc(reason) + '</div>' +
                '</div>';

            renderShell(el, title, 'Ch 10 · Behavioral & Latch', body);

            el.querySelectorAll('[data-v2-pre]').forEach(function (b) {
                b.addEventListener('click', function () { state.preset = b.getAttribute('data-v2-pre'); render(); });
            });
            var om = el.querySelector('[data-v2-omit]');
            if (om) om.addEventListener('click', function () { state.omitDefault = !state.omitDefault; render(); });
            el.querySelectorAll('[data-v2-f]').forEach(function (inp) {
                inp.addEventListener('change', function () {
                    var v = parseInt(inp.value, 10);
                    state[inp.getAttribute('data-v2-f')] = isNaN(v) ? 0 : Math.max(0, Math.min(15, v));
                    render();
                });
            });
            el.querySelectorAll('[data-v2-req]').forEach(function (b) {
                b.addEventListener('click', function () { state.req[parseInt(b.getAttribute('data-v2-req'), 10)] ^= 1; render(); });
            });
        }

        render();
    }

    /* ======================================================================
       11. SEQUENTIAL CIRCUITS: MEALY/MOORE FSM & TIMING / F_MAX (v11)
       ====================================================================== */
    function mountSeqFsmTimingSim(el, data) {
        var state = {
            tab: 'fsm',
            fsmType: 'mealy',
            curState: 'S0',
            x: 1,
            history: [],
            tCqMax: 2, tCqMin: 1, tCombMax: 5, tCombMin: 2, tSetup: 1.5, tHold: 1.0
        };
        var title = (data && data.title) || "Mealy vs. Moore '101' FSM & Timing / f_max Lab";

        function nextFsm(type, st, x) {
            if (type === 'mealy') {
                if (st === 'S0') return { next: x ? 'S1' : 'S0', y: 0 };
                if (st === 'S1') return { next: x ? 'S1' : 'S2', y: 0 };
                return { next: x ? 'S1' : 'S0', y: x ? 1 : 0 }; // S2
            } else {
                if (st === 'S0') return { next: x ? 'S1' : 'S0', y: 0 };
                if (st === 'S1') return { next: x ? 'S1' : 'S2', y: 0 };
                if (st === 'S2') return { next: x ? 'S3' : 'S0', y: 0 };
                return { next: x ? 'S1' : 'S2', y: 1 }; // S3
            }
        }

        function render() {
            var sub = '';
            if (state.tab === 'fsm') {
                var tr = nextFsm(state.fsmType, state.curState, state.x);
                var liveY = state.fsmType === 'mealy' ? tr.y : (state.curState === 'S3' ? 1 : 0);
                var nodes = state.fsmType === 'mealy'
                    ? [{ id: 'S0', cx: 80, cy: 100, lbl: 'S0' }, { id: 'S1', cx: 230, cy: 100, lbl: 'S1' }, { id: 'S2', cx: 380, cy: 100, lbl: 'S2' }]
                    : [{ id: 'S0', cx: 65, cy: 100, lbl: 'S0/0' }, { id: 'S1', cx: 185, cy: 100, lbl: 'S1/0' }, { id: 'S2', cx: 305, cy: 100, lbl: 'S2/0' }, { id: 'S3', cx: 425, cy: 100, lbl: 'S3/1' }];

                var svg = '<svg viewBox="0 0 500 180" class="coe-w-svg" style="min-width:440px;">' +
                    '<line x1="80" y1="100" x2="380" y2="100" stroke="var(--border-subtle)" stroke-width="2" />' +
                    nodes.map(function (nd) {
                        var isCur = nd.id === state.curState;
                        var isNxt = nd.id === tr.next;
                        return '<circle cx="' + nd.cx + '" cy="' + nd.cy + '" r="28" fill="' + (isCur ? 'var(--accent-primary)' : 'var(--bg-subtle)') +
                            '" stroke="' + (isNxt ? 'var(--status-ok)' : 'var(--border-strong)') + '" stroke-width="' + (isCur || isNxt ? 3 : 1.5) + '" />' +
                            '<text x="' + nd.cx + '" y="' + (nd.cy + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' +
                            (isCur ? 'var(--accent-fg)' : 'var(--text-primary)') + '">' + nd.lbl + '</text>';
                    }).join('') +
                    '<text x="250" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">' +
                        (state.fsmType === 'mealy' ? 'Mealy (3 states, Y depends on State & X)' : 'Moore (4 states, Y depends ONLY on State)') +
                    '</text>' +
                    '<text x="250" y="162" text-anchor="middle" font-size="12" fill="var(--text-secondary)">' +
                        'On X=' + state.x + ': ' + state.curState + ' &rarr; ' + tr.next + ' | Live Y=' + liveY +
                    '</text></svg>';

                sub =
                    '<div class="coe-widget-controls">' +
                        '<button type="button" class="coe-widget-btn' + (state.fsmType === 'mealy' ? ' active' : '') + '" data-sq-t="mealy">Mealy (3 States)</button>' +
                        '<button type="button" class="coe-widget-btn' + (state.fsmType === 'moore' ? ' active' : '') + '" data-sq-t="moore">Moore (4 States)</button>' +
                        '<button type="button" class="coe-w-bit' + (state.x ? ' is-1' : '') + '" data-sq-x>X=' + state.x + '</button>' +
                        '<button type="button" class="coe-widget-btn active" data-sq-step>Step Clock &uarr;</button>' +
                        '<button type="button" class="coe-widget-btn" data-sq-rst>Reset</button>' +
                    '</div>' +
                    '<div class="coe-w-scroll" style="margin-bottom:8px;">' + svg + '</div>' +
                    '<div class="coe-widget-output ' + (liveY ? 'is-ok' : '') + ' coe-w-mono" style="margin-bottom:8px;">' +
                        'State: <strong>' + state.curState + '</strong> | X=' + state.x + ' | Next: <strong>' + tr.next + '</strong> | Live Y=<strong>' + liveY + '</strong>' +
                    '</div>' +
                    (state.history.length
                        ? '<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono"><thead><tr><th>Cycle</th><th>Prev</th><th>X</th><th>Next</th><th>Y</th></tr></thead><tbody>' +
                          state.history.slice(-6).map(function (h, i) {
                              return '<tr class="' + (h.y ? 'coe-w-tr-ok' : '') + '"><td>' + (state.history.length - Math.min(6, state.history.length) + i + 1) + '</td><td>' + h.from + '</td><td>' + h.x + '</td><td>' + h.to + '</td><td><strong>' + h.y + '</strong></td></tr>';
                          }).join('') + '</tbody></table></div>'
                        : '');
            } else {
                var tMin = state.tCqMax + state.tCombMax + state.tSetup;
                var fMax = tMin > 0 ? (1000 / tMin).toFixed(2) : 'Inf';
                var holdMargin = (state.tCqMin + state.tCombMin) - state.tHold;
                var holdOk = holdMargin >= 0;

                sub =
                    '<div class="coe-w-grid">' +
                        '<label class="coe-w-box"><span class="coe-w-box-lbl">t_c-q,max (ns)</span><input type="number" step="0.5" min="0" value="' + state.tCqMax + '" class="coe-widget-input" data-sq-tm="tCqMax" style="width:100%;" /></label>' +
                        '<label class="coe-w-box"><span class="coe-w-box-lbl">t_comb,max (ns)</span><input type="number" step="0.5" min="0" value="' + state.tCombMax + '" class="coe-widget-input" data-sq-tm="tCombMax" style="width:100%;" /></label>' +
                        '<label class="coe-w-box"><span class="coe-w-box-lbl">t_setup (ns)</span><input type="number" step="0.5" min="0" value="' + state.tSetup + '" class="coe-widget-input" data-sq-tm="tSetup" style="width:100%;" /></label>' +
                        '<label class="coe-w-box"><span class="coe-w-box-lbl">t_c-q,min (ns)</span><input type="number" step="0.5" min="0" value="' + state.tCqMin + '" class="coe-widget-input" data-sq-tm="tCqMin" style="width:100%;" /></label>' +
                        '<label class="coe-w-box"><span class="coe-w-box-lbl">t_comb,min (ns)</span><input type="number" step="0.5" min="0" value="' + state.tCombMin + '" class="coe-widget-input" data-sq-tm="tCombMin" style="width:100%;" /></label>' +
                        '<label class="coe-w-box"><span class="coe-w-box-lbl">t_hold (ns)</span><input type="number" step="0.5" min="0" value="' + state.tHold + '" class="coe-widget-input" data-sq-tm="tHold" style="width:100%;" /></label>' +
                    '</div>' +
                    '<div class="coe-w-grid-2">' +
                        '<div class="coe-widget-output is-ok coe-w-mono"><strong>T_min = t_cq,max + t_comb,max + t_setup = ' + tMin.toFixed(2) + ' ns</strong><div>f_max = 1000 / T_min = <strong>' + fMax + ' MHz</strong> (note: t_hold is NOT in T_min!)</div></div>' +
                        '<div class="coe-widget-output ' + (holdOk ? 'is-ok' : 'is-err') + ' coe-w-mono"><strong>Hold Margin = (t_cq,min + t_comb,min) - t_hold = ' + holdMargin.toFixed(2) + ' ns</strong><div>' +
                            (holdOk ? 'HOLD CHECK PASS (&ge; 0)' : 'HOLD VIOLATION! Data changes too fast before t_hold completes.') + '</div></div>' +
                    '</div>';
            }

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'fsm' ? ' active' : '') + '" data-sq-tab="fsm">Mealy / Moore \'101\' FSM</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'timing' ? ' active' : '') + '" data-sq-tab="timing">Setup/Hold &amp; f_max</button>' +
                '</div>' + sub;

            renderShell(el, title, 'Ch 11 · FSM & Timing', body);

            el.querySelectorAll('[data-sq-tab]').forEach(function (b) {
                b.addEventListener('click', function () { state.tab = b.getAttribute('data-sq-tab'); render(); });
            });
            el.querySelectorAll('[data-sq-t]').forEach(function (b) {
                b.addEventListener('click', function () {
                    state.fsmType = b.getAttribute('data-sq-t');
                    state.curState = 'S0';
                    state.history = [];
                    render();
                });
            });
            var bx = el.querySelector('[data-sq-x]');
            if (bx) bx.addEventListener('click', function () { state.x ^= 1; render(); });
            var bstep = el.querySelector('[data-sq-step]');
            if (bstep) bstep.addEventListener('click', function () {
                var r = nextFsm(state.fsmType, state.curState, state.x);
                var yOut = state.fsmType === 'mealy' ? r.y : (r.next === 'S3' ? 1 : 0);
                state.history.push({ from: state.curState, x: state.x, to: r.next, y: yOut });
                state.curState = r.next;
                render();
            });
            var brst = el.querySelector('[data-sq-rst]');
            if (brst) brst.addEventListener('click', function () { state.curState = 'S0'; state.history = []; render(); });
            el.querySelectorAll('[data-sq-tm]').forEach(function (inp) {
                inp.addEventListener('input', function () {
                    var v = parseFloat(inp.value);
                    state[inp.getAttribute('data-sq-tm')] = isNaN(v) ? 0 : Math.max(0, v);
                    render();
                });
            });
        }

        render();
    }

    /* ======================================================================
       12. REGISTERS & MODULO-N COUNTERS STEPPER (v12)
       ====================================================================== */
    function mountRegisterCounterSim(el, data) {
        var state = {
            tab: 'shift',
            s1: 0, s0: 1, siR: 1, siL: 0, loadBits: [1, 0, 1, 0], q: [0, 1, 0, 1], clrN: 1,
            modN: 6, dirUp: true, en: true, cntSync: 0, cntAsync: 0, traceSync: ['0'], traceAsync: ['0']
        };
        var title = (data && data.title) || '4-Bit Universal Shift Register & Modulo-N Counter Stepper';

        function nextShiftD() {
            var mode = (state.s1 << 1) | state.s0;
            if (mode === 0) return state.q.slice();
            if (mode === 1) return [state.siR, state.q[0], state.q[1], state.q[2]]; // Shift Right (Q3<-siR)
            if (mode === 2) return [state.q[1], state.q[2], state.q[3], state.siL]; // Shift Left (Q0<-siL)
            return state.loadBits.slice();
        }

        function render() {
            var sub = '';
            if (state.tab === 'shift') {
                var dNext = state.clrN === 0 ? [0, 0, 0, 0] : nextShiftD();
                var modeNames = ['00: Hold', '01: Shift Right (Q3 &larr; SI_R)', '10: Shift Left (Q0 &larr; SI_L)', '11: Parallel Load'];
                var mIdx = (state.s1 << 1) | state.s0;

                sub =
                    '<div class="coe-widget-controls">' +
                        '<button type="button" class="coe-w-bit' + (state.s1 ? ' is-1' : '') + '" data-rc-s="1">S1=' + state.s1 + '</button>' +
                        '<button type="button" class="coe-w-bit' + (state.s0 ? ' is-1' : '') + '" data-rc-s="0">S0=' + state.s0 + '</button>' +
                        '<button type="button" class="coe-w-bit' + (state.siR ? ' is-1' : '') + '" data-rc-sir>SI_R=' + state.siR + '</button>' +
                        '<button type="button" class="coe-w-bit' + (state.siL ? ' is-1' : '') + '" data-rc-sil>SI_L=' + state.siL + '</button>' +
                        '<button type="button" class="coe-widget-btn' + (state.clrN === 0 ? ' active' : '') + '" data-rc-clrn>Async CLR_n=' + state.clrN + '</button>' +
                        '<button type="button" class="coe-widget-btn active" data-rc-clk>Clock &uarr;</button>' +
                    '</div>' +
                    '<div class="coe-w-row"><span class="coe-w-label">Parallel Load I3..I0:</span>' +
                        [0,1,2,3].map(function (i) {
                            return '<button type="button" class="coe-w-bit' + (state.loadBits[i] ? ' is-1' : '') + '" data-rc-ld="' + i + '">I' + (3 - i) + '=' + state.loadBits[i] + '</button>';
                        }).join('') +
                    '</div>' +
                    '<div class="coe-w-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));">' +
                        [0,1,2,3].map(function (i) {
                            return '<div class="coe-w-box" style="text-align:center;"><div class="coe-w-box-lbl">FF Q<sub>' + (3 - i) + '</sub></div>' +
                                '<div class="coe-w-box-val coe-w-mono" style="font-size:18px;">' + state.q[i] + '</div>' +
                                '<div class="coe-w-mono" style="font-size:11.5px;color:var(--text-muted);">next D=' + dNext[i] + '</div></div>';
                        }).join('') +
                    '</div>' +
                    '<div class="coe-widget-output coe-w-mono">Mode: ' + modeNames[mIdx] + (state.clrN === 0 ? ' (Async CLR_n=0 forces Q=0000 immediately!)' : '') + '</div>';
            } else {
                var n = state.modN;
                var syncTitle = state.dirUp
                    ? (n < 16 ? 'Synchronous Clear (Detects last valid ' + (n - 1) + ')' : 'Synchronous Wrap (4-bit max 15)')
                    : (n < 16 ? 'Synchronous Reload (Detects last valid 0)' : 'Synchronous Wrap (4-bit min 0)');
                var syncDesc = state.dirUp
                    ? (n < 16 ? 'Dwells in ' + (n - 1) + ' for 1 full cycle, clears to 0 on next CLK&uarr;.' : 'All 16 states valid; wraps 15 &rarr; 0 on next CLK&uarr;.')
                    : (n < 16 ? 'Dwells in 0 for 1 full cycle, reloads ' + (n - 1) + ' on next CLK&uarr;.' : 'All 16 states valid; wraps 0 &rarr; 15 on next CLK&uarr;.');
                var asyncTitle = state.dirUp
                    ? (n < 16 ? 'Asynchronous Clear (Detects first invalid ' + n + ')' : 'Natural 4-Bit Wrap (No invalid state)')
                    : (n < 16 ? 'Asynchronous Reload (Detects underflow 15 / F)' : 'Natural 4-Bit Wrap (No invalid state)');
                var asyncDesc = state.dirUp
                    ? (n < 16 ? 'Briefly hits ' + n + ' then instantaneously resets to 0!' : 'Mod-16 uses all states (0..15); wraps 15 &rarr; 0 on CLK&uarr;.')
                    : (n < 16 ? 'Briefly underflows 0 &rarr; 15 (1111) then instantaneously reloads ' + (n - 1) + '!' : 'Mod-16 uses all states (0..15); wraps 0 &rarr; 15 on CLK&uarr;.');
                sub =
                    '<div class="coe-widget-controls">' +
                        '<label class="coe-w-label">Modulus N<select class="coe-widget-select" data-rc-mod>' +
                            [6, 10, 12, 16].map(function (v) { return '<option value="' + v + '"' + (n === v ? ' selected' : '') + '>Mod-' + v + ' (0..' + (v - 1) + ')</option>'; }).join('') +
                        '</select></label>' +
                        '<button type="button" class="coe-widget-btn" data-rc-dir>' + (state.dirUp ? 'Direction: Up' : 'Direction: Down') + '</button>' +
                        '<button type="button" class="coe-widget-btn' + (state.en ? ' active' : '') + '" data-rc-en>EN=' + (state.en ? 1 : 0) + '</button>' +
                        '<button type="button" class="coe-widget-btn active" data-rc-cclk>Clock &uarr;</button>' +
                        '<button type="button" class="coe-widget-btn" data-rc-crst>Reset</button>' +
                    '</div>' +
                    '<div class="coe-w-grid-2">' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">' + syncTitle + '</div>' +
                            '<div class="coe-w-box-val coe-w-mono">' + state.cntSync + ' (' + state.cntSync.toString(2).padStart(4, '0') + ')</div>' +
                            '<div class="coe-w-sub" style="margin:4px 0 0;">' + syncDesc + '</div>' +
                            '<div class="coe-w-mono" style="font-size:11.5px;margin-top:4px;">Trace: ' + esc(state.traceSync.slice(-8).join(' → ')) + '</div></div>' +
                        '<div class="coe-w-box"><div class="coe-w-box-lbl">' + asyncTitle + '</div>' +
                            '<div class="coe-w-box-val coe-w-mono">' + state.cntAsync + ' (' + state.cntAsync.toString(2).padStart(4, '0') + ')</div>' +
                            '<div class="coe-w-sub" style="margin:4px 0 0;">' + asyncDesc + '</div>' +
                            '<div class="coe-w-mono" style="font-size:11.5px;margin-top:4px;">Trace: ' + esc(state.traceAsync.slice(-8).join(' → ')) + '</div></div>' +
                    '</div>';
            }

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'shift' ? ' active' : '') + '" data-rc-tab="shift">4-Bit Universal Shift Reg</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.tab === 'counter' ? ' active' : '') + '" data-rc-tab="counter">Modulo-N Counter</button>' +
                '</div>' + sub;

            renderShell(el, title, 'Ch 12 · Registers & Counters', body);

            el.querySelectorAll('[data-rc-tab]').forEach(function (b) {
                b.addEventListener('click', function () { state.tab = b.getAttribute('data-rc-tab'); render(); });
            });
            el.querySelectorAll('[data-rc-s]').forEach(function (b) {
                b.addEventListener('click', function () {
                    if (b.getAttribute('data-rc-s') === '1') state.s1 ^= 1; else state.s0 ^= 1;
                    render();
                });
            });
            var bsir = el.querySelector('[data-rc-sir]');
            if (bsir) bsir.addEventListener('click', function () { state.siR ^= 1; render(); });
            var bsil = el.querySelector('[data-rc-sil]');
            if (bsil) bsil.addEventListener('click', function () { state.siL ^= 1; render(); });
            var bclrn = el.querySelector('[data-rc-clrn]');
            if (bclrn) bclrn.addEventListener('click', function () {
                state.clrN ^= 1;
                if (state.clrN === 0) state.q = [0, 0, 0, 0];
                render();
            });
            var bclk = el.querySelector('[data-rc-clk]');
            if (bclk) bclk.addEventListener('click', function () {
                state.q = state.clrN === 0 ? [0, 0, 0, 0] : nextShiftD();
                render();
            });
            el.querySelectorAll('[data-rc-ld]').forEach(function (b) {
                b.addEventListener('click', function () { state.loadBits[parseInt(b.getAttribute('data-rc-ld'), 10)] ^= 1; render(); });
            });
            var smod = el.querySelector('[data-rc-mod]');
            if (smod) smod.addEventListener('change', function () {
                state.modN = parseInt(smod.value, 10);
                state.cntSync = 0; state.cntAsync = 0; state.traceSync = ['0']; state.traceAsync = ['0'];
                render();
            });
            var bdir = el.querySelector('[data-rc-dir]');
            if (bdir) bdir.addEventListener('click', function () { state.dirUp = !state.dirUp; render(); });
            var ben = el.querySelector('[data-rc-en]');
            if (ben) ben.addEventListener('click', function () { state.en = !state.en; render(); });
            var bcclk = el.querySelector('[data-rc-cclk]');
            if (bcclk) bcclk.addEventListener('click', function () {
                if (state.en) {
                    var n = state.modN;
                    if (state.dirUp) {
                        state.cntSync = (state.cntSync >= n - 1) ? 0 : (state.cntSync + 1);
                        state.traceSync.push(String(state.cntSync));
                        var rawNext = (state.cntAsync + 1) & 15;
                        if (rawNext === n && n < 16) {
                            state.cntAsync = 0;
                            state.traceAsync.push(n + '*→0');
                        } else {
                            state.cntAsync = rawNext % n;
                            state.traceAsync.push(String(state.cntAsync));
                        }
                    } else {
                        state.cntSync = (state.cntSync <= 0) ? (n - 1) : (state.cntSync - 1);
                        state.traceSync.push(String(state.cntSync));
                        if (state.cntAsync <= 0) {
                            state.cntAsync = n - 1;
                            state.traceAsync.push(n < 16 ? ('15*→' + state.cntAsync) : String(state.cntAsync));
                        } else {
                            state.cntAsync = state.cntAsync - 1;
                            state.traceAsync.push(String(state.cntAsync));
                        }
                    }
                }
                render();
            });
            var bcrst = el.querySelector('[data-rc-crst]');
            if (bcrst) bcrst.addEventListener('click', function () {
                state.cntSync = 0; state.cntAsync = 0; state.traceSync = ['0']; state.traceAsync = ['0']; render();
            });
        }

        render();
    }

    /* ======================================================================
       13. VERILOG PART 3 — <= VS = & SYNC VS ASYNC RESET TRACER (v13)
       ====================================================================== */
    function mountVerilog3SeqTracer(el, data) {
        var state = {
            mode: 'pipe',
            d: 1,
            rst: 0,
            clkCount: 0,
            nb: { q1: 0, q2: 0 },
            bl: { q1: 0, q2: 0 },
            swNb: { a: 1, b: 0 },
            swBl: { a: 1, b: 0 },
            syncQ: 1,
            asyncQ: 1,
            log: []
        };
        var title = (data && data.title) || 'Verilog Pt.3 Non-Blocking (<=) vs. Blocking (=) & Reset Tracer';

        function render() {
            var leftCode = '', rightCode = '', leftState = '', rightState = '', leftTitle = '', rightTitle = '';
            if (state.mode === 'pipe') {
                leftTitle = 'Non-Blocking (<=) — Correct 2-FF Pipeline';
                rightTitle = 'Blocking (=) — Buggy Collapse to 1 FF';
                leftCode = 'always @(posedge CLK) begin\n  Q1 <= D;\n  Q2 <= Q1; // reads OLD Q1\nend';
                rightCode = 'always @(posedge CLK) begin\n  Q1 = D;\n  Q2 = Q1;  // reads NEW Q1 (=D)!\nend';
                leftState = 'Q1=' + state.nb.q1 + ', Q2=' + state.nb.q2;
                rightState = 'Q1=' + state.bl.q1 + ', Q2=' + state.bl.q2;
            } else if (state.mode === 'swap') {
                leftTitle = 'Non-Blocking (<=) — Clean Swap';
                rightTitle = 'Blocking (=) — Destructive Overwrite';
                leftCode = 'always @(posedge CLK) begin\n  A <= B;\n  B <= A; // simultaneous\nend';
                rightCode = 'always @(posedge CLK) begin\n  A = B;\n  B = A;  // A lost, both become B!\nend';
                leftState = 'A=' + state.swNb.a + ', B=' + state.swNb.b;
                rightState = 'A=' + state.swBl.a + ', B=' + state.swBl.b;
            } else {
                leftTitle = 'Asynchronous Reset — Immediate Clear';
                rightTitle = 'Synchronous Reset — Waits for CLK ↑';
                leftCode = 'always @(posedge CLK, posedge Reset) begin\n  if (Reset) Q <= 1\'b0;\n  else       Q <= D;\nend';
                rightCode = 'always @(posedge CLK) begin\n  if (Reset) Q <= 1\'b0;\n  else       Q <= D;\nend';
                leftState = 'asyncQ=' + state.asyncQ;
                rightState = 'syncQ=' + state.syncQ;
            }

            var body =
                '<div class="coe-widget-controls">' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'pipe' ? ' active' : '') + '" data-v3-m="pipe">2-FF Pipeline</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'swap' ? ' active' : '') + '" data-v3-m="swap">Register Swap</button>' +
                    '<button type="button" class="coe-widget-btn' + (state.mode === 'reset' ? ' active' : '') + '" data-v3-m="reset">Sync vs Async Reset</button>' +
                    '<button type="button" class="coe-w-bit' + (state.d ? ' is-1' : '') + '" data-v3-d>D=' + state.d + '</button>' +
                    '<button type="button" class="coe-w-bit' + (state.rst ? ' is-1' : '') + '" data-v3-r>Reset=' + state.rst + '</button>' +
                    '<button type="button" class="coe-widget-btn active" data-v3-clk>Pulse CLK &uarr; (#' + state.clkCount + ')</button>' +
                    '<button type="button" class="coe-widget-btn" data-v3-rstsim>Reset Sim</button>' +
                '</div>' +
                '<div class="coe-w-grid-2">' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">' + esc(leftTitle) + '</div>' +
                        '<pre class="coe-w-pre coe-w-mono" style="margin:6px 0;">' + esc(leftCode) + '</pre>' +
                        '<div class="coe-widget-output is-ok coe-w-mono"><strong>' + esc(leftState) + '</strong></div></div>' +
                    '<div class="coe-w-box"><div class="coe-w-box-lbl">' + esc(rightTitle) + '</div>' +
                        '<pre class="coe-w-pre coe-w-mono" style="margin:6px 0;">' + esc(rightCode) + '</pre>' +
                        '<div class="coe-widget-output ' + (state.mode === 'reset' ? '' : 'is-err') + ' coe-w-mono"><strong>' + esc(rightState) + '</strong></div></div>' +
                '</div>' +
                '<div class="coe-w-box"><div class="coe-w-box-lbl">Event Trace Log</div><div class="coe-w-mono" style="font-size:12px;">' +
                    (state.log.slice(-5).map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') || '<div>Toggle Reset or click Pulse CLK ↑ to step simulation.</div>') +
                '</div></div>';

            renderShell(el, title, 'Ch 13 · <= vs = & Reset', body);

            el.querySelectorAll('[data-v3-m]').forEach(function (b) {
                b.addEventListener('click', function () { state.mode = b.getAttribute('data-v3-m'); render(); });
            });
            var bd = el.querySelector('[data-v3-d]');
            if (bd) bd.addEventListener('click', function () { state.d ^= 1; render(); });
            var br = el.querySelector('[data-v3-r]');
            if (br) br.addEventListener('click', function () {
                state.rst ^= 1;
                if (state.rst === 1) {
                    state.asyncQ = 0;
                    state.log.push('Reset=1 between clocks: asyncQ immediately cleared to 0; syncQ stays ' + state.syncQ + ' until CLK↑.');
                } else {
                    state.log.push('Reset=0 between clocks.');
                }
                render();
            });
            var bclk = el.querySelector('[data-v3-clk]');
            if (bclk) bclk.addEventListener('click', function () {
                state.clkCount++;
                if (state.mode === 'pipe') {
                    var oldQ1 = state.nb.q1;
                    state.nb = { q1: state.d, q2: oldQ1 };
                    state.bl.q1 = state.d;
                    state.bl.q2 = state.bl.q1;
                    state.log.push('CLK #' + state.clkCount + ' (D=' + state.d + '): NB=(Q1:' + state.nb.q1 + ', Q2:' + state.nb.q2 + ') | BL=(Q1:' + state.bl.q1 + ', Q2:' + state.bl.q2 + ')');
                } else if (state.mode === 'swap') {
                    var oa = state.swNb.a, ob = state.swNb.b;
                    state.swNb = { a: ob, b: oa };
                    state.swBl.a = state.swBl.b;
                    state.swBl.b = state.swBl.a;
                    state.log.push('CLK #' + state.clkCount + ': NB swapped -> (' + state.swNb.a + ',' + state.swNb.b + ') | BL overwrote -> (' + state.swBl.a + ',' + state.swBl.b + ')');
                } else {
                    state.asyncQ = state.rst ? 0 : state.d;
                    state.syncQ = state.rst ? 0 : state.d;
                    state.log.push('CLK #' + state.clkCount + ' (Reset=' + state.rst + ', D=' + state.d + '): asyncQ=' + state.asyncQ + ', syncQ=' + state.syncQ);
                }
                render();
            });
            var brst = el.querySelector('[data-v3-rstsim]');
            if (brst) brst.addEventListener('click', function () {
                state.clkCount = 0; state.rst = 0;
                state.nb = { q1: 0, q2: 0 }; state.bl = { q1: 0, q2: 0 };
                state.swNb = { a: 1, b: 0 }; state.swBl = { a: 1, b: 0 };
                state.syncQ = 1; state.asyncQ = 1; state.log = [];
                render();
            });
        }

        render();
    }

    /* ======================================================================
       REGISTRY & MOUNT ENGINE
       ====================================================================== */
    var registry = {
        'base-converter': mountBaseConverter,
        'boolean-evaluator': mountBooleanEvaluator,
        'canonical-builder': mountCanonicalBuilder,
        'gate-timing-sim': mountGateTimingSim,
        'kmap-solver': mountKMapSolver,
        'verilog1-tracer': mountVerilog1Tracer,
        'comb-7seg-lab': mountComb7SegLab,
        'arithmetic-rca-sim': mountArithmeticRcaSim,
        'msi-decoder-mux-sim': mountMsiDecoderMuxSim,
        'verilog2-behavioral-sim': mountVerilog2BehavioralSim,
        'seq-fsm-timing-sim': mountSeqFsmTimingSim,
        'register-counter-sim': mountRegisterCounterSim,
        'verilog3-seq-tracer': mountVerilog3SeqTracer
    };

    function mountInContainer(root) {
        if (typeof document === 'undefined' || !root) return 0;
        injectStyles();
        var targets = [];
        if (root.hasAttribute && root.hasAttribute('data-widget')) targets.push(root);
        if (root.querySelectorAll) {
            var found = root.querySelectorAll('[data-widget]');
            for (var i = 0; i < found.length; i++) targets.push(found[i]);
        }
        var count = 0;
        for (var j = 0; j < targets.length; j++) {
            var el = targets[j];
            if (el.getAttribute('data-mounted') === '1') continue;
            var id = el.getAttribute('data-widget');
            var fn = registry[id];
            el.setAttribute('data-mounted', '1');
            try {
                if (typeof fn === 'function') {
                    fn(el, el.dataset || {});
                    count++;
                } else {
                    renderShell(el, el.getAttribute('data-title') || 'Widget', 'Notice', '<div class="coe-widget-output">Unknown widget ID: ' + esc(id) + '</div>');
                }
            } catch (err) {
                renderShell(el, el.getAttribute('data-title') || 'Widget Error', 'Error', '<div class="coe-widget-output is-err">' + esc(err && err.message ? err.message : 'Initialization error') + '</div>');
            }
        }
        return count;
    }

    function mountAll() {
        if (typeof document === 'undefined') return 0;
        return mountInContainer(document);
    }

    global.COE202Widgets = {
        mountAll: mountAll,
        mountInContainer: mountInContainer,
        registry: registry,
        _helpers: {
            parseRationalInBase: parseRationalInBase,
            convertRationalToBase: convertRationalToBase,
            parseBooleanExpr: parseBooleanExpr,
            evalAst: evalAst,
            dualAst: dualAst,
            solveKMapExact: solveKMapExact,
            formatKMapTerm: formatKMapTerm
        }
    };

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', mountAll);
        } else {
            mountAll();
        }
    }
})(typeof window !== 'undefined' ? window : globalThis);
