window.THEORY = window.THEORY || {};
window.THEORY["t23"] = [
 {
  "h": "fixedRate, fixedDelay và cron",
  "md": "Ba cách khai báo lịch trong `@Scheduled`:\n\n| Kiểu | Hành vi |\n|---|---|\n| `fixedRate=5000` | Bắt đầu task mới mỗi 5s tính từ lúc task trước **bắt đầu**. Nếu task chạy lâu hơn 5s thì lần kế tiếp bị **trễ**, bắt đầu ngay khi lần trước xong (cùng một method không chạy song song với chính nó, kể cả khi pool có nhiều thread; chỉ chồng nhau nếu method còn là `@Async`) |\n| `fixedDelay=5000` | Chạy lại sau 5s kể từ khi task trước **kết thúc**; khoảng nghỉ giữa hai lần luôn đủ 5s |\n| `cron` | Biểu thức cron linh hoạt; mặc định theo múi giờ hệ thống, có thể chỉ định `zone` |\n\n```java\n@Scheduled(fixedRate = 5000) void ping() {}\n@Scheduled(fixedDelay = 5000) void poll() {}\n@Scheduled(cron = \"0 0 2 * * *\", zone = \"Asia/Ho_Chi_Minh\") void nightlyJob() {}\n```\n\n> Hay bị hỏi: fixedRate khác fixedDelay? fixedRate tính chu kỳ từ lúc bắt đầu (task chậm thì lần sau bị dồn/trễ, không có khoảng nghỉ), fixedDelay tính từ lúc kết thúc (luôn có khoảng nghỉ cố định)."
 },
 {
  "h": "Bật scheduling và cấu hình cơ bản",
  "md": "Cần `@EnableScheduling` thì `@Scheduled` mới có tác dụng. Method được `@Scheduled` phải **không có tham số** và thường trả `void`.\n\n```java\n@SpringBootApplication\n@EnableScheduling\npublic class App {\n  public static void main(String[] args) { SpringApplication.run(App.class, args); }\n}\n\n@Component\nclass ScheduledTasks {\n  @Scheduled(fixedDelay = 10_000, initialDelay = 5_000)\n  void runAfterStartup() { /* ... */ }\n}\n```\n\n`initialDelay` là thời gian chờ trước lần chạy đầu tiên kể từ khi app khởi động. Giá trị có thể lấy từ config bằng placeholder, ví dụ `fixedDelayString`."
 },
 {
  "h": "Thread pool cho scheduled task",
  "md": "Mặc định Spring dùng scheduler **một thread** (single-thread), nên nếu một job chạy lâu thì các job khác bị trễ. Cấu hình thread pool qua `SchedulingConfigurer`:\n\n```java\n@Configuration\n@EnableScheduling\npublic class SchedulingConfig implements SchedulingConfigurer {\n  @Override\n  public void configureTasks(ScheduledTaskRegistrar registrar) {\n    ThreadPoolTaskScheduler ts = new ThreadPoolTaskScheduler();\n    ts.setPoolSize(10);\n    ts.setThreadNamePrefix(\"sched-\");\n    ts.setRemoveOnCancelPolicy(true);\n    ts.initialize();\n    registrar.setTaskScheduler(ts);\n  }\n}\n```\n\nVới Spring Boot có thể chỉnh nhanh bằng `spring.task.scheduling.pool.size=10`. Thread pool cho phép các job chạy song song, nhưng khi đó phải đảm bảo job **idempotent** để tránh xử lý trùng dữ liệu."
 },
 {
  "h": "Xử lý lỗi, retry và backoff",
  "md": "- `@Scheduled` mặc định **nuốt exception** (chỉ log) và vẫn chạy ở lần lịch kế tiếp.\n- **Không có retry tự động**; phải tự làm hoặc dùng thư viện.\n\nTự triển khai retry với **exponential backoff**:\n\n```java\n@Scheduled(fixedDelay = 30_000)\nvoid run() {\n  int attempts = 0; long delay = 1000;\n  while (attempts < 3) {\n    try { doWork(); return; }\n    catch (Exception ex) {\n      attempts++; log.warn(\"Attempt {} failed\", attempts, ex);\n      try { Thread.sleep(delay); } catch (InterruptedException ignored) {}\n      delay *= 2; // 1s, 2s, 4s\n    }\n  }\n}\n```\n\nHoặc dùng **Spring Retry** (`spring-retry`) với `@Retryable` và `@Recover` (cần `@EnableRetry`). Lưu ý `Thread.sleep` trong job sẽ chiếm thread của scheduler."
 },
 {
  "h": "Multi-instance và ShedLock",
  "md": "Khi chạy nhiều instance (Kubernetes, autoscaling), `@Scheduled` chạy trên **mỗi instance** nên job bị chạy trùng. **ShedLock** đảm bảo tại một thời điểm chỉ một instance chạy job, bằng lock lưu ở DB/Redis...\n\n```java\n@EnableSchedulerLock(defaultLockAtMostFor = \"10m\")\n@Configuration\nclass ShedLockConfig {\n  @Bean\n  public LockProvider lockProvider(DataSource ds) {\n    return new JdbcTemplateLockProvider(\n      JdbcTemplateLockProvider.Configuration.builder()\n        .withJdbcTemplate(new JdbcTemplate(ds))\n        .usingDbTime() // tránh lệch giờ giữa các node\n        .build());\n  }\n}\n\n@Component\nclass ReportJob {\n  @Scheduled(cron = \"0 0 * * * *\")\n  @SchedulerLock(name = \"reportJob\", lockAtLeastFor = \"PT10S\", lockAtMostFor = \"PT5M\")\n  void run() { /* ... */ }\n}\n```\n\n- **lockAtMostFor**: giữ lock tối đa bao lâu, phòng khi node chết giữa chừng.\n- **lockAtLeastFor**: giữ lock tối thiểu, tránh node khác chạy lại ngay khi job quá nhanh.\n\nDependency: `shedlock-spring` và một provider (vd `shedlock-provider-jdbc-template`; với JDBC cần tạo sẵn bảng `shedlock`). Dù có lock vẫn nên thiết kế job **idempotent** (chạy lại không gây tác dụng phụ), dùng checkpoint hoặc upsert theo key."
 },
 {
  "h": "Múi giờ và cron của Spring",
  "md": "Cron của Spring có **6 trường**: `giây phút giờ ngày tháng thứ` (khác cron Unix 5 trường).\n\n- Dùng thuộc tính `zone` để chạy đúng múi giờ mong muốn, đặc biệt quan trọng với **Daylight Saving Time**; nếu bỏ `zone` thì dùng múi giờ hệ thống của server.\n\n```java\n// 8h sáng thứ Hai đến thứ Sáu theo giờ Việt Nam\n@Scheduled(cron = \"0 0 8 * * MON-FRI\", zone = \"Asia/Ho_Chi_Minh\")\n```\n\nMột số ví dụ: `0 0/15 * * * *` (mỗi 15 phút), `0 0 2 * * *` (2h sáng hằng ngày), `0 0 0 1 * *` (đầu mỗi tháng)."
 },
 {
  "h": "Scheduling động với TaskScheduler",
  "md": "Khi cần tạo/hủy job lúc runtime (cấu hình từ database, UI), dùng `TaskScheduler` thay vì `@Scheduled` tĩnh.\n\n```java\n@Service\n@RequiredArgsConstructor\npublic class DynamicScheduler {\n  private final TaskScheduler scheduler;\n  private final Map<String, ScheduledFuture<?>> futures = new ConcurrentHashMap<>();\n\n  public void schedule(String id, Runnable task, String cron) {\n    CronTrigger trigger = new CronTrigger(cron, ZoneId.of(\"Asia/Ho_Chi_Minh\"));\n    cancel(id);\n    futures.put(id, scheduler.schedule(task, trigger));\n  }\n\n  public void cancel(String id) {\n    Optional.ofNullable(futures.remove(id)).ifPresent(f -> f.cancel(false));\n  }\n}\n```\n\nBean `TaskScheduler` mặc định là `ThreadPoolTaskScheduler` (Boot auto-config); có thể tự khai báo bean để kiểm soát pool size. Lưu `ScheduledFuture` trong map để hủy hoặc đặt lại lịch; `cancel(false)` không ngắt task đang chạy."
 },
 {
  "h": "Công việc dài, non-blocking và chia nhỏ",
  "md": "Để scheduler thread không bị chiếm lâu:\n\n- Tránh chặn lâu trong thread scheduler: đẩy việc nặng sang **queue** (Kafka/RabbitMQ) hoặc một pool `@Async` riêng.\n- Chia dữ liệu theo **batch**, commit từng phần để giảm thời gian giữ lock DB.\n- Đặt **timeout** và logging để phát hiện job bị treo.\n\n```java\n@Scheduled(cron = \"0 0 * * * *\")\nvoid enqueue() {\n  asyncService.processBatch(); // @Async trên pool riêng, scheduler trả thread ngay\n}\n```"
 },
 {
  "h": "Quartz Scheduler: khi nào dùng",
  "md": "`@Scheduled` đủ cho nhu cầu đơn giản. Dùng **Quartz** khi cần:\n\n- Lịch phức tạp, **misfire instructions** (xử lý job bị lỡ lịch), calendars (loại trừ ngày lễ).\n- **Job persistence**, **clustering**, failover chuẩn (JDBC JobStore).\n- Job workflow và quản trị qua UI.\n\n```xml\n<dependency>\n  <groupId>org.springframework.boot</groupId>\n  <artifactId>spring-boot-starter-quartz</artifactId>\n</dependency>\n```\n\nCấu hình `org.quartz.jobStore` (JDBC JobStore) để bật clustering. Đổi lại Quartz nặng và phức tạp hơn `@Scheduled`.\n\n> Hay bị hỏi: @Scheduled vs Quartz? @Scheduled nhẹ, in-memory, không persist; Quartz có persistence, cluster, misfire handling."
 },
 {
  "h": "Observability cho scheduled job",
  "md": "Nên đo lường job: thời gian chạy, số lần thành công/thất bại qua **Micrometer**, kèm logging và tracing.\n\n```java\n@Component\n@RequiredArgsConstructor\nclass MetricJob {\n  private final MeterRegistry meter;\n\n  @Scheduled(cron = \"0 0 * * * *\")\n  void run() {\n    long start = System.nanoTime(); boolean ok = false;\n    try { /* work */ ok = true; }\n    finally {\n      long ms = TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - start);\n      meter.counter(\"jobs.run\", \"name\", \"metricJob\", \"success\", String.valueOf(ok)).increment();\n      meter.timer(\"jobs.duration\", \"name\", \"metricJob\").record(ms, TimeUnit.MILLISECONDS);\n    }\n  }\n}\n```\n\nMetric này xuất hiện qua Actuator (`/actuator/metrics`, `/actuator/prometheus`) để dựng dashboard và cảnh báo khi job fail hoặc chạy quá lâu. Log nên có tên job và id lần chạy."
 }
];
