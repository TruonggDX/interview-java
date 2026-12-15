window.THEORY = window.THEORY || {};
window.THEORY["t22"] = [
 {
  "h": "Vì sao cần ứng dụng bất đồng bộ",
  "md": "Lập trình bất đồng bộ (async) đặc biệt hữu ích trong web app và microservices:\n\n- **Hiệu suất**: các tác vụ chạy đồng thời, hiệu quả với **I/O-bound** (gọi API, truy vấn DB, đọc/ghi file). Thay vì block thread để chờ, thread được giải phóng xử lý request khác.\n- **Khả năng mở rộng (scalability)**: xử lý nhiều request hơn với cùng tài nguyên, chịu tải tốt hơn.\n- **Khả năng phản hồi (responsiveness)**: tránh block luồng chính/UI thread.\n- **Hiệu quả tài nguyên**: cần ít thread hơn nên tốn ít bộ nhớ hơn.\n\nVí dụ điển hình: gửi email, ghi log/audit, gọi dịch vụ bên ngoài mà người dùng không cần chờ kết quả ngay."
 },
 {
  "h": "Bật async: @EnableAsync và @Async",
  "md": "**Bước 1**: thêm `@EnableAsync` vào class chính hoặc một class `@Configuration`.\n\n```java\n@SpringBootApplication\n@EnableAsync\npublic class MyApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(MyApplication.class, args);\n  }\n}\n```\n\n**Bước 2**: đánh dấu method cần chạy bất đồng bộ bằng `@Async`.\n\n```java\n@Service\npublic class EmailService {\n  @Async\n  public void sendEmail(String to, String subject, String body) {\n    // giả lập tác vụ chậm\n    try { Thread.sleep(5000); } catch (InterruptedException e) { e.printStackTrace(); }\n    System.out.println(\"Email sent to \" + to);\n  }\n}\n```\n\nMethod có thể trả `void`, `Future` hoặc `CompletableFuture`. Caller trả về ngay, việc gửi email chạy ở thread khác."
 },
 {
  "h": "Ràng buộc của @Async (proxy)",
  "md": "`@Async` hoạt động qua **proxy** của Spring (AOP), nên có các ràng buộc:\n\n- Method phải **public**.\n- **Không gọi từ bên trong cùng class** (self-invocation): lời gọi `this.method()` bỏ qua proxy nên chạy đồng bộ. Cách xử lý: tách sang bean khác rồi inject vào.\n- Class phải là Spring bean (`@Service`, `@Component`...), không phải đối tượng tạo bằng `new`.\n- Thiếu `@EnableAsync` thì `@Async` bị bỏ qua, method vẫn chạy đồng bộ mà không báo lỗi.\n- Lưu ý ngữ cảnh: `@Transactional`, `SecurityContext`, `ThreadLocal` không tự lan sang thread mới.\n\n> Hay bị hỏi: vì sao @Async không chạy bất đồng bộ? Thường do self-invocation, method không public, hoặc quên @EnableAsync."
 },
 {
  "h": "Tùy chỉnh ThreadPool cho @Async",
  "md": "Mặc định (không có cấu hình riêng) Spring dùng `SimpleAsyncTaskExecutor`: tạo thread mới cho mỗi task, không tái sử dụng, dễ cạn tài nguyên khi tải cao. (Spring Boot auto-config sẵn `ThreadPoolTaskExecutor` nếu bạn không tự khai báo, nhưng vẫn nên cấu hình tường minh.) Nên định nghĩa `ThreadPoolTaskExecutor`:\n\n```java\n@Configuration\n@EnableAsync\npublic class AsyncConfig {\n  @Bean(name = \"taskExecutor\")\n  public Executor taskExecutor() {\n    ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();\n    executor.setCorePoolSize(5);\n    executor.setMaxPoolSize(10);\n    executor.setQueueCapacity(25);\n    executor.setThreadNamePrefix(\"AsyncThread-\");\n    executor.initialize();\n    return executor;\n  }\n}\n```\n\nChỉ định executor cho method: `@Async(\"taskExecutor\")`.\n\n- **corePoolSize**: số thread giữ sẵn.\n- **queueCapacity**: hàng đợi; chỉ khi đầy mới tăng thread lên **maxPoolSize**.\n- Quá max và queue đầy thì áp dụng rejection policy (mặc định ném `TaskRejectedException`)."
 },
 {
  "h": "Đồng bộ và bất đồng bộ: so sánh",
  "md": "| Tiêu chí | Đồng bộ (sync) | Bất đồng bộ (async) |\n|---|---|---|\n| Luồng thực thi | Tuần tự, xong việc này mới sang việc sau | Chạy đồng thời, độc lập |\n| Blocking | Thread bị block khi chờ I/O | Non-blocking, thread làm việc khác khi chờ |\n| Hiệu quả tài nguyên | Cần nhiều thread hơn, tốn bộ nhớ | Ít thread hơn cho cùng số request |\n| Độ phức tạp | Code đơn giản, dễ hiểu | Phức tạp hơn: concurrency, callback, Future |\n| Khả năng mở rộng | Khó mở rộng khi tải tăng | Dễ mở rộng, chịu tải tốt |\n| Trường hợp dùng | Tác vụ CPU-bound, app đơn giản | Tác vụ I/O-bound (API, DB), cần phản hồi nhanh |\n\n> Hay bị hỏi: async có luôn nhanh hơn không? Không. Với CPU-bound, async không giảm tổng công việc, còn thêm chi phí chuyển thread; lợi ích chính nằm ở I/O-bound."
 },
 {
  "h": "Trả kết quả bằng CompletableFuture",
  "md": "Khi cần kết quả từ method async, trả về `CompletableFuture` (hoặc `Future`).\n\n```java\n@Async\npublic CompletableFuture<String> doSomething() {\n  return CompletableFuture.completedFuture(\"Success\");\n}\n```\n\nCó thể chạy nhiều tác vụ song song rồi chờ tất cả:\n\n```java\nCompletableFuture<String> a = service.callA();\nCompletableFuture<String> b = service.callB();\nCompletableFuture.allOf(a, b).join();\n```\n\nGọi `get()`/`join()` ngay sau khi gọi method sẽ block caller và làm mất lợi ích của async; nên gọi nhiều tác vụ trước, chờ sau. Có thể nối bằng `thenApply`, `thenCombine`, `exceptionally`..."
 },
 {
  "h": "Xử lý exception với Future/CompletableFuture",
  "md": "Exception ném trong method `@Async` **không thể bắt bằng try-catch ở caller** vì nó chạy trên thread khác.\n\n**Cách 1**: nếu method trả `Future`/`CompletableFuture`, exception được bọc trong `ExecutionException` và ném ra khi gọi `get()`.\n\n```java\n@Async\npublic CompletableFuture<String> doSomething() {\n  if (error) throw new RuntimeException(\"Error in async method\");\n  return CompletableFuture.completedFuture(\"Success\");\n}\n\n// Caller\ntry {\n  String result = myAsyncService.doSomething().get(); // exception ném ở đây\n} catch (InterruptedException | ExecutionException e) {\n  System.err.println(\"Exception caught: \" + e.getCause().getMessage());\n}\n```\n\nDùng `e.getCause()` để lấy exception gốc. Với `CompletableFuture` có thể dùng `exceptionally` hoặc `handle` thay vì block."
 },
 {
  "h": "Xử lý exception với AsyncUncaughtExceptionHandler",
  "md": "**Cách 2**: với method trả `void` (không có Future để lấy lỗi), implement `AsyncUncaughtExceptionHandler`.\n\n```java\npublic class CustomAsyncExceptionHandler implements AsyncUncaughtExceptionHandler {\n  @Override\n  public void handleUncaughtException(Throwable ex, Method method, Object... params) {\n    System.err.println(\"Exception message - \" + ex.getMessage());\n    System.err.println(\"Method name - \" + method.getName());\n    for (Object p : params) System.err.println(\"Parameter value - \" + p);\n  }\n}\n```\n\nĐăng ký qua `AsyncConfigurer`:\n\n```java\n@Configuration\n@EnableAsync\npublic class AsyncConfig implements AsyncConfigurer {\n  @Override\n  public Executor getAsyncExecutor() {\n    ThreadPoolTaskExecutor ex = new ThreadPoolTaskExecutor();\n    ex.setCorePoolSize(5);\n    ex.initialize();\n    return ex;\n  }\n\n  @Override\n  public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {\n    return new CustomAsyncExceptionHandler();\n  }\n}\n```\n\n> Hay bị hỏi: lỗi trong @Async void đi đâu? Nếu không có handler, chỉ bị log; handler này cho phép ghi log/alert có ngữ cảnh (method, tham số)."
 }
];
