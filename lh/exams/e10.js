window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.exams["e10"] = {
 "title": "Đề 10 · Mô phỏng Gate 2",
 "level": "Khó",
 "minutes": 90,
 "desc": "Đề gate 2 thật (60 câu, MariaDB 11.4 + JDK 21): Java core, SQL cơ bản, JOIN/CTE/window, thiết kế CSDL, index và transaction. Giữ nguyên đề và đáp án gốc.",
 "qs": [
  {
   "q": "Đoạn code sau in ra gì?\n```\nString s = \"javacore\";\nSystem.out.print(s.substring(2, 5) + \"|\" + s.indexOf('a') + \"|\");\nSystem.out.println(s.lastIndexOf('a') + \"|\" + s.charAt(4));\n```",
   "o": [
    "vac|1|3|c",
    "vaco|1|3|c",
    "ava|1|3|a",
    "vac|2|4|c"
   ],
   "a": 0,
   "e": "substring(2, 5) lấy từ chỉ số 2 đến trước chỉ số 5, tức 3 ký tự \"vac\". Chỉ số đếm từ 0: chữ a đầu tiên ở vị trí 1, cuối cùng ở vị trí 3; charAt(4) là c. Output thật (JDK 21): vac|1|3|c",
   "t": "b1",
   "s": 7
  },
  {
   "q": "Câu sau ra bao nhiêu?\n```\ncustomer\nid  name   city\n1   An     Hà Nội\n2   Bình   Đà Nẵng\n3   Chi    NULL\n4   Dũng   Hà Nội\n5   Giang  NULL\n6   Hà     Huế\n\nSELECT COUNT(*) FROM customer WHERE city <> 'Hà Nội';\n```",
   "o": [
    "4",
    "6",
    "2",
    "0"
   ],
   "a": 2,
   "e": "So sánh với NULL ra NULL, và WHERE chỉ giữ dòng ra đúng. Hai khách city NULL bị loại cùng hai khách Hà Nội, còn Bình và Hà: kết quả 2. Đổi thử: thêm OR city IS NULL thì ra 4.",
   "t": "b4",
   "s": 9
  },
  {
   "q": "Đoạn lệnh sau chạy trong một phiên. Câu SELECT cuối ra bao nhiêu?\n```\ntask\nid  title\n1   Viết báo cáo\n2   Họp nhóm\n3   Sửa lỗi đăng nhập\n\nSTART TRANSACTION;\nDELETE FROM task WHERE id = 3;\nALTER TABLE task ADD COLUMN note VARCHAR(255) NULL;\nROLLBACK;\nSELECT COUNT(*) FROM task;\n```",
   "o": [
    "3",
    "0",
    "2",
    "Báo lỗi ở ALTER TABLE"
   ],
   "a": 2,
   "e": "Câu DDL (CREATE, ALTER, DROP, TRUNCATE) tự COMMIT giao dịch đang mở trước khi chạy, nên DELETE đã được ghi hẳn; ROLLBACK sau đó không gỡ được gì. Kết quả thật: 2. Đừng trộn sửa dữ liệu với đổi cấu trúc bảng trong một giao dịch.",
   "t": "b4",
   "s": 7
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nstatic int f() {\n    try {\n        throw new IllegalStateException(\"x\");\n    } catch (IllegalStateException e) {\n        return 1;\n    } finally {\n        System.out.print(\"finally \");\n    }\n}\n\nSystem.out.println(f());\n```",
   "o": [
    "1",
    "finally 1",
    "1 finally",
    "Ném IllegalStateException"
   ],
   "a": 1,
   "e": "finally luôn chạy, kể cả khi catch đã return: giá trị trả về được giữ lại, finally chạy xong hàm mới thoát. println(f()) phải chờ f() trả về rồi mới in 1. Output thật: finally 1",
   "t": "b1",
   "s": 17
  },
  {
   "q": "Câu sau ra bao nhiêu?\n```\ncustomer          employee\nid  city          id  city\n1   Hà Nội        1   Hà Nội\n2   Hà Nội        2   Đà Nẵng\n3   Huế\n\nSELECT COUNT(*) FROM (\n    SELECT city FROM customer\n    UNION\n    SELECT city FROM employee\n) t;\n```",
   "o": [
    "4",
    "3",
    "5",
    "2"
   ],
   "a": 1,
   "e": "UNION bỏ mọi dòng trùng trong kết quả gộp (kể cả hai dòng Hà Nội nằm sẵn trong customer), còn Hà Nội, Huế, Đà Nẵng = 3. UNION ALL giữ hết, ra 5 (đổi thử). Không cần bỏ trùng thì dùng UNION ALL cho nhanh.",
   "t": "b4",
   "s": 16
  },
  {
   "q": "Trên server thật, muốn biết những câu nào chạy quá 1 giây để tối ưu. Bật cấu hình nào?",
   "o": [
    "general_log, log_output = FILE",
    "max_statement_time = 1, log_warnings = 2",
    "slow_query_log, long_query_time = 1",
    "innodb_lock_wait_timeout = 1, general_log"
   ],
   "a": 2,
   "e": "Slow query log ghi lại mọi câu chạy lâu hơn long_query_time giây, kèm thời gian và số dòng đã đọc; lấy từng câu ra EXPLAIN để tìm chỗ thiếu index. general_log ghi mọi câu, rất nặng. max_statement_time ngắt câu chạy quá giờ chứ không ghi lại. innodb_lock_wait_timeout là thời gian chờ khoá dòng.",
   "t": "b7",
   "s": 11
  },
  {
   "q": "Bảng product có 1 dòng (id 1, stock 10). Hai phiên chạy theo thứ tự sau. Câu SELECT thứ hai của phiên A ra bao nhiêu?\n```\nproduct\nid  name      stock\n1   Tai nghe  10\n```\n```\n-- Phiên A\nSTART TRANSACTION;\nSELECT stock FROM product WHERE id = 1;   -- ra 10\n-- Phiên B (auto-commit)\nUPDATE product SET stock = 5 WHERE id = 1;\n-- Phiên A\nSELECT stock FROM product WHERE id = 1;\n```",
   "o": [
    "5",
    "NULL",
    "Báo lỗi",
    "10"
   ],
   "a": 3,
   "e": "Ở REPEATABLE READ (mặc định của MariaDB), câu đọc đầu tiên trong giao dịch chụp snapshot; các SELECT thường sau đó đều đọc bản này, không thấy thay đổi phiên khác commit sau. Chạy thật: 10. Đổi thử: để phiên A ở READ COMMITTED thì mỗi câu đọc lấy bản mới nhất đã commit, ra 5.",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Bảng product có 1 dòng (id 1, stock 10). Phiên A đã START TRANSACTION và đọc stock = 10; sau đó phiên B (auto-commit) chạy UPDATE product SET stock = 5 WHERE id = 1. Phiên A chạy tiếp. Câu SELECT cuối ra bao nhiêu?\n```\nproduct\nid  name      stock\n1   Tai nghe  10\n```\n```\n-- Phiên A\nUPDATE product SET stock = stock - 1 WHERE id = 1;\nSELECT stock FROM product WHERE id = 1;\nCOMMIT;\n```",
   "o": [
    "9",
    "4",
    "10",
    "5"
   ],
   "a": 1,
   "e": "UPDATE không đọc snapshot mà đọc bản mới nhất đã commit và khoá dòng đó, nên stock - 1 tính trên số 5 của phiên B, ra 4; sau đó phiên A thấy thay đổi của chính mình. Vì vậy trừ kho bằng SET stock = stock - 1 là an toàn, còn đọc ra 10 rồi tự tính 9 trong code thì sai. Lưu ý: đúng với MariaDB 11.4 (innodb_snapshot_isolation = OFF); từ 11.6.2 mặc định ON, UPDATE sẽ báo lỗi 1020.",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Bảng product có 1 dòng (id 1, stock 10). Phiên B sửa nhưng chưa COMMIT. Câu SELECT của phiên A thì sao?\n```\nproduct\nid  name      stock\n1   Tai nghe  10\n```\n```\n-- Phiên B\nSTART TRANSACTION;\nUPDATE product SET stock = 0 WHERE id = 1;\n-- Phiên A (phiên B chưa COMMIT)\nSELECT stock FROM product WHERE id = 1;\n```",
   "o": [
    "Ra 10 ngay",
    "Ra 0 ngay",
    "Chờ đến khi B COMMIT",
    "Báo lỗi Lock wait timeout"
   ],
   "a": 0,
   "e": "SELECT thường của InnoDB không xin khoá (MVCC): không chờ dòng đang bị khoá mà đọc bản đã commit gần nhất, ra 10, và không thấy dữ liệu chưa commit (dirty read) trừ khi để READ UNCOMMITTED. SELECT ... FOR UPDATE mới phải xin khoá nên chờ phiên B; chờ quá innodb_lock_wait_timeout thì lỗi 1205 (đổi thử).",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Bảng product có 1 dòng (id 1, stock 10). Hai request cùng trừ kho: đọc stock, trừ 1 trong Java, rồi UPDATE product SET stock = ? WHERE id = 1. Cả hai cùng đọc được 10 và cùng ghi 9, mất một lần trừ. Cách nào không sửa được lỗi này?\n```\nproduct\nid  name      stock\n1   Tai nghe  10\n```",
   "o": [
    "Đọc bằng SELECT ... FOR UPDATE",
    "Bọc hai câu trong START TRANSACTION, COMMIT",
    "Ghi bằng SET stock = stock - 1",
    "Thêm cột version, ghi kèm WHERE version = ?"
   ],
   "a": 1,
   "e": "Giao dịch ở REPEATABLE READ không khoá khi đọc thường: hai phiên vẫn cùng đọc 10, cùng ghi 9. FOR UPDATE khoá dòng ngay lúc đọc, phiên sau chờ rồi đọc được 9. SET stock = stock - 1 để DB tự tính trên bản mới nhất. Cột version là optimistic lock (JPA có @Version): Rows matched bằng 0 nghĩa là có người sửa trước.",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nMap<String, Integer> prices = new HashMap<>();\nprices.put(\"pen\", 5);\nInteger old = prices.put(\"pen\", 7);\nInteger none = prices.put(\"ink\", 9);\nSystem.out.println(prices.size() + \" \" + old + \" \" + none + \" \" + prices.get(\"pen\"));\n```",
   "o": [
    "3 5 null 7",
    "2 null null 7",
    "2 5 null 5",
    "2 5 null 7"
   ],
   "a": 3,
   "e": "Map không có khoá trùng: put vào khoá đã có thì ghi đè và trả về giá trị cũ (5); khoá mới thì trả null. Map còn 2 phần tử, pen giờ là 7. Output thật: 2 5 null 7. Đổi thử: Map.of(\"pen\", 5, \"pen\", 7) ném IllegalArgumentException: duplicate key.",
   "t": "b1",
   "s": 11
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nclass Employee {\n    long salary() { return 1000; }\n}\nclass Manager extends Employee {\n    @Override long salary() { return super.salary() + 500; }\n}\n\nEmployee e = new Manager();\nManager m = (Manager) e;\nSystem.out.println(e.salary() + \" \" + ((Employee) m).salary());\n```",
   "o": [
    "1500 1000",
    "1000 1500",
    "1500 1500",
    "1000 1000"
   ],
   "a": 2,
   "e": "Method được chọn theo object thật lúc chạy (Manager), không theo kiểu biến hay kiểu ép. Ép (Employee) chỉ đổi kiểu mà trình biên dịch nhìn thấy, object vẫn là Manager. super.salary() gọi bản của lớp cha rồi cộng 500. Output thật: 1500 1500",
   "t": "b1",
   "s": 15
  },
  {
   "q": "Lấy các thành phố có từ 2 khách trở lên. Phần đầu câu là SELECT city, COUNT(*) FROM customer. Phần sau nào đúng?",
   "o": [
    "GROUP BY city HAVING COUNT(*) >= 2",
    "WHERE COUNT(*) >= 2 GROUP BY city",
    "GROUP BY city WHERE COUNT(*) >= 2",
    "HAVING COUNT(*) >= 2 GROUP BY city"
   ],
   "a": 0,
   "e": "WHERE lọc từng dòng trước khi gom nhóm, lúc đó chưa có COUNT(*) nên lỗi 1111 Invalid use of group function. Điều kiện trên nhóm đặt ở HAVING, và HAVING đứng sau GROUP BY; viết sai thứ tự là lỗi cú pháp 1064. Chạy thật trên bảng 6 khách: Hà Nội 3, Đà Nẵng 2, Huế 1.",
   "t": "b4",
   "s": 15
  },
  {
   "q": "Muốn lấy đơn lớn nhất của mỗi khách. Câu sau chạy thì sao?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT id, customer_id, total\nFROM orders\nWHERE ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) = 1;\n```",
   "o": [
    "Báo lỗi",
    "Mỗi khách một đơn lớn nhất",
    "Một đơn lớn nhất của cả bảng",
    "Trả về mọi đơn"
   ],
   "a": 0,
   "e": "Window function được tính sau WHERE, cùng lúc với SELECT, nên chỉ được đặt ở SELECT và ORDER BY. Output thật: ERROR 4015 Window function is allowed only in SELECT list and ORDER BY clause. Sửa: tính ROW_NUMBER() trong CTE/subquery rồi lọc rn = 1 ở câu ngoài (ra 101, 103, 104).",
   "t": "b5",
   "s": 12
  },
  {
   "q": "Câu nào lấy đúng những khách chưa có đơn nào? Phần đầu các câu là SELECT c.name FROM customer c.\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```",
   "o": [
    "JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL",
    "LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id = NULL",
    "LEFT JOIN orders o ON o.customer_id = c.id AND o.id IS NULL",
    "LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL"
   ],
   "a": 3,
   "e": "LEFT JOIN giữ khách không ghép được đơn, các cột của orders là NULL; lọc o.id IS NULL thì còn đúng Dũng. JOIN bỏ khách không có đơn ngay từ đầu nên ra rỗng. = NULL không bao giờ đúng (rỗng). Đặt o.id IS NULL ở ON thì không lọc khách nào, ra cả 4. Một cách đúng khác là NOT EXISTS.",
   "t": "b5",
   "s": 4
  },
  {
   "q": "Câu sau trả về những ai?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nWITH tong AS (\n    SELECT customer_id, SUM(total) AS tien\n    FROM orders\n    WHERE status = 'PAID'\n    GROUP BY customer_id\n)\nSELECT c.name\nFROM tong t JOIN customer c ON c.id = t.customer_id\nWHERE t.tien = (SELECT MAX(tien) FROM tong)\nORDER BY c.name;\n```",
   "o": [
    "An",
    "An, Bình",
    "Bình",
    "Báo lỗi vì dùng tong hai lần"
   ],
   "a": 1,
   "e": "CTE tong tính tổng tiền đơn PAID theo khách: An 700, Bình 700, Chi 300. Câu ngoài so với giá trị lớn nhất nên lấy hết khách bằng 700: An, Bình. Một CTE dùng được nhiều lần trong cùng câu. ORDER BY tien DESC LIMIT 1 thì chỉ ra một người, bỏ sót người bằng tiền.",
   "t": "b5",
   "s": 10
  },
  {
   "q": "Cột da_tra của An và của Dũng là gì?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT c.name,\n       (SELECT SUM(o.total) FROM orders o\n        WHERE o.customer_id = c.id AND o.status = 'PAID') AS da_tra\nFROM customer c\nORDER BY c.id;\n```",
   "o": [
    "700 và NULL",
    "1000 và NULL",
    "700 và 0",
    "1000 và 0"
   ],
   "a": 0,
   "e": "Subquery tương quan chạy lại cho từng khách. An có hai đơn PAID 500 và 200, ra 700; đơn huỷ 102 không tính. Dũng không có đơn, SUM trên tập rỗng ra NULL chứ không phải 0. Muốn hiện 0 thì bọc COALESCE((SELECT ...), 0). Kết quả thật: An 700, Bình 700, Chi 300, Dũng NULL.",
   "t": "b5",
   "s": 8
  },
  {
   "q": "Câu sau trả về bao nhiêu dòng?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT c.name\nFROM customer c\nJOIN orders o ON o.customer_id = c.id\nWHERE o.total >= 300\nORDER BY c.name;\n```",
   "o": [
    "4",
    "3",
    "5",
    "2"
   ],
   "a": 0,
   "e": "JOIN ra một dòng cho mỗi cặp khách và đơn khớp nhau. An có hai đơn từ 300 trở lên (101 và 102) nên tên An xuất hiện hai lần: An, An, Bình, Chi = 4 dòng. Muốn mỗi khách một dòng thì dùng EXISTS hoặc SELECT DISTINCT (đổi thử ra 3 dòng).",
   "t": "b5",
   "s": 2
  },
  {
   "q": "Câu sau ra bao nhiêu?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT COUNT(*)\nFROM customer c JOIN orders o\nWHERE o.status = 'PAID';\n```",
   "o": [
    "4",
    "5",
    "16",
    "Báo lỗi vì thiếu ON"
   ],
   "a": 2,
   "e": "Thiếu điều kiện nối, MariaDB coi JOIN là CROSS JOIN: ghép mỗi khách với mọi đơn, 4 x 5 = 20 cặp, lọc còn 4 x 4 = 16 cặp có đơn PAID. MariaDB không báo lỗi (PostgreSQL thì có). Viết đủ ON o.customer_id = c.id thì ra 4.",
   "t": "b5",
   "s": 1
  },
  {
   "q": "Câu sau trả về những gì?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT c.name, COUNT(o.id) AS so_don\nFROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'PAID'\nGROUP BY c.id, c.name\nORDER BY c.id;\n```",
   "o": [
    "4 dòng, Dũng có so_don là 0",
    "4 dòng, Dũng có so_don là NULL",
    "3 dòng, An có so_don là 3",
    "3 dòng, không có Dũng"
   ],
   "a": 3,
   "e": "Sau LEFT JOIN, dòng của Dũng có o.status là NULL; o.status = 'PAID' ra NULL nên WHERE loại luôn dòng đó, LEFT JOIN thành giống JOIN. Đơn 102 của An bị huỷ cũng bị loại nên An còn 2. Kết quả thật: An 2, Bình 1, Chi 1.",
   "t": "b5",
   "s": 4
  },
  {
   "q": "Muốn câu sau vẫn có Dũng với so_don là 0. Sửa thế nào?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT c.name, COUNT(o.id) AS so_don\nFROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'PAID'\nGROUP BY c.id, c.name\nORDER BY c.id;\n```",
   "o": [
    "Đưa điều kiện status lên ON",
    "Đổi COUNT(o.id) thành COUNT(*)",
    "Đổi LEFT JOIN thành RIGHT JOIN",
    "Thêm o.status vào GROUP BY"
   ],
   "a": 0,
   "e": "Điều kiện ở ON chỉ quyết định dòng nào của orders được ghép; khách không ghép được đơn nào vẫn được LEFT JOIN giữ lại, COUNT(o.id) ra 0 (An 2, Bình 1, Chi 1, Dũng 0). Điều kiện ở WHERE lọc sau khi ghép nên loại cả dòng của khách; đổi sang COUNT(*) không đưa Dũng trở lại. Ngoại lệ: lọc IS NULL để tìm khách không có đơn thì đặt ở WHERE.",
   "t": "b5",
   "s": 4
  },
  {
   "q": "Câu sau trả về những gì?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nWITH RECURSIVE cay AS (\n    SELECT id, name, 0 AS cap FROM customer WHERE id = 1\n    UNION ALL\n    SELECT c.id, c.name, cay.cap + 1\n    FROM customer c JOIN cay ON c.ref_id = cay.id\n)\nSELECT name, cap FROM cay ORDER BY cap, id;\n```",
   "o": [
    "3 dòng, không có Dũng",
    "4 dòng, Dũng có cap là 2",
    "4 dòng, Dũng có cap là 1",
    "Lặp không dừng rồi báo lỗi"
   ],
   "a": 1,
   "e": "Phần đầu lấy An ở cấp 0. Mỗi vòng đệ quy tìm người có ref_id là người vừa lấy: vòng 1 ra Bình, Chi (cấp 1), vòng 2 ra Dũng do Bình giới thiệu (cấp 2), vòng 3 không ra ai nên dừng. Kết quả: An 0, Bình 1, Chi 1, Dũng 2. Dùng cho cây danh mục, sơ đồ quản lý.",
   "t": "b5",
   "s": 11
  },
  {
   "q": "Cột luy_ke lần lượt ra gì?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT id, total,\n       SUM(total) OVER (PARTITION BY customer_id ORDER BY id) AS luy_ke\nFROM orders\nWHERE customer_id = 1\nORDER BY id;\n```",
   "o": [
    "1000, 1000, 1000",
    "500, 300, 200",
    "1000, 500, 200",
    "500, 800, 1000"
   ],
   "a": 3,
   "e": "Có ORDER BY trong OVER, SUM cộng dồn từ dòng đầu của nhóm tới dòng hiện tại: 500, 500 + 300, 500 + 300 + 200. Bỏ ORDER BY trong OVER thì dòng nào cũng ra 1000 (đổi thử). Khác GROUP BY, window function không gộp dòng: vẫn đủ 3 dòng.",
   "t": "b5",
   "s": 14
  },
  {
   "q": "Dòng của Dũng trong kết quả có so_don bằng bao nhiêu?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT c.name, COUNT(*) AS so_don\nFROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY c.id;\n```",
   "o": [
    "0",
    "1",
    "NULL",
    "Không có dòng của Dũng"
   ],
   "a": 1,
   "e": "Dũng không có đơn, LEFT JOIN vẫn giữ một dòng của Dũng với các cột của orders là NULL. COUNT(*) đếm dòng nên ra 1 (An 3, Bình 1, Chi 1, Dũng 1). Đếm số đơn thì dùng COUNT(o.id), bỏ qua NULL, ra 0.",
   "t": "b5",
   "s": 2
  },
  {
   "q": "Muốn lấy những khách chưa giới thiệu ai. Câu sau trả về gì?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT name FROM customer\nWHERE id NOT IN (SELECT ref_id FROM customer)\nORDER BY id;\n```",
   "o": [
    "Hai dòng Chi, Dũng",
    "Hai dòng An, Bình",
    "Không có dòng nào",
    "Báo lỗi ở subquery"
   ],
   "a": 2,
   "e": "Subquery trả NULL, 1, 1, 2 (có NULL). id NOT IN (NULL, 1, 2) nghĩa là id <> NULL AND id <> 1 AND id <> 2; vế id <> NULL ra NULL nên cả điều kiện không bao giờ đúng, kể cả với Chi và Dũng. Sửa: WHERE ref_id IS NOT NULL trong subquery hoặc dùng NOT EXISTS, ra Chi, Dũng.",
   "t": "b5",
   "s": 9
  },
  {
   "q": "Dòng của đơn 105 có rn, rk, drk lần lượt là gì?\n```\ncustomer\nid  name   city      ref_id\n1   An     Hà Nội    NULL\n2   Bình   Đà Nẵng   1\n3   Chi    Hà Nội    1\n4   Dũng   NULL      2\n\norders\nid   customer_id  total  status\n101  1            500    PAID\n102  1            300    CANCELLED\n103  2            700    PAID\n104  3            300    PAID\n105  1            200    PAID\n```\n```\nSELECT id, total,\n       ROW_NUMBER() OVER (ORDER BY total DESC) AS rn,\n       RANK()       OVER (ORDER BY total DESC) AS rk,\n       DENSE_RANK() OVER (ORDER BY total DESC) AS drk\nFROM orders\nORDER BY total DESC, id;\n```",
   "o": [
    "5, 4, 4",
    "5, 5, 5",
    "4, 4, 4",
    "5, 5, 4"
   ],
   "a": 3,
   "e": "Sắp theo total giảm dần: 700, 500, 300, 300, 200. ROW_NUMBER đánh số liền: đơn 105 là 5. RANK cho hai đơn 300 cùng hạng 3 rồi nhảy sang 5. DENSE_RANK cũng cùng hạng 3 nhưng không nhảy, đơn 105 hạng 4. Kết quả: 5, 5, 4.",
   "t": "b5",
   "s": 13
  },
  {
   "q": "Đoạn lệnh sau chạy xong, câu SELECT cuối trả về gì?\n```\nCREATE TABLE customer (\n    id    INT          NOT NULL PRIMARY KEY,\n    email VARCHAR(100) NULL,\n    CONSTRAINT uk_customer_email UNIQUE (email)\n);\nINSERT INTO customer VALUES (1, NULL), (2, NULL), (3, 'an@gmail.com');\nSELECT COUNT(*) FROM customer;\n```",
   "o": [
    "2",
    "1",
    "3",
    "Báo lỗi trùng email"
   ],
   "a": 2,
   "e": "UNIQUE chỉ cấm hai giá trị khác NULL bằng nhau. NULL không bằng NULL nên nhiều dòng có email NULL vẫn hợp lệ: COUNT(*) = 3. Muốn bắt buộc có email và không trùng thì thêm NOT NULL.",
   "t": "b6",
   "s": 13
  },
  {
   "q": "Câu sau trả về hai giá trị nào?\n```\nSELECT DATE_ADD('2025-01-31', INTERVAL 1 MONTH),\n       DATEDIFF('2025-03-01', '2025-02-01');\n```",
   "o": [
    "2025-03-03 và 28",
    "2025-02-28 và 30",
    "2025-02-28 và 28",
    "2025-03-03 và 30"
   ],
   "a": 2,
   "e": "Cộng 1 tháng vào 31/01 ra 31/02 không có thật, MariaDB lùi về ngày cuối tháng là 2025-02-28 (năm nhuận 2024 thì ra 02-29). DATEDIFF(a, b) đếm số ngày từ b đến a; tháng 2/2025 có 28 ngày. Kết quả thật: 2025-02-28 và 28.",
   "t": "b4",
   "s": 12
  },
  {
   "q": "EXPLAIN một câu SELECT trên bảng orders 200 nghìn dòng, ra type là ALL, rows khoảng 200000. Nghĩa là gì?",
   "o": [
    "Dùng mọi index của bảng",
    "Câu trả về 200 nghìn dòng",
    "Đọc hết các dòng của bảng",
    "Đọc theo một khoảng của index"
   ],
   "a": 2,
   "e": "type = ALL là quét toàn bảng: đọc lần lượt mọi dòng rồi mới lọc. rows là số dòng MariaDB ước phải đọc, không phải số dòng trả về (thật chỉ trả 200 dòng nhưng ước đọc 199660). Đọc theo khoảng của index là range; tra một giá trị qua index là ref, eq_ref, const.",
   "t": "b7",
   "s": 10
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nclass Base {\n    Base() { System.out.print(name() + \" \"); }\n    String name() { return \"base\"; }\n}\nclass Sub extends Base {\n    private String label = \"sub\";\n    Sub() { System.out.print(label); }\n    @Override String name() { return label; }\n}\n\nnew Sub();\n```",
   "o": [
    "base sub",
    "null sub",
    "sub sub",
    "Ném NullPointerException"
   ],
   "a": 1,
   "e": "Constructor Base chạy trước, lúc đó field của Sub chưa được gán, label còn là null. Nhưng name() đã bị ghi đè nên lời gọi chạy bản của Sub, trả null (in \"null \" rồi mới tới \"sub\"). Output thật: null sub. Không gọi method có thể bị ghi đè trong constructor.",
   "t": "b1",
   "s": 15
  },
  {
   "q": "Câu sau trả về hai giá trị nào?\n```\ncustomer\nid  name  phone\n1   An    NULL\n\nSELECT CONCAT(name, ' - ', phone),\n       CONCAT(name, ' - ', COALESCE(phone, 'chưa có'))\nFROM customer;\n```",
   "o": [
    "NULL và An - chưa có",
    "An -  và An - chưa có",
    "An - NULL và An - chưa có",
    "NULL và NULL"
   ],
   "a": 0,
   "e": "Phần lớn hàm và phép tính gặp NULL thì ra NULL, CONCAT cũng vậy: chỉ một tham số NULL là cả chuỗi thành NULL. COALESCE(phone, 'chưa có') trả giá trị khác NULL đầu tiên nên thay được NULL trước khi nối. Kết quả thật: NULL và \"An - chưa có\".",
   "t": "b4",
   "s": 13
  },
  {
   "q": "Cột phone VARCHAR(20) của bảng customer có index. Câu nào buộc MariaDB đọc hết cả bảng? Phần đầu các câu là SELECT * FROM customer.",
   "o": [
    "WHERE phone = '0912345678'",
    "WHERE phone LIKE '0912%'",
    "WHERE phone IN ('0912345678', '0987654321')",
    "WHERE phone = 912345678"
   ],
   "a": 3,
   "e": "So cột chuỗi với một số, MariaDB phải đổi từng giá trị phone sang số rồi mới so, nên không dùng được index: EXPLAIN ra type = ALL (key NULL, rows 50302). Ba câu còn lại so chuỗi với chuỗi, dò được trên index (ref, range, range). Lỗi hay gặp khi code truyền tham số sai kiểu.",
   "t": "b7",
   "s": 9
  },
  {
   "q": "API trả danh sách sản phẩm, mỗi trang 20 dòng, trang đầu là trang 1. Lấy trang 4 thì viết thế nào?",
   "o": [
    "LIMIT 20 OFFSET 60",
    "LIMIT 20 OFFSET 80",
    "LIMIT 80 OFFSET 20",
    "LIMIT 60 OFFSET 20"
   ],
   "a": 0,
   "e": "OFFSET là số dòng bỏ qua = (trang - 1) * cỡ trang = 3 * 20 = 60; LIMIT là số dòng lấy. Trang 4 là dòng 61 đến 80 (chạy thật trên dãy 1..200: MIN 61, MAX 80). Nhớ kèm ORDER BY có cột duy nhất như id.",
   "t": "b4",
   "s": 10
  },
  {
   "q": "Vì sao index B-tree giúp tìm một dòng trong bảng hàng triệu dòng nhanh hơn hẳn?",
   "o": [
    "Index lưu sẵn kết quả các câu đã chạy",
    "Khoá đã sắp xếp, dò cây vài tầng là tới",
    "Index luôn nằm trong RAM, bảng nằm trên đĩa",
    "Index nén dữ liệu nên đọc ít hơn"
   ],
   "a": 1,
   "e": "B-tree giữ giá trị cột theo thứ tự, chia nhiều tầng như mục lục; mỗi tầng loại đi phần lớn dữ liệu nên bảng vài triệu dòng chỉ cần dò 3, 4 tầng. Vì đã sắp xếp nên dùng được cho =, khoảng, LIKE 'abc%' và ORDER BY. Index cũng nằm trên đĩa như bảng, hay dùng mới được giữ trong RAM.",
   "t": "b7",
   "s": 2
  },
  {
   "q": "Đoạn lệnh sau chạy thì sao?\n```\nCREATE TABLE supplier (\n    id   INT        NOT NULL AUTO_INCREMENT PRIMARY KEY,\n    code VARCHAR(5) NOT NULL\n);\nINSERT INTO supplier (code) VALUES ('NCC001');\nSELECT COUNT(*) FROM supplier;\n```",
   "o": [
    "Báo lỗi, COUNT(*) ra 0",
    "Lưu NCC00, COUNT(*) ra 1",
    "Lưu NCC001, COUNT(*) ra 1",
    "Lưu chuỗi rỗng, COUNT(*) ra 1"
   ],
   "a": 0,
   "e": "MariaDB 11.4 mặc định bật STRICT_TRANS_TABLES: chuỗi dài hơn VARCHAR(n) bị từ chối với lỗi 1406 Data too long, không ghi gì, COUNT(*) = 0. Tắt strict mode (sql_mode = '') hoặc dùng INSERT IGNORE thì DB mới cắt còn NCC00 và chỉ cảnh báo. n là số ký tự, không phải byte.",
   "t": "b4",
   "s": 4
  },
  {
   "q": "Bảng product đã có cột price. Sao order_item vẫn lưu unit_price?",
   "o": [
    "Để khỏi phải JOIN sang product",
    "Giữ đúng giá lúc bán",
    "Vì product.price được phép NULL",
    "Để bảng đạt chuẩn 3NF"
   ],
   "a": 1,
   "e": "order_item.unit_price là giá tại lúc bán, một sự việc đã xảy ra, không phải bản sao của product.price. Giá sản phẩm đổi thì đơn cũ vẫn phải giữ đúng số tiền khách đã trả. Vì vậy đây không phải dữ liệu trùng lặp, không vi phạm chuẩn hoá.",
   "t": "b6",
   "s": 12
  },
  {
   "q": "Cột code của bảng supplier có ràng buộc UNIQUE (uk_supplier_code). Đoạn lệnh sau chạy thì sao?\n```\nsupplier\nid  code   name\n1   NCC01  Minh Phát\n\nINSERT INTO supplier (code, name)\nVALUES ('NCC02', 'Sao Việt'), ('NCC01', 'Tân Tiến'), ('NCC03', 'Hoà Bình');\nSELECT COUNT(*) FROM supplier;\n```",
   "o": [
    "Báo lỗi, COUNT(*) ra 2",
    "Báo lỗi, COUNT(*) ra 3",
    "Không lỗi, COUNT(*) ra 3",
    "Báo lỗi, COUNT(*) ra 1"
   ],
   "a": 3,
   "e": "INSERT nhiều dòng là một câu lệnh, InnoDB bảo đảm chạy trọn hoặc không để lại gì. Dòng NCC01 trùng khoá làm cả câu lỗi 1062, dòng NCC02 đã chèn trước đó cũng bị gỡ, bảng vẫn 1 dòng. Muốn bỏ qua dòng trùng phải ghi rõ INSERT IGNORE (khi đó ra 3).",
   "t": "b4",
   "s": 4
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nint a = 7, b = 2;\ndouble r = a / b;\nSystem.out.println(r + \" \" + (double) a / b + \" \" + -7 / 2 + \" \" + 7 % 3);\n```",
   "o": [
    "3.5 3.5 -3 1",
    "3.0 3.5 -4 1",
    "3.0 3.0 -3 1",
    "3.0 3.5 -3 1"
   ],
   "a": 3,
   "e": "a / b chia hai số int nên ra 3, sau đó mới đổi sang double (3.0). (double) a / b ép a trước khi chia nên ra 3.5. Chia nguyên bỏ phần lẻ về phía 0: -7 / 2 là -3; 7 % 3 là 1. Output thật: 3.0 3.5 -3 1",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Bảng employee (id, full_name, department_id, department_name) có khoá chính id. Bảng vi phạm chuẩn nào?",
   "o": [
    "3NF",
    "1NF",
    "2NF",
    "Không vi phạm"
   ],
   "a": 0,
   "e": "department_name phụ thuộc department_id, còn department_id phụ thuộc khoá id: phụ thuộc bắc cầu qua một cột không phải khoá, vi phạm 3NF. Bảng vẫn đạt 2NF vì khoá chỉ có một cột. Tách bảng department (id, name).",
   "t": "b6",
   "s": 11
  },
  {
   "q": "Cột order_date có kiểu DATETIME. Câu sau đếm được bao nhiêu đơn?\n```\norders\nid  order_date\n1   2025-12-30 15:00:00\n2   2025-12-31 00:00:00\n3   2025-12-31 10:15:00\n4   2025-12-31 23:59:59\n5   2026-01-01 00:00:00\n\nSELECT COUNT(*) FROM orders\nWHERE order_date BETWEEN '2025-12-01' AND '2025-12-31';\n```",
   "o": [
    "2",
    "4",
    "1",
    "3"
   ],
   "a": 0,
   "e": "So với cột DATETIME, chuỗi '2025-12-31' được hiểu là 2025-12-31 00:00:00. BETWEEN gồm hai đầu nên chỉ lấy thêm đơn lúc 00:00:00 ngày 31 (cùng đơn 30/12), bỏ sót đơn 10:15 và 23:59:59: kết quả 2. Nên lọc khoảng nửa mở: order_date >= '2025-12-01' AND order_date < '2026-01-01' (ra 4).",
   "t": "b4",
   "s": 12
  },
  {
   "q": "Đoạn lệnh sau chạy xong, câu SELECT cuối trả về gì?\n```\nCREATE TABLE task (\n    id     INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,\n    title  VARCHAR(100) NOT NULL,\n    status VARCHAR(20)  NOT NULL DEFAULT 'TODO'\n);\nALTER TABLE task MODIFY COLUMN status VARCHAR(30);\nINSERT INTO task (title) VALUES ('Viết báo cáo');\nSELECT status FROM task;\n```",
   "o": [
    "TODO",
    "Chuỗi rỗng",
    "Báo lỗi ở câu INSERT",
    "NULL"
   ],
   "a": 3,
   "e": "MODIFY COLUMN thay cả định nghĩa cột. ALTER chỉ ghi VARCHAR(30) nên cột mất NOT NULL và DEFAULT 'TODO', thành cột được NULL, mặc định NULL. INSERT không ghi status nên lưu NULL. Nới độ dài thì ghi lại đủ: MODIFY COLUMN status VARCHAR(30) NOT NULL DEFAULT 'TODO' (khi đó ra TODO).",
   "t": "b4",
   "s": 3
  },
  {
   "q": "Câu sau chạy rất nhiều lần và đang chậm. Thêm index nào hợp nhất?\n```\nSELECT id, total FROM orders\nWHERE customer_id = 42 AND status = 'PAID'\nORDER BY order_date DESC\nLIMIT 20;\n```",
   "o": [
    "(order_date, customer_id, status)",
    "(status)",
    "(customer_id, status, order_date)",
    "(order_date)"
   ],
   "a": 2,
   "e": "Cột lọc bằng = đứng trước (customer_id, status), cột sắp xếp đứng sau (order_date). Khi đó các dòng của khách 42 có trạng thái PAID nằm liền nhau trên index và đã theo thứ tự ngày, MariaDB đọc ngược 20 dòng là xong, không còn Using filesort. Index chỉ có status lọc ra một phần tư bảng rồi còn phải sắp xếp; index bắt đầu bằng order_date không dò thẳng tới khách 42 được.",
   "t": "b7",
   "s": 5
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nstatic String load() { System.out.print(\"load \"); return \"default\"; }\n\nOptional<String> name = Optional.of(\"An\");\nSystem.out.print(name.orElse(load()) + \" \");\nSystem.out.print(name.orElseGet(() -> load()));\n```",
   "o": [
    "An An",
    "load An load An",
    "An load An",
    "load An An"
   ],
   "a": 3,
   "e": "Tham số của orElse được tính trước khi gọi, dù Optional có giá trị hay không, nên load() vẫn chạy. orElseGet nhận lambda, chỉ gọi khi Optional rỗng. Output thật: load An An. Giá trị mặc định tốn công tạo thì dùng orElseGet.",
   "t": "b1",
   "s": 5
  },
  {
   "q": "Đoạn lệnh sau chạy xong, câu SELECT cuối trả về gì?\n```\nCREATE TABLE project (id INT NOT NULL PRIMARY KEY);\nCREATE TABLE task (\n    id         INT NOT NULL PRIMARY KEY,\n    project_id INT NOT NULL,\n    CONSTRAINT fk_task_project FOREIGN KEY (project_id)\n        REFERENCES project (id) ON DELETE CASCADE\n);\nINSERT INTO project VALUES (1), (2);\nINSERT INTO task VALUES (10, 1), (11, 1), (12, 2);\nDELETE FROM project WHERE id = 1;\nSELECT COUNT(*) FROM task;\n```",
   "o": [
    "1",
    "3",
    "0",
    "Báo lỗi ở câu DELETE"
   ],
   "a": 0,
   "e": "ON DELETE CASCADE: xoá project 1 thì xoá luôn hai task 10, 11 trỏ tới nó, còn task 12: COUNT(*) = 1. Không ghi ON DELETE thì mặc định là chặn: DELETE báo lỗi 1451, không xoá gì (COUNT(*) = 3). Xoá dây chuyền dễ mất dữ liệu ngoài ý muốn.",
   "t": "b6",
   "s": 5
  },
  {
   "q": "Câu sau trả về ba giá trị nào?\n```\nexam\nid  name  score\n1   An    8\n2   Bình  NULL\n3   Chi   6\n4   Dũng  10\n\nSELECT COUNT(*), COUNT(score), AVG(score) FROM exam;\n```",
   "o": [
    "4, 4, 6.0000",
    "3, 3, 8.0000",
    "4, 3, 6.0000",
    "4, 3, 8.0000"
   ],
   "a": 3,
   "e": "COUNT(*) đếm dòng, ra 4. COUNT(score) và AVG(score) bỏ qua NULL: đếm 3 giá trị, trung bình (8 + 6 + 10) / 3 = 8. Muốn coi người chưa có điểm là 0 thì phải ghi rõ AVG(COALESCE(score, 0)) ra 6.0000.",
   "t": "b4",
   "s": 14
  },
  {
   "q": "Cột amount lưu số tiền của một giao dịch, có 2 chữ số sau dấu phẩy. Nên chọn kiểu nào?",
   "o": [
    "DOUBLE",
    "DECIMAL(15,2)",
    "FLOAT",
    "VARCHAR(20)"
   ],
   "a": 1,
   "e": "Tiền phải tính chính xác nên dùng DECIMAL: lưu dạng số thập phân, 15,2 là tổng 15 chữ số, 2 chữ số sau dấu phẩy. FLOAT, DOUBLE là số thực nhị phân, có sai số: 0.1 + 0.2 ra 0.30000000000000004 với DOUBLE. VARCHAR không cộng, so sánh hay sắp xếp theo giá trị số được.",
   "t": "b4",
   "s": 1
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nstatic void f(long x)    { System.out.print(\"long \"); }\nstatic void f(Integer x) { System.out.print(\"Integer \"); }\nstatic void f(Object x)  { System.out.print(\"Object \"); }\n\nf(5);\nf(5L);\nf(\"5\");\n```",
   "o": [
    "Integer long Object",
    "Object long Object",
    "long long Object",
    "Lỗi biên dịch"
   ],
   "a": 2,
   "e": "Overload được chọn lúc biên dịch, theo thứ tự ưu tiên: đúng kiểu, rồi nới rộng kiểu nguyên thuỷ (int sang long), rồi mới autoboxing (int sang Integer). Vì vậy f(5) vào bản long. \"5\" là String nên chỉ khớp Object. Output thật: long long Object",
   "t": "b1",
   "s": 18
  },
  {
   "q": "Bảng product có ràng buộc UNIQUE trên cột sku (mã dạng DT-00123). Câu nào dùng được index của ràng buộc này? Phần đầu các câu là SELECT * FROM product.",
   "o": [
    "WHERE sku LIKE '%-00123'",
    "WHERE UPPER(sku) = 'DT-00124'",
    "WHERE sku LIKE 'DT-001%'",
    "WHERE SUBSTRING(sku, 1, 6) = 'DT-001'"
   ],
   "a": 2,
   "e": "UNIQUE tạo sẵn một index. LIKE có phần đầu cố định là tìm theo khoảng trên index (type = range). Có % ở đầu thì không biết bắt đầu dò từ đâu. Bọc hàm quanh cột (UPPER, SUBSTRING, DATE_FORMAT) thì DB phải tính hàm cho từng dòng rồi mới so, không dùng được index. Ba câu kia đều ra type = ALL.",
   "t": "b7",
   "s": 8
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nOptional<Integer> first = Stream.of(1, 2, 3, 4)\n        .filter(x -> {\n            System.out.print(x + \" \");\n            return x % 2 == 0;\n        })\n        .findFirst();\nSystem.out.println(first.get());\n```",
   "o": [
    "1 2 2",
    "1 2 3 4 2",
    "2 2",
    "1 3 2"
   ],
   "a": 0,
   "e": "Stream đưa từng phần tử đi hết chuỗi thao tác rồi mới sang phần tử sau, không lọc cả list trước. findFirst có kết quả ở phần tử 2 là dừng, 3 và 4 không đi qua filter. Output thật: 1 2 2",
   "t": "b1",
   "s": 14
  },
  {
   "q": "Bảng orders có index ix_orders_customer_date (customer_id, order_date). Câu nào không dùng được index này để lọc? Phần đầu các câu là SELECT * FROM orders.",
   "o": [
    "WHERE order_date >= '2025-12-01'",
    "WHERE customer_id = 42",
    "WHERE customer_id = 42 AND order_date >= '2025-12-01'",
    "WHERE customer_id IN (42, 43)"
   ],
   "a": 0,
   "e": "Index nhiều cột sắp theo cột đầu trước, trong cùng một customer_id mới sắp theo order_date, như danh bạ sắp theo họ rồi mới đến tên. Lọc theo cột đầu, hoặc cột đầu rồi cột sau, thì dò được trên index. Chỉ lọc order_date thì các ngày rải rác trong mọi khách, không dò được: type = ALL. Cần lọc riêng theo ngày thì thêm index bắt đầu bằng order_date.",
   "t": "b7",
   "s": 4
  },
  {
   "q": "Bảng user_profile có cột user_id trỏ tới user. Mỗi user chỉ được có tối đa một profile. Ràng buộc nào bảo đảm điều đó?",
   "o": [
    "NOT NULL trên user_profile.user_id",
    "Index thường trên user_profile.user_id",
    "Khoá ngoại từ user_profile.user_id",
    "UNIQUE trên user_profile.user_id"
   ],
   "a": 3,
   "e": "Khoá ngoại chỉ bảo đảm user_id trỏ tới một user có thật, một user vẫn có nhiều profile. UNIQUE trên user_id mới chặn profile thứ hai (lỗi 1062 Duplicate entry), biến quan hệ một-nhiều thành một-một. NOT NULL chỉ bắt buộc có giá trị; index thường không chặn trùng.",
   "t": "b6",
   "s": 7
  },
  {
   "q": "Một task gắn được nhiều nhãn (label), một nhãn dùng cho nhiều task. Lưu quan hệ này thế nào?",
   "o": [
    "Cột label_ids trong task, lưu 1,3,5",
    "Cột task_id trong bảng label",
    "Cột label_id trong bảng task",
    "Bảng task_label (task_id, label_id)"
   ],
   "a": 3,
   "e": "Quan hệ nhiều-nhiều cần bảng trung gian, mỗi dòng là một cặp task, nhãn; khoá chính gồm hai cột để không gắn trùng, hai khoá ngoại trỏ về task và label. Lưu 1,3,5 trong một cột vi phạm 1NF: không đặt được khoá ngoại, không dùng index để tìm. Đặt khoá ngoại ở một bảng thì chỉ thành một-nhiều.",
   "t": "b6",
   "s": 8
  },
  {
   "q": "Mỗi task thuộc đúng một project, một project có nhiều task. Khoá ngoại đặt thế nào?",
   "o": [
    "task.project_id, cho phép NULL",
    "task.project_id, NOT NULL",
    "project.task_id, NOT NULL",
    "Bảng trung gian project_task"
   ],
   "a": 1,
   "e": "Quan hệ một-nhiều: khoá ngoại đặt ở bảng phía nhiều (task), trỏ về bảng phía một (project). \"Thuộc đúng một project\" nên cột phải NOT NULL; cho phép NULL nghĩa là có task không thuộc project nào. Bảng trung gian dành cho quan hệ nhiều-nhiều.",
   "t": "b6",
   "s": 6
  },
  {
   "q": "Định tăng giá 10% cho một sản phẩm nhưng quên WHERE, rồi chạy ROLLBACK ngay. Kết nối để auto-commit như mặc định của DBeaver. Câu SELECT cuối ra bao nhiêu?\n```\nproduct\nid  name      price\n1   Chuột     100000\n2   Bàn phím  200000\n3   Tai nghe  300000\n\nUPDATE product SET price = price * 1.1;\nROLLBACK;\nSELECT SUM(price) FROM product;\n```",
   "o": [
    "600000",
    "610000",
    "660000",
    "Báo lỗi ở ROLLBACK"
   ],
   "a": 2,
   "e": "Ở chế độ auto-commit, mỗi câu lệnh tự COMMIT ngay khi chạy xong, nên UPDATE đã ghi hẳn cả 3 dòng: tổng 660000. ROLLBACK sau đó không còn gì để gỡ và không báo lỗi. Muốn thử rồi gỡ thì mở START TRANSACTION trước (khi đó ra 600000).",
   "t": "b4",
   "s": 7
  },
  {
   "q": "Bảng order_item (order_id, product_id, quantity, product_name) có khoá chính (order_id, product_id). Bảng vi phạm chuẩn nào?",
   "o": [
    "1NF",
    "3NF",
    "Không vi phạm",
    "2NF"
   ],
   "a": 3,
   "e": "product_name chỉ phụ thuộc product_id, tức một phần của khoá chính hai cột: vi phạm 2NF. Hậu quả: đổi tên sản phẩm phải sửa mọi dòng hàng, sửa sót là dữ liệu lệch nhau. Tên sản phẩm để ở bảng product. Giá lúc bán là chuyện khác.",
   "t": "b6",
   "s": 11
  },
  {
   "q": "Muốn lấy người có điểm thấp nhất. Câu sau trả về ai?\n```\nexam\nid  name  score\n1   An    8\n2   Bình  NULL\n3   Chi   9\n4   Dũng  6\n\nSELECT name FROM exam ORDER BY score LIMIT 1;\n```",
   "o": [
    "Dũng",
    "An",
    "Bình",
    "Không trả về dòng nào"
   ],
   "a": 2,
   "e": "MariaDB xếp NULL trước mọi giá trị khi sắp tăng dần (ASC), sau cùng khi giảm dần. Bình chưa có điểm nên đứng đầu. Lấy điểm thấp nhất thì loại NULL trước: WHERE score IS NOT NULL ORDER BY score LIMIT 1 ra Dũng. PostgreSQL làm ngược lại, nên đừng dựa vào chỗ đứng của NULL.",
   "t": "b4",
   "s": 10
  },
  {
   "q": "Câu sau chạy trên bảng order_item của CSDL bán hàng mẫu thì sao?\n```\nSELECT order_id, quantity * unit_price AS thanh_tien\nFROM order_item\nWHERE thanh_tien > 1000000;\n```",
   "o": [
    "Trả các dòng thành tiền trên 1 triệu",
    "Báo lỗi Unknown column",
    "Trả về mọi dòng",
    "Không trả về dòng nào"
   ],
   "a": 1,
   "e": "DB chạy WHERE trước SELECT (thứ tự FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT), nên lúc lọc chưa có tên thanh_tien: lỗi 1054 Unknown column 'thanh_tien' in 'WHERE'. Trong WHERE phải viết lại biểu thức. ORDER BY chạy sau SELECT nên dùng được tên đặt bằng AS.",
   "t": "b4",
   "s": 8
  },
  {
   "q": "EXPLAIN báo Using index ở cột Extra. Nghĩa là gì?",
   "o": [
    "Có dùng index để lọc WHERE",
    "Đủ cột trong index, khỏi đọc bảng",
    "MariaDB gợi ý nên thêm index",
    "Index được tạo tạm cho câu này"
   ],
   "a": 1,
   "e": "Using index là covering index: mọi cột câu lệnh cần đều có sẵn trong index, đọc index là đủ, khỏi đọc dòng của bảng. Ví dụ với index (customer_id, order_date): SELECT order_date WHERE customer_id = 42 ra Using index; thêm total vào SELECT thì vẫn dùng index để lọc nhưng phải đọc thêm dòng, mất Using index. Đây là một lý do để không SELECT *.",
   "t": "b7",
   "s": 6
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nInteger a = 127, b = 127;\nInteger c = 128, d = 128;\nLong id = 128L;\nSystem.out.println((a == b) + \" \" + (c == d) + \" \" + c.equals(d) + \" \" + id.equals(128));\n```",
   "o": [
    "true true true true",
    "true false true true",
    "true false true false",
    "false false true false"
   ],
   "a": 2,
   "e": "Java cache sẵn Integer từ -128 đến 127 nên a, b là cùng object; 128 nằm ngoài cache nên c, d là hai object khác nhau (== false). id.equals(128): 128 được boxing thành Integer, mà Long.equals chỉ true khi tham số cũng là Long. Output thật: true false true false. Viết id.equals(128L) mới ra true.",
   "t": "b1",
   "s": 6
  },
  {
   "q": "Hai phiên chuyển tiền ngược chiều nhau, chạy theo thứ tự sau. Sau câu cuối của phiên B thì sao?\n```\naccount\nid  balance\n1   1000\n2   1000\n\n-- Phiên A\nSTART TRANSACTION;\nUPDATE account SET balance = balance - 100 WHERE id = 1;\n-- Phiên B\nSTART TRANSACTION;\nUPDATE account SET balance = balance - 200 WHERE id = 2;\n-- Phiên A\nUPDATE account SET balance = balance + 100 WHERE id = 2;\n-- Phiên B\nUPDATE account SET balance = balance + 200 WHERE id = 1;\n```",
   "o": [
    "Hai phiên chờ nhau mãi",
    "Một phiên bị huỷ, báo lỗi Deadlock",
    "Cả hai phiên bị ROLLBACK",
    "Phiên B chờ đến khi phiên A COMMIT"
   ],
   "a": 1,
   "e": "A giữ khoá dòng 1 và chờ dòng 2; B giữ khoá dòng 2 và xin dòng 1: vòng chờ. InnoDB phát hiện ngay, chọn một giao dịch để huỷ (ROLLBACK cả giao dịch đó, lỗi 1213), giao dịch còn lại chạy tiếp. Chạy thật: phiên B bị huỷ; A COMMIT thì tài khoản 1 còn 900, tài khoản 2 là 1100. Code phải bắt lỗi deadlock và chạy lại cả giao dịch; tránh bằng cách khoá các dòng theo cùng một thứ tự.",
   "t": "b7",
   "s": 16
  }
 ]
};
