(function () {
  'use strict';
  var LH = window.LH, META = window.LH_META;
  var LES = {}, EXM = {};
  META.lessons.forEach(function (l, i) { l.idx = i; LES[l.id] = l; });
  META.exams.forEach(function (e) { EXM[e.id] = e; });
  var main = document.getElementById('main');

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) {
    return String(s).split('```').map(function (p, i) {
      if (i % 2) { p = p.replace(/^[a-zA-Z]*\n/, '').replace(/\n$/, ''); return '<pre><code>' + esc(p) + '</code></pre>'; }
      return esc(p).replace(/`([^`\n]+)`/g, '<code>$1</code>');
    }).join('');
  }
  function inl(s) {
    var codes = [];
    var t = String(s).replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return '\u0001' + (codes.length - 1) + '\u0002'; });
    t = esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    return t.replace(/\u0001(\d+)\u0002/g, function (_, n) { return '<code>' + esc(codes[+n]) + '</code>'; });
  }
  function md(src) {
    var L = String(src).replace(/\r/g, '').split('\n'), out = [], i = 0;
    function cells(l) { return l.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); }
    var FENCE = /^\s*```/, TBL = /^\s*\|/, UL = /^\s*[-*] /, OL = /^\s*\d+\. /, BQ = /^>/;
    while (i < L.length) {
      var l = L[i];
      if (!l.trim()) { i++; continue; }
      if (FENCE.test(l)) {
        var code = []; i++;
        while (i < L.length && !FENCE.test(L[i])) code.push(L[i++]);
        i++; out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); continue;
      }
      if (TBL.test(l) && i + 1 < L.length && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) {
        var head = cells(l), rows = []; i += 2;
        while (i < L.length && TBL.test(L[i])) rows.push(cells(L[i++]));
        out.push('<div class="tbl-wrap"><table class="md-table"><thead><tr>' + head.map(function (c) { return '<th>' + inl(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inl(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
        continue;
      }
      if (UL.test(l) || OL.test(l)) {
        var ord = OL.test(l), re = ord ? OL : UL, items = [];
        while (i < L.length && re.test(L[i])) items.push(L[i++].replace(/^\s*(?:[-*]|\d+\.) /, ''));
        var tag = ord ? 'ol' : 'ul';
        out.push('<' + tag + '>' + items.map(function (t) { return '<li>' + inl(t) + '</li>'; }).join('') + '</' + tag + '>'); continue;
      }
      if (BQ.test(l)) {
        var q = [];
        while (i < L.length && BQ.test(L[i])) q.push(L[i++].replace(/^> ?/, ''));
        var qt = q.join(' '), kind = /^(Hay nhầm|Lưu ý|Cẩn thận|Bẫy)/i.test(qt) ? 'warn' : /^Mẹo/i.test(qt) ? 'tip' : /^Hay bị hỏi/i.test(qt) ? 'ask' : '';
        out.push('<blockquote class="' + kind + '">' + inl(qt) + '</blockquote>'); continue;
      }
      var para = [];
      while (i < L.length && L[i].trim() && !FENCE.test(L[i]) && !TBL.test(L[i]) && !UL.test(L[i]) && !OL.test(L[i]) && !BQ.test(L[i])) para.push(L[i++]);
      if (!para.length) para.push(L[i++]);
      out.push('<p>' + inl(para.join(' ')) + '</p>');
    }
    return out.join('');
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pct(x) { return Math.round(x * 100); }
  function bar(p, ok) { return '<div class="bar' + (ok ? ' ok' : '') + '"><i style="width:' + p + '%"></i></div>'; }
  function lessonQs(id) { return (LH.quiz || {})[id] || []; }
  function lessonSecs(id) { return (LH.lessons || {})[id] || []; }
  function examObj(id) { return (LH.exams || {})[id]; }
  function getQ(ref) { var a = ref.k.charAt(0) === 'e' ? (examObj(ref.k) || { qs: [] }).qs : lessonQs(ref.k); return a[ref.i]; }
  function lessonOf(ref) { var q = getQ(ref); return ref.k.charAt(0) === 'e' ? q && q.t : ref.k; }
  function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); }

  /* ---------- storage ---------- */
  var KEY = 'lh.v1', S;
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
    S.mode = S.mode || 'end'; if (S.shuf === undefined) S.shuf = true; if (S.timer === undefined) S.timer = true;
    S.rec = S.rec || {}; S.flag = S.flag || {}; S.done = S.done || {}; S.hist = S.hist || []; S.cur = S.cur || null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }
  load();

  /* ---------- stats ---------- */
  function mastery(id) {
    var n = lessonQs(id).length, ok = 0, seen = 0;
    for (var i = 0; i < n; i++) { var r = S.rec[id + ':' + i]; if (r) { seen++; if (r.l) ok++; } }
    return { n: n, ok: ok, seen: seen, m: n ? ok / n : 0 };
  }
  function bestOf(id) {
    var b = null;
    S.hist.forEach(function (h) { if (h.id === id && (!b || h.ok / h.n > b.ok / b.n)) b = h; });
    return b;
  }
  function accByLesson() {
    var acc = {};
    Object.keys(S.rec).forEach(function (key) {
      var p = key.split(':'), ref = { k: p[0], i: +p[1] }, t = lessonOf(ref);
      if (!t) return;
      var a = acc[t] = acc[t] || { n: 0, ok: 0 };
      a.n++; if (S.rec[key].l) a.ok++;
    });
    return acc;
  }

  /* ---------- router ---------- */
  var cur = { n: 'home' }, session = null, timerId = null;
  function parse() {
    var p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!p.length) return { n: 'home' };
    if (p[0] === 'progress') return { n: 'progress' };
    if (p[0] === 'exams') return { n: 'exams' };
    if (p[0] === 'play') return { n: 'play' };
    if (p[0] === 'l' && LES[p[1]]) {
      var r = { n: 'lesson', id: p[1] };
      if (p[2] === 'quiz') r.n = 'quiz'; else if (p[2] === 's') r.sec = +p[3];
      return r;
    }
    if (p[0] === 'e' && EXM[p[1]]) return { n: 'exam', id: p[1] };
    return { n: 'home' };
  }
  function route() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    cur = parse();
    var nav = cur.n === 'exam' || cur.n === 'exams' ? 'exams' : cur.n === 'progress' ? 'progress' : cur.n === 'play' ? (session && session.examId ? 'exams' : 'home') : 'home';
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === nav); });
    if (cur.n === 'lesson' || cur.n === 'quiz') { S.last = '#/l/' + cur.id; save(); }
    if (cur.n === 'home') pageHome();
    else if (cur.n === 'exams') pageExams();
    else if (cur.n === 'lesson') pageLesson(cur.id);
    else if (cur.n === 'quiz') pageQuizHome(cur.id);
    else if (cur.n === 'exam') pageExamIntro(cur.id);
    else if (cur.n === 'progress') pageProgress();
    else if (cur.n === 'play') {
      if (!session && S.cur) restore();
      if (session) renderPlay(); else location.hash = '#/';
    }
    if (cur.n === 'lesson' && cur.sec >= 0) { var tg = document.getElementById('th-' + cur.sec); if (tg) tg.scrollIntoView({ block: 'start' }); }
    else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- pages ---------- */
  function resumeBanner() {
    if (!S.cur) return '';
    var c = S.cur, answered = c.ans.filter(function (x) { return x !== null; }).length;
    return '<div class="resume"><div><b>Bạn đang làm dở: ' + esc(c.title) + '</b><div style="font-size:14px;color:var(--muted)">Đã trả lời ' + answered + '/' + c.refs.length + ' câu</div></div><div class="btn-row" style="margin:0"><a class="btn primary" href="#/play" data-act="resume">Làm tiếp</a><button class="btn ghost" data-act="discard">Bỏ bài này</button></div></div>';
  }
  function pageHome() {
    var learned = 0, qn = 0, qok = 0, tried = 0, best = 0;
    META.lessons.forEach(function (l) { if (S.done[l.id]) learned++; var m = mastery(l.id); qn += m.n; qok += m.ok; });
    META.exams.forEach(function (e) { var b = bestOf(e.id); if (b) { tried++; best = Math.max(best, pct(b.ok / b.n)); } });
    var h = resumeBanner() + '<section class="hero"><h1>Ôn tập Java · SQL · Spring</h1><p>Tổng hợp kiến thức 7 buổi + Spring, mỗi bài có phần luyện tập riêng và 10 đề ôn luyện 60 câu để thi thử.</p>';
    h += '<div class="hero-stats"><div><b>' + learned + '/' + META.lessons.length + '</b><span>bài đã học</span></div><div><b>' + (qn ? pct(qok / qn) : 0) + '%</b><span>luyện tập đã nắm</span></div><div><b>' + tried + '/' + META.exams.length + '</b><span>đề đã làm</span></div><div><b>' + (tried ? best + '%' : '–') + '</b><span>điểm đề cao nhất</span></div></div>';
    h += '<div class="btn-row"><a class="btn" href="' + (S.last || '#/l/b1') + '">▶ ' + (S.last ? 'Tiếp tục học' : 'Bắt đầu học') + '</a><a class="btn ghost" href="#/exams">📝 Vào thi thử</a></div></section>';
    h += '<div class="sec-h"><h2>🗺️ Lộ trình học</h2></div><div class="road">';
    META.lessons.forEach(function (l) {
      var m = mastery(l.id), secs = lessonSecs(l.id).length;
      h += '<div class="step">' + (S.done[l.id] ? '<span class="done-tag">✓ Đã học</span>' : '') + '<span class="badge"><span class="ico">' + l.icon + '</span>' + esc(l.n) + '</span><h3>' + esc(l.title) + '</h3><p>' + esc(l.desc) + '</p>';
      h += '<div class="meta">📖 ' + (secs ? secs + ' mục' : 'đang soạn') + ' · ✅ ' + m.n + ' câu luyện tập · nắm ' + m.ok + '/' + m.n + '</div>' + bar(pct(m.m), m.m >= .8);
      h += '<div class="step-actions"><a class="btn primary" href="#/l/' + l.id + '">Học bài</a><a class="btn" href="#/l/' + l.id + '/quiz">Luyện tập</a></div></div>';
    });
    h += '</div><div class="sec-h"><h2>📝 10 đề ôn luyện</h2><a href="#/exams">Xem tất cả ›</a></div>' + examGrid(true);
    main.innerHTML = h;
  }
  function examGrid(short) {
    var h = '<div class="exam-grid">';
    META.exams.slice(0, short ? 5 : 10).forEach(function (e) {
      var d = examObj(e.id), b = bestOf(e.id), ready = !!d;
      h += '<a class="exam' + (ready ? '' : ' na') + '" href="#/e/' + e.id + '"><div><span class="lvl ' + e.level + '">' + e.level + '</span></div><h3>' + esc(d ? d.title : e.title) + '</h3><div class="meta">' + (ready ? d.qs.length + ' câu · ' + (d.minutes || e.minutes) + ' phút' : 'đang soạn') + '</div>' + (b ? '<div class="meta">Cao nhất: <b>' + b.ok + '/' + b.n + '</b> (' + pct(b.ok / b.n) + '%)</div>' + bar(pct(b.ok / b.n), b.ok / b.n >= .8) : '<div class="meta">Chưa làm</div>') + '</a>';
    });
    return h + '</div>';
  }
  function pageExams() {
    main.innerHTML = resumeBanner() + '<h1 class="page-h">📝 10 đề ôn luyện</h1><p class="lead">Mỗi đề 60 câu, độ khó tăng dần. Đề 10 là đề Gate 2 thật. Chọn chế độ làm bài ở màn hình trước khi bắt đầu.</p>' + examGrid(false);
  }

  function lessonTabs(id, quiz) {
    return '<div class="ltabs">' + META.lessons.map(function (l) { return '<a href="#/l/' + l.id + (quiz ? '/quiz' : '') + '" class="' + (l.id === id ? 'active' : '') + '">' + l.icon + ' ' + esc(l.n) + '</a>'; }).join('') + '</div>';
  }
  function pageLesson(id) {
    var L = LES[id], sec = lessonSecs(id), n = lessonQs(id).length;
    var h = lessonTabs(id, false) + '<div class="crumbs"><a href="#/">Lộ trình</a> › ' + esc(L.n) + '</div><h1 class="page-h">' + L.icon + ' ' + esc(L.title) + '</h1><p class="lead">' + esc(L.desc) + '</p>';
    if (!sec.length) { main.innerHTML = h + '<div class="card empty">Nội dung bài này đang được soạn.</div>'; return; }
    var toc = sec.map(function (s, i) { return '<a href="#/l/' + id + '" data-sec="' + i + '"><span>' + (i + 1) + '</span>' + esc(s.h) + '</a>'; }).join('');
    h += '<details class="toc-m card"><summary>📑 Mục lục (' + sec.length + ' mục)</summary><div class="toc-list">' + toc + '</div></details><div class="th-layout"><div class="th-body">';
    sec.forEach(function (s, i) { h += '<section class="card th-sec" id="th-' + i + '"><h2><em>' + (i + 1) + '</em>' + esc(s.h) + '</h2><div class="md">' + md(s.md) + '</div></section>'; });
    var prev = META.lessons[L.idx - 1], next = META.lessons[L.idx + 1];
    h += '<div class="card"><h3>Học xong rồi?</h3><div class="btn-row"><button class="btn' + (S.done[id] ? '' : ' primary') + '" data-act="done">' + (S.done[id] ? '✓ Đã học (bấm để bỏ)' : '✓ Đánh dấu đã học') + '</button><a class="btn primary" href="#/l/' + id + '/quiz">✅ Luyện tập (' + n + ' câu)</a></div></div>';
    h += '<div class="btn-row">' + (prev ? '<a class="btn ghost" href="#/l/' + prev.id + '">← ' + esc(prev.n) + '</a>' : '') + (next ? '<a class="btn" href="#/l/' + next.id + '">' + esc(next.n) + ' →</a>' : '<a class="btn" href="#/exams">📝 Sang các đề ôn luyện →</a>') + '</div></div>';
    h += '<aside class="toc"><b>Mục lục</b><div class="toc-list">' + toc + '</div></aside></div>';
    main.innerHTML = h;
  }

  function modePicker() {
    return '<h3 style="margin:18px 0 10px">Cách xem đáp án</h3><div class="pick-grid">' +
      '<button class="opt-card' + (S.mode === 'end' ? ' on' : '') + '" data-act="setmode" data-v="end"><i class="rd"></i><div><b>Làm xong mới hiện đáp án</b><span>Làm cả bài, nộp bài rồi xem điểm, đáp án và lời giải thích từng câu. Có thể quay lại sửa và đánh dấu câu.</span></div></button>' +
      '<button class="opt-card' + (S.mode === 'instant' ? ' on' : '') + '" data-act="setmode" data-v="instant"><i class="rd"></i><div><b>Giải thích ngay từng câu</b><span>Trả lời câu nào hiện đúng/sai và lời giải thích câu đó ngay. Phù hợp khi mới học.</span></div></button></div>';
  }
  function pageQuizHome(id) {
    var L = LES[id], qs = lessonQs(id), m = mastery(id);
    var h = lessonTabs(id, true) + '<div class="crumbs"><a href="#/">Lộ trình</a> › <a href="#/l/' + id + '">' + esc(L.n) + '</a> › Luyện tập</div><h1 class="page-h">✅ Luyện tập: ' + esc(L.title) + '</h1>';
    if (!qs.length) { main.innerHTML = h + '<div class="card empty">Phần luyện tập đang được soạn.</div>'; return; }
    var wrong = 0, unseen = 0, flagged = 0;
    qs.forEach(function (q, i) { var k = id + ':' + i, r = S.rec[k]; if (!r) unseen++; else if (!r.l) wrong++; if (S.flag[k]) flagged++; });
    h += resumeBanner() + '<div class="card"><div class="sum"><div class="ring" style="--p:' + pct(m.m) + '"><b>' + pct(m.m) + '%</b></div><div><b>' + m.ok + '/' + m.n + ' câu đang nắm</b><div style="color:var(--muted);font-size:14px">Đã làm ' + m.seen + ' · sai ' + wrong + ' · chưa làm ' + unseen + '</div></div></div>' + modePicker();
    h += '<label class="toggle"><input type="checkbox" data-act="setshuf"' + (S.shuf ? ' checked' : '') + '> Xáo trộn thứ tự câu và đáp án</label></div>';
    h += '<h3>Chọn bộ câu</h3><div class="mode-grid">' + mode('all', 'Tất cả', qs.length + ' câu', 1) + mode('10', '10 câu ngẫu nhiên', 'Luyện nhanh', 1) + mode('20', '20 câu ngẫu nhiên', 'Vừa sức', qs.length > 10) + mode('unseen', 'Câu chưa làm', unseen + ' câu', unseen) + mode('wrong', 'Ôn câu sai', wrong + ' câu', wrong) + mode('flag', 'Câu đã đánh dấu', flagged + ' câu', flagged) + '</div>';
    main.innerHTML = h;
  }
  function mode(k, a, b, on) { return '<button class="mode" data-act="start" data-mode="' + k + '"' + (on ? '' : ' disabled') + '><b>' + a + '</b><span>' + b + '</span></button>'; }

  function pageExamIntro(id) {
    var e = EXM[id], d = examObj(id), b = bestOf(id);
    var h = '<div class="crumbs"><a href="#/exams">Đề ôn luyện</a> › ' + esc(e.title) + '</div><h1 class="page-h">' + esc(d ? d.title : e.title) + '</h1>';
    if (!d) { main.innerHTML = h + '<div class="card empty">Đề này đang được soạn.</div>'; return; }
    h += resumeBanner() + '<p class="lead"><span class="lvl ' + d.level + '">' + d.level + '</span>' + d.qs.length + ' câu · ' + d.minutes + ' phút · MariaDB 11.4 + JDK 21</p>';
    h += '<div class="card"><p style="margin-top:0">' + esc(d.desc || '') + '</p>';
    var bt = {}; d.qs.forEach(function (q) { bt[q.t] = (bt[q.t] || 0) + 1; });
    h += '<div>' + META.lessons.filter(function (l) { return bt[l.id]; }).map(function (l) { return '<span class="chip">' + l.icon + ' ' + esc(l.n) + ': ' + bt[l.id] + '</span>'; }).join('') + '</div>';
    if (b) h += '<p>Điểm cao nhất: <b>' + b.ok + '/' + b.n + ' (' + pct(b.ok / b.n) + '%)</b></p>';
    h += modePicker() + '<label class="toggle"><input type="checkbox" data-act="settimer"' + (S.timer ? ' checked' : '') + '> Tính giờ (' + d.minutes + ' phút, hết giờ tự nộp bài)</label>';
    h += '<div class="btn-row"><button class="btn primary" data-act="startexam" data-id="' + id + '">▶ Bắt đầu làm đề</button></div></div>';
    var hist = S.hist.filter(function (x) { return x.id === id; }).slice(0, 5);
    if (hist.length) {
      h += '<div class="card"><h3 style="margin-bottom:6px">Các lần làm gần đây</h3><table class="table">' + hist.map(function (x) {
        var dt = new Date(x.ts);
        return '<tr><td>' + dt.toLocaleDateString('vi-VN') + ' ' + dt.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + '</td><td class="num">' + fmtTime(x.sec || 0) + '</td><td class="num"><b>' + x.ok + '/' + x.n + '</b> (' + pct(x.ok / x.n) + '%)</td></tr>';
      }).join('') + '</table></div>';
    }
    main.innerHTML = h;
  }

  function pageProgress() {
    var acc = accByLesson(), h = '<h1 class="page-h">📊 Tiến độ & đánh giá</h1><p class="lead">Dựa trên kết quả mới nhất của từng câu (cả luyện tập lẫn đề ôn luyện).</p>';
    h += resumeBanner() + '<div class="card"><h3 style="margin-bottom:10px">Độ chính xác theo từng buổi</h3>';
    META.lessons.forEach(function (l) {
      var a = acc[l.id], p = a ? pct(a.ok / a.n) : 0;
      h += '<div class="break-row"><a href="#/l/' + l.id + '">' + l.icon + ' ' + esc(l.n) + '</a>' + bar(p, p >= 80) + '<span style="text-align:right"><b>' + (a ? p + '%' : '–') + '</b></span></div>';
    });
    var weak = META.lessons.filter(function (l) { var a = acc[l.id]; return a && a.n >= 5 && a.ok / a.n < .7; }).sort(function (x, y) { return acc[x.id].ok / acc[x.id].n - acc[y.id].ok / acc[y.id].n; });
    h += '<div style="margin-top:12px">' + (weak.length ? '<b>Nên ôn lại: </b>' + weak.map(function (l) { return '<a class="chip warn" href="#/l/' + l.id + '">' + esc(l.n + ' · ' + l.title) + '</a>'; }).join('') : '<span style="color:var(--muted)">Chưa có buổi nào cần ôn gấp. Làm thêm câu hỏi để có đánh giá chính xác hơn.</span>') + '</div>';
    h += '<div class="btn-row"><button class="btn primary" data-act="wrongall">🔁 Ôn tất cả câu sai</button></div></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">Kết quả 10 đề</h3><table class="table"><tr><th>Đề</th><th class="num">Số lần</th><th class="num">Cao nhất</th></tr>';
    META.exams.forEach(function (e) {
      var b = bestOf(e.id), c = S.hist.filter(function (x) { return x.id === e.id; }).length;
      h += '<tr><td><a href="#/e/' + e.id + '" style="color:var(--primary)">' + esc((examObj(e.id) || e).title) + '</a></td><td class="num">' + c + '</td><td class="num">' + (b ? '<b>' + pct(b.ok / b.n) + '%</b>' : '–') + '</td></tr>';
    });
    h += '</table></div>';
    var rec = S.hist.filter(function (x) { return !x.id; }).slice(0, 8);
    if (rec.length) h += '<div class="card"><h3 style="margin-bottom:6px">Luyện tập gần đây</h3><table class="table">' + rec.map(function (x) { return '<tr><td>' + esc(x.title) + '</td><td class="num">' + x.ok + '/' + x.n + '</td><td class="num"><b>' + pct(x.ok / x.n) + '%</b></td></tr>'; }).join('') + '</table></div>';
    h += '<div class="btn-row"><button class="btn ghost" data-act="reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button></div>';
    main.innerHTML = h;
  }

  /* ---------- session ---------- */
  function newSession(refs, title, opt) {
    var n = refs.length;
    session = {
      refs: refs, title: title, mode: S.mode, pos: 0, ans: refs.map(function () { return null; }),
      perm: refs.map(function () { return opt.shufOpt ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3]; }),
      examId: opt.examId || '', limit: opt.limit || 0, spent: 0, t0: Date.now(), back: opt.back || '#/', submitted: false, recorded: {}
    };
    persist(); location.hash = '#/play'; if (cur.n === 'play') route();
  }
  function elapsed() { return session.spent + (Date.now() - session.t0) / 1000; }
  function persist() {
    if (!session) return;
    if (session.submitted) { S.cur = null; save(); return; }
    session.spent = elapsed(); session.t0 = Date.now();
    S.cur = JSON.parse(JSON.stringify(session)); save();
  }
  function restore() { session = JSON.parse(JSON.stringify(S.cur)); session.t0 = Date.now(); }
  function record(i) {
    var s = session, ref = s.refs[i], q = getQ(ref), key = ref.k + ':' + ref.i;
    if (s.recorded[i] || s.ans[i] === null) return;
    s.recorded[i] = 1;
    var r = S.rec[key] || { c: 0, w: 0, l: 0 }, ok = s.ans[i] === q.a;
    if (ok) r.c++; else r.w++; r.l = ok ? 1 : 0; S.rec[key] = r;
  }
  function refsFor(id, m) {
    var out = [];
    lessonQs(id).forEach(function (q, i) {
      var k = id + ':' + i, r = S.rec[k];
      if (m === 'unseen' && r) return;
      if (m === 'wrong' && !(r && !r.l)) return;
      if (m === 'flag' && !S.flag[k]) return;
      out.push({ k: id, i: i });
    });
    return out;
  }

  /* ---------- play ---------- */
  function renderPlay() {
    var s = session; if (!s) return;
    if (s.submitted) return renderReview();
    var n = s.refs.length, ref = s.refs[s.pos], q = getQ(ref), perm = s.perm[s.pos], mode = s.mode;
    var instant = mode === 'instant', picked = s.ans[s.pos], done = picked !== null, key = ref.k + ':' + ref.i;
    var answered = s.ans.filter(function (x) { return x !== null; }).length;
    var h = '<div class="play-top"><span class="ttl">' + esc(s.title) + '</span><span>' + (s.limit || true ? '<span class="clock" id="clock"></span> ' : '') + '<button class="btn ghost" data-act="quit" style="min-height:40px;padding:6px 12px">Thoát</button></span></div>';
    h += bar(Math.round(answered / n * 100)) + '<div class="quiz-head" style="margin:8px 0 12px"><span>Câu ' + (s.pos + 1) + '/' + n + '</span><span>Đã trả lời ' + answered + '/' + n + (instant ? ' · ✔ ' + s.ans.filter(function (a, i) { return a !== null && a === getQ(s.refs[i]).a; }).length : '') + '</span></div>';
    var lt = lessonOf(ref);
    h += '<div class="card"><div class="chip">' + (LES[lt] ? LES[lt].icon + ' ' + esc(LES[lt].n) : '') + '</div><div class="q-text">' + fmt(q.q) + '</div><div class="opts">';
    perm.forEach(function (oi, k) {
      var c = '';
      if (instant && done) { if (oi === q.a) c = ' ok'; else if (oi === picked) c = ' bad'; }
      else if (!instant && oi === picked) c = ' sel';
      h += '<button class="opt' + c + '" data-act="pick" data-k="' + k + '"' + (instant && done ? ' disabled' : '') + '><span class="k">' + 'ABCD'[k] + '</span><span class="tx">' + fmt(q.o[oi]) + '</span></button>';
    });
    h += '</div>';
    if (instant && done) h += '<div class="explain"><b>' + (picked === q.a ? '🎉 Chính xác!' : '❌ Chưa đúng') + '</b>\n' + fmt(q.e || '') + secLink(lt, q.s) + '</div>';
    h += '<div class="q-actions"><button class="btn flag-btn' + (S.flag[key] ? ' on' : '') + '" data-act="flag">⚑ ' + (S.flag[key] ? 'Đã đánh dấu' : 'Đánh dấu xem lại') + '</button></div></div>';
    if (instant) {
      if (done) h += '<div class="sticky-bar"><button class="btn primary" data-act="next">' + (s.pos + 1 >= n ? 'Xem kết quả' : 'Câu tiếp →') + '</button></div>';
    } else {
      h += '<div class="sticky-bar" style="display:flex;gap:10px"><button class="btn" data-act="prev"' + (s.pos ? '' : ' disabled') + '>← Trước</button><button class="btn" data-act="next"' + (s.pos + 1 >= n ? ' disabled' : '') + '>Sau →</button><button class="btn primary" data-act="submit" style="flex:1">Nộp bài (' + answered + '/' + n + ')</button></div>';
      h += '<div class="card"><b>Bảng câu hỏi</b><div class="pal">' + s.refs.map(function (r, i) { return '<button data-act="goto" data-i="' + i + '" class="' + (s.ans[i] !== null ? 'ans ' : '') + (i === s.pos ? 'cur ' : '') + (S.flag[r.k + ':' + r.i] ? 'flg' : '') + '">' + (i + 1) + '</button>'; }).join('') + '</div><div class="legend"><span>■ đã trả lời</span><span>□ chưa trả lời</span><span>⚑ đã đánh dấu</span></div></div>';
    }
    main.innerHTML = h;
    tick(); timerId = setInterval(tick, 1000);
  }
  function secLink(t, si) {
    if (!LES[t]) return '';
    var sec = lessonSecs(t)[si];
    return '<div style="margin-top:8px"><a class="chip ok" href="#/l/' + t + (sec ? '/s/' + si : '') + '">📖 Xem lại' + (sec ? ': ' + esc(sec.h) : ' bài ' + esc(LES[t].n)) + '</a></div>';
  }
  function tick() {
    var el = document.getElementById('clock'), s = session; if (!el || !s || s.submitted) return;
    var sec = elapsed();
    if (s.limit) {
      var left = s.limit * 60 - sec;
      el.textContent = '⏱ ' + fmtTime(left); el.classList.toggle('low', left < 300);
      if (left <= 0) { clearInterval(timerId); timerId = null; submit(true); }
    } else el.textContent = '⏱ ' + fmtTime(sec);
  }
  function submit(auto) {
    var s = session, un = s.ans.filter(function (x) { return x === null; }).length;
    if (!auto && un && !confirm('Còn ' + un + ' câu chưa trả lời. Vẫn nộp bài?')) return;
    s.refs.forEach(function (r, i) { record(i); });
    s.spent = elapsed(); s.submitted = true;
    var ok = s.ans.filter(function (a, i) { return a !== null && a === getQ(s.refs[i]).a; }).length;
    S.hist.unshift({ ts: Date.now(), title: s.title, id: s.examId, n: s.refs.length, ok: ok, sec: Math.round(s.spent) });
    S.hist = S.hist.slice(0, 60); S.cur = null; save();
    if (auto) alert('Hết giờ! Bài làm đã được nộp tự động.');
    renderPlay(); window.scrollTo(0, 0);
  }
  var reviewFilter = 'all';
  function renderReview() {
    var s = session, n = s.refs.length, ok = 0, un = 0, byL = {};
    s.refs.forEach(function (r, i) {
      var q = getQ(r), t = lessonOf(r), a = byL[t] = byL[t] || { n: 0, ok: 0 };
      a.n++;
      if (s.ans[i] === null) un++; else if (s.ans[i] === q.a) { ok++; a.ok++; }
    });
    var p = pct(ok / n), wrongN = n - ok;
    var h = '<h1 class="page-h">Kết quả: ' + esc(s.title) + '</h1><div class="card"><div class="sum"><div class="ring" style="--p:' + p + ';--c:var(--' + (p >= 70 ? 'ok' : p >= 40 ? 'warn' : 'bad') + ')"><b>' + p + '%</b></div><div><h3>' + ok + '/' + n + ' câu đúng</h3><p class="lead" style="margin:4px 0 0">' + (un ? un + ' câu chưa trả lời · ' : '') + 'Thời gian: ' + fmtTime(s.spent) + '<br>' + (p >= 80 ? 'Tuyệt vời, bạn nắm khá chắc!' : p >= 50 ? 'Khá ổn, xem lại các câu sai bên dưới.' : 'Cần ôn lại phần này.') + '</p></div></div>';
    h += '<div class="btn-row">' + (wrongN ? '<button class="btn primary" data-act="retrywrong">🔁 Làm lại ' + wrongN + ' câu sai/chưa làm</button>' : '') + '<a class="btn" href="' + s.back + '" data-act="finish">Quay lại</a></div></div>';
    var lk = Object.keys(byL).filter(function (t) { return LES[t]; });
    if (lk.length > 1) {
      h += '<div class="card"><h3 style="margin-bottom:8px">Kết quả theo buổi</h3>' + lk.map(function (t) {
        var a = byL[t], pp = pct(a.ok / a.n);
        return '<div class="break-row"><a href="#/l/' + t + '">' + LES[t].icon + ' ' + esc(LES[t].n) + '</a>' + bar(pp, pp >= 80) + '<span style="text-align:right"><b>' + a.ok + '/' + a.n + '</b></span></div>';
      }).join('') + '</div>';
    }
    h += '<div>' + [['all', 'Tất cả (' + n + ')'], ['wrong', 'Sai (' + (wrongN - un) + ')'], ['none', 'Chưa làm (' + un + ')'], ['ok', 'Đúng (' + ok + ')'], ['flag', 'Đã đánh dấu']].map(function (x) { return '<button class="chip chip-btn' + (reviewFilter === x[0] ? ' ok' : '') + '" data-act="rfilter" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div style="margin-top:12px">';
    s.refs.forEach(function (r, i) {
      var q = getQ(r), a = s.ans[i], perm = s.perm[i], st = a === null ? 'none' : a === q.a ? 'ok' : 'wrong', key = r.k + ':' + r.i;
      if (reviewFilter !== 'all' && !(reviewFilter === st || (reviewFilter === 'flag' && S.flag[key]))) return;
      var t = lessonOf(r);
      h += '<div class="card review-q"><div class="hd"><span class="chip ' + (st === 'ok' ? 'ok' : st === 'wrong' ? 'bad' : 'warn') + '">Câu ' + (i + 1) + ' · ' + (st === 'ok' ? 'Đúng' : st === 'wrong' ? 'Sai' : 'Chưa làm') + '</span>' + (LES[t] ? '<span>' + LES[t].icon + ' ' + esc(LES[t].n) + '</span>' : '') + '</div><div class="q-text">' + fmt(q.q) + '</div><div class="opts">';
      perm.forEach(function (oi, k) {
        var c = oi === q.a ? (a === oi ? ' ok' : ' ok miss') : oi === a ? ' bad' : '';
        h += '<div class="opt' + c + '"><span class="k">' + 'ABCD'[k] + '</span><span class="tx">' + fmt(q.o[oi]) + '</span></div>';
      });
      h += '</div><div class="explain"><b>Giải thích</b>\n' + fmt(q.e || '') + secLink(t, q.s) + '</div></div>';
    });
    main.innerHTML = h + '</div>';
  }

  /* ---------- actions ---------- */
  main.addEventListener('change', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.getAttribute('data-act');
    if (a === 'setshuf') { S.shuf = el.checked; save(); }
    else if (a === 'settimer') { S.timer = el.checked; save(); }
  });
  main.addEventListener('click', function (e) {
    var sc = e.target.closest('[data-sec]');
    if (sc) {
      e.preventDefault();
      var tg = document.getElementById('th-' + sc.getAttribute('data-sec')), dt = main.querySelector('.toc-m');
      if (dt) dt.open = false;
      if (tg) tg.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var el = e.target.closest('[data-act]'); if (!el || el.tagName === 'INPUT') return;
    var act = el.getAttribute('data-act'), s = session;
    if (act === 'done') { var id = cur.id; S.done[id] = !S.done[id]; save(); pageLesson(id); }
    else if (act === 'setmode') { S.mode = el.getAttribute('data-v'); save(); route(); }
    else if (act === 'start') {
      var m = el.getAttribute('data-mode'), refs = refsFor(cur.id, m);
      if (S.shuf) refs = shuffle(refs);
      if (m === '10' || m === '20') refs = refs.slice(0, +m);
      if (!refs.length) return;
      newSession(refs, LES[cur.id].n + ' · ' + LES[cur.id].title, { shufOpt: S.shuf, back: '#/l/' + cur.id + '/quiz' });
    } else if (act === 'startexam') {
      var d = examObj(el.getAttribute('data-id'));
      newSession(d.qs.map(function (q, i) { return { k: el.getAttribute('data-id'), i: i }; }), d.title, { examId: el.getAttribute('data-id'), limit: S.timer ? d.minutes : 0, back: '#/e/' + el.getAttribute('data-id') });
    } else if (act === 'wrongall') {
      var all = [];
      Object.keys(S.rec).forEach(function (k) { var p = k.split(':'); if (!S.rec[k].l && getQ({ k: p[0], i: +p[1] })) all.push({ k: p[0], i: +p[1] }); });
      if (!all.length) { alert('Chưa có câu sai nào để ôn.'); return; }
      newSession(shuffle(all).slice(0, 40), 'Ôn câu sai', { shufOpt: true, back: '#/progress' });
    } else if (act === 'pick' && s) {
      var k = +el.getAttribute('data-k'), oi = s.perm[s.pos][k];
      if (s.mode === 'instant') { if (s.ans[s.pos] !== null) return; s.ans[s.pos] = oi; record(s.pos); }
      else s.ans[s.pos] = s.ans[s.pos] === oi ? null : oi;
      persist(); save(); renderPlay();
      var ex = main.querySelector('.explain'); if (ex) ex.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (act === 'flag' && s) {
      var key = s.refs[s.pos].k + ':' + s.refs[s.pos].i; if (S.flag[key]) delete S.flag[key]; else S.flag[key] = 1; save(); renderPlay();
    } else if (act === 'next' && s) {
      if (s.pos + 1 >= s.refs.length) { if (s.mode === 'instant') submit(true) ; return; }
      s.pos++; persist(); renderPlay(); window.scrollTo(0, 0);
    } else if (act === 'prev' && s) { if (s.pos) { s.pos--; persist(); renderPlay(); window.scrollTo(0, 0); } }
    else if (act === 'goto' && s) { s.pos = +el.getAttribute('data-i'); persist(); renderPlay(); window.scrollTo(0, 0); }
    else if (act === 'submit' && s) submit(false);
    else if (act === 'quit') {
      if (s.mode === 'end' && !confirm('Thoát? Bài làm dở sẽ được lưu để làm tiếp sau.')) return;
      persist(); var b = s.back; session = null; location.hash = b;
    } else if (act === 'rfilter') { reviewFilter = el.getAttribute('data-f'); renderReview(); }
    else if (act === 'retrywrong' && s) {
      var wr = s.refs.filter(function (r, i) { return s.ans[i] !== getQ(r).a; });
      reviewFilter = 'all'; session = null; newSession(shuffle(wr), s.title + ' (câu sai)', { shufOpt: true, back: s.back });
    } else if (act === 'finish') { session = null; }
    else if (act === 'resume') { if (!session) restore(); }
    else if (act === 'discard') { if (confirm('Bỏ bài đang làm dở?')) { S.cur = null; session = null; save(); route(); } }
    else if (act === 'reset') { if (confirm('Xóa toàn bộ tiến độ của bộ linhht37?')) { try { localStorage.removeItem(KEY); } catch (x) { /* ignore */ } load(); session = null; route(); } }
  });

  if (!location.hash) history.replaceState(null, '', '#/');
  route();
})();
