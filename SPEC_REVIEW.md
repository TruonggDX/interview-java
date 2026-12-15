# Spec RÀ SOÁT & SỬA LỖI nội dung

Với mỗi chủ đề tNN được giao, đọc TOÀN BỘ:
- Nguồn: C:\Users\dinhx\AppData\Local\Temp\claude\C--\f0415b68-f32e-4a8f-a8d0-e09c3e859300\scratchpad\pdf\topics\tNN.txt (tiếng Việt; bảng/code trong nguồn có thể vỡ hoặc sai, nguồn có thể bị cụt).
- C:\Users\dinhx\interview-quiz\theory\tNN.js (lý thuyết, markdown-lite), C:\Users\dinhx\interview-quiz\data\tNN.js (essays + mcqs).
Định dạng xem SPEC.md và SPEC_THEORY.md cùng thư mục.

## Cần kiểm tra và SỬA TRỰC TIẾP (Edit file; các file là JS hợp lệ chứa JSON, mỗi mục/câu thường nằm trên 1 dòng)
1. Sai sự thật kỹ thuật (kể cả khi nguồn sai: theo kiến thức đúng, version hiện hành Java 17/21, Spring Boot 3).
2. MCQ: đáp án `a` sai (kiểm tra TỪNG câu, đặc biệt câu đọc-code-đoán-output, độ phức tạp, giá trị mặc định); có 2 đáp án cùng đúng hoặc không có đáp án đúng; câu mơ hồ; giải thích `e` mâu thuẫn với đáp án; đáp án đúng quá lộ (dài hơn hẳn); câu trùng ý nhau.
3. Essay: đáp án mẫu `a` sai/thiếu; `kw` quá chung chung, sai chính tả, hoặc không xuất hiện trong chính đáp án mẫu (đáp án mẫu phải khớp ≥80% nhóm kw; thêm từ đồng nghĩa nếu cần).
4. Lý thuyết: sai/thiếu ý quan trọng so với nguồn (Junior/Mid), ví dụ code lỗi cú pháp hoặc không biên dịch được, bảng sai, markdown lỗi (** không đóng, code fence lệch), mục trùng.
5. Còn sót nội dung Senior-level thì bỏ.
Sửa tại chỗ bằng Edit (ưu tiên sửa nhỏ, giữ nguyên cấu trúc). Nếu cần sửa nhiều có thể viết lại cả file nhưng phải giữ đúng format. Không xóa hàng loạt; mcq sau sửa vẫn ≥ số lượng cũ-3 và đáp án đúng vẫn phân bổ tương đối đều 0-3.

## Kiểm tra lại
`node C:\Users\dinhx\interview-quiz\validate.js tNN` và `node C:\Users\dinhx\interview-quiz\validate-theory.js tNN` phải OK. Chỉ sửa file của chủ đề mình được giao.
Báo cáo cuối ngắn gọn: mỗi chủ đề 1-3 dòng — số lỗi đã sửa (mcq/essay/theory) và 2-3 ví dụ đáng kể nhất. Nói thật nếu một phần chưa kiểm tra kỹ.
