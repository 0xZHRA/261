"""Build ENGL214/bank.js from the extracted source papers (tools/data/*.txt) and the solutions (tools/data/sol*.txt).

Run from the ENGL214 folder:  python tools/build_bank.py
Question files use a plain format: "Q: stem", optional "ID:", "GROUP:", a "[Passage]/[Letter]/[Outline]" box,
options "A. ..." to "D. ...", and "KEY:" (the key printed or highlighted in the source paper, when it has one).
Solution lines are "ID|ANSWER|TOPIC|explanation". Questions that appear in more than one paper are merged; the
merged question keeps every source in `alsoIn`, so each paper's official set still shows all of its questions.
"""
import difflib, html, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, 'data')

SOURCES = [  # term key, file, id prefix, label, original file
    ('T261', 'T261.txt', 'T261', 'T261 Official Final Exam Practice Paper', 'originals/01_T261_Official_Final_Exam_Practice_Paper.pdf'),
    ('T192', 'T192.txt', 'T192', 'T192 Official Sample Final Exam (Spring 2020)', 'originals/02_T192_Official_Sample_Final_Exam_Spring2020.pdf'),
    ('T251', 'T251.txt', 'T251', 'T251 Final Exam Practice', 'originals/03_T251_Final_Exam_Practice_50Q.pdf'),
    ('T202', 'T202.txt', 'T202', 'T202 Final Review: Kolin and Blackboard MCQs', 'originals/04_T202_Final_Review_Kolin_and_Blackboard_MCQs.pdf'),
    ('GR', 'GR.txt', 'GR', 'Grammar Review (Kolin, Parts A and B)', 'originals/05_Old_Final_MCQs_Kolin_Pages.pdf'),
    ('ABD', 'abdullah_q.txt', 'ABD', 'Final Exam Preparation (student-made)', 'originals/07_Abdullah_Final_Prep_Questions_201Q.pdf'),
    ('APA', 'apa_q.txt', 'APA', 'APA 7 Quiz', 'originals/08_APA_7_Quiz_50Q.pdf'),
]
KEY_KIND = {'T261': 'official key', 'T192': 'official key', 'T251': 'answer key', 'T202': 'review-sheet key', 'GR': 'marked answer'}

TOPICS = {1: 'Report Writing & Research', 2: 'APA Citation & Referencing', 3: 'Letters & Email',
          4: 'Résumés, Job Search & Interviews', 5: 'Oral Presentations', 6: 'Grammar, Style & Language'}
TOPIC_OF = {'R': 1, 'A': 2, 'L': 3, 'J': 4, 'P': 5, 'G': 6}
SECTIONS = [  # code, topic, title
    ('R1', 1, 'Planning, topics & titles'), ('R2', 1, 'Introduction, audience & recommendations'),
    ('R3', 1, 'Research, sources & evaluation'), ('R4', 1, 'Report parts, abstracts & layout'),
    ('A1', 2, 'In-text citations'), ('A2', 2, 'Reference list entries'),
    ('A3', 2, 'Quoting, paraphrasing & reporting verbs'), ('A4', 2, 'Source types, tables & figures'),
    ('L1', 3, 'Business letter format & parts'), ('L2', 3, 'Application & cover letters'),
    ('L3', 3, 'Email & netiquette'), ('L4', 3, 'Letter types & the you attitude'),
    ('J1', 4, 'Résumé content & format'), ('J2', 4, 'Job search, networking, references & interviews'),
    ('P1', 5, 'Planning, structure & hooks'), ('P2', 5, 'Delivery & body language'), ('P3', 5, 'Slides & visuals'),
    ('G1', 6, 'Fragments, run-ons & modifiers'), ('G2', 6, 'Agreement, verb forms & pronouns'),
    ('G3', 6, 'Transitions & connectors'), ('G4', 6, 'Punctuation, possessives & word choice'),
    ('G5', 6, 'Conciseness, unity & tone'),
]
RULES = {  # first matching regex wins (searched in stem + options + explanation); last entry is the default
    'R': [('R3', r'primary|secondary|TRAAP|bias|librar|call number|database|notecard|stacks|plateau|reliab|source is relevant|evaluat|\bcurrent\b|opinion'),
          ('R2', r'introduction|purpose statement|purpose|scope|parameter|audience|lay reader|recommendation|problem statement|background'),
          ('R1', r'title|narrow|writing process|planning|brainstorm|draft|recursive|steps|research for right|order'),
          ('R4', r'.')],
    'A': [('A3', r'quot|paraphras|plagiar|ellips|bracket|\bsic\b|emphasi|reporting|suggests|argues'),
          ('A4', r'kind of source|type of source|which type|are all which|source type|\btable\b|figure|graph|diagram|usually has a digital'),
          ('A1', r'in-text|parenthetical|narrative|personal communication|cited'),
          ('A2', r'reference|italic|sentence case|title case|DOI|URL|retrieved|volume|hanging'),
          ('A1', r'.')],
    'L': [('L3', r'e-?mail|netiquette|subject line|flaming|\bIMs?\b'),
          ('L2', r'application|cover letter|applying|opening paragraph|closing paragraph|body paragraph|\bjob\b|interview'),
          ('L4', r'inquiry|adjustment|special request|neutral|sales|you attitude|goodwill|complain'),
          ('L1', r'.')],
    'J': [('J2', r'network|interview|referee|reference|LinkedIn|social|job search|portfolio|weakness'), ('J1', r'.')],
    'P': [('P3', r'slide|PowerPoint|graphic|visual|GIF|realia'),
          ('P2', r'posture|gesture|eye contact|body language|read|vocal|voice|rapport|deliver|memoriz|impromptu|extempor|speech'),
          ('P1', r'.')],
    'G': [('G1', r'fragment|run-on|comma splice|dangling|modifier|misplaced|fused'),
          ('G5', r'redundan|repeat|wordi|unity|informal|sexist|concise|topic sentence'),
          ('G3', r'transition|signals|contrast|result|Consequently|However|Moreover|For instance|What.s more|time order|sequence|Despite|Because'),
          ('G2', r'singular|plural|agree|verb|base form|tense|pronoun|parallel|which|whose|refer'),
          ('G4', r'.')],
}

ALLOWED = re.compile(r'&lt;(/?)(u|sup|i|b|br|em|strong)&gt;')


def esc(t):
    t = html.unescape(t)
    t = html.escape(t, quote=False)
    t = ALLOWED.sub(r'<\1\2>', t)
    t = t.replace('&lt;br/&gt;', '<br/>')
    return re.sub(r'\*([^*\n]+)\*', r'<i>\1</i>', t)


def plain(h):
    return html.unescape(re.sub(r'<[^>]+>', '', h)).strip()


def parse(path, prefix):
    out, cur, inbox, n = [], None, False, 0
    for raw in open(os.path.join(DATA, path), encoding='utf-8-sig').read().splitlines():
        s = raw.rstrip()
        if not s.strip() or s.startswith('## '):
            if s.startswith('## SECTION:'):
                cur = None
            continue
        if s.startswith('Q:'):
            n += 1
            cur = {'id': f'{prefix}-{n}', 'stem': s[2:].strip(), 'box': [], 'opts': [], 'key': None, 'group': None, 'src': prefix}
            out.append(cur); inbox = False; continue
        if cur is None:
            continue
        if s.startswith('ID:'):
            cur['id'] = s[3:].strip(); continue
        if s.startswith('KEY:'):
            k = s[4:].strip(); cur['key'] = k if k in ('A', 'B', 'C', 'D') else None; continue
        if s.startswith('GROUP:'):
            cur['group'] = s[6:].strip(); continue
        m = re.match(r'^\s*([A-D])[.)]\s+(.*)$', s)
        if m and len(cur['opts']) < 4 and 'ABCD'[len(cur['opts'])] == m.group(1):
            cur['opts'].append(m.group(2)); inbox = False; continue
        if re.match(r'^\[(Letter|Outline|Passage)\]\s*$', s.strip()):
            inbox = True; continue
        if inbox:
            cur['box'].append(s.strip())
        else:
            cur['stem'] += '\n' + s.strip()
    return out


def norm(t):
    t = html.unescape(t).replace('dateline', 'date line')
    t = re.sub(r'<[^>]+>', ' ', t).lower()
    t = re.sub(r'\((?:p|pp)\.?[^)]*\)|\(k?\s?p?\.?\s?\d[^)]*\)', ' ', t)
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


# ---------------- per-question fixes of extraction noise (wording of the papers is kept) ----------------
STEM_FIX = {
    'T202-B1': 'Primary research includes using __________.',
    'T202-B12': 'In a progress report we need to include the <u>provisional</u> title of the report. The underlined word means:',
    'T202-B16': 'It is very important that a source should be <u>current</u>. The underlined word means:',
    'T202-B44': 'When a speaker reads out a written speech, the disadvantage is he loses <u>rapport</u> with the audience. The underlined word means:',
    'T202-B48': 'In the introduction of the oral presentation a "hook" to catch the audience\'s attention can be a piece of <u>realia</u>. The underlined word means:',
    'ABD-76': 'If a source is found on the Internet, the citation should include the words "__________" before the URL.',
    'T251-32': 'Review the letter of application above. Two of its parts are not labelled. Choose the correct label for the first unlabelled part (the block "Mr. Fahad Al-Qahtani ... Riyadh 11564, Saudi Arabia").',
    'T251-33': 'Review the letter of application above. Choose the correct label for the second unlabelled part ("Yours sincerely,").',
    'T251-49': 'What is the main problem in the paragraph above?',
    'T261-14': 'Which of the following is the most appropriate revision of the topic sentence (Sentence 1)?',
    'T261-17': 'The student has found the following evidence, which could support the claim in Sentence 5. Which is the most appropriate paraphrase to complete the sentence?',
}
OPT_FIX = {'T251-23': ['11-3', '11,3', '11(3)', '<i>11</i>(3)']}
BOX_DROP = re.compile(r'^(Report Writing \d.*|Delivering Formal Presentations|Job Skills|Vocabulary and Grammar|Read the paragraph below.*)$')
JOIN_BOX = {'T251-9', 'T251-18', 'T251-19', 'T251-41', 'T251-42', 'T251-43', 'T251-44', 'T251-46', 'T251-40'}

T261_TABLE = ('<div class="engl-box"><p><b>[A]</b> Tab. 1</p><p><b>[B]</b> <i>Weekly Sports Participation Among University Students by Region, 2025</i></p>'
              '<table class="engl-table"><tr><th>Region</th><th>Male (%)</th><th>Female (%)</th></tr>'
              '<tr><td>Central</td><td>62</td><td>48</td></tr><tr><td>Eastern</td><td>58</td><td>44</td></tr><tr><td>Western</td><td>55</td><td>41</td></tr></table>'
              '<p><b>[C]</b> <i>Note.</i> <b>[D]</b> From Al-Ghamdi (2025, p. 19).</p></div>')

LEBANON = ('<p>A student is writing their first draft of a report on the problem of Lebanon\'s solid waste crisis. Read the second paragraph of the problem section and answer questions 14–20.</p>'
           '<p class="engl-passage">(1) Recycling is another major factor in the waste problem in Lebanon. (2) According to Bardus and Massoud (2022, para. 5), only 8% of recyclable material is recycled per year in Lebanon. '
           '(3) This means that a vast majority of waste that could be recycled ends up in landfills. (4) Landfill fires also release toxic smoke, which affects the health of people living near them. '
           '(5) A major reason for this is that, unlike in many other countries, Lebanon does not encourage recycling by providing households with separate bins for recycling. '
           '(6) In addition, collection fees are standardized and uniform, meaning that they are not based on the volume of trash disposed. '
           '(7) As a result, there is little incentive for people to bother separating their waste, and so most household waste is disposed of in one bag and thrown into community dumpsters for collection. '
           '(8) Mixing recyclable materials with regular trash make the process of recycling at management plants more costly and time-consuming.</p>')
T251_LETTER = ('<p>Review the following letter of application (questions 32–35).</p><div class="engl-letter">'
               '<p><b>Heading:</b> Ali Al-Mansour<br/>Jubail, KSA | +966 5554 3289 | a.manso9@gmail.com</p>'
               '<p><b>Date line:</b> March 8, 2024</p>'
               '<p>Mr. Fahad Al-Qahtani<br/>Recruitment Manager, SABIC<br/>Industrial Area, Building 21<br/>Riyadh 11564, Saudi Arabia</p>'
               '<p><b>Salutation:</b> Hi Al-Qahtani,</p>'
               '<p><b>Opening paragraph:</b><br/>I am writing to apply for the Mechanical Engineering internship advertised on the SABIC careers portal on February 20, 2024. I am currently pursuing a BSc in Mechanical Engineering at King Fahd University of Petroleum and Minerals.</p>'
               '<p><b>Body:</b><br/>As a final-year student, I have developed a strong foundation in thermodynamics, materials science, and fluid mechanics. I am proficient in using AutoCAD and SolidWorks to design and test mechanical systems. I also have extensive team leadership and problem-solving skills. For these reasons, I believe I am a suitable candidate for this position.</p>'
               '<p><b>Closing paragraph:</b><br/>Please find my résumé attached for further details about my academic background and experience. Thank you for considering my application, and I look forward to the opportunity to discuss this internship in an interview.</p>'
               '<p>Yours sincerely,<br/><b>Signature:</b> Ali Al-Mansour<br/><b>Name:</b> Ali Al-Mansour</p></div>')
T251_PARA = ('<p>Read the paragraph below and use it to answer questions 49 and 50.</p><p class="engl-passage">People will only drive safely if they are forced to, and one way to ensure people behave responsibly in their cars is to monitor them with cameras and issue fines for inappropriate driving. '
             'This means that there should be a sufficient number of speed cameras relative to the population, yet this is not always the case. '
             '<u>(1) For example</u>, while there are 15 million people living in this country, it is estimated that there are only 2,000 speed cameras in active use (Hendry, 2021). '
             '<u>(2) In contrast</u>, Scotland has a population of just over 5 million people but has 1,500 speed cameras (Strachan, 2020). '
             '<u>(3) Therefore</u>, this might explain why Scotland has one of the lowest rates of driving-related deaths in the world, and our rate is six times higher. '
             '<u>(4) However</u>, in order to protect the safety of all road users in this country and address this problem effectively, we should follow Scotland\'s example.</p>')
GROUPS = {  # group key: (title, context html, member ids)
    'T261-LEB': ('T261 Questions 14–20: draft paragraph on Lebanon\'s solid waste crisis', LEBANON, ['T261-%d' % i for i in range(14, 21)]),
    'T251-LET': ('T251 Questions 32–35: letter of application', T251_LETTER, ['T251-%d' % i for i in range(32, 36)]),
    'T251-PAR': ('T251 Questions 49–50: paragraph on speed cameras', T251_PARA, ['T251-49', 'T251-50']),
    'ABD-LET': ('Application letter (four questions)', None, ['ABD-167', 'ABD-168', 'ABD-169', 'ABD-170']),
}


def number_of(qid):
    p, n = qid.split('-', 1)
    if p == 'T202':
        return ('T202 Kolin Q' if n[0] == 'K' else 'T202 Blackboard Q') + n[1:]
    if p == 'GR':
        return 'Grammar ' + n[0] + n[1:]
    return {'ABD': 'Prep Q', 'APA': 'APA Quiz Q'}.get(p, p + ' Q') + n


def classify(t, text):
    for code, rx in RULES[t]:
        if re.search(rx, text, re.I):
            return code
    return RULES[t][-1][0]


def main():
    sols = {}
    for f in sorted(os.listdir(DATA)):
        if f.startswith('sol'):
            for line in open(os.path.join(DATA, f), encoding='utf-8'):
                if line.strip() and not line.startswith('#'):
                    qid, ans, top, ex = line.rstrip('\n').split('|', 3)
                    assert qid not in sols, qid
                    sols[qid] = (ans, top, ex)

    allq, set_members = [], {}
    for term, fname, prefix, label, _ in SOURCES:
        qs = parse(fname, prefix)
        set_members[term] = []
        for i, q in enumerate(qs):
            q['term'] = term; q['order'] = i + 1
            assert len(q['opts']) in (3, 4), (q['id'], q['opts'])
        allq += qs

    # merge questions that appear in more than one paper (same stem and same option set)
    uniq = []
    for q in allq:
        fp = norm(q['stem'] + ' ' + ' '.join(q['box'])) + ' || ' + ' | '.join(sorted(norm(o) for o in q['opts']))
        q['fp'] = fp
        hit = None
        for u in uniq:
            if abs(len(u['fp']) - len(fp)) > 0.15 * len(fp):
                continue
            if sorted(norm(o) for o in u['opts']) != sorted(norm(o) for o in q['opts']):
                if difflib.SequenceMatcher(None, u['fp'], fp).ratio() < 0.93:
                    continue
            elif difflib.SequenceMatcher(None, norm(u['stem']), norm(q['stem'])).ratio() < 0.75:
                continue
            hit = u; break
        if hit:
            hit['dups'].append(q)
        else:
            q['dups'] = []
            uniq.append(q)

    missing = [u['id'] for u in uniq if u['id'] not in sols]
    assert not missing, f'no solution for {missing}'
    extra = set(sols) - {u['id'] for u in uniq}
    assert not extra, f'solutions for unknown ids {extra}'

    sec_title = {c: t for c, _, t in SECTIONS}
    group_of = {m: k for k, (_, _, ms) in GROUPS.items() for m in ms}
    out, disagreements = [], []
    for order, u in enumerate(uniq, 1):
        qid = u['id']
        ans, tcode, ex = sols[qid]
        opts = OPT_FIX.get(qid) or [esc(o) for o in u['opts']]
        assert ans in 'ABCD'[:len(opts)], qid
        stem = STEM_FIX.get(qid) or esc(u['stem']).replace('\n', '<br/>')
        box = [b for b in u['box'] if not BOX_DROP.match(b)]
        context = None
        if qid in group_of:
            gk = group_of[qid]
            context = GROUPS[gk][1]
            box = [] if qid != 'T261-17' and qid != 'T261-20' else box
            if gk == 'ABD-LET':
                if qid == 'ABD-167':
                    GROUPS[gk] = (GROUPS[gk][0], '<div class="engl-letter">' + ''.join(f'<p>{esc(b)}</p>' for b in u['box']) + '</div>', GROUPS[gk][2])
                context = GROUPS[gk][1]; box = []
        if qid == 'T261-13':
            qhtml = f'<p>{stem}</p>' + T261_TABLE
        else:
            qhtml = f'<p>{stem}</p>'
            if box:
                sep = ' ' if qid in JOIN_BOX else '<br/>'
                cls = 'engl-box engl-box--pre' if qid == 'T251-25' else 'engl-box'
                qhtml += f'<div class="{cls}">' + sep.join(esc(b) for b in box) + '</div>'
        topic = TOPIC_OF[tcode]
        text = plain(stem) + ' ' + ' '.join(plain(o) for o in opts) + ' ' + ex
        sec = classify(tcode, text)
        ans_text = opts['ABCD'.index(ans)]

        # compare with every key printed in the source papers (map letters through option text for merged copies)
        notes, sources = [], [u] + u['dups']
        for s in sources:
            if not s['key']:
                continue
            k_text = norm(s['opts']['ABCD'.index(s['key'])])
            if k_text != norm(plain(ans_text)):
                kind = KEY_KIND.get(s['term'], 'key')
                notes.append(f'The {kind} of {number_of(s["id"])} marks ({s["key"].lower()}) {esc(s["opts"]["ABCD".index(s["key"])])}.')
                disagreements.append((s['id'], s['key'], qid, ans))
        keyed = [s for s in sources if s['key']]
        if keyed and not notes:
            agree = 'Matches the ' + ', '.join(sorted({KEY_KIND.get(s['term'], 'key') for s in keyed})) + ' of the source paper' + ('s' if len(keyed) > 1 else '') + '.'
        else:
            agree = ''
        also = [number_of(s['id']) for s in u['dups']]
        walk = ['<div class="ise-walk">', '<div class="ise-walk-title">Explanation</div>',
                f'<p class="ise-walk-idea"><strong>Answer ({ans.lower()}).</strong> {ex}</p>']
        if notes:
            walk.append('<p class="ise-walk-tip"><strong>Source key differs.</strong> ' + ' '.join(notes) +
                        ' The answer above follows the course rules explained here.</p>')
        elif agree:
            walk.append(f'<p class="ise-walk-tip"><strong>Checked.</strong> {agree}</p>')
        if also:
            walk.append('<p class="ise-walk-also">Also appears as: ' + ', '.join(also) + '.</p>')
        walk.append('</div>')

        q = {
            'id': 'engl_' + qid.lower().replace('-', '_'), 'term': u['term'],
            'source': dict((s[0], s[3]) for s in SOURCES)[u['term']],
            'examOrder': order, 'number': number_of(qid), 'type': 'mcq',
            'section': sec, 'topicId': topic, 'topicTitle': f'Topic {topic} – {TOPICS[topic]}', 'sectionTitle': sec_title[sec],
            'topic': TOPICS[topic], 'conceptIds': [sec + '-c1'],
            'question': qhtml, 'choices': opts, 'correct_answer': ans,
            'solution': f'<p class="m2-key-ans"><strong>Answer:</strong> ({ans.lower()}) {ans_text}</p>',
            'explanation': ''.join(walk),
            'answerText': f'({ans.lower()}) ' + plain(ans_text),
            'sets': {s['term']: s['order'] for s in sources},
        }
        if qid in group_of:
            q['qGroup'] = group_of[qid]; q['qGroupTitle'] = GROUPS[group_of[qid]][0]; q['context'] = context
        out.append(q)

    for q in out:
        for t in q['sets']:
            set_members[t].append(q['id'])
    sec_count = {}
    for q in out:
        sec_count[q['section']] = sec_count.get(q['section'], 0) + 1
    bank = {
        'version': 'engl214_final_bank_v1', 'title': 'ENGL 214 Final Exam Bank',
        'source': 'originals/01_T261_Official_Final_Exam_Practice_Paper.pdf',
        'terms': [s[0] for s in SOURCES],
        'termLabels': {s[0]: s[3] for s in SOURCES},
        'termCounts': {t: len(v) for t, v in set_members.items()},
        'sourceFiles': {s[0]: s[4] for s in SOURCES},
        'topics': {str(k): v for k, v in TOPICS.items()},
        'sections': [{'sec': c, 'ch': f'T{t}', 'title': ti} for c, t, ti in SECTIONS if sec_count.get(c)],
        'concepts': [{'id': c + '-c1', 'sec': c, 'label': ti, 'count': sec_count[c]} for c, t, ti in SECTIONS if sec_count.get(c)],
        'count': len(out), 'all_questions': out,
    }
    with open(os.path.join(HERE, '..', 'bank.js'), 'w', encoding='utf-8') as f:
        f.write('/* generated by tools/build_bank.py from tools/data; do not edit by hand */\n')
        f.write('window.ISE_BANK = ' + json.dumps(bank, ensure_ascii=False) + ';\n')
    print('questions in papers:', len(allq), '| unique:', len(out))
    print('per set:', bank['termCounts'])
    print('per section:', sec_count)
    print('my answer differs from a source key:', len(disagreements))
    for d in disagreements:
        print('  ', d)


if __name__ == '__main__':
    main()
