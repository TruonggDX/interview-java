# Spec soạn dữ liệu câu hỏi

Nguồn: C:\Users\dinhx\AppData\Local\Temp\claude\C--\f0415b68-f32e-4a8f-a8d0-e09c3e859300\scratchpad\pdf\topics\tNN.txt (tiếng Việt, trích từ PDF phỏng vấn Java/Spring). Đọc TOÀN BỘ file chủ đề được giao (dùng Read, chia offset/limit nếu dài).

Output: mỗi chủ đề ghi 1 file `C:\Users\dinhx\interview-quiz\data\tNN.js` đúng dạng:

```
window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["tNN"] = {
  "essays": [ {"q":"...","a":"...","kw":[["từ khóa","từ đồng nghĩa"],["..."]]} ],
  "mcqs":   [ {"q":"...","o":["A","B","C","D"],"a":2,"e":"giải thích ngắn"} ]
};
```
(JSON hợp lệ bên trong; chuỗi dùng \n cho xuống dòng; code trong câu hỏi dùng \n và thụt lề bằng space.)

## Quy tắc chung
- Bỏ hoàn toàn mọi câu hỏi/phần mục ghi "Senior-level"/"Senior" (nếu chủ đề có Phần "Advanced Topics (Senior-level)"). Chỉ lấy Junior/Mid + phần chưa gắn nhãn.
- Câu hỏi trùng lặp/gần giống nhau trong tài liệu (vd. "Array vs ArrayList" xuất hiện 2 lần) → gộp thành 1 câu.
- Nội dung phải CHÍNH XÁC theo tài liệu (và đúng kiến thức kỹ thuật). Nếu tài liệu có lỗi rõ ràng, theo kiến thức đúng.
- Tiếng Việt, giữ thuật ngữ kỹ thuật tiếng Anh.

## Tự luận (essays)
- Tách nhỏ các câu hỏi dài thành nhiều câu ngắn, mỗi câu trả lời được trong 2-6 câu (vd "Java Memory Model" → "JMM là gì?", "happens-before là gì?", "volatile làm gì?"...).
- `q`: câu hỏi ngắn gọn, rõ ràng. `a`: đáp án mẫu súc tích 2-6 câu (có thể kèm 1 ví dụ code ngắn bằng \n) — người học sẽ đối chiếu.
- `kw`: 3-7 NHÓM khái niệm bắt buộc phải có trong câu trả lời tốt. Mỗi nhóm là mảng các cách viết tương đương (tiếng Việt không dấu hoặc có dấu đều được, tiếng Anh, viết tắt), chữ thường. Ví dụ [["heap"],["stack","ngăn xếp"],["gc","garbage collect","thu gom"]]. Từ khóa phải là khái niệm cốt lõi, không phải từ chung chung ("là","của").
- Số lượng: chủ đề lớn (>15KB) 15-30 câu; nhỏ hơn 8-15 câu.

## Trắc nghiệm (mcqs)
- Chủ đề >10KB: 40-50 câu; 5-10KB: 30-40 câu; <5KB: 20-30 câu.
- Bóc tách chi tiết: định nghĩa, so sánh khác biệt, khi nào dùng, ưu/nhược điểm, đọc code đoán output/lỗi, tình huống, "phát biểu nào SAI/ĐÚNG", giá trị mặc định/kích thước/độ phức tạp... Không lặp ý.
- Đúng 4 lựa chọn `o` (không ghi "A.", "B." trong text), `a` là chỉ số 0-3 của đáp án đúng; PHÂN BỔ đáp án đúng đều giữa 0,1,2,3. Đáp án nhiễu phải hợp lý, độ dài tương đương, không dùng "tất cả đều đúng".
- `e`: 1-2 câu giải thích vì sao đúng (và vì sao nhiễu sai nếu hay nhầm).

## Kiểm tra
Chạy: `node C:\Users\dinhx\interview-quiz\validate.js tNN` (nhiều id cách nhau space). Sửa đến khi báo OK. Không sửa file nào khác ngoài data\tNN.js của mình.
Nếu file quá dài để ghi 1 lần, ghi bằng Write lần 1 rồi nối thêm bằng Edit/Bash heredoc – nhưng kết quả cuối phải là 1 file hợp lệ.
Báo cáo cuối: chỉ 1 dòng mỗi chủ đề: id, số essays, số mcqs.
