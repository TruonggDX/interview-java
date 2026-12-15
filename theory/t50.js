window.THEORY = window.THEORY || {};
window.THEORY["t50"] = [
 {
  "h": "SOLID là gì",
  "md": "**SOLID** là 5 nguyên tắc thiết kế hướng đối tượng giúp code dễ bảo trì, mở rộng và dễ hiểu.\n\n| Chữ | Nguyên tắc | Tóm tắt |\n|---|---|---|\n| S | Single Responsibility | Một class chỉ có một lý do để thay đổi |\n| O | Open/Closed | Mở cho mở rộng, đóng cho sửa đổi |\n| L | Liskov Substitution | Lớp con thay thế được lớp cha mà không làm sai chương trình |\n| I | Interface Segregation | Nhiều interface nhỏ, cụ thể hơn một interface lớn |\n| D | Dependency Inversion | Phụ thuộc vào abstraction, không phụ thuộc vào chi tiết |\n\n> Hay bị hỏi: nêu 5 nguyên tắc và cho ví dụ vi phạm cùng cách sửa. Nên chuẩn bị ví dụ code ngắn cho từng cái."
 },
 {
  "h": "SRP: Single Responsibility Principle",
  "md": "**Một class chỉ nên có một lý do duy nhất để thay đổi**, tức chịu trách nhiệm cho một mối quan tâm cụ thể (thường gắn với một actor/bộ phận nghiệp vụ).\n\nVi phạm: `UserService` vừa lưu user vừa gửi email chào mừng, nên thay đổi cách gửi mail cũng phải sửa class này.\n\n```java\n// Tệ\nclass UserService {\n    void saveUser(User user) { /* ... */ }\n    void sendWelcomeEmail(User user) { /* ... */ }\n}\n\n// Tốt: tách trách nhiệm\nclass UserService {\n    private final UserRepository userRepository;\n    UserService(UserRepository r) { this.userRepository = r; }\n    void saveUser(User user) { userRepository.save(user); }\n}\nclass EmailService {\n    void sendWelcomeEmail(User user) { /* gửi email */ }\n}\n```\n\nLợi ích: dễ test, dễ tái sử dụng, thay đổi ít ảnh hưởng chéo. Đừng hiểu máy móc là \"mỗi class một method\"; mà là một lý do thay đổi."
 },
 {
  "h": "OCP: Open/Closed Principle",
  "md": "Các thực thể phần mềm (class, module, hàm) nên **mở cho mở rộng, đóng cho sửa đổi**: thêm hành vi mới bằng code mới, không sửa code đã chạy ổn định.\n\nVi phạm: chuỗi `if/else` theo loại thanh toán, mỗi lần thêm loại phải sửa `process()`.\n\n```java\n// Tốt: mở rộng qua interface\npublic interface PaymentMethod { void process(Payment p); }\npublic class CreditCardProcessor implements PaymentMethod { /* ... */ }\npublic class PayPalProcessor implements PaymentMethod { /* ... */ }\n// Thêm Momo mà không sửa code cũ\npublic class MomoProcessor implements PaymentMethod { /* ... */ }\n```\n\nCách thực hiện thường dùng: polymorphism, Strategy pattern, Spring inject `List<PaymentMethod>` hoặc `Map` theo type. Lưu ý: không cần trừu tượng hóa sớm, chỉ làm khi thấy điểm biến đổi thực sự."
 },
 {
  "h": "LSP: Liskov Substitution Principle",
  "md": "Đối tượng lớp con phải **thay thế được** đối tượng lớp cha mà không làm thay đổi tính đúng đắn của chương trình. Lớp con không được làm yếu hợp đồng của cha (không siết precondition, không nới lỏng postcondition, không ném exception bất ngờ).\n\nVí dụ kinh điển: `Square extends Rectangle`. Square ghi đè `setWidth/setHeight` để giữ width = height, nên code dùng Rectangle bị sai:\n\n```java\nvoid testArea(Rectangle r) {\n    r.setWidth(5);\n    r.setHeight(4);\n    assert r.getArea() == 20; // Fail với Square (ra 16)\n}\n```\n\nCách sửa: không kế thừa Square từ Rectangle; dùng interface `Shape` chung (`getArea()`) và hai lớp độc lập, hoặc làm class immutable.\n\nDấu hiệu vi phạm: lớp con ném `UnsupportedOperationException`, override method thành rỗng, hoặc code phải kiểm tra `instanceof` trước khi dùng.\n\n> Hay bị hỏi: giải thích LSP bằng ví dụ Square/Rectangle, hoặc `Bird.fly()` với Penguin."
 },
 {
  "h": "ISP: Interface Segregation Principle",
  "md": "Client không nên bị buộc phụ thuộc vào method mà nó không dùng. Ưu tiên **nhiều interface nhỏ, cụ thể** hơn một interface lớn.\n\nVi phạm: interface `Worker` có `work()`, `eat()`, `sleep()` buộc `Robot` cài đặt eat/sleep vô nghĩa.\n\n```java\ninterface Workable { void work(); }\ninterface Eatable  { void eat(); }\ninterface Sleepable { void sleep(); }\n\nclass Human implements Workable, Eatable, Sleepable { /* ... */ }\nclass Robot implements Workable { public void work() { /* ... */ } }\n```\n\nLợi ích: giảm coupling, class chỉ cài đặt cái nó cần, dễ mock khi test. ISP liên quan chặt với LSP: interface \"béo\" thường dẫn tới method rỗng hoặc ném exception, tức vi phạm LSP."
 },
 {
  "h": "DIP: Dependency Inversion Principle",
  "md": "Module cấp cao không nên phụ thuộc module cấp thấp; **cả hai cùng phụ thuộc abstraction**. Abstraction không phụ thuộc chi tiết, chi tiết phụ thuộc abstraction.\n\nVi phạm: `OrderService` tự `new CreditCardProcessor()`, bị gắn chặt vào implementation.\n\n```java\ninterface PaymentProcessor { void process(Order order); }\n\nclass CreditCardProcessor implements PaymentProcessor { /* ... */ }\n\nclass OrderService {\n    private final PaymentProcessor paymentProcessor;\n    // Dependency được inject qua constructor\n    OrderService(PaymentProcessor p) { this.paymentProcessor = p; }\n    void processOrder(Order o) { paymentProcessor.process(o); }\n}\n```\n\nPhân biệt các khái niệm hay bị nhầm:\n\n- **DIP**: nguyên tắc thiết kế (hướng phụ thuộc).\n- **DI** (Dependency Injection): kỹ thuật cung cấp dependency từ bên ngoài (constructor injection).\n- **IoC**: nguyên lý đảo kiểm soát; Spring container là bên triển khai.\n\nLợi ích: dễ thay implementation, dễ unit test bằng mock."
 },
 {
  "h": "Tóm tắt và mẹo phỏng vấn SOLID",
  "md": "Cách ghi nhớ nhanh mỗi nguyên tắc qua một dấu hiệu vi phạm:\n\n- SRP: class \"God\", sửa vì nhiều lý do khác nhau.\n- OCP: chuỗi if/else hoặc switch theo type, thêm loại mới phải sửa code cũ.\n- LSP: lớp con override thành rỗng hoặc ném exception; cần `instanceof`.\n- ISP: interface béo, method rỗng ở implementation.\n- DIP: `new` implementation cụ thể bên trong business class.\n\nMối liên hệ: OCP thường đạt được nhờ DIP + polymorphism; ISP hỗ trợ LSP; SRP giúp class nhỏ nên dễ áp dụng các nguyên tắc còn lại.\n\n> Hay bị hỏi: \"Có khi nào không nên áp dụng SOLID?\" Trả lời: SOLID là hướng dẫn, không phải luật. Áp dụng quá mức gây over-engineering (quá nhiều interface/lớp trừu tượng). Hãy cân bằng với KISS và YAGNI, chỉ trừu tượng hóa khi có nhu cầu thay đổi thực sự."
 }
];
