window.THEORY = window.THEORY || {};
window.THEORY["t04"] = [
 {
  "h": "Generics là gì và vì sao dùng",
  "md": "**Generics** cho phép tham số hóa kiểu (parameterized types): định nghĩa class, interface, method với **kiểu giữ chỗ** (`T`) rồi chỉ định kiểu cụ thể khi dùng. Ví dụ `List<T>`; `List<String> list = new ArrayList<>();` gán `T = String`.\n\nLợi ích:\n1. **An toàn kiểu lúc compile**: lỗi kiểu bị bắt sớm thay vì `ClassCastException` lúc chạy.\n2. **Bỏ ép kiểu** thủ công khi lấy phần tử, code gọn hơn.\n3. **Thuật toán tổng quát**: viết một lần cho nhiều kiểu (vd sắp xếp `List<T>` với `T extends Comparable<T>`).\n\n```java\n// Trước Java 5\nList list = new ArrayList();\nlist.add(\"hello\"); list.add(123);\nString s = (String) list.get(1);   // ClassCastException lúc chạy\n\n// Có generics\nList<String> names = new ArrayList<>();\nnames.add(\"hello\");\n// names.add(123);                  // lỗi biên dịch\n```\n\nDùng khi viết class/method cần hoạt động trên nhiều kiểu: cấu trúc dữ liệu, factory, utility."
 },
 {
  "h": "Generic class, method và bounded type",
  "md": "```java\nclass Box<T> {                              // generic class\n    private T value;\n    void set(T v) { value = v; }\n    T get() { return value; }\n}\n\nstatic <T extends Comparable<T>> T max(List<T> list) {   // generic method + upper bound\n    T best = list.get(0);\n    for (T t : list) if (t.compareTo(best) > 0) best = t;\n    return best;\n}\n```\n\n- **Bounded type**: `T extends Number` giới hạn kiểu được truyền.\n- **Wildcard**: `List<?>` (kiểu bất kỳ), `List<? extends Number>` (upper bound, đọc an toàn), `List<? super Integer>` (lower bound, ghi an toàn). Quy tắc **PECS**: Producer Extends, Consumer Super.\n- `List<Object>` **không** phải supertype của `List<String>` (generics là invariant).\n\n> Hay bị hỏi: PECS là gì, khác nhau giữa extends và super wildcard."
 },
 {
  "h": "Type Erasure",
  "md": "**Type Erasure** là cách compiler Java cài generics để **tương thích ngược** với Java trước 5: xóa thông tin kiểu generic khi biên dịch.\n\nQuá trình:\n1. Thay tham số kiểu bằng `Object`, hoặc bằng upper bound nếu có (`T extends Number` thành `Number`).\n2. **Chèn cast** khi cần (vd `list.get(0)` trên `List<String>` được chèn `(String)`).\n3. Sinh **bridge method** để giữ đa hình với code generic.\n\n```java\npublic class Node<T> { private T data; }\n// Sau erasure (tương đương bytecode):\npublic class Node { private Object data; }\n```\n\nHệ quả (hay bị hỏi):\n- Không biết kiểu generic lúc runtime: `list instanceof List<String>` không hợp lệ (chỉ `List<?>`).\n- Không `new T()`, không `new T[10]`.\n- Không dùng primitive làm tham số kiểu (`List<int>` sai, dùng `Integer`).\n- Không overload hai method chỉ khác tham số generic (`f(List<String>)` và `f(List<Integer>)` trùng sau erasure).\n- `List<String>` và `List<Integer>` cùng một class lúc runtime."
 }
];
