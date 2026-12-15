# Spec soạn LÝ THUYẾT

Nguồn: C:\Users\dinhx\AppData\Local\Temp\claude\C--\f0415b68-f32e-4a8f-a8d0-e09c3e859300\scratchpad\pdf\topics\tNN.txt (tiếng Việt, trích từ PDF phỏng vấn; bảng/ code có thể bị vỡ định dạng). Đọc TOÀN BỘ file được giao.

Output: mỗi chủ đề 1 file `C:\Users\dinhx\interview-quiz\theory\tNN.js`:

```
window.THEORY = window.THEORY || {};
window.THEORY["tNN"] = [
  {"h":"Tiêu đề mục","md":"nội dung markdown-lite"},
  ...
];
```
JSON hợp lệ trong mảng (chuỗi dùng \n, escape dấu " bằng \"). Nên sinh file bằng script Node (viết các mục bằng template literal rồi JSON.stringify) để tránh lỗi escape; script để trong scratchpad riêng của bạn, KHÔNG để trong thư mục project.

## Mục tiêu
Một bài ôn lý thuyết dễ đọc cho người chuẩn bị phỏng vấn: viết lại, hệ thống hóa nội dung tài liệu thành các mục ngắn gọn theo thứ tự học hợp lý (khái niệm → so sánh → ví dụ → lưu ý khi phỏng vấn). Không chép nguyên văn; không bỏ ý quan trọng của phần Junior/Mid. BỎ hoàn toàn phần Senior-level. Gộp nội dung trùng lặp. Nếu tài liệu sai/bảng vỡ, theo kiến thức đúng. Tiếng Việt, giữ thuật ngữ Anh.
Quy mô: mỗi chủ đề 5-25 mục (tùy độ dài nguồn), mỗi mục 80-250 từ + ví dụ code ngắn khi hợp lý. Mục `h` ngắn (≤70 ký tự), không đánh số.

## Markdown-lite được hỗ trợ (chỉ dùng những thứ này)
- Đoạn văn: cách nhau bằng dòng trống.
- Gạch đầu dòng: dòng bắt đầu `- `. Danh sách số: `1. `.
- `**đậm**`, `` `code inline` ``.
- Khối code: ``` ```java ... ``` ``` (mỗi dấu ``` ở đầu dòng riêng).
- Bảng: dòng `| a | b |`, dòng thứ 2 `|---|---|`, các dòng sau là dữ liệu. Dùng cho so sánh (A vs B).
- Callout mẹo phỏng vấn: dòng bắt đầu `> ` (ví dụ `> Hay bị hỏi: ...`).
Không dùng HTML, không dùng heading # trong md, không lồng danh sách.

## Kiểm tra
`node C:\Users\dinhx\interview-quiz\validate-theory.js tNN` (nhiều id cách nhau space) tới khi OK. Chỉ ghi theory\tNN.js của mình. Báo cáo cuối 1 dòng mỗi chủ đề: id, số mục, tổng số ký tự.
