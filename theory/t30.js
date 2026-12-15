window.THEORY = window.THEORY || {};
window.THEORY["t30"] = [
 {
  "h": "Database, DBMS, RDBMS và các khái niệm bảng",
  "md": "- **Database**: tập dữ liệu có cấu trúc, tổ chức để truy cập, quản lý, cập nhật hiệu quả.\n- **DBMS**: phần mềm quản lý database (MySQL, PostgreSQL, SQL Server, Oracle...). DBMS nói chung có thể không theo mô hình quan hệ (file-based, NoSQL).\n- **RDBMS**: DBMS quan hệ, lưu dữ liệu trong **bảng**, dùng SQL, hỗ trợ ràng buộc toàn vẹn (integrity constraints), PK/FK, chuẩn hóa.\n\nThuật ngữ bảng:\n\n- **Table**: tập dữ liệu gồm hàng và cột.\n- **Row / record**: một dòng dữ liệu. **Column**: một thuộc tính.\n- **PRIMARY KEY**: định danh duy nhất mỗi hàng, không NULL, không trùng.\n- **FOREIGN KEY**: cột tham chiếu PK của bảng khác để đảm bảo tính toàn vẹn tham chiếu.\n\n> Hay bị hỏi: DBMS khác RDBMS thế nào? Trả lời: RDBMS dựa trên bảng + quan hệ + ràng buộc + SQL chuẩn."
 },
 {
  "h": "Các nhóm lệnh SQL: DDL, DML, DQL, DCL, TCL",
  "md": "| Nhóm | Lệnh | Mục đích |\n|---|---|---|\n| DDL | CREATE, ALTER, DROP, TRUNCATE | Định nghĩa cấu trúc |\n| DML | INSERT, UPDATE, DELETE | Thao tác dữ liệu |\n| DQL | SELECT | Truy vấn |\n| DCL | GRANT, REVOKE | Phân quyền |\n| TCL | BEGIN/START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT | Điều khiển transaction |\n\nLưu ý: **TRUNCATE** thuộc DDL (xóa nhanh cả bảng, không có WHERE, một số DB không rollback được); **DELETE** là DML, có WHERE và log từng hàng. Một số tài liệu xếp SELECT vào DML, tách riêng DQL cũng được chấp nhận.\n\n> Hay bị hỏi: DELETE vs TRUNCATE vs DROP."
 },
 {
  "h": "Kiểu dữ liệu phổ biến",
  "md": "- **Số nguyên**: SMALLINT, INT/INTEGER, BIGINT.\n- **Số thực**: DECIMAL/NUMERIC(precision, scale) cho số chính xác (tiền tệ); FLOAT/REAL/DOUBLE là số xấp xỉ, có sai số làm tròn.\n- **Ký tự**: CHAR(n) độ dài cố định, VARCHAR(n) độ dài thay đổi, TEXT.\n- **Ngày giờ**: DATE, TIME, TIMESTAMP (có/không timezone tùy RDBMS).\n- **Boolean**: BOOLEAN (PostgreSQL, MySQL); MySQL lịch sử dùng TINYINT(1)/BIT.\n- **Nhị phân**: BLOB, BYTEA, VARBINARY.\n- **JSON**: JSON/JSONB (PostgreSQL), JSON (MySQL).\n\n> Mẹo: lưu tiền bằng DECIMAL, không dùng FLOAT/DOUBLE."
 },
 {
  "h": "Tạo bảng và ràng buộc (constraints)",
  "md": "```sql\nCREATE TABLE departments (\n  dept_id   INT PRIMARY KEY,\n  dept_name VARCHAR(100) NOT NULL UNIQUE\n);\n\nCREATE TABLE employees (\n  emp_id    INT PRIMARY KEY,\n  full_name VARCHAR(150) NOT NULL,\n  email     VARCHAR(150) UNIQUE,\n  salary    DECIMAL(12,2) DEFAULT 0 CHECK (salary >= 0),\n  dept_id   INT,\n  hired_at  DATE NOT NULL,\n  CONSTRAINT fk_emp_dept FOREIGN KEY (dept_id)\n    REFERENCES departments(dept_id)\n    ON UPDATE CASCADE ON DELETE SET NULL\n);\n```\n\n- **PRIMARY KEY**: duy nhất + NOT NULL, mỗi bảng chỉ một PK.\n- **UNIQUE**: không trùng, được có nhiều UNIQUE trên một bảng; NULL thường không bị coi là trùng nhau (khác nhau tùy RDBMS, SQL Server chỉ cho một NULL).\n- **CHECK**: điều kiện hợp lệ của cột/hàng (hỗ trợ khác nhau giữa RDBMS; MySQL chỉ thực thi từ 8.0.16).\n- **DEFAULT**: giá trị mặc định khi không cung cấp.\n- **NOT NULL**: cấm NULL.\n- **FOREIGN KEY**: giá trị phải tồn tại trong bảng cha (hoặc NULL).\n\nThêm constraint sau khi tạo bảng: `ALTER TABLE employees ADD CONSTRAINT chk_salary CHECK (salary >= 0);`"
 },
 {
  "h": "Referential integrity và CASCADE",
  "md": "Khi bản ghi cha bị xóa/sửa, FK quyết định số phận bản ghi con:\n\n| Hành động | Ý nghĩa |\n|---|---|\n| CASCADE | Xóa/sửa cha thì xóa/sửa theo con |\n| SET NULL | Đặt cột FK của con thành NULL |\n| RESTRICT | Cấm nếu còn con (kiểm tra ngay) |\n| NO ACTION | Cấm nếu còn con (kiểm tra cuối câu lệnh, mặc định ở nhiều DB) |\n\n```sql\nALTER TABLE employees\nADD CONSTRAINT fk_emp_dept FOREIGN KEY (dept_id)\nREFERENCES departments(dept_id)\nON UPDATE CASCADE\nON DELETE SET NULL;\n```\n\n> Cẩn thận: ON DELETE CASCADE rất tiện nhưng xóa nhầm cha có thể kéo theo hàng loạt dữ liệu con."
 },
 {
  "h": "INSERT, UPDATE, DELETE và khóa tự tăng",
  "md": "```sql\nINSERT INTO departments(dept_id, dept_name) VALUES (10, 'Engineering');\n\n-- nhiều hàng\nINSERT INTO employees(emp_id, full_name, email, salary, dept_id, hired_at) VALUES\n(1, 'Alice', 'alice@example.com', 1500, 10, '2023-01-10'),\n(2, 'Bob',   'bob@example.com',   1800, 10, '2023-03-15');\n\nUPDATE employees SET salary = salary * 1.1 WHERE dept_id = 10;\nDELETE FROM employees WHERE email IS NULL;\n```\n\n> Luôn có WHERE khi UPDATE/DELETE, nếu không sẽ tác động toàn bảng. Nên thử bằng SELECT cùng điều kiện trước, hoặc làm trong transaction.\n\n**Khóa tự tăng** theo DB:\n\n- MySQL: `AUTO_INCREMENT`.\n- PostgreSQL: `SERIAL/BIGSERIAL` (cũ) hoặc `GENERATED ALWAYS | BY DEFAULT AS IDENTITY` (hiện đại, chuẩn SQL), hoặc `SEQUENCE`.\n- SQL Server: `IDENTITY(seed, increment)`.\n\n```sql\n-- PostgreSQL\nCREATE TABLE users (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name VARCHAR(100) NOT NULL\n);\n```"
 },
 {
  "h": "SELECT cơ bản và các toán tử lọc",
  "md": "```sql\nSELECT emp_id, full_name, salary\nFROM employees\nWHERE salary >= 1500\nORDER BY salary DESC, full_name ASC\nLIMIT 5 OFFSET 0;\n```\n\n- Tránh `SELECT *` ở production.\n- LIMIT/OFFSET: Postgres/MySQL/SQLite; SQL Server dùng `OFFSET n ROWS FETCH NEXT m ROWS ONLY`.\n- Toán tử: `=, <>, >, <, AND, OR, NOT`.\n- **LIKE**: `'A%'` bắt đầu bằng A; phân biệt hoa thường tùy collation.\n- **IN**: `dept_id IN (10, 30, 50)`.\n- **BETWEEN**: bao gồm cả hai biên.\n- **IS NULL / IS NOT NULL**: không dùng `= NULL`.\n\nThứ tự thực thi logic: FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT."
 },
 {
  "h": "NULL, COUNT(*) vs COUNT(col), COALESCE",
  "md": "- NULL nghĩa là \"không biết\", không bằng bất cứ gì kể cả NULL. `NULL = NULL` cho kết quả UNKNOWN, nên phải dùng `IS NULL`.\n- Biểu thức có NULL thường ra NULL (`1 + NULL` = NULL).\n- `COUNT(*)` đếm mọi hàng; `COUNT(col)` chỉ đếm hàng có col khác NULL; `COUNT(DISTINCT col)` đếm giá trị khác nhau, bỏ NULL.\n- `SUM/AVG/MIN/MAX` bỏ qua NULL.\n- `NOT IN (subquery)` gặp NULL trong subquery sẽ không trả hàng nào: bẫy kinh điển, dùng `NOT EXISTS` an toàn hơn.\n\n```sql\nSELECT COUNT(*) AS total_rows, COUNT(email) AS email_present\nFROM employees;\n\nSELECT full_name, COALESCE(email, 'n/a') AS email_display\nFROM employees;   -- COALESCE trả đối số đầu tiên khác NULL\n```"
 },
 {
  "h": "Hàm tổng hợp, GROUP BY, HAVING",
  "md": "Hàm tổng hợp: COUNT, SUM, AVG, MIN, MAX.\n\n```sql\nSELECT d.dept_name, SUM(e.salary) AS total_salary, COUNT(e.emp_id) AS headcount\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.dept_id\nGROUP BY d.dept_name\nHAVING SUM(e.salary) > 1000\nORDER BY total_salary DESC;\n```\n\n| WHERE | HAVING |\n|---|---|\n| Lọc hàng trước khi group | Lọc nhóm sau khi group |\n| Không dùng hàm tổng hợp | Dùng được hàm tổng hợp |\n\nMọi cột trong SELECT không nằm trong hàm tổng hợp phải có mặt trong GROUP BY."
 },
 {
  "h": "JOIN: INNER, LEFT, RIGHT, FULL, CROSS",
  "md": "| JOIN | Kết quả |\n|---|---|\n| INNER | Chỉ hàng khớp ở cả hai bên |\n| LEFT | Tất cả bên trái, bên phải NULL nếu không khớp |\n| RIGHT | Ngược LEFT (SQLite cũ không có) |\n| FULL OUTER | Tất cả hai bên (MySQL không có, mô phỏng bằng LEFT UNION RIGHT) |\n| CROSS | Tích Descartes (m x n hàng) |\n\n```sql\nSELECT e.full_name, d.dept_name\nFROM employees e\nLEFT JOIN departments d ON d.dept_id = e.dept_id;\n```\n\n> Bẫy: với LEFT JOIN, nếu đặt điều kiện lọc trên cột của bảng bên phải trong WHERE thì các hàng NULL bị loại và nó hoạt động như INNER JOIN; đặt điều kiện đó vào ON nếu muốn giữ hàng không khớp."
 },
 {
  "h": "Subquery, EXISTS và correlated subquery",
  "md": "- **Subquery**: truy vấn lồng trong truy vấn khác (WHERE, FROM, SELECT).\n- **EXISTS**: kiểm tra có tồn tại hàng; dừng ngay khi thấy hàng đầu tiên.\n- **Correlated subquery**: tham chiếu cột của truy vấn ngoài, về lý thuyết chạy lại cho mỗi hàng ngoài.\n\n```sql\n-- IN\nSELECT emp_id FROM employees\nWHERE dept_id IN (\n  SELECT dept_id FROM employees GROUP BY dept_id HAVING SUM(salary) > 2000);\n\n-- EXISTS\nSELECT d.dept_name FROM departments d\nWHERE EXISTS (SELECT 1 FROM employees e\n              WHERE e.dept_id = d.dept_id AND e.salary > 1500);\n\n-- Correlated: lương cao hơn trung bình phòng mình\nSELECT e.emp_id, e.salary FROM employees e\nWHERE e.salary > (SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id);\n```"
 },
 {
  "h": "VIEW",
  "md": "**VIEW** là bảng ảo dựa trên một câu SELECT. Công dụng: tái sử dụng truy vấn, đơn giản hóa logic, tăng bảo mật (ẩn cột nhạy cảm, cấp quyền trên view thay vì bảng gốc).\n\n```sql\nCREATE VIEW v_emp_public AS\nSELECT emp_id, full_name, dept_id FROM employees;\n\nSELECT * FROM v_emp_public WHERE dept_id = 10;\n```\n\n- View thường không lưu dữ liệu, mỗi lần truy vấn chạy lại câu SELECT gốc. **Materialized view** thì lưu kết quả, cần refresh.\n- Một số RDBMS cho phép updatable view khi view đủ đơn giản (một bảng, không aggregate/DISTINCT)."
 },
 {
  "h": "INDEX cơ bản",
  "md": "**Index** là cấu trúc dữ liệu (thường **B-Tree**) giúp tăng tốc lọc/sắp xếp.\n\n- Nên tạo trên cột hay dùng trong WHERE, JOIN, ORDER BY, GROUP BY.\n- Chi phí: tốn dung lượng, INSERT/UPDATE/DELETE chậm hơn do phải cập nhật index.\n\n```sql\nCREATE INDEX idx_emp_dept ON employees(dept_id);\nCREATE INDEX idx_emp_name_salary ON employees(full_name, salary);\n```\n\nThứ tự cột trong composite index rất quan trọng. Chi tiết xem chủ đề SQL Indexing & Optimization."
 },
 {
  "h": "Transaction và ACID",
  "md": "**Transaction** là một đơn vị công việc: hoặc thành công toàn bộ (COMMIT) hoặc hoàn tác (ROLLBACK).\n\n- **Atomicity**: tất cả hoặc không gì cả.\n- **Consistency**: chuyển DB từ trạng thái hợp lệ sang hợp lệ (tuân thủ constraint).\n- **Isolation**: các transaction đồng thời không nhìn thấy trạng thái dở dang của nhau.\n- **Durability**: đã commit thì không mất, kể cả khi crash.\n\n```sql\nBEGIN;\nUPDATE employees SET salary = salary - 100 WHERE emp_id = 1;\nUPDATE employees SET salary = salary + 100 WHERE emp_id = 2;\nCOMMIT;   -- hoặc ROLLBACK;\n```\n\nMức isolation (Read Uncommitted, Read Committed, Repeatable Read, Serializable) và các hiện tượng dirty read, non-repeatable read, phantom nằm ở chủ đề Transactions & Isolation."
 },
 {
  "h": "Best practices khi viết SQL",
  "md": "- Tránh `SELECT *`, chỉ lấy cột cần.\n- Đặt tên rõ ràng, nhất quán (snake_case), tránh từ khóa SQL.\n- Dùng **prepared statement / parameterized query** để chống SQL Injection.\n- Index hợp lý cho cột lọc/join, đừng lạm dụng.\n- Viết dễ đọc: xuống dòng, alias ngắn (e, d), comment khi cần.\n- Kiểm tra `EXPLAIN / EXPLAIN ANALYZE` khi tối ưu.\n- Quản lý schema bằng migration có version (Flyway, Liquibase).\n- Luôn WHERE cho UPDATE/DELETE; dùng transaction cho thao tác nhiều bước."
 },
 {
  "h": "Hàm chuỗi, ngày giờ và UPSERT",
  "md": "```sql\n-- Chuỗi\nSELECT CONCAT(first_name, ' ', last_name) FROM customers;  -- Postgres còn có ||\nSELECT UPPER(full_name), LOWER(full_name) FROM employees;\n-- LENGTH: MySQL đếm byte, dùng CHAR_LENGTH để đếm ký tự\n\n-- PostgreSQL ngày giờ\nSELECT NOW(), CURRENT_DATE, AGE(CURRENT_DATE, DATE '2023-01-01');\n-- MySQL\nSELECT NOW(), CURDATE(), DATEDIFF('2024-01-10', '2023-12-25');\n```\n\n**UPSERT**: chèn nếu chưa có, cập nhật nếu trùng khóa.\n\n```sql\n-- PostgreSQL\nINSERT INTO departments(dept_id, dept_name) VALUES (10, 'Engineering')\nON CONFLICT (dept_id) DO UPDATE SET dept_name = EXCLUDED.dept_name;\n\n-- MySQL\nINSERT INTO departments(dept_id, dept_name) VALUES (10, 'Engineering')\nON DUPLICATE KEY UPDATE dept_name = VALUES(dept_name);  -- VALUES() đã deprecated từ MySQL 8.0.20, nên dùng alias: ... AS new ON DUPLICATE KEY UPDATE dept_name = new.dept_name\n\n-- SQL Server / chuẩn SQL\nMERGE INTO departments AS d\nUSING (SELECT 10 AS dept_id, 'Engineering' AS dept_name) AS s\nON d.dept_id = s.dept_id\nWHEN MATCHED THEN UPDATE SET dept_name = s.dept_name\nWHEN NOT MATCHED THEN INSERT (dept_id, dept_name) VALUES (s.dept_id, s.dept_name);\n```"
 },
 {
  "h": "Window functions",
  "md": "Window function tính toán trên một \"cửa sổ\" các hàng liên quan tới hàng hiện tại **mà không gộp hàng** (khác GROUP BY). Hỗ trợ ở PostgreSQL, SQL Server, Oracle, MySQL 8+.\n\n- `PARTITION BY`: chia nhóm.\n- `ORDER BY` trong OVER: thứ tự trong cửa sổ.\n- **ROW_NUMBER**: số thứ tự liên tục, không trùng.\n- **RANK**: đồng hạng thì cùng thứ hạng và bị nhảy số (1,1,3).\n- **DENSE_RANK**: đồng hạng nhưng không nhảy số (1,1,2).\n- **LAG/LEAD**: giá trị hàng trước/sau.\n\n```sql\nSELECT emp_id, dept_id, salary,\n  ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn,\n  RANK()       OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk,\n  DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS drnk,\n  LAG(salary)  OVER (PARTITION BY dept_id ORDER BY salary)      AS prev_salary\nFROM employees;\n\n-- Tổng lũy kế\nSELECT hired_at, salary,\n  SUM(salary) OVER (ORDER BY hired_at\n                    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total\nFROM employees;\n```\n\n> Hay bị hỏi: top N mỗi nhóm. Dùng ROW_NUMBER() trong subquery/CTE rồi lọc rn <= N."
 },
 {
  "h": "CTE và CTE đệ quy",
  "md": "**CTE** (`WITH`) đặt tên cho truy vấn trung gian, giúp chia nhỏ và đọc dễ hơn.\n\n```sql\nWITH high_paid AS (\n  SELECT emp_id, dept_id, salary FROM employees WHERE salary > 1500\n)\nSELECT * FROM high_paid WHERE dept_id = 10;\n```\n\n**CTE đệ quy** duyệt cấu trúc cây/đồ thị (cơ cấu tổ chức, danh mục): gồm anchor (gốc) UNION ALL phần đệ quy tham chiếu chính CTE.\n\n```sql\nWITH RECURSIVE dept_tree AS (\n  SELECT dept_id, dept_name, parent_id, 1 AS lvl\n  FROM departments WHERE dept_id = 10\n  UNION ALL\n  SELECT c.dept_id, c.dept_name, c.parent_id, p.lvl + 1\n  FROM departments c JOIN dept_tree p ON c.parent_id = p.dept_id\n)\nSELECT * FROM dept_tree ORDER BY lvl, dept_id;\n```\n\nLưu ý điều kiện dừng để tránh vòng lặp vô hạn (dữ liệu có chu trình); có thể giới hạn độ sâu bằng `WHERE lvl < N`. SQL Server không dùng từ khóa RECURSIVE."
 },
 {
  "h": "Toán tử tập hợp: UNION, INTERSECT, EXCEPT",
  "md": "- **UNION**: hợp, loại trùng (tốn sort/hash để dedupe).\n- **UNION ALL**: hợp, giữ trùng (nhanh hơn, dùng khi biết không trùng hoặc không cần loại).\n- **INTERSECT**: giao.\n- **EXCEPT** (MINUS ở Oracle): hiệu.\n\nĐiều kiện: số cột và kiểu dữ liệu tương thích. MySQL chỉ hỗ trợ INTERSECT/EXCEPT từ 8.0.31; trước đó mô phỏng bằng JOIN/NOT EXISTS.\n\n```sql\nSELECT email FROM employees\nUNION ALL\nSELECT email FROM customers;\n\nSELECT email FROM employees\nEXCEPT\nSELECT email FROM customers;\n```"
 },
 {
  "h": "CASE WHEN, conditional aggregation và PIVOT",
  "md": "`CASE WHEN` phân nhánh trong SELECT. Kết hợp SUM/COUNT cho **conditional aggregation**:\n\n```sql\nSELECT\n  SUM(CASE WHEN salary < 1000  THEN 1 ELSE 0 END) AS under_1000,\n  SUM(CASE WHEN salary >= 2000 THEN 1 ELSE 0 END) AS over_2000\nFROM employees;\n```\n\n**PIVOT** (xoay hàng thành cột): SQL Server có `PIVOT/UNPIVOT`; PostgreSQL dùng `crosstab` (extension tablefunc) hoặc CASE WHEN; MySQL dùng CASE WHEN.\n\n```sql\nSELECT dept_id,\n  SUM(CASE WHEN EXTRACT(YEAR FROM hired_at)=2022 THEN 1 ELSE 0 END) AS y2022,\n  SUM(CASE WHEN EXTRACT(YEAR FROM hired_at)=2023 THEN 1 ELSE 0 END) AS y2023\nFROM employees\nGROUP BY dept_id;\n```\n\nCách CASE WHEN là portable nhất nhưng phải biết trước danh sách giá trị cột."
 },
 {
  "h": "ROLLUP, CUBE, GROUPING SETS",
  "md": "Tạo subtotal và grand total nhiều chiều trong một câu.\n\n- **ROLLUP(a, b)**: tổng theo (a,b), (a), và tổng cộng () theo cấp bậc.\n- **CUBE(a, b)**: mọi tổ hợp: (a,b), (a), (b), ().\n- **GROUPING SETS**: tự liệt kê các tập nhóm mong muốn.\n\n```sql\nSELECT dept_id, DATE_TRUNC('month', hired_at) AS month, COUNT(*) AS headcount\nFROM employees\nGROUP BY ROLLUP (dept_id, DATE_TRUNC('month', hired_at));\n\n-- hoặc liệt kê tập nhóm\nGROUP BY GROUPING SETS ((dept_id, month), (dept_id), ())\n```\n\nDùng `GROUPING()` / `GROUPING_ID` để phân biệt dòng subtotal/total (cột bị NULL do gộp) với dữ liệu có NULL thật. MySQL dùng `GROUP BY a, b WITH ROLLUP`."
 },
 {
  "h": "Phân trang: OFFSET/LIMIT vs Keyset",
  "md": "- **OFFSET/LIMIT**: đơn giản, nhưng OFFSET lớn thì DB vẫn phải duyệt và bỏ qua rất nhiều hàng, chậm dần; dữ liệu thay đổi giữa các trang có thể làm sót/trùng hàng.\n- **Keyset (seek) pagination**: dùng giá trị khóa của hàng cuối trang trước, nhanh và ổn định, tận dụng index.\n\n```sql\n-- Chậm khi offset lớn\nSELECT emp_id, full_name FROM employees ORDER BY emp_id LIMIT 20 OFFSET 10000;\n\n-- Keyset\nSELECT emp_id, full_name FROM employees\nWHERE emp_id > :last_emp_id\nORDER BY emp_id\nLIMIT 20;\n```\n\nKeyset cần thứ tự ổn định bằng cột duy nhất (vd `created_at, id`) và khó nhảy tới trang bất kỳ."
 },
 {
  "h": "Khóa hàng: FOR UPDATE, NOWAIT, SKIP LOCKED",
  "md": "Dùng trong transaction để khóa hàng, tránh cập nhật chồng chéo (pessimistic locking).\n\n- `FOR UPDATE`: khóa các hàng được chọn, transaction khác muốn ghi/khóa phải chờ.\n- `NOWAIT`: không chờ, báo lỗi ngay nếu hàng đang bị khóa.\n- `SKIP LOCKED`: bỏ qua hàng đang bị khóa, hữu ích cho **job queue**.\n\n```sql\nBEGIN;\nSELECT * FROM jobs\nWHERE status = 'ready'\nORDER BY id\nFOR UPDATE SKIP LOCKED\nLIMIT 1;\nUPDATE jobs SET status = 'processing' WHERE id = :picked_id;\nCOMMIT;\n```\n\nTránh deadlock: khóa theo thứ tự nhất quán, giữ transaction ngắn. Hỗ trợ ở PostgreSQL, MySQL 8 InnoDB, Oracle."
 },
 {
  "h": "EXPLAIN, EXPLAIN ANALYZE và SARGability",
  "md": "- `EXPLAIN`: xem kế hoạch thực thi ước lượng (scan, join, index, cost, rows).\n- `EXPLAIN ANALYZE`: **chạy thật** và đo thời gian thực. Cẩn thận với INSERT/UPDATE/DELETE vì nó thực sự thực hiện.\n- Quan sát: loại join (Nested Loop, Hash, Merge), index được dùng, ước lượng vs thực tế cardinality, filter, cột Extra (MySQL).\n\n**SARGable** (Search ARGument ABLE) là điều kiện WHERE tận dụng được index:\n\n- Không bọc cột bằng hàm/biểu thức ở WHERE/ON.\n- `LIKE 'abc%'` dùng được index, `LIKE '%abc'` thì không.\n- Dùng range (>, >=, <, <=) trên cột có index.\n- Đồng nhất kiểu dữ liệu, collation (so sánh khác kiểu gây ép kiểu ngầm).\n\n```sql\n-- Không sargable\nSELECT * FROM employees WHERE YEAR(hired_at) = 2023;\n-- Sargable\nSELECT * FROM employees\nWHERE hired_at >= DATE '2023-01-01' AND hired_at < DATE '2024-01-01';\n\n-- LOWER(col) cần functional index (PostgreSQL)\nCREATE INDEX idx_emp_fullname_lower ON employees (LOWER(full_name));\n```"
 }
];
