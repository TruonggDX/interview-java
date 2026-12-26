window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.exams["e09"] = {
 "title": "Đề 9 · Tổng hợp nâng cao",
 "level": "Khó",
 "minutes": 90,
 "desc": "Đề khó nhất trong loạt tự soạn, sát đề gate 2: câu tình huống và bẫy liên buổi (Java Optional/Stream/BigDecimal, Gradle và JAVA_HOME, ETag/If-Match và mã trạng thái, giao dịch và DDL, NULL trong NOT IN, window frame, thiết kế bảng và index, isolation level, DI và scope trong Spring). 60 câu, chủ yếu đọc code và SQL đoán kết quả.",
 "qs": [
  {
   "q": "Đoạn code sau in ra gì?\n```java\nString s = null;\nSystem.out.print(s + \"x\" + \" \");\nSystem.out.print(Objects.toString(s, \"-\") + \" \");\nSystem.out.print(Objects.equals(s, null) + \" \");\ntry { Objects.requireNonNull(s, \"name\"); }\ncatch (NullPointerException e) { System.out.print(e.getMessage() + \" \"); }\ntry { switch (s) { case \"a\": break; default: break; } }\ncatch (NullPointerException e) { System.out.print(\"sw\"); }\nSystem.out.println();\n```",
   "o": [
    "nullx - true name sw",
    "x - true name sw",
    "nullx - false name sw",
    "nullx - true null sw"
   ],
   "a": 0,
   "e": "Nối chuỗi với null không lỗi: null được đổi thành chữ \"null\" nên có \"nullx\". Objects.toString(s, \"-\") trả về giá trị mặc định \"-\" khi s null. Objects.equals(null, null) là true. requireNonNull(s, \"name\") ném NPE mang message \"name\". switch trên String null ném NullPointerException, nên in \"sw\".",
   "t": "b1",
   "s": 4
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nStream.of(3, 1, 2)\n    .peek(x -> System.out.print(\"p\" + x + \" \"))\n    .sorted()\n    .peek(x -> System.out.print(\"s\" + x + \" \"))\n    .limit(2)\n    .forEach(x -> System.out.print(\"f\" + x + \" \"));\n```",
   "o": [
    "p3 s3 f3 p1 s1 f1",
    "p3 p1 p2 s1 s2 s3 f1 f2",
    "p3 p1 p2 s1 f1 s2 f2 s3",
    "p3 p1 p2 s1 f1 s2 f2"
   ],
   "a": 3,
   "e": "sorted() là thao tác trạng thái: phải nhận hết phần tử (p3 p1 p2) rồi mới đẩy xuống phần sau theo thứ tự 1, 2, 3. Sau đó các phần tử đi qua từng cái một: s1 f1, rồi s2 f2. limit(2) đã đủ 2 phần tử nên phần tử 3 không được đẩy tiếp, vì vậy không có s3.",
   "t": "b1",
   "s": 14
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nSystem.out.println(1 / 0.0 + \" \" + (0.0 / 0.0 == 0.0 / 0.0) + \" \"\n    + Double.isNaN(0.0 / 0.0) + \" \" + (int) Double.NaN + \" \" + (long) 1e19);\n```",
   "o": [
    "Infinity true true 0 9223372036854775807",
    "Ném ArithmeticException: / by zero ở dòng này",
    "Infinity false true 0 9223372036854775807",
    "Infinity false true 0 -9223372036854775808"
   ],
   "a": 2,
   "e": "Chia số thực cho 0.0 không ném lỗi mà cho Infinity. NaN không bằng chính nó nên == cho false, phải dùng Double.isNaN. Ép NaN sang int cho 0. Ép double quá lớn sang long bị chặn ở Long.MAX_VALUE = 9223372036854775807 (không tràn vòng). ArithmeticException chỉ xảy ra khi chia số nguyên cho 0.",
   "t": "b1",
   "s": 2
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nStringBuilder sb1 = new StringBuilder(\"ab\");\nStringBuilder sb2 = new StringBuilder(\"ab\");\nString s = \"ab\";\nSystem.out.println(sb1.equals(sb2) + \" \" + sb1.toString().equals(s) + \" \"\n    + sb1.compareTo(sb2) + \" \" + s.contentEquals(sb1) + \" \" + sb1.append(\"c\").reverse());\n```",
   "o": [
    "true true 0 true cba",
    "false true 0 true cba",
    "false true 0 true abc",
    "false true 1 true cba"
   ],
   "a": 1,
   "e": "StringBuilder không override equals nên sb1.equals(sb2) so tham chiếu: false. Chuyển sang String bằng toString() rồi equals mới so nội dung: true. compareTo của StringBuilder so nội dung từng ký tự nên hai chuỗi \"ab\" cho 0. contentEquals so một String với chuỗi ký tự bất kỳ: true. append(\"c\") cho \"abc\", reverse() đảo thành \"cba\".",
   "t": "b1",
   "s": 6
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nList<String> src = new ArrayList<>(List.of(\"a\", \"b\"));\nList<String> view = Collections.unmodifiableList(src);\nList<String> copy = List.copyOf(src);\nsrc.add(\"c\");\ntry { view.add(\"d\"); } catch (UnsupportedOperationException e) { System.out.print(\"UOE \"); }\nSystem.out.println(view + \" \" + copy + \" \" + (copy == List.copyOf(copy)));\n```",
   "o": [
    "UOE [a, b] [a, b] true",
    "UOE [a, b, c] [a, b] true",
    "UOE [a, b, c] [a, b, c] true",
    "UOE [a, b, c] [a, b] false"
   ],
   "a": 1,
   "e": "Collections.unmodifiableList chỉ là view không cho ghi qua nó (view.add ném UnsupportedOperationException) nhưng vẫn phản ánh thay đổi của list gốc, nên view thấy cả \"c\". List.copyOf tạo bản sao bất biến tại thời điểm gọi nên copy giữ [a, b]. Gọi copyOf trên list đã bất biến trả về chính nó, nên == cho true.",
   "t": "b1",
   "s": 10
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nString s = \"a.b\";\nSystem.out.println(s.replaceAll(\".\", \"-\") + \" \" + s.replace(\".\", \"-\") + \" \"\n    + \"x1y22z\".replaceAll(\"[0-9]+\", \"#\") + \" \" + \"AbC\".equalsIgnoreCase(\"aBc\") + \" \"\n    + \"  \".isBlank() + \" \" + \"\".isEmpty());\n```",
   "o": [
    "--- a-b x#y#z true true true",
    "a-b a-b x#y#z true true true",
    "--- a-b x#y#z false true true",
    "--- a-b x#y#z true false true"
   ],
   "a": 0,
   "e": "replaceAll nhận regex: dấu chấm khớp mọi ký tự nên \"a.b\" thành \"---\". replace nhận chuỗi thường nên chỉ thay dấu chấm: \"a-b\". Regex [0-9]+ gom mỗi dãy chữ số thành một \"#\": \"x#y#z\". equalsIgnoreCase bỏ qua hoa thường: true. isBlank() true với chuỗi toàn khoảng trắng, isEmpty() true với chuỗi rỗng.",
   "t": "b1",
   "s": 7
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nrecord P(String n, List<Integer> xs) {}\nList<Integer> ll = new ArrayList<>(List.of(1));\nP p = new P(\"a\", ll);\nll.add(2);\nP q = new P(\"a\", List.of(1, 2));\nSystem.out.print(p.equals(q) + \" \");\nll.add(3);\nSystem.out.println(p.equals(q) + \" \" + p.xs().size());\n```",
   "o": [
    "false false 2",
    "true true 3",
    "true false 2",
    "true false 3"
   ],
   "a": 3,
   "e": "record chỉ bất biến nông: p giữ nguyên tham chiếu tới ll, nên thay đổi ll vẫn thấy qua p. Sau ll.add(2), p.xs() = [1, 2] bằng List.of(1, 2) theo List.equals nên equals là true. Sau ll.add(3) thì [1, 2, 3] khác [1, 2] nên false, và size là 3. Muốn bất biến thật phải sao chép phòng thủ (List.copyOf) trong constructor.",
   "t": "b1",
   "s": 6
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nList<String> l = new ArrayList<>(List.of(\"a\", \"b\", \"c\", \"d\"));\nfor (String s : l) {\n    if (s.equals(\"c\")) l.remove(s);\n}\nSystem.out.println(l);\n```",
   "o": [
    "ConcurrentModificationException",
    "[a, b, c, d]",
    "[a, b, d] (không có ngoại lệ)",
    "[a, b, d] kèm ConcurrentModificationException"
   ],
   "a": 2,
   "e": "Xóa phần tử khi đang for-each thường ném ConcurrentModificationException, nhưng ở đây \"c\" là phần tử kế cuối: sau khi xóa size = 3 và con trỏ iterator cũng = 3 nên hasNext() trả false, vòng lặp kết thúc mà không gọi next() để kiểm tra modCount. Danh sách còn [a, b, d]. Nếu xóa \"b\" thì sẽ ném lỗi. Đây là bẫy hành vi tình cờ, vẫn nên dùng removeIf hoặc Iterator.remove.",
   "t": "b1",
   "s": 10
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nSystem.out.println(Math.abs(Integer.MIN_VALUE) + \" \" + Math.floorDiv(-7, 2) + \" \"\n    + (1 << 33) + \" \" + (-8 >> 1) + \" \" + (-8 >>> 28));\n```",
   "o": [
    "2147483648 -3 2 -4 15",
    "-2147483648 -4 0 -4 15",
    "-2147483648 -4 2 -4 15",
    "-2147483648 -3 8 -4 15"
   ],
   "a": 2,
   "e": "Integer.MIN_VALUE không có đối ứng dương trong int nên Math.abs vẫn trả về chính nó. floorDiv làm tròn xuống âm vô cực: -7 / 2 thành -4 (khác phép / cho -3). Phép dịch int lấy 33 mod 32 = 1 bit nên 1 << 33 = 2. -8 >> 1 giữ dấu cho -4. -8 >>> 28 dịch logic, bốn bit cao nhất còn lại là 1111 = 15.",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Máy Windows có Path chứa JDK 17 đứng trước JDK 21; JAVA_HOME trỏ tới JDK 21. Bạn chạy gradlew build thành công, rồi gõ trong cùng terminal java -cp build/classes/java/main app.Main. Điều gì xảy ra?",
   "o": [
    "Gradle báo lỗi vì JDK 17 đứng đầu Path, nên không có file .class nào được tạo ra",
    "Gradle dùng JAVA_HOME nên biên dịch bằng JDK 21; lệnh java theo Path nên chạy JDK 17 và ném UnsupportedClassVersionError",
    "Cả hai đều dùng JDK 21 vì JAVA_HOME luôn ghi đè thứ tự các mục trong Path",
    "Chạy bình thường vì JVM 17 vẫn chạy được bytecode do JDK 21 biên dịch ra"
   ],
   "a": 1,
   "e": "JAVA_HOME cho công cụ như gradlew biết JDK nằm đâu; Path là nơi hệ điều hành tìm lệnh java và javac, mục đứng trước thắng. Bytecode do JDK 21 tạo (class version 65) không chạy được trên JVM 17, nên lệnh java thủ công báo UnsupportedClassVersionError. Cách sửa: đưa JDK 21 lên trước trong Path (Move Up) rồi mở terminal mới.",
   "t": "b2",
   "s": 3
  },
  {
   "q": "Phát biểu nào về gradle và gradlew là SAI?",
   "o": [
    "Phải cài sẵn Gradle trên máy thì lần đầu mới chạy được gradlew",
    "gradlew đọc distributionUrl trong gradle/wrapper/gradle-wrapper.properties và tự tải đúng phiên bản nếu máy chưa có",
    "Máy cài Gradle 7.6 còn dự án khai báo 8.10: gradle build có thể lệch phiên bản, gradlew build thì dùng 8.10",
    "Nên chạy gradlew từ thư mục chứa settings.gradle.kts để cả nhóm cùng phiên bản build"
   ],
   "a": 0,
   "e": "Wrapper sinh ra để khỏi cần cài sẵn Gradle: gradlew tự tải phiên bản ghi trong gradle-wrapper.properties, nên cả nhóm cùng phiên bản dù máy mỗi người khác nhau. Phát biểu cần cài sẵn Gradle là sai. Ba phát biểu còn lại đúng.",
   "t": "b2",
   "s": 10
  },
  {
   "q": "Chạy gradlew build thành công lần đầu. Không sửa gì, chạy lại gradlew build. Kết quả hợp lý nhất?",
   "o": [
    "BUILD SUCCESSFUL nhưng task test luôn chạy lại vì Gradle không nhớ kết quả test lần trước",
    "BUILD FAILED vì thư mục build đã tồn tại, phải chạy clean trước",
    "BUILD SUCCESSFUL, mọi task chạy lại từ đầu vì mỗi lần chạy lệnh Gradle đều xóa thư mục build",
    "BUILD SUCCESSFUL, các task đều UP-TO-DATE (kể cả test); muốn chạy lại test phải dùng cleanTest hoặc --rerun-tasks"
   ],
   "a": 3,
   "e": "Gradle so đầu vào/đầu ra của từng task: không đổi thì đánh dấu UP-TO-DATE và bỏ qua, kể cả task test. Dòng cuối dạng \"N actionable tasks: N up-to-date\". Muốn ép chạy lại test dùng gradlew cleanTest test hoặc thêm --rerun-tasks. Gradle không tự xóa thư mục build và không bắt phải clean.",
   "t": "b2",
   "s": 11
  },
  {
   "q": "API bắt buộc If-Match cho PUT. Dự án 5 hiện có ETag \"v3\". Ba request sau đến theo thứ tự, giữa request 1 và 2 có người khác sửa dự án (ETag thành \"v4\").\n```\n1) GET /projects/5          If-None-Match: \"v3\"\n2) PUT /projects/5          If-Match: \"v3\"\n3) PUT /projects/5          (không có If-Match)\n```",
   "o": [
    "200, 412, 428",
    "304, 409, 428",
    "304, 412, 400",
    "304, 412, 428"
   ],
   "a": 3,
   "e": "Request 1: ETag khớp nên chưa đổi, trả 304 không có body. Request 2: If-Match \"v3\" không còn đúng với \"v4\" nên 412 Precondition Failed. Request 3: server bắt buộc If-Match mà client không gửi nên 428 Precondition Required. 409 là xung đột dữ liệu như trùng mã, không phải điều kiện If-Match sai.",
   "t": "b3",
   "s": 8
  },
  {
   "q": "POST /projects với bốn request độc lập. Mã trả về lần lượt là gì?\n```\n1) Body JSON bị cụt: {\"code\": \"P01\", \"budget\":\n2) Body JSON hợp lệ nhưng budget = -5 (quy tắc: budget >= 0)\n3) Body hợp lệ nhưng code \"P01\" đã có dự án khác dùng\n4) Content-Type: text/plain (server chỉ nhận JSON)\n```",
   "o": [
    "422, 400, 409, 415",
    "400, 409, 422, 415",
    "400, 422, 409, 415",
    "400, 422, 409, 400"
   ],
   "a": 2,
   "e": "JSON hỏng là sai định dạng: 400. JSON đúng định dạng nhưng vi phạm quy tắc nghiệp vụ: 422. Trùng mã là xung đột với dữ liệu hiện có: 409. Kiểu nội dung server không hỗ trợ: 415 Unsupported Media Type, không phải 400.",
   "t": "b3",
   "s": 5
  },
  {
   "q": "Frontend dùng cookie HttpOnly chứa JWT, có interceptor tự gọi refresh khi nhận mã lỗi xác thực. Hai request: (a) GET /me khi token đã hết hạn; (b) DELETE /users/3 khi token còn hạn nhưng người dùng chỉ có vai trò MEMBER (cần ADMIN). Phát biểu nào đúng?",
   "o": [
    "(a) trả 403 vì token hết hạn là hết quyền; (b) trả 401 vì chưa đủ quyền, nên gọi refresh",
    "(a) trả 401 nên gọi refresh rồi gửi lại được; (b) trả 403 nên refresh vô ích, phải báo không đủ quyền",
    "Cả (a) và (b) trả 401 vì đều là lỗi xác thực, nên interceptor cứ refresh cho cả hai",
    "Cả (a) và (b) trả 403 vì cookie HttpOnly nên server không phân biệt được hai trường hợp"
   ],
   "a": 1,
   "e": "401 là chưa xác thực (không có token, hết hạn, sai) nên có ích khi làm mới token và thử lại. 403 là server biết bạn là ai nhưng không cho phép, làm mới token không đổi được vai trò. Server đọc cookie HttpOnly bình thường (HttpOnly chỉ chặn JavaScript phía trình duyệt).",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Cặp URL nào dưới đây CÙNG origin?",
   "o": [
    "https://app.vt.vn  và  https://app.vt.vn:443/api/projects",
    "http://localhost:3000  và  http://localhost:8080",
    "https://vt.vn  và  https://app.vt.vn",
    "http://app.vt.vn  và  https://app.vt.vn"
   ],
   "a": 0,
   "e": "Origin = scheme + host + port. HTTPS có cổng mặc định 443 nên :443 chỉ ghi rõ cổng mặc định, cùng origin. Cặp 1 khác cổng, cặp 2 khác host (subdomain), cặp 4 khác scheme: đều khác origin và cần CORS khi gọi chéo.",
   "t": "b3",
   "s": 12
  },
  {
   "q": "Trang bị lỗ hổng XSS cho phép chèn script. Cấu hình lưu JWT nào vừa làm script không đọc được token, vừa để trình duyệt tự gửi token tới API và giảm rủi ro CSRF?",
   "o": [
    "Cookie HttpOnly + Secure + SameSite=Lax (hoặc Strict)",
    "Lưu trong localStorage và gửi qua header Authorization bằng JavaScript",
    "Cookie chỉ có Secure, không HttpOnly, để JavaScript còn đọc khi cần",
    "Cookie SameSite=Strict nhưng không HttpOnly vì SameSite đã chặn script đọc cookie"
   ],
   "a": 0,
   "e": "HttpOnly làm document.cookie không thấy cookie nên XSS không đánh cắp được token, trình duyệt vẫn tự đính kèm khi gọi API. SameSite kiểm soát lúc nào cookie được gửi, giảm CSRF. localStorage thì mã XSS đọc được. Secure chỉ bắt HTTPS, SameSite không ngăn JavaScript đọc cookie.",
   "t": "b3",
   "s": 10
  },
  {
   "q": "Phát biểu nào về tính idempotent là ĐÚNG?",
   "o": [
    "DELETE không idempotent vì lần hai trả mã trạng thái khác với lần đầu tiên",
    "DELETE chỉ idempotent nếu cả hai lần gọi đều cùng trả về mã 204 No Content",
    "POST idempotent nếu hai request có phần body giống hệt nhau từng ký tự",
    "DELETE /projects/7 lần hai trả 404 vẫn idempotent, vì trạng thái server sau một hay nhiều lần là như nhau"
   ],
   "a": 3,
   "e": "Idempotent xét trên trạng thái server sau khi áp dụng, không xét mã trả về: sau một hay nhiều lần DELETE, dự án 7 đều không còn. POST thường tạo thêm tài nguyên mỗi lần nên không idempotent dù body giống nhau.",
   "t": "b3",
   "s": 2
  },
  {
   "q": "A và B cùng tải dự án 8 với ETag \"v1\". A gửi PATCH sửa name kèm If-Match: \"v1\" và thành công (ETag mới \"v2\"). Sau đó B gửi PATCH sửa budget kèm If-Match: \"v1\". Kết quả và cách xử lý đúng?",
   "o": [
    "200 vì PATCH chỉ sửa trường budget, không đụng trường A đã sửa",
    "409 vì hai người sửa cùng lúc; B phải gửi lại với If-Match: \"v1\"",
    "412 vì ETag của cả tài nguyên đã đổi dù khác trường; B GET lại lấy \"v2\" rồi gửi lại thì được 200",
    "428 vì If-Match không được phép dùng cùng với method PATCH"
   ],
   "a": 2,
   "e": "ETag đại diện phiên bản cả tài nguyên, không riêng từng trường, nên If-Match \"v1\" lệch \"v2\" thì trả 412 Precondition Failed. Đây là cách ngăn ghi đè mất dữ liệu. B cần GET lại để thấy name mới và ETag \"v2\" rồi mới gửi. 428 chỉ khi thiếu If-Match.",
   "t": "b3",
   "s": 8
  },
  {
   "q": "Gọi PUT /projects/1 bằng curl hoặc Postman thì thành công, nhưng từ trang web chạy ở http://localhost:3000 trình duyệt báo lỗi CORS trong Console (API ở :8080 vẫn chạy bình thường). Nguyên nhân và cách xử lý đúng?",
   "o": [
    "DNS không phân giải được tên localhost nên trình duyệt chặn; phải sửa file hosts của máy",
    "CORS là chính sách của trình duyệt: server chưa cho phép origin :3000 (thiếu Access-Control-Allow-Origin, preflight OPTIONS); cấu hình CORS phía server",
    "Chứng chỉ TLS đã hết hạn nên trình duyệt chặn request; curl bỏ qua chứng chỉ nên vẫn chạy",
    "Server chặn vì request thiếu xác thực; thêm cookie phiên vào request là hết lỗi CORS ngay"
   ],
   "a": 1,
   "e": "curl và Postman không áp dụng chính sách cùng nguồn nên gọi được. Giao diện :3000 gọi API :8080 là khác origin; trình duyệt chỉ cho phép khi server trả Access-Control-Allow-Origin phù hợp (kèm xử lý preflight OPTIONS với PUT/JSON). Lỗi này hiện ở trình duyệt, không phải lỗi mạng hay DNS, và CORS không thay thế xác thực.",
   "t": "b3",
   "s": 12
  },
  {
   "q": "Bảng acc(id, bal) có (1, 300) và (2, 200). Một phiên chạy (auto-commit bật):\n```\nSTART TRANSACTION;\nINSERT INTO acc VALUES (3, 50);\nUPDATE acc SET bal = bal - 100 WHERE id = 1;\nCREATE TEMPORARY TABLE tmp_log (msg VARCHAR(20));\nROLLBACK;\nSELECT SUM(bal) FROM acc;\n```",
   "o": [
    "450",
    "500",
    "550",
    "400"
   ],
   "a": 1,
   "e": "DDL thông thường (CREATE/ALTER/DROP TABLE) tự COMMIT giao dịch đang mở, nhưng CREATE TEMPORARY TABLE là ngoại lệ: không gây commit ngầm. Vì vậy ROLLBACK hoàn tác cả INSERT lẫn UPDATE, bảng về 300 + 200 = 500. Nếu thay bằng CREATE TABLE thường, hai thay đổi đã được ghi hẳn và tổng là 450.",
   "t": "b4",
   "s": 7
  },
  {
   "q": "Bảng t(id, v):\n```\nid  v\n1   10\n2   NULL\n3   20\n4   NULL\n```\nSELECT COUNT(*), COUNT(v), AVG(v), SUM(COALESCE(v, 0)) / COUNT(*) FROM t; ra các giá trị nào?",
   "o": [
    "4 | 2 | 15.0000 | 7.5000",
    "4 | 4 | 7.5000 | 7.5000",
    "2 | 2 | 15.0000 | 15.0000",
    "4 | 2 | 15.0000 | 15.0000"
   ],
   "a": 0,
   "e": "COUNT(*) đếm cả dòng có NULL = 4; COUNT(v) bỏ NULL = 2. AVG bỏ qua NULL: (10 + 20) / 2 = 15.0000. Phép cuối: COALESCE biến NULL thành 0, SUM = 30, chia COUNT(*) = 4 cho 7.5000. Hai cách tính trung bình cho kết quả khác nhau vì AVG chia theo số giá trị không NULL.",
   "t": "b4",
   "s": 14
  },
  {
   "q": "Bảng orders(id, created_at DATETIME):\n```\nid  created_at\n1   2026-03-10 09:00:00\n2   2026-03-31 00:00:00\n3   2026-03-31 15:30:00\n4   2026-04-01 00:00:00\n```\nSELECT COUNT(*) FROM orders WHERE created_at BETWEEN '2026-03-01' AND '2026-03-31'; ra bao nhiêu?",
   "o": [
    "3",
    "1",
    "4",
    "2"
   ],
   "a": 3,
   "e": "BETWEEN gồm cả hai đầu, nhưng '2026-03-31' khi so với DATETIME được hiểu là 2026-03-31 00:00:00. Do đó chỉ dòng 1 và dòng 2 (đúng 00:00:00) khớp; dòng 3 lúc 15:30 vượt cận trên. Cách viết đúng để lấy cả tháng 3: created_at >= '2026-03-01' AND created_at < '2026-04-01'.",
   "t": "b4",
   "s": 12
  },
  {
   "q": "Bảng emp(id, dept, salary). Muốn liệt kê phòng có hơn 1 nhân viên, bạn viết:\n```\nSELECT dept, COUNT(*) AS n FROM emp WHERE n > 1 GROUP BY dept;\n```\nĐiều gì xảy ra và cách sửa đúng?",
   "o": [
    "Lỗi 1055 vì thiếu cột trong GROUP BY; sửa bằng cách thêm n vào GROUP BY",
    "Chạy được và trả các phòng có hơn 1 nhân viên vì MariaDB cho dùng bí danh trong WHERE",
    "Lỗi 1054 (không thấy cột n) vì WHERE chạy trước GROUP BY và SELECT; sửa thành HAVING COUNT(*) > 1",
    "Chạy được nhưng n là NULL ở bước WHERE nên không trả dòng nào"
   ],
   "a": 2,
   "e": "Thứ tự logic là FROM, WHERE, GROUP BY, HAVING, SELECT: lúc WHERE chạy thì bí danh n (và kết quả COUNT) chưa tồn tại nên báo 1054 Unknown column. Điều kiện trên kết quả hàm gộp phải đặt ở HAVING. Lỗi 1055 là chuyện khác (cột SELECT không nằm trong GROUP BY hoặc hàm gộp).",
   "t": "b4",
   "s": 8
  },
  {
   "q": "Bảng p(id INT PK AUTO_INCREMENT, code VARCHAR(5) NOT NULL UNIQUE, price DECIMAL(4,1) NOT NULL), strict mode. Đã có dòng code = 'AB'. Năm lệnh sau chạy lần lượt (không lệnh nào có sẵn giá trị mặc định cho code); mã lỗi của lệnh 1 đến 4 là gì?\n```\n1) INSERT INTO p(code, price) VALUES ('AB', 1.0);\n2) INSERT INTO p(code, price) VALUES ('ABCDEF', 1.0);\n3) INSERT INTO p(code, price) VALUES ('CD', 1000);\n4) INSERT INTO p(price) VALUES (2);\n```",
   "o": [
    "1062, 1406, 1292, 1048",
    "1062, 1264, 1406, 1048",
    "1062, 1406, 1264, 1364",
    "1048, 1406, 1264, 1364"
   ],
   "a": 2,
   "e": "1) trùng khóa UNIQUE: 1062. 2) chuỗi 6 ký tự dài hơn VARCHAR(5): 1406 Data too long. 3) DECIMAL(4,1) tối đa 999.9 nên 1000 vượt miền giá trị: 1264 Out of range. 4) không nêu cột code NOT NULL và không có DEFAULT: 1364 Field doesn't have a default value (1048 chỉ khi cố tình gán NULL).",
   "t": "b4",
   "s": 4
  },
  {
   "q": "Bảng p(id, qty, price): (1, 10, 5), (2, 0, 8), (3, NULL, 3). Truy vấn:\n```sql\nSELECT COALESCE(NULLIF(qty, 0), price) AS x FROM p ORDER BY id;\n```\nCột x lần lượt là gì?",
   "o": [
    "10, 0, NULL",
    "10, 8, 3",
    "10, 8, NULL",
    "10, NULL, 3"
   ],
   "a": 1,
   "e": "NULLIF(qty, 0) đổi giá trị 0 thành NULL, còn giá trị khác giữ nguyên. Dòng 1: NULLIF = 10 nên COALESCE lấy 10. Dòng 2: qty = 0 thành NULL nên COALESCE rơi xuống price = 8. Dòng 3: qty vốn NULL (NULLIF(NULL, 0) là NULL) nên lấy price = 3.",
   "t": "b4",
   "s": 13
  },
  {
   "q": "Bảng item(name) có các dòng: A, AB, Ab, a1, A%, B_ (collation mặc định, không phân biệt hoa thường). SELECT COUNT(*) FROM item WHERE name LIKE 'A_%'; ra bao nhiêu?",
   "o": [
    "4",
    "3",
    "5",
    "2"
   ],
   "a": 0,
   "e": "'A_%' nghĩa là bắt đầu bằng A (không phân biệt hoa thường), theo sau ít nhất một ký tự bất kỳ. Khớp: AB, Ab, a1 và A% (ký tự % ở đây chỉ là một ký tự thường nằm sau A). \"A\" một mình thiếu ký tự thứ hai, \"B_\" không bắt đầu bằng A. Tổng 4.",
   "t": "b4",
   "s": 8
  },
  {
   "q": "Bảng item(id, price): (1,50) (2,80) (3,80) (4,20) (5,80) (6,50) (7,10).\n```\nSELECT id FROM item ORDER BY price DESC, id ASC LIMIT 3 OFFSET 3;\n```\nCác id trả về theo thứ tự là gì?",
   "o": [
    "5, 1, 6",
    "6, 4, 7",
    "2, 3, 5",
    "1, 6, 4"
   ],
   "a": 3,
   "e": "Sắp xếp: 80 (id 2, 3, 5), 50 (id 1, 6), 20 (id 4), 10 (id 7), tức dãy 2, 3, 5, 1, 6, 4, 7. OFFSET 3 bỏ 3 dòng đầu, LIMIT 3 lấy 1, 6, 4. Có thêm id ASC làm tiêu chí phụ để thứ tự ổn định khi price bằng nhau; thiếu nó các trang có thể lặp hoặc sót dòng.",
   "t": "b4",
   "s": 10
  },
  {
   "q": "SELECT DATE_ADD('2026-01-31', INTERVAL 1 MONTH), DATEDIFF('2026-03-01', '2026-02-01'); cho ngày và số lần lượt là gì?",
   "o": [
    "03/03/2026 và 28",
    "NULL và 28",
    "28/02/2026 và 29",
    "28/02/2026 và 28"
   ],
   "a": 3,
   "e": "Cộng 1 tháng vào 31/01 không có 31/02, MariaDB lùi về ngày cuối tháng hợp lệ: 28/02/2026 (không tràn sang tháng 3, cũng không NULL). DATEDIFF('2026-03-01', '2026-02-01') đếm số ngày giữa hai ngày: tháng 2/2026 có 28 ngày nên ra 28.",
   "t": "b4",
   "s": 12
  },
  {
   "q": "Bảng a(id) có 1, 2, 3. Bảng b(a_id) có 1 và NULL. Hai truy vấn:\n```\nQ1: SELECT COUNT(*) FROM a WHERE id NOT IN (SELECT a_id FROM b);\nQ2: SELECT COUNT(*) FROM a WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.a_id = a.id);\n```\nQ1 và Q2 lần lượt ra bao nhiêu?",
   "o": [
    "2 và 2",
    "2 và 0",
    "0 và 2",
    "1 và 2"
   ],
   "a": 2,
   "e": "NOT IN với tập có NULL: id NOT IN (1, NULL) tương đương id <> 1 AND id <> NULL; vế sau luôn NULL nên không dòng nào thỏa (Q1 = 0). NOT EXISTS so từng cặp theo b.a_id = a.id, NULL không khớp ai nên chỉ id 1 bị loại, còn 2 và 3: Q2 = 2. Vì thế nên dùng NOT EXISTS hoặc LEFT JOIN ... IS NULL.",
   "t": "b5",
   "s": 9
  },
  {
   "q": "customer(id, name): (1, An) (2, Bình) (3, Chi). orders(id, customer_id, note): (10, 1, 'gap') (11, 2, NULL). Ý định là tìm khách chưa có đơn nào. Truy vấn sau trả về những khách nào?\n```sql\nSELECT c.name FROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.note IS NULL;\n```",
   "o": [
    "Chi",
    "Bình, Chi",
    "An, Bình, Chi",
    "Không có dòng nào"
   ],
   "a": 1,
   "e": "Sau LEFT JOIN: An khớp đơn 10 (note = gap), Bình khớp đơn 11 (note NULL thật), Chi không có đơn nào nên mọi cột của orders là NULL. WHERE o.note IS NULL giữ cả Bình lẫn Chi. Để tìm dòng không khớp phải kiểm tra cột chắc chắn không NULL ở bảng phải (thường là khoá chính o.id), không dùng cột cho phép NULL.",
   "t": "b5",
   "s": 4
  },
  {
   "q": "Bảng s(dept, score) với dept A có điểm 90, 90, 80, 80, 70. Truy vấn:\n```\nSELECT score,\n  ROW_NUMBER() OVER (PARTITION BY dept ORDER BY score DESC) AS rn,\n  RANK()       OVER (PARTITION BY dept ORDER BY score DESC) AS rk,\n  DENSE_RANK() OVER (PARTITION BY dept ORDER BY score DESC) AS dr\nFROM s WHERE dept = 'A';\n```\nDòng có score = 70 cho bộ ba (rn, rk, dr) nào?",
   "o": [
    "5, 5, 3",
    "5, 4, 3",
    "5, 3, 3",
    "3, 5, 5"
   ],
   "a": 0,
   "e": "ROW_NUMBER đánh số liên tục 1..5 nên dòng cuối là 5. RANK: hai điểm 90 cùng hạng 1, hai điểm 80 cùng hạng 3 (nhảy số), điểm 70 là hạng 5. DENSE_RANK không nhảy: 90 là 1, 80 là 2, 70 là 3. Bộ ba đúng là 5, 5, 3.",
   "t": "b5",
   "s": 13
  },
  {
   "q": "orders(id, total): (1, 100), (2, 50). order_items(order_id, ...) có 3 dòng cho đơn 1 và 1 dòng cho đơn 2. Báo cáo viết:\n```\nSELECT SUM(o.total) FROM orders o JOIN order_items i ON i.order_id = o.id;\n```\nKết quả là bao nhiêu và nên sửa thế nào? (doanh thu đúng là 150)",
   "o": [
    "350, vì total bị lặp theo số dòng item; tính SUM trên orders không JOIN items (hoặc gom items trước)",
    "150, vì JOIN không làm thay đổi kết quả SUM nên truy vấn đã đúng sẵn",
    "200, vì mỗi đơn chỉ bị tính hai lần; thêm DISTINCT vào SUM là sửa đúng",
    "450, vì thiếu GROUP BY; chỉ cần thêm GROUP BY o.id là sửa xong lỗi"
   ],
   "a": 0,
   "e": "JOIN nhân dòng đơn 1 thành 3 dòng và đơn 2 thành 1 dòng, nên SUM(o.total) = 100 * 3 + 50 = 350 (fan-out). SUM(DISTINCT o.total) sẽ sai khi hai đơn khác nhau có cùng total. Cách đúng: tổng trên bảng orders, hoặc gom order_items theo đơn trong subquery/CTE rồi mới JOIN.",
   "t": "b5",
   "s": 2
  },
  {
   "q": "Bảng a(x): 1, 1, 2. Bảng b(x): 1, 1, 1, 3. Số dòng của hai truy vấn lần lượt?\n```\nQ1: SELECT * FROM a INNER JOIN b ON a.x = b.x;\nQ2: SELECT * FROM a LEFT JOIN b ON a.x = b.x;\n```",
   "o": [
    "5 và 7",
    "6 và 6",
    "3 và 4",
    "6 và 7"
   ],
   "a": 3,
   "e": "Mỗi cặp khớp sinh một dòng: hai dòng x = 1 của a ghép với ba dòng x = 1 của b nên 2 * 3 = 6. LEFT JOIN giữ thêm dòng của a không có cặp: dòng x = 2 xuất hiện một lần với cột b là NULL, tổng 7. Dòng x = 3 của b không ảnh hưởng LEFT JOIN.",
   "t": "b5",
   "s": 2
  },
  {
   "q": "emp(id, name, dept, salary): (1, An, A, 10) (2, Bình, A, 20) (3, Chi, B, 30). Truy vấn:\n```\nSELECT name FROM emp\nWHERE salary = (SELECT MAX(salary) FROM emp GROUP BY dept);\n```\nĐiều gì xảy ra?",
   "o": [
    "Chạy được và chỉ trả Chi, vì MariaDB tự lấy dòng có giá trị lớn nhất trong tập",
    "Chạy được và trả Bình và Chi, vì = hoạt động như IN khi gặp nhiều dòng",
    "Lỗi 1242: truy vấn con trả 2 dòng, toán tử = cần đúng 1 giá trị; dùng ROW_NUMBER/RANK hoặc subquery tương quan",
    "Chạy được nhưng trả 0 dòng vì GROUP BY làm mất cột salary của truy vấn con"
   ],
   "a": 2,
   "e": "Truy vấn con có GROUP BY dept trả hai dòng (20 cho A, 30 cho B). So sánh = với tập nhiều dòng báo lỗi 1242 Subquery returns more than 1 row. Nếu đổi thành IN thì sẽ ra Bình và Chi, nhưng đó là tình cờ vì dữ liệu mẫu; cách đúng cho top 1 mỗi nhóm là window function hoặc so với MAX của cùng phòng.",
   "t": "b5",
   "s": 8
  },
  {
   "q": "customer(id): 1, 2, 3. orders(id, customer_id): khách 1 có 2 đơn, khách 2 có 1 đơn, khách 3 không có đơn. Truy vấn nào trả những khách nào?\n```\nSELECT c.id FROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id HAVING COUNT(*) = 1;\n```",
   "o": [
    "Chỉ khách 2",
    "Khách 2 và 3",
    "Chỉ khách 3",
    "Khách 1 và 2"
   ],
   "a": 1,
   "e": "LEFT JOIN giữ khách 3 với một dòng toàn NULL bên orders. COUNT(*) đếm dòng, không xét NULL nên khách 3 có COUNT(*) = 1 giống khách 2 (1 đơn thật). Khách 1 có 2. Muốn đếm số đơn thật phải dùng COUNT(o.id): khách 3 sẽ là 0.",
   "t": "b5",
   "s": 2
  },
  {
   "q": "sales(id, day, amt): (1, d1, 10) (2, d2, 20) (3, d2, 5) (4, d3, 7). Truy vấn:\n```\nSELECT id, SUM(amt) OVER (ORDER BY day) AS rt\nFROM sales ORDER BY id;\n```\nCột rt lần lượt là gì?",
   "o": [
    "10, 30, 35, 42",
    "10, 35, 35, 42",
    "10, 25, 25, 7",
    "10, 35, 40, 47"
   ],
   "a": 1,
   "e": "Khi có ORDER BY mà không ghi khung, khung mặc định là RANGE từ đầu tới dòng hiện tại, và các dòng cùng giá trị day (ngang hàng) được tính cùng nhau. Hai dòng d2 đều thấy 10 + 20 + 5 = 35, dòng d3 là 42. Muốn cộng dồn từng dòng một (10, 30, 35, 42) phải ghi ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW (kèm tiêu chí phụ như id).",
   "t": "b5",
   "s": 14
  },
  {
   "q": "Muốn lấy đúng 2 nhân viên lương cao nhất mỗi phòng (kể cả khi lương bằng nhau vẫn chỉ 2 dòng/phòng). Cách nào đúng?",
   "o": [
    "WITH x AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC, id) AS rn FROM emp) SELECT * FROM x WHERE rn <= 2",
    "SELECT * FROM emp WHERE ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) <= 2",
    "WITH x AS (SELECT *, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk FROM emp) SELECT * FROM x WHERE rk <= 2",
    "SELECT * FROM emp GROUP BY dept ORDER BY salary DESC LIMIT 2"
   ],
   "a": 0,
   "e": "Window function không dùng được trực tiếp trong WHERE cùng cấp, phải bọc trong CTE/subquery rồi lọc bên ngoài. ROW_NUMBER luôn cho số khác nhau nên chắc chắn đúng 2 dòng mỗi phòng (thêm id để phá hòa ổn định); RANK với lương bằng nhau có thể trả hơn 2 dòng. GROUP BY ... LIMIT 2 chỉ giới hạn tổng số dòng, và còn vướng lỗi 1055.",
   "t": "b5",
   "s": 15
  },
  {
   "q": "Người dùng có thể theo dõi nhiều người dùng khác và cũng được nhiều người theo dõi; cần lưu thêm thời điểm bắt đầu theo dõi. Thiết kế nào đúng?",
   "o": [
    "Thêm cột following_ids VARCHAR vào bảng user, lưu danh sách id người được theo dõi cách nhau bằng dấu phẩy",
    "Thêm hai cột followee_id và followed_at vào bảng user, khóa ngoại followee_id trỏ về user(id)",
    "Bảng follow(follower_id, followee_id, followed_at) với khóa chính chỉ là follower_id, hai khóa ngoại về user(id)",
    "Bảng follow(follower_id, followee_id, followed_at) với khóa chính ghép (follower_id, followee_id) và hai khóa ngoại cùng trỏ về user(id)"
   ],
   "a": 3,
   "e": "Quan hệ n-n giữa user với chính nó cần một bảng trung gian có hai khóa ngoại cùng trỏ về user; cặp (follower_id, followee_id) làm khóa chính ghép để không theo dõi trùng, và thuộc tính của mối quan hệ (followed_at) nằm trong bảng này. Danh sách id trong một cột vi phạm 1NF, cột followee_id trong user chỉ biểu diễn được 1 người, còn khóa chính chỉ follower_id lại giới hạn mỗi người theo dõi đúng một người.",
   "t": "b6",
   "s": 9
  },
  {
   "q": "Câu lệnh sau cho kết quả nào?\n```\nCREATE TABLE project (id BIGINT PRIMARY KEY);\nCREATE TABLE task (\n  id BIGINT PRIMARY KEY,\n  project_id BIGINT NOT NULL,\n  CONSTRAINT fk_task_project FOREIGN KEY (project_id)\n    REFERENCES project(id) ON DELETE SET NULL\n);\n```",
   "o": [
    "Tạo được; khi xóa project, task con bị xóa theo vì cột không cho NULL",
    "Tạo được; khi xóa project có task con, lệnh DELETE báo lỗi 1451 như RESTRICT",
    "CREATE TABLE task bị từ chối vì cột NOT NULL không thể được SET NULL khi xóa dòng cha",
    "Tạo được; khi xóa project, project_id của task con chuyển thành 0"
   ],
   "a": 2,
   "e": "SET NULL yêu cầu cột khóa ngoại cho phép NULL. Kết hợp với NOT NULL là mâu thuẫn nên MariaDB từ chối ngay lúc tạo bảng. Muốn giữ task khi xóa project thì bỏ NOT NULL; muốn xóa theo thì dùng CASCADE; muốn cấm xóa thì RESTRICT.",
   "t": "b6",
   "s": 5
  },
  {
   "q": "Bảng users(email UNIQUE, deleted_at NULL) dùng xóa mềm. Tài khoản a@vt.vn đã xóa mềm; người khác đăng ký lại cùng email báo lỗi 1062. Cách sửa nào vừa cho đăng ký lại vừa vẫn chặn hai tài khoản đang hoạt động trùng email?",
   "o": [
    "Đổi thành UNIQUE (email, deleted_at); mỗi cặp đã duy nhất nên đủ để chặn trùng",
    "Bỏ hẳn UNIQUE và chỉ kiểm tra trùng email ở tầng ứng dụng khi đăng ký",
    "Bỏ UNIQUE(email); thêm cột sinh active_email = email nếu deleted_at IS NULL, ngược lại NULL, và UNIQUE trên cột đó",
    "Khi xóa mềm, đặt email của dòng đó thành chuỗi rỗng để nhường lại email cũ"
   ],
   "a": 2,
   "e": "UNIQUE cho phép nhiều NULL (NULL không coi là bằng nhau), nên UNIQUE (email, deleted_at) cho hai tài khoản hoạt động (deleted_at đều NULL) trùng email: sai. Cột sinh chỉ có giá trị với tài khoản đang hoạt động, nên UNIQUE chỉ chặn trùng giữa các tài khoản đó, còn các dòng đã xóa (NULL) không cản trở. Kiểm tra ở ứng dụng bị race condition; đặt chuỗi rỗng sẽ lại đụng 1062 ở lần xóa thứ hai và mất dữ liệu.",
   "t": "b6",
   "s": 14
  },
  {
   "q": "Bảng reg(student_id, course_id, score, course_title, teacher_id, teacher_phone), khóa chính (student_id, course_id). Phụ thuộc: course_id xác định course_title và teacher_id; teacher_id xác định teacher_phone. Cách tách nào đạt 3NF?",
   "o": [
    "reg(student_id, course_id, score, teacher_phone); course(course_id, course_title, teacher_id)",
    "reg(student_id, course_id, score); course(course_id, course_title, teacher_id); teacher(teacher_id, teacher_phone)",
    "reg(student_id, course_id, score); course(course_id, course_title, teacher_id, teacher_phone)",
    "reg(student_id, course_id, score, course_title); teacher(teacher_id, teacher_phone, course_id)"
   ],
   "a": 1,
   "e": "course_title và teacher_id chỉ phụ thuộc một phần vào khóa (course_id): vi phạm 2NF, tách ra bảng course. teacher_phone phụ thuộc bắc cầu qua teacher_id (cột không khóa xác định cột không khóa): vi phạm 3NF, tách ra bảng teacher. Phương án 2 mới tới 2NF vì teacher_phone vẫn phụ thuộc bắc cầu; phương án 1 và 4 vẫn để cột phụ thuộc không đúng khóa.",
   "t": "b6",
   "s": 11
  },
  {
   "q": "order_item(order_id, product_id, qty, unit_price) có (1, p1, 2, 100) và (1, p2, 1, 50). Bảng product hiện có giá p1 = 120, p2 = 50 (giá p1 vừa tăng). Hai báo cáo cho đơn 1:\n```\nA: SELECT SUM(oi.qty * p.price)      FROM order_item oi JOIN product p ON p.id = oi.product_id;\nB: SELECT SUM(oi.qty * oi.unit_price) FROM order_item oi;\n```\nA và B ra bao nhiêu, và con số nào phản ánh đúng đơn đã bán?",
   "o": [
    "A = 290, B = 250; B đúng, vì giá tại thời điểm bán phải lưu ở dòng đơn hàng (phi chuẩn hóa có chủ đích)",
    "A = 290, B = 250; A đúng vì giá lấy từ bảng product là nguồn duy nhất, lưu thêm unit_price là dư thừa sai chuẩn",
    "A = 250, B = 290; B đúng vì đơn hàng luôn cập nhật theo giá mới nhất",
    "A = 250, B = 250; cả hai luôn giống nhau nên chọn cách nào cũng được"
   ],
   "a": 0,
   "e": "A = 2 * 120 + 1 * 50 = 290 dùng giá hiện hành; B = 2 * 100 + 1 * 50 = 250 dùng giá lúc bán. Giá sản phẩm thay đổi theo thời gian nên đơn cũ phải giữ giá đã bán, vì vậy order_item.unit_price là phi chuẩn hóa có chủ đích chứ không phải lỗi 3NF. product.price vẫn giữ để biết giá hiện hành.",
   "t": "b6",
   "s": 12
  },
  {
   "q": "Mỗi user có tối đa một profile và mỗi profile thuộc đúng một user. Thiết kế nào bảo đảm quan hệ 1-1?",
   "o": [
    "profile(id AUTO_INCREMENT PRIMARY KEY, user_id BIGINT NOT NULL, FOREIGN KEY ...) và không UNIQUE trên user_id",
    "Thêm cột profile_id có khóa ngoại vào users, không UNIQUE",
    "Bảng user_profile(user_id, profile_id) với khóa chính ghép (user_id, profile_id)",
    "profile(user_id BIGINT PRIMARY KEY, bio ...) với FOREIGN KEY (user_id) REFERENCES users(id)"
   ],
   "a": 3,
   "e": "1-1 cần khóa ngoại cộng ràng buộc duy nhất: dùng chung khóa chính (user_id vừa là PK vừa là FK) là cách gọn nhất. Phương án 2 cho một user có nhiều profile (1-n); phương án 3 cho nhiều user dùng chung một profile (n-1); phương án 4 là bảng trung gian n-n.",
   "t": "b6",
   "s": 7
  },
  {
   "q": "users(id AUTO_INCREMENT PK, email VARCHAR(100) NOT NULL UNIQUE, name VARCHAR(50) NOT NULL), strict mode, bảng đang rỗng, name không có DEFAULT. Bốn lệnh chạy lần lượt, kết quả của từng lệnh?\n```\n1) INSERT INTO users(email) VALUES ('a@vt.vn');\n2) INSERT INTO users(email, name) VALUES ('b@vt.vn', NULL);\n3) INSERT INTO users(email, name) VALUES ('a@vt.vn', 'Bo');\n4) INSERT INTO users(email, name) VALUES ('a@vt.vn', 'Bo');\n```",
   "o": [
    "1048, 1048, thành công, 1062",
    "1364, 1048, 1062, 1062",
    "1364, 1364, thành công, 1062",
    "1364, 1048, thành công, 1062"
   ],
   "a": 3,
   "e": "Lệnh 1 bỏ qua cột NOT NULL không có DEFAULT: lỗi 1364. Lệnh 2 cố tình gán NULL: lỗi 1048. Vì lệnh 1 lỗi nên a@vt.vn chưa hề được chèn, lệnh 3 thành công; lệnh 4 mới trùng UNIQUE: 1062. Đây là bẫy dễ nghĩ rằng lệnh 1 đã chèn một nửa.",
   "t": "b6",
   "s": 13
  },
  {
   "q": "Hệ thống cần lưu lịch sử tham gia dự án: một người có thể rời rồi vào lại cùng dự án nhiều lần, mỗi lần có ngày vào và ngày ra. Khóa chính nào của project_member hợp lý?",
   "o": [
    "(project_id, user_id), khi vào lại thì ghi đè dòng cũ",
    "(user_id), vì mỗi người chỉ thuộc một dự án tại một thời điểm",
    "(project_id, user_id, joined_at), hoặc id nhân tạo kèm UNIQUE (project_id, user_id, joined_at)",
    "(project_id), và danh sách thành viên lưu trong một cột văn bản"
   ],
   "a": 2,
   "e": "Nếu khóa là (project_id, user_id) thì mỗi cặp chỉ có một dòng, lần vào lại phải ghi đè và mất lịch sử. Thêm joined_at (hoặc id nhân tạo) vào khóa cho phép nhiều giai đoạn của cùng một cặp. Khóa chỉ user_id hoặc project_id không mô tả đúng quan hệ n-n; cột văn bản chứa danh sách vi phạm 1NF.",
   "t": "b6",
   "s": 9
  },
  {
   "q": "Bảng orders có INDEX idx (customer_id, status, created_at). Truy vấn nào dùng được cả ba cột của index để tìm kiếm?",
   "o": [
    "WHERE customer_id > 100 AND status = 'PAID' AND created_at > '2026-01-01'",
    "WHERE customer_id = 1 AND created_at > '2026-01-01' AND status = 'PAID'",
    "WHERE status = 'PAID' AND created_at > '2026-01-01'",
    "WHERE customer_id = 1 AND created_at > '2026-01-01'"
   ],
   "a": 1,
   "e": "Thứ tự các điều kiện AND trong WHERE không quan trọng, optimizer sắp lại theo thứ tự cột index: customer_id = 1 và status = PAID là so bằng, created_at > là khoảng ở cột cuối: dùng đủ 3 cột. Phương án 1 có khoảng ở cột đầu nên các cột sau gần như vô tác dụng; phương án 2 thiếu cột đầu (tiền tố trái); phương án 4 bỏ qua status nên chỉ dùng được customer_id.",
   "t": "b7",
   "s": 4
  },
  {
   "q": "Bảng orders hàng triệu dòng, truy vấn chạy rất nhiều: SELECT status, COUNT(*) FROM orders WHERE customer_id = 7 GROUP BY status. Index nào tốt nhất?",
   "o": [
    "INDEX (customer_id, status)",
    "INDEX (customer_id)",
    "INDEX (status)",
    "INDEX (status, customer_id)"
   ],
   "a": 0,
   "e": "(customer_id, status) vừa tìm nhanh các dòng của khách 7 (so bằng ở cột đầu), vừa chứa sẵn status nên là covering index (Extra: Using index), không cần quay về bảng. INDEX (customer_id) phải đọc bảng để lấy status; INDEX (status) không giúp tìm khách; (status, customer_id) cũng chứa đủ cột nhưng cột đầu không có điều kiện nên phải quét cả index.",
   "t": "b7",
   "s": 6
  },
  {
   "q": "users(ref_no VARCHAR(20), INDEX idx_ref (ref_no)) có 1 triệu dòng. Truy vấn SELECT * FROM users WHERE ref_no = 20260001; có EXPLAIN: type = ALL, possible_keys = idx_ref, key = NULL, rows = 980000. Nguyên nhân và cách sửa?",
   "o": [
    "So sánh cột VARCHAR với hằng số nguyên làm MariaDB ép giá trị từng dòng sang số, mất index; viết '20260001'",
    "Thiếu index trên cột ref_no nên phải chạy CREATE INDEX để tạo mới index",
    "Bảng quá nhỏ nên optimizer cố tình bỏ qua index vì quét bảng nhanh hơn",
    "SELECT * làm mất index; chỉ cần liệt kê tên cột là dùng lại được index"
   ],
   "a": 0,
   "e": "possible_keys cho thấy index tồn tại nhưng không được chọn: khi cột chuỗi so với số, giá trị cột phải được chuyển đổi cho từng dòng (giống bọc hàm lên cột) nên index vô dụng và phải quét toàn bảng. Đổi hằng thành chuỗi '20260001' đưa type về ref/const. 980000 dòng không phải bảng nhỏ; SELECT * chỉ ảnh hưởng covering, không làm index bị bỏ.",
   "t": "b7",
   "s": 9
  },
  {
   "q": "orders(created_at DATETIME) có index trên created_at. Viết lại WHERE YEAR(created_at) = 2026 AND MONTH(created_at) = 2 thế nào để dùng được index mà kết quả y hệt?",
   "o": [
    "created_at BETWEEN '2026-02-01' AND '2026-02-28'",
    "DATE_FORMAT(created_at, '%Y-%m') = '2026-02'",
    "created_at LIKE '2026-02%'",
    "created_at >= '2026-02-01' AND created_at < '2026-03-01'"
   ],
   "a": 3,
   "e": "Giữ nguyên cột ở một vế, biến đổi sang vế giá trị, dùng khoảng nửa mở [đầu tháng, đầu tháng sau). BETWEEN đến '2026-02-28' (tức 00:00:00) bỏ sót các giờ sau 00:00 ngày 28 (và sai khi năm nhuận). DATE_FORMAT và LIKE đều biến đổi cột nên làm mất index.",
   "t": "b7",
   "s": 9
  },
  {
   "q": "Bảng logs 50 triệu dòng ghi liên tục, chèn đang chậm. Hiện có các index: PRIMARY (id), idx_user (user_id), idx_user_time (user_id, created_at), idx_time (created_at). Truy vấn thực tế: WHERE user_id = ?, WHERE user_id = ? AND created_at > ?, và WHERE created_at > ? ORDER BY created_at. Index nên cân nhắc bỏ đầu tiên?",
   "o": [
    "idx_time, vì truy vấn có user_id đã đủ dùng idx_user_time cho mọi trường hợp",
    "idx_user_time, vì idx_user ngắn hơn nên luôn luôn nhanh hơn trong mọi truy vấn",
    "idx_user, vì là tiền tố trái của idx_user_time nên idx_user_time đã phục vụ được truy vấn chỉ có user_id",
    "PRIMARY, vì đã có các index khác thay thế được vai trò của khóa chính"
   ],
   "a": 2,
   "e": "Mỗi index làm chậm INSERT/UPDATE/DELETE và tốn dung lượng. idx_user là tiền tố của idx_user_time nên dư thừa. idx_time vẫn cần: truy vấn chỉ lọc created_at không có user_id, mà theo tiền tố trái idx_user_time không giúp được. PRIMARY là khóa chính (lưu dòng dữ liệu) không bỏ được.",
   "t": "b7",
   "s": 7
  },
  {
   "q": "Bảng t(id, x, y): (1, 5, 0), (2, 7, 0). Mức REPEATABLE READ mặc định, hai phiên A và B (auto-commit) chạy theo thứ tự sau. Ba giá trị cần tìm: (i) COUNT lần 2 của A; (ii) số dòng UPDATE của A báo ảnh hưởng; (iii) COUNT lần 3 của A.\n```\n-- A\nSTART TRANSACTION;\nSELECT COUNT(*) FROM t WHERE x > 0;      -- lần 1: 2\n-- B\nINSERT INTO t VALUES (3, 9, 0);\n-- A\nSELECT COUNT(*) FROM t WHERE x > 0;      -- lần 2: (i)\nUPDATE t SET y = 1 WHERE x > 0;         -- (ii)\nSELECT COUNT(*) FROM t WHERE x > 0;      -- lần 3: (iii)\n```",
   "o": [
    "(i) 2, (ii) 2, (iii) 2",
    "(i) 2, (ii) 3, (iii) 3",
    "(i) 3, (ii) 3, (iii) 3",
    "(i) 2, (ii) 3, (iii) 2"
   ],
   "a": 1,
   "e": "SELECT thường đọc snapshot chụp lần đầu nên lần 2 vẫn là 2 (B chèn xong không lọt vào). UPDATE không đọc snapshot mà làm việc trên dữ liệu mới nhất đã commit và khóa dòng, nên thấy cả dòng 3: ảnh hưởng 3 dòng. Sau đó dòng 3 đã bị chính A sửa nên A nhìn thấy nó: lần 3 ra 3. Đúng với cấu hình mặc định của MariaDB 11.4 (innodb_snapshot_isolation = OFF).",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Ở READ COMMITTED, phiên A đọc balance của tài khoản 1 (100) và COUNT(*) bảng acc (3). Phiên B sửa balance thành 150, chèn tài khoản mới rồi COMMIT. A đọc lại: được 150 và 4. Đây là hiện tượng nào, và nếu A chạy ở REPEATABLE READ của MariaDB thì SELECT lần hai thấy gì?",
   "o": [
    "Dirty read cho cả hai giá trị; ở REPEATABLE READ A vẫn thấy 150 và 4",
    "Non-repeatable read (150) và phantom read (4); ở REPEATABLE READ, A vẫn thấy 100 và 3 nhờ snapshot",
    "Non-repeatable read (150) và phantom (4); ở REPEATABLE READ A thấy 150 nhưng COUNT vẫn 3",
    "Chỉ có phantom read cho cả hai; ở REPEATABLE READ A thấy 100 và 4"
   ],
   "a": 1,
   "e": "Dirty read là đọc dữ liệu chưa COMMIT; ở đây B đã COMMIT nên không phải. Cùng một dòng đổi giá trị là non-repeatable read; cùng điều kiện thấy thêm dòng là phantom read. REPEATABLE READ giữ snapshot từ lần đọc đầu nên SELECT thường của A vẫn thấy 100 và 3 (InnoDB còn chặn cả phantom trong đọc thường, dù chuẩn SQL cho phép).",
   "t": "b7",
   "s": 14
  },
  {
   "q": "Hai giao dịch chuyển tiền: T1 UPDATE tài khoản 1 rồi tài khoản 2; T2 UPDATE tài khoản 2 rồi tài khoản 1, chạy xen kẽ và InnoDB báo lỗi 1213 ở một giao dịch. Cách xử lý đúng nhất?",
   "o": [
    "Cho mọi giao dịch khóa theo cùng thứ tự (vd id tăng dần) và thử lại khi gặp lỗi 1213",
    "Hạ xuống READ UNCOMMITTED để các giao dịch không còn khóa chờ nhau nữa",
    "Tăng innodb_lock_wait_timeout để hai bên có thể chờ nhau lâu hơn nữa",
    "Nâng lên SERIALIZABLE để bảo đảm deadlock không thể xảy ra được nữa"
   ],
   "a": 0,
   "e": "Deadlock là vòng chờ khóa: InnoDB phát hiện và rollback một giao dịch (lỗi 1213), giao dịch kia chạy tiếp. Giảm thiểu bằng cách thống nhất thứ tự khóa và có cơ chế retry. READ UNCOMMITTED chỉ ảnh hưởng đọc, các UPDATE vẫn khóa ghi; tăng timeout không giúp vì deadlock bị phát hiện ngay, không phải hết hạn chờ; SERIALIZABLE càng nhiều khóa càng dễ deadlock.",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Đã bật slow_query_log với long_query_time = 1, nhưng hệ thống vẫn chậm và log gần như trống. Nghi do một câu chạy 0.3 giây nhưng được gọi 20 lần mỗi giây. Cách làm đúng?",
   "o": [
    "Tăng long_query_time lên 5 giây để log gọn hơn và dễ đọc hơn nhiều",
    "Bật general_log vĩnh viễn trên server thật để ghi lại mọi câu lệnh chạy",
    "Chỉ bật log_queries_not_using_indexes vì câu chậm chắc chắn là thiếu index",
    "Hạ long_query_time (vd 0.1 giây) trong một lúc đo, rồi dùng mysqldumpslow/pt-query-digest xếp theo tổng thời gian để thấy câu ngắn mà gọi nhiều"
   ],
   "a": 3,
   "e": "Slow log chỉ ghi câu vượt ngưỡng, nên câu 0.3 giây không xuất hiện, dù tổng thời gian 20 lần/giây rất lớn. Hạ ngưỡng tạm thời rồi gom nhóm câu theo tổng thời gian và số lần. Quy trình: bật log, phân tích, EXPLAIN và tối ưu, đo lại. general_log rất nặng, không bật vĩnh viễn; câu có index vẫn có thể chậm vì gọi quá nhiều.",
   "t": "b7",
   "s": 11
  },
  {
   "q": "Bean prototype được tiêm vào bean singleton qua constructor. Controller gọi notificationService.send() ba lần. Có bao nhiêu đối tượng Draft được dùng?\n```\n@Component @Scope(\"prototype\")\nclass Draft { }\n\n@Service\nclass NotificationService {\n    private final Draft draft;\n    NotificationService(Draft draft) { this.draft = draft; }\n    void send() { System.out.println(System.identityHashCode(draft)); }\n}\n```",
   "o": [
    "Ba: mỗi lần gọi send() Spring tạo một Draft mới vì scope prototype",
    "Hai: lần gọi đầu và lần gọi cuối dùng hai đối tượng khác nhau",
    "Một: Draft chỉ được tiêm một lần khi tạo singleton, cả ba lần gọi dùng cùng đối tượng",
    "Không có: Spring báo lỗi vì không tiêm prototype vào singleton"
   ],
   "a": 2,
   "e": "Scope prototype nghĩa là mỗi lần container được xin bean thì tạo mới; nhưng việc xin chỉ xảy ra một lần, lúc singleton NotificationService được tạo và nhận Draft qua constructor. Từ đó trường draft giữ mãi một đối tượng. Muốn mỗi lần gọi một Draft mới phải xin lại từ container, ví dụ ObjectProvider<Draft>.getObject().",
   "t": "sp",
   "s": 3
  },
  {
   "q": "Ba bean tiêm vào Notifier như sau; kết quả tiêm đúng là gì?\n```\ninterface Sender { }\n@Component @Primary class SmsSender implements Sender { }\n@Component class LogSender implements Sender { }\n\n@Service\nclass Notifier {\n    Notifier(Sender a, @Qualifier(\"logSender\") Sender b, List<Sender> all) { ... }\n}\n```",
   "o": [
    "a = SmsSender, b = SmsSender, all chỉ chứa SmsSender",
    "a = LogSender, b = LogSender, all chứa 2 bean",
    "a = SmsSender, b = LogSender, all chứa 2 bean",
    "Báo NoUniqueBeanDefinitionException ở tham số a vì có hai bean cùng kiểu"
   ],
   "a": 2,
   "e": "@Primary đặt bean ưu tiên mặc định, nên tham số a (không chỉ định gì) nhận SmsSender. @Qualifier chọn đích danh theo tên bean (logSender là tên mặc định của LogSender) nên b = LogSender, và Qualifier được xét trước Primary. Tiêm List<Sender> gom mọi bean cùng kiểu: 2 phần tử.",
   "t": "sp",
   "s": 6
  },
  {
   "q": "application.yml đặt server.port = 8080; application-prod.yml đặt 8081; profile prod đang bật (spring.profiles.active=prod). Biến môi trường SERVER_PORT = 9090. Chạy một lần không tham số, một lần thêm --server.port=7070 trên dòng lệnh. Cổng thực tế của hai lần chạy?",
   "o": [
    "8081 và 7070",
    "9090 và 7070",
    "9090 và 9090",
    "8081 và 8081"
   ],
   "a": 1,
   "e": "Khi nhiều nguồn trùng khóa, nguồn ưu tiên cao hơn thắng: tham số dòng lệnh cao hơn biến môi trường, biến môi trường cao hơn file cấu hình (kể cả application-prod.yml). Lần 1 biến môi trường thắng file: 9090. Lần 2 dòng lệnh thắng tất cả: 7070. File riêng theo profile chỉ ghi đè file chung, không ghi đè biến môi trường.",
   "t": "sp",
   "s": 8
  },
  {
   "q": "Ứng dụng Spring Boot sau khởi động như thế nào?\n```\n@Service\nclass ReportService {\n    @Autowired private ReportRepo repo;\n    ReportService() { System.out.println(repo.count()); }\n}\n```",
   "o": [
    "Không khởi động: constructor chạy trước khi tiêm trường, repo còn null nên NPE (bọc trong BeanCreationException)",
    "Khởi động bình thường và in số dòng của repo vì @Autowired chạy trước constructor",
    "Khởi động bình thường nhưng in 0 vì bảng của repo đang rỗng",
    "Báo lỗi biên dịch vì trường private không được phép gắn @Autowired"
   ],
   "a": 0,
   "e": "Vòng đời singleton: gọi constructor, rồi mới tiêm phụ thuộc, rồi @PostConstruct. Với field injection, lúc constructor chạy repo chưa được gán nên repo.count() gây NPE và bean không tạo được. Dùng constructor injection (repo là tham số, trường final) hoặc chuyển logic sang @PostConstruct. Đây cũng là lý do constructor injection được khuyến nghị.",
   "t": "sp",
   "s": 7
  },
  {
   "q": "Có ba bean: LogNotifier (@Profile(\"dev\")), SmsNotifier (@Profile(\"prod\")), EmailNotifier (@Profile(\"!prod\")). Lớp OrderService có constructor OrderService(Notifier notifier). Chạy với spring.profiles.active=dev thì sao?",
   "o": [
    "Khởi động bình thường và dùng LogNotifier vì profile dev đang được bật đích danh",
    "Khởi động bình thường và dùng EmailNotifier vì được khai báo sau cùng trong mã",
    "Khởi động bình thường nhưng notifier là null vì không có profile nào khớp hoàn toàn",
    "Không khởi động: LogNotifier và EmailNotifier cùng đăng ký, tên tham số notifier không khớp bean nào (NoUniqueBeanDefinitionException)"
   ],
   "a": 3,
   "e": "@Profile(\"dev\") bật LogNotifier; @Profile(\"!prod\") bật EmailNotifier ở mọi profile khác prod, trong đó có dev. SmsNotifier không đăng ký. Hai bean cùng kiểu Notifier mà không có @Primary hay @Qualifier, và tên tham số \"notifier\" không trùng tên bean nào nên Spring ném NoUniqueBeanDefinitionException. Ví dụ cho thấy bật profile có thể làm nhiều bean cùng xuất hiện.",
   "t": "sp",
   "s": 9
  }
 ]
};
