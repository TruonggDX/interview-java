window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t34"] = {
 "essays": [
  {
   "q": "So sánh MySQL và Oracle về loại, chi phí và đối tượng sử dụng.",
   "a": "MySQL là open-source (Community Edition) và có bản commercial (Enterprise), chi phí thấp/miễn phí, phù hợp startup, SME, ứng dụng web, e-commerce nhỏ/vừa, read-heavy. Oracle là commercial/proprietary, license và bảo trì rất đắt, phù hợp ngân hàng, tài chính, viễn thông, hệ thống mission-critical, transaction-heavy.",
   "kw": [
    [
     "open-source",
     "mã nguồn mở"
    ],
    [
     "commercial",
     "proprietary",
     "thương mại"
    ],
    [
     "chi phí",
     "license",
     "cost"
    ],
    [
     "ngân hàng",
     "tài chính",
     "mission-critical",
     "doanh nghiệp"
    ]
   ]
  },
  {
   "q": "So sánh scalability, tính năng nâng cao và hỗ trợ giữa MySQL và Oracle.",
   "a": "MySQL tốt cho web app, read-heavy nhưng có giới hạn với hệ thống cực lớn; một số tính năng chỉ có ở Enterprise Edition; hỗ trợ qua community (miễn phí) hoặc commercial. Oracle rất tốt cho hệ thống doanh nghiệp lớn, có nhiều tính năng nâng cao như Partitioning, Advanced Replication, RAC, Flashback, Data Guard, và hỗ trợ chuyên nghiệp 24/7.",
   "kw": [
    [
     "scalab",
     "mở rộng"
    ],
    [
     "rac",
     "partitioning",
     "flashback",
     "data guard"
    ],
    [
     "community"
    ],
    [
     "24/7",
     "hỗ trợ",
     "support"
    ]
   ]
  },
  {
   "q": "Oracle RAC và Data Guard là gì?",
   "a": "Real Application Clusters (RAC) cho phép nhiều instance Oracle chạy trên nhiều server khác nhau nhưng cùng truy cập một database duy nhất; một server lỗi thì các server khác vẫn tiếp tục hoạt động (high availability). Data Guard tạo các bản standby database ở nhiều vị trí địa lý để disaster recovery.",
   "kw": [
    [
     "rac",
     "real application clusters"
    ],
    [
     "data guard",
     "standby"
    ],
    [
     "high availability",
     "sẵn sàng cao"
    ],
    [
     "disaster recovery",
     "phục hồi thảm họa"
    ]
   ]
  },
  {
   "q": "Flashback và Point-in-Time Recovery của Oracle là gì?",
   "a": "Flashback Technology cho phép 'quay ngược thời gian' để xem hoặc khôi phục dữ liệu về một thời điểm trong quá khứ mà không cần restore từ backup. Point-in-Time Recovery khôi phục toàn bộ database về một thời điểm cụ thể.",
   "kw": [
    [
     "flashback"
    ],
    [
     "point-in-time",
     "pitr",
     "thời điểm"
    ],
    [
     "backup",
     "restore"
    ],
    [
     "quá khứ",
     "quay ngược",
     "past"
    ]
   ]
  },
  {
   "q": "Kiến trúc bộ nhớ đặc biệt của Oracle gồm những thành phần nào?",
   "a": "Shared Pool lưu SQL đã parse, execution plan, metadata để tái sử dụng. Database Buffer Cache cache data block từ disk lên memory giảm I/O. Redo Log Buffer ghi lại mọi thay đổi để đảm bảo durability và phục hồi. SGA (System Global Area) là vùng nhớ chia sẻ chứa các cấu trúc này, còn PGA (Program Global Area) là vùng nhớ riêng của mỗi session/process.",
   "kw": [
    [
     "shared pool"
    ],
    [
     "buffer cache"
    ],
    [
     "redo"
    ],
    [
     "sga"
    ],
    [
     "pga"
    ]
   ]
  },
  {
   "q": "Kể các function đặc trưng của MySQL và Oracle, và tương đương giữa chúng.",
   "a": "MySQL: IFNULL, CONCAT, DATE_FORMAT, GROUP_CONCAT, LIMIT offset,count. Oracle: NVL (tương đương IFNULL), NVL2 (không NULL trả expr2 ngược lại expr3), DECODE (giống CASE WHEN ngắn gọn), TO_CHAR/TO_DATE/TO_NUMBER, ROWNUM (pseudo-column dùng phân trang) và ROW_NUMBER() OVER (...) mạnh hơn.",
   "kw": [
    [
     "ifnull",
     "nvl"
    ],
    [
     "decode"
    ],
    [
     "rownum",
     "row_number"
    ],
    [
     "limit"
    ],
    [
     "group_concat"
    ]
   ]
  },
  {
   "q": "NVL, NVL2 và DECODE trong Oracle khác nhau thế nào?",
   "a": "NVL(a,b): trả b nếu a NULL, giống IFNULL của MySQL. NVL2(a,b,c): nếu a không NULL trả b, ngược lại trả c. DECODE(expr, s1, r1, s2, r2, ..., default): so sánh expr với từng giá trị, giống CASE WHEN nhưng ngắn gọn hơn.",
   "kw": [
    [
     "nvl"
    ],
    [
     "nvl2"
    ],
    [
     "decode"
    ],
    [
     "case when",
     "case"
    ],
    [
     "null"
    ]
   ]
  },
  {
   "q": "Trigger là gì và dùng để làm gì?",
   "a": "Trigger là stored program tự động được thực thi khi một sự kiện (INSERT, UPDATE, DELETE) xảy ra trên bảng. Dùng để tự động hoá tác vụ, đảm bảo toàn vẹn dữ liệu, ghi log/audit; ví dụ tự cập nhật cột updated_at mỗi khi UPDATE một hàng.",
   "kw": [
    [
     "trigger"
    ],
    [
     "tự động",
     "event",
     "sự kiện"
    ],
    [
     "insert",
     "update",
     "delete"
    ],
    [
     "audit",
     "log",
     "updated_at"
    ]
   ]
  },
  {
   "q": "Stored Procedure khác Function thế nào?",
   "a": "Stored Procedure là tập câu lệnh SQL biên dịch sẵn lưu trên server, đóng gói logic nghiệp vụ, tái sử dụng, giảm network traffic, tăng bảo mật; có thể không trả về giá trị và có nhiều OUT parameter. Function bắt buộc trả về một giá trị duy nhất và có thể gọi trong SELECT/WHERE.",
   "kw": [
    [
     "procedure"
    ],
    [
     "function",
     "hàm"
    ],
    [
     "out parameter",
     "out"
    ],
    [
     "trả về",
     "return"
    ],
    [
     "select",
     "where"
    ]
   ]
  },
  {
   "q": "Sequence là gì? MySQL xử lý thế nào?",
   "a": "Sequence là đối tượng DB sinh các số tuần tự duy nhất, thường dùng tạo giá trị khoá chính. Oracle: CREATE SEQUENCE user_id_seq START WITH 1 INCREMENT BY 1; lấy giá trị bằng user_id_seq.NEXTVAL FROM DUAL. MySQL thường dùng AUTO_INCREMENT thay vì sequence.",
   "kw": [
    [
     "sequence"
    ],
    [
     "nextval"
    ],
    [
     "auto_increment",
     "auto increment"
    ],
    [
     "primary key",
     "khóa chính",
     "khoá chính"
    ]
   ]
  },
  {
   "q": "Cách tạo index trong MySQL và Oracle, và khác biệt đáng chú ý?",
   "a": "Cú pháp gần giống nhau: CREATE INDEX idx ON t(col); composite index CREATE INDEX idx ON t(a,b); CREATE UNIQUE INDEX. Khác biệt: xoá index MySQL cần DROP INDEX idx ON t, Oracle chỉ DROP INDEX idx; Oracle có BITMAP INDEX cho cột ít giá trị distinct (như giới tính). Nên index các cột trong WHERE/JOIN/ORDER BY và không index quá nhiều vì làm chậm INSERT/UPDATE/DELETE.",
   "kw": [
    [
     "create index"
    ],
    [
     "composite",
     "nhiều cột"
    ],
    [
     "bitmap"
    ],
    [
     "unique"
    ],
    [
     "insert",
     "update",
     "chậm",
     "write"
    ]
   ]
  },
  {
   "q": "VIEW là gì? Cú pháp và lợi ích?",
   "a": "VIEW là bảng ảo tạo từ kết quả một câu SELECT, không lưu dữ liệu thực mà lưu câu query; mỗi lần query VIEW thì câu SQL bên trong được thực thi. Cú pháp CREATE VIEW name AS SELECT ... FROM ... WHERE .... Lợi ích: đơn giản hoá query phức tạp, bảo mật (giới hạn cột/dòng người dùng thấy), tính nhất quán (đổi cấu trúc bảng chỉ cần cập nhật VIEW).\nCREATE VIEW it_employees AS SELECT id,name,salary FROM employees WHERE department='IT';",
   "kw": [
    [
     "view"
    ],
    [
     "bảng ảo",
     "virtual"
    ],
    [
     "select"
    ],
    [
     "bảo mật",
     "security"
    ],
    [
     "đơn giản",
     "simplif"
    ]
   ]
  },
  {
   "q": "Các loại Primary Key: Natural, Surrogate, Composite, UUID khác nhau ra sao?",
   "a": "Natural key là key có ý nghĩa thực tế (SSN, ISBN), dùng khi ổn định và duy nhất. Surrogate key sinh tự động (auto-increment, UUID), nên dùng trong hầu hết trường hợp. Composite key gồm nhiều cột, dùng khi không cột nào đơn lẻ là duy nhất. UUID duy nhất toàn cục, phù hợp hệ phân tán và khi cần merge dữ liệu.",
   "kw": [
    [
     "natural"
    ],
    [
     "surrogate"
    ],
    [
     "composite"
    ],
    [
     "uuid"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Phát biểu nào về chi phí MySQL so với Oracle là ĐÚNG?",
   "o": [
    "Cả hai đều hoàn toàn miễn phí",
    "MySQL có Community Edition miễn phí; Oracle là proprietary với license/bảo trì rất đắt",
    "Oracle open-source, MySQL thương mại",
    "MySQL đắt hơn Oracle"
   ],
   "a": 1,
   "e": "MySQL có cả Community (miễn phí) và Enterprise; Oracle là commercial."
  },
  {
   "q": "Hệ quản trị nào phù hợp nhất cho startup, ứng dụng web, e-commerce nhỏ/vừa?",
   "o": [
    "Oracle",
    "Oracle RAC",
    "MySQL",
    "Oracle Data Guard"
   ],
   "a": 2,
   "e": "MySQL chi phí thấp, tốt cho web và read-heavy."
  },
  {
   "q": "Hệ thống ngân hàng, viễn thông, mission-critical thường chọn:",
   "o": [
    "MySQL Community",
    "SQLite",
    "File CSV",
    "Oracle"
   ],
   "a": 3,
   "e": "Oracle thiết kế cho doanh nghiệp lớn, transaction-heavy."
  },
  {
   "q": "Hỗ trợ kỹ thuật của MySQL Community là:",
   "o": [
    "Qua cộng đồng (miễn phí), hoặc commercial support",
    "24/7 chính hãng bắt buộc",
    "Không có hỗ trợ nào",
    "Chỉ qua phần cứng"
   ],
   "a": 0,
   "e": "Oracle mới có hỗ trợ chuyên nghiệp 24/7 đi kèm license."
  },
  {
   "q": "Oracle RAC cho phép gì?",
   "o": [
    "Mỗi server có một database riêng biệt",
    "Nhiều instance trên nhiều server cùng truy cập một database",
    "Chỉ sao lưu sang vùng địa lý khác",
    "Chỉ mã hoá dữ liệu"
   ],
   "a": 1,
   "e": "RAC phục vụ HA: một node lỗi, các node khác vẫn chạy."
  },
  {
   "q": "Mục đích chính của Oracle Data Guard là:",
   "o": [
    "Phân vùng bảng lớn",
    "Cache SQL đã parse",
    "Tạo standby database ở nhiều vị trí để disaster recovery",
    "Sinh số tuần tự"
   ],
   "a": 2,
   "e": "Data Guard duy trì bản sao standby cho phục hồi thảm hoạ."
  },
  {
   "q": "Transparent Data Encryption của Oracle thuộc nhóm tính năng nào?",
   "o": [
    "Hiệu năng cache",
    "Phân trang",
    "Sequence",
    "Bảo mật (mã hoá dữ liệu)"
   ],
   "a": 3,
   "e": "Oracle còn có Fine-Grained Access Control và auditing toàn diện."
  },
  {
   "q": "Flashback Technology cho phép:",
   "o": [
    "Xem/khôi phục dữ liệu về thời điểm quá khứ mà không restore từ backup",
    "Chỉ restore toàn bộ database từ backup",
    "Tạo index nhanh hơn",
    "Tăng kích thước buffer cache"
   ],
   "a": 0,
   "e": "Flashback là 'quay ngược thời gian' trên dữ liệu."
  },
  {
   "q": "Partitioning trong Oracle dùng để:",
   "o": [
    "Gộp nhiều bảng thành một",
    "Chia bảng lớn thành các partition nhỏ để cải thiện hiệu suất query và quản lý",
    "Nén redo log",
    "Tạo view"
   ],
   "a": 1,
   "e": "Partitioning giúp query và quản lý dữ liệu lớn dễ hơn."
  },
  {
   "q": "Shared Pool trong Oracle lưu gì?",
   "o": [
    "Data block từ disk",
    "Các thay đổi để phục hồi",
    "SQL đã parse, execution plan, metadata để tái sử dụng",
    "Dữ liệu riêng của mỗi session"
   ],
   "a": 2,
   "e": "Data block thuộc Buffer Cache, thay đổi thuộc Redo Log Buffer."
  },
  {
   "q": "Database Buffer Cache có vai trò gì?",
   "o": [
    "Lưu execution plan",
    "Ghi redo",
    "Mã hoá dữ liệu",
    "Cache các data block từ disk vào memory để giảm I/O"
   ],
   "a": 3,
   "e": "Giảm số lần đọc đĩa."
  },
  {
   "q": "Redo Log Buffer ghi lại:",
   "o": [
    "Mọi thay đổi trên database để đảm bảo durability và phục hồi",
    "Chỉ các câu SELECT",
    "Execution plan",
    "Biến cục bộ của session"
   ],
   "a": 0,
   "e": "Redo giúp khôi phục sau sự cố."
  },
  {
   "q": "SGA và PGA khác nhau thế nào?",
   "o": [
    "SGA riêng mỗi session, PGA chia sẻ",
    "SGA là vùng nhớ chia sẻ; PGA là vùng nhớ riêng cho mỗi session/process",
    "Cả hai đều chia sẻ",
    "SGA là đĩa, PGA là RAM"
   ],
   "a": 1,
   "e": "SGA chứa shared pool, buffer cache, redo log buffer."
  },
  {
   "q": "Hàm MySQL nào tương đương NVL của Oracle?",
   "o": [
    "CONCAT",
    "DATE_FORMAT",
    "IFNULL",
    "GROUP_CONCAT"
   ],
   "a": 2,
   "e": "IFNULL(expr1, expr2) trả expr2 nếu expr1 NULL."
  },
  {
   "q": "NVL2(a, b, c) trả về gì?",
   "o": [
    "a nếu a không NULL, ngược lại b",
    "c nếu a không NULL, ngược lại b",
    "b nếu a là NULL, ngược lại c",
    "b nếu a không NULL, ngược lại c"
   ],
   "a": 3,
   "e": "NVL2 chọn theo việc expr1 có NULL hay không."
  },
  {
   "q": "NVL2(NULL, 'X', 'Y') trả về:",
   "o": [
    "'Y'",
    "'X'",
    "NULL",
    "Lỗi"
   ],
   "a": 0,
   "e": "expr1 là NULL nên trả expr3 = 'Y'."
  },
  {
   "q": "DECODE trong Oracle tương tự cấu trúc nào?",
   "o": [
    "GROUP BY",
    "CASE WHEN",
    "UNION",
    "LIMIT"
   ],
   "a": 1,
   "e": "DECODE so sánh bằng và trả kết quả, ngắn gọn hơn CASE WHEN."
  },
  {
   "q": "GROUP_CONCAT của MySQL dùng để:",
   "o": [
    "Nối hai bảng",
    "Định dạng ngày",
    "Nối các giá trị trong một nhóm thành một chuỗi",
    "Giới hạn số dòng"
   ],
   "a": 2,
   "e": "Thường dùng cùng GROUP BY."
  },
  {
   "q": "DATE_FORMAT(date, format) của MySQL tương tự hàm nào bên Oracle?",
   "o": [
    "TO_NUMBER",
    "NVL2",
    "ROWNUM",
    "TO_CHAR(date, format)"
   ],
   "a": 3,
   "e": "TO_CHAR chuyển date sang chuỗi theo format."
  },
  {
   "q": "TO_DATE(string, format) của Oracle làm gì?",
   "o": [
    "Chuyển chuỗi sang kiểu date theo định dạng",
    "Chuyển số sang chuỗi",
    "Giới hạn số dòng",
    "Nối chuỗi"
   ],
   "a": 0,
   "e": "TO_CHAR/TO_DATE/TO_NUMBER là các hàm chuyển kiểu."
  },
  {
   "q": "Cách phân trang ở MySQL là:",
   "o": [
    "ROWNUM <= n",
    "LIMIT offset, count",
    "DECODE",
    "NVL"
   ],
   "a": 1,
   "e": "Oracle dùng ROWNUM hoặc ROW_NUMBER() OVER."
  },
  {
   "q": "ROWNUM trong Oracle là:",
   "o": [
    "Hàm nối chuỗi",
    "Kiểu dữ liệu",
    "Pseudo-column trả về số thứ tự hàng trong kết quả query",
    "Một loại index"
   ],
   "a": 2,
   "e": "Dùng cho phân trang; ROW_NUMBER() OVER (...) mạnh hơn."
  },
  {
   "q": "ROW_NUMBER() OVER (...) so với ROWNUM:",
   "o": [
    "Là pseudo-column đơn giản hơn",
    "Chỉ có ở MySQL 5.5",
    "Không dùng được cho phân trang",
    "Là analytic function mạnh hơn"
   ],
   "a": 3,
   "e": "ROW_NUMBER hỗ trợ PARTITION BY và ORDER BY."
  },
  {
   "q": "Trigger được thực thi khi nào?",
   "o": [
    "Tự động khi có sự kiện INSERT/UPDATE/DELETE trên bảng",
    "Khi người dùng gọi thủ công bằng CALL",
    "Chỉ khi COMMIT",
    "Khi khởi động DB"
   ],
   "a": 0,
   "e": "Trigger là stored program tự kích hoạt theo sự kiện."
  },
  {
   "q": "Ví dụ điển hình của trigger là:",
   "o": [
    "Sinh số tuần tự",
    "Tự cập nhật cột updated_at mỗi khi UPDATE",
    "Tạo VIEW",
    "Tạo bitmap index"
   ],
   "a": 1,
   "e": "Trigger dùng cho audit, log, toàn vẹn dữ liệu."
  },
  {
   "q": "Khác biệt đúng giữa Stored Procedure và Function là:",
   "o": [
    "Procedure bắt buộc trả giá trị",
    "Function có nhiều OUT parameter, Procedure thì không",
    "Function bắt buộc trả một giá trị và gọi được trong SELECT; Procedure có thể không trả giá trị",
    "Hai thứ hoàn toàn giống nhau"
   ],
   "a": 2,
   "e": "Procedure có thể có nhiều OUT parameter."
  },
  {
   "q": "Lợi ích của Stored Procedure KHÔNG bao gồm:",
   "o": [
    "Đóng gói logic nghiệp vụ, tái sử dụng",
    "Giảm network traffic",
    "Tăng bảo mật",
    "Tự động thay thế mọi index"
   ],
   "a": 3,
   "e": "Procedure không thay index."
  },
  {
   "q": "Câu nào lấy giá trị tiếp theo của sequence trong Oracle?",
   "o": [
    "SELECT user_id_seq.NEXTVAL FROM DUAL;",
    "SELECT NEXT user_id_seq;",
    "SELECT AUTO_INCREMENT FROM user_id_seq;",
    "SELECT user_id_seq() LIMIT 1;"
   ],
   "a": 0,
   "e": "NEXTVAL lấy giá trị kế tiếp."
  },
  {
   "q": "Tương đương Sequence trong MySQL thường là:",
   "o": [
    "ROWNUM",
    "AUTO_INCREMENT",
    "DECODE",
    "BITMAP"
   ],
   "a": 1,
   "e": "MySQL dùng AUTO_INCREMENT cho khoá chính."
  },
  {
   "q": "Cú pháp xoá index trong MySQL là:",
   "o": [
    "DROP INDEX idx_last_name;",
    "REMOVE INDEX idx_last_name;",
    "DROP INDEX idx_last_name ON users;",
    "DELETE INDEX idx_last_name ON users;"
   ],
   "a": 2,
   "e": "Oracle chỉ cần DROP INDEX idx_last_name; (không có ON table)."
  },
  {
   "q": "Loại index nào có ở Oracle và hiệu quả cho cột ít giá trị distinct như giới tính?",
   "o": [
    "UNIQUE INDEX",
    "COMPOSITE INDEX",
    "PRIMARY INDEX",
    "BITMAP INDEX"
   ],
   "a": 3,
   "e": "CREATE BITMAP INDEX idx_gender ON users(gender)."
  },
  {
   "q": "Vì sao không nên đánh quá nhiều index?",
   "o": [
    "Làm chậm INSERT, UPDATE, DELETE",
    "Làm chậm mọi SELECT",
    "Làm mất dữ liệu",
    "Làm vô hiệu hoá khoá chính"
   ],
   "a": 0,
   "e": "Mỗi lần ghi phải cập nhật tất cả index."
  },
  {
   "q": "Nên đánh index trên những cột nào?",
   "o": [
    "Mọi cột của bảng",
    "Cột thường xuất hiện trong WHERE, JOIN, ORDER BY",
    "Chỉ cột có nhiều NULL",
    "Cột không bao giờ được truy vấn"
   ],
   "a": 1,
   "e": "Index phục vụ truy vấn thường gặp."
  },
  {
   "q": "VIEW lưu trữ gì?",
   "o": [
    "Bản sao dữ liệu của bảng gốc",
    "Chỉ các index",
    "Chỉ lưu câu SELECT (query), không lưu dữ liệu thực",
    "Chỉ các trigger"
   ],
   "a": 2,
   "e": "Mỗi lần query VIEW, câu SQL bên trong được thực thi."
  },
  {
   "q": "Lợi ích nào KHÔNG phải của VIEW?",
   "o": [
    "Đơn giản hoá query phức tạp",
    "Giới hạn quyền truy cập dữ liệu",
    "Giữ tính nhất quán khi cấu trúc bảng đổi",
    "Tự động tăng tốc mọi truy vấn bằng cách lưu bản sao dữ liệu"
   ],
   "a": 3,
   "e": "VIEW thông thường không lưu dữ liệu nên không tự tăng tốc."
  },
  {
   "q": "Cú pháp tạo VIEW đúng là:",
   "o": [
    "CREATE VIEW view_name AS SELECT ... FROM ... WHERE ...;",
    "CREATE TABLE VIEW view_name SELECT ...;",
    "MAKE VIEW view_name FROM SELECT ...;",
    "VIEW CREATE view_name AS ...;"
   ],
   "a": 0,
   "e": "Chuẩn: CREATE VIEW ... AS SELECT."
  },
  {
   "q": "Surrogate key là:",
   "o": [
    "Key có ý nghĩa thực tế như ISBN",
    "Key sinh tự động (auto-increment, UUID), không mang ý nghĩa nghiệp vụ",
    "Key gồm nhiều cột",
    "Key trùng lặp"
   ],
   "a": 1,
   "e": "Nên dùng trong hầu hết các trường hợp."
  },
  {
   "q": "ISBN hay SSN là ví dụ của loại key nào?",
   "o": [
    "Surrogate key",
    "Composite key",
    "Natural key",
    "Foreign key"
   ],
   "a": 2,
   "e": "Natural key nên dùng khi ổn định và duy nhất."
  },
  {
   "q": "Composite key dùng khi nào?",
   "o": [
    "Khi muốn dùng UUID",
    "Khi bảng chỉ có một cột",
    "Khi cần auto-increment",
    "Khi không có cột nào đủ duy nhất một mình"
   ],
   "a": 3,
   "e": "Composite key gồm nhiều cột kết hợp."
  },
  {
   "q": "UUID phù hợp nhất cho trường hợp nào?",
   "o": [
    "Hệ thống phân tán, cần merge dữ liệu",
    "Bảng nhỏ một server",
    "Luôn thay auto-increment mọi nơi",
    "Chỉ để làm index bitmap"
   ],
   "a": 0,
   "e": "UUID duy nhất toàn cục nên tránh xung đột khi merge."
  }
 ]
};
