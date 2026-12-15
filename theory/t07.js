window.THEORY = window.THEORY || {};
window.THEORY["t07"] = [
 {
  "h": "Các tính năng nổi bật của Java 8",
  "md": "Java 8 đưa tư duy lập trình hàm (functional) vào Java. Các tính năng chính:\n\n- **Lambda expression**: hàm ẩn danh ngắn gọn, đặc biệt hữu ích với collections.\n- **Stream API**: xử lý dữ liệu kiểu declarative, gồm intermediate operation (`filter`, `map`, `sorted`) và terminal operation (`forEach`, `collect`, `reduce`).\n- **Functional Interface**: interface chỉ có một abstract method, là target type của lambda; có sẵn trong `java.util.function` (`Predicate`, `Function`, `Consumer`, `Supplier`).\n- **Default method** trong interface: thêm method mới mà không phá các class đã implement.\n- **Optional**: container có thể chứa hoặc không chứa giá trị non-null, giúp xử lý null tường minh, tránh `NullPointerException`.\n- **java.time**: API ngày giờ mới, thay cho `Date`/`Calendar` (immutable, thread-safe).\n\n> Hay bị hỏi: \"Kể các tính năng mới của Java 8\" - nên nhớ đủ 6 ý trên và nói được lý do ra đời của từng cái."
 },
 {
  "h": "Functional Interface và lambda",
  "md": "**Functional Interface** là interface chỉ có đúng một abstract method (SAM - single abstract method).\n\n- Có thể có nhiều `default` và `static` method.\n- Là kiểu đích (target type) cho lambda và method reference; compiler tự chuyển lambda thành instance của interface.\n- Annotation `@FunctionalInterface` không bắt buộc nhưng giúp compiler báo lỗi nếu lỡ thêm abstract method thứ hai.\n\n```java\n@FunctionalInterface\ninterface MyFunction<T, R> {\n    R apply(T t);                 // chỉ một abstract method\n    default void doSomething() {} // default method vẫn được phép\n}\n\nMyFunction<String, Integer> len = s -> s.length();\nInteger n = len.apply(\"Hello\");   // 5\n```\n\nCác functional interface hay gặp: `Predicate<T>` (test, trả boolean), `Function<T,R>` (biến đổi), `Consumer<T>` (nhận, không trả), `Supplier<T>` (không nhận, trả giá trị)."
 },
 {
  "h": "Default method trong interface",
  "md": "Default method sinh ra để giải quyết bài toán **API evolution**.\n\n- **Vấn đề**: trước Java 8, thêm method mới vào interface đã phát hành rộng rãi (như `List`, `Map`) sẽ làm hỏng mọi class đã implement vì chúng buộc phải cài method mới.\n- **Giải pháp**: thêm method kèm triển khai mặc định. Class cũ tự kế thừa; class nào muốn hành vi khác thì override.\n\nVí dụ điển hình: `forEach` được thêm vào `Iterable`, còn `stream()` được thêm vào `Collection` mà không phá code cũ.\n\n```java\ninterface Greeter {\n    String name();\n    default String greet() { return \"Hello \" + name(); }\n}\n```\n\n> Lưu ý: nếu một class implement hai interface có cùng default method, compiler bắt buộc class đó override và có thể chọn `A.super.greet()`."
 },
 {
  "h": "Stream và for loop",
  "md": "| Tiêu chí | for loop (imperative) | Stream (declarative) |\n|---|---|---|\n| Phong cách | Tự viết chi tiết cách lặp và xử lý từng phần tử | Chỉ mô tả \"làm gì\" (lọc, biến đổi, thu thập), việc lặp diễn ra ngầm |\n| Độ dễ đọc | Khó đọc khi lồng nhiều if/else/break | Ngắn gọn, thể hiện rõ ý định |\n| Song song | Khó chuyển sang song song an toàn | Chỉ cần `.parallel()` hoặc `parallelStream()` |\n| Cấu trúc thao tác | Lọc, biến đổi trộn lẫn trong một khối | Tách bạch: `filter`, `map`, `reduce` mỗi bước một nhiệm vụ |\n| Lazy evaluation | Không, chạy ngay | Có: intermediate chỉ chạy khi gọi terminal operation |\n\n```java\nList<String> names = users.stream()\n    .filter(u -> u.getAge() > 18)\n    .map(User::getName)\n    .collect(Collectors.toList());\n```\n\n> Điểm cần nhớ: Stream không lưu dữ liệu và chỉ dùng được một lần; lazy giúp tối ưu (ví dụ short-circuit với `findFirst`, `limit`)."
 },
 {
  "h": "Stream và ParallelStream",
  "md": "- **Stream (sequential)**: xử lý tuần tự trên một thread, giữ thứ tự xử lý.\n- **ParallelStream**: chia dữ liệu thành nhiều phần, mỗi phần chạy trên một thread của **common ForkJoinPool**, rồi gộp kết quả.\n\n**Nên dùng ParallelStream khi**:\n\n- Tập dữ liệu rất lớn.\n- Thao tác trên mỗi phần tử tốn thời gian và độc lập nhau (không có shared state).\n- Máy có nhiều core CPU.\n\n**Cảnh báo**: dùng sai làm chậm hơn do overhead chia tách, quản lý thread và gộp kết quả. Với dữ liệu nhỏ hoặc thao tác đơn giản, stream tuần tự thường nhanh hơn. Tránh sửa shared mutable state trong lambda, và cẩn thận khi task bị block I/O vì làm nghẽn common pool dùng chung cho cả ứng dụng.\n\n```java\nlong count = list.parallelStream()\n    .filter(x -> heavyCheck(x))\n    .count();\n```"
 },
 {
  "h": "Functional Programming vs OOP",
  "md": "| Tiêu chí | OOP | Functional Programming (FP) |\n|---|---|---|\n| Khái niệm cốt lõi | Object: gộp dữ liệu và hành vi | Function là first-class citizen: truyền như tham số, trả về từ hàm khác |\n| State | Mutable state, method thay đổi trạng thái | Tránh mutable state và side effect, ưu tiên immutability |\n| Luồng dữ liệu | Luồng điều khiển phức tạp, các object tương tác | Luồng rõ ràng: input qua chuỗi hàm ra output |\n| Concurrency | Khó hơn do shared mutable state, cần lock | Dễ hơn, pure function an toàn khi chạy song song |\n\nJava vốn là ngôn ngữ OOP nhưng từ Java 8 tích hợp nhiều khái niệm FP (lambda, stream, Optional), cho phép kết hợp ưu điểm của cả hai.\n\n> Hay bị hỏi: pure function là gì? Là hàm cùng input luôn cho cùng output và không có side effect."
 }
];
