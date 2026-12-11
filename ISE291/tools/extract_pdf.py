"""Draft-extract the ISE 291 final practice booklet into structured HTML.

Usage: python extract_pdf.py <booklet.pdf> <out_draft.json>

Each question gets: n, page, stem_html, choices_html[5], flags (math/table/figure).
Math, tables and figures are flagged for hand-written overrides (see build_bank.py).
"""
import html, json, re, sys
import pymupdf

LABEL_RE = re.compile(r'^([A-E])\.$')

def esc(t):
    return html.escape(t, quote=False)

def span_kind(s):
    f = s['font']
    if 'Mono' in f: return 'mono'
    if 'Math' in f: return 'math'
    if 'DejaVu' in f: return 'fig'
    if 'Bold' in f: return 'bold'
    if 'Italic' in f: return 'it'
    return 'rm'

def line_html(spans):
    out, cur, buf = [], None, ''
    def flush():
        nonlocal buf
        if not buf: return
        t = esc(buf)
        if cur == 'mono': t = f'<code>{t}</code>'
        elif cur == 'it': t = f'<em>{t}</em>'
        elif cur == 'bold': t = f'<strong>{t}</strong>'
        out.append(t); buf = ''
    prev_x1 = None
    for s in spans:
        if prev_x1 is not None and s['bbox'][0] - prev_x1 > 1.6 and not s['text'].startswith(' ') and not buf.endswith(' '):
            buf += ' '
        prev_x1 = s['bbox'][2]
        k = span_kind(s)
        if k == 'math': k = 'rm'
        if s['text'].strip() == '' and cur is not None:
            buf += s['text']; continue
        if k != cur:
            # keep the leading/trailing spaces outside the tag
            flush(); cur = k
        buf += s['text']
    flush()
    h = ''.join(out)
    for tag in ('code', 'em', 'strong'):
        h = re.sub(rf'<{tag}>(\s+)', rf'\1<{tag}>', h); h = re.sub(rf'(\s+)</{tag}>', rf'</{tag}>\1', h)
    return h

def main(pdf, out):
    doc = pymupdf.open(pdf)
    qs, cur, mode = {}, None, None
    topic = None
    for pno, page in enumerate(doc):
        if pno == 0: continue
        lines = []
        for b in page.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                sp = [s for s in l['spans'] if s['text']]
                if not sp: continue
                lines.append({'x': l['bbox'][0], 'y': l['bbox'][1], 'y1': l['bbox'][3], 'spans': sp})
        lines.sort(key=lambda l: (round(l['y']), l['x']))
        # merge spans on the same baseline (pymupdf may split one visual line)
        merged = []
        for l in lines:
            if merged and abs(merged[-1]['y'] - l['y']) < 2.5 and l['x'] > merged[-1]['x']:
                merged[-1]['spans'] += l['spans']; continue
            merged.append(l)
        for l in merged:
            text = ''.join(s['text'] for s in l['spans']).strip()
            kinds = {span_kind(s) for s in l['spans'] if s['text'].strip()}
            if l['y'] > 760 and re.fullmatch(r'\d+', text): continue      # page number
            if text.startswith('Answer Key'):
                cur = None; break
            if 'fig' in kinds:
                if cur: cur['flags'].add('figure')
                continue
            f0 = l['spans'][0]
            if f0['font'].startswith('LMRoman12-Bold') and text.startswith('Topic'):
                topic = text; cur = None; continue
            m = re.match(r'^Question (\d+)\.', text)
            if m and 'Bold' in f0['font']:
                n = int(m.group(1))
                rest = [dict(s) for s in l['spans']]
                # drop the bold "Question N." spans
                acc = ''
                while rest and len(acc.strip()) < len(m.group(0)):
                    acc += rest.pop(0)['text']
                cur = {'n': n, 'page': pno + 1, 'topic': topic, 'stem': [], 'choices': [], 'flags': set()}
                qs[n] = cur; mode = 'stem'
                cur['stem'].append({'x': l['x'], 'spans': rest, 'kinds': kinds})
                continue
            if cur is None: continue
            lab = LABEL_RE.match(f0['text'].strip())
            if lab and 'Bold' in f0['font'] and 'ABCDE'.index(lab.group(1)) == len(cur['choices']):
                rest = [x for x in l['spans'][1:]]
                while rest and not rest[0]['text'].strip(): rest.pop(0)
                rk = {span_kind(x) for x in rest if x['text'].strip()}
                cur['choices'].append([{'x': rest[0]['bbox'][0] if rest else l['x'], 'spans': rest, 'kinds': rk}]); mode = 'choice'; continue
            if f0['font'].startswith('LMRoman10-Bold') and not cur['choices'] == [] and len(cur['choices']) == 5 and text.startswith(('Questions on', 'Confusion', 'Distance', 'Ten-', 'Eight-', 'Cluster valid', 'Random forest')):
                cur = None; continue
            if 'math' in kinds: cur['flags'].add('math')
            target = cur['stem'] if mode == 'stem' else cur['choices'][-1]
            if len(cur['choices']) == 5 and l['x'] < 80 and not ({'mono'} >= kinds):
                # text after choice E at the left margin = shared context, not part of E
                cur['flags'].add('trailing'); cur = None; continue
            target.append({'x': l['x'], 'spans': l['spans'], 'kinds': kinds})
    res = []
    for n in sorted(qs):
        q = qs[n]
        res.append({'n': n, 'page': q['page'], 'topic': q['topic'], 'flags': sorted(q['flags']),
                    'stem': render_block(q['stem']), 'choices': [render_block(c) for c in q['choices']]})
    json.dump(res, open(out, 'w'), indent=1, ensure_ascii=False)
    print(len(res), 'questions;', [r['n'] for r in res if len(r['choices']) != 5], 'with !=5 choices')

def render_block(lines):
    """Prose lines -> one paragraph; runs of mono-only lines -> <pre> (indent from x)."""
    parts, para, code = [], [], []
    base_x = None
    def flush_para():
        if para:
            t = ' '.join(para)
            t = re.sub(r'(\w)- (\w)', r'\1\2', t)   # undo hyphenation at line breaks
            parts.append(t.strip()); para.clear()
    def flush_code():
        if code:
            if len(code) == 1 and not parts and not para:
                parts.append('<code>' + esc(code[0][1].strip()) + '</code>'); code.clear(); return
            x0 = min(x for x, _ in code)
            rows = []
            for x, t in code:
                ind = int(round((x - x0) / 5.25))
                rows.append(' ' * ind + t.strip())
            parts.append('<pre><code>' + esc('\n'.join(rows)) + '</code></pre>'); code.clear()
    for l in lines:
        txt = ''.join(s['text'] for s in l['spans'])
        if l['kinds'] and l['kinds'] <= {'mono'}:
            flush_para(); code.append((l['x'], txt))
        else:
            flush_code(); para.append(line_html(l['spans']).strip())
    flush_para(); flush_code()
    return ' '.join(p for p in parts if p)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
