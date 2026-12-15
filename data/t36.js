window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t36"] = {
 "essays": [
  {
   "q": "Thiết kế chuyển tiền A sang B an toàn (atomic transfer) như thế nào?",
   "a": "Bọc trong một transaction; dùng SELECT ... FOR UPDATE trên cả hai tài khoản theo thứ tự nhất quán (id tăng dần) để tránh deadlock; thêm CHECK (balance >= 0) để DB bảo vệ; nếu CHECK fail thì rollback. Mở rộng: log giao dịch, phí, multi-currency, idempotency key cho request lặp.\nBEGIN;\nSELECT id,balance FROM accounts WHERE id IN (1,2) ORDER BY id FOR UPDATE;\nUPDATE accounts SET balance=balance-100 WHERE id=1;\nUPDATE accounts SET balance=balance+100 WHERE id=2;\nCOMMIT;",
   "kw": [
    [
     "transaction"
    ],
    [
     "for update"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "check"
    ],
    [
     "idempotency",
     "rollback"
    ]
   ]
  },
  {
   "q": "Lỗi thường gặp khi làm chuyển tiền là gì?",
   "a": "Cập nhật từng câu lệnh ngoài transaction (mất tính nguyên tử); đọc-ghi mà không dùng FOR UPDATE (lost update/double-spend); không kiểm tra lỗi và không retry.",
   "kw": [
    [
     "ngoài transaction",
     "autocommit",
     "transaction"
    ],
    [
     "for update",
     "lock",
     "khoá"
    ],
    [
     "lost update",
     "double-spend"
    ],
    [
     "retry",
     "lỗi"
    ]
   ]
  },
  {
   "q": "Làm sao tránh oversell khi giữ chỗ tồn kho (inventory reservation)?",
   "a": "Dùng mô hình available/reserved_qty hoặc bảng reservations. Trong một transaction: SELECT ... FOR UPDATE dòng stock, UPDATE available = available - 1 WHERE available >= 1, INSERT vào reservations với expires_at. Tránh 'SELECT rồi UPDATE' không lock (race). Cần job dọn reservation hết hạn và unique (order_id, product_id) tránh giữ chỗ trùng.",
   "kw": [
    [
     "for update",
     "lock",
     "khoá"
    ],
    [
     "available",
     "reserved"
    ],
    [
     "reservation"
    ],
    [
     "expires",
     "hết hạn",
     "expiry",
     "timeout"
    ],
    [
     "unique"
    ]
   ]
  },
  {
   "q": "Làm sao đảm bảo idempotency cho API 'Create payment' dưới tải cao?",
   "a": "Dùng idempotency_key với unique index trên cột đó, rồi upsert an toàn: INSERT ... ON CONFLICT (idempotency_key) DO UPDATE ... RETURNING * (PostgreSQL). Tránh kiểm tra tồn tại rồi chèn (TOCTOU) vì race, và không được thiếu unique index.",
   "kw": [
    [
     "idempotency",
     "idempotent"
    ],
    [
     "unique"
    ],
    [
     "on conflict",
     "upsert"
    ],
    [
     "toctou",
     "race"
    ]
   ]
  },
  {
   "q": "Xử lý counter 'nóng' (view_count, like) tăng đồng thời thế nào?",
   "a": "Dùng UPDATE nguyên tử: UPDATE posts SET view_count = view_count + 1 WHERE id=:id, tránh đọc rồi ghi lại ở ứng dụng (lost update). Mở rộng: sharded counter (nhiều shard của counter) và tổng hợp bằng view hoặc job.",
   "kw": [
    [
     "atomic",
     "nguyên tử",
     "view_count + 1",
     "view_count = view_count"
    ],
    [
     "lost update",
     "read-modify-write"
    ],
    [
     "sharded counter",
     "shard"
    ],
    [
     "tổng hợp",
     "job",
     "aggregate"
    ]
   ]
  },
  {
   "q": "Pagination ổn định khi dữ liệu thay đổi: dùng kỹ thuật nào?",
   "a": "Keyset (seek) pagination theo khoá tăng đơn điệu và tie-breaker, ví dụ ORDER BY created_at DESC, id DESC và WHERE (created_at, id) < (:last_created_at, :last_id) LIMIT 50. OFFSET/LIMIT lớn gây skip/duplicate và chậm; ORDER BY phải deterministic.",
   "kw": [
    [
     "keyset",
     "seek"
    ],
    [
     "offset"
    ],
    [
     "order by",
     "deterministic"
    ],
    [
     "created_at",
     "id"
    ],
    [
     "skip",
     "duplicate",
     "chậm"
    ]
   ]
  },
  {
   "q": "Truy vấn chậm: tiếp cận chọn chỉ mục và rewrite query ra sao?",
   "a": "Xem execution plan, cân nhắc composite index, partial index và rewrite điều kiện. Ví dụ index (status, created_at DESC) phù hợp WHERE status='ACTIVE' AND created_at > ... ORDER BY created_at DESC LIMIT 100. Lỗi thường gặp: dùng hàm trên cột làm mất index; không có index phù hợp cho ORDER BY.",
   "kw": [
    [
     "plan",
     "explain"
    ],
    [
     "index",
     "composite"
    ],
    [
     "partial"
    ],
    [
     "hàm trên cột",
     "function",
     "sargable"
    ],
    [
     "order by"
    ]
   ]
  },
  {
   "q": "Làm sao tránh deadlock do thứ tự truy cập tài nguyên?",
   "a": "Quy ước thứ tự truy cập tài nguyên nhất quán (luôn cập nhật theo id tăng dần), giữ transaction ngắn, và bắt lỗi deadlock rồi retry. Lỗi thường gặp: các luồng khoá theo thứ tự khác nhau.",
   "kw": [
    [
     "thứ tự",
     "order"
    ],
    [
     "id tăng",
     "ascending",
     "tăng dần"
    ],
    [
     "deadlock"
    ],
    [
     "retry"
    ]
   ]
  },
  {
   "q": "Thiết kế partitioning cho bảng log time-series cần giữ 90 ngày?",
   "a": "Partition theo ngày/tháng (PostgreSQL declarative PARTITION BY RANGE (ts)), index theo ts DESC, và job DROP partition cũ để TTL (nhanh hơn DELETE). Lưu ý PRIMARY KEY/UNIQUE phải gồm cột partition key (ts) và query phải lọc theo ts để có partition pruning, tránh quét mọi partition.",
   "kw": [
    [
     "partition"
    ],
    [
     "range",
     "ts"
    ],
    [
     "drop partition",
     "drop"
    ],
    [
     "ttl",
     "90",
     "retention"
    ],
    [
     "pruning",
     "index"
    ]
   ]
  },
  {
   "q": "Soft delete mà vẫn đảm bảo email duy nhất: làm thế nào?",
   "a": "Thêm cột deleted_at và dùng partial unique index (PostgreSQL): CREATE UNIQUE INDEX uq_users_email_active ON users(email) WHERE deleted_at IS NULL; hoặc unique có thêm cột deleted_flag. Lỗi: unique trên toàn bảng khiến không chèn lại được bản ghi đã xoá mềm.",
   "kw": [
    [
     "soft delete",
     "deleted_at",
     "xoá mềm"
    ],
    [
     "partial",
     "where deleted_at is null"
    ],
    [
     "unique"
    ],
    [
     "email"
    ]
   ]
  },
  {
   "q": "Audit/Capture thay đổi dữ liệu (CDC) có những cách làm nào?",
   "a": "Dùng trigger ghi vào audit table (INSERT/UPDATE/DELETE, TG_OP), hoặc logical decoding/CDC tool như Debezium, kèm outbox pattern. Lỗi thường gặp: trigger nặng làm chậm OLTP; xử lý lại không idempotent.",
   "kw": [
    [
     "trigger",
     "audit"
    ],
    [
     "debezium",
     "cdc",
     "logical decoding"
    ],
    [
     "outbox"
    ],
    [
     "idempotent",
     "chậm",
     "oltp"
    ]
   ]
  },
  {
   "q": "Migration không downtime (backfill + dual-write) gồm các bước nào?",
   "a": "1) Thêm cột/bảng mới backward compatible. 2) Backfill dữ liệu nền theo batch nhỏ. 3) Dual-write tạm thời. 4) Chuyển đọc sang cấu trúc mới. 5) Dọn cấu trúc cũ. Lưu ý: tạo index CONCURRENTLY (PG), tránh ALTER blocking lớn, có kế hoạch rollback.",
   "kw": [
    [
     "backfill"
    ],
    [
     "dual-write",
     "dual write"
    ],
    [
     "backward compatible",
     "tương thích",
     "thêm cột"
    ],
    [
     "concurrently",
     "batch"
    ],
    [
     "rollback"
    ]
   ]
  },
  {
   "q": "Retry giao dịch ở Serializable an toàn như thế nào?",
   "a": "Thiết kế nghiệp vụ idempotent, dùng idempotency key, retry với exponential backoff khi gặp serialization_failure/deadlock: ROLLBACK rồi chạy lại toàn bộ transaction trong vòng lặp tối đa MAX lần. Lỗi thường gặp: retry gây double-charge vì không idempotent.",
   "kw": [
    [
     "idempotent",
     "idempotency"
    ],
    [
     "backoff"
    ],
    [
     "serialization",
     "deadlock"
    ],
    [
     "rollback"
    ],
    [
     "double-charge",
     "retry"
    ]
   ]
  },
  {
   "q": "PITR (Point-in-Time Recovery) là gì và triển khai thế nào?",
   "a": "PITR khôi phục dữ liệu về thời điểm trước khi lỗi (ví dụ xoá nhầm). Dùng base backup + WAL (PostgreSQL) hoặc binlog (MySQL), ghi lại checkpoint thời điểm. Lỗi thường gặp: không test khôi phục, retention quá ngắn, thiếu monitoring.",
   "kw": [
    [
     "pitr",
     "point-in-time"
    ],
    [
     "base backup",
     "backup"
    ],
    [
     "wal",
     "binlog"
    ],
    [
     "test",
     "retention"
    ]
   ]
  },
  {
   "q": "Thiết kế multi-tenant: sharding key và index?",
   "a": "Thêm tenant_id vào PK/index (shared schema), hoặc dùng schema riêng/database riêng cho từng tenant; tenant_id cũng là ứng viên tự nhiên cho sharding key; cân bằng giữa isolation và chi phí vận hành. Ví dụ index (tenant_id, created_at DESC). Lỗi thường gặp: quên lọc theo tenant gây lộ dữ liệu; index thiếu tenant_id gây quét rộng.",
   "kw": [
    [
     "tenant_id",
     "tenant"
    ],
    [
     "index"
    ],
    [
     "schema"
    ],
    [
     "lộ dữ liệu",
     "leak",
     "lọc"
    ],
    [
     "sharding key",
     "shard"
    ]
   ]
  },
  {
   "q": "DDL và implicit commit là cái bẫy gì trong transaction?",
   "a": "Một số hệ thống (MySQL) implicit commit khi chạy DDL, làm vỡ tính nguyên tử mong muốn: DDL không nằm trong cùng transaction với DML và các thay đổi trước đó bị commit. Cách xử lý: đọc tài liệu DB, tách DDL khỏi DML, dùng migration có kiểm soát.",
   "kw": [
    [
     "implicit commit"
    ],
    [
     "ddl"
    ],
    [
     "mysql"
    ],
    [
     "tách",
     "migration",
     "atomic",
     "nguyên tử"
    ]
   ]
  },
  {
   "q": "Khung trả lời chung cho một câu hỏi scenario về database?",
   "a": "Làm rõ mục tiêu nghiệp vụ và invariants; chỉ ra rủi ro concurrency tương ứng isolation level; thiết kế schema và index cho truy vấn chính, tránh over-index; chọn chiến lược khoá (pessimistic FOR UPDATE hay optimistic version/idempotency key); trình bày chiến lược retry và idempotent.",
   "kw": [
    [
     "invariant",
     "mục tiêu"
    ],
    [
     "isolation"
    ],
    [
     "index"
    ],
    [
     "pessimistic",
     "optimistic",
     "khoá",
     "lock"
    ],
    [
     "retry",
     "idempotent"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Trong chuyển tiền A->B, cách khoá nào tránh deadlock?",
   "o": [
    "Khoá A trước rồi B ở transaction này, B trước rồi A ở transaction kia",
    "Không khoá, chỉ dùng autocommit",
    "Khoá cả bảng accounts bằng LOCK TABLE ở mọi lần",
    "Khoá cả hai tài khoản theo thứ tự nhất quán (id tăng dần)"
   ],
   "a": 3,
   "e": "Thứ tự khoá nhất quán loại bỏ vòng chờ."
  },
  {
   "q": "Constraint nào bảo vệ để số dư không bị âm trong bài chuyển tiền?",
   "o": [
    "CHECK (balance >= 0)",
    "UNIQUE (balance)",
    "FOREIGN KEY (balance)",
    "DEFAULT 0"
   ],
   "a": 0,
   "e": "Nếu CHECK fail, COMMIT bị từ chối và rollback."
  },
  {
   "q": "Lỗi nào thường gặp trong bài chuyển tiền?",
   "o": [
    "Dùng transaction cho cả hai lệnh UPDATE",
    "Đọc-ghi không dùng FOR UPDATE, hoặc cập nhật ngoài transaction",
    "Dùng CHECK constraint",
    "Thêm idempotency key"
   ],
   "a": 1,
   "e": "Không khoá thì có race/lost update."
  },
  {
   "q": "Idempotency key trong chuyển tiền dùng để:",
   "o": [
    "Tăng tốc UPDATE",
    "Thay thế transaction",
    "Xử lý an toàn khi request bị gọi lặp",
    "Tạo khoá chính tự tăng"
   ],
   "a": 2,
   "e": "Request lặp không gây trừ tiền hai lần."
  },
  {
   "q": "Trong inventory reservation, câu UPDATE nào tránh oversell?",
   "o": [
    "UPDATE stock SET available = 0 WHERE product_id=42",
    "UPDATE stock SET available = available + 1 WHERE product_id=42",
    "UPDATE stock SET available = :old - 1 WHERE product_id=42",
    "UPDATE stock SET available = available - 1 WHERE product_id=42 AND available >= 1"
   ],
   "a": 3,
   "e": "Điều kiện available >= 1 và cập nhật tương đối bảo đảm không âm."
  },
  {
   "q": "Lỗi 'SELECT trước rồi UPDATE sau' không có lock gây ra:",
   "o": [
    "Race condition dẫn đến oversell",
    "Deadlock chắc chắn",
    "Phantom bị chặn",
    "Mất index"
   ],
   "a": 0,
   "e": "Hai request cùng thấy còn hàng."
  },
  {
   "q": "Dữ liệu reservations hết hạn (expires_at) cần gì?",
   "o": [
    "Xoá bảng stock",
    "Job dọn reservations hết hạn trả lại tồn kho",
    "Tăng isolation lên Read Uncommitted",
    "Bỏ transaction"
   ],
   "a": 1,
   "e": "Nếu thanh toán thất bại/timeout phải trả lại slot."
  },
  {
   "q": "Unique (order_id, product_id) trên reservations nhằm:",
   "o": [
    "Tăng tốc ORDER BY",
    "Chống deadlock",
    "Tránh giữ chỗ trùng",
    "Tạo partition"
   ],
   "a": 2,
   "e": "Đảm bảo một đơn chỉ giữ chỗ một lần cho mỗi sản phẩm."
  },
  {
   "q": "Cách chống tạo payment trùng khi API được gọi lặp:",
   "o": [
    "Kiểm tra SELECT rồi INSERT không khoá",
    "Dùng OFFSET/LIMIT",
    "Dùng soft delete",
    "Unique index trên idempotency_key và upsert"
   ],
   "a": 3,
   "e": "Unique ràng buộc ở mức DB đóng lại race."
  },
  {
   "q": "TOCTOU trong ngữ cảnh idempotency là:",
   "o": [
    "Kiểm tra tồn tại rồi mới chèn, bị race ở giữa",
    "Một kiểu index",
    "Một kiểu partition",
    "Một mức isolation"
   ],
   "a": 0,
   "e": "Time-of-check to time-of-use."
  },
  {
   "q": "Cú pháp upsert của PostgreSQL là:",
   "o": [
    "INSERT ... ON DUPLICATE KEY UPDATE (cú pháp PostgreSQL)",
    "INSERT ... ON CONFLICT (col) DO UPDATE ...",
    "MERGE INTO ... LIMIT 1",
    "REPLACE ... RETURNING"
   ],
   "a": 1,
   "e": "ON DUPLICATE KEY UPDATE là cú pháp của MySQL."
  },
  {
   "q": "Cách đúng tăng view_count đồng thời:",
   "o": [
    "Đọc view_count vào app, +1 rồi UPDATE giá trị đó",
    "SELECT rồi UPDATE không transaction",
    "UPDATE posts SET view_count = view_count + 1 WHERE id=:id",
    "DELETE rồi INSERT lại"
   ],
   "a": 2,
   "e": "Cập nhật nguyên tử ở DB tránh lost update."
  },
  {
   "q": "Hot counter mở rộng bằng cách:",
   "o": [
    "Dùng OFFSET lớn",
    "Dùng Serializable cho mọi lần",
    "Tắt index",
    "Sharded counter, tổng hợp bằng view hoặc job"
   ],
   "a": 3,
   "e": "Chia counter thành nhiều dòng để giảm tranh chấp."
  },
  {
   "q": "Vì sao OFFSET/LIMIT lớn không ổn cho pagination khi dữ liệu thay đổi?",
   "o": [
    "Gây skip/duplicate và chậm",
    "Luôn chính xác",
    "Chỉ chạy được ở MySQL",
    "Không cần ORDER BY"
   ],
   "a": 0,
   "e": "Dữ liệu chèn/xoá làm lệch vị trí offset."
  },
  {
   "q": "Keyset pagination dùng điều kiện nào ở trang tiếp theo?",
   "o": [
    "OFFSET 50 * page",
    "(created_at, id) < (:last_created_at, :last_id) với ORDER BY created_at DESC, id DESC",
    "WHERE id > random()",
    "LIMIT 50 OFFSET :n"
   ],
   "a": 1,
   "e": "Seek theo giá trị cuối trang trước."
  },
  {
   "q": "Vì sao cần cột phụ (id) trong ORDER BY của keyset pagination?",
   "o": [
    "Để tạo index bitmap",
    "Để tránh dùng LIMIT",
    "Để thứ tự deterministic khi created_at trùng nhau",
    "Để bật partition"
   ],
   "a": 2,
   "e": "Tie-breaker tránh bỏ sót/lặp bản ghi."
  },
  {
   "q": "Index (status, created_at DESC) hợp lý cho truy vấn nào?",
   "o": [
    "WHERE created_at > ... ORDER BY status",
    "WHERE email LIKE '%a'",
    "WHERE lower(status)='active'",
    "WHERE status='ACTIVE' AND created_at > ... ORDER BY created_at DESC LIMIT 100"
   ],
   "a": 3,
   "e": "Điều kiện bằng trước, rồi range và ORDER BY khớp thứ tự index."
  },
  {
   "q": "Lỗi nào làm mất khả năng dùng index?",
   "o": [
    "Bọc hàm lên cột trong WHERE (vd lower(status))",
    "Dùng điều kiện bằng trên cột đầu của index",
    "Dùng composite index",
    "Dùng LIMIT"
   ],
   "a": 0,
   "e": "Hàm trên cột khiến index thường không được dùng."
  },
  {
   "q": "Hai transaction cập nhật id=1 rồi id=2 và id=2 rồi id=1 dẫn đến:",
   "o": [
    "Phantom Read",
    "Deadlock",
    "Dirty Read",
    "Write skew"
   ],
   "a": 1,
   "e": "Khoá ở thứ tự khác nhau tạo vòng chờ."
  },
  {
   "q": "Cách xử lý deadlock đúng là:",
   "o": [
    "Bỏ transaction",
    "Tăng isolation lên Read Uncommitted",
    "Quy ước thứ tự truy cập, bắt lỗi deadlock và retry",
    "Giữ transaction thật dài"
   ],
   "a": 2,
   "e": "Thứ tự nhất quán và retry là giải pháp chuẩn."
  },
  {
   "q": "Bảng log lớn cần giữ 90 ngày, cách xoá dữ liệu hiệu quả nhất là:",
   "o": [
    "DELETE từng dòng liên tục",
    "TRUNCATE toàn bộ mỗi ngày",
    "Thêm index trên mọi cột",
    "Partition theo ngày/tháng và DROP partition cũ"
   ],
   "a": 3,
   "e": "DROP partition nhanh, ít bloat hơn DELETE."
  },
  {
   "q": "Cú pháp declarative partitioning của PostgreSQL:",
   "o": [
    "PARTITION BY RANGE (ts)",
    "PARTITION BY KEYSET (ts)",
    "SHARD BY (ts)",
    "SPLIT TABLE ts"
   ],
   "a": 0,
   "e": "Có thể dùng RANGE, LIST, HASH."
  },
  {
   "q": "Lưu ý nào đúng về partition trong PostgreSQL?",
   "o": [
    "Index parent luôn bao phủ mọi thứ không cần cấu hình",
    "PK/UNIQUE phải gồm cột partition key; query cần lọc theo partition key để có partition pruning",
    "Không thể DROP partition",
    "Partition tự chuyển thành shard"
   ],
   "a": 1,
   "e": "Cần kiểm tra index và pruning."
  },
  {
   "q": "Soft delete mà vẫn giữ email duy nhất trong bản ghi chưa xoá dùng:",
   "o": [
    "UNIQUE trên toàn bảng email",
    "Không dùng unique",
    "Partial unique index WHERE deleted_at IS NULL",
    "DELETE vật lý"
   ],
   "a": 2,
   "e": "Unique toàn bảng chặn chèn lại email đã xoá mềm."
  },
  {
   "q": "Hạn chế khi dùng UNIQUE(email) toàn bảng với soft delete:",
   "o": [
    "Cho phép trùng email",
    "Chậm INSERT 10 lần",
    "Mất cột deleted_at",
    "Không chèn lại được bản ghi cùng email đã xoá mềm"
   ],
   "a": 3,
   "e": "Bản ghi đã xoá vẫn nằm trong bảng nên vẫn chiếm unique."
  },
  {
   "q": "Cách audit thay đổi dữ liệu phù hợp là:",
   "o": [
    "Trigger ghi audit table hoặc CDC (Debezium)/outbox",
    "Chỉ log ở ứng dụng và bỏ DB",
    "Dùng SELECT *",
    "Dùng OFFSET"
   ],
   "a": 0,
   "e": "Triggers hoặc logical decoding/CDC."
  },
  {
   "q": "Nhược điểm của trigger audit:",
   "o": [
    "Không ghi được INSERT",
    "Trigger nặng làm chậm OLTP, không idempotent khi reprocess",
    "Không dùng được với PostgreSQL",
    "Luôn bị rollback"
   ],
   "a": 1,
   "e": "Cần cân nhắc khi tải lớn."
  },
  {
   "q": "TG_OP trong trigger PostgreSQL là gì?",
   "o": [
    "Tên bảng",
    "Thời gian chạy",
    "Biến chứa loại thao tác (INSERT/UPDATE/DELETE)",
    "Số dòng bị ảnh hưởng"
   ],
   "a": 2,
   "e": "Dùng để ghi action vào audit."
  },
  {
   "q": "Thứ tự đúng của migration không downtime là:",
   "o": [
    "Dọn cũ, thêm cột mới, backfill, dual-write, chuyển đọc",
    "Dual-write, dọn cũ, backfill, thêm cột",
    "Backfill, chuyển đọc, thêm cột, dual-write",
    "Thêm cột mới, backfill, dual-write, chuyển đọc, dọn cũ"
   ],
   "a": 3,
   "e": "Mỗi bước giữ tương thích ngược."
  },
  {
   "q": "Backfill dữ liệu lớn nên làm thế nào?",
   "o": [
    "Theo batch nhỏ, chạy nền; tạo index CONCURRENTLY (PG)",
    "Một UPDATE khổng lồ trong một transaction",
    "Dừng hệ thống",
    "Xoá và import lại"
   ],
   "a": 0,
   "e": "Giảm khoá và thời gian chặn."
  },
  {
   "q": "Rủi ro thường gặp khi migration là:",
   "o": [
    "Dùng cột mới backward compatible",
    "ALTER blocking lớn và thiếu plan rollback",
    "Backfill theo batch",
    "Dual-write tạm thời"
   ],
   "a": 1,
   "e": "Đó là các rủi ro nêu trong tài liệu."
  },
  {
   "q": "Retry giao dịch ở Serializable cần điều kiện gì để không double-charge?",
   "o": [
    "Retry vô hạn không backoff",
    "Tắt transaction",
    "Nghiệp vụ idempotent/idempotency key và exponential backoff",
    "Dùng Read Uncommitted"
   ],
   "a": 2,
   "e": "Retry không idempotent có thể tính tiền hai lần."
  },
  {
   "q": "Cần bắt những lỗi nào để retry?",
   "o": [
    "Syntax error",
    "Table not found",
    "Permission denied",
    "serialization_failure hoặc deadlock"
   ],
   "a": 3,
   "e": "Hai lỗi này do cạnh tranh và có thể thành công khi thử lại."
  },
  {
   "q": "PITR trong PostgreSQL và MySQL dựa trên:",
   "o": [
    "Base backup + WAL (PG), binlog (MySQL)",
    "Chỉ snapshot ảnh đĩa",
    "Chỉ dump SQL hằng tuần",
    "Chỉ replication đồng bộ"
   ],
   "a": 0,
   "e": "WAL/binlog cho phép replay tới một thời điểm."
  },
  {
   "q": "Lỗi thường gặp với PITR là:",
   "o": [
    "Test khôi phục định kỳ",
    "Không test khôi phục, retention quá ngắn, thiếu monitoring",
    "Giữ WAL đủ lâu",
    "Có monitoring"
   ],
   "a": 1,
   "e": "Backup chưa thử khôi phục thì chưa chắc dùng được."
  },
  {
   "q": "Thiết kế index cho multi-tenant theo tenant:",
   "o": [
    "CREATE INDEX ... ON orders(created_at DESC)",
    "Không dùng index",
    "CREATE INDEX ... ON orders(tenant_id, created_at DESC)",
    "CREATE INDEX ... ON orders(created_at, tenant_id) cho mọi truy vấn theo tenant"
   ],
   "a": 2,
   "e": "tenant_id đứng đầu để lọc theo tenant nhanh."
  },
  {
   "q": "Lỗi nguy hiểm nhất trong multi-tenant khi quên điều kiện lọc là:",
   "o": [
    "Chậm ORDER BY",
    "Mất unique",
    "Mất partition",
    "Lộ dữ liệu giữa các tenant"
   ],
   "a": 3,
   "e": "Cần luôn lọc theo tenant_id hoặc dùng schema riêng."
  },
  {
   "q": "Hệ nào có thể implicit commit khi chạy DDL trong transaction?",
   "o": [
    "MySQL (một số DDL)",
    "Không hệ nào",
    "Chỉ PostgreSQL",
    "Mọi hệ như nhau"
   ],
   "a": 0,
   "e": "Do đó không nên giả định DDL nằm cùng transaction với DML."
  },
  {
   "q": "Cách xử lý bẫy DDL implicit commit:",
   "o": [
    "Đặt DDL giữa hai DML để rollback được",
    "Tách DDL khỏi DML, dùng migration có kiểm soát",
    "Dùng Read Uncommitted",
    "Dùng autocommit=0 là đủ"
   ],
   "a": 1,
   "e": "Kiểm tra tài liệu của DB đang dùng."
  },
  {
   "q": "Trong phụ lục mẫu trả lời, bước đầu tiên là:",
   "o": [
    "Chọn ngay Serializable",
    "Thêm mọi index có thể",
    "Làm rõ mục tiêu nghiệp vụ và bất biến (invariants)",
    "Viết code retry"
   ],
   "a": 2,
   "e": "Rồi mới đến isolation, schema, khoá, retry."
  },
  {
   "q": "Khi thiết kế index cho truy vấn chính nên tránh:",
   "o": [
    "Index theo điều kiện thường dùng",
    "Xem execution plan",
    "Composite index hợp lý",
    "Over-index"
   ],
   "a": 3,
   "e": "Quá nhiều index làm chậm ghi."
  }
 ]
};
