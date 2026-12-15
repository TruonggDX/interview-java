window.THEORY = window.THEORY || {};
window.THEORY["t31"] = [
 {
  "h": "Chuẩn hóa (Normalization) là gì?",
  "md": "**Normalization** là quá trình tổ chức bảng và cột trong CSDL quan hệ để giảm **dư thừa dữ liệu** (redundancy) và tăng **toàn vẹn dữ liệu** (integrity). Ý tưởng: mỗi mẩu thông tin (vd tên khách hàng) chỉ lưu ở một nơi, nên khi cập nhật chỉ sửa một chỗ.\n\nChuẩn hóa tránh 3 loại **anomaly**:\n\n- **Insert anomaly**: không thể thêm dữ liệu A nếu chưa có dữ liệu B.\n- **Update anomaly**: sửa một thông tin phải sửa nhiều hàng, sót là mâu thuẫn.\n- **Delete anomaly**: xóa một hàng làm mất luôn thông tin khác không liên quan.\n\nLợi ích: ít dư thừa, tiết kiệm dung lượng, toàn vẹn, dễ bảo trì. Nhược điểm: nhiều bảng hơn nên cần nhiều JOIN hơn, có thể ảnh hưởng hiệu năng đọc."
 },
 {
  "h": "1NF, 2NF, 3NF",
  "md": "Ba dạng chuẩn đầu là quan trọng nhất:\n\n| Dạng | Quy tắc | Loại bỏ |\n|---|---|---|\n| 1NF | Mỗi ô là giá trị đơn (atomic), mỗi bản ghi duy nhất | Nhóm lặp, cột đa trị |\n| 2NF | Đạt 1NF + mọi thuộc tính không khóa phụ thuộc vào **toàn bộ** khóa chính | Phụ thuộc một phần (partial dependency) |\n| 3NF | Đạt 2NF + không có phụ thuộc bắc cầu | Transitive dependency |\n\n- **1NF**: không lưu \"Java, Python\" trong một cột Skills; tách thành các bản ghi riêng (hoặc bảng riêng).\n- **2NF**: chỉ cần xét khi khóa chính **kết hợp** (composite). Ví dụ bảng `order_items(order_id, product_id, product_name, qty)` với PK (order_id, product_id): `product_name` chỉ phụ thuộc `product_id`, nên tách ra bảng `products`.\n- **3NF**: thuộc tính không khóa không được phụ thuộc thuộc tính không khóa khác. Ví dụ `employee(emp_id, zip_code, city)`: `emp_id -> zip_code -> city` là phụ thuộc bắc cầu, tách bảng `zip_codes(zip_code, city)`.\n\n```sql\n-- Sau khi chuẩn hóa 3NF\nCREATE TABLE zip_codes (zip_code VARCHAR(10) PRIMARY KEY, city VARCHAR(100));\nCREATE TABLE employees (\n  emp_id INT PRIMARY KEY,\n  zip_code VARCHAR(10) REFERENCES zip_codes(zip_code)\n);\n```\n\n> Câu nhớ: \"Mọi thuộc tính phụ thuộc vào khóa (1NF), toàn bộ khóa (2NF), và không gì ngoài khóa (3NF).\""
 },
 {
  "h": "BCNF và các dạng cao hơn",
  "md": "**BCNF** (Boyce-Codd Normal Form) chặt hơn 3NF một chút: với mọi phụ thuộc hàm X -> Y không tầm thường, X phải là siêu khóa (superkey). Nó xử lý các trường hợp hiếm mà 3NF còn sót, khi có nhiều candidate key chồng lấn.\n\nThực tế: thiết kế OLTP thường dừng ở 3NF (hoặc BCNF). 4NF, 5NF liên quan phụ thuộc đa trị và join dependency, ít khi gặp trong phỏng vấn Junior/Mid."
 },
 {
  "h": "Denormalization và khi nào dùng",
  "md": "**Denormalization** là cố ý thêm dữ liệu dư thừa (hoặc gộp bảng) để tăng hiệu năng **đọc**, giảm số JOIN. Đánh đổi: ghi phức tạp hơn, phải giữ đồng bộ dữ liệu trùng lặp, nguy cơ mâu thuẫn.\n\n| Normalization | Denormalization |\n|---|---|\n| Giảm dư thừa, toàn vẹn cao | Tăng tốc đọc |\n| Nhiều bảng, nhiều JOIN | Ít JOIN |\n| Hợp OLTP, ghi nhiều | Hợp read-heavy, OLAP, reporting |\n\nNên cân nhắc khi:\n\n- Hiệu năng đọc là ưu tiên hàng đầu.\n- JOIN phức tạp làm query chậm.\n- Dữ liệu ít thay đổi.\n- Hệ thống OLAP / data warehouse.\n\nKỹ thuật phổ biến: lưu sẵn cột tổng (`order_total`), copy tên khách hàng vào đơn hàng (snapshot), materialized view, bảng summary.\n\n> Hay bị hỏi: \"Normalize hay denormalize?\" Câu trả lời tốt: chuẩn hóa trước, đo đạc, denormalize có chủ đích ở điểm nghẽn đã chứng minh."
 },
 {
  "h": "Đảm bảo Data Integrity",
  "md": "- **Constraints**: PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL. Đây là lớp bảo vệ mạnh nhất vì áp dụng cho mọi ứng dụng truy cập DB.\n- **Transactions (ACID)**: các thao tác nhiều bước thành công hoặc thất bại cùng nhau.\n- **Isolation level phù hợp**: tránh vấn đề concurrency (dirty read, lost update, phantom).\n- **Validation ở tầng application**: kiểm tra trước khi lưu, cho thông báo lỗi thân thiện; không thay thế constraint ở DB.\n- **Referential integrity**: dùng Foreign Key để giữ quan hệ giữa các bảng, tránh bản ghi mồ côi (orphan).\n- **Backup và kiểm tra định kỳ**: sao lưu và thử restore.\n\n> Mẹo: nói được \"validate ở cả app lẫn DB\" (defense in depth) là điểm cộng."
 }
];
