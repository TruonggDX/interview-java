(function () {
  'use strict';
  var M = window.MANIFEST, D = window.QUIZ_DATA || {}, TH = window.THEORY || {};
  var TOPICS = {}, ORDER = [];
  M.forEach(function (g) {
    g.topics.forEach(function (t) { TOPICS[t[0]] = { id: t[0], name: t[1], g: g.g }; ORDER.push(t[0]); });
  });

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $('#main');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) {
    var parts = String(s).split('```');
    return parts.map(function (p, i) {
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
        out.push('<blockquote>' + inl(q.join(' ')) + '</blockquote>'); continue;
      }
      var para = [];
      while (i < L.length && L[i].trim() && !FENCE.test(L[i]) && !TBL.test(L[i]) && !UL.test(L[i]) && !OL.test(L[i]) && !BQ.test(L[i])) para.push(L[i++]);
      if (!para.length) para.push(L[i++]);
      out.push('<p>' + inl(para.join(' ')) + '</p>');
    }
    return out.join('');
  }
  function data(id) { var d = D[id]; return d ? { essays: d.essays || [], mcqs: d.mcqs || [] } : { essays: [], mcqs: [] }; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pct(x) { return Math.round(x * 100); }
  function cls(p) { return p >= 70 ? 'hi' : p >= 40 ? 'mid' : 'lo'; }

  /* ---------- storage ---------- */
  var KEY = 'jiq.v1', S;
  function load() { try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; } S.essay = S.essay || {}; S.mcq = S.mcq || {}; S.hist = S.hist || []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }
  load();
  function essayRec(t, i) { return (S.essay[t] || {})[i]; }
  function mcqRec(t, i) { return (S.mcq[t] || {})[i]; }

  /* ---------- mastery ---------- */
  function mcqStats(t) {
    var n = data(t).mcqs.length, ok = 0, seen = 0;
    for (var i = 0; i < n; i++) { var r = mcqRec(t, i); if (r) { seen++; if (r.l) ok++; } }
    return { n: n, ok: ok, seen: seen, m: n ? ok / n : 0 };
  }
  function essayStats(t) {
    var n = data(t).essays.length, sum = 0, seen = 0;
    for (var i = 0; i < n; i++) { var r = essayRec(t, i); if (r) { seen++; sum += r.s; } }
    return { n: n, seen: seen, m: n ? sum / n / 100 : 0 };
  }
  function topicM(t) {
    var a = mcqStats(t), b = essayStats(t);
    if (a.n && b.n) return (a.m + b.m) / 2;
    return a.n ? a.m : b.n ? b.m : 0;
  }
  function overall() {
    var tot = 0, k = 0;
    ORDER.forEach(function (t) { var d = data(t); if (d.mcqs.length || d.essays.length) { tot += topicM(t); k++; } });
    return k ? tot / k : 0;
  }
  function level(p) {
    return p < 15 ? 'Mới bắt đầu' : p < 40 ? 'Đang làm quen' : p < 60 ? 'Nắm cơ bản' : p < 80 ? 'Khá vững' : p < 92 ? 'Vững' : 'Thành thạo';
  }

  /* ---------- essay grading ---------- */
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9+#]+/g, ' ').trim();
  }
  function hasKw(text, kw) {
    var k = norm(kw); if (!k) return false;
    if (k.length <= 3) return (' ' + text + ' ').indexOf(' ' + k + ' ') >= 0;
    return text.indexOf(k) >= 0;
  }
  function grade(e, answer) {
    var text = norm(answer), got = [], miss = [];
    (e.kw || []).forEach(function (g) {
      (g.some(function (k) { return hasKw(text, k); }) ? got : miss).push(g[0]);
    });
    var total = got.length + miss.length;
    var score = text.length < 12 || !total ? 0 : Math.round(got.length / total * 100);
    return { score: score, got: got, miss: miss };
  }

  /* ---------- sidebar ---------- */
  var openGroups = {}, openTopics = {};
  function renderNav(route) {
    var q = norm($('#search').value), h = '';
    h += '<a class="nav-link lh-link" href="linhht37.html">🎓 linhht37 · Java, SQL, Spring ›</a>';
    h += '<a class="nav-link' + (route.name === 'home' ? ' active' : '') + '" href="#/">🏠 Trang chủ</a>';
    h += '<a class="nav-link' + (route.name === 'stats' ? ' active' : '') + '" href="#/stats">📊 Đánh giá năng lực</a>';
    M.forEach(function (g, gi) {
      var list = g.topics.filter(function (t) { return !q || norm(t[1]).indexOf(q) >= 0; });
      if (!list.length) return;
      var inRoute = !!(route.t && TOPICS[route.t] && TOPICS[route.t].g === g.g);
      var gOpen = q ? true : openGroups[gi] !== undefined ? openGroups[gi] : inRoute;
      h += '<div class="grp' + (gOpen ? '' : ' closed') + '"><button class="grp-h" data-grp="' + gi + '"><span>' + g.icon + ' ' + esc(g.g) + '</span><span class="chev">▾</span></button><div class="grp-b">';
      list.forEach(function (t) {
        var id = t[0], d = data(id), open = q ? true : openTopics[id] !== undefined ? openTopics[id] : route.t === id;
        h += '<div class="topic' + (open ? ' open' : '') + '"><button class="topic-h" data-topic="' + id + '"><span class="nm">' + esc(t[1]) + '</span><span class="dot"><i style="width:' + pct(topicM(id)) + '%"></i></span></button><div class="sub">';
        h += '<a href="#/t/' + id + '" class="' + (route.t === id && !route.kind ? 'active' : '') + '">Tổng quan</a>';
        h += '<a href="#/t/' + id + '/theory" class="' + (route.t === id && route.kind === 'theory' ? 'active' : '') + '">📖 Lý thuyết <span class="cnt">' + (TH[id] || []).length + '</span></a>';
        h += '<a href="#/t/' + id + '/essay" class="' + (route.t === id && route.kind === 'essay' ? 'active' : '') + '">✍️ Tự luận <span class="cnt">' + d.essays.length + '</span></a>';
        h += '<a href="#/t/' + id + '/mcq" class="' + (route.t === id && route.kind === 'mcq' ? 'active' : '') + '">✅ Trắc nghiệm <span class="cnt">' + d.mcqs.length + '</span></a>';
        h += '</div></div>';
      });
      h += '</div></div>';
    });
    $('#nav').innerHTML = h;
  }
  $('#nav').addEventListener('click', function (e) {
    var g = e.target.closest('[data-grp]'), t = e.target.closest('[data-topic]');
    if (g) { var i = g.getAttribute('data-grp'), nowClosed = !g.parentNode.classList.contains('closed'); openGroups[i] = !nowClosed; g.parentNode.classList.toggle('closed', nowClosed); }
    else if (t) { var id = t.getAttribute('data-topic'); openTopics[id] = !t.parentNode.classList.contains('open'); t.parentNode.classList.toggle('open', openTopics[id]); }
  });
  $('#search').addEventListener('input', function () { renderNav(curRoute); });
  function menu(open) { document.body.classList.toggle('menu-open', open); }
  $('#menuBtn').onclick = function () { menu(true); };
  $('#closeBtn').onclick = $('#overlay').onclick = function () { menu(false); };

  /* ---------- router ---------- */
  var curRoute = { name: 'home' }, session = null;
  function parse() {
    var p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!p.length) return { name: 'home' };
    if (p[0] === 'stats') return { name: 'stats' };
    if (p[0] === 'play') return { name: 'play', kind: 'mcq' };
    if (p[0] === 't' && TOPICS[p[1]]) {
      var r = { name: 'topic', t: p[1] };
      if (p[2] === 'theory') { r.kind = 'theory'; r.name = 'theory'; }
      else if (p[2] === 'essay') { r.kind = 'essay'; if (p[3] !== undefined) { r.name = 'essayQ'; r.i = +p[3]; } else r.name = 'essayList'; }
      else if (p[2] === 'mcq') { r.kind = 'mcq'; r.name = p[3] === 'play' ? 'play' : 'mcqHome'; }
      return r;
    }
    return { name: 'home' };
  }
  function route() {
    curRoute = parse();
    menu(false);
    renderNav(curRoute);
    var r = curRoute;
    if (r.name === 'home') pageHome();
    else if (r.name === 'stats') pageStats();
    else if (r.name === 'topic') pageTopic(r.t);
    else if (r.name === 'theory') pageTheory(r.t);
    else if (r.name === 'essayList') pageEssayList(r.t);
    else if (r.name === 'essayQ') pageEssayQ(r.t, r.i);
    else if (r.name === 'mcqHome') pageMcqHome(r.t);
    else if (r.name === 'play') { if (session) renderQuiz(); else location.hash = r.t ? '#/t/' + r.t + '/mcq' : '#/'; }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- pages ---------- */
  function bar(p, ok) { return '<div class="bar' + (ok ? ' ok' : '') + '"><i style="width:' + p + '%"></i></div>'; }
  function crumbs(t, last) {
    return '<div class="crumbs"><a href="#/">Trang chủ</a> › ' + esc(TOPICS[t].g) + ' › <a href="#/t/' + t + '">' + esc(TOPICS[t].name) + '</a>' + (last ? ' › ' + last : '') + '</div>';
  }
  function tabs(t, kind) {
    return '<div class="tabs"><a href="#/t/' + t + '/theory" class="' + (kind === 'theory' ? 'active' : '') + '">📖 Lý thuyết</a><a href="#/t/' + t + '/essay" class="' + (kind === 'essay' ? 'active' : '') + '">✍️ Tự luận</a><a href="#/t/' + t + '/mcq" class="' + (kind === 'mcq' ? 'active' : '') + '">✅ Trắc nghiệm</a></div>';
  }

  function pageHome() {
    var tm = 0, te = 0, any = 0;
    ORDER.forEach(function (t) { var d = data(t); tm += d.mcqs.length; te += d.essays.length; });
    var ov = pct(overall());
    var h = '<h1 class="page-h">Luyện phỏng vấn Java</h1><p class="lead">' + tm + ' câu trắc nghiệm · ' + te + ' câu tự luận · ' + ORDER.length + ' chủ đề</p>';
    h += '<div class="card"><div class="sum"><div class="ring" style="--p:' + ov + '"><b>' + ov + '%</b></div><div><h3>' + level(ov) + '</h3><p class="lead" style="margin:4px 0 0">Mức độ nắm kiến thức tổng thể</p></div></div>';
    h += '<div class="btn-row"><button class="btn primary" data-act="mix">🎲 Kiểm tra tổng hợp (30 câu)</button><button class="btn" data-act="mixwrong">🔁 Ôn câu sai</button><a class="btn" href="#/stats">📊 Xem đánh giá</a></div></div>';
    M.forEach(function (g) {
      h += '<h2 style="margin:22px 0 12px">' + g.icon + ' ' + esc(g.g) + '</h2><div class="grid">';
      g.topics.forEach(function (t) {
        var d = data(t[0]), m = pct(topicM(t[0]));
        h += '<a class="tile" href="#/t/' + t[0] + '"><h3>' + esc(t[1]) + '</h3><div class="meta">✅ ' + d.mcqs.length + ' trắc nghiệm · ✍️ ' + d.essays.length + ' tự luận</div>' + bar(m, m >= 80) + '<div class="meta" style="margin-top:6px">Nắm ' + m + '%</div></a>';
      });
      h += '</div>';
    });
    main.innerHTML = h;
  }

  function pageTopic(t) {
    var d = data(t), a = mcqStats(t), b = essayStats(t);
    var h = crumbs(t) + '<h1 class="page-h">' + esc(TOPICS[t].name) + '</h1>' + tabs(t, '');
    if (!d.mcqs.length && !d.essays.length && !(TH[t] || []).length) { main.innerHTML = h + '<div class="card empty">Chủ đề này đang được cập nhật.</div>'; return; }
    var th = TH[t] || [];
    h += '<div class="cards-row"><div class="card"><h3>📖 Lý thuyết</h3><p class="lead" style="margin:6px 0 0">' + th.length + ' mục · đọc nhanh trước khi luyện</p><div class="btn-row"><a class="btn primary" href="#/t/' + t + '/theory">Đọc lý thuyết</a></div></div>';
    h += '<div class="card"><h3>✍️ Tự luận</h3><p class="lead" style="margin:6px 0 0">' + d.essays.length + ' câu · đã làm ' + b.seen + ' · điểm TB ' + pct(b.m) + '%</p>' + bar(pct(b.m)) + '<div class="btn-row"><a class="btn primary" href="#/t/' + t + '/essay">Vào luyện tự luận</a></div></div>';
    h += '<div class="card"><h3>✅ Trắc nghiệm</h3><p class="lead" style="margin:6px 0 0">' + d.mcqs.length + ' câu · đã làm ' + a.seen + ' · đang nắm ' + a.ok + '/' + a.n + '</p>' + bar(pct(a.m), true) + '<div class="btn-row"><a class="btn primary" href="#/t/' + t + '/mcq">Vào luyện trắc nghiệm</a></div></div></div>';
    main.innerHTML = h;
  }

  /* theory */
  function pageTheory(t) {
    var sec = TH[t] || [], h = crumbs(t, 'Lý thuyết') + '<h1 class="page-h">' + esc(TOPICS[t].name) + '</h1>' + tabs(t, 'theory');
    if (!sec.length) { main.innerHTML = h + '<div class="card empty">Chưa có nội dung lý thuyết cho chủ đề này.</div>'; return; }
    var toc = sec.map(function (s, i) { return '<a href="#/t/' + t + '/theory" data-sec="' + i + '"><span>' + (i + 1) + '</span>' + esc(s.h) + '</a>'; }).join('');
    h += '<details class="toc-m card"><summary>📑 Mục lục (' + sec.length + ' mục)</summary><div class="toc-list">' + toc + '</div></details>';
    h += '<div class="th-layout"><div class="th-body">';
    sec.forEach(function (s, i) { h += '<section class="card th-sec" id="th-' + i + '"><h2><em>' + (i + 1) + '</em>' + esc(s.h) + '</h2><div class="md">' + md(s.md) + '</div></section>'; });
    h += '<div class="btn-row"><a class="btn primary" href="#/t/' + t + '/mcq">✅ Luyện trắc nghiệm</a><a class="btn" href="#/t/' + t + '/essay">✍️ Luyện tự luận</a></div></div>';
    h += '<aside class="toc"><b>Mục lục</b><div class="toc-list">' + toc + '</div></aside></div>';
    main.innerHTML = h;
  }

  /* essay */
  var essayFilter = 'all';
  function pageEssayList(t) {
    var d = data(t), h = crumbs(t, 'Tự luận') + '<h1 class="page-h">Tự luận</h1>' + tabs(t, 'essay');
    if (!d.essays.length) { main.innerHTML = h + '<div class="card empty">Chưa có câu tự luận.</div>'; return; }
    var f = essayFilter;
    h += '<div>' + [['all', 'Tất cả'], ['new', 'Chưa làm'], ['weak', 'Cần ôn']].map(function (x) { return '<button class="chip' + (f === x[0] ? ' ok' : '') + '" data-filter="' + x[0] + '" style="border:0;cursor:pointer;min-height:36px">' + x[1] + '</button>'; }).join('') + '</div><div class="list" style="margin-top:10px">';
    var shown = 0;
    d.essays.forEach(function (e, i) {
      var r = essayRec(t, i);
      if (f === 'new' && r) return;
      if (f === 'weak' && !(r && r.s < 70)) return;
      shown++;
      h += '<a class="item" href="#/t/' + t + '/essay/' + i + '"><span class="n">' + (i + 1) + '</span><span class="t">' + esc(e.q) + '</span>' + (r ? '<span class="sc ' + cls(r.s) + '">' + r.s + '%</span>' : '') + '</a>';
    });
    if (!shown) h += '<div class="empty">Không có câu nào trong mục này.</div>';
    main.innerHTML = h + '</div>';
  }

  function pageEssayQ(t, i) {
    var d = data(t), e = d.essays[i];
    if (!e) { location.hash = '#/t/' + t + '/essay'; return; }
    var r = essayRec(t, i);
    var h = crumbs(t, '<a href="#/t/' + t + '/essay">Tự luận</a>') + '<div class="nav-q"><span>Câu ' + (i + 1) + '/' + d.essays.length + '</span><span>' + (r ? 'Lần trước: ' + r.s + '%' : 'Chưa làm') + '</span></div>';
    h += '<div class="card"><div class="q-text">' + fmt(e.q) + '</div><textarea id="ans" placeholder="Nhập câu trả lời của bạn…" autocomplete="off">' + esc(r && r.a || '') + '</textarea>';
    h += '<div class="btn-row"><button class="btn primary" data-act="grade">Chấm điểm</button><button class="btn" data-act="reveal">Xem đáp án</button></div><div id="res"></div></div>';
    h += '<div class="btn-row">' + (i > 0 ? '<a class="btn ghost" href="#/t/' + t + '/essay/' + (i - 1) + '">← Câu trước</a>' : '') + (i < d.essays.length - 1 ? '<a class="btn" href="#/t/' + t + '/essay/' + (i + 1) + '">Câu tiếp →</a>' : '<a class="btn" href="#/t/' + t + '/essay">Về danh sách</a>') + '</div>';
    main.innerHTML = h;
  }
  function showResult(t, i, g) {
    var e = data(t).essays[i], r = essayRec(t, i);
    var h = '<div class="result">';
    if (g) {
      h += '<div class="sum"><div class="ring" style="--p:' + g.score + ';--c:var(--' + (g.score >= 70 ? 'ok' : g.score >= 40 ? 'warn' : 'bad') + ')"><b>' + g.score + '%</b></div><div><b>' + (g.score >= 70 ? 'Rất tốt!' : g.score >= 40 ? 'Tạm ổn, còn thiếu ý' : 'Cần ôn lại') + '</b><div class="meta" style="color:var(--muted);font-size:14px">Khớp ' + g.got.length + '/' + (g.got.length + g.miss.length) + ' ý chính</div></div></div>';
      if (g.got.length) h += '<p><b>Đã có:</b><br>' + g.got.map(function (k) { return '<span class="chip ok">' + esc(k) + '</span>'; }).join('') + '</p>';
      if (g.miss.length) h += '<p><b>Còn thiếu:</b><br>' + g.miss.map(function (k) { return '<span class="chip bad">' + esc(k) + '</span>'; }).join('') + '</p>';
    }
    h += '<b>Đáp án mẫu</b><div class="model">' + fmt(e.a) + '</div>';
    h += '<p style="color:var(--muted);font-size:14px;margin-bottom:0">Chấm theo từ khóa nên có thể bỏ sót cách diễn đạt khác. Bạn tự đánh giá lại:</p><div class="btn-row"><button class="btn" data-act="self" data-v="100">✅ Mình đã nắm</button><button class="btn" data-act="self" data-v="20">🔁 Cần ôn lại</button></div></div>';
    $('#res').innerHTML = h;
  }

  /* mcq */
  function pageMcqHome(t) {
    var d = data(t), s = mcqStats(t), h = crumbs(t, 'Trắc nghiệm') + '<h1 class="page-h">Trắc nghiệm</h1>' + tabs(t, 'mcq');
    if (!d.mcqs.length) { main.innerHTML = h + '<div class="card empty">Chưa có câu trắc nghiệm.</div>'; return; }
    var wrong = 0, unseen = 0;
    d.mcqs.forEach(function (q, i) { var r = mcqRec(t, i); if (!r) unseen++; else if (!r.l) wrong++; });
    h += '<div class="card"><div class="sum"><div class="ring" style="--p:' + pct(s.m) + '"><b>' + pct(s.m) + '%</b></div><div><b>' + s.ok + '/' + s.n + ' câu đang nắm</b><div style="color:var(--muted);font-size:14px">Đã làm ' + s.seen + ' · làm sai ' + wrong + ' · chưa làm ' + unseen + '</div></div></div></div>';
    h += '<h3>Chọn chế độ luyện</h3><div class="mode-grid">';
    h += mode('all', 'Tất cả', d.mcqs.length + ' câu, xáo trộn', 1);
    h += mode('10', '10 câu ngẫu nhiên', 'Luyện nhanh', d.mcqs.length >= 1);
    h += mode('20', '20 câu ngẫu nhiên', 'Vừa sức', d.mcqs.length > 10);
    h += mode('unseen', 'Câu chưa làm', unseen + ' câu', unseen);
    h += mode('wrong', 'Ôn câu sai', wrong + ' câu', wrong);
    main.innerHTML = h + '</div>';
  }
  function mode(k, a, b, on) { return '<button class="mode" data-act="start" data-mode="' + k + '"' + (on ? '' : ' disabled') + '><b>' + a + '</b><span>' + b + '</span></button>'; }

  function startSession(refs, title, back) {
    session = { refs: refs, pos: 0, results: [], title: title, back: back, picked: null, perm: null };
    location.hash = back.indexOf('#/t/') === 0 ? back + '/play' : '#/play';
    if (location.hash === '#/play' || /\/play$/.test(location.hash)) route();
  }
  function topicRefs(t, filter) {
    var out = [];
    data(t).mcqs.forEach(function (q, i) { var r = mcqRec(t, i); if (filter(r)) out.push({ t: t, i: i }); });
    return out;
  }
  function allRefs(filter) { var out = []; ORDER.forEach(function (t) { out = out.concat(topicRefs(t, filter)); }); return out; }

  function renderQuiz() {
    var s = session; if (!s) return;
    if (s.pos >= s.refs.length) return renderSummary();
    var ref = s.refs[s.pos], q = data(ref.t).mcqs[ref.i];
    if (!s.perm) s.perm = shuffle([0, 1, 2, 3]);
    var done = s.picked !== null, n = s.refs.length;
    var h = '<div class="quiz-head"><span>' + esc(s.title) + '</span><button class="btn ghost" data-act="quit" style="min-height:40px;padding:6px 12px">Thoát</button></div>';
    h += bar(Math.round(s.pos / n * 100)) + '<div class="quiz-head" style="margin:8px 0 12px"><span>Câu ' + (s.pos + 1) + '/' + n + '</span><span>✔ ' + s.results.filter(function (x) { return x.ok; }).length + ' · ✘ ' + s.results.filter(function (x) { return !x.ok; }).length + '</span></div>';
    h += '<div class="card"><div class="chip">' + esc(TOPICS[ref.t].name) + '</div><div class="q-text">' + fmt(q.q) + '</div><div class="opts">';
    s.perm.forEach(function (oi, k) {
      var c = '';
      if (done) { if (oi === q.a) c = ' ok'; else if (k === s.picked) c = ' bad'; }
      h += '<button class="opt' + c + '" data-act="pick" data-k="' + k + '"' + (done ? ' disabled' : '') + '><span class="k">' + 'ABCD'[k] + '</span><span class="tx">' + fmt(q.o[oi]) + '</span></button>';
    });
    h += '</div>';
    if (done) h += '<div class="explain"><b>' + (s.perm[s.picked] === q.a ? '🎉 Chính xác!' : '❌ Chưa đúng') + '</b>\n' + fmt(q.e || '') + '</div>';
    h += '</div>';
    if (done) h += '<div class="sticky-bar"><button class="btn primary" data-act="next">' + (s.pos + 1 >= n ? 'Xem kết quả' : 'Câu tiếp →') + '</button></div>';
    main.innerHTML = h;
  }
  function renderSummary() {
    var s = session, n = s.refs.length, ok = s.results.filter(function (x) { return x.ok; }).length, p = pct(ok / n);
    if (!s.saved) { s.saved = true; S.hist.unshift({ ts: Date.now(), title: s.title, n: n, ok: ok }); S.hist = S.hist.slice(0, 30); save(); }
    var wrong = s.results.filter(function (x) { return !x.ok; });
    var h = '<h1 class="page-h">Kết quả</h1><div class="card"><div class="sum"><div class="ring" style="--p:' + p + ';--c:var(--' + (p >= 70 ? 'ok' : p >= 40 ? 'warn' : 'bad') + ')"><b>' + p + '%</b></div><div><h3>' + ok + '/' + n + ' câu đúng</h3><p class="lead" style="margin:4px 0 0">' + (p >= 80 ? 'Tuyệt vời, bạn nắm khá chắc!' : p >= 50 ? 'Khá ổn, ôn thêm các câu sai nhé.' : 'Cần ôn lại phần này.') + '</p></div></div><div class="btn-row">';
    if (wrong.length) h += '<button class="btn primary" data-act="retrywrong">🔁 Làm lại ' + wrong.length + ' câu sai</button>';
    h += '<a class="btn" href="' + s.back + '" data-act="finish">Quay lại</a></div></div>';
    if (wrong.length) {
      h += '<h3 style="margin:18px 0 10px">Các câu làm sai</h3>';
      wrong.forEach(function (x) {
        var q = data(x.t).mcqs[x.i];
        h += '<div class="card"><div class="q-text">' + fmt(q.q) + '</div><p><span class="chip ok">Đáp án đúng</span> ' + fmt(q.o[q.a]) + '</p><div class="explain">' + fmt(q.e || '') + '</div></div>';
      });
    }
    main.innerHTML = h;
  }

  /* ---------- stats ---------- */
  function pageStats() {
    var ov = pct(overall()), tm = 0, okm = 0, te = 0, sume = 0, rows = [];
    ORDER.forEach(function (t) {
      var a = mcqStats(t), b = essayStats(t);
      if (!a.n && !b.n) return;
      tm += a.n; okm += a.ok; te += b.n; sume += b.m * b.n;
      rows.push({ t: t, m: topicM(t), a: a, b: b });
    });
    var h = '<h1 class="page-h">Đánh giá năng lực</h1><p class="lead">Dựa trên kết quả trắc nghiệm gần nhất của từng câu và điểm tự luận.</p>';
    h += '<div class="card"><div class="sum"><div class="ring" style="--p:' + ov + '"><b>' + ov + '%</b></div><div><h3>' + level(ov) + '</h3><p class="lead" style="margin:4px 0 0">Trắc nghiệm nắm ' + okm + '/' + tm + ' câu<br>Tự luận trung bình ' + (te ? pct(sume / te / 100) : 0) + '%</p></div></div></div>';
    var weak = rows.filter(function (r) { return r.a.seen + r.b.seen > 0 && r.m < 0.7; }).sort(function (x, y) { return x.m - y.m; }).slice(0, 5);
    var fresh = rows.filter(function (r) { return !r.a.seen && !r.b.seen; }).length;
    h += '<div class="card"><h3>Gợi ý ôn tập</h3>';
    if (weak.length) h += '<p>Cần ôn trước:</p>' + weak.map(function (r) { return '<a class="chip warn" href="#/t/' + r.t + '">' + esc(TOPICS[r.t].name) + ' · ' + pct(r.m) + '%</a>'; }).join('');
    else h += '<p style="margin:0">Chưa có chủ đề nào yếu.' + (fresh ? ' Còn ' + fresh + ' chủ đề chưa bắt đầu.' : ' Tiếp tục duy trì!') + '</p>';
    h += '<div class="btn-row"><button class="btn primary" data-act="mixwrong">🔁 Ôn tất cả câu sai</button><button class="btn" data-act="mix">🎲 Kiểm tra tổng hợp</button></div></div>';
    h += '<div class="stat-cols"><div class="card"><h3 style="margin-bottom:10px">Theo nhóm</h3>';
    M.forEach(function (g) {
      var rs = rows.filter(function (r) { return TOPICS[r.t].g === g.g; });
      if (!rs.length) return;
      var m = pct(rs.reduce(function (s, r) { return s + r.m; }, 0) / rs.length);
      h += '<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between"><span>' + g.icon + ' ' + esc(g.g) + '</span><b>' + m + '%</b></div>' + bar(m, m >= 80) + '</div>';
    });
    h += '</div><div class="card"><h3 style="margin-bottom:6px">Chi tiết từng chủ đề</h3><div style="overflow-x:auto"><table class="table"><tr><th>Chủ đề</th><th class="num">TN</th><th class="num">TL</th><th class="num">Nắm</th></tr>';
    rows.slice().sort(function (x, y) { return x.m - y.m; }).forEach(function (r) {
      h += '<tr><td><a href="#/t/' + r.t + '" style="color:var(--primary)">' + esc(TOPICS[r.t].name) + '</a></td><td class="num">' + r.a.ok + '/' + r.a.n + '</td><td class="num">' + pct(r.b.m) + '%</td><td class="num"><b>' + pct(r.m) + '%</b></td></tr>';
    });
    h += '</table></div></div></div>';
    if (S.hist.length) {
      h += '<div class="card"><h3 style="margin-bottom:6px">Lần luyện gần đây</h3><table class="table">';
      S.hist.slice(0, 10).forEach(function (x) {
        var d = new Date(x.ts), p = pct(x.ok / x.n);
        h += '<tr><td>' + esc(x.title) + '<div style="color:var(--muted);font-size:12px">' + d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + '</div></td><td class="num">' + x.ok + '/' + x.n + '</td><td class="num"><span class="sc ' + cls(p) + '" style="padding:2px 9px;border-radius:99px;font-weight:700">' + p + '%</span></td></tr>';
      });
      h += '</table></div>';
    }
    h += '<div class="btn-row"><button class="btn ghost" data-act="reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button></div>';
    main.innerHTML = h;
  }

  /* ---------- actions ---------- */
  main.addEventListener('click', function (e) {
    var sc = e.target.closest('[data-sec]');
    if (sc) {
      e.preventDefault();
      var tg = document.getElementById('th-' + sc.getAttribute('data-sec')), dt = $('.toc-m');
      if (dt) dt.open = false;
      if (tg) tg.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var f = e.target.closest('[data-filter]');
    if (f) { essayFilter = f.getAttribute('data-filter'); return pageEssayList(curRoute.t); }
    var el = e.target.closest('[data-act]'); if (!el) return;
    var act = el.getAttribute('data-act'), r = curRoute, s = session;
    if (act === 'grade') {
      var txt = $('#ans').value, e0 = data(r.t).essays[r.i], g = grade(e0, txt);
      if (g.score === 0 && norm(txt).length < 12) { $('#res').innerHTML = '<p class="chip warn" style="margin-top:12px">Hãy viết câu trả lời dài hơn một chút rồi chấm điểm nhé.</p>'; return; }
      (S.essay[r.t] = S.essay[r.t] || {})[r.i] = { s: g.score, a: txt, ts: Date.now() }; save();
      showResult(r.t, r.i, g); renderNav(r);
      $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act === 'reveal') {
      showResult(r.t, r.i, null); $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act === 'self') {
      var v = +el.getAttribute('data-v'), old = essayRec(r.t, r.i) || { a: $('#ans').value };
      (S.essay[r.t] = S.essay[r.t] || {})[r.i] = { s: v, a: $('#ans').value || old.a, ts: Date.now() }; save(); renderNav(r);
      el.textContent = 'Đã lưu ✓';
    } else if (act === 'start') {
      var m = el.getAttribute('data-mode'), refs;
      if (m === 'unseen') refs = topicRefs(r.t, function (x) { return !x; });
      else if (m === 'wrong') refs = topicRefs(r.t, function (x) { return x && !x.l; });
      else refs = topicRefs(r.t, function () { return true; });
      refs = shuffle(refs); if (m === '10' || m === '20') refs = refs.slice(0, +m);
      startSession(refs, TOPICS[r.t].name, '#/t/' + r.t + '/mcq');
    } else if (act === 'mix' || act === 'mixwrong') {
      var all = shuffle(allRefs(act === 'mix' ? function () { return true; } : function (x) { return x && !x.l; }));
      if (!all.length) { alert(act === 'mix' ? 'Chưa có câu hỏi nào.' : 'Chưa có câu sai nào để ôn. Hãy làm vài bài trắc nghiệm trước!'); return; }
      startSession(act === 'mix' ? all.slice(0, 30) : all.slice(0, 40), act === 'mix' ? 'Kiểm tra tổng hợp' : 'Ôn câu sai', '#/');
    } else if (act === 'pick' && s && s.picked === null) {
      var k = +el.getAttribute('data-k'), ref = s.refs[s.pos], q = data(ref.t).mcqs[ref.i], ok = s.perm[k] === q.a;
      s.picked = k; s.results.push({ t: ref.t, i: ref.i, ok: ok });
      var rec = (S.mcq[ref.t] = S.mcq[ref.t] || {})[ref.i] || { c: 0, w: 0, l: 0 };
      if (ok) rec.c++; else rec.w++; rec.l = ok ? 1 : 0;
      S.mcq[ref.t][ref.i] = rec; save(); renderQuiz();
      var ex = $('.explain'); if (ex) ex.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (act === 'next' && s) {
      s.pos++; s.picked = null; s.perm = null; renderQuiz(); window.scrollTo(0, 0);
    } else if (act === 'quit') {
      if (s.results.length && !confirm('Thoát bài? Kết quả các câu đã làm vẫn được lưu.')) return;
      var b = s.back; session = null; location.hash = b;
    } else if (act === 'retrywrong') {
      var wr = s.results.filter(function (x) { return !x.ok; }).map(function (x) { return { t: x.t, i: x.i }; });
      session = { refs: shuffle(wr), pos: 0, results: [], title: s.title + ' (câu sai)', back: s.back, picked: null, perm: null };
      renderQuiz(); window.scrollTo(0, 0);
    } else if (act === 'finish') {
      session = null; renderNav(curRoute);
    } else if (act === 'reset') {
      if (confirm('Xóa toàn bộ kết quả đã lưu?')) { S = { essay: {}, mcq: {}, hist: [] }; save(); route(); }
    }
  });

  if (!location.hash) history.replaceState(null, '', '#/');
  route();
})();
