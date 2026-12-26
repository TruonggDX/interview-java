// Kiểm tra dữ liệu bộ linhht37. Dùng: node validate-lh.js b1 e03 all
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, 'lh');
const LESSONS = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'sp'];
const EXAMS = Array.from({ length: 10 }, (_, i) => 'e' + String(i + 1).padStart(2, '0'));
const MIN = { b1: 45, b2: 35, b3: 45, b4: 45, b5: 40, b6: 45, b7: 40, sp: 40 };

function load(rel) {
  const f = path.join(root, rel);
  if (!fs.existsSync(f)) return null;
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: rel });
  return ctx.window.LH;
}
let args = process.argv.slice(2).map(a => path.basename(a).replace(/\.js$/, ''));
if (!args.length || args.includes('all')) args = [...LESSONS, ...EXAMS];
let bad = 0;
const allQ = new Map();
const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();

function checkQ(q, tag, errs, secCount) {
  if (typeof q.q !== 'string' || q.q.length < 8) errs.push(tag + ' thiếu q');
  if (!Array.isArray(q.o) || q.o.length !== 4) errs.push(tag + ' phải có đúng 4 lựa chọn');
  else {
    if (q.o.some(x => typeof x !== 'string' || !x.trim())) errs.push(tag + ' lựa chọn rỗng');
    if (new Set(q.o.map(norm)).size !== 4) errs.push(tag + ' có lựa chọn trùng nhau');
    if (q.o.some(x => /^[A-D][.)]\s/.test(x))) errs.push(tag + ' lựa chọn còn tiền tố "A."');
    if (q.o.some(x => /tất cả đều đúng|không đáp án nào|all of the above/i.test(x))) errs.push(tag + ' dùng "tất cả đều đúng"');
  }
  if (![0, 1, 2, 3].includes(q.a)) errs.push(tag + ' a phải là 0..3');
  if (typeof q.e !== 'string' || q.e.length < 20) errs.push(tag + ' thiếu giải thích e');
  if (secCount != null && q.s != null && !(Number.isInteger(q.s) && q.s >= 0 && q.s < secCount)) errs.push(tag + ' s ngoài phạm vi mục (' + q.s + '/' + secCount + ')');
}
function dist(qs) { const d = [0, 0, 0, 0]; qs.forEach(q => d[q.a]++); return d; }
function skew(qs, errs, name) {
  const d = dist(qs), n = qs.length;
  if (d.some(x => x / n < 0.15 || x / n > 0.36)) errs.push(name + ' đáp án lệch: ' + d.join('/'));
  return d;
}

for (const id of args) {
  const errs = [];
  let info = '';
  try {
    if (LESSONS.includes(id)) {
      const les = (load('lessons/' + id + '.js') || {}).lessons, qz = (load('quiz/' + id + '.js') || {}).quiz;
      if (!les || !les[id]) errs.push('thiếu lh/lessons/' + id + '.js');
      else {
        const L = les[id];
        if (L.length < 10 || L.length > 20) errs.push('số mục bài học ' + L.length + ' (cần 10–20)');
        L.forEach((s, i) => {
          if (!s.h || s.h.length > 70) errs.push('mục ' + i + ': tiêu đề rỗng/quá dài');
          if (!s.md || s.md.length < 250) errs.push('mục ' + i + ' (' + s.h + '): nội dung quá ngắn');
          if ((s.md.match(/```/g) || []).length % 2) errs.push('mục ' + i + ': code fence lệch');
          if ((s.md.match(/\*\*/g) || []).length % 2) errs.push('mục ' + i + ': ** không đóng');
          if (/^#+ /m.test(s.md)) errs.push('mục ' + i + ': dùng heading #');
        });
        info += 'mục=' + L.length + ' ';
      }
      if (!qz || !qz[id]) errs.push('thiếu lh/quiz/' + id + '.js');
      else {
        const Q = qz[id], secs = les && les[id] ? les[id].length : null;
        if (Q.length < MIN[id]) errs.push('chỉ ' + Q.length + ' câu (cần ≥' + MIN[id] + ')');
        Q.forEach((q, i) => { checkQ(q, 'câu ' + (i + 1), errs, secs); if (q.s == null) errs.push('câu ' + (i + 1) + ' thiếu s'); });
        const seen = new Set();
        Q.forEach((q, i) => { const k = norm(q.q); if (seen.has(k)) errs.push('câu ' + (i + 1) + ' trùng câu hỏi'); seen.add(k); allQ.set(id + '#' + (i + 1), k); });
        info += 'câu=' + Q.length + ' đáp án=' + skew(Q, errs, 'quiz').join('/');
      }
    } else if (EXAMS.includes(id)) {
      const ex = (load('exams/' + id + '.js') || {}).exams;
      if (!ex || !ex[id]) errs.push('thiếu lh/exams/' + id + '.js');
      else {
        const E = ex[id];
        ['title', 'level', 'desc'].forEach(k => { if (!E[k]) errs.push('thiếu ' + k); });
        if (!(E.minutes > 0)) errs.push('thiếu minutes');
        if (!Array.isArray(E.qs) || E.qs.length !== 60) errs.push('cần đúng 60 câu, đang có ' + (E.qs || []).length);
        else {
          E.qs.forEach((q, i) => { checkQ(q, 'câu ' + (i + 1), errs, null); if (![...LESSONS].includes(q.t)) errs.push('câu ' + (i + 1) + ' thiếu/sai t'); });
          const seen = new Set();
          E.qs.forEach((q, i) => { const k = norm(q.q); if (seen.has(k)) errs.push('câu ' + (i + 1) + ' trùng câu hỏi'); seen.add(k); });
          info += 'câu=60 đáp án=' + skew(E.qs, errs, 'đề').join('/') + ' ';
          const byT = {}; E.qs.forEach(q => byT[q.t] = (byT[q.t] || 0) + 1);
          info += JSON.stringify(byT);
        }
      }
    } else errs.push('id không hợp lệ');
  } catch (e) { errs.push('lỗi đọc file: ' + e.message); }
  if (errs.length) { bad++; console.log('✘ ' + id + ' ' + info); errs.slice(0, 25).forEach(m => console.log('   - ' + m)); if (errs.length > 25) console.log('   … +' + (errs.length - 25) + ' lỗi'); }
  else console.log('OK ' + id + ' ' + info);
}
process.exit(bad ? 1 : 0);
