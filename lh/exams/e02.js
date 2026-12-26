window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.exams["e02"] = {
 "title": "Đề 2 · Java core & HTTP/REST",
 "level": "Dễ",
 "minutes": 60,
 "desc": "60 câu mức Dễ, trọng tâm Java core (đọc code đoán output: String, Collection, Optional, Stream, BigDecimal) và HTTP/REST (status code, header, cookie/JWT, CORS), kèm vài câu môi trường, SQL cơ bản, thiết kế CSDL, tối ưu truy vấn và Spring.",
 "qs": [
  {
   "q": "Đoạn code sau in ra gì?\n```java\nString s = \"Programming\";\nSystem.out.print(s.substring(3, 7) + \"|\" + s.indexOf(\"m\") + \"|\");\nSystem.out.println(s.lastIndexOf('m') + \"|\" + s.charAt(s.length() - 1));\n```",
   "o": [
    "gram|7|6|g",
    "ogra|6|7|g",
    "gram|6|7|g",
    "gram|6|7|n"
   ],
   "a": 2,
   "e": "Chỉ số đếm từ 0: P0 r1 o2 g3 r4 a5 m6 m7 i8 n9 g10. substring(3, 7) lấy chỉ số 3..6 là gram; indexOf(\"m\") = 6 (m đầu), lastIndexOf('m') = 7 (m cuối); ký tự cuối là g. Nhầm phổ biến: tưởng substring lấy cả chỉ số cuối (ra ogra/grami).",
   "t": "b1",
   "s": 7
  },
  {
   "q": "Client gọi POST /api/v1/projects để tạo dự án và server trả về:\n```\nHTTP/1.1 201\nLocation: /api/v1/projects/42\nContent-Type: application/json\n```",
   "o": [
    "Server yêu cầu client gửi lại request tới Location như một redirect",
    "Tài nguyên chưa được tạo, Location chỉ nơi xem tiến độ xử lý",
    "Lỗi ở phía client, cần sửa địa chỉ trước khi gọi lại",
    "Tạo thành công; Location là địa chỉ của tài nguyên vừa tạo"
   ],
   "a": 3,
   "e": "201 Created báo đã tạo tài nguyên; header Location chứa URL của tài nguyên mới (/api/v1/projects/42). Chỉ các mã 3xx như 302 mới khiến trình duyệt tự theo Location. 201 thuộc nhóm 2xx nên là thành công.",
   "t": "b3",
   "s": 3
  },
  {
   "q": "Bảng orders(id, customer, amount):\n```\nid  customer  amount\n1   An        100\n2   An        NULL\n3   Bình      50\n4   NULL      70\n```\nCâu lệnh sau trả về gì?\n```sql\nSELECT COUNT(*), COUNT(amount), COUNT(DISTINCT customer), SUM(amount) FROM orders;\n```",
   "o": [
    "4 | 4 | 3 | 220",
    "4 | 3 | 3 | 220",
    "4 | 3 | 2 | 220",
    "3 | 3 | 2 | 220"
   ],
   "a": 2,
   "e": "COUNT(*) đếm cả dòng có NULL: 4. COUNT(amount) bỏ NULL: 3. COUNT(DISTINCT customer) bỏ NULL và trùng, còn An và Bình: 2. SUM bỏ NULL: 100 + 50 + 70 = 220.",
   "t": "b4",
   "s": 14
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nint p = 17, q = 5;\nSystem.out.println(p / q + \" \" + (double) p / q + \" \" + p % q + \" \" + (double) (p / q));\n```",
   "o": [
    "3 3.4 2 3.0",
    "3.4 3.4 2 3.4",
    "3 3 2 3",
    "3 3.4 2 3.4"
   ],
   "a": 0,
   "e": "p / q là chia nguyên: 3. (double) p / q ép p sang double trước rồi chia: 3.4. p % q = 2. (double)(p / q) ép sau khi đã chia nguyên nên là 3.0, không lấy lại phần lẻ. Kết quả in thật: 3 3.4 2 3.0.",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Client gọi DELETE /api/v1/projects/5, xóa thành công và server không có nội dung gì để trả. Mã nào phù hợp nhất?",
   "o": [
    "204 No Content",
    "201 Created",
    "304 Not Modified",
    "404 Not Found"
   ],
   "a": 0,
   "e": "204 là thành công không có body, thường dùng cho DELETE. 201 dành cho tạo mới, 304 dành cho cache với If-None-Match, 404 nghĩa là không có tài nguyên.",
   "t": "b3",
   "s": 3
  },
  {
   "q": "Bạn đã đặt JAVA_HOME trỏ đúng thư mục JDK 21 nhưng mở terminal mới gõ java -version vẫn báo không tìm thấy lệnh. Nguyên nhân hợp lý nhất?",
   "o": [
    "JAVA_HOME chỉ là tên khác của Path, đặt một trong hai là đủ",
    "Gradle chưa được sync lại sau khi đặt biến môi trường trên máy",
    "Path chưa có %JAVA_HOME%\\bin nên hệ điều hành không tìm thấy lệnh java",
    "Chưa chạy javac để sinh file .class nên lệnh java chưa có gì để chạy"
   ],
   "a": 2,
   "e": "JAVA_HOME dùng cho công cụ như Gradle biết JDK ở đâu; còn Path là nơi hệ điều hành tìm lệnh. Hai biến khác nhau nên phải thêm %JAVA_HOME%\\bin vào Path và mở terminal mới để có hiệu lực. Sync Gradle không liên quan tới lệnh java trong terminal.",
   "t": "b2",
   "s": 3
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nSystem.out.println((-7 / 2) + \" \" + (-7 % 2) + \" \" + Math.floorMod(-7, 2));\n```",
   "o": [
    "-4 1 1",
    "-3 1 1",
    "-3 -1 1",
    "-4 -1 -1"
   ],
   "a": 2,
   "e": "Phép chia số nguyên của Java cắt về 0 nên -7 / 2 = -3; phần dư cùng dấu số bị chia nên -7 % 2 = -1 (kiểm tra: -3 * 2 + (-1) = -7). Math.floorMod làm tròn xuống nên cho kết quả không âm 1 với số chia dương. -4 chỉ đúng với Math.floorDiv, không phải toán tử /.",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Frontend gọi GET /api/v1/me, cookie chứa JWT nhưng token đã hết hạn. Mã trả về phù hợp là?",
   "o": [
    "403 Forbidden vì người dùng đang đăng nhập không có quyền",
    "401 Unauthorized, kèm header WWW-Authenticate báo token không hợp lệ",
    "404 Not Found vì hệ thống không tìm thấy người dùng này",
    "400 Bad Request vì request gửi lên bị sai định dạng"
   ],
   "a": 1,
   "e": "401 nghĩa là chưa xác thực: không có token, hết hạn hoặc sai; server thường thêm WWW-Authenticate (ví dụ error=\"invalid_token\"). 403 chỉ dùng khi đã biết bạn là ai nhưng không đủ quyền. Mẹo nhớ: 401 là bạn là ai, 403 là tôi biết bạn nhưng không cho vào.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Bảng customer(id, name) gồm 1 An, 2 Bình, 3 Chi và bảng orders(id, customer_id) gồm (10, 1), (11, 1), (12, 2). Câu lệnh sau cho Chi giá trị cột n bằng bao nhiêu?\n```sql\nSELECT c.name, COUNT(o.id) AS n\nFROM customer c LEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name;\n```",
   "o": [
    "0",
    "1",
    "NULL",
    "Chi không xuất hiện trong kết quả"
   ],
   "a": 0,
   "e": "LEFT JOIN giữ cả Chi (chưa có đơn) với cột o.id là NULL. COUNT(o.id) bỏ NULL nên là 0. Nếu viết COUNT(*) thì dòng của Chi vẫn được đếm thành 1. Đây là mẹo đếm số đơn đúng cho khách chưa mua.",
   "t": "b5",
   "s": 4
  },
  {
   "q": "Thiết kế gắn nhãn cho task: một task có nhiều nhãn, một nhãn dùng cho nhiều task, và cần lưu ai gán và gán lúc nào. Cấu trúc đúng?",
   "o": [
    "Thêm cột label_ids chứa danh sách mã nhãn cách nhau dấu phẩy vào bảng task",
    "Thêm cột task_id vào bảng label và cột assigned_at vào bảng task",
    "Bảng trung gian task_label chỉ chứa label_id vì task_id đã có ở bảng task",
    "Bảng task_label(task_id, label_id, assigned_by, assigned_at), khóa chính ghép (task_id, label_id)"
   ],
   "a": 3,
   "e": "Nhiều nhãn cho một task và ngược lại là quan hệ n-n, bắt buộc có bảng trung gian với hai khóa ngoại; khóa chính ghép chống gán trùng. Thuộc tính của quan hệ (người gán, thời điểm gán) đặt ở bảng trung gian. Cột chứa danh sách vi phạm 1NF.",
   "t": "b6",
   "s": 9
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nBigDecimal d = new BigDecimal(\"2.345\");\nSystem.out.println(d.setScale(2, RoundingMode.HALF_UP) + \" \" + d.setScale(2, RoundingMode.HALF_EVEN));\n```",
   "o": [
    "2.34 2.35",
    "2.35 2.35",
    "2.34 2.34",
    "2.35 2.34"
   ],
   "a": 3,
   "e": "HALF_UP làm tròn lên khi phần bỏ đi từ 5 trở lên nên 2.345 thành 2.35. HALF_EVEN (làm tròn kiểu ngân hàng) với đúng nửa thì chọn số chẵn gần nhất: chữ số cuối 4 đã chẵn nên giữ 2.34. Vì vậy cùng một số nhưng hai RoundingMode có thể cho kết quả khác nhau; setScale không có RoundingMode mà cần làm tròn sẽ ném ArithmeticException.",
   "t": "b1",
   "s": 2
  },
  {
   "q": "Người dùng đăng nhập hợp lệ với vai trò MEMBER gọi DELETE /api/v1/admin/users/3 và token còn hạn. Mã trả về đúng là?",
   "o": [
    "401 Unauthorized",
    "409 Conflict",
    "403 Forbidden",
    "422 Unprocessable Content"
   ],
   "a": 2,
   "e": "Server đã xác thực được người dùng (token đúng) nhưng vai trò MEMBER không có quyền xóa người dùng, nên trả 403. 401 chỉ dùng khi chưa xác thực được. 409 và 422 là lỗi dữ liệu/nghiệp vụ, không liên quan phân quyền.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Bảng sales(region, amt):\n```\nregion  amt\nN       10\nN       20\nS       5\nS       6\nE       40\n```\nCâu lệnh sau trả về bao nhiêu dòng?\n```sql\nSELECT region, SUM(amt) AS s FROM sales\nWHERE amt >= 6\nGROUP BY region\nHAVING SUM(amt) >= 10;\n```",
   "o": [
    "3 dòng: N = 30, S = 11 và E = 40",
    "2 dòng: N = 30 và E = 40",
    "2 dòng: N = 30 và S = 11",
    "1 dòng: E = 40"
   ],
   "a": 1,
   "e": "WHERE chạy trước GROUP BY: bỏ dòng S 5, còn N 10, N 20, S 6, E 40. Gom nhóm được N = 30, S = 6, E = 40. HAVING giữ nhóm có tổng >= 10: loại S (6). Kết quả N = 30 và E = 40. Nếu hiểu nhầm WHERE không lọc thì S = 11 sẽ lọt vào.",
   "t": "b4",
   "s": 15
  },
  {
   "q": "Đoạn code sau chạy ra sao?\n```java\nBigDecimal x = BigDecimal.ONE.divide(new BigDecimal(\"3\"));\nSystem.out.println(x);\n```",
   "o": [
    "In 0.33 vì BigDecimal tự động làm tròn còn 2 chữ số thập phân",
    "Ném ArithmeticException vì kết quả vô hạn mà chưa chỉ định RoundingMode",
    "In 0.3333333333 theo độ chính xác mặc định của BigDecimal",
    "In 0.3 vì scale kết quả lấy theo scale của số bị chia"
   ],
   "a": 1,
   "e": "BigDecimal.divide với một tham số yêu cầu kết quả chính xác; 1/3 không kết thúc nên ném ArithmeticException (Non-terminating decimal expansion). Phải ghi rõ, ví dụ divide(new BigDecimal(\"3\"), 2, RoundingMode.HALF_UP) mới ra 0.33.",
   "t": "b1",
   "s": 2
  },
  {
   "q": "Một @Service singleton có trường private User current; được gán trong mỗi request rồi dùng ở các bước sau. Khi hai request chạy đồng thời xảy ra điều gì và cách sửa đúng?",
   "o": [
    "Mỗi request có bản trường riêng nên an toàn, chỉ cần khai báo thêm final cho trường",
    "Request này ghi đè dữ liệu của request kia vì singleton dùng chung; truyền bằng tham số hoặc biến cục bộ",
    "Spring tự đồng bộ truy cập trường của singleton nên không cần sửa gì cả",
    "Đổi annotation sang @Repository là hết lỗi vì scope của bean được đổi theo"
   ],
   "a": 1,
   "e": "Scope singleton nghĩa là chỉ một instance dùng chung cho mọi request, nên trường lưu dữ liệu riêng từng request bị ghi đè (lỗi thread-safety). Sửa bằng truyền dữ liệu qua tham số hoặc biến cục bộ; @Repository không đổi scope.",
   "t": "sp",
   "s": 7
  },
  {
   "q": "POST /api/v1/projects với body JSON hợp lệ, đủ trường, nhưng mã dự án PRJ-01 đã tồn tại (cột UNIQUE). Mã trả về thích hợp nhất?",
   "o": [
    "400 Bad Request",
    "415 Unsupported Media Type",
    "304 Not Modified",
    "409 Conflict"
   ],
   "a": 3,
   "e": "Dữ liệu đúng định dạng nhưng xung đột với trạng thái hiện có (trùng mã) nên dùng 409. 400 dành cho sai dạng như JSON hỏng hay thiếu trường. 415 là sai kiểu nội dung gửi lên, 304 liên quan cache.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Bảng orders có INDEX (customer_id, status, created_at). Truy vấn nào dưới đây KHÔNG tận dụng được index này theo quy tắc tiền tố trái?",
   "o": [
    "WHERE customer_id = 7",
    "WHERE status = 'PAID' AND created_at >= '2026-01-01'",
    "WHERE customer_id = 7 AND status = 'PAID'",
    "WHERE customer_id = 7 AND status = 'PAID' AND created_at >= '2026-01-01'"
   ],
   "a": 1,
   "e": "Composite index sắp theo cột đầu rồi mới tới các cột sau, nên truy vấn phải bắt đầu từ cột đầu customer_id. Truy vấn bỏ qua customer_id thì không dùng được index. Ba truy vấn còn lại đều dùng tiền tố trái (1, 2, 3 cột).",
   "t": "b7",
   "s": 4
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nLong a = 127L;\nSystem.out.println(a.equals(127) + \" \" + a.equals(127L) + \" \" + (a == 127));\n```",
   "o": [
    "false true true",
    "true true true",
    "false true false",
    "true false true"
   ],
   "a": 0,
   "e": "a.equals(127) autobox 127 thành Integer, mà Long.equals chỉ true khi đối số cũng là Long nên false. a.equals(127L) là Long cùng giá trị nên true. a == 127 so sánh Long với int: a được unbox rồi so sánh số học nên true. Với wrapper khác kiểu, equals luôn false dù giá trị bằng nhau.",
   "t": "b1",
   "s": 6
  },
  {
   "q": "Máy bạn cài cả JDK 8 và JDK 21, trong Path hai đường dẫn bin đều có, nhưng java -version báo 1.8. Cách xử lý đúng?",
   "o": [
    "Xóa biến JAVA_HOME vì chỉ Path mới quyết định lệnh",
    "Chạy gradlew clean để Gradle chọn lại JDK mặc định",
    "Đổi tên file java.exe trong thư mục bin của JDK 8",
    "Đưa mục JDK 21 lên trên JDK 8 trong Path rồi mở terminal mới"
   ],
   "a": 3,
   "e": "Trong Path thứ tự quan trọng: mục đứng trước thắng. JDK 8 đứng trước nên lệnh java lấy bản 8. Đưa JDK 21 lên trước (Move Up) và mở terminal mới. Xóa JAVA_HOME hay clean không đổi thứ tự tìm lệnh.",
   "t": "b2",
   "s": 3
  },
  {
   "q": "POST /api/v1/projects với body JSON đúng cú pháp, đủ trường, nhưng endDate (2026-01-01) sớm hơn startDate (2026-03-01). Mã trả về phù hợp nhất?",
   "o": [
    "400 Bad Request",
    "409 Conflict",
    "422 Unprocessable Content",
    "405 Method Not Allowed"
   ],
   "a": 2,
   "e": "Request đúng định dạng nhưng vi phạm quy tắc nghiệp vụ (ngày kết thúc trước ngày bắt đầu) nên là 422. 400 dành cho lỗi định dạng, 409 cho xung đột với dữ liệu hiện có. 405 chỉ khi method không được hỗ trợ.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nint x = Integer.MAX_VALUE;\nx = x + 1;\nSystem.out.println(x);\n```",
   "o": [
    "2147483648",
    "Ném ArithmeticException: integer overflow",
    "-2147483648, không có lỗi nào được ném",
    "Lỗi biên dịch vì vượt kiểu int"
   ],
   "a": 2,
   "e": "int tràn âm thầm: cộng 1 vào giá trị lớn nhất quay vòng sang giá trị nhỏ nhất -2147483648. Muốn bắt lỗi tràn phải dùng Math.addExact(x, 1), khi đó mới ném ArithmeticException. Trình biên dịch không báo lỗi vì x là biến, không phải hằng.",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Bảng product có 10 dòng với id từ 1 đến 10. Cần lấy trang 3 với kích thước trang 4, sắp theo id. Câu lệnh sau trả về những id nào?\n```sql\nSELECT id FROM product ORDER BY id LIMIT 4 OFFSET 8;\n```",
   "o": [
    "8, 9, 10 và 11",
    "7, 8, 9 và 10",
    "9 và 10",
    "Không dòng nào"
   ],
   "a": 2,
   "e": "OFFSET (trang - 1) * kích thước = (3 - 1) * 4 = 8 nghĩa là bỏ 8 dòng đầu, rồi lấy tối đa 4 dòng; chỉ còn id 9 và 10. LIMIT không làm lỗi khi thiếu dòng, chỉ trả những gì có. Luôn kèm ORDER BY để trang ổn định.",
   "t": "b4",
   "s": 10
  },
  {
   "q": "Client gửi POST /api/v1/projects với body:\n```\n{\"name\": \"Alpha\",\n```\nMã trả về phù hợp nhất?",
   "o": [
    "422 vì body sai quy tắc nghiệp vụ",
    "409 vì dữ liệu xung đột với bản có sẵn",
    "400 Bad Request vì JSON bị hỏng, thiếu dấu đóng",
    "201 vì trường name đã có sẵn giá trị"
   ],
   "a": 2,
   "e": "Body không phải JSON hợp lệ nên server không đọc được request: lỗi sai định dạng, trả 400. 422 chỉ dùng khi đã đọc được dữ liệu đúng định dạng nhưng sai nghiệp vụ. Kèm theo thường có ProblemDetail (application/problem+json) và requestId để tra log.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Cho phương thức log và đoạn code sau. Đoạn code in ra gì?\n```java\nstatic String log(String s) { System.out.print(\"[\" + s + \"]\"); return s; }\n\nOptional<String> o = Optional.of(\"x\");\nSystem.out.println(o.orElse(log(\"A\")) + o.orElseGet(() -> log(\"B\")));\n```",
   "o": [
    "xx",
    "[A][B]xx",
    "[B]xx",
    "[A]xx"
   ],
   "a": 3,
   "e": "orElse nhận giá trị đã tính sẵn, nên log(\"A\") luôn chạy dù Optional có giá trị: in [A]. orElseGet nhận supplier, chỉ chạy khi rỗng nên log(\"B\") không chạy. Cuối cùng in xx. Tính giá trị mặc định tốn kém thì dùng orElseGet.",
   "t": "b1",
   "s": 5
  },
  {
   "q": "Dự án hiện có version = 5 trên server (ETag \"5\"). Client gửi:\n```\nPUT /api/v1/projects/9\nIf-Match: \"3\"\nContent-Type: application/json\n```\nServer trả về mã nào?",
   "o": [
    "428 Precondition Required",
    "412 Precondition Failed",
    "304 Not Modified",
    "201 Created"
   ],
   "a": 1,
   "e": "If-Match chứa ETag cũ \"3\" nhưng bản hiện tại là \"5\", nghĩa là dữ liệu đã bị người khác sửa, điều kiện không còn đúng nên 412. 428 dùng khi client không gửi If-Match mà server bắt buộc. Cơ chế này chống ghi đè mất dữ liệu (optimistic locking).",
   "t": "b3",
   "s": 8
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nstatic String load() { System.out.print(\"L \"); return \"db\"; }\n\nOptional<String> o = Optional.of(\"cache\");\nSystem.out.println(o.orElse(load()));\n```",
   "o": [
    "L cache",
    "cache",
    "L db",
    "db"
   ],
   "a": 0,
   "e": "Đối số của orElse là biểu thức thường nên load() luôn được gọi (in \"L \") dù Optional đã có giá trị; kết quả vẫn là \"cache\". Muốn chỉ gọi khi rỗng phải dùng orElseGet(() -> load()). Đó là lý do với việc tốn kém (truy vấn DB) nên dùng orElseGet.",
   "t": "b1",
   "s": 5
  },
  {
   "q": "Một API trả số dư tài khoản của người dùng. Yêu cầu: trình duyệt và proxy không được giữ bất kỳ bản sao nào của phản hồi này. Header nào đáp ứng?",
   "o": [
    "Cache-Control: no-store, cấm lưu phản hồi ở mọi nơi",
    "Cache-Control: no-cache, cấm lưu bản sao vào bộ nhớ đệm",
    "Cache-Control: private, chỉ proxy dùng chung không được lưu",
    "ETag kèm If-None-Match, để client luôn hỏi lại server"
   ],
   "a": 0,
   "e": "no-store là chỉ thị cấm lưu phản hồi, dùng cho dữ liệu nhạy cảm. Tên no-cache dễ gây hiểu nhầm: phản hồi vẫn được lưu nhưng phải hỏi lại server trước khi dùng. private vẫn cho trình duyệt của người dùng lưu, còn ETag/If-None-Match chính là cơ chế cache hợp lệ (304).",
   "t": "b3",
   "s": 6
  },
  {
   "q": "Đoạn code sau cho kết quả nào?\n```java\nList<Integer> a = List.of(1, 2);\nList<Integer> b = new ArrayList<>(a);\nb.add(3);\nSystem.out.println(a + \" \" + b);\na.add(4);\n```",
   "o": [
    "In [1, 2] [1, 2, 3] rồi ném UnsupportedOperationException ở a.add(4)",
    "In [1, 2, 3] [1, 2, 3] rồi a.add(4) chạy bình thường",
    "Ném UnsupportedOperationException ngay ở b.add(3), không in gì",
    "In [1, 2] [1, 2, 3] rồi a.add(4) thành công, a thành [1, 2, 4]"
   ],
   "a": 0,
   "e": "List.of trả về list bất biến: thêm/sửa/xóa đều ném UnsupportedOperationException. new ArrayList<>(a) là bản sao phòng thủ, có thể sửa tự do mà không ảnh hưởng a. Vì vậy dòng println in [1, 2] [1, 2, 3], đến a.add(4) mới lỗi.",
   "t": "b1",
   "s": 10
  },
  {
   "q": "Đồng đội dùng lệnh gradle build còn bạn dùng gradlew build, hai người ra kết quả khác nhau do lệch phiên bản Gradle. Điều nào đúng?",
   "o": [
    "gradlew là bản cài sẵn trên máy, còn gradle mới là wrapper đi kèm dự án",
    "Cả hai luôn dùng cùng phiên bản vì đều đọc chung file build.gradle.kts của dự án",
    "gradlew tải đúng phiên bản ghi trong gradle-wrapper.properties, còn gradle là bản cài sẵn nên có thể lệch",
    "gradlew chỉ chạy được bên trong IntelliJ, còn gradle chạy được ngoài terminal"
   ],
   "a": 2,
   "e": "Wrapper (gradlew) đọc distributionUrl trong gradle/wrapper/gradle-wrapper.properties và tải đúng phiên bản dự án chọn, nên mọi thành viên đồng nhất. Lệnh gradle dùng bản cài cục bộ nên có thể khác. Cần chạy wrapper từ thư mục có settings.gradle.kts.",
   "t": "b2",
   "s": 10
  },
  {
   "q": "Bảng users có cột email VARCHAR(100) NOT NULL UNIQUE, đang rỗng. Chạy lần lượt ba lệnh (auto-commit bật):\n```sql\nINSERT INTO users(email, name) VALUES ('a@x.vn', 'An');\nINSERT INTO users(email, name) VALUES ('a@x.vn', 'Bình');\nSELECT COUNT(*) FROM users;\n```\nKết quả?",
   "o": [
    "Cả hai INSERT thành công, SELECT trả về 2 dòng email trùng nhau",
    "INSERT thứ hai báo lỗi 1048 NOT NULL, SELECT trả về 0",
    "INSERT thứ hai báo lỗi 1062 Duplicate entry; SELECT trả về 1",
    "INSERT thứ nhất cũng bị hoàn tác nên SELECT trả về 0"
   ],
   "a": 2,
   "e": "Trùng giá trị cột UNIQUE gây lỗi 1062 Duplicate entry. Lỗi chỉ làm hỏng lệnh thứ hai; lệnh đầu đã tự COMMIT nhờ auto-commit nên vẫn còn 1 dòng. Lỗi 1048 là thiếu giá trị cho cột NOT NULL.",
   "t": "b4",
   "s": 4
  },
  {
   "q": "Bảng score(name, pt): An 90, Bình 80, Chi 80, Dũng 70. Với Dũng, giá trị RANK(), DENSE_RANK() và ROW_NUMBER() theo ORDER BY pt DESC (thứ tự giữa Bình và Chi có thể đổi) lần lượt là?",
   "o": [
    "3, 3, 4",
    "4, 3, 4",
    "4, 4, 3",
    "3, 4, 4"
   ],
   "a": 1,
   "e": "Điểm 90, 80, 80, 70: RANK cùng hạng khi bằng nhau rồi nhảy số nên 1, 2, 2, 4; DENSE_RANK không nhảy 1, 2, 2, 3; ROW_NUMBER luôn khác nhau 1, 2, 3, 4. Với Dũng ra 4, 3, 4.",
   "t": "b5",
   "s": 13
  },
  {
   "q": "Bảng comment có cột author_id là khóa ngoại tới users(id). Yêu cầu: khi xóa người dùng, giữ lại bình luận và để author_id thành NULL. Hành vi nào?",
   "o": [
    "ON DELETE SET NULL, cột author_id phải cho phép NULL",
    "ON DELETE CASCADE, xóa luôn các bình luận của người đó",
    "ON DELETE RESTRICT, từ chối xóa người dùng còn bình luận",
    "ON UPDATE CASCADE, tự sửa khóa ngoại khi khóa chính đổi"
   ],
   "a": 0,
   "e": "SET NULL đặt khóa ngoại ở dòng con thành NULL khi dòng cha bị xóa, nên cột phải cho NULL. CASCADE xóa luôn bình luận, RESTRICT từ chối xóa người dùng còn bình luận, ON UPDATE CASCADE liên quan tới việc sửa khóa chính chứ không phải xóa.",
   "t": "b6",
   "s": 5
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nList<Integer> l = new ArrayList<>(List.of(10, 20, 30));\nl.remove(1);\nSystem.out.print(l + \" \");\nl.remove(Integer.valueOf(10));\nSystem.out.println(l);\n```",
   "o": [
    "[20, 30] [30]",
    "[10, 30] [20, 30]",
    "[10, 30] [30]",
    "[10, 20] [20]"
   ],
   "a": 2,
   "e": "remove(1) với int là xóa theo chỉ số: bỏ phần tử ở vị trí 1 (giá trị 20) còn [10, 30]. remove(Integer.valueOf(10)) là xóa theo đối tượng: bỏ giá trị 10 còn [30]. Hai overload của remove rất dễ nhầm khi list kiểu Integer.",
   "t": "b1",
   "s": 10
  },
  {
   "q": "API chưa hỗ trợ PATCH cho /api/v1/projects/1 (chỉ có GET, PUT, DELETE). Client gửi PATCH. Phản hồi hợp lý nhất?",
   "o": [
    "404 Not Found vì đường dẫn không tồn tại trên máy chủ",
    "405 Method Not Allowed, kèm header Allow: GET, PUT, DELETE",
    "400 Bad Request, kèm header Accept liệt kê các kiểu hợp lệ",
    "403 Forbidden, kèm header Location chỉ nơi cần xin quyền"
   ],
   "a": 1,
   "e": "Đường dẫn có tồn tại nhưng method không được hỗ trợ nên là 405; header Allow liệt kê các method được phép. 404 là không có tài nguyên, 403 là thiếu quyền, không phải do method.",
   "t": "b3",
   "s": 2
  },
  {
   "q": "Đoạn code sau chạy ra sao?\n```java\nList<Integer> l = new ArrayList<>(List.of(1, 2, 3, 4));\nfor (Integer n : l) {\n    if (n == 2) l.remove(n);\n}\nSystem.out.println(l);\n```",
   "o": [
    "Ném ConcurrentModificationException, dòng println không được chạy",
    "Chạy xong và in [1, 3, 4] vì phần tử 2 đã bị xóa",
    "In [1, 2, 3, 4] vì remove không có tác dụng trong for-each",
    "Chạy xong và in [1, 3] vì vòng lặp xóa cả phần tử 3"
   ],
   "a": 0,
   "e": "Sửa list khi đang duyệt bằng for-each (iterator ngầm) làm modCount lệch, lần next() kế tiếp ném ConcurrentModificationException. Cách đúng: l.removeIf(n -> n == 2) hoặc dùng Iterator.remove().",
   "t": "b1",
   "s": 10
  },
  {
   "q": "Client gửi POST /api/v1/projects với Content-Type: text/plain và body là một chuỗi văn bản, trong khi API chỉ nhận application/json. Mã trả về?",
   "o": [
    "406 Not Acceptable vì client không muốn nhận JSON",
    "422 Unprocessable Content",
    "405 Method Not Allowed",
    "415 Unsupported Media Type"
   ],
   "a": 3,
   "e": "Content-Type mô tả định dạng body client gửi đi; server không hỗ trợ kiểu text/plain nên trả 415. Header Accept mới là kiểu client muốn nhận về. 405 là sai method, 422 là sai nghiệp vụ.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Cho hai lớp dưới đây (lớp Box không override equals/hashCode). Đoạn code in ra gì?\n```java\nclass Box { int x; Box(int x) { this.x = x; } }\nrecord Pt(int x, int y) { }\n\nSet<Box> s1 = new HashSet<>();\ns1.add(new Box(1)); s1.add(new Box(1));\nSet<Pt> s2 = new HashSet<>();\ns2.add(new Pt(1, 2)); s2.add(new Pt(1, 2));\nSystem.out.println(s1.size() + \" \" + s2.size());\n```",
   "o": [
    "1 1",
    "2 2",
    "2 1",
    "1 2"
   ],
   "a": 2,
   "e": "Box dùng equals/hashCode mặc định theo tham chiếu nên hai đối tượng khác nhau, set có 2 phần tử. record tự sinh equals/hashCode theo giá trị các thành phần nên hai Pt(1, 2) là một, set có 1 phần tử.",
   "t": "b1",
   "s": 6
  },
  {
   "q": "Một nút Thanh toán bị người dùng bấm hai lần và request bị gửi lặp lại. Method HTTP nào có thể tạo ra hai bản ghi riêng biệt?",
   "o": [
    "PUT, vì mỗi lần gọi đều tạo ra một phiên bản mới",
    "DELETE, vì mỗi lần gọi xóa thêm một bản ghi khác",
    "GET, vì mỗi lần gọi ghi thêm một bản ghi vào dữ liệu",
    "POST, vì không idempotent: mỗi lần gọi có thể tạo tài nguyên mới"
   ],
   "a": 3,
   "e": "GET, PUT, DELETE là idempotent: gọi nhiều lần cho cùng kết quả cuối cùng (PUT thay thế toàn bộ, DELETE xóa một lần là đủ). POST tạo mới nên gọi hai lần có thể sinh hai bản ghi, vì vậy cần cơ chế chống gửi lặp.",
   "t": "b3",
   "s": 2
  },
  {
   "q": "Bảng emp(id, salary):\n```\nid  salary\n1   1000\n2   2000\n3   NULL\n```\nSau khi chạy câu lệnh dưới đây (auto-commit bật), SELECT SUM(salary), COUNT(salary) FROM emp trả về gì?\n```sql\nUPDATE emp SET salary = salary + 100;\n```",
   "o": [
    "3300 và 3",
    "3200 và 2",
    "3200 và 3",
    "3100 và 2"
   ],
   "a": 1,
   "e": "Không có WHERE nên UPDATE tác động mọi dòng. 1000 thành 1100, 2000 thành 2100, còn NULL + 100 vẫn là NULL. SUM = 3200, COUNT(salary) bỏ NULL nên là 2. Luôn có WHERE khi UPDATE/DELETE nếu không muốn ảnh hưởng cả bảng.",
   "t": "b4",
   "s": 5
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nTreeSet<String> ts = new TreeSet<>(Comparator.comparing(String::length));\nts.addAll(List.of(\"bb\", \"a\", \"cc\", \"ddd\"));\nSystem.out.println(ts);\n```",
   "o": [
    "[a, bb, cc, ddd]",
    "[a, bb, ddd]",
    "[a, cc, ddd]",
    "[bb, cc, a, ddd]"
   ],
   "a": 1,
   "e": "TreeSet coi hai phần tử là trùng khi comparator trả 0, không dùng equals. \"bb\" và \"cc\" cùng độ dài nên cái thêm sau (cc) bị coi là trùng và bị bỏ. Kết quả sắp theo độ dài: [a, bb, ddd]. List.of giữ thứ tự thêm nên bb vào trước cc.",
   "t": "b1",
   "s": 8
  },
  {
   "q": "Sau khi đăng nhập, server trả Set-Cookie: training_at=eyJ...; Path=/; Max-Age=900; HttpOnly; SameSite=Lax. Trên trang web, JavaScript chạy console.log(document.cookie). Điều nào đúng?",
   "o": [
    "Thấy training_at, vì mọi cookie đều đọc được bằng JavaScript trên cùng trang",
    "Không thấy giá trị training_at, nhưng trình duyệt vẫn tự gửi cookie này trong request phù hợp",
    "Không thấy gì và trình duyệt cũng không đính cookie này vào request nào",
    "Thấy training_at nhưng chỉ khi trang chạy bằng HTTP chứ không phải HTTPS"
   ],
   "a": 1,
   "e": "HttpOnly cấm JavaScript đọc cookie, nhờ vậy mã XSS không đánh cắp được token. Nó không ngăn trình duyệt đính cookie vào request. Đó cũng là lý do không nên lưu token trong localStorage, nơi JS đọc được.",
   "t": "b3",
   "s": 9
  },
  {
   "q": "Chạy gradlew build lần hai không sửa gì, kết quả ghi: BUILD SUCCESSFUL, 7 actionable tasks: 0 executed, 7 up-to-date. Ý nghĩa?",
   "o": [
    "Có 7 task bị lỗi nhưng build vẫn tiếp tục chạy phần còn lại",
    "Gradle không làm gì vì chưa tải được các thư viện cần thiết",
    "Đầu vào các task không đổi nên Gradle bỏ qua, build vẫn thành công",
    "Cả 7 task đã được chạy lại từ đầu và đều thành công"
   ],
   "a": 2,
   "e": "up-to-date nghĩa là task đã chạy trước đó và đầu vào/đầu ra không đổi, Gradle bỏ qua để nhanh hơn. Đây là kết quả bình thường, không phải lỗi. Sửa mã nguồn thì task liên quan sẽ chuyển sang executed.",
   "t": "b2",
   "s": 11
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nvar r = Stream.of(1, 2, 3, 4, 5, 6, 7)\n        .collect(Collectors.partitioningBy(n -> n % 3 == 0, Collectors.counting()));\nSystem.out.println(r);\n```",
   "o": [
    "{false=5, true=2}",
    "{false=2, true=5}",
    "{false=[1, 2, 4, 5, 7], true=[3, 6]}",
    "{true=2}"
   ],
   "a": 0,
   "e": "partitioningBy luôn trả Map có đủ hai khóa false và true, theo thứ tự false trước. Chia hết cho 3 chỉ có 3 và 6 nên true=2, còn 5 số còn lại thuộc false=5. Nếu không truyền Collectors.counting() thì mỗi khóa là một List các phần tử (đáp án thứ ba).",
   "t": "b1",
   "s": 13
  },
  {
   "q": "Có hai bean EmailNotifier và SmsNotifier cùng implement Notifier. Lớp OrderService nhận Notifier qua constructor, không có @Primary hay @Qualifier. Điều gì xảy ra khi ứng dụng khởi động?",
   "o": [
    "Spring tự chọn bean có tên đứng đầu theo thứ tự bảng chữ cái",
    "Spring tiêm cả hai bean vào cùng một tham số của constructor",
    "Ứng dụng khởi động bình thường và gán null cho tham số notifier",
    "Báo lỗi NoUniqueBeanDefinitionException; sửa bằng @Primary hoặc @Qualifier"
   ],
   "a": 3,
   "e": "Chỉ có một bean phù hợp thì Spring tự chọn; có nhiều bean cùng kiểu mà không chỉ rõ thì khởi động thất bại với NoUniqueBeanDefinitionException. @Primary đặt bean ưu tiên mặc định, @Qualifier chọn đích danh (được xét trước @Primary).",
   "t": "sp",
   "s": 6
  },
  {
   "q": "Khi đăng xuất, server trả hai header:\n```\nSet-Cookie: training_at=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax\nSet-Cookie: training_rt=; Path=/auth; Max-Age=0; HttpOnly; SameSite=Strict\n```\nÝ nghĩa của Max-Age=0 là gì?",
   "o": [
    "Cookie vẫn còn nhưng chỉ dùng được đúng một lần rồi bị bỏ",
    "Cookie được gia hạn thêm 0 giây so với thời hạn trước đó",
    "Yêu cầu trình duyệt xóa ngay hai cookie này nên request sau không gửi chúng",
    "Cookie chuyển sang chế độ chỉ được gửi qua kết nối HTTPS"
   ],
   "a": 2,
   "e": "Max-Age cho biết thời gian sống tính bằng giây; 0 nghĩa là hết hạn ngay nên trình duyệt xóa cookie. Phải trùng Path với lúc cấp (/ và /auth). Việc thu hồi refresh token phía server vẫn cần làm riêng.",
   "t": "b3",
   "s": 9
  },
  {
   "q": "Cột created_at đã có index. Câu nào viết lại truy vấn WHERE YEAR(created_at) = 2026 để dùng được index?",
   "o": [
    "WHERE CAST(created_at AS CHAR) LIKE '2026%'",
    "WHERE created_at LIKE '%2026' OR created_at LIKE '2026%'",
    "WHERE YEAR(created_at) + 0 = 2026 AND created_at IS NOT NULL",
    "WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'"
   ],
   "a": 3,
   "e": "Bọc hàm lên cột (YEAR, CAST, ...) làm index mất tác dụng. Nguyên tắc: giữ nguyên cột ở một vế và đưa phép biến đổi sang vế giá trị, ví dụ điều kiện khoảng. LIKE với ký tự đại diện đứng đầu cũng không dùng được B-tree vì không biết ký tự đầu.",
   "t": "b7",
   "s": 9
  },
  {
   "q": "Đoạn code sau chạy ra sao?\n```java\nStream<Integer> st = Stream.of(1, 2, 3);\nlong c1 = st.filter(n -> n > 1).count();\nlong c2 = st.count();\nSystem.out.println(c1 + \" \" + c2);\n```",
   "o": [
    "Dòng tính c2 ném IllegalStateException nên không in gì",
    "Chạy xong và in 2 3 vì mỗi count() tạo stream mới",
    "Chạy xong và in 2 0 vì stream đã được dùng hết",
    "Lỗi biên dịch vì stream chỉ được dùng một lần"
   ],
   "a": 0,
   "e": "Stream chỉ tiêu thụ được một lần. Sau thao tác kết thúc count() ở dòng 2, stream đã đóng; gọi lại ở dòng 3 ném IllegalStateException (stream has already been operated upon or closed) ở lúc chạy, không phải lúc biên dịch. Cần dùng lại thì tạo stream mới từ nguồn.",
   "t": "b1",
   "s": 14
  },
  {
   "q": "Bảng score(student, point):\n```\nstudent  point\nAn       8\nBình     NULL\nChi      5\n```\nCâu lệnh sau trả về gì?\n```sql\nSELECT SUM(COALESCE(point, 0) + 1) FROM score;\n```",
   "o": [
    "15",
    "16",
    "17",
    "14"
   ],
   "a": 1,
   "e": "COALESCE(point, 0) đổi NULL của Bình thành 0 trước khi cộng: An 8 + 1 = 9, Bình 0 + 1 = 1, Chi 5 + 1 = 6; tổng 16. Nếu bỏ COALESCE thì point + 1 của Bình là NULL và bị SUM bỏ qua, ra 15.",
   "t": "b4",
   "s": 13
  },
  {
   "q": "Trang web chạy ở https://app.example.com. Trong các địa chỉ API sau, có bao nhiêu địa chỉ CÙNG origin với trang?\n```\n1) https://app.example.com/api/v1/me\n2) http://app.example.com/api/v1/me\n3) https://api.example.com/v1/me\n4) https://app.example.com:8443/api\n5) https://app.example.com/login?x=1\n```",
   "o": [
    "2 (địa chỉ 1 và 5)",
    "1 (chỉ địa chỉ 1)",
    "3 (địa chỉ 1, 2 và 5)",
    "4 (loại địa chỉ 3 thôi)"
   ],
   "a": 0,
   "e": "Origin = scheme + host + port. Địa chỉ 2 khác scheme (http), 3 khác host (api.), 4 khác port (8443). Chỉ 1 và 5 trùng cả ba thành phần; đường dẫn và query không tính vào origin.",
   "t": "b3",
   "s": 12
  },
  {
   "q": "Giả sử P và R được khai báo ở mức class. Đoạn code sau in ra gì?\n```java\nclass P { int v; P(int v) { this.v = v; } }\nrecord R(int v) { }\n\nSystem.out.println(new P(1).equals(new P(1)) + \" \" + new R(1).equals(new R(1)) + \" \" + Objects.equals(null, \"x\"));\n```",
   "o": [
    "false true false",
    "true true false",
    "false true true",
    "true false false"
   ],
   "a": 0,
   "e": "Class thường không ghi đè equals nên dùng equals của Object, so sánh tham chiếu: hai đối tượng new khác nhau cho false. Record tự sinh equals theo các thành phần nên R(1) equals R(1) là true. Objects.equals(null, \"x\") không ném lỗi và trả false vì chỉ một bên null.",
   "t": "b1",
   "s": 6
  },
  {
   "q": "customer có id 1, 2, 3. orders(customer_id, status): (1, PAID), (1, NEW), (2, NEW). Câu lệnh sau trả về bao nhiêu?\n```sql\nSELECT COUNT(*)\nFROM customer c LEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'PAID';\n```",
   "o": [
    "3",
    "1",
    "4",
    "2"
   ],
   "a": 1,
   "e": "LEFT JOIN trước cho 4 dòng (An 2 dòng, Bình 1, Chi với NULL). WHERE o.status = 'PAID' lọc sau đó nên chỉ còn dòng (An, PAID); dòng NULL của Chi bị loại, ra 1. Đặt điều kiện lọc bảng phải ở WHERE làm LEFT JOIN thành INNER. Chuyển điều kiện vào ON thì mới giữ cả ba khách.",
   "t": "b5",
   "s": 4
  },
  {
   "q": "Bảng order_item(order_id, product_id, product_name, qty) có khóa chính (order_id, product_id), và product_name chỉ phụ thuộc product_id. Bảng đang vi phạm dạng chuẩn nào?",
   "o": [
    "1NF, vì bảng có cột product_name không phải khóa",
    "3NF, vì qty phụ thuộc bắc cầu vào product_name",
    "Không vi phạm dạng chuẩn nào vì khóa chính đã có hai cột",
    "2NF, vì product_name chỉ phụ thuộc một phần vào khóa ghép"
   ],
   "a": 3,
   "e": "2NF cấm cột không khóa phụ thuộc một phần vào khóa ghép: product_name chỉ cần product_id. Cách sửa: tách bảng product(product_id, product_name) và giữ order_item chỉ có khóa và qty. 3NF nói về phụ thuộc bắc cầu giữa các cột không khóa.",
   "t": "b6",
   "s": 11
  },
  {
   "q": "Frontend ở http://localhost:4200 gọi API ở http://localhost:8080. Console trình duyệt báo bị chặn bởi CORS, nhưng gọi bằng Postman cùng URL lại nhận 200. Nguyên nhân?",
   "o": [
    "Mạng bị chặn nên request không bao giờ tới được máy chủ API",
    "Postman dùng bộ nhớ đệm cũ nên mới nhận được kết quả 200",
    "Cài extension Allow CORS trên trình duyệt là hết lỗi cho mọi người dùng",
    "API chưa trả Access-Control-Allow-Origin cho origin của trang nên trình duyệt chặn"
   ],
   "a": 3,
   "e": "CORS là chính sách của trình duyệt: hai cổng khác nhau là hai origin khác nhau, server phải cho phép origin của giao diện (có thể có preflight OPTIONS). Postman không áp dụng chính sách này. Extension chỉ che lỗi trên máy bạn, không sửa cấu hình thật.",
   "t": "b3",
   "s": 12
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nString s = \"  ab\\t\";\nSystem.out.println(s.trim().length() + \" \" + s.isBlank() + \" \" + \"ab\".compareTo(\"abc\"));\n```",
   "o": [
    "2 false 1",
    "5 false -1",
    "2 true -1",
    "2 false -1"
   ],
   "a": 3,
   "e": "trim() cắt các ký tự khoảng trắng đầu cuối kể cả tab nên còn \"ab\" dài 2 (chuỗi gốc dài 5). isBlank() chỉ true khi toàn khoảng trắng; ở đây còn chữ nên false. compareTo khi một chuỗi là tiền tố của chuỗi kia trả hiệu độ dài: 2 - 3 = -1.",
   "t": "b1",
   "s": 7
  },
  {
   "q": "Phát biểu nào về biên dịch và chạy chương trình Java là ĐÚNG?",
   "o": [
    "javac biên dịch Main.java thành bytecode Main.class; java chạy bytecode đó trên JVM",
    "java biên dịch file .java thành .class, còn javac dùng để chạy file .class",
    "Lỗi Could not find or load main class luôn xuất phát từ việc thiếu JAVA_HOME",
    "Program arguments là các tham số được truyền cho javac khi biên dịch"
   ],
   "a": 0,
   "e": "javac là trình biên dịch tạo bytecode .class, java khởi chạy JVM chạy bytecode đó. Lỗi Could not find or load main class thường do chọn sai class chạy hoặc chưa biên dịch. Program arguments được truyền vào mảng args của main.",
   "t": "b2",
   "s": 6
  },
  {
   "q": "Bạn giải mã đoạn giữa của một JWT (Base64URL) và thấy {\"sub\":\"u7\",\"role\":\"MEMBER\",\"exp\":1795545001}. Phát biểu nào đúng?",
   "o": [
    "Payload được mã hóa nên không ai đọc được nếu không có khóa bí mật",
    "Payload chỉ mã hóa Base64URL nên ai có token cũng đọc được; chữ ký chỉ chống sửa",
    "Có thể bỏ chữ ký vì payload đã tự bảo vệ nội dung bên trong",
    "Đặt mật khẩu người dùng vào payload là an toàn vì đã có trường exp"
   ],
   "a": 1,
   "e": "JWT ký (signed) chứ mặc định không mã hóa: Base64URL chỉ là cách biểu diễn, giải mã tùy ý. Vì vậy không đặt dữ liệu nhạy cảm vào payload. exp là thời điểm hết hạn (giây từ 1970), server từ chối khi quá hạn.",
   "t": "b3",
   "s": 10
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nSystem.out.println(\"a\" + 1 + 2 + \" \" + (1 + 2 + \"a\") + \" \" + ('a' + 1) + \" \" + (char) ('a' + 1));\n```",
   "o": [
    "a3 3a 98 b",
    "a12 a3 98 b",
    "a12 3a b 98",
    "a12 3a 98 b"
   ],
   "a": 3,
   "e": "Nối từ trái sang phải: \"a\" + 1 là chuỗi a1, rồi + 2 thành a12. Trong (1 + 2 + \"a\") hai số cộng trước thành 3 rồi nối a: 3a. 'a' + 1 là phép cộng số: 97 + 1 = 98. Ép (char) đổi 98 lại thành ký tự b.",
   "t": "b1"
  },
  {
   "q": "Bảng task(id, status): (1, 'DONE'), (2, 'TODO'), (3, 'DONE'). Chạy lần lượt trong một phiên (auto-commit bật):\n```sql\nSTART TRANSACTION;\nDELETE FROM task WHERE id = 1;\nUPDATE task SET status = 'DONE' WHERE id = 2;\nROLLBACK;\nSELECT COUNT(*) FROM task WHERE status = 'DONE';\n```\nKết quả của SELECT cuối?",
   "o": [
    "1",
    "3",
    "0",
    "2"
   ],
   "a": 3,
   "e": "START TRANSACTION tạm tắt auto-commit cho tới khi COMMIT/ROLLBACK. ROLLBACK hoàn tác cả DELETE lẫn UPDATE: bảng trở lại như ban đầu với hai dòng DONE (id 1 và 3). Nếu không có START TRANSACTION thì mỗi lệnh tự COMMIT và ROLLBACK không còn tác dụng.",
   "t": "b4",
   "s": 7
  },
  {
   "q": "Người dùng truy cập https://app.vn. Chuỗi xử lý nào dưới đây đúng với mô hình trong tài liệu?",
   "o": [
    "DNS đổi tên miền ra IP, trình duyệt kết nối TLS tới NGINX cổng 443, NGINX chuyển tiếp vào Spring Boot",
    "NGINX đổi tên miền ra IP rồi DNS chuyển tiếp request vào ứng dụng Spring Boot",
    "Trình duyệt kết nối thẳng tới Spring Boot cổng 443 còn NGINX chỉ dùng để ghi log",
    "TLS mã hóa dữ liệu bên trong cơ sở dữ liệu còn NGINX phát chứng chỉ cho DNS"
   ],
   "a": 0,
   "e": "DNS dịch tên miền thành IP; TLS/HTTPS mã hóa đường truyền và chứng chỉ chứng minh danh tính máy chủ; NGINX nhận cổng 80/443 rồi chuyển tiếp vào ứng dụng Spring Boot chạy cổng nội bộ (ví dụ 8080).",
   "t": "b3",
   "s": 16
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nMap<String, Integer> m = new TreeMap<>();\nfor (String w : \"to be or not to be to\".split(\" \")) {\n    m.merge(w, 1, Integer::sum);\n}\nSystem.out.println(m + \" \" + m.getOrDefault(\"xx\", 0));\n```",
   "o": [
    "{to=3, be=2, or=1, not=1} 0",
    "{be=2, not=1, or=1, to=3} 0",
    "{be=2, not=1, or=1, to=3} null",
    "{be=1, not=1, or=1, to=1} 0"
   ],
   "a": 1,
   "e": "merge(w, 1, Integer::sum): chưa có khóa thì đặt 1, có rồi thì cộng dồn; to xuất hiện 3 lần, be 2 lần, or và not 1 lần. TreeMap sắp theo khóa tăng dần (be, not, or, to). getOrDefault trả 0 khi khóa không tồn tại, không trả null.",
   "t": "b1",
   "s": 11
  }
 ]
};
