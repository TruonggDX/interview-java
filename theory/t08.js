window.THEORY = window.THEORY || {};
window.THEORY["t08"] = [
 {
  "h": "Reflection là gì",
  "md": "**Reflection** là API cho phép chương trình Java kiểm tra và sửa đổi cấu trúc, hành vi của chính nó tại **runtime**. Thay vì làm việc trực tiếp với code, ta làm việc với các object metadata mô tả class, method, field...\n\nThông tin có thể truy cập:\n\n- Các method và field của một class (kể cả private).\n- Các interface mà class implement.\n- Annotation có retention RUNTIME trên class, field, method.\n\n```java\nClass<?> c = Class.forName(\"com.example.User\");\nObject u = c.getDeclaredConstructor().newInstance();\nField f = c.getDeclaredField(\"name\");\nf.setAccessible(true);     // vượt qua private\nf.set(u, \"Alex\");\nMethod m = c.getMethod(\"getName\");\nObject r = m.invoke(u);\n```\n\nLưu ý: từ Java 17, module system đóng gói chặt các package nội bộ của JDK nên `setAccessible(true)` trên class JDK (vd `java.lang`) ném `InaccessibleObjectException` trừ khi dùng `--add-opens`."
 },
 {
  "h": "Ứng dụng của Reflection trong framework",
  "md": "Reflection mạnh nhưng chủ yếu dùng trong framework/thư viện, nơi cần làm việc với code người dùng mà không biết trước cấu trúc.\n\n1. **Dependency Injection (Spring)**: quét class tìm `@Component`, `@Autowired`, tự tạo bean và inject vào field/constructor.\n2. **Serialization (Jackson, Gson)**: duyệt field của object để đọc tên/giá trị tạo JSON; khi deserialize thì tạo instance và gán giá trị vào field.\n3. **MVC (Spring MVC)**: từ URL tìm method controller tương ứng, kiểm tra signature rồi `invoke`.\n4. **ORM (Hibernate)**: ánh xạ cột DB với field/getter-setter của entity, đọc `@Entity`, `@Table`, `@Column`.\n5. **Testing (JUnit)**: tìm mọi method có `@Test` và chạy chúng."
 },
 {
  "h": "Nhược điểm của Reflection",
  "md": "- **Hiệu suất kém**: chậm hơn đáng kể so với gọi trực tiếp (khó JIT tối ưu, có chi phí lookup và kiểm tra quyền).\n- **Phá vỡ encapsulation**: truy cập và sửa được cả field/method private.\n- **Kém an toàn**: lỗi (sai tên method, sai kiểu) chỉ lộ ra ở runtime thay vì compile time; refactor tên cũng không được IDE theo dõi.\n\n> Hay bị hỏi: \"Khi nào dùng reflection?\" Trả lời: viết framework/thư viện generic; code nghiệp vụ thông thường nên tránh. Có thể nhắc thêm cách giảm chi phí: cache `Method`/`Field` đã lookup."
 }
];
