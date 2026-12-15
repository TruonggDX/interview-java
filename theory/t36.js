window.THEORY = window.THEORY || {};
window.THEORY["t36"] = [
 {
  "h": "Khung trả lời câu hỏi tình huống DB",
  "md": "Với câu hỏi scenario, trả lời theo cấu trúc:\n\n1. **Làm rõ mục tiêu nghiệp vụ và bất biến** (invariants): ví dụ số dư không âm, không oversell.\n2. **Chỉ ra rủi ro concurrency** tương ứng với isolation level đang dùng.\n3. **Thiết kế schema và index** phục vụ truy vấn chính, tránh over-index.\n4. **Chọn chiến lược khóa**: pessimistic (`FOR UPDATE`) hay optimistic (version/idempotency key).\n5. **Trình bày retry và idempotent** cho deadlock/serialization failure.\n\n> Mẹo: luôn nêu \"lỗi thường gặp\" của phương án ngây thơ (đọc rồi ghi không khóa, check-then-insert) trước khi đưa ra giải pháp, để thể hiện hiểu race condition."
 },
 {
  "h": "Chuyển tiền / double-spend",
  "md": "Yêu cầu: chuyển 100 từ A sang B, không mất tiền, không nhân đôi tiền, không vượt hạn mức, đồng thời cao, có log.\n\nHướng giải quyết:\n- Bọc trong **một transaction**.\n- Khóa cả hai tài khoản bằng `SELECT ... FOR UPDATE` theo **thứ tự nhất quán** (id tăng dần) để tránh deadlock.\n- Đặt `CHECK (balance >= 0)` để DB tự bảo vệ.\n\n```sql\nBEGIN;\n  SELECT id, balance FROM accounts WHERE id IN (1,2) ORDER BY id FOR UPDATE;\n  UPDATE accounts SET balance = balance - 100 WHERE id=1;\n  UPDATE accounts SET balance = balance + 100 WHERE id=2;\nCOMMIT; -- CHECK fail -> rollback\n```\n\nLỗi thường gặp: chạy từng UPDATE ngoài transaction; đọc-ghi không FOR UPDATE; không bắt lỗi và retry.\n\nMở rộng: phí giao dịch, multi-currency, **idempotency key** cho request bị gọi lặp, ghi bảng ledger/transaction log."
 },
 {
  "h": "Giữ chỗ tồn kho (Inventory Reservation)",
  "md": "Yêu cầu: khi tạo order phải giữ chỗ tồn kho để không oversell; thanh toán thất bại thì trả lại.\n\nMô hình: cột `available`/`reserved_qty` hoặc bảng `reservations` có `expires_at`.\n\n```sql\nSTART TRANSACTION;\n  SELECT product_id, available FROM stock WHERE product_id=42 FOR UPDATE;\n  UPDATE stock SET available = available - 1\n   WHERE product_id=42 AND available >= 1;\n  INSERT INTO reservations(order_id, product_id, qty, expires_at)\n  VALUES (:oid, 42, 1, NOW() + INTERVAL 15 MINUTE);\nCOMMIT;\n```\n\nKiểm tra số dòng bị ảnh hưởng của UPDATE: bằng 0 nghĩa là hết hàng.\n\nLỗi thường gặp: SELECT rồi UPDATE mà không khóa nên bị race; quên xử lý timeout/expiry.\n\nMở rộng: job dọn reservation hết hạn và hoàn lại tồn; unique `(order_id, product_id)` để không giữ chỗ trùng."
 },
 {
  "h": "Idempotency và unique constraint dưới tải cao",
  "md": "Bài toán: API \"Create payment\" có thể bị client gọi lặp với cùng `idempotency_key` (timeout, retry mạng).\n\nHướng: dùng **unique index** trên idempotency_key và upsert nguyên tử, để DB là trọng tài thay vì kiểm tra ở ứng dụng.\n\n```sql\nCREATE UNIQUE INDEX uk_payment_idem ON payments(idempotency_key);\n\nINSERT INTO payments(idempotency_key, amount, status)\nVALUES (:k, :amount, 'PENDING')\nON CONFLICT (idempotency_key) DO UPDATE SET idempotency_key = EXCLUDED.idempotency_key -- no-op, để RETURNING trả dòng cũ\nRETURNING *;  -- PostgreSQL\n```\n\nMySQL tương đương: `INSERT ... ON DUPLICATE KEY UPDATE`.\n\nLỗi thường gặp: \"kiểm tra tồn tại rồi mới chèn\" (**TOCTOU**: time-of-check to time-of-use) - hai request cùng thấy chưa có và cùng chèn; thiếu unique index."
 },
 {
  "h": "Counter nóng và pagination ổn định",
  "md": "**Counter nóng** (view/like tăng đồng thời): dùng cập nhật nguyên tử ngay trong SQL, tránh read-modify-write ở ứng dụng (gây lost update).\n\n```sql\nUPDATE posts SET view_count = view_count + 1 WHERE id = :id;\n```\n\nMở rộng: **sharded counter** (nhiều dòng đếm, cộng tổng khi đọc) hoặc gom trong Redis rồi flush định kỳ để giảm tranh chấp trên một dòng.\n\n**Pagination ổn định**: OFFSET/LIMIT lớn chậm và bị skip/duplicate khi dữ liệu thay đổi. Dùng **keyset (seek) pagination** theo khóa đơn điệu, kèm id phụ để ORDER BY deterministic.\n\n```sql\nSELECT * FROM orders\nWHERE status='PAID' AND (created_at, id) < (:last_created_at, :last_id)\nORDER BY created_at DESC, id DESC\nLIMIT 50;\n```\n\nCần index `(status, created_at, id)` để seek hiệu quả. Nhược điểm: khó nhảy tới trang tùy ý."
 },
 {
  "h": "Truy vấn chậm: chọn index và rewrite",
  "md": "Quy trình: xem **execution plan** (`EXPLAIN`/`EXPLAIN ANALYZE`), tìm full scan/sort tốn kém, rồi thêm index hoặc viết lại query.\n\n```sql\nCREATE INDEX idx_users_status_created ON users(status, created_at DESC);\n\nSELECT * FROM users\nWHERE status='ACTIVE' AND created_at > now() - interval '7 days'\nORDER BY created_at DESC LIMIT 100;\n```\n\nNguyên tắc:\n- Composite index: cột lọc bằng bằng (equality) đứng trước, cột range/ORDER BY đứng sau; index khớp ORDER BY tránh sort.\n- Cân nhắc **partial index** và index kết hợp; viết lại điều kiện OR/LIKE (ví dụ OR thành UNION, tránh `LIKE '%x'` bắt đầu bằng wildcard).\n\nLỗi thường gặp: **hàm trên cột** (`WHERE DATE(created_at) = ...`, `LOWER(col)`) làm mất index; không có index phù hợp cho ORDER BY; implicit type conversion."
 },
 {
  "h": "Deadlock do thứ tự truy cập",
  "md": "Hai transaction cập nhật hai bản ghi theo thứ tự ngược nhau sẽ tạo vòng chờ.\n\nHướng: quy ước **thứ tự truy cập tài nguyên** cố định giữa mọi luồng, và bắt lỗi deadlock rồi retry.\n\n```sql\n-- Luôn cập nhật theo id tăng dần\nBEGIN;\n  UPDATE items SET qty = qty - 1 WHERE id = 1;\n  UPDATE items SET qty = qty - 1 WHERE id = 2;\nCOMMIT;\n```\n\nVới thao tác nhiều dòng: sắp xếp danh sách id trước khi cập nhật (`ORDER BY id FOR UPDATE`). Lỗi thường gặp: các luồng khóa theo thứ tự khác nhau.\n\n> Hay bị hỏi: thấy deadlock trong production thì làm gì? Đọc deadlock log để biết các câu lệnh/khóa tham gia, thống nhất thứ tự khóa, rút ngắn transaction, thêm index, và có retry."
 },
 {
  "h": "Partitioning time-series và TTL",
  "md": "Bài toán: bảng log rất lớn, chỉ giữ dữ liệu 90 ngày.\n\nHướng: **partition theo thời gian** (ngày/tháng), index theo thời gian, và job **DROP partition** cũ thay vì DELETE hàng loạt (nhanh, không bloat, không sinh nhiều WAL/undo).\n\n```sql\nCREATE TABLE logs(\n  id bigserial,\n  ts timestamptz NOT NULL,\n  payload jsonb,\n  PRIMARY KEY (id, ts)\n) PARTITION BY RANGE (ts);\n```\n\nLỗi thường gặp: quên rằng khóa chính/unique của bảng partition (PostgreSQL) phải gồm cột partition key; query không lọc theo partition key nên không có **partition pruning** và quét mọi partition.\n\nVới MySQL cũng có RANGE partitioning với cơ chế tương tự; TimescaleDB tự động hóa việc này bằng hypertable."
 },
 {
  "h": "Soft delete và unique constraint",
  "md": "Bài toán: xóa mềm (`deleted_at`) nhưng vẫn muốn email duy nhất trong các bản ghi **chưa xóa**.\n\nHướng (PostgreSQL): **partial unique index**.\n\n```sql\nALTER TABLE users ADD COLUMN deleted_at timestamptz;\nCREATE UNIQUE INDEX uq_users_email_active\n  ON users(email) WHERE deleted_at IS NULL;\n```\n\nLựa chọn khác (MySQL không có partial index): unique trên `(email, deleted_flag)` hoặc `(email, deleted_at)` với giá trị mặc định không NULL, hoặc generated column.\n\nLỗi thường gặp: unique trên toàn bảng khiến không thể tạo lại bản ghi cùng email sau khi đã xóa mềm. Cũng nhớ mọi query phải lọc `deleted_at IS NULL` (có thể dùng view)."
 },
 {
  "h": "Audit và CDC",
  "md": "Bài toán: cần biết ai đổi gì, khi nào, và đồng bộ sang kho dữ liệu.\n\nHướng:\n- **Trigger** ghi vào bảng audit (đơn giản, đồng bộ).\n- **Logical decoding / CDC tool** (Debezium) đọc log, không chiếm tài nguyên transaction.\n- **Outbox pattern** để phát sự kiện nhất quán với dữ liệu.\n\n```sql\nCREATE TABLE user_audit(id bigserial, user_id int, action text,\n                        at timestamptz DEFAULT now());\nCREATE FUNCTION audit_user_update() RETURNS trigger AS $$\nBEGIN\n  INSERT INTO user_audit(user_id, action) VALUES (COALESCE(NEW.id, OLD.id), TG_OP);\n  RETURN NEW;\nEND; $$ LANGUAGE plpgsql;\nCREATE TRIGGER trg_user_audit AFTER INSERT OR UPDATE OR DELETE ON users\nFOR EACH ROW EXECUTE FUNCTION audit_user_update();\n```\n\nLỗi thường gặp: trigger nặng làm chậm OLTP; xử lý lại sự kiện không idempotent. Lưu ý với DELETE, `NEW` không có giá trị nên phải dùng `OLD.id` (như COALESCE ở trên)."
 },
 {
  "h": "Migration không downtime",
  "md": "Đổi cấu trúc từ A sang B mà không dừng hệ thống, theo kiểu **expand - migrate - contract**:\n\n1. Thêm cột/bảng mới (**backward compatible**, không phá code cũ).\n2. **Backfill** dữ liệu nền theo batch nhỏ.\n3. **Dual-write** tạm thời vào cả cũ và mới.\n4. Chuyển đọc sang cấu trúc mới.\n5. Dọn cấu trúc cũ.\n\n```sql\nALTER TABLE t ADD COLUMN new_col INT NULL;      -- thay đổi an toàn\n-- backfill theo batch nhỏ (UPDATE ... WHERE id BETWEEN ...)\nCREATE INDEX CONCURRENTLY idx_t_new ON t(new_col); -- PostgreSQL\n```\n\nLỗi thường gặp: ALTER khóa bảng lớn làm block cả hệ thống (cần công cụ online DDL như gh-ost/pt-osc cho MySQL); thiếu **kế hoạch rollback**; backfill một phát quá lớn gây lag replica."
 },
 {
  "h": "Retry transaction và idempotent",
  "md": "Khi gặp serialization failure hoặc deadlock, retry là cách xử lý chuẩn nhưng phải **an toàn**.\n\nHướng: thiết kế nghiệp vụ idempotent, dùng idempotency key, retry với **exponential backoff** (kèm jitter) và giới hạn số lần.\n\n```text\nfor attempt in 1..MAX:\n  BEGIN; SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\n  -- logic\n  COMMIT;\n  on serialization_failure / deadlock: ROLLBACK; sleep(backoff)\n```\n\nLỗi thường gặp: retry gây **double-charge** vì thao tác không idempotent (ví dụ gọi cổng thanh toán bên ngoài trong transaction rồi retry). Tác dụng phụ ngoài DB nên đặt sau COMMIT hoặc dùng outbox.\n\nChỉ retry toàn bộ transaction, không retry riêng một câu lệnh sau khi transaction đã bị abort."
 },
 {
  "h": "Sao lưu và khôi phục theo thời điểm (PITR)",
  "md": "Bài toán: khôi phục dữ liệu về thời điểm ngay trước khi một lệnh xóa nhầm xảy ra.\n\nHướng: **base backup** (bản sao đầy đủ) kết hợp **log liên tục** (WAL của PostgreSQL, binlog của MySQL) rồi replay đến thời điểm đích. Ghi lại thời điểm sự cố/checkpoint để chọn target chính xác.\n\nQuy trình khái quát: restore base backup gần nhất, replay log đến ngay trước thời điểm lỗi, kiểm tra dữ liệu, rồi chuyển hướng ứng dụng hoặc trích riêng dữ liệu cần thiết.\n\nLỗi thường gặp: **không test restore** (backup chưa kiểm chứng thì chưa phải backup); retention của log quá ngắn; thiếu monitoring việc archive log."
 },
 {
  "h": "Multi-tenant và sharding key",
  "md": "Bài toán: dữ liệu của nhiều tenant cần tách biệt nhưng truy vấn nhanh theo tenant.\n\nCác mô hình:\n- **Shared schema** với cột `tenant_id` trong PK/index (rẻ nhất, isolation yếu nhất).\n- **Schema riêng** cho mỗi tenant.\n- **Database riêng** (isolation cao, chi phí vận hành lớn).\n\nCân bằng giữa isolation và chi phí vận hành; `tenant_id` cũng là ứng viên tự nhiên cho **sharding key**.\n\n```sql\nCREATE INDEX idx_orders_tenant_created ON orders(tenant_id, created_at DESC);\n```\n\nLỗi thường gặp: **quên lọc theo tenant** dẫn tới lộ dữ liệu (giảm rủi ro bằng Row-Level Security hoặc lớp truy cập bắt buộc gắn tenant); index không có tenant_id nên quét rộng."
 },
 {
  "h": "DDL và implicit commit",
  "md": "Một số DB **tự động commit** khi chạy DDL, phá vỡ tính nguyên tử mà ta mong đợi.\n\n- **MySQL**: hầu hết DDL (CREATE/ALTER/DROP TABLE...) gây **implicit commit**, không rollback được và commit luôn phần DML trước đó.\n- **PostgreSQL**: DDL là transactional, có thể rollback cùng DML (trừ vài lệnh như `CREATE INDEX CONCURRENTLY`).\n- **Oracle**: DDL cũng implicit commit.\n\nHướng: đọc tài liệu engine đang dùng, **tách DDL khỏi DML**, và dùng công cụ migration có kiểm soát (Flyway, Liquibase) với từng bước idempotent/có rollback plan.\n\n```sql\n-- MySQL\nSTART TRANSACTION;\nINSERT INTO t VALUES (1);\nALTER TABLE t ADD COLUMN c INT; -- implicit commit: INSERT đã được commit\nROLLBACK;                        -- không còn tác dụng với INSERT\n```\n\n> Hay bị hỏi: tại sao migration thất bại giữa chừng ở MySQL lại để lại schema nửa vời? Vì DDL không nằm trong transaction."
 }
];
