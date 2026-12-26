window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.quiz["b4"] = [
 {
  "q": "Cột lưu giá bán sản phẩm (tiền, cần tính chính xác) nên khai báo kiểu nào?",
  "o": [
   "DECIMAL(12,0)",
   "DOUBLE",
   "FLOAT",
   "VARCHAR(12)"
  ],
  "a": 0,
  "e": "Tiền cần tính chính xác nên dùng DECIMAL. FLOAT và DOUBLE là số thực nhị phân, có sai số (0.1 + 0.2 ra 0.30000000000000004). VARCHAR lưu chuỗi nên không cộng/so sánh số đúng.",
  "s": 1
 },
 {
  "q": "Trong MariaDB, VARCHAR(100) cho cột email nghĩa là gì?",
  "o": [
   "Chứa đúng 100 ký tự, thiếu thì đệm khoảng trắng",
   "Chứa tối đa 100 ký tự",
   "Chứa tối đa 100 byte",
   "Chứa tối đa 100 chữ số"
  ],
  "a": 1,
  "e": "n trong VARCHAR(n) là số ký tự tối đa, không phải byte và không đệm cho đủ n (đó là CHAR). Chuỗi dài hơn n bị từ chối với lỗi 1406 trong strict mode.",
  "s": 1
 },
 {
  "q": "Câu sau trả về gì?\n```\nSELECT 0.1 + 0.2 = 0.3 AS a,\n       CAST(0.1 AS DOUBLE) + CAST(0.2 AS DOUBLE) = 0.3 AS b;\n```",
  "o": [
   "a = 1, b = 1",
   "a = 0, b = 0",
   "a = 1, b = 0",
   "a = 0, b = 1"
  ],
  "a": 2,
  "e": "0.1 và 0.2 viết thẳng là DECIMAL nên cộng chính xác bằng 0.3 (1 là đúng). Sau khi ép DOUBLE, tổng là 0.30000000000000004 nên so với 0.3 ra 0. Đây là lý do không dùng DOUBLE cho tiền.",
  "s": 1
 },
 {
  "q": "Về PRIMARY KEY và UNIQUE trong cùng một bảng, phát biểu nào ĐÚNG?",
  "o": [
   "Mỗi bảng chỉ được có một ràng buộc UNIQUE giống như PRIMARY KEY",
   "PRIMARY KEY cho phép nhiều dòng có giá trị NULL",
   "UNIQUE luôn tự thành khoá chính của bảng",
   "Mỗi bảng có đúng một PRIMARY KEY nhưng có thể có nhiều ràng buộc UNIQUE"
  ],
  "a": 3,
  "e": "Bảng chỉ có một khoá chính (không NULL); UNIQUE có thể đặt trên nhiều cột/nhóm cột, và cột UNIQUE vẫn nhận NULL nếu không khai NOT NULL. UNIQUE không thay thế khoá chính.",
  "s": 2
 },
 {
  "q": "Cột name đang là VARCHAR(150) NOT NULL. Chạy: ```\nALTER TABLE supplier MODIFY COLUMN name VARCHAR(200);\n```Sau lệnh, cột name như thế nào?",
  "o": [
   "Thành VARCHAR(200) và vẫn NOT NULL",
   "Lệnh báo lỗi vì thiếu NOT NULL",
   "Thành VARCHAR(200) nhưng cho phép NULL",
   "Không đổi gì vì cột đang có dữ liệu"
  ],
  "a": 2,
  "e": "MODIFY thay cả định nghĩa cột; phần không viết lại (NOT NULL, DEFAULT) bị mất. Cột trở nên NULL được (IS_NULLABLE = YES). Phải viết VARCHAR(200) NOT NULL.",
  "s": 3
 },
 {
  "q": "Phát biểu nào về ALTER TABLE là SAI?",
  "o": [
   "RENAME COLUMN dùng để đổi tên cột mà không đổi định nghĩa",
   "ADD COLUMN ... AFTER phone thêm cột vào sau cột phone",
   "DROP COLUMN xoá cột cùng toàn bộ dữ liệu trong cột đó",
   "MODIFY COLUMN chỉ đổi phần bạn viết, giữ nguyên phần còn lại"
  ],
  "a": 3,
  "e": "MODIFY ghi đè toàn bộ định nghĩa cột nên NOT NULL/DEFAULT không viết lại sẽ mất. Ba phát biểu còn lại đều đúng.",
  "s": 3
 },
 {
  "q": "Bảng supplier đã có mã NCC01 (cột code có UNIQUE). Lệnh INSERT thêm mã NCC01 lần nữa gây lỗi nào?",
  "o": [
   "1062 Duplicate entry",
   "1048 Column cannot be null",
   "1406 Data too long",
   "1451 Cannot delete or update a parent row"
  ],
  "a": 0,
  "e": "1062 là vi phạm UNIQUE/PRIMARY KEY, thông báo nêu cả tên ràng buộc (ví dụ uk_supplier_code). 1048 là gán NULL, 1406 là chuỗi quá dài, 1451 là xoá dòng cha.",
  "s": 4
 },
 {
  "q": "Cột score DECIMAL(3,1). Lệnh nào gây lỗi 1264 Out of range?",
  "o": [
   "INSERT INTO supplier (code, name, score) VALUES ('N1', 'A', 99.9);",
   "INSERT INTO supplier (code, name, score) VALUES ('N1', 'A', 123.4);",
   "INSERT INTO supplier (code, name, score) VALUES ('N1', 'A', 4.55);",
   "INSERT INTO supplier (code, name, score) VALUES ('N1', 'A', NULL);"
  ],
  "a": 1,
  "e": "123.4 cần 3 chữ số nguyên, vượt DECIMAL(3,1) nên lỗi 1264. 99.9 vừa khít. 4.55 bị làm tròn thành 4.6 (cảnh báo, không lỗi). NULL hợp lệ vì score cho phép NULL.",
  "s": 4
 },
 {
  "q": "Cột phone VARCHAR(20). Chèn chuỗi dài 24 ký tự vào phone trong MariaDB 11.4 mặc định (strict mode) thì sao?",
  "o": [
   "Ghi chuỗi bị cắt còn 20 ký tự, kèm cảnh báo",
   "Lỗi 1406 Data too long, không ghi dòng",
   "Ghi nguyên chuỗi 24 ký tự vì VARCHAR tự giãn",
   "Ghi NULL vào cột phone"
  ],
  "a": 1,
  "e": "Strict mode chặn dữ liệu không vừa kiểu: báo lỗi 1406 và không ghi. Chỉ khi tắt strict mode MariaDB mới cắt chuỗi kèm cảnh báo.",
  "s": 4
 },
 {
  "q": "Bảng supplier có name NOT NULL không DEFAULT. Chạy ```\nINSERT INTO supplier (code) VALUES ('NCC10');\n```Kết quả là gì?",
  "o": [
   "Lỗi 1364: Field 'name' doesn't have a default value",
   "Lỗi 1048: Column 'name' cannot be null do thiếu giá trị",
   "Ghi dòng với name là chuỗi rỗng thay cho giá trị thiếu",
   "Ghi dòng với name là NULL vì cột chưa được gán giá trị"
  ],
  "a": 0,
  "e": "Bỏ qua cột NOT NULL không có DEFAULT trong strict mode gây lỗi 1364. Lỗi 1048 chỉ xuất hiện khi gán NULL rõ ràng (VALUES (..., NULL)). Không có chuyện tự điền chuỗi rỗng hay NULL.",
  "s": 4
 },
 {
  "q": "Bảng supplier đang có 2 dòng (NCC01, NCC02). Chạy trong chế độ auto-commit:\n```\nINSERT INTO supplier (code, name) VALUES\n  ('NCC03', 'A'),\n  ('NCC04', 'B'),\n  ('NCC01', 'C');\n```Sau đó SELECT COUNT(*) FROM supplier ra mấy, và có lỗi không?",
  "o": [
   "Lỗi 1062, bảng có 4 dòng vì hai dòng hợp lệ đã được ghi",
   "Không lỗi, bỏ qua dòng trùng, bảng có 4 dòng",
   "Không lỗi, bảng có 5 dòng vì UNIQUE chỉ cảnh báo",
   "Lỗi 1062, bảng vẫn 2 dòng vì cả câu bị huỷ"
  ],
  "a": 3,
  "e": "Một câu INSERT nhiều dòng là nguyên tử với InnoDB: dòng thứ 3 trùng NCC01 gây 1062 và toàn bộ câu bị huỷ, không dòng nào được ghi. Bảng còn 2 dòng.",
  "s": 5
 },
 {
  "q": "Bảng product có 40 dòng. Trong DBeaver (auto-commit) bạn chạy:\n```\nUPDATE product SET price = price * 1.1;\n```Điều gì xảy ra?",
  "o": [
   "Báo lỗi vì thiếu WHERE",
   "Chỉ dòng đầu tiên được cập nhật",
   "Cả 40 sản phẩm tăng giá và đã ghi hẳn, không ROLLBACK được",
   "Cả 40 dòng tăng giá nhưng ROLLBACK vẫn gỡ được vì chưa COMMIT"
  ],
  "a": 2,
  "e": "MariaDB không bắt buộc WHERE. Auto-commit bật nên câu chạy xong là ghi hẳn, ROLLBACK sau đó vô tác dụng. Cách phòng: chạy SELECT cùng WHERE trước, hoặc dùng START TRANSACTION và đọc Rows matched.",
  "s": 5
 },
 {
  "q": "Supplier NCC02 đang có city = 'Huế'. Chạy:\n```\nUPDATE supplier SET city = 'Huế' WHERE code = 'NCC02';\n```MariaDB báo gì?",
  "o": [
   "Rows matched: 0  Changed: 0",
   "Rows matched: 1  Changed: 1",
   "Rows matched: 0  Changed: 1",
   "Rows matched: 1  Changed: 0"
  ],
  "a": 3,
  "e": "Matched là số dòng khớp WHERE (có 1 dòng NCC02). Changed là số dòng giá trị thật sự đổi; đặt lại đúng giá trị cũ thì không có gì đổi nên Changed = 0. Không phải lỗi.",
  "s": 5
 },
 {
  "q": "Muốn xoá khách có id = 3 nhưng bảng orders có 9 đơn của khách này (có khoá ngoại tới customer). Lệnh DELETE sẽ như thế nào?",
  "o": [
   "Xoá thành công và 9 đơn tự bị xoá",
   "Xoá thành công, 9 đơn có customer_id = NULL",
   "Lỗi 1451 vì dòng cha còn dòng con trỏ tới",
   "Lỗi 1062 Duplicate entry"
  ],
  "a": 2,
  "e": "Khoá ngoại mặc định (không ON DELETE CASCADE) chặn xoá dòng cha còn con: lỗi 1451. Xử lý: xoá đơn con trước, dùng ON DELETE CASCADE, hoặc xoá mềm.",
  "s": 6
 },
 {
  "q": "Bảng supplier có 3 dòng; bạn xoá mềm một dòng bằng UPDATE supplier SET deleted = 1 WHERE id = 3. Hai câu sau ra bao nhiêu?\n```\nSELECT COUNT(*) FROM supplier;\nSELECT COUNT(*) FROM supplier WHERE deleted = 0;\n```",
  "o": [
   "2 và 2",
   "3 và 2",
   "3 và 3",
   "2 và 3"
  ],
  "a": 1,
  "e": "Xoá mềm chỉ đổi cờ, dòng vẫn còn nên câu đầu đếm đủ 3. Câu sau lọc deleted = 0 nên còn 2. Vì thế mọi câu đọc phải thêm điều kiện deleted = 0.",
  "s": 6
 },
 {
  "q": "Bảng supplier có 5 dòng, auto-commit bật. Chạy tuần tự:\n```\nSTART TRANSACTION;\nDELETE FROM supplier;\nSELECT COUNT(*) FROM supplier;\nROLLBACK;\nSELECT COUNT(*) FROM supplier;\n```Hai câu SELECT lần lượt ra gì?",
  "o": [
   "0 rồi 5",
   "0 rồi 0",
   "5 rồi 5",
   "5 rồi 0"
  ],
  "a": 0,
  "e": "Trong giao dịch, phiên chạy DELETE thấy bảng rỗng (0). ROLLBACK huỷ DELETE nên SELECT sau đó thấy lại 5 dòng.",
  "s": 7
 },
 {
  "q": "Bảng task có 3 dòng. Chạy trong một phiên:\n```\nSTART TRANSACTION;\nDELETE FROM task WHERE id = 3;\nALTER TABLE task ADD COLUMN note VARCHAR(255) NULL;\nROLLBACK;\nSELECT COUNT(*) FROM task;\n```Câu SELECT cuối ra bao nhiêu?",
  "o": [
   "3",
   "2",
   "0",
   "Báo lỗi ở ALTER TABLE"
  ],
  "a": 1,
  "e": "ALTER TABLE là DDL nên tự COMMIT giao dịch đang mở trước khi chạy: DELETE đã được ghi hẳn. ROLLBACK sau đó không còn giao dịch nào để gỡ. Còn 2 dòng.",
  "s": 7
 },
 {
  "q": "Bảng t có 3 dòng. Chạy:\n```\nSTART TRANSACTION;\nINSERT INTO t (name) VALUES ('x');\nCOMMIT;\nROLLBACK;\nSELECT COUNT(*) FROM t;\n```Kết quả là?",
  "o": [
   "3",
   "1",
   "0",
   "4"
  ],
  "a": 3,
  "e": "COMMIT ghi hẳn dòng vừa thêm (3 + 1 = 4). ROLLBACK chạy sau COMMIT không có giao dịch nào để huỷ nên không làm gì.",
  "s": 7
 },
 {
  "q": "Câu nào gây lỗi 1054 Unknown column?\n",
  "o": [
   "SELECT price * 2 AS gap FROM product WHERE gap > 100;",
   "SELECT price * 2 AS gap FROM product ORDER BY gap;",
   "SELECT price * 2 AS gap FROM product HAVING gap > 100;",
   "SELECT price * 2 AS gap FROM product LIMIT 5;"
  ],
  "a": 0,
  "e": "WHERE chạy trước SELECT nên chưa biết bí danh gap. ORDER BY chạy sau SELECT nên dùng được; MariaDB cũng cho dùng bí danh trong HAVING. LIMIT không liên quan đến tên cột.",
  "s": 8
 },
 {
  "q": "Bảng customer có tên: An, Bao, Lan, Minh, Hoa. Câu\n```\nSELECT COUNT(*) FROM customer WHERE name LIKE '_a%';\n```ra bao nhiêu?",
  "o": [
   "4",
   "3",
   "2",
   "1"
  ],
  "a": 2,
  "e": "'_a%' nghĩa là ký tự thứ 2 là a. Chỉ Bao (B-a-o) và Lan (L-a-n) thoả. An có ký tự thứ 2 là n; Hoa là o; Minh là i. Đáp án 4 là kết quả của '%a%'.",
  "s": 8
 },
 {
  "q": "Bảng orders:\n```\nid  city  status\n1   HN    PAID\n2   HN    NEW\n3   DN    PAID\n4   DN    NEW\n5   HUE   PAID\n```SELECT COUNT(*) FROM orders\nWHERE city = 'HN' OR city = 'DN' AND status = 'PAID'; ra bao nhiêu?",
  "o": [
   "2",
   "4",
   "3",
   "1"
  ],
  "a": 2,
  "e": "AND ưu tiên hơn OR nên điều kiện là city = 'HN' OR (city = 'DN' AND status = 'PAID'). Thoả: id 1, 2 (HN) và id 3 (DN, PAID) = 3. Nếu có ngoặc quanh hai city thì ra 2.",
  "s": 8
 },
 {
  "q": "Bảng customer:\n```\nid  city\n1   Hà Nội\n2   Huế\n3   NULL\n4   Đà Nẵng\n5   Hà Nội\n```SELECT COUNT(*) FROM customer WHERE city NOT IN ('Hà Nội', 'Huế'); ra bao nhiêu?",
  "o": [
   "1",
   "2",
   "3",
   "0"
  ],
  "a": 0,
  "e": "Chỉ id 4 (Đà Nẵng) thoả. Dòng city NULL cho kết quả NULL trong NOT IN nên bị loại. Đáp án 2 là khi tưởng NULL cũng \"không thuộc danh sách\".",
  "s": 9
 },
 {
  "q": "Bảng customer có 40 khách, 11 khách ở Hà Nội, 3 khách city NULL. SELECT COUNT(*) FROM customer WHERE city <> 'Hà Nội'; ra bao nhiêu?",
  "o": [
   "29",
   "40",
   "11",
   "26"
  ],
  "a": 3,
  "e": "40 - 11 - 3 = 26. So sánh với NULL ra NULL nên 3 dòng NULL bị loại. Muốn tính cả: WHERE city <> 'Hà Nội' OR city IS NULL, ra 29.",
  "s": 9
 },
 {
  "q": "Bảng customer có 5 dòng, trong đó city NULL ở id 2 và 5. Hai câu sau ra bao nhiêu?\n```\nSELECT COUNT(*) FROM customer WHERE city = NULL;\nSELECT COUNT(*) FROM customer WHERE city IS NULL;\n```",
  "o": [
   "2 và 2",
   "0 và 2",
   "0 và 0",
   "2 và 0"
  ],
  "a": 1,
  "e": "city = NULL cho kết quả NULL với mọi dòng nên không dòng nào được giữ (0). IS NULL là cách hỏi đúng, ra 2.",
  "s": 9
 },
 {
  "q": "Hiển thị danh sách sản phẩm 10 dòng mỗi trang, sắp theo id. Để lấy trang 3 dùng cú pháp nào?",
  "o": [
   "ORDER BY id LIMIT 10 OFFSET 20",
   "ORDER BY id LIMIT 10 OFFSET 3",
   "ORDER BY id LIMIT 3 OFFSET 10",
   "ORDER BY id LIMIT 30 OFFSET 10"
  ],
  "a": 0,
  "e": "OFFSET = (trang - 1) * cỡ trang = (3 - 1) * 10 = 20. OFFSET là số dòng bỏ qua, không phải số trang.",
  "s": 10
 },
 {
  "q": "Phân trang theo giá giảm dần bằng ORDER BY price DESC LIMIT 10 OFFSET n, nhưng nhiều sản phẩm trùng giá nên trang 2 lặp lại vài dòng của trang 1. Cách sửa phù hợp?",
  "o": [
   "Bỏ ORDER BY để DB tự chọn thứ tự cho nhanh",
   "Đổi sang ORDER BY price ASC rồi đảo lại thứ tự",
   "ORDER BY price DESC, id (thêm cột duy nhất)",
   "Thêm DISTINCT vào SELECT để loại dòng lặp"
  ],
  "a": 2,
  "e": "Khi nhiều dòng cùng giá, thứ tự giữa chúng không ổn định giữa các lần truy vấn. Thêm id (duy nhất) làm tiêu chí phụ để thứ tự luôn xác định. Bỏ ORDER BY còn tệ hơn.",
  "s": 10
 },
 {
  "q": "Bảng t:\n```\nid  x\n1   3\n2   NULL\n3   1\n```SELECT id FROM t ORDER BY x LIMIT 1; trả về id nào?",
  "o": [
   "3",
   "2",
   "1",
   "Không có dòng nào"
  ],
  "a": 1,
  "e": "Trong MariaDB, NULL được coi là nhỏ nhất: ORDER BY x tăng dần đặt NULL lên đầu, nên dòng id 2 đứng đầu. Với ORDER BY x DESC thì NULL xuống cuối.",
  "s": 10
 },
 {
  "q": "Với chuỗi 'Hà Nội' (UTF-8, à 2 byte, ộ 3 byte), SELECT CHAR_LENGTH('Hà Nội'), LENGTH('Hà Nội'); ra gì?",
  "o": [
   "9 và 6",
   "6 và 6",
   "6 và 12",
   "6 và 9"
  ],
  "a": 3,
  "e": "CHAR_LENGTH đếm ký tự: H, à, dấu cách, N, ộ, i = 6. LENGTH đếm byte: 1+2+1+1+3+1 = 9.",
  "s": 11
 },
 {
  "q": "Câu sau ra gì?\n```\nSELECT CONCAT('KH', LPAD(12, 4, '0')), CONCAT('KH', NULL);\n```",
  "o": [
   "'KH12' và 'KH'",
   "'KH0012' và 'KH'",
   "'KH0012' và 'KHNULL'",
   "'KH0012' và NULL"
  ],
  "a": 3,
  "e": "LPAD(12, 4, '0') đệm 0 bên trái cho đủ 4 ký tự thành 0012. CONCAT với bất kỳ đối số NULL nào đều ra NULL, không bỏ qua đối số đó.",
  "s": 11
 },
 {
  "q": "Câu sau ra gì?\n```\nSELECT ROUND(2.5), ROUND(-2.5), TRUNCATE(12.349, 2);\n```",
  "o": [
   "2, -2, 12.35",
   "3, -3, 12.34",
   "3, -2, 12.35",
   "3, -3, 12.35"
  ],
  "a": 1,
  "e": "ROUND với số DECIMAL làm tròn .5 ra xa số 0 (2.5 thành 3, -2.5 thành -3). TRUNCATE chỉ cắt bỏ, không làm tròn nên 12.349 thành 12.34.",
  "s": 11
 },
 {
  "q": "Câu sau ra gì?\n```\nSELECT DATE_ADD('2025-01-31', INTERVAL 1 MONTH);\n```",
  "o": [
   "2025-03-03",
   "2025-03-01",
   "2025-02-28",
   "NULL"
  ],
  "a": 2,
  "e": "Tháng 2 không có ngày 31 nên MariaDB kẹp về ngày cuối tháng: 2025-02-28. Không tràn sang tháng 3 và không trả NULL.",
  "s": 12
 },
 {
  "q": "Câu sau ra gì?\n```\nSELECT DATE_FORMAT('2024-01-17 03:16:21', '%d/%m/%Y %H:%i');\n```",
  "o": [
   "17/01/2024 03:16",
   "01/17/2024 03:16",
   "17/01/2024 03:16:21",
   "17/03/2024 16:21"
  ],
  "a": 0,
  "e": "%d ngày (17), %m tháng (01), %Y năm 4 chữ số, %H giờ 24h (03), %i phút (16). Không có %s nên giây bị bỏ. Lưu ý %m là tháng, còn phút là %i.",
  "s": 12
 },
 {
  "q": "Cột order_date DATETIME có index. Câu nào lọc đơn tháng 12/2025 tận dụng được index?",
  "o": [
   "WHERE DATE_FORMAT(order_date, '%Y-%m') = '2025-12'",
   "WHERE CONCAT(YEAR(order_date), '-', MONTH(order_date)) = '2025-12'",
   "WHERE order_date >= '2025-12-01' AND order_date < '2026-01-01'",
   "WHERE LEFT(order_date, 7) = '2025-12'"
  ],
  "a": 2,
  "e": "Bọc hàm quanh cột buộc DB tính hàm cho từng dòng và không dùng được index (EXPLAIN báo type ALL). Khoảng nửa mở trên cột trần cho type range trên index và đọc ít dòng hơn.",
  "s": 12
 },
 {
  "q": "Cột order_date DATETIME. Câu WHERE order_date BETWEEN '2025-12-01' AND '2025-12-31' có vấn đề gì khi muốn lấy đơn cả tháng 12?",
  "o": [
   "Báo lỗi vì BETWEEN không dùng được với kiểu DATETIME",
   "Bỏ sót đơn ngày 31/12 sau 00:00:00 vì '2025-12-31' là nửa đêm",
   "Bỏ sót đơn ngày 01/12 vì BETWEEN bỏ đầu mút trái",
   "Lấy thừa đơn ngày 01/01/2026 vì BETWEEN gồm cả hai đầu"
  ],
  "a": 1,
  "e": "BETWEEN gồm cả hai đầu nhưng '2025-12-31' được hiểu là 2025-12-31 00:00:00, nên đơn lúc 09:30 ngày 31 nằm ngoài khoảng. Dùng >= '2025-12-01' AND < '2026-01-01'.",
  "s": 12
 },
 {
  "q": "Câu sau với price = 20000000 trả về giá trị nào?\n```\nSELECT CASE WHEN price >= 3000000  THEN 'Trung'\n            WHEN price >= 15000000 THEN 'Cao'\n            ELSE 'Thap' END;\n```",
  "o": [
   "Cao",
   "Thap",
   "NULL",
   "Trung"
  ],
  "a": 3,
  "e": "CASE xét từ trên xuống và dừng ở nhánh đầu tiên khớp. 20000000 >= 3000000 đã đúng nên ra Trung, nhánh Cao không bao giờ được xét. Phải xếp điều kiện lớn nhất lên trước.",
  "s": 13
 },
 {
  "q": "Cột stock của một sản phẩm là NULL. IF(stock = 0, 'Hết hàng', 'Còn hàng') cho kết quả nào?",
  "o": [
   "'Còn hàng'",
   "'Hết hàng'",
   "NULL",
   "Báo lỗi"
  ],
  "a": 0,
  "e": "stock = 0 với stock NULL cho NULL, không phải đúng, nên IF rơi vào nhánh sai: 'Còn hàng'. Muốn coi NULL là hết hàng, dùng IF(COALESCE(stock, 0) = 0, ...).",
  "s": 13
 },
 {
  "q": "Cột qty của bảng t có 4 dòng: 10, 10, NULL, 20. Câu sau ra gì?\n```\nSELECT COUNT(*), COUNT(qty), COUNT(DISTINCT qty) FROM t;\n```",
  "o": [
   "4, 3, 2",
   "4, 4, 3",
   "3, 3, 2",
   "4, 3, 3"
  ],
  "a": 0,
  "e": "COUNT(*) đếm dòng = 4. COUNT(qty) bỏ NULL = 3. COUNT(DISTINCT qty) đếm giá trị khác nhau, cũng bỏ NULL: {10, 20} = 2.",
  "s": 14
 },
 {
  "q": "Cột x của bảng t có 3 dòng: 10, NULL, 20. Hai câu sau ra gì?\n```\nSELECT AVG(x) FROM t;\nSELECT SUM(x) FROM t WHERE 1 = 0;\n```",
  "o": [
   "10 và 0",
   "15 và 0",
   "10 và NULL",
   "15 và NULL"
  ],
  "a": 3,
  "e": "AVG bỏ qua NULL: (10 + 20) / 2 = 15, không phải 30/3. Trên tập rỗng, SUM (cũng AVG, MIN, MAX) ra NULL; chỉ COUNT ra 0.",
  "s": 14
 },
 {
  "q": "Muốn liệt kê thành phố có từ 5 khách trở lên. Câu nào chạy đúng?",
  "o": [
   "SELECT city, COUNT(*) FROM customer WHERE COUNT(*) >= 5 GROUP BY city;",
   "SELECT city, COUNT(*) FROM customer HAVING COUNT(*) >= 5 GROUP BY city;",
   "SELECT city, COUNT(*) FROM customer GROUP BY city HAVING COUNT(*) >= 5;",
   "SELECT city, COUNT(*) FROM customer GROUP BY city WHERE COUNT(*) >= 5;"
  ],
  "a": 2,
  "e": "Điều kiện trên hàm gộp đặt ở HAVING và HAVING đứng sau GROUP BY. WHERE chạy trước khi gom nên chưa có COUNT (lỗi 1111 Invalid use of group function). Hai vế còn lại sai thứ tự mệnh đề.",
  "s": 15
 },
 {
  "q": "Cột city của bảng customer có 5 dòng: A, A, NULL, B, NULL. SELECT city, COUNT(*) FROM customer GROUP BY city; trả về bao nhiêu dòng kết quả?",
  "o": [
   "2 dòng, vì NULL bị bỏ qua",
   "3 dòng, nhóm NULL có COUNT(*) = 2",
   "3 dòng, nhóm NULL có COUNT(*) = 0",
   "5 dòng, mỗi dòng một khách"
  ],
  "a": 1,
  "e": "GROUP BY coi mọi NULL là cùng một nhóm: A (2), B (1), NULL (2) = 3 dòng. COUNT(*) đếm dòng nên nhóm NULL ra 2 (COUNT(city) mới ra 0).",
  "s": 15
 },
 {
  "q": "Trên MariaDB mặc định, SELECT city, full_name, COUNT(*) FROM customer GROUP BY city; cho kết quả thế nào?",
  "o": [
   "Báo lỗi 1055 vì full_name không nằm trong GROUP BY",
   "Chạy được, full_name là tên của một khách bất kỳ trong nhóm, không có nghĩa",
   "Chạy được, full_name là tên theo thứ tự bảng chữ cái đầu tiên",
   "Chạy được, full_name được nối thành chuỗi các tên trong nhóm"
  ],
  "a": 1,
  "e": "MariaDB mặc định không bật ONLY_FULL_GROUP_BY nên câu vẫn chạy và trả một giá trị tuỳ ý trong nhóm (MySQL 8 mới báo lỗi 1055). Quy tắc đúng: cột trong SELECT phải nằm trong GROUP BY hoặc trong hàm gộp.",
  "s": 15
 },
 {
  "q": "Để thống kê số đơn từng trạng thái chỉ trong năm 2025, và chỉ giữ trạng thái có ít nhất 10 đơn. Cách đặt điều kiện hợp lý nhất?",
  "o": [
   "Cả hai điều kiện ở WHERE",
   "Cả hai điều kiện ở HAVING, bỏ WHERE",
   "Năm 2025 ở WHERE; COUNT(*) >= 10 ở HAVING",
   "Năm 2025 ở HAVING; COUNT(*) >= 10 ở WHERE"
  ],
  "a": 2,
  "e": "Điều kiện trên từng dòng (năm 2025) đặt ở WHERE để lọc sớm trước khi gom. Điều kiện trên hàm gộp bắt buộc ở HAVING; đặt COUNT(*) ở WHERE gây lỗi 1111. Đưa điều kiện dòng vào HAVING chạy được nhưng kém hiệu quả.",
  "s": 15
 },
 {
  "q": "Vế A có cột city: HN, HN, DN. Vế B có city: DN, HUE. Số dòng của UNION và UNION ALL lần lượt là?",
  "o": [
   "3 và 5",
   "5 và 3",
   "4 và 5",
   "3 và 3"
  ],
  "a": 0,
  "e": "UNION bỏ trùng kể cả trùng trong cùng một vế: {HN, DN, HUE} = 3 dòng. UNION ALL giữ hết: 3 + 2 = 5 dòng.",
  "s": 16
 },
 {
  "q": "Câu sau có kết quả thế nào?\n```\nSELECT id, name FROM a\nUNION ALL\nSELECT id FROM b;\n```",
  "o": [
   "Chạy được, cột name của vế B điền NULL",
   "Chạy được, bỏ cột name của vế A",
   "Lỗi 1062 Duplicate entry",
   "Lỗi 1222: hai SELECT có số cột khác nhau"
  ],
  "a": 3,
  "e": "UNION/UNION ALL yêu cầu các vế có cùng số cột (và kiểu tương thích). MariaDB báo lỗi 1222 The used SELECT statements have a different number of columns; không tự điền NULL.",
  "s": 16
 },
 {
  "q": "Phát biểu nào về UNION là ĐÚNG?",
  "o": [
   "Tên cột của kết quả lấy theo vế cuối cùng",
   "UNION ALL chậm hơn UNION vì phải sắp xếp",
   "UNION coi hai giá trị NULL là khác nhau nên giữ cả hai",
   "ORDER BY viết một lần ở cuối và áp dụng cho toàn bộ kết quả gộp"
  ],
  "a": 3,
  "e": "ORDER BY ở cuối áp dụng cho kết quả gộp. Tên cột lấy theo vế đầu. UNION ALL nhanh hơn vì không khử trùng. UNION coi các NULL giống nhau và gộp thành một.",
  "s": 16
 }
];
