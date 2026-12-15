window.THEORY = window.THEORY || {};
window.THEORY["t05"] = [
 {
  "h": "Functional Interface và lambda",
  "md": "**Functional interface** là interface có đúng **một** method abstract (có thể có default/static), nền tảng của lập trình hàm Java 8, cho phép dùng **lambda** và **method reference**. Có thể đánh dấu `@FunctionalInterface`.\n\n| Interface | Method | Ý nghĩa |\n|---|---|---|\n| `Predicate<T>` | `boolean test(T)` | Kiểm tra điều kiện |\n| `Consumer<T>` | `void accept(T)` | Thực hiện hành động, không trả về |\n| `Function<T,R>` | `R apply(T)` | Chuyển T thành R |\n| `Supplier<T>` | `T get()` | Cung cấp giá trị, không nhận tham số |\n\n```java\nPredicate<String> isLong = s -> s.length() > 10;\nFunction<String,Integer> len = String::length;   // method reference\nConsumer<String> print = System.out::println;\nSupplier<LocalDate> today = LocalDate::now;\n```\n\nBiến thể khác: `BiFunction`, `UnaryOperator<T>`, `BinaryOperator<T>`, `Runnable`, `Comparator`. Biến local được lambda dùng phải **effectively final**."
 },
 {
  "h": "Stream API là gì",
  "md": "Stream API xử lý tập dữ liệu theo kiểu hàm, **khai báo** (declarative): filter, map, reduce thay vì vòng lặp thủ công.\n\nĐặc điểm:\n- **Không đổi nguồn dữ liệu**: tạo kết quả mới, collection gốc giữ nguyên.\n- **Lazy evaluation**: intermediate operation chỉ chạy khi có terminal operation.\n- **Có thể song song** dễ dàng (`parallelStream()`).\n- Stream **không phải** cấu trúc lưu trữ; nó là pipeline: source, intermediate ops, terminal op.\n\n```java\nList<String> names = List.of(\"John\",\"Jane\",\"Adam\",\"Eve\");\nnames.stream()                              // source\n     .filter(n -> n.startsWith(\"J\"))        // intermediate\n     .map(String::toUpperCase)              // intermediate\n     .sorted()                              // intermediate\n     .forEach(System.out::println);         // terminal\n```"
 },
 {
  "h": "Intermediate vs Terminal operations",
  "md": "| | Intermediate | Terminal |\n|---|---|---|\n| Trả về | Một Stream mới | Kết quả cuối (không phải Stream) hoặc void |\n| Thực thi | **Lazy**, chưa chạy ngay | Kích hoạt toàn bộ pipeline |\n| Ví dụ | `filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit`, `skip`, `peek` | `forEach`, `collect`, `count`, `reduce`, `findFirst`, `anyMatch`, `min`/`max` |\n\nMột số operation **short-circuit** (`limit`, `findFirst`, `anyMatch`) dừng sớm mà không cần duyệt hết. `sorted` là **stateful** (cần thấy toàn bộ dữ liệu).\n\n> Hay bị hỏi: pipeline không có terminal operation thì sao? Không có gì chạy cả, kể cả `peek` hay `map` có side-effect."
 },
 {
  "h": "Stream không dùng lại được",
  "md": "Sau khi gọi terminal operation, stream đã **consumed**; dùng lại sẽ ném `IllegalStateException` (\"stream has already been operated upon or closed\").\n\n```java\nStream<Integer> stream = Stream.of(1, 2, 3, 4, 5);\nlong count = stream.count();                              // terminal, stream bị tiêu thụ\nOptional<Integer> max = stream.max(Integer::compareTo);   // IllegalStateException\n```\n\nLý do thiết kế: stream không lưu phần tử, chỉ xử lý (tuần tự hoặc song song) rồi bỏ đi, nên không cần lưu trữ và dễ tối ưu. Cần dùng lại: tạo stream mới từ source, hoặc dùng `Supplier<Stream<T>>`."
 },
 {
  "h": "Tối ưu code bằng Stream",
  "md": "Vòng lặp imperative với biến tạm và if có thể viết declarative ngắn và dễ đọc hơn.\n\n```java\n// Imperative\ndouble sum = 0; int count = 0;\nfor (Employee e : employees)\n    if (\"IT\".equals(e.getDepartment()) && e.getSalary() > 50000) { sum += e.getSalary(); count++; }\ndouble avg = count > 0 ? sum / count : 0;\n\n// Declarative\ndouble avg2 = employees.stream()\n    .filter(e -> \"IT\".equals(e.getDepartment()))\n    .filter(e -> e.getSalary() > 50000)\n    .mapToDouble(Employee::getSalary)   // primitive stream, tránh boxing\n    .average()                          // OptionalDouble\n    .orElse(0.0);\n```\n\nMẹo: dùng `mapToInt`/`mapToDouble` (primitive stream) để tránh boxing; hoặc `collect(Collectors.averagingDouble(...))`. Stream không phải lúc nào cũng nhanh hơn vòng lặp; giá trị chính là độ rõ ràng."
 },
 {
  "h": "findFirst() vs findAny()",
  "md": "| Method | Đặc điểm |\n|---|---|\n| `findFirst()` | Trả phần tử **đầu tiên** theo encounter order; ổn định cả khi parallel |\n| `findAny()` | Trả **một** phần tử bất kỳ; không đảm bảo kết quả; hiệu quả hơn với parallel |\n\n```java\nOptional<String> first = names.stream().findFirst();\nOptional<String> any = names.parallelStream().findAny(); // có thể khác nhau mỗi lần chạy\n```\n\nTrên stream tuần tự, cả hai thường cho cùng kết quả. Cả hai trả `Optional` (rỗng khi không có phần tử)."
 },
 {
  "h": "Parallel Streams",
  "md": "**Ưu điểm**: tận dụng nhiều lõi CPU, có thể tăng tốc đáng kể. Dùng `parallelStream()` hoặc `stream().parallel()` (chạy trên common ForkJoinPool).\n\n**Nên dùng khi**:\n- Dữ liệu **lớn**, overhead chia/gộp mới đáng.\n- Phép toán **CPU-intensive**.\n- Phép toán **độc lập**, không phụ thuộc phần tử khác.\n- Nguồn **dễ chia** (`ArrayList`, mảng, range; `LinkedList` thì kém).\n\n**Không nên dùng khi**:\n- Dữ liệu nhỏ (overhead lớn hơn lợi ích).\n- Phụ thuộc thứ tự (`findFirst`, `limit`).\n- Tác vụ **I/O-bound** (gọi API, đọc file): thread chỉ ngồi chờ và còn chiếm chung pool.\n- Có **side-effect/shared mutable state** gây race condition.\n\n```java\nlong count = employees.parallelStream()\n    .filter(e -> e.getSalary() > 50000)\n    .count();\n```\n\n> Hay bị hỏi: khi nào KHÔNG nên dùng parallel stream? Dữ liệu nhỏ, I/O, shared state hoặc cần thứ tự. Luôn đo hiệu năng trước."
 }
];
