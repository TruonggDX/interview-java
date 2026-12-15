window.THEORY = window.THEORY || {};
window.THEORY["t34"] = [
 {
  "h": "So sánh MySQL và Oracle",
  "md": "Hai hệ quản trị CSDL quan hệ phổ biến nhưng định vị khác nhau.\n\n| Tiêu chí | MySQL | Oracle Database |\n|---|---|---|\n| Loại | Open-source (Community) và Commercial (Enterprise) | Commercial, proprietary |\n| Chi phí | Miễn phí hoặc thấp | Rất đắt: license và bảo trì cao |\n| Scalability | Tốt cho web, read-heavy; giới hạn với hệ cực lớn | Rất tốt cho hệ doanh nghiệp, transaction-heavy |\n| Tính năng nâng cao | Ít hơn; một số chỉ có ở Enterprise | Partitioning, Advanced Replication, RAC, Flashback, Data Guard... |\n| Hỗ trợ | Community hoặc commercial support | Hỗ trợ chuyên nghiệp 24/7 |\n| Phù hợp | Startup, SME, web, e-commerce nhỏ/vừa | Ngân hàng, tài chính, viễn thông, mission-critical |\n\n> Hay bị hỏi: khi nào chọn cái nào? Ngân sách và quy mô nhỏ/vừa thì MySQL; yêu cầu HA, bảo mật, hỗ trợ và workload khổng lồ thì Oracle."
 },
 {
  "h": "Vì sao hệ thống lớn chọn Oracle",
  "md": "Các lý do chính:\n\n1. **Hiệu suất và scalability** cho workload hàng tỷ bản ghi và hàng nghìn giao dịch đồng thời.\n2. **High Availability**: **RAC (Real Application Clusters)** cho nhiều instance trên nhiều server cùng truy cập một database; một node hỏng thì node khác vẫn chạy. **Data Guard** tạo standby database ở nơi khác để disaster recovery.\n3. **Bảo mật**: Transparent Data Encryption, Fine-Grained Access Control, auditing toàn diện.\n4. **Recovery**: **Flashback** \"quay ngược thời gian\" xem/khôi phục dữ liệu mà không restore backup; Point-in-Time Recovery.\n5. **Partitioning**: chia bảng lớn thành các partition để tăng tốc truy vấn và dễ quản lý.\n6. **Hỗ trợ và hệ sinh thái**: support 24/7, đào tạo, chứng chỉ, cộng đồng chuyên gia.\n\nLưu ý: nhiều tính năng trên là tùy chọn trả phí thêm (option/pack) ngoài license cơ bản."
 },
 {
  "h": "Kiến trúc bộ nhớ của Oracle",
  "md": "Oracle có kiến trúc bộ nhớ riêng:\n\n- **SGA (System Global Area)**: vùng nhớ chia sẻ lớn, chứa các thành phần dưới.\n- **Shared Pool**: lưu câu SQL đã parse, execution plan và metadata để tái sử dụng (tránh hard parse).\n- **Database Buffer Cache**: cache các data block từ đĩa vào RAM, giảm I/O.\n- **Redo Log Buffer**: ghi mọi thay đổi để đảm bảo durability và recovery; được flush sang redo log file khi commit.\n- **PGA (Program Global Area)**: vùng nhớ riêng cho từng server process/session (sort, hash join, biến session).\n\n> Hay bị hỏi: SGA khác PGA? SGA dùng chung cho toàn instance, PGA là riêng của từng process.\n\nPhía MySQL/InnoDB tương đương: buffer pool (cache dữ liệu và index), redo log, undo log, query cache đã bị loại ở MySQL 8.0."
 },
 {
  "h": "Function đặc trưng của MySQL và Oracle",
  "md": "**MySQL**\n- `IFNULL(a, b)`: trả b nếu a là NULL.\n- `CONCAT(s1, s2, ...)`: nối chuỗi.\n- `DATE_FORMAT(date, fmt)`: định dạng ngày.\n- `GROUP_CONCAT(expr)`: nối giá trị trong nhóm thành một chuỗi.\n- `LIMIT offset, count`: phân trang.\n\n**Oracle**\n- `NVL(a, b)`: như IFNULL. `NVL2(a, b, c)`: nếu a khác NULL trả b, ngược lại trả c.\n- `DECODE(expr, s1, r1, s2, r2, ..., default)`: tương tự CASE WHEN nhưng ngắn gọn.\n- `TO_CHAR`, `TO_DATE`, `TO_NUMBER`: chuyển kiểu.\n- `ROWNUM`: pseudo-column đánh số dòng kết quả (dùng phân trang); `ROW_NUMBER() OVER (...)` là analytic function mạnh hơn.\n\n```sql\n-- MySQL\nSELECT * FROM users ORDER BY id LIMIT 20, 10;\n-- Oracle 12c+\nSELECT * FROM users ORDER BY id OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;\n```\n\n> Lưu ý: ROWNUM được gán trước ORDER BY, nên muốn \"top N sau khi sắp xếp\" phải bọc subquery. Oracle coi chuỗi rỗng là NULL, MySQL thì không."
 },
 {
  "h": "Trigger, Procedure, Function, Sequence",
  "md": "- **Trigger**: stored program tự chạy khi có sự kiện INSERT/UPDATE/DELETE trên bảng. Dùng để tự động hóa, giữ toàn vẹn, ghi log/audit (ví dụ tự cập nhật cột `updated_at`).\n- **Stored Procedure**: tập lệnh SQL biên dịch sẵn lưu trên server. Đóng gói logic nghiệp vụ, tái sử dụng, giảm network traffic, tăng bảo mật. Có thể không trả giá trị, có thể có nhiều tham số OUT.\n- **Function**: giống procedure nhưng **bắt buộc trả về một giá trị**, có thể gọi ngay trong SELECT/WHERE.\n- **Sequence**: đối tượng sinh số tuần tự duy nhất, thường dùng cho khóa chính.\n\n```sql\n-- Oracle\nCREATE SEQUENCE user_id_seq START WITH 1 INCREMENT BY 1;\nSELECT user_id_seq.NEXTVAL FROM DUAL;\n```\n\nMySQL thường dùng `AUTO_INCREMENT` thay sequence (MariaDB có sequence; Oracle 12c+ có identity column).\n\n| | Procedure | Function |\n|---|---|---|\n| Giá trị trả về | Tùy chọn | Bắt buộc |\n| Gọi trong SELECT | Không | Có |"
 },
 {
  "h": "Tạo index trong MySQL và Oracle",
  "md": "Cú pháp cơ bản gần như giống nhau:\n\n```sql\nCREATE INDEX idx_last_name ON users(last_name);\nCREATE INDEX idx_name ON users(last_name, first_name);   -- composite\nCREATE UNIQUE INDEX idx_email ON users(email);\n-- MySQL xóa:  DROP INDEX idx_last_name ON users;\n-- Oracle xóa: DROP INDEX idx_last_name;\n-- Chỉ Oracle: bitmap index cho cột ít giá trị distinct\nCREATE BITMAP INDEX idx_gender ON users(gender);\n```\n\nLưu ý:\n- Đánh index cho cột hay xuất hiện trong WHERE, JOIN, ORDER BY.\n- Composite index tuân thủ quy tắc leftmost prefix: thứ tự cột quan trọng.\n- Không đánh quá nhiều index vì làm chậm INSERT/UPDATE/DELETE và tốn dung lượng.\n- Bitmap index tốt cho OLAP/ít thay đổi, không hợp bảng OLTP ghi nhiều vì khóa nhiều dòng."
 },
 {
  "h": "VIEW",
  "md": "**VIEW** là bảng ảo tạo từ kết quả một câu SELECT. Nó không lưu dữ liệu, chỉ lưu câu query; mỗi lần truy vấn view thì SQL bên trong được thực thi.\n\n```sql\nCREATE VIEW it_employees AS\nSELECT id, name, salary\nFROM employees\nWHERE department = 'IT';\n\nSELECT * FROM it_employees WHERE salary > 50000;\n```\n\nLợi ích:\n- **Đơn giản hóa** query phức tạp: đóng gói join/điều kiện rồi query như bảng.\n- **Bảo mật**: chỉ lộ cột/dòng cần thiết, che bảng gốc.\n- **Nhất quán**: đổi cấu trúc bảng chỉ cần sửa view thay vì mọi query.\n\n> Hay bị hỏi: View khác Materialized View? Materialized View lưu sẵn kết quả (cần refresh) nên đọc nhanh; Oracle hỗ trợ sẵn, MySQL không có native."
 },
 {
  "h": "Các loại Primary Key",
  "md": "- **Natural key**: giá trị có ý nghĩa thực tế (SSN, ISBN). Chỉ nên dùng khi ổn định và duy nhất.\n- **Surrogate key**: khóa sinh tự động (auto-increment, sequence, UUID) không mang ý nghĩa nghiệp vụ. Nên dùng trong hầu hết trường hợp.\n- **Composite key**: ghép nhiều cột khi không cột nào duy nhất một mình (ví dụ bảng trung gian many-to-many).\n- **UUID**: duy nhất toàn cục; hợp hệ phân tán, cần merge dữ liệu từ nhiều nguồn.\n\nĐánh đổi của UUID: 16 byte, ngẫu nhiên nên làm index clustered của InnoDB bị phân mảnh và chèn chậm hơn; có thể dùng UUID v7/ULID (có thứ tự theo thời gian) hoặc lưu dạng BINARY(16).\n\n> Hay bị hỏi: vì sao hay chọn surrogate key? Natural key có thể thay đổi (đổi email, CCCD), và surrogate key ngắn, ổn định nên FK và join gọn hơn."
 }
];
