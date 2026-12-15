window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t33"] = {
 "essays": [
  {
   "q": "Transaction là gì? Khi nào thì thành công/thất bại?",
   "a": "Transaction (giao dịch) là một chuỗi thao tác CSDL (INSERT/UPDATE/DELETE, đôi khi cả SELECT có locking) được thực hiện như một đơn vị công việc không thể chia nhỏ. Hoặc thành công hoàn toàn (COMMIT) hoặc thất bại hoàn toàn (ROLLBACK), không có trạng thái nửa vời.",
   "kw": [
    [
     "transaction",
     "giao dịch"
    ],
    [
     "commit"
    ],
    [
     "rollback"
    ],
    [
     "đơn vị",
     "unit",
     "không thể chia",
     "atomic",
     "nguyên tử"
    ]
   ]
  },
  {
   "q": "Autocommit là gì và SAVEPOINT dùng để làm gì?",
   "a": "Nhiều client/driver bật autocommit: mỗi câu lệnh là một transaction riêng; muốn gom nhiều bước phải BEGIN/START TRANSACTION rồi COMMIT/ROLLBACK. SAVEPOINT cho phép rollback cục bộ một phần (ROLLBACK TO sp1) trong transaction dài mà không huỷ toàn bộ; cuối cùng vẫn phải COMMIT thì thay đổi mới có hiệu lực.",
   "kw": [
    [
     "autocommit"
    ],
    [
     "begin",
     "start transaction"
    ],
    [
     "savepoint"
    ],
    [
     "rollback to",
     "cục bộ",
     "một phần",
     "partial"
    ]
   ]
  },
  {
   "q": "Atomicity (tính nguyên tử) trong ACID là gì? Cho ví dụ.",
   "a": "Atomicity là tất cả hoặc không gì cả: nếu một bước thất bại thì toàn bộ thay đổi trong transaction bị huỷ. Ví dụ chuyển tiền: trừ tiền tài khoản A và cộng tiền tài khoản B phải cùng thành công hoặc cùng ROLLBACK, tránh bị trừ tiền mà không được cộng sang bên kia.",
   "kw": [
    [
     "atomicity",
     "nguyên tử"
    ],
    [
     "tất cả hoặc không",
     "all or nothing",
     "all-or-nothing"
    ],
    [
     "rollback"
    ],
    [
     "chuyển tiền",
     "transfer"
    ]
   ]
  },
  {
   "q": "Consistency (tính nhất quán) trong ACID là gì? DB bảo vệ nó thế nào?",
   "a": "Consistency là chuyển DB từ một trạng thái hợp lệ sang một trạng thái hợp lệ khác, tuân thủ mọi rule/constraint. DB áp các ràng buộc PK, FK, UNIQUE, CHECK, trigger; ví dụ CHECK (balance >= 0) khiến COMMIT thất bại nếu số dư âm. Nên đặt các invariants vào DB thay vì chỉ ở ứng dụng.",
   "kw": [
    [
     "consistency",
     "nhất quán"
    ],
    [
     "constraint",
     "ràng buộc"
    ],
    [
     "check"
    ],
    [
     "hợp lệ",
     "valid",
     "invariant"
    ]
   ]
  },
  {
   "q": "Isolation (tính cô lập) trong ACID là gì? Lost update tránh bằng gì?",
   "a": "Isolation nghĩa là các transaction đồng thời không gây sai lệch cho nhau; kết quả tương đương như thực thi tuần tự (mức cụ thể phụ thuộc isolation level). Khi tính toán dựa trên giá trị vừa đọc, dùng SELECT ... FOR UPDATE để khoá hàng, tránh Lost Update.",
   "kw": [
    [
     "isolation",
     "cô lập"
    ],
    [
     "đồng thời",
     "concurrent"
    ],
    [
     "tuần tự",
     "serial"
    ],
    [
     "for update",
     "khoá",
     "lock"
    ]
   ]
  },
  {
   "q": "Durability (tính bền vững) đảm bảo thế nào? Cấu hình MySQL/PostgreSQL liên quan?",
   "a": "Sau COMMIT dữ liệu tồn tại bền vững dù crash, nhờ ghi log (WAL/redo log) ra đĩa. PostgreSQL có synchronous_commit, fsync, full_page_writes (tắt fsync có thể mất dữ liệu). MySQL/InnoDB: innodb_flush_log_at_trx_commit=1 an toàn nhất, 2/0 nhanh hơn nhưng có thể mất dữ liệu khi crash; nên kèm sync_binlog=1 khi dùng binlog/replication.",
   "kw": [
    [
     "durability",
     "bền vững"
    ],
    [
     "wal",
     "redo log",
     "log"
    ],
    [
     "innodb_flush_log_at_trx_commit",
     "synchronous_commit",
     "fsync"
    ],
    [
     "crash"
    ]
   ]
  },
  {
   "q": "Trong Spring, @Transactional rollback mặc định với loại exception nào?",
   "a": "Mặc định Spring chỉ rollback cho RuntimeException (và Error). Với checked exception phải khai báo rollbackFor, ví dụ @Transactional(rollbackFor = Exception.class); nếu không, checked exception vẫn commit.",
   "kw": [
    [
     "runtimeexception",
     "unchecked"
    ],
    [
     "checked"
    ],
    [
     "rollbackfor"
    ],
    [
     "@transactional",
     "transactional"
    ]
   ]
  },
  {
   "q": "Phân biệt Dirty Read, Non-Repeatable Read và Phantom Read.",
   "a": "Dirty Read: đọc dữ liệu chưa commit của transaction khác. Non-Repeatable Read: đọc cùng một dòng nhiều lần cho kết quả khác do UPDATE/DELETE đã commit xen giữa. Phantom Read: cùng một truy vấn điều kiện nhưng số dòng thay đổi do INSERT/DELETE xen giữa.",
   "kw": [
    [
     "dirty read"
    ],
    [
     "non-repeatable",
     "non repeatable",
     "không lặp lại"
    ],
    [
     "phantom"
    ],
    [
     "chưa commit",
     "uncommitted"
    ]
   ]
  },
  {
   "q": "Bốn mức isolation ANSI chặn/cho phép những hiện tượng nào?",
   "a": "Read Uncommitted: cho phép Dirty, Non-Repeatable, Phantom. Read Committed: chặn Dirty Read, vẫn có Non-Repeatable và Phantom. Repeatable Read: chặn Dirty và Non-Repeatable, vẫn có thể Phantom (tuỳ engine). Serializable: chặn cả ba, tương đương chạy tuần tự nhưng giảm concurrency mạnh.",
   "kw": [
    [
     "read uncommitted"
    ],
    [
     "read committed"
    ],
    [
     "repeatable read"
    ],
    [
     "serializable"
    ]
   ]
  },
  {
   "q": "Isolation level mặc định của PostgreSQL, MySQL InnoDB, SQL Server, Oracle là gì?",
   "a": "PostgreSQL, SQL Server và Oracle mặc định Read Committed (Oracle dùng statement-level read consistency qua MVCC; SQL Server dựa trên khoá trừ khi bật RCSI). MySQL/InnoDB mặc định Repeatable Read.",
   "kw": [
    [
     "postgres"
    ],
    [
     "mysql",
     "innodb"
    ],
    [
     "read committed"
    ],
    [
     "repeatable read"
    ],
    [
     "oracle"
    ]
   ]
  },
  {
   "q": "Repeatable Read ở PostgreSQL và MySQL InnoDB khác nhau thế nào?",
   "a": "PostgreSQL Repeatable Read thực chất là Snapshot Isolation: mọi SELECT thấy cùng một snapshot, thường không thấy phantom nhưng vẫn có write skew. InnoDB Repeatable Read: non-locking read dùng snapshot nhất quán, còn locking read (FOR UPDATE/SHARE) dùng next-key/gap lock để chặn phantom.",
   "kw": [
    [
     "snapshot"
    ],
    [
     "write skew"
    ],
    [
     "next-key",
     "gap lock",
     "gap"
    ],
    [
     "locking read",
     "for update"
    ]
   ]
  },
  {
   "q": "Kể tên các anomaly ngoài dirty/non-repeatable/phantom: Dirty Write, Lost Update, Read Skew.",
   "a": "Dirty Write: hai transaction ghi đè bản ghi chưa commit của nhau (hầu hết DB chặn ở mọi level). Lost Update: hai transaction đọc cùng giá trị rồi ghi đè nhau làm mất cập nhật của một bên (xảy ra ở Read Committed/SI nếu không khoá hoặc optimistic check). Read Skew: thấy trạng thái không nhất quán giữa nhiều dòng do đọc ở các thời điểm khác nhau.",
   "kw": [
    [
     "dirty write"
    ],
    [
     "lost update",
     "mất cập nhật"
    ],
    [
     "read skew"
    ],
    [
     "ghi đè",
     "overwrite"
    ]
   ]
  },
  {
   "q": "Write skew là gì? Cho ví dụ và cách khắc phục.",
   "a": "Write skew: hai transaction đều thỏa ràng buộc khi xét riêng (theo snapshot) nhưng kết hợp lại vi phạm; điển hình dưới Snapshot Isolation. Ví dụ hai bác sĩ cùng thấy có 2 người đang trực nên cùng xin nghỉ, kết quả 0 người trực. Khắc phục: dùng Serializable (và retry), hoặc SELECT ... FOR UPDATE các hàng liên quan, hoặc version check.",
   "kw": [
    [
     "write skew"
    ],
    [
     "snapshot isolation",
     "snapshot"
    ],
    [
     "serializable"
    ],
    [
     "for update",
     "khoá",
     "lock",
     "version"
    ]
   ]
  },
  {
   "q": "Snapshot Isolation khác Serializable thế nào? Vì sao SI vẫn bị write skew?",
   "a": "SI cho một snapshot nhất quán tại thời điểm bắt đầu transaction, đọc không chặn ghi và ngược lại, tăng concurrency; chặn dirty và non-repeatable read nhưng không khoá predicate nên không đảm bảo serializable. Hai transaction đọc snapshot hợp lệ rồi cập nhật các hàng khác nhau gây write skew. PostgreSQL Serializable dùng SSI để phát hiện xung đột và abort một transaction (SQLSTATE 40001).",
   "kw": [
    [
     "snapshot isolation",
     "snapshot"
    ],
    [
     "predicate"
    ],
    [
     "ssi",
     "serializable snapshot"
    ],
    [
     "40001",
     "serialization_failure",
     "abort"
    ]
   ]
  },
  {
   "q": "Lock-based (2PL) khác MVCC thế nào?",
   "a": "Lock-based/2PL dùng shared/exclusive lock trên hàng/trang/bảng, Serializable có thể dùng key-range/predicate lock để chặn phantom. MVCC giữ nhiều phiên bản bản ghi: đọc thấy phiên bản khớp snapshot, ghi tạo phiên bản mới, nhờ đó giảm chặn giữa đọc và ghi.",
   "kw": [
    [
     "2pl",
     "lock",
     "khoá"
    ],
    [
     "mvcc",
     "multi-version",
     "nhiều phiên bản"
    ],
    [
     "shared",
     "exclusive"
    ],
    [
     "key-range",
     "predicate",
     "phạm vi"
    ]
   ]
  },
  {
   "q": "Lost Update là gì? Phòng tránh bằng pessimistic và optimistic locking như thế nào?",
   "a": "Lost Update: hai transaction đọc cùng giá trị rồi cập nhật dựa trên giá trị cũ, một cập nhật bị ghi đè. Pessimistic: BEGIN; SELECT ... FOR UPDATE; UPDATE; COMMIT. Optimistic: thêm cột version, UPDATE ... SET version=version+1 WHERE id=1 AND version=:old; nếu 0 row bị ảnh hưởng thì retry.\nUPDATE accounts SET balance=balance-10, version=version+1 WHERE id=1 AND version=:v;",
   "kw": [
    [
     "lost update"
    ],
    [
     "pessimistic",
     "bi quan",
     "for update"
    ],
    [
     "optimistic",
     "lạc quan"
    ],
    [
     "version"
    ],
    [
     "retry",
     "thử lại"
    ]
   ]
  },
  {
   "q": "Phantom Read ngăn chặn bằng cách nào?",
   "a": "Dùng Serializable, hoặc dùng locking read với khoá phạm vi (next-key lock ở InnoDB, key-range lock ở SQL Server Serializable). Ví dụ SELECT ... WHERE amount BETWEEN 100 AND 200 FOR UPDATE sẽ chặn transaction khác INSERT vào khoảng đó. Nếu chỉ SELECT thường thì vẫn có thể thấy phantom.",
   "kw": [
    [
     "phantom"
    ],
    [
     "serializable"
    ],
    [
     "next-key",
     "key-range",
     "range",
     "phạm vi"
    ],
    [
     "for update",
     "locking read"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng Serializable và xử lý lỗi ra sao?",
   "a": "Dùng khi tính đúng đắn phải tương đương tuần tự: giao dịch tài chính, ràng buộc tập phức tạp, kiểm kê, đặt chỗ. Chi phí là tăng xung đột và xác suất abort, nên phải thiết kế retry: bắt serialization_failure (40001), ROLLBACK, backoff rồi chạy lại cả transaction.",
   "kw": [
    [
     "serializable"
    ],
    [
     "abort",
     "serialization_failure",
     "40001"
    ],
    [
     "retry",
     "thử lại"
    ],
    [
     "backoff"
    ]
   ]
  },
  {
   "q": "Deadlock là gì, nguyên nhân và cách xử lý?",
   "a": "Deadlock xảy ra khi hai hay nhiều transaction giữ khoá theo thứ tự khác nhau tạo vòng chờ lẫn nhau; DB phát hiện và abort một bên (SQLSTATE 40P01 ở PG, 1205 ở SQL Server). Xử lý: giữ thứ tự truy cập tài nguyên nhất quán (vd id tăng dần), giữ transaction ngắn, dùng index phù hợp để giảm phạm vi khoá, bắt lỗi deadlock và retry (idempotent, backoff).",
   "kw": [
    [
     "deadlock"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "ngắn",
     "short"
    ],
    [
     "retry",
     "thử lại"
    ],
    [
     "index"
    ]
   ]
  },
  {
   "q": "Transaction dài ảnh hưởng gì đến MVCC trong PostgreSQL?",
   "a": "Transaction dài giữ snapshot cũ nên VACUUM không dọn được các phiên bản cũ, gây bloat. Kiểm tra bằng pg_stat_activity (xact_start). Giải pháp: kết thúc sớm transaction, chia nhỏ batch, cấu hình autovacuum, tránh idle in transaction.",
   "kw": [
    [
     "vacuum"
    ],
    [
     "bloat"
    ],
    [
     "snapshot"
    ],
    [
     "pg_stat_activity",
     "long-running",
     "dài"
    ]
   ]
  },
  {
   "q": "Nên chọn isolation level nào trong thực tế?",
   "a": "OLTP thông thường: Read Committed (hoặc RCSI/SI) thường đủ. Cần đọc ổn định một hàng qua nhiều bước: Repeatable Read kết hợp FOR UPDATE. Ràng buộc theo tập dễ write skew: Serializable hoặc thiết kế khoá/predicate. Báo cáo/analytics: snapshot/Read Committed. Nguyên tắc: chọn mức thấp nhất đáp ứng đúng đắn, giữ transaction ngắn.",
   "kw": [
    [
     "read committed"
    ],
    [
     "repeatable read"
    ],
    [
     "serializable"
    ],
    [
     "ngắn",
     "short"
    ],
    [
     "thấp nhất",
     "lowest"
    ]
   ]
  },
  {
   "q": "ACID khác Eventual Consistency thế nào? Cách kết hợp?",
   "a": "ACID cho nhất quán mạnh trong một DB đơn; eventual consistency trong hệ phân tán chấp nhận trễ đồng bộ, hợp với đọc nhiều/ghi phân tán. Có thể kết hợp bằng outbox pattern, saga hoặc CDC để đồng bộ giữa OLTP và kho dữ liệu.",
   "kw": [
    [
     "acid"
    ],
    [
     "eventual"
    ],
    [
     "outbox",
     "saga",
     "cdc"
    ],
    [
     "phân tán",
     "distributed"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Trong transaction chuyển tiền (trừ A, cộng B), thuộc tính ACID nào đảm bảo cả hai lệnh cùng thành công hoặc cùng bị huỷ?",
   "o": [
    "Atomicity",
    "Consistency",
    "Isolation",
    "Durability"
   ],
   "a": 0,
   "e": "Atomicity là all-or-nothing: nếu một lệnh lỗi thì ROLLBACK toàn bộ."
  },
  {
   "q": "Với ràng buộc CHECK (balance >= 0), UPDATE làm số dư âm rồi COMMIT sẽ ra sao và thuộc tính nào được thể hiện?",
   "o": [
    "COMMIT thành công, thể hiện Atomicity",
    "COMMIT thất bại, thể hiện Consistency",
    "COMMIT thất bại, thể hiện Durability",
    "COMMIT thành công, thể hiện Isolation"
   ],
   "a": 1,
   "e": "Constraint của DB bảo vệ tính nhất quán: vi phạm thì transaction bị từ chối."
  },
  {
   "q": "Tại sao đặt rule bất biến (invariants) vào constraint/trigger ở DB?",
   "o": [
    "Để loại bỏ hoàn toàn nhu cầu dùng transaction",
    "Để tăng tốc độ ghi log WAL",
    "DB tự bảo vệ dữ liệu, không phụ thuộc ứng dụng bỏ qua kiểm tra",
    "Để tránh phải đặt isolation level"
   ],
   "a": 2,
   "e": "Constraint ở DB luôn được áp dụng cho mọi client, nên đảm bảo Consistency."
  },
  {
   "q": "Cấu hình InnoDB nào an toàn nhất cho durability?",
   "o": [
    "innodb_flush_log_at_trx_commit=0",
    "innodb_flush_log_at_trx_commit=2",
    "sync_binlog=0",
    "innodb_flush_log_at_trx_commit=1"
   ],
   "a": 3,
   "e": "Giá trị 1 flush log ra đĩa mỗi commit; 0/2 nhanh hơn nhưng có thể mất dữ liệu khi crash."
  },
  {
   "q": "Khi dùng binlog/replication, cấu hình nào nên kết hợp với innodb_flush_log_at_trx_commit=1?",
   "o": [
    "sync_binlog=1",
    "sync_binlog=0",
    "fsync=off",
    "synchronous_commit=off"
   ],
   "a": 0,
   "e": "sync_binlog=1 đảm bảo binlog được flush mỗi commit, đồng bộ với redo log."
  },
  {
   "q": "Tắt fsync trong PostgreSQL có rủi ro gì?",
   "o": [
    "Làm transaction không thể rollback",
    "Có thể mất/hỏng dữ liệu khi crash",
    "Làm Read Committed thành Read Uncommitted",
    "Làm tăng deadlock"
   ],
   "a": 1,
   "e": "fsync đảm bảo WAL xuống đĩa; tắt đi thì Durability không còn được bảo đảm."
  },
  {
   "q": "Với Spring @Transactional mặc định, exception nào gây rollback?",
   "o": [
    "Mọi checked exception như IOException",
    "Chỉ SQLException",
    "RuntimeException (unchecked)",
    "Không exception nào, phải gọi rollback thủ công"
   ],
   "a": 2,
   "e": "Muốn rollback cho checked exception phải khai báo rollbackFor."
  },
  {
   "q": "Autocommit đang bật và bạn chạy hai lệnh UPDATE (chuyển tiền) liên tiếp mà không BEGIN. Điều gì xảy ra?",
   "o": [
    "Cả hai lệnh tự gom thành một transaction",
    "Cả hai bị hoãn đến khi gọi COMMIT",
    "DB tự áp Serializable cho cả hai",
    "Mỗi lệnh là một transaction riêng, lệnh sau lỗi không rollback lệnh trước"
   ],
   "a": 3,
   "e": "Autocommit commit từng statement nên mất tính nguyên tử cho nhiều bước."
  },
  {
   "q": "Sau ROLLBACK TO sp1 trong transaction, phát biểu nào đúng?",
   "o": [
    "Chỉ huỷ thay đổi sau sp1; transaction vẫn tiếp tục và cần COMMIT",
    "Huỷ toàn bộ transaction và kết thúc",
    "Commit các thay đổi trước sp1 ngay lập tức",
    "Xoá luôn savepoint sp1 và kết thúc transaction"
   ],
   "a": 0,
   "e": "SAVEPOINT cho rollback cục bộ; thay đổi chỉ có hiệu lực khi COMMIT cuối."
  },
  {
   "q": "Hiện tượng nào là đọc dữ liệu chưa commit của transaction khác?",
   "o": [
    "Non-Repeatable Read",
    "Dirty Read",
    "Phantom Read",
    "Lost Update"
   ],
   "a": 1,
   "e": "Dirty Read đọc dữ liệu uncommitted có thể sau đó bị rollback."
  },
  {
   "q": "Cùng một dòng, đọc hai lần trong một transaction cho giá trị khác do transaction khác đã UPDATE và commit. Đây là:",
   "o": [
    "Dirty Read",
    "Phantom Read",
    "Non-Repeatable Read",
    "Dirty Write"
   ],
   "a": 2,
   "e": "Giá trị của cùng một dòng thay đổi giữa hai lần đọc là non-repeatable read."
  },
  {
   "q": "Cùng truy vấn WHERE amount BETWEEN 100 AND 200 lần sau trả thêm dòng do transaction khác INSERT. Đây là:",
   "o": [
    "Non-Repeatable Read",
    "Dirty Read",
    "Read Skew",
    "Phantom Read"
   ],
   "a": 3,
   "e": "Phantom là số dòng thỏa điều kiện thay đổi vì INSERT/DELETE xen giữa."
  },
  {
   "q": "Mức isolation nào thấp nhất nhưng vẫn chặn Dirty Read?",
   "o": [
    "Read Committed",
    "Read Uncommitted",
    "Repeatable Read",
    "Serializable"
   ],
   "a": 0,
   "e": "Read Uncommitted cho phép dirty read; Read Committed là mức đầu tiên chặn nó."
  },
  {
   "q": "Mức nào chặn Dirty Read và Non-Repeatable Read nhưng theo chuẩn ANSI vẫn có thể có Phantom?",
   "o": [
    "Read Committed",
    "Repeatable Read",
    "Read Uncommitted",
    "Serializable"
   ],
   "a": 1,
   "e": "Theo ANSI, chỉ Serializable chặn cả phantom."
  },
  {
   "q": "Isolation level mặc định của MySQL InnoDB là gì?",
   "o": [
    "Read Committed",
    "Serializable",
    "Repeatable Read",
    "Read Uncommitted"
   ],
   "a": 2,
   "e": "InnoDB mặc định Repeatable Read, khác PG/SQL Server/Oracle."
  },
  {
   "q": "Isolation level mặc định của PostgreSQL là gì?",
   "o": [
    "Repeatable Read",
    "Serializable",
    "Read Uncommitted",
    "Read Committed"
   ],
   "a": 3,
   "e": "PostgreSQL mặc định Read Committed."
  },
  {
   "q": "Phát biểu nào đúng về Oracle?",
   "o": [
    "Mặc định Read Committed, hỗ trợ Serializable, không có Read Uncommitted/Repeatable Read kiểu ANSI",
    "Mặc định Repeatable Read",
    "Hỗ trợ đầy đủ cả 4 mức ANSI",
    "Mặc định Serializable"
   ],
   "a": 0,
   "e": "Oracle dùng MVCC với statement-level read consistency."
  },
  {
   "q": "Trong PostgreSQL, Repeatable Read thực chất là:",
   "o": [
    "Lock-based 2PL với key-range lock",
    "Snapshot Isolation",
    "Read Committed với gap lock",
    "Serializable Snapshot Isolation"
   ],
   "a": 1,
   "e": "PG Repeatable Read = SI: không non-repeatable read nhưng vẫn có write skew."
  },
  {
   "q": "Trong PostgreSQL, Serializable được triển khai bằng:",
   "o": [
    "Khoá bảng toàn phần cho mọi SELECT",
    "Gap lock và next-key lock",
    "SSI (Serializable Snapshot Isolation), abort transaction gây xung đột",
    "Chạy duy nhất một transaction một lúc"
   ],
   "a": 2,
   "e": "SSI phát hiện xung đột và abort với serialization_failure (40001)."
  },
  {
   "q": "Lỗi SQLSTATE 40001 trong PostgreSQL cho biết điều gì và nên xử lý thế nào?",
   "o": [
    "Deadlock, nên tăng timeout",
    "Vi phạm unique, nên bỏ qua",
    "Mất kết nối, nên restart DB",
    "serialization_failure, nên ROLLBACK rồi retry"
   ],
   "a": 3,
   "e": "Serializable có thể abort giao dịch, ứng dụng phải retry."
  },
  {
   "q": "Mã lỗi nào là deadlock trong PostgreSQL / SQL Server?",
   "o": [
    "40P01 / 1205",
    "40001 / 1205",
    "40P01 / 40001",
    "23505 / 1205"
   ],
   "a": 0,
   "e": "40P01 là deadlock_detected của PG; 1205 là deadlock victim của SQL Server."
  },
  {
   "q": "Ở InnoDB Repeatable Read, locking read (SELECT ... FOR UPDATE) chặn phantom nhờ:",
   "o": [
    "Table lock toàn bảng",
    "next-key lock (record + gap lock)",
    "Chỉ record lock trên dòng tồn tại",
    "Advisory lock"
   ],
   "a": 1,
   "e": "Next-key lock khoá cả khoảng giữa các key nên chặn INSERT vào range."
  },
  {
   "q": "Trong InnoDB Repeatable Read, SELECT thường (không FOR UPDATE) đọc dữ liệu thế nào?",
   "o": [
    "Qua next-key lock",
    "Qua shared lock mức bảng",
    "Qua consistent snapshot, không khoá",
    "Đọc dữ liệu uncommitted"
   ],
   "a": 2,
   "e": "Non-locking consistent read dùng snapshot."
  },
  {
   "q": "Ở InnoDB Serializable, SELECT thường được xử lý ra sao?",
   "o": [
    "Vẫn là non-locking snapshot read",
    "Bị từ chối",
    "Chạy ở Read Committed",
    "Chuyển thành locking read, giảm concurrency"
   ],
   "a": 3,
   "e": "Serializable của InnoDB biến SELECT thành locking reads."
  },
  {
   "q": "Trong SQL Server, Read Committed mặc định hoạt động ra sao?",
   "o": [
    "Dựa trên khoá, readers có thể block writers; bật RCSI để đọc bản version",
    "Luôn dùng snapshot như PostgreSQL",
    "Cho phép dirty read",
    "Không dùng khoá, chỉ dùng version store"
   ],
   "a": 0,
   "e": "RCSI (READ_COMMITTED_SNAPSHOT) chuyển sang row versioning."
  },
  {
   "q": "Lệnh nào bật Read Committed Snapshot trong SQL Server?",
   "o": [
    "SET TRANSACTION ISOLATION LEVEL SNAPSHOT",
    "ALTER DATABASE db SET READ_COMMITTED_SNAPSHOT ON",
    "ALTER DATABASE db SET ALLOW_SNAPSHOT_ISOLATION ON",
    "SET SESSION CHARACTERISTICS AS SNAPSHOT"
   ],
   "a": 1,
   "e": "ALLOW_SNAPSHOT_ISOLATION bật mức SNAPSHOT, còn RCSI dùng READ_COMMITTED_SNAPSHOT."
  },
  {
   "q": "Lệnh nào xem isolation level hiện tại trong PostgreSQL?",
   "o": [
    "SELECT @@transaction_isolation;",
    "SELECT @@tx_isolation;",
    "SHOW TRANSACTION ISOLATION LEVEL;",
    "DBCC USEROPTIONS"
   ],
   "a": 2,
   "e": "@@transaction_isolation là của MySQL."
  },
  {
   "q": "Lệnh nào đặt isolation level cho phiên của MySQL?",
   "o": [
    "SET SESSION CHARACTERISTICS AS TRANSACTION ISOLATION LEVEL READ COMMITTED;",
    "ALTER SESSION SET ISOLATION_LEVEL = SERIALIZABLE;",
    "ALTER DATABASE db SET READ_COMMITTED_SNAPSHOT ON;",
    "SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;"
   ],
   "a": 3,
   "e": "Các lựa chọn còn lại lần lượt là cú pháp PostgreSQL, Oracle, SQL Server."
  },
  {
   "q": "Lệnh nào Oracle dùng để đặt Serializable cho session?",
   "o": [
    "ALTER SESSION SET ISOLATION_LEVEL = SERIALIZABLE;",
    "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE; (chỉ trong SQL Server)",
    "SET GLOBAL TRANSACTION ISOLATION LEVEL SERIALIZABLE;",
    "SET SESSION CHARACTERISTICS AS SERIALIZABLE;"
   ],
   "a": 0,
   "e": "Oracle dùng ALTER SESSION SET ISOLATION_LEVEL."
  },
  {
   "q": "Hai transaction cùng đọc balance=100; T1 ghi 90, T2 ghi 80 rồi cả hai commit ở Read Committed. Kết quả cuối cùng và tên lỗi:",
   "o": [
    "balance=90, Dirty Read",
    "balance=80, Lost Update",
    "balance=70, không lỗi",
    "balance=80, Phantom Read"
   ],
   "a": 1,
   "e": "Cập nhật của T1 bị T2 ghi đè dựa trên giá trị cũ."
  },
  {
   "q": "Cách nào chống Lost Update theo hướng optimistic?",
   "o": [
    "SELECT ... FOR UPDATE trước khi UPDATE",
    "Nâng lên Read Uncommitted",
    "Thêm cột version và UPDATE ... WHERE id=1 AND version=:old_version",
    "Dùng LOCK TABLE cho mọi lệnh"
   ],
   "a": 2,
   "e": "Nếu 0 row bị ảnh hưởng thì phát hiện xung đột và retry; không giữ khoá khi đọc."
  },
  {
   "q": "Cách nào chống Lost Update theo hướng pessimistic?",
   "o": [
    "Thêm cột version",
    "Dùng SELECT thường rồi UPDATE",
    "Chỉ bật autocommit",
    "BEGIN; SELECT ... FOR UPDATE; UPDATE; COMMIT;"
   ],
   "a": 3,
   "e": "FOR UPDATE khoá hàng ngay khi đọc để transaction khác phải chờ."
  },
  {
   "q": "Ví dụ hai bác sĩ cùng xin nghỉ khiến không ai trực là anomaly nào?",
   "o": [
    "Write Skew",
    "Lost Update",
    "Dirty Write",
    "Fuzzy Read"
   ],
   "a": 0,
   "e": "Hai transaction ghi các hàng khác nhau, mỗi bên hợp lệ theo snapshot nhưng tổng thể vi phạm ràng buộc."
  },
  {
   "q": "Snapshot Isolation KHÔNG ngăn được hiện tượng nào?",
   "o": [
    "Dirty Read",
    "Write skew",
    "Non-Repeatable Read",
    "Dirty Write"
   ],
   "a": 1,
   "e": "SI không serializable nên vẫn có write skew."
  },
  {
   "q": "Cách nào KHÔNG giúp khắc phục write skew?",
   "o": [
    "Chạy Serializable và retry",
    "SELECT ... FOR UPDATE các hàng liên quan",
    "Hạ xuống Read Uncommitted",
    "Dùng cột version/bảng đếm kiểm tra optimistic"
   ],
   "a": 2,
   "e": "Hạ isolation chỉ làm anomaly nhiều hơn."
  },
  {
   "q": "Khác biệt chính của SI so với 2PL về chặn đọc/ghi?",
   "o": [
    "SI: đọc luôn chặn ghi",
    "SI: ghi luôn chặn mọi đọc",
    "Giống hệt 2PL",
    "SI: đọc không chặn ghi và ngược lại"
   ],
   "a": 3,
   "e": "MVCC/SI giảm chặn giữa đọc và ghi, tăng concurrency."
  },
  {
   "q": "Hai transaction cập nhật id=1 rồi id=2 và id=2 rồi id=1. Điều gì xảy ra và cách tránh?",
   "o": [
    "Deadlock; luôn khoá theo cùng thứ tự id tăng dần",
    "Phantom Read; dùng Serializable",
    "Lost Update; dùng version",
    "Dirty Read; dùng Read Committed"
   ],
   "a": 0,
   "e": "Thứ tự khoá nhất quán loại bỏ vòng chờ."
  },
  {
   "q": "Biện pháp nào KHÔNG giúp giảm deadlock?",
   "o": [
    "Giữ thứ tự truy cập nhất quán",
    "Giữ transaction mở lâu và khoá nhiều hàng",
    "Dùng index phù hợp để giảm phạm vi khoá",
    "Bắt lỗi và retry với backoff"
   ],
   "a": 1,
   "e": "Transaction dài và khoá rộng làm tăng xác suất deadlock."
  },
  {
   "q": "Transaction dài trong PostgreSQL gây vấn đề gì với VACUUM?",
   "o": [
    "VACUUM chạy nhanh hơn",
    "VACUUM tự động rollback transaction",
    "VACUUM không dọn được bản cũ, gây bloat",
    "VACUUM khoá toàn bộ bảng"
   ],
   "a": 2,
   "e": "Snapshot cũ giữ lại các phiên bản mà transaction đó còn có thể thấy."
  },
  {
   "q": "Với OLTP thông thường, lựa chọn isolation hợp lý nhất là:",
   "o": [
    "Read Uncommitted",
    "Luôn Serializable",
    "Chỉ autocommit",
    "Read Committed (hoặc RCSI/SI tương đương)"
   ],
   "a": 3,
   "e": "Read Committed cân bằng hiệu năng và tính đúng đắn."
  },
  {
   "q": "Báo cáo/analytics chạy lâu và không muốn khoá ghi nên dùng:",
   "o": [
    "Snapshot hoặc Read Committed với long-running read",
    "Serializable với locking read",
    "Table lock",
    "Read Uncommitted trên bảng giao dịch"
   ],
   "a": 0,
   "e": "Snapshot cho đọc nhất quán không chặn writers."
  },
  {
   "q": "Nguyên tắc vàng khi thiết kế transaction là:",
   "o": [
    "Gói mọi API call vào một transaction",
    "Giữ transaction ngắn, tránh I/O mạng/logic dài khi đang giữ khoá",
    "Luôn dùng Serializable",
    "Tắt retry để tránh lặp"
   ],
   "a": 1,
   "e": "Transaction ngắn giảm tranh chấp và deadlock."
  },
  {
   "q": "Với Serializable (tài chính), ứng dụng phải chuẩn bị gì?",
   "o": [
    "Tắt constraint",
    "Dùng autocommit",
    "Cơ chế retry cho serialization failure",
    "Đặt lock timeout bằng 0"
   ],
   "a": 2,
   "e": "Serializable có xác suất abort cao hơn nên cần retry idempotent."
  },
  {
   "q": "Trong InnoDB, loại khoá nào bảo vệ khoảng trống giữa các giá trị index để ngăn INSERT chèn vào range?",
   "o": [
    "Advisory lock",
    "Key-share lock",
    "Predicate lock kiểu PostgreSQL",
    "Gap lock (nằm trong next-key lock)"
   ],
   "a": 3,
   "e": "InnoDB có record lock, gap lock và next-key lock (= record + gap); gap lock chặn chèn vào khoảng."
  },
  {
   "q": "Outbox pattern, saga hoặc CDC thường dùng để:",
   "o": [
    "Đồng bộ nhất quán cuối cùng giữa các hệ thống/OLTP và kho dữ liệu",
    "Tăng isolation level lên Serializable",
    "Thay thế COMMIT",
    "Tắt WAL"
   ],
   "a": 0,
   "e": "Là các kỹ thuật cho eventual consistency trong hệ phân tán."
  },
  {
   "q": "Dirty Write khác Dirty Read thế nào?",
   "o": [
    "Hai tên gọi của cùng hiện tượng",
    "Dirty Write là ghi đè bản ghi chưa commit của transaction khác; Dirty Read là đọc nó",
    "Dirty Write là đọc hai lần khác nhau",
    "Dirty Read chỉ có ở Serializable"
   ],
   "a": 1,
   "e": "Hầu hết DB chặn Dirty Write ở mọi level."
  }
 ]
};
