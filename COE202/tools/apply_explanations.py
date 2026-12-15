#!/usr/bin/env python3
"""Attach beginner-friendly explanations to COE202 bank questions.

Source files: COE202/tools/explanations/T*.md, written in a small markup:

  @@ <question id>          start a new entry
  # Heading                 section heading
  ## 3 | Step title         numbered step (blocks below it go inside the step)
  - ok (b) text             a correct choice   (- no (a) text = a wrong choice)
  - text                    a plain bullet
  | a | b |                 table rows (first row is the header)
  ! text                    "Common trap" box (runs to the next blank line)
  ? text                    "Note on the official key" box
  > text                    "Remember" callout
  [img figures/...png]      figure
  ```                       fenced code block (escaped)
  anything else             a paragraph (lines are joined until a blank line)

Inline: **bold**, `code`. Math ($...$, $$...$$) and raw HTML pass through.

The result is written to the `explanation` field of each question in both
course_bank.json and course_bank.js. The official `solution` is left alone.
"""
import html
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(HERE, 'explanations')


def inline(s):
    keep = []

    def stash(m):
        t = m.group(0)
        if t.startswith('`'):
            t = '<code>' + html.escape(t[1:-1], quote=False) + '</code>'
        keep.append(t)
        return '\x00%d\x00' % (len(keep) - 1)

    s = re.sub(r'`[^`]+`|\$\$.+?\$\$|\$[^$]+\$', stash, s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', s)
    return re.sub(r'\x00(\d+)\x00', lambda m: keep[int(m.group(1))], s)


def table(rows):
    cells = [[c.strip() for c in r.strip().strip('|').split('|')] for r in rows]
    cells = [r for r in cells if not all(re.fullmatch(r':?-{2,}:?', c) for c in r)]
    head, body = cells[0], cells[1:]
    h = '<table class="xp-t"><thead><tr>' + ''.join('<th>' + inline(c) + '</th>' for c in head) + '</tr></thead><tbody>'
    for r in body:
        h += '<tr>' + ''.join('<td>' + inline(c) + '</td>' for c in r) + '</tr>'
    return h + '</tbody></table>'


def render(text):
    lines = text.split('\n')
    out, i, n = [], 0, len(lines)
    step_open = False

    def close_step():
        nonlocal step_open
        if step_open:
            out.append('</div></div>')
            step_open = False

    while i < n:
        ln = lines[i]
        s = ln.strip()
        if not s:
            i += 1
            continue
        if s.startswith('```'):
            buf = []
            i += 1
            while i < n and not lines[i].strip().startswith('```'):
                buf.append(lines[i])
                i += 1
            i += 1
            out.append('<pre class="xp-code"><code>' + html.escape('\n'.join(buf), quote=False) + '</code></pre>')
            continue
        m = re.match(r'^##\s*(\d+)\s*\|\s*(.+)$', s)
        if m:
            close_step()
            out.append('<div class="solution-step"><div class="step-header"><span class="step-num">' + m.group(1) +
                       '</span><span class="step-title">' + inline(m.group(2)) + '</span></div><div class="step-body">')
            step_open = True
            i += 1
            continue
        if s.startswith('# '):
            close_step()
            out.append('<h4 class="xp-h">' + inline(s[2:]) + '</h4>')
            i += 1
            continue
        m = re.match(r'^\[img\s+(\S+)\]$', s)
        if m:
            out.append('<figure class="m2-fig xp-fig"><img src="' + m.group(1) + '" alt="" style="max-width:100%;height:auto"></figure>')
            i += 1
            continue
        if s.startswith('|'):
            buf = []
            while i < n and lines[i].strip().startswith('|'):
                buf.append(lines[i])
                i += 1
            out.append(table(buf))
            continue
        if s.startswith('- '):
            items = []
            while i < n and (lines[i].strip().startswith('- ') or (lines[i].startswith('  ') and lines[i].strip() and items)):
                t = lines[i].strip()
                if t.startswith('- '):
                    items.append(t[2:])
                else:
                    items[-1] += ' ' + t
                i += 1
            choice = any(re.match(r'^(ok|no)\s', it) for it in items)
            lis = []
            for it in items:
                m = re.match(r'^(ok|no)\s+(.*)$', it)
                if m:
                    mark = '✓' if m.group(1) == 'ok' else '✗'
                    lis.append('<li class="' + m.group(1) + '"><span class="xp-mk">' + mark + '</span><div>' + inline(m.group(2)) + '</div></li>')
                else:
                    lis.append('<li>' + inline(it) + '</li>')
            out.append('<ul class="' + ('xp-opts' if choice else 'xp-list') + '">' + ''.join(lis) + '</ul>')
            continue
        if s[:2] in ('! ', '? ', '> '):
            kind = s[0]
            buf = [s[2:]]
            i += 1
            while i < n and lines[i].strip():
                t = lines[i].strip()
                if t[:2] == kind + ' ':
                    t = t[2:]
                buf.append(t)
                i += 1
            body = ' '.join(buf)
            if kind == '!':
                out.append('<div class="trap-box"><strong>Common trap.</strong> ' + inline(body) + '</div>')
            elif kind == '?':
                out.append('<div class="xp-key"><span class="lbl">Note on the official key</span>' + inline(body) + '</div>')
            else:
                out.append('<div class="callout hue xp-take"><span class="lbl">Remember</span>' + inline(body) + '</div>')
            continue
        buf = [s]
        i += 1
        if s.startswith('$$') and s.endswith('$$') and len(s) > 4:
            out.append('<div class="xp-math">' + s + '</div>')
            continue
        while i < n and lines[i].strip() and not re.match(r'^(#|- |\||! |\? |> |```|\[img |\$\$)', lines[i].strip()):
            buf.append(lines[i].strip())
            i += 1
        para = ' '.join(buf)
        if para.startswith('$$') and para.endswith('$$'):
            out.append('<div class="xp-math">' + para + '</div>')
        else:
            out.append('<p>' + inline(para) + '</p>')
    close_step()
    return '<div class="xp"><div class="xp-tag">Full explanation</div>' + ''.join(out) + '</div>'


def load_entries():
    entries = {}
    for fn in sorted(os.listdir(SRC)):
        if not fn.endswith('.md'):
            continue
        text = open(os.path.join(SRC, fn), encoding='utf-8').read()
        for chunk in re.split(r'^@@\s*', text, flags=re.M)[1:]:
            qid, _, body = chunk.partition('\n')
            qid = qid.strip()
            if qid in entries:
                sys.exit('duplicate entry ' + qid)
            entries[qid] = render(body)
    return entries


# Questions where the printed official key disagrees with a full trace of the
# circuit. The bank grades the traced answer; the printed key is kept in
# officialKey and shown under the corrected answer. Reasons are in the
# explanation's "Note on the official key".
CORRECTIONS = {
    't242_q1_01': ('B', '(b) X = 1, Y = 1 and Z = 0', 'b. X = 1, Y = 1 and Z = 0', 'd'),
    't242_q1_02': ('A', '(a) Q3Q2Q1Q0 = 0000', 'a. Q<sub>3</sub>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub> = 0000', 'c'),
    't242_q1_08': ('E', '(e) None of the above (about 13.33 MHz)', 'e. None of the above (80 / 6 &asymp; 13.33 MHz)', 'c'),
}


def apply_corrections(q):
    fix = CORRECTIONS.get(q['id'])
    if not fix:
        return
    letter, text, html_ans, printed = fix
    if 'officialKey' not in q:
        q['officialKey'] = {'correct_answer': q['correct_answer'], 'answerText': q.get('answerText', ''), 'solution': q['solution']}
    q['correct_answer'] = letter
    q['answerText'] = text
    q['solution'] = ('<p class="m2-key-ans"><strong>Corrected answer:</strong> ' + html_ans + '</p>'
                     '<p class="xp-printed">The printed official key says (' + printed + '). Tracing the circuit gives ('
                     + letter.lower() + '), so this bank grades (' + letter.lower() + '). The note in the explanation below shows why.</p>')


def main():
    entries = load_entries()
    jpath = os.path.join(ROOT, 'course_bank.json')
    data = json.load(open(jpath, encoding='utf-8'))
    ids = {q['id'] for q in data['all_questions']}
    missing = sorted(set(entries) - ids)
    if missing:
        sys.exit('unknown ids: ' + ', '.join(missing))
    for q in data['all_questions']:
        apply_corrections(q)
        if q['id'] in entries:
            q['explanation'] = entries[q['id']]
    with open(jpath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    jspath = os.path.join(ROOT, 'course_bank.js')
    with open(jspath, 'w', encoding='utf-8') as f:
        f.write("window.COURSE_BANK_VERSION = '" + data['version'] + "';\n")
        f.write('window.COURSE_BANK = ' + json.dumps(data['all_questions'], indent=2, ensure_ascii=False) + ';\n')
    print('applied', len(entries), 'explanations')


if __name__ == '__main__':
    main()
