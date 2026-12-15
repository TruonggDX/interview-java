window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t30"] = {
 "essays": [
  {
   "q": "Database, DBMS và RDBMS là gì? DBMS khác RDBMS thế nào?",
   "a": "Database là tập hợp dữ liệu có cấu trúc được tổ chức để truy cập, quản lý, cập nhật hiệu quả. DBMS là phần mềm quản lý database (MySQL, PostgreSQL, SQL Server, Oracle...). RDBMS là DBMS quan hệ: lưu dữ liệu trong các bảng, dùng SQL, hỗ trợ ràng buộc toàn vẹn, khóa chính/khóa ngoại và chuẩn hóa. DBMS nói chung có thể không dựa trên mô hình quan hệ (file-based, NoSQL).",
   "kw": [
    [
     "database",
     "cơ sở dữ liệu",
     "csdl"
    ],
    [
     "dbms"
    ],
    [
     "rdbms",
     "quan hệ",
     "relational"
    ],
    [
     "bảng",
     "table"
    ],
    [
     "ràng buộc",
     "constraint",
     "toàn vẹn"
    ]
   ]
  },
  {
   "q": "Phân biệt bảng, hàng, cột, khóa chính và khóa ngoại.",
   "a": "Bảng (table) là tập dữ liệu theo hàng và cột; hàng (row/record) là một dòng dữ liệu; cột (column) là một thuộc tính. PRIMARY KEY xác định duy nhất mỗi hàng, không NULL và không trùng. FOREIGN KEY là cột tham chiếu tới khóa chính của bảng khác để đảm bảo toàn vẹn tham chiếu.",
   "kw": [
    [
     "bảng",
     "table"
    ],
    [
     "hàng",
     "row",
     "record",
     "bản ghi"
    ],
    [
     "cột",
     "column"
    ],
    [
     "primary key",
     "khóa chính"
    ],
    [
     "foreign key",
     "khóa ngoại"
    ]
   ]
  },
  {
   "q": "SQL là gì? Kể tên và giải thích các nhóm lệnh DDL, DML, DQL, DCL, TCL.",
   "a": "SQL (Structured Query Language) là ngôn ngữ truy vấn chuẩn cho RDBMS. DDL định nghĩa cấu trúc (CREATE, ALTER, DROP, TRUNCATE); DML thao tác dữ liệu (INSERT, UPDATE, DELETE); DQL truy vấn (SELECT); DCL phân quyền (GRANT, REVOKE); TCL điều khiển transaction (BEGIN/START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT).",
   "kw": [
    [
     "ddl"
    ],
    [
     "dml"
    ],
    [
     "dql",
     "select"
    ],
    [
     "dcl",
     "grant",
     "revoke"
    ],
    [
     "tcl",
     "commit",
     "rollback"
    ]
   ]
  },
  {
   "q": "Kể các nhóm kiểu dữ liệu phổ biến trong RDBMS.",
   "a": "Số: INT, BIGINT, SMALLINT, DECIMAL/NUMERIC(precision, scale), FLOAT/DOUBLE. Ký tự: CHAR(n), VARCHAR(n), TEXT. Ngày giờ: DATE, TIME, TIMESTAMP. Boolean: BOOLEAN (hoặc TINYINT(1) trong MySQL). Nhị phân: BLOB/BYTEA/VARBINARY. JSON: JSON/JSONB.",
   "kw": [
    [
     "int",
     "integer",
     "số"
    ],
    [
     "decimal",
     "numeric"
    ],
    [
     "varchar",
     "char",
     "text"
    ],
    [
     "date",
     "timestamp",
     "time"
    ],
    [
     "json",
     "jsonb"
    ],
    [
     "blob",
     "bytea",
     "nhị phân",
     "binary"
    ]
   ]
  },
  {
   "q": "Liệt kê các constraint phổ biến và tác dụng của từng loại.",
   "a": "PRIMARY KEY: duy nhất và NOT NULL. UNIQUE: giá trị không trùng nhưng thường cho phép NULL, có thể có nhiều UNIQUE trên một bảng. NOT NULL: cấm NULL. CHECK: điều kiện hợp lệ của cột (vd salary >= 0). DEFAULT: giá trị mặc định khi không cung cấp. FOREIGN KEY: đảm bảo giá trị tồn tại ở bảng được tham chiếu.",
   "kw": [
    [
     "primary key",
     "khóa chính"
    ],
    [
     "unique"
    ],
    [
     "not null"
    ],
    [
     "check"
    ],
    [
     "default"
    ],
    [
     "foreign key",
     "khóa ngoại"
    ]
   ]
  },
  {
   "q": "Vì sao phải thêm WHERE khi UPDATE/DELETE? Cho ví dụ.",
   "a": "Nếu thiếu WHERE, UPDATE/DELETE sẽ tác động lên toàn bộ bảng và dễ gây mất/sai dữ liệu hàng loạt. Ví dụ: UPDATE employees SET salary = salary * 1.1 WHERE dept_id = 10; chỉ tăng lương phòng 10. Nên chạy SELECT với cùng WHERE trước hoặc đặt trong transaction để có thể ROLLBACK.",
   "kw": [
    [
     "where"
    ],
    [
     "toàn bảng",
     "tất cả",
     "cả bảng",
     "all rows"
    ],
    [
     "update"
    ],
    [
     "delete"
    ]
   ]
  },
  {
   "q": "WHERE khác HAVING như thế nào? Thứ tự lọc ra sao?",
   "a": "WHERE lọc từng hàng trước khi GROUP BY, không dùng được hàm tổng hợp. HAVING lọc các nhóm sau khi GROUP BY, thường chứa hàm tổng hợp như SUM(salary) > 1000. Hàm tổng hợp gồm COUNT, SUM, AVG, MIN, MAX.",
   "kw": [
    [
     "where"
    ],
    [
     "having"
    ],
    [
     "group by"
    ],
    [
     "trước",
     "sau",
     "before",
     "after"
    ],
    [
     "hàm tổng hợp",
     "aggregate",
     "sum",
     "count"
    ]
   ]
  },
  {
   "q": "Giải thích các loại JOIN: INNER, LEFT, RIGHT, FULL OUTER, CROSS.",
   "a": "INNER JOIN chỉ lấy bản ghi khớp ở cả hai bên. LEFT JOIN lấy tất cả bên trái, bên phải không khớp là NULL. RIGHT JOIN ngược lại. FULL OUTER JOIN lấy tất cả hai bên (MySQL không hỗ trợ trực tiếp). CROSS JOIN là tích Descartes, mỗi hàng bảng này ghép với mọi hàng bảng kia.",
   "kw": [
    [
     "inner join",
     "inner"
    ],
    [
     "left join",
     "left"
    ],
    [
     "right join",
     "right"
    ],
    [
     "full outer",
     "full"
    ],
    [
     "cross join",
     "descartes",
     "tích"
    ],
    [
     "null"
    ]
   ]
  },
  {
   "q": "Subquery là gì? Correlated subquery khác subquery thường ra sao? EXISTS dùng để làm gì?",
   "a": "Subquery là truy vấn lồng trong truy vấn khác (dạng IN, EXISTS, so sánh scalar). Correlated subquery tham chiếu cột của truy vấn ngoài nên được đánh giá theo từng hàng ngoài, ví dụ lương lớn hơn AVG(salary) của cùng dept_id. EXISTS kiểm tra sự tồn tại của ít nhất một hàng mà không cần lấy dữ liệu.",
   "kw": [
    [
     "subquery",
     "truy vấn con",
     "truy vấn lồng"
    ],
    [
     "correlated",
     "tương quan",
     "phụ thuộc"
    ],
    [
     "exists"
    ],
    [
     "in,",
     "in (",
     "scalar"
    ],
    [
     "hàng ngoài",
     "outer",
     "row",
     "từng hàng"
    ]
   ]
  },
  {
   "q": "VIEW là gì và có lợi ích gì?",
   "a": "VIEW là bảng ảo dựa trên một câu SELECT, không lưu dữ liệu riêng (với view thường). Lợi ích: tái sử dụng truy vấn, đơn giản hóa logic phức tạp, tăng bảo mật bằng cách ẩn cột nhạy cảm. Một số RDBMS cho phép updatable view dưới các điều kiện nhất định. Tạo bằng CREATE VIEW v AS SELECT ....",
   "kw": [
    [
     "view",
     "bảng ảo",
     "virtual"
    ],
    [
     "select"
    ],
    [
     "bảo mật",
     "security",
     "ẩn cột"
    ],
    [
     "tái sử dụng",
     "đơn giản",
     "reuse"
    ]
   ]
  },
  {
   "q": "INDEX là gì? Khi nào nên và không nên tạo index?",
   "a": "INDEX là cấu trúc dữ liệu (thường B-Tree) giúp tăng tốc truy vấn lọc/sắp xếp. Nên tạo trên cột hay dùng ở WHERE, JOIN, ORDER BY, GROUP BY. Hạn chế: tốn dung lượng và làm INSERT/UPDATE/DELETE chậm hơn vì phải cập nhật index. Với composite index, thứ tự cột quan trọng; cần cân nhắc tính chọn lọc và truy vấn thực tế, tránh lạm dụng.",
   "kw": [
    [
     "index",
     "chỉ mục"
    ],
    [
     "b-tree",
     "btree"
    ],
    [
     "where",
     "join",
     "order by"
    ],
    [
     "chậm",
     "ghi",
     "write",
     "insert"
    ],
    [
     "composite",
     "thứ tự cột",
     "tổng hợp"
    ]
   ]
  },
  {
   "q": "Transaction và ACID là gì?",
   "a": "Transaction là tập hợp thao tác được thực hiện như một đơn vị công việc: thành công toàn bộ (COMMIT) hoặc hoàn tác hoàn toàn (ROLLBACK). ACID gồm Atomicity (tất cả hoặc không gì), Consistency (dữ liệu chuyển từ trạng thái hợp lệ này sang trạng thái hợp lệ khác), Isolation (các transaction đồng thời không ảnh hưởng nhau), Durability (đã commit thì không mất).",
   "kw": [
    [
     "transaction",
     "giao dịch"
    ],
    [
     "atomicity",
     "nguyên tử"
    ],
    [
     "consistency",
     "nhất quán"
    ],
    [
     "isolation",
     "cô lập"
    ],
    [
     "durability",
     "bền vững"
    ],
    [
     "commit",
     "rollback"
    ]
   ]
  },
  {
   "q": "Giải thích ON DELETE CASCADE, SET NULL, RESTRICT/NO ACTION trên foreign key.",
   "a": "Các tùy chọn quy định hành vi khi xóa/cập nhật bản ghi cha. ON DELETE CASCADE: xóa cha sẽ xóa các bản ghi con liên quan. ON DELETE SET NULL: đặt cột FK của con thành NULL. RESTRICT/NO ACTION: từ chối xóa cha nếu còn con tham chiếu. ON UPDATE CASCADE lan truyền thay đổi khóa cha sang con.",
   "kw": [
    [
     "cascade"
    ],
    [
     "set null"
    ],
    [
     "restrict",
     "no action"
    ],
    [
     "foreign key",
     "khóa ngoại"
    ],
    [
     "cha",
     "con",
     "parent",
     "child",
     "tham chiếu"
    ]
   ]
  },
  {
   "q": "Các cách tạo khóa tự tăng trong MySQL, PostgreSQL, SQL Server?",
   "a": "MySQL dùng AUTO_INCREMENT. PostgreSQL dùng SERIAL/BIGSERIAL (cũ), hiện đại là GENERATED {ALWAYS|BY DEFAULT} AS IDENTITY hoặc SEQUENCE. SQL Server dùng IDENTITY(seed, increment). Chuẩn SQL là GENERATED AS IDENTITY.",
   "kw": [
    [
     "auto_increment",
     "auto increment"
    ],
    [
     "serial",
     "identity"
    ],
    [
     "sequence"
    ],
    [
     "generated"
    ]
   ]
  },
  {
   "q": "NULL là gì? COUNT(*) khác COUNT(col) thế nào? COALESCE làm gì?",
   "a": "NULL nghĩa là không có giá trị/không xác định, không bằng bất kỳ giá trị nào kể cả NULL, nên phải dùng IS NULL/IS NOT NULL. COUNT(*) đếm mọi hàng; COUNT(col) chỉ đếm hàng có col khác NULL. COALESCE(a, b, ...) trả về đối số đầu tiên khác NULL, vd COALESCE(email, 'n/a').",
   "kw": [
    [
     "null"
    ],
    [
     "is null"
    ],
    [
     "count(*)",
     "mọi hàng",
     "all rows"
    ],
    [
     "count(col)",
     "khác null",
     "not null"
    ],
    [
     "coalesce"
    ]
   ]
  },
  {
   "q": "UPSERT là gì? Cú pháp ở PostgreSQL, MySQL, SQL Server?",
   "a": "UPSERT là chèn nếu chưa tồn tại, cập nhật nếu trùng khóa. PostgreSQL: INSERT ... ON CONFLICT (key) DO UPDATE SET ... = EXCLUDED.... MySQL: INSERT ... ON DUPLICATE KEY UPDATE .... SQL Server: câu lệnh MERGE với WHEN MATCHED THEN UPDATE / WHEN NOT MATCHED THEN INSERT.",
   "kw": [
    [
     "upsert"
    ],
    [
     "on conflict"
    ],
    [
     "on duplicate key",
     "duplicate"
    ],
    [
     "merge"
    ]
   ]
  },
  {
   "q": "Kể các best practices khi viết SQL.",
   "a": "Tránh SELECT *, chỉ chọn cột cần. Đặt tên rõ ràng, thống nhất (snake_case), tránh từ khóa SQL. Dùng prepared statement/parameterized query để chống SQL Injection. Tạo index phù hợp nhưng không lạm dụng. Viết truy vấn dễ đọc. Kiểm tra EXPLAIN khi tối ưu. Quản lý schema bằng migration có phiên bản (Flyway, Liquibase).",
   "kw": [
    [
     "select *"
    ],
    [
     "sql injection",
     "prepared",
     "parameterized",
     "tham số"
    ],
    [
     "index"
    ],
    [
     "explain"
    ],
    [
     "migration",
     "flyway",
     "liquibase"
    ]
   ]
  },
  {
   "q": "Window function là gì? Khác GROUP BY ra sao? Phân biệt ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD.",
   "a": "Window function tính toán trên một cửa sổ các hàng liên quan đến hàng hiện tại mà không gộp hàng như GROUP BY. Cú pháp OVER (PARTITION BY ... ORDER BY ...). ROW_NUMBER đánh số liên tục không trùng; RANK cho hạng bằng nhau khi đồng điểm và nhảy số sau đó; DENSE_RANK không nhảy số. LAG/LEAD lấy giá trị hàng liền trước/sau.",
   "kw": [
    [
     "over"
    ],
    [
     "partition by"
    ],
    [
     "row_number"
    ],
    [
     "rank",
     "dense_rank"
    ],
    [
     "lag",
     "lead"
    ],
    [
     "không gộp",
     "group by"
    ]
   ]
  },
  {
   "q": "CTE là gì? CTE đệ quy hoạt động và dùng khi nào?",
   "a": "CTE (WITH) là kết quả tạm đặt tên trong một câu truy vấn, giúp chia nhỏ và tái sử dụng phần trung gian. CTE đệ quy gồm phần anchor (gốc) UNION ALL phần đệ quy tham chiếu chính CTE, dùng cho cấu trúc cây/đồ thị như cây phòng ban. Cần điều kiện dừng để tránh vòng lặp vô hạn, có thể giới hạn độ sâu bằng WHERE.",
   "kw": [
    [
     "cte",
     "with"
    ],
    [
     "recursive",
     "đệ quy"
    ],
    [
     "union all"
    ],
    [
     "anchor",
     "gốc",
     "cây",
     "tree"
    ],
    [
     "dừng",
     "vô hạn",
     "giới hạn"
    ]
   ]
  },
  {
   "q": "UNION khác UNION ALL? INTERSECT và EXCEPT làm gì?",
   "a": "UNION hợp hai tập và loại trùng (tốn chi phí sort/dedup); UNION ALL giữ trùng nên nhanh hơn. INTERSECT lấy giao hai tập; EXCEPT (MINUS ở Oracle) lấy hiệu. Các hệ cũ như MySQL trước 8.0.31 không hỗ trợ INTERSECT/EXCEPT và thường mô phỏng bằng JOIN/DISTINCT.",
   "kw": [
    [
     "union"
    ],
    [
     "union all",
     "giữ trùng"
    ],
    [
     "intersect",
     "giao"
    ],
    [
     "except",
     "minus",
     "hiệu"
    ],
    [
     "trùng",
     "duplicate"
    ]
   ]
  },
  {
   "q": "Conditional aggregation với CASE WHEN là gì? PIVOT thực hiện thế nào ở các RDBMS?",
   "a": "CASE WHEN phân nhánh trong SELECT; kết hợp SUM/COUNT để tổng hợp có điều kiện, vd SUM(CASE WHEN salary < 1000 THEN 1 ELSE 0 END). Kỹ thuật này dùng để xoay hàng thành cột. SQL Server có PIVOT/UNPIVOT; PostgreSQL dùng crosstab (tablefunc) hoặc CASE WHEN; MySQL dùng tổng hợp có điều kiện.",
   "kw": [
    [
     "case when",
     "case"
    ],
    [
     "sum",
     "count",
     "tổng hợp"
    ],
    [
     "pivot"
    ],
    [
     "crosstab"
    ],
    [
     "xoay",
     "hàng",
     "cột"
    ]
   ]
  },
  {
   "q": "ROLLUP, CUBE, GROUPING SETS dùng để làm gì?",
   "a": "Chúng tạo tổng phụ (subtotal) và tổng cộng (grand total) nhiều chiều trong một truy vấn GROUP BY. ROLLUP tạo tổng theo phân cấp cột, CUBE tạo mọi tổ hợp, GROUPING SETS cho phép chỉ định chính xác các nhóm cần (kể cả () là grand total). Dùng GROUPING()/GROUPING_ID để phân biệt dòng subtotal với dữ liệu thật.",
   "kw": [
    [
     "rollup"
    ],
    [
     "cube"
    ],
    [
     "grouping sets"
    ],
    [
     "subtotal",
     "tổng phụ"
    ],
    [
     "grand total",
     "tổng cộng"
    ],
    [
     "grouping()",
     "grouping_id"
    ]
   ]
  },
  {
   "q": "So sánh OFFSET/LIMIT và Keyset pagination.",
   "a": "OFFSET/LIMIT đơn giản nhưng chậm khi OFFSET lớn vì DB phải quét và bỏ qua nhiều hàng. Keyset (seek) pagination dùng điều kiện trên khóa sắp xếp của hàng cuối trang trước (WHERE id > :last_id ORDER BY id LIMIT 20), nhanh và ổn định. Keyset cần thứ tự ổn định bằng cột duy nhất (id, hoặc created_at + id).",
   "kw": [
    [
     "offset"
    ],
    [
     "limit"
    ],
    [
     "keyset",
     "seek",
     "cursor"
    ],
    [
     "chậm",
     "bỏ qua",
     "skip"
    ],
    [
     "duy nhất",
     "ổn định",
     "unique",
     "stable"
    ]
   ]
  },
  {
   "q": "SELECT ... FOR UPDATE, NOWAIT, SKIP LOCKED dùng khi nào? Cần chú ý gì?",
   "a": "FOR UPDATE khóa các hàng được chọn trong transaction để transaction khác phải chờ khi muốn sửa. NOWAIT báo lỗi ngay thay vì chờ; SKIP LOCKED bỏ qua hàng đang bị khóa, hữu ích cho job queue. Phải đặt trong transaction. Tránh deadlock bằng khóa theo thứ tự nhất quán và giữ transaction ngắn.",
   "kw": [
    [
     "for update"
    ],
    [
     "nowait"
    ],
    [
     "skip locked"
    ],
    [
     "transaction"
    ],
    [
     "deadlock"
    ],
    [
     "queue",
     "hàng đợi"
    ]
   ]
  },
  {
   "q": "EXPLAIN và EXPLAIN ANALYZE cho biết điều gì?",
   "a": "EXPLAIN hiển thị kế hoạch thực thi ước tính (scan, loại join, có dùng index không, cost, rows). EXPLAIN ANALYZE thực thi thật câu lệnh và đo thời gian thực tế để so sánh với ước tính. Cần quan sát loại join (Nested Loop/Hash/Merge), index được dùng, cardinality, filter, Extra (MySQL).",
   "kw": [
    [
     "explain"
    ],
    [
     "analyze",
     "thực thi thật",
     "thực tế"
    ],
    [
     "kế hoạch",
     "execution plan",
     "plan"
    ],
    [
     "index"
    ],
    [
     "join",
     "nested loop",
     "hash",
     "merge"
    ],
    [
     "cost",
     "rows"
    ]
   ]
  },
  {
   "q": "SARGability là gì? Cho ví dụ viết lại điều kiện không sargable.",
   "a": "SARGable là điều kiện WHERE có thể dùng index hiệu quả. Tránh bọc cột trong hàm/biểu thức và LIKE '%abc'; dùng prefix LIKE 'abc%' và range (>, >=, <, <=). Ví dụ WHERE YEAR(hired_at) = 2023 nên viết thành hired_at >= '2023-01-01' AND hired_at < '2024-01-01'. Với LOWER(col) có thể tạo functional index trên LOWER(col) (PostgreSQL).",
   "kw": [
    [
     "sargable",
     "sarg"
    ],
    [
     "hàm",
     "function",
     "bọc cột"
    ],
    [
     "index"
    ],
    [
     "range",
     "khoảng"
    ],
    [
     "like",
     "prefix",
     "tiền tố"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "DBMS và RDBMS khác nhau cơ bản ở điểm nào?",
   "o": [
    "RDBMS lưu dữ liệu theo bảng và quan hệ giữa các bảng, hỗ trợ ràng buộc toàn vẹn",
    "RDBMS chỉ lưu dữ liệu dạng file phẳng và không dùng ngôn ngữ SQL",
    "DBMS luôn dựa trên mô hình quan hệ còn RDBMS dựa trên mô hình tài liệu",
    "RDBMS không hỗ trợ khóa chính, khóa ngoại và chuẩn hóa dữ liệu"
   ],
   "a": 0,
   "e": "RDBMS là hệ quản trị quan hệ dựa trên bảng; DBMS có thể là file-based hoặc NoSQL, không nhất thiết quan hệ."
  },
  {
   "q": "Ràng buộc PRIMARY KEY đảm bảo điều gì?",
   "o": [
    "Giá trị duy nhất nhưng cho phép nhiều NULL",
    "Giá trị duy nhất và không NULL cho mỗi hàng",
    "Giá trị không NULL nhưng cho phép trùng lặp",
    "Giá trị phải tồn tại trong một bảng khác"
   ],
   "a": 1,
   "e": "PRIMARY KEY = UNIQUE + NOT NULL, dùng xác định duy nhất mỗi hàng."
  },
  {
   "q": "Câu lệnh TRUNCATE thuộc nhóm lệnh nào?",
   "o": [
    "DML",
    "DCL",
    "DDL",
    "TCL"
   ],
   "a": 2,
   "e": "TRUNCATE định nghĩa/làm trống cấu trúc bảng nên thuộc DDL cùng CREATE, ALTER, DROP."
  },
  {
   "q": "Nhóm lệnh nào gồm GRANT và REVOKE?",
   "o": [
    "DDL",
    "DQL",
    "TCL",
    "DCL"
   ],
   "a": 3,
   "e": "GRANT/REVOKE cấp và thu hồi quyền, thuộc Data Control Language."
  },
  {
   "q": "SAVEPOINT thuộc nhóm lệnh nào?",
   "o": [
    "TCL",
    "DML",
    "DDL",
    "DQL"
   ],
   "a": 0,
   "e": "SAVEPOINT cùng BEGIN, COMMIT, ROLLBACK là lệnh điều khiển transaction (TCL)."
  },
  {
   "q": "Để lưu số tiền cần độ chính xác tuyệt đối, kiểu dữ liệu phù hợp nhất là gì?",
   "o": [
    "FLOAT",
    "DECIMAL(12,2)",
    "DOUBLE",
    "REAL"
   ],
   "a": 1,
   "e": "DECIMAL/NUMERIC lưu chính xác theo precision và scale, còn FLOAT/DOUBLE là số dấu phẩy động xấp xỉ."
  },
  {
   "q": "Với cột email VARCHAR(150) UNIQUE, phát biểu nào về NULL thường đúng?",
   "o": [
    "Chỉ được chèn tối đa một hàng NULL trong mọi RDBMS",
    "Không thể chèn NULL vì UNIQUE ngầm hiểu là NOT NULL",
    "Có thể chèn nhiều hàng NULL vì NULL thường không bị coi là trùng",
    "Chèn NULL sẽ làm vi phạm ràng buộc khóa ngoại"
   ],
   "a": 2,
   "e": "UNIQUE khác PRIMARY KEY ở chỗ cho phép NULL và NULL thường không coi là trùng (tùy RDBMS)."
  },
  {
   "q": "Trong định nghĩa dưới đây, lệnh DELETE phòng ban có dept_id = 10 sẽ ra sao?\nFOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE SET NULL",
   "o": [
    "Các nhân viên thuộc phòng 10 bị xóa theo",
    "Lệnh DELETE bị từ chối vì còn nhân viên tham chiếu",
    "Các nhân viên thuộc phòng 10 được chuyển sang phòng 20",
    "Các nhân viên thuộc phòng 10 có dept_id đặt thành NULL"
   ],
   "a": 3,
   "e": "SET NULL đặt cột khóa ngoại của bản ghi con thành NULL khi bản ghi cha bị xóa."
  },
  {
   "q": "Với ON DELETE CASCADE, xóa một phòng ban sẽ gây ra điều gì?",
   "o": [
    "Các nhân viên liên quan bị xóa theo",
    "Cột dept_id của nhân viên bị đặt NULL",
    "Lệnh xóa bị từ chối nếu còn nhân viên",
    "Chỉ phòng ban bị xóa, nhân viên giữ nguyên dept_id cũ"
   ],
   "a": 0,
   "e": "CASCADE lan truyền thao tác xóa từ bảng cha sang các bản ghi con tham chiếu."
  },
  {
   "q": "Lệnh nào an toàn nhất để tránh tác động toàn bảng khi cập nhật?",
   "o": [
    "UPDATE employees SET salary = salary * 1.1;",
    "UPDATE employees SET salary = salary * 1.1 WHERE dept_id = 10;",
    "UPDATE employees SET salary = salary * 1.1 ORDER BY emp_id;",
    "UPDATE employees SET salary = salary * 1.1 GROUP BY dept_id;"
   ],
   "a": 1,
   "e": "Luôn dùng WHERE để giới hạn hàng; không có WHERE thì UPDATE/DELETE tác động toàn bảng."
  },
  {
   "q": "Cách phân trang bằng LIMIT/OFFSET nào đúng cú pháp Postgres/MySQL để lấy 5 hàng đầu?",
   "o": [
    "TOP 5 OFFSET 0",
    "FETCH 5 LIMIT 0",
    "LIMIT 5 OFFSET 0",
    "LIMIT OFFSET 5 0"
   ],
   "a": 2,
   "e": "LIMIT n OFFSET m hỗ trợ ở Postgres/MySQL/SQLite; SQL Server dùng OFFSET ... ROWS FETCH NEXT ... ROWS ONLY."
  },
  {
   "q": "Biểu thức BETWEEN '2023-01-01' AND '2023-06-30' xử lý biên như thế nào?",
   "o": [
    "Loại cả hai giá trị biên",
    "Chỉ bao gồm biên dưới",
    "Chỉ bao gồm biên trên",
    "Bao gồm cả hai giá trị biên"
   ],
   "a": 3,
   "e": "BETWEEN là khoảng đóng, bao gồm cả hai đầu."
  },
  {
   "q": "Cách đúng để tìm hàng có email chưa có giá trị là gì?",
   "o": [
    "WHERE email IS NULL",
    "WHERE email = NULL",
    "WHERE email == NULL",
    "WHERE email LIKE NULL"
   ],
   "a": 0,
   "e": "NULL không bằng bất kỳ giá trị nào kể cả NULL, nên phải dùng IS NULL."
  },
  {
   "q": "Truy vấn nào lọc đúng nhóm có tổng lương lớn hơn 1000?",
   "o": [
    "GROUP BY dept_id WHERE SUM(salary) > 1000",
    "GROUP BY dept_id HAVING SUM(salary) > 1000",
    "WHERE SUM(salary) > 1000 GROUP BY dept_id",
    "GROUP BY dept_id AND SUM(salary) > 1000"
   ],
   "a": 1,
   "e": "Hàm tổng hợp không dùng được trong WHERE; HAVING lọc nhóm sau GROUP BY."
  },
  {
   "q": "Bảng A có 3 hàng, bảng B có 4 hàng. CROSS JOIN A với B trả về bao nhiêu hàng?",
   "o": [
    "7",
    "4",
    "12",
    "3"
   ],
   "a": 2,
   "e": "CROSS JOIN là tích Descartes: 3 x 4 = 12 hàng."
  },
  {
   "q": "Muốn lấy tất cả nhân viên kể cả người chưa có phòng ban (dept_id NULL), nên dùng JOIN nào với employees ở bên trái?",
   "o": [
    "INNER JOIN departments",
    "RIGHT JOIN departments",
    "CROSS JOIN departments",
    "LEFT JOIN departments"
   ],
   "a": 3,
   "e": "LEFT JOIN giữ mọi hàng bên trái; cột bên phải là NULL khi không khớp."
  },
  {
   "q": "Hệ quản trị nào không hỗ trợ FULL OUTER JOIN trực tiếp?",
   "o": [
    "MySQL",
    "PostgreSQL",
    "Oracle",
    "SQL Server"
   ],
   "a": 0,
   "e": "MySQL không có FULL OUTER JOIN (thường mô phỏng bằng UNION LEFT và RIGHT JOIN)."
  },
  {
   "q": "Correlated subquery khác subquery thường ở điểm nào?",
   "o": [
    "Nó luôn chạy đúng một lần cho toàn bộ truy vấn",
    "Nó tham chiếu cột của truy vấn ngoài nên được đánh giá theo từng hàng ngoài",
    "Nó chỉ dùng được trong mệnh đề FROM",
    "Nó không được phép dùng hàm tổng hợp bên trong"
   ],
   "a": 1,
   "e": "Ví dụ salary > (SELECT AVG(salary) ... WHERE dept_id = e.dept_id) phụ thuộc hàng ngoài e."
  },
  {
   "q": "Mục đích chính của EXISTS trong subquery là gì?",
   "o": [
    "Đếm chính xác số hàng thỏa điều kiện",
    "Sắp xếp kết quả của truy vấn con",
    "Kiểm tra có tồn tại ít nhất một hàng thỏa điều kiện",
    "Trả về giá trị lớn nhất của truy vấn con"
   ],
   "a": 2,
   "e": "EXISTS trả về TRUE/FALSE về sự tồn tại hàng, không cần lấy dữ liệu cụ thể."
  },
  {
   "q": "Lợi ích nào KHÔNG phải của VIEW thường?",
   "o": [
    "Tái sử dụng truy vấn phức tạp",
    "Ẩn các cột nhạy cảm khỏi người dùng",
    "Đơn giản hóa logic truy vấn",
    "Tự động lưu một bản sao dữ liệu để truy vấn nhanh hơn bảng gốc"
   ],
   "a": 3,
   "e": "VIEW thường là bảng ảo dựa trên SELECT, không lưu dữ liệu riêng (khác materialized view)."
  },
  {
   "q": "Phát biểu nào về INDEX đúng?",
   "o": [
    "Tăng tốc đọc nhưng làm INSERT/UPDATE/DELETE chậm hơn và tốn dung lượng",
    "Tăng tốc cả đọc và ghi mà không có chi phí nào",
    "Chỉ làm chậm thao tác SELECT",
    "Tự động được tạo trên mọi cột của bảng"
   ],
   "a": 0,
   "e": "Index phải được cập nhật khi dữ liệu thay đổi nên có chi phí ghi và lưu trữ."
  },
  {
   "q": "Với INDEX(full_name, salary), điều gì quan trọng nhất?",
   "o": [
    "Số ký tự của tên chỉ mục",
    "Thứ tự cột trong composite index",
    "Thứ tự các hàng trong bảng khi INSERT",
    "Tên bảng phải trùng tên chỉ mục"
   ],
   "a": 1,
   "e": "Composite index hiệu quả theo tiền tố cột bên trái; thứ tự cột quyết định truy vấn nào dùng được."
  },
  {
   "q": "Trong ACID, chữ A (Atomicity) có nghĩa gì?",
   "o": [
    "Dữ liệu sau commit không bị mất khi hệ thống lỗi",
    "Các transaction đồng thời không ảnh hưởng nhau",
    "Transaction thành công toàn bộ hoặc không có thay đổi nào",
    "Dữ liệu luôn thỏa các ràng buộc sau transaction"
   ],
   "a": 2,
   "e": "Atomicity là tất cả hoặc không gì; Durability, Isolation, Consistency là các chữ còn lại."
  },
  {
   "q": "Tính chất nào của ACID đảm bảo dữ liệu đã COMMIT vẫn còn sau khi server sập?",
   "o": [
    "Atomicity",
    "Isolation",
    "Consistency",
    "Durability"
   ],
   "a": 3,
   "e": "Durability đảm bảo thay đổi đã commit được lưu bền vững."
  },
  {
   "q": "Trong chuyển tiền gồm 2 UPDATE, nếu UPDATE thứ hai lỗi và ta gọi ROLLBACK thì kết quả là gì?",
   "o": [
    "Cả hai UPDATE đều được hoàn tác",
    "Chỉ UPDATE thứ hai bị hoàn tác",
    "Cả hai UPDATE đều được giữ lại",
    "Chỉ UPDATE thứ nhất bị hoàn tác"
   ],
   "a": 0,
   "e": "ROLLBACK hoàn tác toàn bộ thay đổi trong transaction hiện tại (atomicity)."
  },
  {
   "q": "Cú pháp tạo khóa tự tăng nào đúng cho MySQL?",
   "o": [
    "id INT PRIMARY KEY IDENTITY(1,1)",
    "id INT PRIMARY KEY AUTO_INCREMENT",
    "id BIGSERIAL AUTO_INCREMENT",
    "id INT GENERATED ALWAYS AS SEQUENCE"
   ],
   "a": 1,
   "e": "MySQL dùng AUTO_INCREMENT; IDENTITY(seed, inc) là của SQL Server."
  },
  {
   "q": "Trong PostgreSQL hiện đại, cách nào được khuyến nghị thay cho SERIAL?",
   "o": [
    "AUTO_INCREMENT",
    "IDENTITY(1,1)",
    "GENERATED ALWAYS AS IDENTITY",
    "ON DUPLICATE KEY"
   ],
   "a": 2,
   "e": "PostgreSQL (và chuẩn SQL) dùng GENERATED {ALWAYS|BY DEFAULT} AS IDENTITY."
  },
  {
   "q": "Bảng có 10 hàng, cột email có 7 hàng NULL. COUNT(*) và COUNT(email) lần lượt là bao nhiêu?",
   "o": [
    "10 và 7",
    "3 và 10",
    "3 và 3",
    "10 và 3"
   ],
   "a": 3,
   "e": "COUNT(*) đếm mọi hàng; COUNT(col) bỏ qua NULL nên chỉ đếm 3."
  },
  {
   "q": "COALESCE(email, 'n/a') trả về gì khi email là NULL?",
   "o": [
    "'n/a'",
    "NULL",
    "Chuỗi rỗng",
    "Lỗi cú pháp"
   ],
   "a": 0,
   "e": "COALESCE trả về đối số đầu tiên khác NULL."
  },
  {
   "q": "Cú pháp UPSERT đặc trưng của PostgreSQL (từ 9.5) là gì?",
   "o": [
    "INSERT ... ON DUPLICATE KEY UPDATE ...",
    "INSERT ... ON CONFLICT (id) DO UPDATE SET ...",
    "MERGE INTO ... WHEN MATCHED ...",
    "REPLACE ... ELSE UPDATE ..."
   ],
   "a": 1,
   "e": "ON CONFLICT là cú pháp riêng của PostgreSQL; ON DUPLICATE KEY của MySQL; MERGE là của SQL Server/Oracle (PostgreSQL chỉ hỗ trợ MERGE từ bản 15)."
  },
  {
   "q": "Điểm khác biệt chính giữa UNIQUE và PRIMARY KEY là gì?",
   "o": [
    "UNIQUE cho phép trùng lặp còn PRIMARY KEY thì không",
    "Một bảng chỉ được có một UNIQUE",
    "Một bảng có thể có nhiều UNIQUE và thường cho phép NULL",
    "UNIQUE luôn tạo clustered index còn PRIMARY KEY thì không"
   ],
   "a": 2,
   "e": "Bảng chỉ có một PRIMARY KEY, nhưng có thể có nhiều ràng buộc UNIQUE."
  },
  {
   "q": "Thực hành nào sau đây giúp chống SQL Injection?",
   "o": [
    "Nối chuỗi trực tiếp từ input người dùng vào câu SQL",
    "Dùng SELECT * thay vì chọn cột",
    "Tắt toàn bộ ràng buộc CHECK",
    "Dùng prepared statement/parameterized query"
   ],
   "a": 3,
   "e": "Parameterized query tách dữ liệu khỏi câu lệnh SQL nên chống injection."
  },
  {
   "q": "Flyway và Liquibase được dùng để làm gì?",
   "o": [
    "Quản lý migration schema có phiên bản",
    "Phân tích kế hoạch thực thi truy vấn",
    "Tạo index tự động cho mọi cột",
    "Sao lưu dữ liệu theo thời gian thực"
   ],
   "a": 0,
   "e": "Đây là công cụ database migration giúp đồng bộ schema giữa các môi trường."
  },
  {
   "q": "Window function khác GROUP BY ở điểm nào?",
   "o": [
    "Luôn gộp các hàng thành một hàng cho mỗi nhóm",
    "Tính toán trên cửa sổ hàng mà không gộp các hàng lại",
    "Chỉ dùng được cùng mệnh đề HAVING",
    "Không cho dùng ORDER BY bên trong"
   ],
   "a": 1,
   "e": "Window function giữ nguyên từng hàng và thêm giá trị tính trên cửa sổ."
  },
  {
   "q": "Dữ liệu điểm 100, 90, 90, 80. RANK() và DENSE_RANK() cho điểm 80 lần lượt là?",
   "o": [
    "3 và 4",
    "3 và 3",
    "4 và 3",
    "4 và 4"
   ],
   "a": 2,
   "e": "RANK nhảy số sau đồng hạng (1,2,2,4), DENSE_RANK không nhảy (1,2,2,3)."
  },
  {
   "q": "Hàm nào lấy giá trị của hàng liền trước trong cùng cửa sổ?",
   "o": [
    "LEAD",
    "NTILE",
    "FIRST_VALUE",
    "LAG"
   ],
   "a": 3,
   "e": "LAG nhìn hàng trước, LEAD nhìn hàng sau."
  },
  {
   "q": "Phần nào bắt buộc trong CTE đệ quy để tránh lặp vô hạn?",
   "o": [
    "Điều kiện dừng khiến phần đệ quy không còn sinh hàng mới",
    "Từ khóa DISTINCT ở mọi SELECT",
    "Chỉ mục trên mọi cột",
    "Câu lệnh ORDER BY trong phần anchor"
   ],
   "a": 0,
   "e": "CTE đệ quy cần điều kiện dừng (hoặc giới hạn độ sâu) để không lặp vô hạn."
  },
  {
   "q": "UNION ALL khác UNION ở điểm nào?",
   "o": [
    "UNION ALL loại bỏ trùng lặp",
    "UNION ALL giữ trùng lặp và thường nhanh hơn",
    "UNION ALL chỉ lấy hàng có ở cả hai tập",
    "UNION ALL chỉ hoạt động trên MySQL"
   ],
   "a": 1,
   "e": "UNION phải loại trùng nên tốn thêm chi phí sort/dedup."
  },
  {
   "q": "Toán tử tập hợp nào trả về các hàng có ở tập thứ nhất nhưng không có ở tập thứ hai?",
   "o": [
    "INTERSECT",
    "UNION ALL",
    "EXCEPT",
    "CROSS JOIN"
   ],
   "a": 2,
   "e": "EXCEPT (MINUS ở Oracle) là phép hiệu; INTERSECT là phép giao."
  },
  {
   "q": "Đoạn sau đang làm gì?\nSELECT SUM(CASE WHEN salary < 1000 THEN 1 ELSE 0 END) AS under_1000\nFROM employees;",
   "o": [
    "Tính tổng lương của nhân viên lương dưới 1000",
    "Xóa nhân viên có lương dưới 1000",
    "Trả về lương nhỏ nhất của từng phòng",
    "Đếm số nhân viên có lương dưới 1000 (tổng hợp có điều kiện)"
   ],
   "a": 3,
   "e": "Mỗi hàng thỏa điều kiện cộng 1, nên kết quả là số hàng thỏa điều kiện."
  },
  {
   "q": "GROUP BY ROLLUP (dept_id, month) tạo ra thêm những dòng nào?",
   "o": [
    "Tổng phụ theo dept_id và tổng cộng toàn bộ",
    "Mọi tổ hợp nhóm gồm cả tổng theo month riêng",
    "Chỉ các dòng chi tiết, không có tổng",
    "Chỉ dòng tổng cộng, không có chi tiết"
   ],
   "a": 0,
   "e": "ROLLUP tạo tổng theo phân cấp từ phải sang trái; CUBE mới tạo mọi tổ hợp."
  },
  {
   "q": "Vì sao OFFSET lớn (vd 10000) làm truy vấn phân trang chậm?",
   "o": [
    "Index bị xóa mỗi khi dùng OFFSET",
    "DB phải đọc rồi bỏ qua nhiều hàng trước khi trả kết quả",
    "OFFSET khóa toàn bộ bảng",
    "LIMIT không được dùng cùng OFFSET"
   ],
   "a": 1,
   "e": "OFFSET n vẫn phải duyệt qua n hàng đầu, nên chi phí tăng theo n."
  },
  {
   "q": "Keyset pagination tìm trang tiếp theo bằng cách nào?",
   "o": [
    "Tăng OFFSET lên thêm kích thước trang",
    "Chạy lại truy vấn rồi lọc ở ứng dụng",
    "Dùng điều kiện trên khóa sắp xếp của hàng cuối trang trước",
    "Dùng ORDER BY RANDOM() để tránh trùng"
   ],
   "a": 2,
   "e": "Ví dụ WHERE emp_id > :last_emp_id ORDER BY emp_id LIMIT 20, dựa trên index nên nhanh."
  },
  {
   "q": "Với hàng đợi job, tùy chọn khóa nào cho phép nhiều worker lấy các job khác nhau mà không chờ nhau?",
   "o": [
    "FOR UPDATE NOWAIT",
    "LOCK TABLE ... EXCLUSIVE",
    "FOR SHARE",
    "FOR UPDATE SKIP LOCKED"
   ],
   "a": 3,
   "e": "SKIP LOCKED bỏ qua các hàng đã bị khóa; NOWAIT thì báo lỗi ngay khi gặp hàng bị khóa."
  },
  {
   "q": "Điểm khác nhau giữa EXPLAIN và EXPLAIN ANALYZE (PostgreSQL) là gì?",
   "o": [
    "EXPLAIN ANALYZE thực thi câu lệnh thật và đo thời gian thực tế",
    "EXPLAIN ANALYZE chỉ ước tính mà không chạy",
    "EXPLAIN chạy truy vấn và trả về thời gian thực",
    "EXPLAIN ANALYZE tự động tạo index còn thiếu"
   ],
   "a": 0,
   "e": "EXPLAIN chỉ hiển thị kế hoạch ước tính; thêm ANALYZE sẽ chạy thật."
  },
  {
   "q": "Điều kiện WHERE nào là SARGable (dùng được index trên hired_at)?",
   "o": [
    "YEAR(hired_at) = 2023",
    "hired_at >= '2023-01-01' AND hired_at < '2024-01-01'",
    "DATE_FORMAT(hired_at, '%Y') = '2023'",
    "hired_at + 0 = '2023-06-01'"
   ],
   "a": 1,
   "e": "Bọc cột trong hàm làm mất khả năng dùng index; range trực tiếp trên cột thì dùng được."
  },
  {
   "q": "Điều kiện LIKE nào có thể tận dụng B-Tree index trên cột?",
   "o": [
    "LIKE '%abc'",
    "LIKE '%abc%'",
    "LIKE 'abc%'",
    "LIKE '_%abc'"
   ],
   "a": 2,
   "e": "Chỉ tiền tố cố định (prefix) mới tận dụng được thứ tự của B-Tree."
  },
  {
   "q": "Để tăng tốc WHERE LOWER(full_name) = 'alice' trong PostgreSQL, nên làm gì?",
   "o": [
    "Tạo index thường trên full_name",
    "Dùng SELECT * thay vì chọn cột",
    "Thêm DISTINCT vào truy vấn",
    "Tạo index trên biểu thức LOWER(full_name)"
   ],
   "a": 3,
   "e": "Index thường trên full_name không dùng được cho LOWER(full_name); cần functional index."
  },
  {
   "q": "Hàm LENGTH trong MySQL trả về gì, và hàm nào đếm số ký tự?",
   "o": [
    "LENGTH đếm byte, CHAR_LENGTH đếm ký tự",
    "LENGTH đếm ký tự, CHAR_LENGTH đếm byte",
    "Cả hai đều đếm byte",
    "Cả hai đều đếm ký tự"
   ],
   "a": 0,
   "e": "Với chuỗi đa byte (UTF-8) hai hàm cho kết quả khác nhau trong MySQL."
  }
 ]
};
