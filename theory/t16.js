window.THEORY = window.THEORY || {};
window.THEORY["t16"] = [
 {
  "h": "Các thuộc tính của @Transactional",
  "md": "`@Transactional` quản lý transaction theo kiểu khai báo (declarative) dựa trên AOP proxy. Các thuộc tính chính:\n\n- **propagation**: hành vi khi method được gọi trong ngữ cảnh đã có transaction (REQUIRED, REQUIRES_NEW...).\n- **isolation**: mức cô lập (READ_COMMITTED, SERIALIZABLE...).\n- **timeout**: thời gian tối đa transaction được chạy.\n- **readOnly**: đánh dấu chỉ đọc, giúp tối ưu.\n- **rollbackFor / noRollbackFor**: chỉ định exception sẽ (hoặc không) gây rollback.\n- **transactionManager**: chọn manager khi có nhiều datasource.\n\nNên đặt trên method public của class ở **service layer**."
 },
 {
  "h": "Propagation",
  "md": "| Mode | Hành vi |\n|---|---|\n| REQUIRED (mặc định) | Tham gia transaction hiện có, chưa có thì tạo mới |\n| REQUIRES_NEW | Luôn tạo transaction mới, suspend transaction hiện tại |\n| NESTED | Tạo savepoint trong transaction hiện tại (cần hỗ trợ savepoint, thường với DataSourceTransactionManager/JDBC) |\n| SUPPORTS | Tham gia nếu có, không có thì chạy không transaction |\n| MANDATORY | Bắt buộc phải có transaction, không có thì ném exception |\n| NEVER | Không được có transaction, nếu có thì ném exception |\n| NOT_SUPPORTED | Suspend transaction đang có, chạy non-transactional |\n\n**REQUIRED vs REQUIRES_NEW**: với REQUIRED, lỗi runtime ở method con làm cả transaction chung bị đánh dấu rollback-only. Với REQUIRES_NEW, method con có transaction độc lập: commit/rollback riêng, nên lỗi của nó không kéo theo cha nếu cha bắt exception. Dùng cho audit log, ghi nhận lỗi thanh toán.\n\n```java\n@Transactional\npublic void placeOrder() {\n    createOrder();\n    try {\n        payment.charge();            // @Transactional(propagation = REQUIRES_NEW)\n    } catch (Exception e) {\n        audit.markPaymentFailed();   // order vẫn có thể commit\n    }\n}\n```\n\n**NESTED**: lỗi ở method con chỉ rollback về savepoint, cha tiếp tục.\n\n```java\n@Transactional\npublic void parent() {\n    step1();\n    try { child(); } catch (Exception ignore) { }\n    step3();\n}\n\n@Transactional(propagation = Propagation.NESTED)\npublic void child() { risky(); }\n```\n\n> Lưu ý: các ví dụ này chỉ đúng khi gọi giữa các bean khác nhau (qua proxy)."
 },
 {
  "h": "Rollback rules: runtime vs checked exception",
  "md": "Mặc định Spring **rollback** với `RuntimeException` và `Error`, **không rollback** với checked exception.\n\n```java\n@Transactional(rollbackFor = IOException.class)      // ép rollback cho checked\npublic void importFile() throws IOException { ... }\n\n@Transactional(noRollbackFor = CustomBusinessException.class)  // không rollback cho runtime\npublic void process() { ... }\n```\n\nCạm bẫy: nếu bạn **catch** exception và không ném lại, Spring coi như thành công và commit. Muốn rollback mà vẫn bắt lỗi thì đánh dấu thủ công:\n\n```java\ntry { doWork(); }\ncatch (Exception e) {\n    TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();\n}\n```\n\n> Hay bị hỏi: Vì sao method ném checked exception mà dữ liệu vẫn được commit? Do rule mặc định, cần rollbackFor."
 },
 {
  "h": "Self-invocation và private method",
  "md": "Spring dùng AOP proxy để quản lý transaction. Lời gọi từ bên ngoài đi qua proxy nên transaction bắt đầu. Nhưng khi một method gọi method `@Transactional` khác **trong cùng class** (`this.otherMethod()`), lời gọi không đi qua proxy nên thuộc tính transaction của method bên trong bị bỏ qua.\n\nCách xử lý: tách method sang bean khác rồi inject, hoặc dùng `AopContext.currentProxy()`, hoặc AspectJ mode.\n\n**private method**: `@Transactional` không có hiệu lực vì proxy (JDK dựa trên interface, hoặc CGLIB cần method không private/final) không thể chặn private method. Tương tự với `final` và `static`.\n\n> Hay bị hỏi: Hai câu kinh điển \"tại sao @Transactional không chạy\" đều có đáp án ở proxy: self-invocation và private/final method."
 },
 {
  "h": "Isolation levels",
  "md": "Isolation quyết định các transaction đồng thời nhìn thấy dữ liệu của nhau thế nào. Ba hiện tượng: **Dirty read** (đọc dữ liệu chưa commit), **Non-repeatable read** (đọc lại cùng row ra giá trị khác), **Phantom read** (đọc lại cùng điều kiện ra thêm/mất row).\n\n| Level | Dirty read | Non-repeatable | Phantom |\n|---|---|---|---|\n| READ_UNCOMMITTED | Có thể | Có thể | Có thể |\n| READ_COMMITTED | Chặn | Có thể | Có thể |\n| REPEATABLE_READ | Chặn | Chặn | Có thể |\n| SERIALIZABLE | Chặn | Chặn | Chặn |\n\nSERIALIZABLE an toàn nhất nhưng giảm hiệu suất nhiều nhất. Mặc định phụ thuộc DB (PostgreSQL, Oracle: READ_COMMITTED; MySQL InnoDB: REPEATABLE_READ). Cấu hình: `@Transactional(isolation = Isolation.READ_COMMITTED)`."
 },
 {
  "h": "readOnly = true với JPA/Hibernate",
  "md": "`readOnly = true` là **hint** cho provider và DB rằng transaction chỉ đọc:\n- Hibernate đặt session/flush mode ở chế độ read-only: bỏ dirty checking và flush không cần thiết, tiết kiệm bộ nhớ và CPU.\n- DB/driver có thể tối ưu execution plan hoặc route sang replica.\n\nLưu ý: nếu vẫn sửa entity managed trong transaction này, thay đổi có thể không được flush (tùy cấu hình). Không dùng readOnly thay cho việc tách rõ đọc/ghi.\n\n```java\n@Transactional(readOnly = true)\npublic List<User> listUsers() {\n    return repo.findAll();\n}\n```"
 },
 {
  "h": "Transaction với @Async và reactive",
  "md": "- **@Async**: method chạy trên thread khác, **không kế thừa** transaction của thread gọi (transaction gắn với thread qua ThreadLocal). Method async cần `@Transactional` riêng để có transaction của chính nó.\n- **Reactive** (WebFlux, R2DBC): transaction gắn với **Reactor context**, không phải ThreadLocal. Dùng `TransactionalOperator` hoặc `@Transactional` kiểu reactive.\n\n```java\n@Service\npublic class UserService {\n    private final DatabaseClient client;\n    private final TransactionalOperator tx;\n\n    public Mono<Void> updateUser(User u) {\n        return tx.execute(status -> client.sql(\"UPDATE users ...\")\n            .fetch().rowsUpdated().then()).then();\n    }\n}\n```"
 },
 {
  "h": "Nhiều TransactionManager",
  "md": "Khi có nhiều datasource sẽ có nhiều `PlatformTransactionManager`. Đặt tên bean rồi chọn trong `@Transactional(transactionManager = \"...\")` (hoặc đánh dấu một cái `@Primary` làm mặc định).\n\n```java\n@Bean(\"txManagerA\")\nPlatformTransactionManager txA(@Qualifier(\"dsA\") DataSource ds) {\n    return new DataSourceTransactionManager(ds);\n}\n\n@Bean(\"txManagerB\")\nPlatformTransactionManager txB(@Qualifier(\"dsB\") DataSource ds) {\n    return new DataSourceTransactionManager(ds);\n}\n\n@Transactional(transactionManager = \"txManagerA\")\npublic void workOnA() { ... }\n```\n\nLưu ý: hai manager độc lập, không đảm bảo atomic giữa hai DB (cần distributed transaction, xem mục sau)."
 },
 {
  "h": "Distributed transaction trong microservices",
  "md": "Một transaction cục bộ không bao được nhiều service/DB. Các hướng tiếp cận:\n\n- **Saga pattern** (phổ biến nhất): chuỗi local transaction, mỗi bước thất bại sẽ chạy **compensating transaction** để hoàn tác các bước trước. Đạt **eventual consistency**. Có hai kiểu: choreography (qua event) và orchestration (có điều phối viên).\n- **Two-Phase Commit (2PC)**: strong consistency, nhưng cần transaction coordinator, giữ lock lâu, ảnh hưởng availability.\n- **Event-driven**: dùng message queue, các thao tác phải **idempotent** (xử lý lặp không sai); thường kết hợp Outbox pattern để đảm bảo ghi DB và gửi event nhất quán.\n\n> Hay bị hỏi: Vì sao microservices hay tránh 2PC? Khóa lâu, coordinator là điểm nghẽn, giảm availability (CAP)."
 },
 {
  "h": "Xử lý long-running transaction",
  "md": "Transaction dài giữ lock và connection lâu, dễ gây deadlock, timeout, cạn connection pool. Cách giảm:\n\n- **Chia nhỏ** thành nhiều transaction ngắn.\n- **Batch processing**: xử lý theo lô (chunk), commit từng lô.\n- **Optimistic locking** với `@Version` thay vì khóa dữ liệu lâu: phát hiện xung đột lúc ghi.\n- **Event-driven/async**: chuyển phần nặng sang xử lý bất đồng bộ.\n- Đặt `timeout` hợp lý và không gọi HTTP/IO chậm bên trong transaction."
 },
 {
  "h": "Các pitfall thường gặp với @Transactional",
  "md": "1. **Self-invocation** không qua proxy: tách bean hoặc dùng AopContext.\n2. **private/final/static method** không được proxy.\n3. Đặt trên **interface** có thể không hiệu lực khi dùng CGLIB; đặt trên class/method public là an toàn nhất.\n4. **Catch và nuốt exception** thì không rollback, trừ khi `setRollbackOnly`.\n5. **Checked exception** không rollback mặc định, cần `rollbackFor`.\n6. Đặt ở **controller layer**: giữ kết nối DB lâu; nên đặt ở service layer.\n7. **Open-in-view** (`spring.jpa.open-in-view` mặc định true) cho phép lazy load ngoài transaction, che giấu lỗi N+1 và giữ connection lâu; cân nhắc đặt `false`.\n8. Bean không do Spring quản lý (tạo bằng `new`) không có transaction.\n\n> Hay bị hỏi: Checklist \"vì sao @Transactional không hoạt động\": proxy bypass, visibility, exception rule, bean không được quản lý, sai transaction manager."
 }
];
