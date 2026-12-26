
# Spec nội dung bộ linhht37

Nguồn đã trích text (UTF-8) tại `C:\Users\dinhx\AppData\Local\Temp\claude\C--Users-dinhx-interview-quiz\5ae66ca2-4ed2-4c07-a970-4dd11099053a\scratchpad\src\`:
`b1.txt` Java core · `b2.txt` IntelliJ/JDK/Gradle · `b3.txt` HTTP/REST · `b4.txt` SQL cơ bản · `b5.txt` SQL nâng cao · `b6.txt` Thiết kế CSDL · `b7.txt` Tối ưu truy vấn · `spring.txt` slide Spring · `tonghop.txt` bản tổng hợp 7 buổi + Spring (khung mục lục) · `gate2.txt` đề kiểm tra giai đoạn 2 (60 câu có đáp án + giải thích). Dấu `[[pN]]`/`[[sN]]` là số trang/slide. Bảng/code trích từ PDF có thể vỡ định dạng: theo kiến thức đúng. Đọc TOÀN BỘ file nguồn được giao (Read, chia offset/limit).

Môi trường mà tài liệu giả định: **JDK 21, MariaDB 11.4 (auto-commit bật, REPEATABLE READ, strict mode), Gradle, Spring Boot 3**. Đáp án phải đúng với môi trường này.

ID bài học: `b1`..`b7` và `sp` (Spring).

## 1. Bài học: `lh/lessons/<id>.js`

```
window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.lessons["b1"] = [ {"h":"Tiêu đề mục","md":"nội dung markdown-lite"}, ... ];
```
JSON hợp lệ. **Sinh file bằng script Node** (viết nội dung bằng template literal rồi `JSON.stringify`) để khỏi lỗi escape; script đặt trong thư mục scratchpad riêng của bạn (`...\scratchpad\agent-<id>\`), KHÔNG để trong project.

Mục tiêu: bài ôn **ngắn gọn, trọng tâm, đầy đủ, dễ hiểu** cho người mới. Viết lại, hệ thống hóa, không chép nguyên văn, không bỏ ý quan trọng. Trình tự mỗi mục: khái niệm → so sánh/bảng → ví dụ code/SQL (kèm kết quả) → lưu ý.
- 10–18 mục, mỗi mục 100–300 từ (+ code). `h` ≤ 70 ký tự, không đánh số.
- Mục ĐẦU: "Bức tranh tổng quan" (buổi này học gì, vì sao quan trọng, 5–8 ý cốt lõi).
- Mục CUỐI: "Checklist tự kiểm" (8–15 gạch đầu dòng dạng "Tôi giải thích/làm được …").
- Dùng bảng cho mọi so sánh (A vs B), ví dụ chạy được, và callout `> Hay nhầm: ...` (bẫy dễ sai) / `> Hay bị hỏi: ...` / `> Mẹo: ...`.

Markdown-lite (CHỈ dùng những thứ này): đoạn cách nhau dòng trống · `- ` gạch đầu dòng, `1. ` danh sách số (không lồng) · `**đậm**`, `` `code` `` · khối code ```` ```java ```` / ```` ```sql ```` mỗi ``` ở đầu dòng riêng · bảng `| a | b |` + dòng `|---|---|` · callout dòng bắt đầu `> `. Không HTML, không heading `#`.

## 2. Luyện tập theo buổi: `lh/quiz/<id>.js`

```
window.LH.quiz["b1"] = [ {"q":"...","o":["A","B","C","D"],"a":2,"e":"giải thích","s":3}, ... ];
```
- Số câu: b1,b3,b4,b6: 45 · b2: 35 · b5: 40 · b7: 40 · sp: 40.
- `q` câu hỏi (code trong câu dùng khối ``` với \n, bảng dữ liệu đặt trong khối ``` dạng cột căn bằng space). `o` đúng 4 lựa chọn, KHÔNG ghi "A."/"B." trong text. `a` = chỉ số 0–3 của đáp án đúng; **phân bổ đều 0,1,2,3** (mỗi giá trị 22–28%). Đáp án nhiễu hợp lý, độ dài tương đương đáp án đúng, không dùng "tất cả đều đúng/không đáp án nào đúng".
- `e`: 2–4 câu: vì sao đúng + vì sao phương án nhầm phổ biến sai; với câu đọc code/SQL ghi rõ kết quả và cách suy ra. 
- `s` = chỉ số (0-based) của MỤC bài học liên quan trong `lh/lessons/<id>.js` (để UI gắn nút "Xem lại mục …").
- Cơ cấu: ~20% định nghĩa/khái niệm, ~20% so sánh khác biệt, ~30% đọc code/SQL đoán kết quả/lỗi, ~20% tình huống thực tế, ~10% "phát biểu nào SAI/ĐÚNG". Từ dễ đến khó, không lặp ý. Mọi câu đọc-code phải được **tính tay cẩn thận** (nếu máy có `java`/`javac` hãy chạy thử để kiểm chứng; SQL kiểm bằng suy luận chặt theo MariaDB).

## 3. Đề ôn luyện: `lh/exams/<eNN>.js`

```
window.LH.exams["e01"] = {"title":"Đề 1 · Nền tảng","level":"Dễ","minutes":75,"desc":"...","qs":[ {"q","o","a","e","t":"b4","s":2}, ... 60 câu ]};
```
- Đúng **60 câu**, mỗi câu thêm `t` = id bài học liên quan (b1..b7|sp), `s` (tùy chọn) = chỉ số mục. Thang thời gian: Dễ 60', Vừa 75', Khó 90'.
- Tự soạn câu MỚI từ tài liệu nguồn, không chép đề gate2 và không trùng ý giữa các câu trong đề. Phân bổ đáp án đúng đều 0–3.
- Trong đề, giữ phong cách đề gate 2: nhiều câu "đoạn code/SQL sau in ra / trả về gì" kèm bảng dữ liệu nhỏ.

## 4. Kiểm tra

`node C:\Users\dinhx\interview-quiz\validate-lh.js <file1> <file2> ...` (đường dẫn file hoặc `b1` `e03` `all`). Sửa tới khi báo OK. Chỉ ghi file được giao.
Báo cáo cuối: mỗi file 1 dòng (id, số mục/số câu, phân bổ đáp án 0/1/2/3). Nói thật nếu có phần chưa kiểm kỹ.
