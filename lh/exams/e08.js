window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.exams["e08"] = {
 "title": "Đề 8 · Spring, Java & HTTP tổng hợp",
 "level": "Vừa",
 "minutes": 75,
 "desc": "Đề tổng hợp 60 câu: Java core, môi trường Gradle, HTTP/REST, SQL cơ bản và nâng cao, thiết kế CSDL, tối ưu truy vấn, trọng tâm Spring Core và Spring Boot 3 (IoC/DI, bean, scope, cấu hình, profile, auto-configuration, REST controller, @Transactional). Môi trường JDK 21, MariaDB 11.4.",
 "qs": [
  {
   "q": "Đoạn code sau in ra gì?\n```\nString s = \"spring-boot\";\nSystem.out.println(s.indexOf('-') + \" \" + s.substring(7).toUpperCase() + \" \" + s.charAt(s.length() - 1));\n```",
   "o": [
    "6 BOOT o",
    "7 BOOT t",
    "6 BOOT t",
    "6 OOT t"
   ],
   "a": 2,
   "e": "indexOf('-') = 6 (đếm từ 0: s,p,r,i,n,g,-). substring(7) lấy từ chỉ số 7 đến hết là \"boot\" nên in hoa thành BOOT. charAt(length-1) là ký tự cuối, tức t.",
   "t": "b1",
   "s": 7
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nint i = 5;\nint j = i++ + ++i;\nint k = -7 / 2;\nint m = -7 % 3;\nSystem.out.println(j + \" \" + i + \" \" + k + \" \" + m + \" \" + Math.floorMod(-7, 3));\n```",
   "o": [
    "12 7 -3 -1 2",
    "12 7 -4 2 2",
    "11 7 -3 -1 -1",
    "12 6 -3 -1 2"
   ],
   "a": 0,
   "e": "i++ trả về 5 rồi i thành 6; ++i tăng lên 7 rồi trả về 7; j = 5 + 7 = 12 và i = 7. Chia số nguyên cắt về 0: -7 / 2 = -3. Phần dư cùng dấu số bị chia: -7 % 3 = -1. Math.floorMod(-7, 3) luôn không âm khi số chia dương nên cho 2.",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nBigDecimal x = BigDecimal.valueOf(0.1).add(BigDecimal.valueOf(0.2));\nBigDecimal y = new BigDecimal(0.1).add(new BigDecimal(0.2));\nBigDecimal z = new BigDecimal(\"0.3\");\nSystem.out.println(x.equals(z) + \" \" + y.equals(z) + \" \"\n    + BigDecimal.valueOf(2.50) + \" \" + new BigDecimal(\"2.50\").scale());\n```",
   "o": [
    "true true 2.5 2",
    "false false 2.50 2",
    "true false 2.50 1",
    "true false 2.5 2"
   ],
   "a": 3,
   "e": "BigDecimal.valueOf(double) dùng chuỗi Double.toString nên được 0.1 và 0.2 \"sạch\"; tổng 0.3 có scale 1, equals với \"0.3\" là true. new BigDecimal(0.1) lấy đúng giá trị nhị phân của double (0.1000000000000000055...), nên tổng không bằng 0.3: false. valueOf(2.50) đổi 2.5 thành \"2.5\"; \"2.50\" có scale 2.",
   "t": "b1",
   "s": 2
  },
  {
   "q": "Đoạn code sau in ra gì? (f in ra tham số của nó kèm một dấu cách rồi trả lại chính nó)\n```\nstatic String f(String t) { System.out.print(t + \" \"); return t; }\n\nOptional<String> o = Optional.of(\"A\");\nSystem.out.print(o.orElse(f(\"X\")) + \"|\");\nSystem.out.print(o.orElseGet(() -> f(\"Y\")) + \"|\");\n```",
   "o": [
    "A|A|",
    "X A|A|",
    "X A|Y A|",
    "X A|X A|"
   ],
   "a": 1,
   "e": "orElse nhận một giá trị đã được tính sẵn nên f(\"X\") luôn chạy dù Optional có giá trị. orElseGet nhận Supplier chỉ được gọi khi Optional rỗng, nên f(\"Y\") không chạy. Kết quả: \"X A|\" rồi \"A|\".",
   "t": "b1",
   "s": 5
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nclass P {\n    int x;\n    P(int x) { this.x = x; }\n    public boolean equals(P o) { return x == o.x; }\n}\n\nP p = new P(1), q = new P(1);\nObject r = q;\nList<P> l = List.of(p);\nSystem.out.println(p.equals(q) + \" \" + p.equals(r) + \" \" + l.contains(q));\n```",
   "o": [
    "true true true",
    "true false false",
    "false false false",
    "true true false"
   ],
   "a": 1,
   "e": "equals(P) là overload chứ không phải override equals(Object). p.equals(q) chọn overload theo kiểu khai báo P nên so x và cho true. p.equals(r) có đối số kiểu Object nên gọi equals(Object) của Object (so tham chiếu): false. List.contains luôn gọi equals(Object), nên cũng false. Dùng @Override sẽ bắt lỗi này lúc biên dịch.",
   "t": "b1",
   "s": 15
  },
  {
   "q": "Đoạn code sau cho kết quả nào?\n```\nList<Integer> l = Arrays.asList(1, 2, 3);\nl.set(0, 9);\nSystem.out.print(l + \" \");\nl.add(4);\nSystem.out.print(l);\n```",
   "o": [
    "In \"[9, 2, 3] [9, 2, 3, 4]\"",
    "Ném UnsupportedOperationException ngay ở l.set(0, 9), không in gì",
    "In \"[1, 2, 3] [1, 2, 3, 4]\"",
    "In \"[9, 2, 3] \" rồi ném UnsupportedOperationException ở l.add(4)"
   ],
   "a": 3,
   "e": "Arrays.asList trả danh sách kích thước cố định nhưng cho phép sửa phần tử, nên set hợp lệ và in [9, 2, 3]. add làm đổi kích thước nên ném UnsupportedOperationException. List.of thì bất biến hoàn toàn, cả set cũng lỗi.",
   "t": "b1",
   "s": 10
  },
  {
   "q": "Đoạn code sau chạy ra sao?\n```\nList<Integer> r = new ArrayList<>(List.of(1, 2, 3, 4));\nfor (int x : r) {\n    if (x == 3) r.remove(Integer.valueOf(x));\n}\nSystem.out.println(r);\n```",
   "o": [
    "In [1, 2, 4], không có exception",
    "Ném ConcurrentModificationException",
    "In [1, 2, 3, 4]",
    "In [1, 2]"
   ],
   "a": 0,
   "e": "Sau khi xóa phần tử 3 (chỉ số 2), size còn 3 và con trỏ iterator cũng bằng 3 nên hasNext() trả false, vòng lặp thoát mà không kiểm tra modCount. Đây là trường hợp đặc biệt khi xóa phần tử kế cuối; xóa x == 2 thì sẽ ném ConcurrentModificationException. Cách an toàn là removeIf hoặc Iterator.remove.",
   "t": "b1",
   "s": 10
  },
  {
   "q": "Đoạn code sau trả về gì?\n```\nList<String> w = List.of(\"kiwi\", \"fig\", \"apple\", \"plum\", \"date\");\nSystem.out.println(w.stream()\n    .filter(s -> s.length() == 4)\n    .map(String::toUpperCase)\n    .sorted()\n    .collect(Collectors.toList()));\n```",
   "o": [
    "[KIWI, PLUM, DATE]",
    "[DATE, KIWI]",
    "[DATE, KIWI, PLUM]",
    "[FIG, DATE, KIWI, PLUM]"
   ],
   "a": 2,
   "e": "filter giữ kiwi, plum, date (đủ 4 ký tự), map đổi sang in hoa, sorted sắp theo thứ tự chữ cái: DATE, KIWI, PLUM. \"fig\" (3) và \"apple\" (5) bị loại.",
   "t": "b1",
   "s": 13
  },
  {
   "q": "Cho đoạn code sau, phát biểu nào đúng?\n```\nint count = 0;\nList<String> names = List.of(\"An\", \"Bình\");\nnames.forEach(n -> count++);\nSystem.out.println(count);\n```",
   "o": [
    "Không biên dịch được vì lambda chỉ dùng được biến cục bộ effectively final",
    "Biên dịch được, chạy xong và in ra giá trị 2 cho biến count",
    "Biên dịch được nhưng lúc chạy sẽ ném ra một exception",
    "Biên dịch được và in 0 vì lambda chạy trên một bản sao của biến"
   ],
   "a": 0,
   "e": "Biến cục bộ được lambda bắt phải là final hoặc effectively final (không bị gán lại). count++ gán lại nên compiler báo lỗi. Cách sửa: dùng names.size(), AtomicInteger hoặc stream().count().",
   "t": "b1",
   "s": 12
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nrecord R(int[] a, List<Integer> l) {}\n\nR r1 = new R(new int[]{1}, List.of(1));\nR r2 = new R(new int[]{1}, List.of(1));\nR r3 = new R(r1.a(), List.of(1));\nSystem.out.println(r1.equals(r2) + \" \" + r1.equals(r3) + \" \" + r1.l().equals(r2.l()));\n```",
   "o": [
    "true true true",
    "false false true",
    "false true true",
    "true false true"
   ],
   "a": 2,
   "e": "equals của record so từng thành phần bằng equals của thành phần đó. Với mảng, equals là so tham chiếu: r1 và r2 có hai mảng khác nhau nên false; r3 dùng chung mảng của r1 nên true. List.of(1) so theo nội dung nên l bằng nhau. Vì vậy nên tránh mảng làm thành phần record nếu cần so sánh theo giá trị.",
   "t": "b1",
   "s": 15
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nTreeMap<Integer, String> tm = new TreeMap<>(Map.of(10, \"a\", 20, \"b\", 30, \"c\"));\nSystem.out.println(tm.floorKey(25) + \" \" + tm.ceilingKey(25) + \" \"\n    + tm.higherKey(30) + \" \" + tm.headMap(20) + \" \" + tm.firstEntry().getValue());\n```",
   "o": [
    "20 30 null {10=a, 20=b} a",
    "20 30 null {10=a} a",
    "20 30 null {10=a} 10",
    "20 20 null {10=a} a"
   ],
   "a": 1,
   "e": "floorKey(25) là khoá lớn nhất không vượt quá 25: 20. ceilingKey(25) là khoá nhỏ nhất không nhỏ hơn 25: 30. higherKey(30) cần khoá lớn hơn hẳn 30 nên không có: null. headMap(20) mặc định không gồm 20 (exclusive) nên chỉ có {10=a}. firstEntry() là 10=a nên getValue() là \"a\".",
   "t": "b1",
   "s": 8
  },
  {
   "q": "Đoạn code sau in ra gì?\n```java\nMap<String, Integer> m = new LinkedHashMap<>(16, 0.75f, true) {\n    @Override\n    protected boolean removeEldestEntry(Map.Entry<String, Integer> e) {\n        return size() > 2;\n    }\n};\nm.put(\"a\", 1);\nm.put(\"b\", 2);\nm.get(\"a\");\nm.put(\"c\", 3);\nSystem.out.println(m.keySet());\n```",
   "o": [
    "[b, c]",
    "[a, b]",
    "[c, a]",
    "[a, c]"
   ],
   "a": 3,
   "e": "Tham số true bật access-order: get(\"a\") chuyển a xuống cuối thứ tự, nên thứ tự là b, a. Thêm c cho b, a, c (size 3 > 2) nên removeEldestEntry xoá phần tử cũ nhất (ít được dùng gần đây nhất) là b. Còn lại a rồi c, in [a, c]. Đây là cách làm LRU cache đơn giản.",
   "t": "b1",
   "s": 8
  },
  {
   "q": "Đoạn code sau in ra gì?\n```\nint m = Integer.MAX_VALUE;\nSystem.out.print((m + 1) + \" \");\ntry {\n    Math.addExact(m, 1);\n} catch (ArithmeticException e) {\n    System.out.print(\"AE\");\n}\n```",
   "o": [
    "2147483648 AE",
    "-2147483648 (không in AE)",
    "Ném ArithmeticException ở (m + 1)",
    "-2147483648 AE"
   ],
   "a": 3,
   "e": "Phép + trên int tràn âm thầm và quay vòng thành -2147483648, không có exception. Math.addExact kiểm tra tràn và ném ArithmeticException nên khối catch in AE.",
   "t": "b1",
   "s": 1
  },
  {
   "q": "Đoạn code sau cho kết quả nào?\n```\nStream<Integer> s = Stream.of(1, 2, 3);\ns.forEach(System.out::print);\ns.forEach(System.out::print);\n```",
   "o": [
    "In 123123",
    "In 123 rồi ném IllegalStateException ở lần forEach thứ hai",
    "In 123 rồi lần hai không in gì",
    "Lỗi biên dịch vì dùng stream hai lần"
   ],
   "a": 1,
   "e": "Stream chỉ dùng được một lần, sau thao tác kết thúc (forEach) nó đã bị đóng. Dùng lại sẽ ném IllegalStateException (\"stream has already been operated upon or closed\") lúc chạy, không phải lỗi biên dịch.",
   "t": "b1",
   "s": 14
  },
  {
   "q": "Trên Windows, bạn đã đặt JAVA_HOME trỏ tới JDK 21 nhưng gõ java -version trong terminal vẫn ra Java 8. Nguyên nhân hợp lý nhất?",
   "o": [
    "JAVA_HOME phải trỏ vào thư mục bin chứ không phải thư mục gốc của JDK",
    "Gradle chưa được sync lại nên lệnh java chưa đổi",
    "Trong Path vẫn còn thư mục java 8 đứng trước %JAVA_HOME%\\bin",
    "javac và java luôn dùng chung một phiên bản nên lệnh bị lỗi"
   ],
   "a": 2,
   "e": "Lệnh java được hệ điều hành tìm theo Path, và mục đứng trước thắng. JAVA_HOME là biến riêng để công cụ như Gradle biết JDK ở đâu, không quyết định lệnh java. Cần đưa %JAVA_HOME%\\bin lên trước và mở terminal mới.",
   "t": "b2",
   "s": 3
  },
  {
   "q": "Khác biệt chính giữa gradle và gradlew là gì?",
   "o": [
    "gradlew là wrapper: tải và dùng đúng phiên bản Gradle ghi trong gradle-wrapper.properties, còn gradle dùng bản cài sẵn trên máy",
    "gradlew chỉ chạy được trên Windows, còn gradle chỉ chạy được trên Linux và macOS",
    "gradle dùng để chạy test của dự án, còn gradlew chỉ dùng để biên dịch mã nguồn",
    "gradlew là bản Gradle mới nhất, tự động cập nhật mỗi khi bạn mở dự án"
   ],
   "a": 0,
   "e": "Wrapper (gradlew) đọc distributionUrl để cả nhóm dùng cùng một phiên bản Gradle, không phụ thuộc bản cài trên từng máy. Cần chạy từ thư mục chứa settings.gradle.kts.",
   "t": "b2",
   "s": 10
  },
  {
   "q": "Gradle in ra \"5 actionable tasks: 1 executed, 4 up-to-date\". Điều này có nghĩa là gì?",
   "o": [
    "4 task chạy thất bại nhưng không ảnh hưởng kết quả",
    "4 task đã được chạy ở chế độ nền (background)",
    "4 task bị bỏ qua vì đầu vào và đầu ra không đổi so với lần chạy trước",
    "4 task chưa được hỗ trợ ở phiên bản Gradle hiện tại"
   ],
   "a": 2,
   "e": "Task up-to-date nghĩa là Gradle xác định đầu vào không đổi nên không cần chạy lại, giúp build nhanh. Khi gọi một task, Gradle cũng chạy cả chuỗi task phụ thuộc.",
   "t": "b2",
   "s": 11
  },
  {
   "q": "Muốn đổi tên project và muốn thêm thư viện spring-boot-starter-web vào dự án Gradle Kotlin DSL, bạn sửa lần lượt ở file nào?",
   "o": [
    "settings.gradle.kts (tên project) và build.gradle.kts (dependencies)",
    "build.gradle.kts cho cả hai việc",
    "settings.gradle.kts cho cả hai việc",
    "gradle-wrapper.properties và settings.gradle.kts"
   ],
   "a": 0,
   "e": "settings.gradle.kts khai báo rootProject.name và các module. build.gradle.kts chứa plugin, dependencies và cấu hình build. gradle-wrapper.properties chỉ ghi phiên bản Gradle.",
   "t": "b2",
   "s": 9
  },
  {
   "q": "Lệnh sau báo \"Error: Could not find or load main class an\" dù lớp Hello có hàm main. Nguyên nhân là gì?\n```\njava an Hello\n```",
   "o": [
    "Chưa chạy javac nên chưa có file Hello.class để JVM nạp và thực thi",
    "JAVA_HOME trỏ nhầm sang JDK 8 nên JVM không nhận ra lớp Hello",
    "Hàm main thiếu từ khóa static nên JVM không nạp được lớp Hello",
    "Tham số \"an\" đứng trước tên class nên JVM coi \"an\" là class cần chạy; phải viết java Hello an"
   ],
   "a": 3,
   "e": "Tên class là vạch chia trong lệnh java: bên trái là phần của JVM (-D, -Xmx, -cp), bên phải là tham số truyền vào String[] args. Ở java an Hello, JVM lấy \"an\" làm tên class nên không tìm thấy (ClassNotFoundException: an). Đúng cú pháp là java Hello an. Nếu chỉ thiếu file .class thì lỗi sẽ nêu Hello chứ không nêu an.",
   "t": "b2",
   "s": 7
  },
  {
   "q": "Client gửi POST /projects tạo dự án thành công. Phản hồi chuẩn REST nên là gì?",
   "o": [
    "200 OK kèm header ETag của tài nguyên",
    "201 Created kèm header Location chứa địa chỉ tài nguyên mới",
    "204 No Content, không có body và không có header nào",
    "202 Accepted kèm header Retry-After cho lần hỏi lại"
   ],
   "a": 1,
   "e": "POST tạo mới thành công trả 201 Created, header Location trỏ tới tài nguyên vừa tạo (ví dụ /projects/9). 204 dành cho thành công không có body như DELETE.",
   "t": "b3",
   "s": 3
  },
  {
   "q": "Người dùng chưa đăng nhập gọi GET /me bị từ chối; sau khi đăng nhập bằng tài khoản thường lại gọi DELETE /admin/users/5 cũng bị từ chối. Hai mã trạng thái lần lượt là gì?",
   "o": [
    "403 rồi 401",
    "401 rồi 403",
    "401 rồi 401",
    "403 rồi 404"
   ],
   "a": 1,
   "e": "401 Unauthorized thật ra là chưa xác thực (không biết bạn là ai). 403 Forbidden là đã biết bạn nhưng không đủ quyền. Mẹo: 401 = \"bạn là ai?\", 403 = \"tôi biết bạn nhưng không cho vào\".",
   "t": "b3",
   "s": 4
  },
  {
   "q": "POST /projects với code \"PRJ-01\" đã tồn tại trong hệ thống (JSON hợp lệ, đầy đủ trường). Mã nào phù hợp nhất?",
   "o": [
    "400 Bad Request",
    "404 Not Found",
    "415 Unsupported Media Type",
    "409 Conflict"
   ],
   "a": 3,
   "e": "Dữ liệu đúng định dạng nhưng xung đột với trạng thái hiện có (trùng mã) nên dùng 409. 400 là sai dạng (JSON hỏng, thiếu trường). 422 dùng khi đúng dạng nhưng sai nghiệp vụ, không phải xung đột với dữ liệu sẵn có.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Gọi DELETE /projects/5 hai lần liên tiếp (project 5 đang tồn tại): lần 1 trả 204, lần 2 trả 404. Phát biểu nào đúng về tính idempotent?",
   "o": [
    "DELETE vẫn idempotent: sau cả hai lần trạng thái server như nhau (project 5 không còn), dù mã trả về có thể khác",
    "DELETE không idempotent vì hai lần gọi trả về hai mã khác nhau 204 và 404",
    "DELETE chỉ idempotent khi lần gọi thứ hai cũng trả 204 giống lần đầu tiên",
    "DELETE không idempotent vì lần thứ hai sẽ xoá thêm một project khác trong hệ thống"
   ],
   "a": 0,
   "e": "Idempotent nói về tác động lên trạng thái server: gọi một lần hay nhiều lần với cùng yêu cầu thì kết quả cuối giống nhau. Sau lần 1 project 5 đã mất, lần 2 không đổi gì thêm, nên DELETE idempotent. Mã phản hồi được phép khác (204 rồi 404) mà không làm mất tính chất này. POST mới là method không idempotent.",
   "t": "b3",
   "s": 2
  },
  {
   "q": "Client đã lưu cache GET /projects/5 với ETag \"v3\". Lần sau client muốn kiểm tra xem còn dùng được không. Cách đúng là gì?",
   "o": [
    "Gửi If-Match: \"v3\"; nếu chưa đổi server trả 304 Not Modified",
    "Gửi Accept: \"v3\"; nếu chưa đổi server trả 204",
    "Gửi If-None-Match: \"v3\"; nếu chưa đổi server trả 304 Not Modified không có body",
    "Gửi Content-Type: \"v3\"; nếu chưa đổi server trả 412"
   ],
   "a": 2,
   "e": "If-None-Match dùng cho cache khi GET: ETag còn khớp thì 304, client dùng bản đã lưu. If-Match dùng cho PUT/PATCH để chống ghi đè.",
   "t": "b3",
   "s": 7
  },
  {
   "q": "Hai người cùng sửa dự án 5. A đã lưu xong (ETag đổi thành \"v4\"). B gửi PUT /projects/5 với If-Match: \"v3\". Server dùng optimistic locking sẽ trả về gì?",
   "o": [
    "412 Precondition Failed",
    "428 Precondition Required",
    "409 Not Modified",
    "304 Not Modified"
   ],
   "a": 0,
   "e": "If-Match không còn khớp ETag hiện tại nên trả 412 Precondition Failed và không ghi đè dữ liệu của A. 428 chỉ dùng khi client không gửi If-Match mà server bắt buộc phải có.",
   "t": "b3",
   "s": 8
  },
  {
   "q": "Trang https://app.example.com gọi API. Origin nào dưới đây CÙNG origin với trang này?",
   "o": [
    "http://app.example.com",
    "https://api.example.com",
    "https://app.example.com:443",
    "https://app.example.com:8443"
   ],
   "a": 2,
   "e": "Origin = scheme + host + port. Cổng mặc định của https là 443 nên https://app.example.com:443 trùng. Đổi scheme (http), host (api) hoặc port (8443) đều là khác origin.",
   "t": "b3",
   "s": 12
  },
  {
   "q": "Cookie chứa refresh token được đặt thuộc tính HttpOnly. Mục đích chính là gì?",
   "o": [
    "Cookie chỉ được gửi đi qua kết nối HTTPS, không gửi qua HTTP thường",
    "Mã JavaScript trên trang không đọc được cookie, giảm rủi ro lộ token qua XSS",
    "Cookie không bao giờ được gửi sang bất kỳ site nào khác với site gốc",
    "Cookie tự động hết hạn ngay sau khi người dùng đóng tab trình duyệt"
   ],
   "a": 1,
   "e": "HttpOnly chặn document.cookie đọc cookie. Việc chỉ gửi qua HTTPS là thuộc tính Secure, còn SameSite kiểm soát việc gửi cookie giữa các site để chống CSRF.",
   "t": "b3",
   "s": 10
  },
  {
   "q": "Gọi API bằng Postman thành công, nhưng từ trang web chạy ở http://localhost:3000 gọi tới http://localhost:8080 thì trình duyệt báo lỗi CORS. Phát biểu nào đúng?",
   "o": [
    "Server đang sập nên Postman mới gọi được nhờ thử lại nhiều lần",
    "CORS là cơ chế phân quyền của server, cần thêm JWT thì mới hết lỗi",
    "Chỉ cần đổi method từ GET sang POST là trình duyệt hết báo lỗi CORS",
    "Trình duyệt chặn vì khác origin; server cần trả Access-Control-Allow-Origin cho origin giao diện"
   ],
   "a": 3,
   "e": "CORS là chính sách của trình duyệt, Postman không áp dụng. Hai cổng khác nhau là khác origin. Server phải trả header cho phép (và trả lời preflight OPTIONS khi cần). CORS không thay thế xác thực hay phân quyền.",
   "t": "b3",
   "s": 12
  },
  {
   "q": "Lấy danh sách task của dự án có id 5 và chỉ lấy các task có trạng thái OPEN. URL nào theo đúng quy ước REST?",
   "o": [
    "GET /getTasks?projectId=5&status=OPEN",
    "POST /projects/5/tasks/search/OPEN",
    "GET /project/5/listOpenTasks",
    "GET /projects/5/tasks?status=OPEN"
   ],
   "a": 3,
   "e": "REST đặt tài nguyên trong URL bằng danh từ số nhiều, quan hệ cha con thể hiện bằng đường dẫn lồng (/projects/5/tasks), còn lọc dùng query string (?status=OPEN). Method GET đã diễn tả việc đọc nên không thêm động từ như get hay list vào URL, và đọc dữ liệu không dùng POST.",
   "t": "b3",
   "s": 13
  },
  {
   "q": "Client gửi PATCH tới một endpoint mà API chỉ hỗ trợ GET và PUT. Server nên trả mã nào và kèm header gì?",
   "o": [
    "404 Not Found kèm header Location",
    "405 Method Not Allowed kèm header Allow: GET, PUT",
    "400 Bad Request kèm header Accept",
    "403 Forbidden kèm header WWW-Authenticate"
   ],
   "a": 1,
   "e": "405 báo method không được hỗ trợ trên tài nguyên này, và header Allow liệt kê các method hợp lệ. 404 là không có tài nguyên, 403 là thiếu quyền.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Một client gọi API quá nhiều lần trong một phút, vượt hạn mức cho phép. Server nên phản hồi thế nào?",
   "o": [
    "403 Forbidden kèm header Allow",
    "413 Content Too Large kèm header Retry-After",
    "429 Too Many Requests kèm header Retry-After",
    "401 Unauthorized kèm header WWW-Authenticate"
   ],
   "a": 2,
   "e": "429 Too Many Requests dành cho giới hạn tần suất, header Retry-After cho client biết bao lâu sau thì thử lại. 403 là không có quyền, 413 là body hoặc file quá lớn, 401 là chưa xác thực. Header Allow đi kèm 405, WWW-Authenticate đi kèm 401.",
   "t": "b3",
   "s": 4
  },
  {
   "q": "Người dùng gõ https://shop.example.com vào trình duyệt, hệ thống dùng NGINX làm reverse proxy trước ứng dụng Spring Boot (cổng 8080). Trình tự đúng là gì?",
   "o": [
    "DNS đổi tên miền ra IP, trình duyệt kết nối TLS tới NGINX cổng 443, NGINX chuyển tiếp vào app cổng nội bộ",
    "NGINX đổi tên miền ra IP rồi DNS chuyển tiếp request vào Spring Boot ở cổng 8080",
    "Trình duyệt kết nối thẳng cổng 8080 của Spring Boot, NGINX chỉ có việc cấp chứng chỉ TLS",
    "Spring Boot mã hóa TLS trước rồi NGINX mới phân giải tên miền ra địa chỉ IP"
   ],
   "a": 0,
   "e": "DNS phân giải tên miền thành IP. TLS mã hóa đường truyền giữa trình duyệt và máy chủ (thường kết thúc tại NGINX). NGINX nhận 80/443 và chuyển tiếp vào ứng dụng đang chạy cổng nội bộ.",
   "t": "b3",
   "s": 16
  },
  {
   "q": "Client gửi POST với body JSON và muốn nhận phản hồi dạng JSON. Hai header nào được dùng tương ứng?",
   "o": [
    "Accept: application/json cho body gửi đi và Content-Type: application/json cho định dạng muốn nhận",
    "If-Match: application/json cho cả hai chiều",
    "Content-Type: application/json cho body gửi đi và Accept: application/json cho định dạng muốn nhận",
    "Allow: application/json cho body và Location: application/json cho phản hồi"
   ],
   "a": 2,
   "e": "Content-Type mô tả định dạng của nội dung đang được gửi, còn Accept cho biết client muốn nhận định dạng nào. Nếu server không đáp ứng được Accept thì có thể trả 406, còn Content-Type không hỗ trợ thì trả 415.",
   "t": "b3",
   "s": 6
  },
  {
   "q": "Bảng note có dữ liệu bên dưới. Câu lệnh trả về gì?\n```\nid  text\n1   a\n2   NULL\n3   b\n4   NULL\n5   c\n```\n```\nSELECT COUNT(*), COUNT(text) FROM note;\n```",
   "o": [
    "5 và 3",
    "5 và 5",
    "3 và 3",
    "3 và 5"
   ],
   "a": 0,
   "e": "COUNT(*) đếm mọi dòng (5). COUNT(cột) bỏ qua giá trị NULL nên chỉ đếm 3 dòng có text.",
   "t": "b4",
   "s": 14
  },
  {
   "q": "Bảng tag(name VARCHAR(10) UNIQUE) đang có một dòng ('x'). Auto-commit bật, InnoDB. Chạy lệnh sau, rồi SELECT COUNT(*) FROM tag thì kết quả là gì?\n```sql\nINSERT INTO tag (name) VALUES ('y'), ('z'), ('x');\n```",
   "o": [
    "3: 'y' và 'z' được ghi, chỉ dòng 'x' bị từ chối",
    "4: UNIQUE chỉ cảnh báo nên cả ba dòng vẫn được ghi",
    "0: lỗi làm bảng bị xoá sạch kể cả dòng 'x' cũ",
    "1: cả câu INSERT bị huỷ, bảng vẫn chỉ có dòng 'x' cũ"
   ],
   "a": 3,
   "e": "Dòng thứ ba ('x') vi phạm UNIQUE nên lỗi 1062 Duplicate entry xảy ra. Một INSERT nhiều dòng là nguyên tử: khi một dòng lỗi, cả câu bị huỷ, 'y' và 'z' không được ghi. Dòng 'x' cũ không bị ảnh hưởng nên COUNT(*) = 1. UNIQUE là ràng buộc cứng, không chỉ là cảnh báo.",
   "t": "b4",
   "s": 5
  },
  {
   "q": "Bảng item có id từ 1 đến 10. Câu lệnh sau trả về những id nào, theo thứ tự?\n```\nSELECT id FROM item ORDER BY id DESC LIMIT 3 OFFSET 2;\n```",
   "o": [
    "10, 9, 8",
    "8, 7, 6",
    "7, 6, 5",
    "3, 4, 5"
   ],
   "a": 1,
   "e": "Sắp giảm dần: 10, 9, 8, 7, 6 ... OFFSET 2 bỏ qua 10 và 9, LIMIT 3 lấy 8, 7, 6.",
   "t": "b4",
   "s": 10
  },
  {
   "q": "Bảng sales như sau. Câu lệnh sau trả về những dòng nào?\n```\nregion  amount\nA       10\nA       20\nB       5\nB       5\nC       40\n```\n```\nSELECT region, SUM(amount) FROM sales\nGROUP BY region\nHAVING SUM(amount) >= 20\nORDER BY region;\n```",
   "o": [
    "A 30, B 10 và C 40",
    "A 30 và C 40",
    "A 20 và C 40",
    "Chỉ C 40"
   ],
   "a": 1,
   "e": "GROUP BY gom thành A=30, B=10, C=40. HAVING lọc nhóm theo hàm gộp nên loại B (10 < 20). WHERE không dùng được hàm gộp ở bước này.",
   "t": "b4",
   "s": 15
  },
  {
   "q": "Bảng emp có cột bonus (có thể NULL). Câu lệnh sau trả về bao nhiêu?\n```\nname  bonus\nAn    100\nBình  NULL\nChi   50\n```\n```\nSELECT SUM(COALESCE(bonus, 0) + 10) FROM emp;\n```",
   "o": [
    "170",
    "150",
    "NULL",
    "180"
   ],
   "a": 3,
   "e": "COALESCE đổi NULL thành 0 nên mỗi dòng cho 110, 10, 60, tổng 180. Nếu viết SUM(bonus + 10) thì dòng Bình ra NULL và bị SUM bỏ qua, kết quả 170.",
   "t": "b4",
   "s": 13
  },
  {
   "q": "Bảng a có cột v gồm các giá trị 1, 2, 2; bảng b có cột v gồm 2, 3. Hai câu lệnh sau trả về lần lượt bao nhiêu dòng?\n```\nSELECT v FROM a UNION SELECT v FROM b;\nSELECT v FROM a UNION ALL SELECT v FROM b;\n```",
   "o": [
    "3 dòng và 5 dòng",
    "5 dòng và 3 dòng",
    "3 dòng và 3 dòng",
    "4 dòng và 5 dòng"
   ],
   "a": 0,
   "e": "UNION loại trùng nên còn {1, 2, 3} = 3 dòng. UNION ALL giữ mọi dòng: 3 + 2 = 5 dòng (và nhanh hơn vì không phải loại trùng).",
   "t": "b4",
   "s": 16
  },
  {
   "q": "Hai bảng dữ liệu như sau. Câu lệnh trả về bao nhiêu dòng?\n```\ncustomer(id, name)    orders(id, customer_id)\n1  An                 10  1\n2  Bình               11  1\n3  Chi                12  3\n```\n```\nSELECT COUNT(*)\nFROM customer c LEFT JOIN orders o ON o.customer_id = c.id;\n```",
   "o": [
    "3",
    "5",
    "4",
    "2"
   ],
   "a": 2,
   "e": "An khớp 2 đơn (2 dòng), Bình không có đơn nên vẫn giữ 1 dòng với cột bên phải NULL, Chi khớp 1 đơn: tổng 4. INNER JOIN chỉ cho 3 dòng.",
   "t": "b5",
   "s": 2
  },
  {
   "q": "Bảng emp có lương: An 10, Bình 20, Chi 30, Dũng 40. Câu lệnh sau trả về những ai?\n```\nSELECT name FROM emp\nWHERE salary > (SELECT AVG(salary) FROM emp);\n```",
   "o": [
    "Chi và Dũng",
    "Bình, Chi và Dũng",
    "Chỉ Dũng",
    "An và Bình"
   ],
   "a": 0,
   "e": "AVG = (10+20+30+40)/4 = 25. Chỉ lương lớn hơn 25 mới được giữ: Chi (30) và Dũng (40).",
   "t": "b5",
   "s": 8
  },
  {
   "q": "Điểm thi: 90, 80, 80, 70. Với RANK() OVER (ORDER BY score DESC), thứ hạng của điểm 70 là gì?",
   "o": [
    "3",
    "2",
    "4",
    "1"
   ],
   "a": 2,
   "e": "RANK để trống thứ hạng sau các dòng đồng hạng: 90 là 1, hai điểm 80 cùng hạng 2, điểm 70 là hạng 4. DENSE_RANK không để trống nên cho 3.",
   "t": "b5",
   "s": 13
  },
  {
   "q": "Bảng emp(id, dept_id) có khóa ngoại dept_id tham chiếu dept(id) với ON DELETE CASCADE. Dữ liệu: dept có id 1, 2; emp có 3 người thuộc dept 1 và 2 người thuộc dept 2. Sau DELETE FROM dept WHERE id = 1; thì SELECT COUNT(*) FROM emp ra bao nhiêu?",
   "o": [
    "5",
    "2",
    "3",
    "0"
   ],
   "a": 1,
   "e": "CASCADE xóa luôn các dòng con trỏ tới dòng cha bị xóa: 3 nhân viên của dept 1 bị xóa, còn lại 2. Nếu dùng RESTRICT thì lệnh DELETE bị lỗi 1451.",
   "t": "b6",
   "s": 5
  },
  {
   "q": "Một sinh viên học nhiều môn và một môn có nhiều sinh viên. Cách thiết kế đúng trong CSDL quan hệ là gì?",
   "o": [
    "Thêm cột course_id vào bảng student chứa nhiều mã môn cách nhau bằng dấu phẩy",
    "Thêm cột student_id vào bảng course và chỉ cho một sinh viên",
    "Nhập cả hai thực thể vào một bảng duy nhất",
    "Thêm bảng trung gian enrollment(student_id, course_id) có hai khóa ngoại"
   ],
   "a": 3,
   "e": "Quan hệ n-n được tách thành hai quan hệ 1-n qua bảng trung gian. Lưu danh sách cách nhau bằng dấu phẩy vi phạm dạng chuẩn 1 và khó truy vấn, khó ràng buộc.",
   "t": "b6",
   "s": 8
  },
  {
   "q": "Bảng orders(id, customer_id, customer_name, customer_address) lặp lại tên và địa chỉ khách ở mọi đơn. Vấn đề và cách xử lý là gì?",
   "o": [
    "Không có vấn đề gì vì bảng đã đạt 3NF; chỉ cần thêm index cho nhanh",
    "Phải bỏ khóa chính của orders để các dòng cùng khách gộp lại được",
    "Phải đổi kiểu cột customer_name sang DECIMAL để giảm dung lượng lưu trữ",
    "Dư thừa, dễ lệch khi cập nhật; tách bảng customer, orders giữ customer_id làm khóa ngoại"
   ],
   "a": 3,
   "e": "customer_name và customer_address phụ thuộc vào customer_id chứ không phải vào id đơn hàng (phụ thuộc bắc cầu, vi phạm 3NF). Tách bảng customer giúp sửa một chỗ duy nhất.",
   "t": "b6",
   "s": 11
  },
  {
   "q": "Bảng có index (a, b, c). Truy vấn nào dưới đây KHÔNG tận dụng được index này một cách hiệu quả (bỏ qua cột đầu)?",
   "o": [
    "WHERE a = 1 AND b = 2",
    "WHERE b = 1 AND c = 2",
    "WHERE a = 1",
    "WHERE a = 1 AND b = 2 AND c = 3"
   ],
   "a": 1,
   "e": "Index nhiều cột tuân theo quy tắc tiền tố trái (leftmost prefix): cần dùng cột a trước. Điều kiện chỉ có b và c không dùng được hiệu quả index này.",
   "t": "b7",
   "s": 4
  },
  {
   "q": "Câu nào viết lại đúng để vẫn dùng được index trên cột created_at thay vì WHERE YEAR(created_at) = 2026?",
   "o": [
    "WHERE created_at LIKE '%2026%'",
    "WHERE DATE_FORMAT(created_at, '%Y') = '2026'",
    "WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'",
    "WHERE CONCAT(created_at, '') >= '2026'"
   ],
   "a": 2,
   "e": "Bọc hàm lên cột trong WHERE làm mất khả năng dùng index. Điều kiện khoảng nửa mở trên chính cột created_at thì dùng được index và cũng đúng với cả giờ phút của ngày cuối năm.",
   "t": "b7",
   "s": 9
  },
  {
   "q": "MariaDB mặc định REPEATABLE READ, balance của tài khoản 1 đang là 100. Phiên A và B chạy xen kẽ như sau; SELECT lần hai trong phiên A trả về gì?\n```\nA: START TRANSACTION;\nA: SELECT balance FROM acc WHERE id = 1;   -- 100\nB: UPDATE acc SET balance = 150 WHERE id = 1;\nB: COMMIT;\nA: SELECT balance FROM acc WHERE id = 1;   -- ?\n```",
   "o": [
    "100",
    "150",
    "NULL",
    "Báo lỗi deadlock"
   ],
   "a": 0,
   "e": "REPEATABLE READ dùng snapshot tạo ở lần đọc đầu trong giao dịch nên A vẫn thấy 100 dù B đã commit. Sau khi A COMMIT, lần đọc mới mới thấy 150. READ COMMITTED thì sẽ thấy 150.",
   "t": "b7",
   "s": 16
  },
  {
   "q": "Bạn cần đưa vào Spring một đối tượng của lớp thuộc thư viện bên ngoài (không sửa được mã nguồn để gắn annotation). Cách phù hợp nhất là gì?",
   "o": [
    "Gắn @Component lên lớp của thư viện bên ngoài",
    "Dùng @Autowired trên chính lớp của thư viện",
    "Viết phương thức @Bean trong @Configuration trả về đối tượng đó",
    "Dùng @Qualifier trên lớp của thư viện bên ngoài"
   ],
   "a": 2,
   "e": "@Component chỉ gắn được lên lớp bạn sở hữu để được quét. Với lớp bên ngoài, khai báo bằng phương thức @Bean trong @Configuration, Spring sẽ quản lý đối tượng mà phương thức trả về.",
   "t": "sp",
   "s": 4
  },
  {
   "q": "Phát biểu nào về DI trong Spring Boot 3 là đúng?",
   "o": [
    "Lớp chỉ có một constructor thì không cần @Autowired, Spring vẫn tiêm phụ thuộc qua constructor đó",
    "Bắt buộc @Autowired trên constructor, nếu không Spring báo lỗi",
    "Tiêm qua field (@Autowired trên trường) là cách được khuyên cho phụ thuộc bắt buộc",
    "Spring chỉ tiêm được qua setter"
   ],
   "a": 0,
   "e": "Khi lớp có đúng một constructor, Spring dùng nó và có thể bỏ @Autowired. Constructor injection được ưu tiên cho phụ thuộc bắt buộc vì tạo đối tượng đầy đủ ngay từ đầu, và dễ kiểm thử bằng đối tượng giả.",
   "t": "sp",
   "s": 2
  },
  {
   "q": "Cho bean mặc định (không ghi scope). Đoạn code sau in ra gì?\n```\n@Component\nclass Counter {\n    private int n;\n    int inc() { return ++n; }\n}\n\n// ctx là ApplicationContext\nSystem.out.print(ctx.getBean(Counter.class).inc() + \" \");\nSystem.out.print(ctx.getBean(Counter.class).inc());\n```",
   "o": [
    "1 1",
    "2 2",
    "0 1",
    "1 2"
   ],
   "a": 3,
   "e": "Scope mặc định là singleton: hai lần getBean cùng trả về một instance nên n tăng 1 rồi 2. Nếu gắn @Scope(\"prototype\") thì mỗi lần là một instance mới và in \"1 1\". Lưu ý bean singleton có trạng thái như thế này không an toàn khi nhiều luồng dùng chung.",
   "t": "sp",
   "s": 3
  },
  {
   "q": "Có hai bean implements Notifier: SmsSender và EmailSender (EmailSender có @Primary). Constructor sau sẽ nhận bean nào?\n```\n@Service\nclass AlertService {\n    AlertService(@Qualifier(\"smsSender\") Notifier notifier) { ... }\n}\n```",
   "o": [
    "EmailSender, vì @Primary luôn thắng",
    "SmsSender, vì @Qualifier chỉ rõ tên bean nên được ưu tiên hơn @Primary",
    "Ném NoUniqueBeanDefinitionException vì có hai bean",
    "Spring tiêm cả hai bean"
   ],
   "a": 1,
   "e": "@Primary chỉ là lựa chọn mặc định khi có nhiều bean phù hợp mà không chỉ định gì. @Qualifier là chỉ định cụ thể nên thắng. Tên bean mặc định của lớp SmsSender là smsSender.",
   "t": "sp",
   "s": 6
  },
  {
   "q": "Thứ tự các bước nào đúng khi Spring tạo một bean singleton có tiêm phụ thuộc và phương thức @PostConstruct?",
   "o": [
    "Tiêm phụ thuộc, gọi constructor, gọi @PostConstruct, rồi bean sẵn sàng để dùng",
    "Gọi constructor, tiêm qua field/setter, gọi @PostConstruct, bean sẵn sàng; tắt thì gọi @PreDestroy",
    "Gọi @PostConstruct, gọi constructor, tiêm phụ thuộc, rồi gọi @PreDestroy khi tắt",
    "Gọi constructor, gọi @PreDestroy, tiêm phụ thuộc, rồi gọi @PostConstruct cuối cùng"
   ],
   "a": 1,
   "e": "Phải tạo đối tượng (constructor) trước, sau đó mới tiêm phụ thuộc qua field/setter, rồi khởi tạo bằng @PostConstruct. @PreDestroy chạy khi container tắt. Bean prototype thì Spring không tự gọi @PreDestroy.",
   "t": "sp",
   "s": 7
  },
  {
   "q": "application.properties có notification.retries=5. Bean dùng @Value(\"${notification.retries:2}\") int retries. Ứng dụng chạy bằng java -jar app.jar --notification.retries=7. Giá trị retries là bao nhiêu?",
   "o": [
    "5",
    "2",
    "Lỗi vì khóa bị khai báo hai lần",
    "7"
   ],
   "a": 3,
   "e": "Khi nhiều nguồn cùng có một khóa, nguồn có độ ưu tiên cao hơn thắng: tham số dòng lệnh cao hơn application.properties. Giá trị mặc định sau dấu hai chấm (2) chỉ dùng khi khóa hoàn toàn vắng mặt. Nhóm nhiều giá trị nên dùng @ConfigurationProperties.",
   "t": "sp",
   "s": 8
  },
  {
   "q": "Bean NotificationService cần một SmsSender được đánh dấu @Profile(\"prod\"). Ứng dụng chạy với profile dev. Điều gì xảy ra?",
   "o": [
    "Bean SmsSender không được đăng ký nên ứng dụng không khởi động do thiếu bean phụ thuộc",
    "Spring vẫn tự tạo SmsSender dù profile hiện tại không khớp với @Profile",
    "Ứng dụng chạy bình thường và tiêm null vào tham số tương ứng",
    "Ứng dụng chỉ báo lỗi khi gọi phương thức đầu tiên của đối tượng SmsSender"
   ],
   "a": 0,
   "e": "Bean có @Profile chỉ được đăng ký khi profile tương ứng được bật. Thiếu bean bắt buộc làm quá trình tạo context thất bại lúc khởi động (UnsatisfiedDependencyException do NoSuchBeanDefinitionException), chứ không tiêm null.",
   "t": "sp",
   "s": 9
  },
  {
   "q": "Dự án Spring Boot có spring-boot-starter-jdbc. Bạn tự khai báo một bean DataSource bằng @Bean trong @Configuration. Auto-configuration xử lý ra sao?",
   "o": [
    "Boot tạo thêm DataSource mặc định nên có hai bean DataSource",
    "Boot báo lỗi vì không được tự khai báo DataSource",
    "Boot bỏ qua DataSource mặc định và dùng bean bạn khai báo (cơ chế back off)",
    "Boot xóa bean của bạn và dùng DataSource mặc định"
   ],
   "a": 2,
   "e": "Auto-configuration dùng điều kiện như @ConditionalOnMissingBean: chỉ tạo bean mặc định khi chưa có bean cùng kiểu. Bean do bạn khai báo luôn được nhường. @SpringBootApplication đã bao gồm @EnableAutoConfiguration.",
   "t": "sp",
   "s": 10
  },
  {
   "q": "Cho controller sau. Với request GET /projects/7 (không có query), các tham số của phương thức get nhận giá trị nào?\n```\n@RestController\nclass ProjectController {\n    @GetMapping(\"/projects/{id}\")\n    Project get(@PathVariable Long id,\n                @RequestParam(defaultValue = \"vi\") String lang) { ... }\n}\n```",
   "o": [
    "id = 7 lấy từ đường dẫn, lang = \"vi\" lấy từ giá trị mặc định",
    "id = 7 lấy từ query, lang = null",
    "id = 7 lấy từ body JSON, lang = \"vi\"",
    "Lỗi 400 vì thiếu tham số lang"
   ],
   "a": 0,
   "e": "@PathVariable lấy phần {id} trong URL, @RequestParam lấy tham số query và dùng defaultValue khi vắng mặt. @RequestBody mới đọc body JSON. @RestController = @Controller + @ResponseBody nên kết quả được ghi thẳng ra response dạng JSON.",
   "t": "sp",
   "s": 11
  },
  {
   "q": "Biểu thức nào trả về phản hồi 201 Created kèm header Location: /projects/9?",
   "o": [
    "ResponseEntity.ok().location(URI.create(\"/projects/9\")).body(p)",
    "ResponseEntity.accepted().header(\"Location\", \"/projects/9\").body(p)",
    "ResponseEntity.created(URI.create(\"/projects/9\")).body(p)",
    "ResponseEntity.noContent().location(URI.create(\"/projects/9\")).build()"
   ],
   "a": 2,
   "e": "ResponseEntity.created(uri) đặt status 201 và header Location. ok() là 200, accepted() là 202, noContent() là 204 nên các phương án còn lại có Location nhưng sai mã trạng thái.",
   "t": "sp",
   "s": 11
  },
  {
   "q": "Bạn muốn mọi controller khi ném ProjectNotFoundException đều trả về 404 cùng một định dạng lỗi. Cách phù hợp nhất là gì?",
   "o": [
    "Đặt @ExceptionHandler trong từng controller một để mỗi nơi tự xử lý lỗi riêng",
    "Viết lớp @RestControllerAdvice có @ExceptionHandler(ProjectNotFoundException.class) trả ResponseEntity 404",
    "Bắt exception bằng try-catch trong repository rồi trả về null cho tầng trên",
    "Đánh dấu lớp ProjectNotFoundException bằng @Component để Spring tự trả về 404"
   ],
   "a": 1,
   "e": "@ExceptionHandler đặt trong một controller chỉ áp dụng cho controller đó. Đặt trong lớp @RestControllerAdvice (hoặc @ControllerAdvice) thì áp dụng cho toàn bộ controller, giúp xử lý lỗi tập trung và nhất quán.",
   "t": "sp",
   "s": 12
  },
  {
   "q": "Phương thức service gắn @Transactional (cấu hình mặc định) thực hiện hai lệnh ghi rồi ném IOException (checked exception) ra ngoài. Điều gì xảy ra với hai lệnh ghi?",
   "o": [
    "Rollback vì mọi exception, cả checked lẫn unchecked, đều gây rollback",
    "Rollback chỉ khi exception là SQLException, các loại khác thì commit",
    "Giao dịch tự treo cho tới khi có người khác gọi commit thủ công",
    "Vẫn commit, vì mặc định chỉ rollback với RuntimeException và Error"
   ],
   "a": 3,
   "e": "Mặc định Spring rollback khi gặp unchecked exception (RuntimeException) hoặc Error; checked exception không gây rollback. Muốn rollback với IOException cần @Transactional(rollbackFor = IOException.class).",
   "t": "sp",
   "s": 14
  }
 ]
};
