/* =====================================================================
   Term 261 · courses.js
   Course registry and data adapters. Every bank is loaded from its
   existing data file and normalised into one question shape:
   { id, n, src, srcKey, sec, secTitle, topicKey, topicTitle, tag, html,
     ctx, ctxTitle, group, choices[], answer, format, keyText, solution,
     explanation, intuition, ref, figure, points, tags[] }
   ===================================================================== */
(function () {
    'use strict';
    var A = window.A;

    function fixSrc(html, dir) {
        if (!html) return '';
        return String(html).replace(/(<img[^>]+src=")(?!https?:|data:|\/)([^"]+)"/g, function (m, a, b) { return a + dir + b + '"'; });
    }
    function letter(v) { var s = String(v || '').trim().toUpperCase(); return /^[A-H]$/.test(s) ? s : ''; }
    function stripQPrefix(html) { return String(html || '').replace(/^(\s*<p>)?\s*\d+\.\s+(?=<strong>\[)/, '$1'); }

    /* ---------- ISE 291 and ENGL 214 share the same bank format ---------- */
    function iseLike(bank, dir, opts) {
        var secs = {}; (bank.sections || []).forEach(function (s) { secs[s.sec] = s; });
        var topics = bank.topics || {};
        var termLabels = bank.termLabels || {};
        return bank.all_questions.map(function (q) {
            var s = secs[q.section] || {};
            var tId = String(q.topicId != null ? q.topicId : (s.ch || ''));
            var tTitle = topics[tId] ? (opts.topicPrefix || 'Topic ') + tId + ' · ' + topics[tId] : (q.topicTitle || tId);
            var choices = (q.choices || []).map(function (c) { return fixSrc(c, dir); });
            return {
                id: q.id, n: opts.num ? opts.num(q) : String(q.number || ''), src: termLabels[q.term] || q.source || q.term, srcKey: q.term,
                sec: q.section, secTitle: s.title ? s.title.replace(/^\d+(\.\d+)*\s+/, '') : (q.sectionTitle || q.section),
                topicKey: tId, topicTitle: tTitle, tag: q.topic && q.topic !== q.sectionTitle ? q.topic : '',
                html: fixSrc(q.question, dir), ctx: q.context ? fixSrc(q.context, dir) : '', ctxTitle: q.qGroupTitle || '', group: q.qGroup || '',
                choices: choices, answer: letter(q.correct_answer), format: choices.length ? 'mcq' : 'written',
                keyText: choices.length ? '' : (q.answerText || ''), solution: fixSrc(q.solution, dir), explanation: fixSrc(q.explanation, dir),
                order: q.examOrder || 0, tags: []
            };
        });
    }

    /* ---------- COE 202 ---------- */
    function coe(bank, dir) {
        var titleCount = {};
        bank.forEach(function (q) { var k = q.section + '|' + q.topicTitle; titleCount[k] = (titleCount[k] || 0) + 1; });
        var best = {};
        Object.keys(titleCount).forEach(function (k) { var p = k.split('|'); if (!best[p[0]] || titleCount[k] > titleCount[p[0] + '|' + best[p[0]]]) best[p[0]] = p[1]; });
        return bank.map(function (q) {
            var choices = (q.choices || []).map(function (c) { return fixSrc(c, dir); });
            var title = (best[q.section] || q.topicTitle || '').replace(/^Ch\d+\s*/, '');
            var mcq = q.type === 'mcq' && choices.length;
            return {
                id: q.id, n: q.number, src: q.source || q.term, srcKey: q.term, sec: q.section, secTitle: title,
                topicKey: q.section, topicTitle: 'Chapter ' + String(q.section).replace(/^Ch0?/, '') + ' · ' + title, tag: q.topic || '',
                html: fixSrc(stripQPrefix(q.question), dir), ctx: '', ctxTitle: '', group: q.qGroupTitle || '',
                choices: mcq ? choices : [], answer: mcq ? letter(q.correct_answer) : '', format: mcq ? 'mcq' : 'written',
                keyText: mcq ? '' : (q.answerText || ''), solution: fixSrc(q.solution, dir), explanation: fixSrc(q.explanation || '', dir), points: q.points,
                boxH: q.answerBoxHeight, order: q.examOrder || 0, tags: []
            };
        });
    }

    /* ---------- MATH 201 ---------- */
    var MATH_SECS = {
        '11.5': 'Lines and Planes in Space', '11.6': 'Surfaces in Space', '13.1': 'Functions of Several Variables', '13.2': 'Limits and Continuity',
        '13.3': 'Partial Derivatives', '13.4': 'Differentials', '13.5': 'Chain Rules for Functions of Several Variables', '13.6': 'Directional Derivatives and Gradients',
        '11.7': 'Cylindrical and Spherical Coordinates', '13.7': 'Tangent Planes and Normal Lines', '13.8': 'Extrema of Functions of Two Variables',
        '13.9': 'Applications of Extrema', '13.10': 'Lagrange Multipliers', '14.1': 'Iterated Integrals and Area in the Plane', '14.2': 'Double Integrals and Volume',
        '14.3': 'Change of Variables: Polar Coordinates', '14.6': 'Triple Integrals and Applications', '14.7': 'Triple Integrals in Other Coordinates'
    };
    var MATH_CH = { '11': 'Chapter 11 · Vectors and the Geometry of Space', '13': 'Chapter 13 · Functions of Several Variables', '14': 'Chapter 14 · Multiple Integration' };
    function math(bank, exam) {
        var m2 = exam === 'M2';
        return bank.map(function (q) {
            var ch = String(q.section).split('.')[0];
            var choices = q.choices || [];
            var pt = /^PT\d/.test(q.term);
            return {
                id: q.id, n: String(q.number),
                src: m2 ? (pt ? 'Major 2 practice test ' + q.term.slice(2) : 'Term ' + q.term + ' Major 2') : 'Term ' + q.term + ' Final',
                srcKey: m2 ? 'M2-' + q.term : 'T' + q.term, srcGroup: m2 ? 'Major 2 exams' : 'Final exams', sec: q.section, secTitle: MATH_SECS[q.section] || q.topic,
                topicKey: ch, topicTitle: MATH_CH[ch] || 'Chapter ' + ch, tag: q.topic && q.topic !== MATH_SECS[q.section] ? q.topic : '',
                html: q.question, ctx: '', ctxTitle: '', group: '', choices: choices, answer: letter(q.correct_answer), format: choices.length ? 'mcq' : 'written',
                keyText: '', solution: q.solution || '', explanation: '', order: +q.number || 0, tags: []
            };
        });
    }

    /* ---------- EE 201 ---------- */
    var EE_CH = {
        '1': 'Chapter 1–3 & 4.1–4.8 · Basic Laws, Nodal & Mesh',
        '4': 'Chapter 4 · Circuit Analysis Techniques',
        '6': 'Chapter 6 · Inductance, Capacitance and Mutual Inductance',
        '7': 'Chapter 7 · First-Order RL and RC Circuits',
        '9': 'Chapter 9 · Sinusoidal Steady-State Analysis',
        '10': 'Chapter 10 · Sinusoidal Steady-State Power'
    };
    function eeSrcMeta(q) {
        var t = String(q.term || ''), st = String(q.source_type || '');
        if (/^261_HW(\d+)/.test(t)) {
            var n = t.match(/^261_HW(\d+)/)[1];
            return { key: 'T261_HW' + n, label: 'HW ' + n + ' · Term 261 Solution', group: 'Term 261 Homeworks' };
        }
        if (/Syllabus Suggested/i.test(st) || t === '261_SYL')
            return { key: 'T261_SYL', label: 'T261 Syllabus Suggested (Ch 9–10)', group: 'Textbook & Syllabus' };
        if (/Textbook|Nilsson/i.test(st) || t === 'TB')
            return { key: 'TB_EX', label: 'Textbook Worked Examples & Problems', group: 'Textbook & Syllabus' };
        if (/Final|Midterm/i.test(st) || /_FIN$|_MT$/.test(t))
            return { key: 'OFFICIAL_FINAL_MT', label: 'Official Finals & Midterms (2020–2025)', group: 'Official Exams' };
        return { key: 'OFFICIAL_M2', label: 'Official Major & Exam 1 Papers', group: 'Official Exams' };
    }
    function ee(bank, topics, dir) {
        var views = {}; (topics || []).forEach(function (t) { views[t.view_id] = t; });
        return bank.map(function (q) {
            var v = views[q.view_id] || {};
            var ch = q.view_id === 'v0' ? '1' : String(q.section).split('.')[0];
            var choices = q.choices || [];
            var mcq = q.format !== 'written' && choices.length;
            var sm = eeSrcMeta(q);
            var tags = [];
            if (ch === '9' || ch === '10') tags.push('Core 60%: Ch 9 & Ch 10');
            else tags.push('Review 40%: Ch 1–7');
            if (q.is_syllabus_suggested || /^261_HW/.test(q.term || '')) tags.push('Must-Do: T261 Syllabus & HW');
            if (sm.group === 'Official Exams') tags.push('Official Exams');
            var fig = q.figure ? dir + q.figure : '';
            return {
                id: q.id, n: String(q.number || ''), src: (q.term ? 'T' + q.term + ' · ' : '') + q.source_type, srcKey: sm.key, srcLabel: sm.label, srcGroup: sm.group,
                sec: q.view_id, secLabel: q.section, secTitle: (v.title || q.topic).replace(/\s*\(Written Slot \d\)\s*/, ''),
                topicKey: ch, topicTitle: EE_CH[ch] || 'Chapter ' + ch, tag: q.topic || '',
                html: q.question + (fig ? '<figure class="m2-fig"><img src="' + fig + '" alt="Circuit for ' + A.esc(q.id) + '" loading="lazy"></figure>' : ''),
                ctx: '', ctxTitle: '', group: '', choices: mcq ? choices : [], answer: mcq ? letter(q.correct_answer) : '', format: mcq ? 'mcq' : 'written',
                keyText: mcq ? '' : (q.correct_answer || ''), solution: q.solution || '', explanation: '', intuition: q.beginner_intuition || '', ref: q.book_reference || null,
                order: q.order_index || 0, tags: tags
            };
        });
    }

    /* ---------- registry ---------- */
    A.COURSES = [
        { id: 'COE202', slug: 'coe202', key: 'coe', code: 'COE 202', short: 'COE', name: 'Digital Logic Design', desc: 'Notes · Exam bank · Major 2 review · Quiz prep',
          bankLabel: 'Final exam bank', dir: 'COE202/', gate: false,
          keys: { progress: 'coe202_portal_progress_', bookmarks: 'coe202_portal_bookmarks_', cloud: 'coe202_portal_user_', sim: 'coe202_portal_sim_library_' },
          load: function () { return A.load('COE202/course_bank.js?v=coe202_finals_m2_v4_xp2').then(function () { return coe(window.COURSE_BANK, 'COE202/'); }); },
          intro: 'Past final exams from T203 to T242, sorted by chapter, with official keys and full solutions.',
          notes: true, papers: [['Final exams', 'T203 final', 'COE202/originals/COE202_T203_Final_Unsolved.pdf', 'COE202/originals/COE202_T203_Final_Key.pdf'], ['Final exams', 'T211 final', 'COE202/originals/COE202_T211_Final_Unsolved.pdf', 'COE202/originals/COE202_T211_Final_Key.pdf'], ['Final exams', 'T213 final', 'COE202/originals/COE202_T213_Final_Unsolved.pdf', 'COE202/originals/COE202_T213_Final_Key.pdf'], ['Final exams', 'T221 final', 'COE202/originals/COE202_T221_Final_Unsolved.pdf', 'COE202/originals/COE202_T221_Final_Key.pdf'], ['Final exams', 'T222 final', 'COE202/originals/COE202_T222_Final_Unsolved.pdf', 'COE202/originals/COE202_T222_Final_Key.pdf'], ['Final exams', 'T231 final', 'COE202/originals/COE202_T231_Final_Unsolved.pdf', 'COE202/originals/COE202_T231_Final_Key.pdf'], ['Final exams', 'T232 final', 'COE202/originals/COE202_T232_Final_Unsolved.pdf', 'COE202/originals/COE202_T232_Final_Key.pdf'], ['Final exams', 'T241 final', 'COE202/originals/COE202_T241_Final_Unsolved.pdf', 'COE202/originals/COE202_T241_Final_Key.pdf'], ['Final exams', 'T242 final', 'COE202/originals/COE202_T242_Final_Unsolved.pdf', 'COE202/originals/COE202_T242_Final_Key.pdf']] },
        { id: 'ISE291', slug: 'ise291', key: 'ise', code: 'ISE 291', short: 'ISE', name: 'Introduction to Data Science', desc: 'Final practice booklet (120 Qs) · practice · mock exams · print',
          bankLabel: 'Final practice booklet', dir: 'ISE291/', gate: false,
          keys: { progress: 'ise291_progress_', bookmarks: 'ise291_bookmarks_', cloud: 'ise291_portal_user_', sim: 'ise291_sim_library_' },
          load: function () { return A.loadGlobal('ISE291/bank.js?v=4', 'ISE_BANK').then(function (b) { return iseLike(b, 'ISE291/', { num: function (q) { return q.number; } }); }); },
          intro: 'The official 120-question booklet: Exploratory Data Analysis, Linear Regression, Classification and Clustering.',
          notes: false, papers: [['Booklet', 'Final practice questions (120 Qs)', 'ISE291/originals/ISE291_Final_Practice_Questions.pdf']] },
        { id: 'MATH201', slug: 'math201', key: 'math', code: 'MATH 201', short: 'MATH', name: 'Calculus III', desc: '10 chapters of notes with lecture videos · Major 2 and final bank · mock exams',
          bankLabel: 'Major 2 and final bank', dir: 'MATH201/', gate: false,
          keys: { progress: 'math201_final_progress_', bookmarks: 'math201_final_bookmarks_', cloud: 'math201_final_user_', sim: 'math201_final_sim_library_' },
          load: function () {
              /* both files publish window.MATH201_BANK, so load them one after the other */
              var fin;
              return A.loadGlobal('MATH201/math201_final_bank.js?v=20261126_final_v1', 'MATH201_BANK').then(function (b) {
                  fin = b || [];
                  return A.loadGlobal('MATH201/math201_exam2_bank.js?v=20261215_m2', 'MATH201_BANK');
              }).then(function (m2) { return math(fin).concat(math(m2 || [], 'M2')); });
          },
          /* exam shortcuts in Filters and Mock exam: sections each exam covers */
          examSets: [
              { key: 'all', label: 'All chapters', secs: null },
              { key: 'final', label: 'Final chapters', hint: '11.7, 13.8 to 14.7', secs: ['11.7', '13.8', '13.9', '13.10', '14.1', '14.2', '14.3', '14.4', '14.5', '14.6', '14.7', '14.8'] },
              { key: 'm2', label: 'Major 2', hint: '11.5 to 13.7', secs: ['11.5', '11.6', '13.1', '13.2', '13.3', '13.4', '13.5', '13.6', '13.7'] },
              { key: 'm1', label: 'Major 1', hint: 'Chapters 10 and 11.1 to 11.4', secs: ['10.1', '10.2', '10.3', '10.4', '10.5', '11.1', '11.2', '11.3', '11.4'] }
          ],
          intro: 'Final exam questions from Term 232 to Term 253 and Major 2 questions from Term 221 to Term 253, each with a step-by-step solution.',
          notes: true, papers: [] },
        { id: 'EE201', slug: 'ee201', key: 'ee', code: 'EE 201', short: 'EE', name: 'Electric Circuits', desc: '19 lessons + Eng. Karim Watch Guide · Final Exam bank (Ch 4, 6, 7, 9, 10) · mock exams & study files',
          bankLabel: 'Final Exam bank', dir: 'EE201/', gate: false,
          keys: { progress: 'ee201_progress_v1_', bookmarks: 'ee201_bookmarks_v1_', cloud: 'ee201_user_', sim: '' },
          load: function () { return A.load('EE201/ee201_exam2_bank.js?v=5').then(function () { return ee(window.EE201_BANK, window.EE201_TOPICS, 'EE201/'); }); },
          examSets: [
              { key: 'all', label: 'All Final scope', hint: 'Ch 1–7, 9, 10 (no Ch 8)', secs: null },
              { key: 'post_m2', label: 'Core 60%: Ch 9 & 10', hint: 'Phasors, Ideal Xfmr, AC Power', secs: ['v15','v16','v17','v18','v19','v20'] },
              { key: 'pre_m2', label: 'Review 40%: Ch 1–7', hint: 'Laws, Nodal/Mesh, L/C, RL/RC', secs: ['v0','v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'] }
          ],
          intro: 'Term 261 Final Exam bank (222 verified questions): 26 syllabus suggested textbook problems (Ch 9–10), T261 HW1–HW5 (HW1 P2–P5, HW2–HW5 complete), textbook examples, and recent official exams (2020–2025). Ch 8, linear transformers, PF correction, and quizzes are excluded.',
          notes: true, papers: [
            ['Final Exam Brief', 'EE 201 (261) Course Syllabus', 'EE201/files/EE201_261_Course_Syllabus.pdf'],
            ['Final Exam Brief', 'Term 261 Final Exam Format & Exclusions (.md)', 'EE201/files/EE201_Final_Exam_Format.md'],
            ['Suggested Textbook Problems (60% Core)', 'Ch 9 Suggested Problems & Official 10th Ed Solutions (13/16 in-scope)', 'EE201/files/Ch09_Suggested_Problems_and_Solutions.pdf'],
            ['Suggested Textbook Problems (60% Core)', 'Ch 10 Suggested Problems & Official 10th Ed Solutions (13/15 in-scope)', 'EE201/files/Ch10_Suggested_Problems_and_Solutions.pdf'],
            ['Term 261 Solved Homeworks', 'Homework 1 Solution', 'EE201/files/EE201_261_HW1_Solution.pdf'],
            ['Term 261 Solved Homeworks', 'Homework 2 Solution', 'EE201/files/EE201_261_HW2_Solution.pdf'],
            ['Term 261 Solved Homeworks', 'Homework 3 Problems & Solutions', 'EE201/files/EE201_261_HW3_Problems_and_Solutions.pdf'],
            ['Term 261 Solved Homeworks', 'Homework 4 Problems & Solutions', 'EE201/files/EE201_261_HW4_Problems_and_Solutions.pdf'],
            ['Term 261 Solved Homeworks', 'Homework 5 Solution (AC Circuits)', 'EE201/files/EE201_261_HW5_Solution.pdf'],
            ['Recent Solved Majors (40% Review)', 'T252 Major 1 Solved (Ch 1–4, official KEY)', 'EE201/files/EE201_T252_Major1_Solved.pdf'],
            ['Recent Solved Majors (40% Review)', 'T242 Major 2 Solved (Ch 4/6/7, official KEY)', 'EE201/files/EE201_T242_Major2_Solved.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 01 · Circuit Variables', 'EE201/files/Ch01_Circuit_Variables.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 02 · Circuit Elements, Ohm, KVL & KCL', 'EE201/files/Ch02_Circuit_Elements_OhmsLaw_KVL_KCL.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 03 · Simple Resistive Circuits', 'EE201/files/Ch03_Simple_Resistive_Circuits.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 04 · Techniques of Circuit Analysis', 'EE201/files/Ch04_Techniques_of_Circuit_Analysis.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 06 · Inductors, Capacitors & Mutual Inductance', 'EE201/files/Ch06_Inductors_Capacitors_and_Mutual_Inductance.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 07 · First-Order RL & RC Circuits', 'EE201/files/Ch07_First_Order_RL_and_RC_Circuits.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 09 · Sinusoidal Steady-State & Ideal Transformers', 'EE201/files/Ch09_Sinusoidal_Steady_State_and_Ideal_Transformers.pdf'],
            ['Split Chapter Slides (No Ch 8)', 'Ch 10 · AC Power & Max Power Transfer', 'EE201/files/Ch10_AC_Power_Calculations_and_Max_Power_Transfer.pdf']] },
        { id: 'ENGL214', slug: 'engl214', key: 'engl', code: 'ENGL 214', short: 'ENGL', name: 'Academic & Professional Communication', desc: 'Revision notes · final exam bank (454 Qs from 7 papers) · mock exams',
          bankLabel: 'Final exam bank', dir: 'ENGL214/', gate: false,
          keys: { progress: 'engl214_progress_', bookmarks: 'engl214_bookmarks_', cloud: 'engl214_portal_user_', sim: 'engl214_sim_library_' },
          load: function () { return A.loadGlobal('ENGL214/bank.js?v=4', 'ISE_BANK').then(function (b) { return iseLike(b, 'ENGL214/', { num: function (q) { return q.number; } }); }); },
          intro: 'Every past final and practice paper, merged and de-duplicated: 454 questions, each solved with an explanation.',
          notes: true, papers: [
            ['Exam papers', 'T261 Official Final Exam Practice Paper', 'ENGL214/originals/01_T261_Official_Final_Exam_Practice_Paper.pdf', 'ENGL214/originals/T261_Practice_Paper_Answer_Key_for_Teachers.pdf', '25 Qs'],
            ['Exam papers', 'T192 Official Sample Final Exam (Spring 2020)', 'ENGL214/originals/02_T192_Official_Sample_Final_Exam_Spring2020.pdf', '', '55 Qs'],
            ['Exam papers', 'T251 Final Exam Practice', 'ENGL214/originals/03_T251_Final_Exam_Practice_50Q.pdf', 'ENGL214/originals/T251_Practice_Answer_Key.pdf', '50 Qs'],
            ['Exam papers', 'T202 Final Review: Kolin and Blackboard MCQs', 'ENGL214/originals/04_T202_Final_Review_Kolin_and_Blackboard_MCQs.pdf', '', '40 + 55 Qs'],
            ['Exam papers', 'Old final MCQs and Grammar Review (Kolin pages)', 'ENGL214/originals/05_Old_Final_MCQs_Kolin_Pages.pdf', '', 'Grammar parts A and B'],
            ['Exam papers', 'T201 Final Exam (written tasks)', 'ENGL214/originals/06_T201_Final_Exam_Written.pdf', '', 'Written, not in the bank'],
            ['Exam papers', 'Final Exam Preparation (student-made)', 'ENGL214/originals/07_Abdullah_Final_Prep_Questions_201Q.pdf', '', '201 Qs'],
            ['Exam papers', 'APA 7 Quiz', 'ENGL214/originals/08_APA_7_Quiz_50Q.pdf', 'ENGL214/material/APA_7_Quiz_with_Answer_Key.md', '50 Qs'],
            ['Course material', 'Final Exam Study Guide (T261)', 'ENGL214/material/ENGL214_Final_Exam_Study_Guide_T261.pdf'],
            ['Course material', 'All lesson slides (T261, text)', 'ENGL214/material/ENGL214_T261_All_Lesson_Slides.md'],
            ['Course material', 'Report guidance on titles', 'ENGL214/material/ENGL214_Report_Guidance_on_Titles.pdf'],
            ['Course material', 'Example report for Section 3 evaluation', 'ENGL214/material/Example_Report_For_Section3_Evaluation.pdf']] }
    ];
    A.courseById = function (id) { return A.COURSES.filter(function (c) { return c.id === id || c.slug === id; })[0] || null; };

    /* ISE and ENGL both publish window.ISE_BANK, so loads that share a global run one at a time */
    var chain = Promise.resolve();
    A.loadGlobal = function (src, name) {
        var p = chain.then(function () {
            try { delete window[name]; } catch (e) { window[name] = undefined; }
            return A.load(src).then(function () { var v = window[name]; try { delete window[name]; } catch (e) { window[name] = undefined; } return v; });
        });
        chain = p.catch(function () {});
        return p;
    };

    /* Load and index a course's questions once */
    A.ensure = function (c) {
        if (c.questions) return Promise.resolve(c);
        if (!c._p) c._p = c.load().then(function (qs) {
            c.questions = qs;
            c.byId = {}; qs.forEach(function (q, i) { q.i = i; c.byId[q.id] = q; });
            var topics = [], tmap = {}, secMap = {}, srcs = [], smap = {}, tags = {};
            qs.forEach(function (q) {
                if (!tmap[q.topicKey]) { tmap[q.topicKey] = { key: q.topicKey, title: q.topicTitle, secs: [], n: 0 }; topics.push(tmap[q.topicKey]); }
                tmap[q.topicKey].n++;
                if (!secMap[q.sec]) { secMap[q.sec] = { key: q.sec, label: q.secLabel || q.sec, title: q.secTitle, topic: q.topicKey, n: 0 }; tmap[q.topicKey].secs.push(secMap[q.sec]); }
                secMap[q.sec].n++;
                if (!smap[q.srcKey]) { smap[q.srcKey] = { key: q.srcKey, label: q.srcLabel || q.src, group: q.srcGroup || '', n: 0 }; srcs.push(smap[q.srcKey]); }
                smap[q.srcKey].n++;
                (q.tags || []).forEach(function (t) { tags[t] = (tags[t] || 0) + 1; });
            });
            var num = function (s) { return String(s).split(/[^\d]+/).filter(Boolean).map(Number); };
            var cmp = function (a, b) { var x = num(a), y = num(b); for (var i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); } return String(a).localeCompare(String(b)); };
            topics.sort(function (a, b) { return cmp(a.key, b.key); });
            topics.forEach(function (t) { t.secs.sort(function (a, b) { return cmp(a.label, b.label); }); });
            if (c.id === 'MATH201' || c.id === 'COE202') srcs.sort(function (a, b) { return cmp(b.key, a.key); });
            else if (c.id === 'EE201') {
                var eeGrpOrd = { 'Term 261 Homeworks': 0, 'Textbook & Syllabus': 1, 'Official Exams': 2 };
                var eeSrcOrd = { 'T261_HW1': 1, 'T261_HW2': 2, 'T261_HW3': 3, 'T261_HW4': 4, 'T261_HW5': 5, 'T261_SYL': 10, 'TB_EX': 11, 'OFFICIAL_FINAL_MT': 20, 'OFFICIAL_M2': 21 };
                srcs.sort(function (a, b) {
                    var gd = (eeGrpOrd[a.group] != null ? eeGrpOrd[a.group] : 9) - (eeGrpOrd[b.group] != null ? eeGrpOrd[b.group] : 9);
                    if (gd) return gd;
                    return (eeSrcOrd[a.key] != null ? eeSrcOrd[a.key] : 99) - (eeSrcOrd[b.key] != null ? eeSrcOrd[b.key] : 99);
                });
            }
            c.topics = topics; c.secs = secMap; c.srcs = srcs;
            /* papers grouped by exam (Final exams, Major 2 exams ...) when the course labels them */
            var sg = {}; c.srcGroups = [];
            srcs.forEach(function (x) { if (!x.group) return; if (!sg[x.group]) { sg[x.group] = { key: x.group, title: x.group, srcs: [], n: 0 }; c.srcGroups.push(sg[x.group]); } sg[x.group].srcs.push(x); sg[x.group].n += x.n; });
            if (c.srcGroups.length < 2) c.srcGroups = null;
            c.tagList = Object.keys(tags).map(function (t) { return { key: t, n: tags[t] }; });
            /* default order: by topic, then section, then exam order */
            var tIdx = {}; topics.forEach(function (t, i) { tIdx[t.key] = i; t.secs.forEach(function (s, j) { s.ord = i * 1000 + j; }); });
            c.questions.sort(function (a, b) { return (secMap[a.sec].ord - secMap[b.sec].ord) || (a.order - b.order); });
            c.questions.forEach(function (q, i) { q.i = i; });
            /* chained questions: a shared block titled "Questions 76–77" that sits inside "Questions 66–77" belongs to the wider chain */
            var rng = function (q) { var m = /(\d+)\s*[–-]\s*(\d+)/.exec(q.ctxTitle || ''); return q.ctx && m ? [+m[1], +m[2]] : null; }, spans = [];
            c.questions.forEach(function (q) { var r = rng(q); if (r) spans.push([q.src, r[0], r[1]]); });
            c.questions.forEach(function (q) {
                var r = rng(q); if (!r) return;
                var w = spans.filter(function (x) { return x[0] === q.src && x[1] <= r[0] && x[2] >= r[1]; }).sort(function (a, b) { return (b[2] - b[1]) - (a[2] - a[1]); })[0];
                q.chain = q.src + ':' + w[1] + '-' + w[2];
            });
            return c;
        });
        return c._p;
    };
})();
