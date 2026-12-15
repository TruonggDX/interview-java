window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t17"] = {
 "essays": [
  {
   "q": "JPA và Hibernate khác nhau thế nào?",
   "a": "JPA (Java Persistence API) là một đặc tả (specification) của Java: định nghĩa khái niệm, API và quy tắc ánh xạ giữa object model và relational database, bản thân không phải implementation. Hibernate là một implementation phổ biến của JPA, là framework ORM hoàn chỉnh và còn có thêm nhiều tính năng/API mở rộng riêng. Có thể hình dung JPA như interface còn Hibernate như class implement nó; các implementation khác gồm EclipseLink, OpenJPA.",
   "kw": [
    [
     "specification",
     "đặc tả",
     "interface"
    ],
    [
     "implementation",
     "triển khai",
     "implement"
    ],
    [
     "orm"
    ],
    [
     "eclipselink",
     "openjpa"
    ]
   ]
  },
  {
   "q": "@Transactional là gì và hoạt động như thế nào phía sau?",
   "a": "@Transactional là annotation của Spring cho phép quản lý transaction theo kiểu khai báo (declarative). Nó dựa trên Spring AOP: Spring tạo proxy (CGLIB hoặc JDK Dynamic Proxy) bao quanh bean. Khi method được gọi từ bên ngoài, proxy intercept, bắt đầu hoặc tham gia transaction (tùy propagation), chạy method gốc, rồi commit nếu thành công hoặc rollback nếu có exception.",
   "kw": [
    [
     "aop"
    ],
    [
     "proxy"
    ],
    [
     "cglib",
     "jdk dynamic proxy",
     "dynamic proxy"
    ],
    [
     "commit"
    ],
    [
     "rollback"
    ]
   ]
  },
  {
   "q": "Spring Boot hỗ trợ quản lý transaction như thế nào?",
   "a": "Transaction management đảm bảo một chuỗi thao tác được thực thi như một đơn vị atomic: tất cả thành công thì commit, có lỗi thì rollback toàn bộ. Spring Boot đơn giản hóa bằng auto-configuration: khi phát hiện Spring Data JPA và DataSource, nó tự cấu hình PlatformTransactionManager (thường là JpaTransactionManager). Lập trình viên chỉ cần khai báo hành vi bằng @Transactional thay vì quản lý thủ công (programmatic).",
   "kw": [
    [
     "atomic",
     "đơn vị công việc"
    ],
    [
     "auto-configuration",
     "autoconfig",
     "tự động cấu hình"
    ],
    [
     "platformtransactionmanager",
     "jpatransactionmanager",
     "transaction manager"
    ],
    [
     "declarative",
     "khai báo"
    ]
   ]
  },
  {
   "q": "Các thuộc tính cấu hình quan trọng của @Transactional?",
   "a": "propagation: hành vi khi gọi trong transaction đã tồn tại (REQUIRED mặc định, REQUIRES_NEW, NESTED). isolation: mức cô lập (READ_COMMITTED, SERIALIZABLE...). timeout: thời gian tối đa (giây) trước khi rollback. readOnly: đánh dấu chỉ đọc, gợi ý tối ưu cho persistence provider. rollbackFor/noRollbackFor: chỉ định exception nào gây hoặc không gây rollback.",
   "kw": [
    [
     "propagation"
    ],
    [
     "isolation"
    ],
    [
     "timeout"
    ],
    [
     "readonly",
     "read-only"
    ],
    [
     "rollbackfor",
     "norollbackfor"
    ]
   ]
  },
  {
   "q": "Tại sao gọi method @Transactional từ bên trong cùng class lại không có hiệu lực? Cách khắc phục?",
   "a": "Do cơ chế proxy: gọi this.method() là gọi trực tiếp trên đối tượng gốc, bỏ qua proxy, mà logic transaction nằm ở proxy nên transaction không được bắt đầu (self-invocation). Cách giải quyết: tự inject chính service đó (self-injection) và gọi qua bean được inject, hoặc tách method sang một Spring bean khác rồi gọi từ service hiện tại.",
   "kw": [
    [
     "proxy"
    ],
    [
     "self-invocation",
     "this",
     "nội bộ",
     "cùng class",
     "cùng một đối tượng"
    ],
    [
     "self-injection",
     "tự inject",
     "inject"
    ],
    [
     "bean khác",
     "tách",
     "another bean"
    ]
   ]
  },
  {
   "q": "Phân biệt propagation REQUIRED và REQUIRES_NEW.",
   "a": "REQUIRED (mặc định): nếu đã có transaction thì tham gia vào nó, nếu chưa có thì tạo mới; là lựa chọn phổ biến nhất. REQUIRES_NEW: luôn bắt đầu transaction mới, transaction đang tồn tại bị tạm dừng (suspend). Dùng REQUIRES_NEW khi muốn một phần công việc commit hoặc rollback độc lập với transaction bên ngoài.",
   "kw": [
    [
     "required"
    ],
    [
     "requires_new",
     "requires new"
    ],
    [
     "suspend",
     "tạm dừng"
    ],
    [
     "độc lập",
     "independent"
    ]
   ]
  },
  {
   "q": "Mặc định @Transactional rollback khi nào? Làm sao rollback cho checked exception?",
   "a": "Mặc định Spring chỉ rollback với RuntimeException và Error (unchecked). Checked exception như IOException, SQLException không gây rollback. Để buộc rollback ta dùng thuộc tính rollbackFor, ví dụ @Transactional(rollbackFor = IOException.class).",
   "kw": [
    [
     "runtimeexception",
     "unchecked"
    ],
    [
     "error"
    ],
    [
     "checked"
    ],
    [
     "rollbackfor"
    ]
   ]
  },
  {
   "q": "@Transactional(readOnly = true) có tác dụng gì?",
   "a": "Là cờ tối ưu hiệu suất cho cả Spring và persistence provider. Phía Hibernate, nó bỏ qua dirty checking nên giảm tải công việc. Phía JDBC driver, có thể đặt cờ read-only trên connection để database tối ưu cho truy vấn chỉ đọc.",
   "kw": [
    [
     "dirty checking",
     "dirty check"
    ],
    [
     "hibernate"
    ],
    [
     "read-only",
     "readonly",
     "chỉ đọc"
    ],
    [
     "connection",
     "jdbc"
    ]
   ]
  },
  {
   "q": "Khi dùng @Transactional cần lưu ý gì về visibility của method?",
   "a": "Chỉ nên đánh dấu @Transactional cho method public. Method private sẽ bị bỏ qua một cách âm thầm (không báo lỗi) vì proxy không áp dụng được (protected/package-private chỉ hoạt động với class-based proxy từ Spring 6, nên tốt nhất vẫn dùng public). Kết hợp với vấn đề self-invocation, đây là hai bẫy phổ biến khiến transaction không hoạt động.",
   "kw": [
    [
     "public"
    ],
    [
     "private",
     "protected"
    ],
    [
     "bỏ qua",
     "ignore",
     "âm thầm",
     "silent"
    ],
    [
     "proxy"
    ]
   ]
  },
  {
   "q": "So sánh @OneToMany/@ManyToOne và @ManyToMany; mappedBy và helper method dùng để làm gì?",
   "a": "@OneToMany/@ManyToOne: bên Many (Order) giữ foreign key qua @JoinColumn, bên One (User) dùng mappedBy trỏ tới field phía Many để chỉ ra đây là bên không sở hữu quan hệ; thường kèm cascade và orphanRemoval. @ManyToMany cần bảng trung gian khai báo bằng @JoinTable (joinColumns, inverseJoinColumns), bên kia dùng mappedBy. Helper method (addOrder) đồng bộ cả hai phía của quan hệ bidirectional.",
   "kw": [
    [
     "mappedby"
    ],
    [
     "joincolumn",
     "foreign key"
    ],
    [
     "jointable",
     "bảng trung gian",
     "join table"
    ],
    [
     "cascade",
     "orphanremoval"
    ],
    [
     "bidirectional",
     "hai chiều",
     "helper"
    ]
   ]
  },
  {
   "q": "N+1 problem là gì?",
   "a": "N+1 xảy ra khi có 1 query để lấy N entity cha, rồi lại phát sinh thêm N query để lấy dữ liệu liên quan (lazy) của từng entity. Tổng cộng N+1 query gây chậm nghiêm trọng khi N lớn.",
   "kw": [
    [
     "1 query",
     "một query"
    ],
    [
     "n query",
     "n queries"
    ],
    [
     "lazy",
     "related",
     "liên quan"
    ]
   ]
  },
  {
   "q": "Các cách giải quyết N+1 problem trong Spring Data JPA?",
   "a": "Có ba cách chính: (1) JOIN FETCH trong JPQL để lấy entity cha và con trong một query; (2) @EntityGraph (attributePaths hoặc @NamedEntityGraph) để chỉ định thuộc tính cần fetch cùng; (3) batch fetching bằng cấu hình hibernate default_batch_fetch_size để load nhiều bản ghi con trong một query dạng IN.",
   "kw": [
    [
     "join fetch"
    ],
    [
     "entitygraph",
     "entity graph"
    ],
    [
     "batch",
     "default_batch_fetch_size"
    ]
   ]
  },
  {
   "q": "So sánh LAZY và EAGER loading, giá trị mặc định?",
   "a": "LAZY chỉ load khi truy cập thuộc tính, tốt hơn về hiệu năng nếu không cần dữ liệu nhưng có thể ném LazyInitializationException nếu session đã đóng. EAGER load ngay cùng parent entity, có thể gây overhead và không có LazyInitializationException. Mặc định: @OneToMany, @ManyToMany là LAZY; @OneToOne, @ManyToOne là EAGER.",
   "kw": [
    [
     "lazy"
    ],
    [
     "eager"
    ],
    [
     "lazyinitializationexception"
    ],
    [
     "onetomany",
     "manytomany"
    ],
    [
     "manytoone",
     "onetoone"
    ]
   ]
  },
  {
   "q": "Phân biệt save() và saveAndFlush().",
   "a": "save() đưa thay đổi vào hàng đợi (persistence context), sẽ được flush khi transaction commit hoặc khi cần. saveAndFlush() đồng bộ ngay lập tức với database. Dùng saveAndFlush khi cần ID ngay, muốn bắt vi phạm constraint sớm, hoặc khi test với database.",
   "kw": [
    [
     "flush"
    ],
    [
     "commit",
     "transaction"
    ],
    [
     "ngay",
     "immediately"
    ],
    [
     "constraint"
    ]
   ]
  },
  {
   "q": "Cách phân trang (pagination) trong Spring Data JPA?",
   "a": "Tạo Pageable bằng PageRequest.of(page, size, Sort.by(sortBy)) rồi truyền vào repository.findAll(pageable), kết quả trả về là Page<T> chứa dữ liệu và thông tin phân trang. Trong controller thường nhận page, size, sortBy qua @RequestParam với defaultValue.",
   "kw": [
    [
     "pageable",
     "pagerequest"
    ],
    [
     "page"
    ],
    [
     "sort"
    ],
    [
     "findall"
    ]
   ]
  },
  {
   "q": "@Version và optimistic locking hoạt động ra sao?",
   "a": "Optimistic locking ngăn lost update khi truy cập đồng thời. Field đánh dấu @Version (Long/Integer/timestamp) do Hibernate tự quản lý: mỗi lần update, câu lệnh kèm điều kiện version và tăng version. Nếu entity đã bị transaction khác sửa (version khác), update không khớp và ném OptimisticLockException để client xử lý retry.",
   "kw": [
    [
     "optimistic"
    ],
    [
     "version"
    ],
    [
     "lost update"
    ],
    [
     "optimisticlockexception",
     "exception",
     "conflict",
     "xung đột"
    ]
   ]
  },
  {
   "q": "CrudRepository khác JpaRepository thế nào?",
   "a": "Hierarchy: Repository -> CrudRepository -> PagingAndSortingRepository -> JpaRepository. CrudRepository cung cấp CRUD cơ bản. JpaRepository bổ sung phân trang/sắp xếp, thao tác batch (deleteAllInBatch, saveAllAndFlush) và flush(), và là lựa chọn phổ biến nhất khi dùng JPA.",
   "kw": [
    [
     "crudrepository"
    ],
    [
     "jparepository"
    ],
    [
     "flush"
    ],
    [
     "batch"
    ],
    [
     "paging",
     "sorting",
     "phân trang"
    ]
   ]
  },
  {
   "q": "Các loại custom query trong Spring Data JPA?",
   "a": "JPQL: @Query với tên entity và @Param đặt tên tham số. Native query: @Query(nativeQuery = true, value = \"SQL...\") dùng SQL thuần với tham số vị trí như ?1. Modifying query: @Modifying kết hợp @Query cho UPDATE/DELETE, trả về int là số dòng bị ảnh hưởng.",
   "kw": [
    [
     "jpql"
    ],
    [
     "native"
    ],
    [
     "@modifying",
     "modifying"
    ],
    [
     "@param",
     "param"
    ]
   ]
  },
  {
   "q": "findById() khác getOne() (getReferenceById()) thế nào?",
   "a": "findById() trả về Optional<T> và thực thi query ngay, trả entity thật. getOne() (deprecated) trả về proxy lazy mà không query, chỉ ném exception khi truy cập nếu không tồn tại. getReferenceById() là phương thức thay thế cho getOne().",
   "kw": [
    [
     "findbyid"
    ],
    [
     "optional"
    ],
    [
     "proxy"
    ],
    [
     "getreferencebyid",
     "getone"
    ]
   ]
  },
  {
   "q": "Derived query methods là gì? Cho ví dụ.",
   "a": "Spring Data JPA tự sinh query từ tên method theo quy ước. Ví dụ: findByEmailAndActive, findByAgeBetween, findByNameStartingWith, findByNameContaining, findByAgeOrderByNameAsc, findTop10ByOrderByScoreDesc, countByStatus, existsByEmail. Các từ khóa như And, Between, GreaterThan, OrderBy, First/Top, count, exists tạo nên điều kiện tương ứng.",
   "kw": [
    [
     "tên method",
     "method name",
     "tên phương thức"
    ],
    [
     "findby"
    ],
    [
     "countby",
     "existsby"
    ],
    [
     "top",
     "first",
     "orderby"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng Native Queries?",
   "a": "Dùng khi cần tính năng đặc thù của database (ví dụ phép toán mảng PostgreSQL ANY(tags)), khi cần query phức tạp tối ưu hiệu năng (window function như ROW_NUMBER() OVER PARTITION BY), hoặc bulk operations (UPDATE hàng loạt với hàm date của DB, kèm @Modifying). Đổi lại mất tính portable giữa các database.",
   "kw": [
    [
     "database-specific",
     "đặc thù",
     "postgresql"
    ],
    [
     "window function",
     "row_number"
    ],
    [
     "bulk"
    ],
    [
     "@modifying",
     "modifying"
    ]
   ]
  },
  {
   "q": "Mô tả cách triển khai quan hệ One-to-Many/Many-to-One theo best practice.",
   "a": "Bên Many (Employee) giữ foreign key với @ManyToOne(fetch = LAZY) và @JoinColumn. Bên One (Department) dùng @OneToMany(mappedBy, cascade = ALL, orphanRemoval = true, fetch = LAZY) với collection khởi tạo sẵn. Viết helper methods addEmployee/removeEmployee để đồng bộ cả hai phía của quan hệ bidirectional.",
   "kw": [
    [
     "manytoone",
     "lazy"
    ],
    [
     "onetomany",
     "mappedby"
    ],
    [
     "cascade",
     "orphanremoval"
    ],
    [
     "helper",
     "đồng bộ",
     "hai phía",
     "bidirectional"
    ]
   ]
  },
  {
   "q": "Các tham số chính khi tinh chỉnh HikariCP?",
   "a": "maximum-pool-size (ví dụ 20; công thức tham khảo của Hikari: số core * 2 + số ổ đĩa, thường chỉ 10-20), minimum-idle (giữ connection sẵn sàng), connection-timeout (30s thời gian chờ lấy connection), idle-timeout (10 phút), max-lifetime (30 phút, nên nhỏ hơn timeout của DB), keepalive-time (tránh firewall cắt connection), leak-detection-threshold (chỉ dev/staging). Ngoài ra cấu hình data-source-properties như cachePrepStmts, prepStmtCacheSize, useServerPrepStmts.",
   "kw": [
    [
     "maximum-pool-size",
     "pool size"
    ],
    [
     "connection-timeout"
    ],
    [
     "max-lifetime",
     "maxlifetime"
    ],
    [
     "idle",
     "keepalive"
    ],
    [
     "leak-detection",
     "leak"
    ]
   ]
  },
  {
   "q": "Công thức xác định kích thước connection pool và lưu ý khi áp dụng?",
   "a": "Công thức từ HikariCP docs: Pool Size = Tn * (Cm - 1) + 1, trong đó Tn là số thread tối đa và Cm là số connection đồng thời trung bình một thread cần. Ví dụ 100 thread, mỗi request cần 2 connection: 100*(2-1)+1 = 101. Đây chỉ là điểm khởi đầu: pool tối ưu thường nhỏ hơn nhiều, pool 10-20 thường đủ cho hầu hết ứng dụng.",
   "kw": [
    [
     "tn",
     "thread"
    ],
    [
     "cm",
     "connection đồng thời",
     "concurrent"
    ],
    [
     "nhỏ hơn",
     "10-20",
     "small"
    ]
   ]
  },
  {
   "q": "Cần giám sát những metric nào của HikariCP?",
   "a": "Dùng HikariPoolMXBean (hoặc Micrometer export sang Prometheus/Grafana) để theo dõi activeConnections, idleConnections, totalConnections và threadsAwaitingConnection. Cảnh báo khi có thread đang chờ connection hoặc active chiếm gần hết (>=90%) tổng connection, dấu hiệu pool sắp bão hòa.",
   "kw": [
    [
     "micrometer",
     "prometheus"
    ],
    [
     "active",
     "idle"
    ],
    [
     "threadsawaitingconnection",
     "waiting",
     "chờ"
    ],
    [
     "bão hòa",
     "capacity",
     "saturat"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "JPA là gì so với Hibernate?",
   "o": [
    "JPA là đặc tả, Hibernate là một implementation của nó",
    "JPA là implementation, Hibernate là đặc tả",
    "Cả hai đều là implementation cạnh tranh nhau",
    "JPA là một thư viện kết nối JDBC, Hibernate là web framework"
   ],
   "a": 0,
   "e": "JPA chỉ định nghĩa API/quy tắc; Hibernate, EclipseLink, OpenJPA là các implementation."
  },
  {
   "q": "Thành phần nào sau đây KHÔNG phải là JPA provider (implementation)?",
   "o": [
    "Hibernate",
    "Spring Data JPA Repository",
    "EclipseLink",
    "OpenJPA"
   ],
   "a": 1,
   "e": "Spring Data JPA là lớp abstraction phía trên JPA provider, không phải provider."
  },
  {
   "q": "Spring tạo gì xung quanh bean có @Transactional để quản lý transaction?",
   "o": [
    "Một thread riêng cho mỗi method",
    "Một bản sao class được lưu trong database",
    "Một proxy (CGLIB hoặc JDK dynamic proxy)",
    "Một servlet filter"
   ],
   "a": 2,
   "e": "Cơ chế dựa trên Spring AOP proxy."
  },
  {
   "q": "Mặc định @Transactional sẽ rollback với loại exception nào?",
   "o": [
    "Mọi Exception kể cả checked",
    "Chỉ checked exception",
    "Chỉ SQLException",
    "RuntimeException và Error"
   ],
   "a": 3,
   "e": "Checked exception như IOException không gây rollback trừ khi cấu hình rollbackFor."
  },
  {
   "q": "Method processFile() throws IOException có @Transactional mặc định, ném IOException. Điều gì xảy ra?",
   "o": [
    "Transaction được commit (không rollback)",
    "Transaction luôn rollback",
    "Transaction bị treo đến timeout",
    "Spring ném IllegalStateException"
   ],
   "a": 0,
   "e": "IOException là checked nên mặc định không rollback; cần rollbackFor = IOException.class."
  },
  {
   "q": "Để rollback khi có checked exception IOException, dùng cách nào?",
   "o": [
    "@Transactional(noRollbackFor = IOException.class)",
    "@Transactional(rollbackFor = IOException.class)",
    "@Transactional(isolation = SERIALIZABLE)",
    "@Transactional(readOnly = true)"
   ],
   "a": 1,
   "e": "rollbackFor chỉ định thêm exception gây rollback."
  },
  {
   "q": "Tại sao this.txMethod() trong cùng class không bắt đầu transaction?",
   "o": [
    "Vì method bị final",
    "Vì Spring cấm gọi method cùng class",
    "Lời gọi bỏ qua proxy nơi chứa logic transaction",
    "Vì transaction chỉ hoạt động với method static"
   ],
   "a": 2,
   "e": "Self-invocation gọi trực tiếp trên object gốc, không đi qua proxy."
  },
  {
   "q": "Cách nào sau đây KHÔNG giúp giải quyết vấn đề self-invocation của @Transactional?",
   "o": [
    "Self-injection chính bean",
    "Tách method sang bean khác",
    "Gọi qua bean được inject",
    "Đổi method thành private"
   ],
   "a": 3,
   "e": "Method private còn bị bỏ qua hoàn toàn; hai cách còn lại đưa lời gọi đi qua proxy."
  },
  {
   "q": "@Transactional đặt trên method private sẽ?",
   "o": [
    "Bị bỏ qua một cách âm thầm",
    "Ném lỗi lúc khởi động",
    "Hoạt động bình thường",
    "Tự động chuyển thành public"
   ],
   "a": 0,
   "e": "Chỉ method public nên được đánh dấu @Transactional."
  },
  {
   "q": "Propagation mặc định của @Transactional là gì?",
   "o": [
    "REQUIRES_NEW",
    "REQUIRED",
    "NESTED",
    "SUPPORTS"
   ],
   "a": 1,
   "e": "REQUIRED: tham gia transaction hiện có, nếu không có thì tạo mới."
  },
  {
   "q": "Với REQUIRES_NEW, transaction đang tồn tại sẽ?",
   "o": [
    "Bị commit ngay lập tức",
    "Được dùng chung với transaction mới",
    "Bị tạm dừng (suspend) trong khi transaction mới chạy",
    "Bị rollback"
   ],
   "a": 2,
   "e": "Transaction mới độc lập; transaction ngoài chỉ tiếp tục sau khi nó kết thúc."
  },
  {
   "q": "Khi nào nên dùng REQUIRES_NEW?",
   "o": [
    "Khi muốn mọi thao tác chung một transaction",
    "Khi chỉ đọc dữ liệu",
    "Khi muốn tăng isolation level",
    "Khi một phần công việc cần commit/rollback độc lập với transaction ngoài"
   ],
   "a": 3,
   "e": "Ví dụ ghi audit log phải được lưu dù transaction chính rollback."
  },
  {
   "q": "Thuộc tính timeout của @Transactional có đơn vị gì?",
   "o": [
    "Giây",
    "Mili giây",
    "Phút",
    "Nanô giây"
   ],
   "a": 0,
   "e": "Thời gian tối đa (giây) trước khi transaction bị rollback."
  },
  {
   "q": "@Transactional(readOnly = true) giúp Hibernate điều gì?",
   "o": [
    "Tự động cache toàn bộ bảng",
    "Bỏ qua dirty checking",
    "Khóa bảng ở mức exclusive",
    "Tắt hoàn toàn persistence context"
   ],
   "a": 1,
   "e": "Không cần kiểm tra thay đổi entity nên giảm tải."
  },
  {
   "q": "Spring Boot tự cấu hình transaction manager nào khi có Spring Data JPA và DataSource?",
   "o": [
    "KafkaTransactionManager",
    "JtaTransactionManager",
    "JpaTransactionManager (PlatformTransactionManager)",
    "ChainedTransactionManager"
   ],
   "a": 2,
   "e": "Auto-configuration phát hiện JPA và DataSource để thiết lập JpaTransactionManager."
  },
  {
   "q": "Trong @OneToMany(mappedBy = \"user\"), mappedBy cho biết điều gì?",
   "o": [
    "Bên này sở hữu foreign key",
    "Tên bảng trung gian",
    "Tên cột khóa chính",
    "Bên không sở hữu; FK nằm ở field user của Order"
   ],
   "a": 3,
   "e": "mappedBy trỏ tới field sở hữu quan hệ ở entity phía Many."
  },
  {
   "q": "Bảng trung gian trong @ManyToMany được khai báo bằng annotation nào?",
   "o": [
    "@JoinTable",
    "@JoinColumn",
    "@Table",
    "@SecondaryTable"
   ],
   "a": 0,
   "e": "@JoinTable với joinColumns và inverseJoinColumns."
  },
  {
   "q": "Trong ví dụ Student/Course, bên nào dùng mappedBy = \"courses\"?",
   "o": [
    "Student",
    "Course (bên không sở hữu)",
    "Cả hai",
    "Không bên nào"
   ],
   "a": 1,
   "e": "Student giữ @JoinTable nên là bên sở hữu."
  },
  {
   "q": "Helper method addOrder(order) { orders.add(order); order.setUser(this); } nhằm mục đích gì?",
   "o": [
    "Tăng tốc truy vấn",
    "Tạo index cho cột user_id",
    "Đồng bộ cả hai phía của quan hệ bidirectional",
    "Tự động commit transaction"
   ],
   "a": 2,
   "e": "Tránh trạng thái không nhất quán giữa hai phía của quan hệ."
  },
  {
   "q": "orphanRemoval = true trên @OneToMany có tác dụng gì?",
   "o": [
    "Xóa cha khi con bị xóa",
    "Chỉ ngăn xóa con",
    "Chuyển quan hệ sang EAGER",
    "Xóa entity con bị gỡ khỏi collection của cha"
   ],
   "a": 3,
   "e": "Entity con 'mồ côi' (không còn tham chiếu từ cha) bị xóa khỏi DB."
  },
  {
   "q": "N+1 problem là gì?",
   "o": [
    "1 query lấy N entity rồi thêm N query lấy dữ liệu liên quan",
    "N query lấy 1 entity",
    "Query chạy N+1 lần trong vòng lặp commit",
    "Lỗi khi dùng N bảng join"
   ],
   "a": 0,
   "e": "Tổng cộng N+1 truy vấn gây chậm."
  },
  {
   "q": "Cách nào sau đây KHÔNG giải quyết được N+1?",
   "o": [
    "JOIN FETCH",
    "Chuyển mọi quan hệ sang LAZY mà không fetch gì thêm",
    "@EntityGraph",
    "default_batch_fetch_size"
   ],
   "a": 1,
   "e": "LAZY chính là nguyên nhân phổ biến gây N+1; cần fetch có chủ đích."
  },
  {
   "q": "Câu JPQL nào dùng JOIN FETCH đúng để tránh N+1 cho orders?",
   "o": [
    "SELECT u FROM User u WHERE u.orders = FETCH",
    "SELECT FETCH u.orders FROM User u",
    "SELECT u FROM User u JOIN FETCH u.orders",
    "SELECT u FROM User u FETCH ALL orders"
   ],
   "a": 2,
   "e": "JOIN FETCH nạp quan hệ cùng query với entity cha."
  },
  {
   "q": "Cấu hình hibernate.default_batch_fetch_size dùng để?",
   "o": [
    "Giới hạn số dòng của Page",
    "Đặt kích thước connection pool",
    "Giới hạn số entity trong persistence context",
    "Load nhiều bản ghi liên quan trong một query (batch fetching)"
   ],
   "a": 3,
   "e": "Giảm N+1 thành khoảng N/size + 1 query."
  },
  {
   "q": "@EntityGraph(attributePaths = {\"orders\"}) có tác dụng gì?",
   "o": [
    "Chỉ định thuộc tính được fetch cùng entity chính",
    "Tạo index cho bảng orders",
    "Chuyển quan hệ thành EAGER vĩnh viễn trên mapping",
    "Tắt cascade"
   ],
   "a": 0,
   "e": "Entity graph quyết định fetch plan cho query đó."
  },
  {
   "q": "Mặc định fetch type của @ManyToOne là gì?",
   "o": [
    "LAZY",
    "EAGER",
    "SUBSELECT",
    "BATCH"
   ],
   "a": 1,
   "e": "@OneToOne và @ManyToOne mặc định EAGER; @OneToMany, @ManyToMany mặc định LAZY."
  },
  {
   "q": "Mặc định fetch type của @OneToMany là gì?",
   "o": [
    "EAGER",
    "JOIN",
    "LAZY",
    "IMMEDIATE"
   ],
   "a": 2,
   "e": "Collection mặc định lazy."
  },
  {
   "q": "LazyInitializationException thường xảy ra khi?",
   "o": [
    "Dùng EAGER loading quá nhiều",
    "Transaction commit thành công",
    "Dùng save() thay saveAndFlush()",
    "Truy cập association LAZY sau khi session đã đóng"
   ],
   "a": 3,
   "e": "Proxy lazy không còn session để load dữ liệu."
  },
  {
   "q": "save() khác saveAndFlush() ở điểm nào?",
   "o": [
    "saveAndFlush đồng bộ ngay với DB, save chờ flush lúc commit",
    "save() luôn commit ngay",
    "saveAndFlush không ghi vào DB",
    "Hai method hoàn toàn giống nhau"
   ],
   "a": 0,
   "e": "saveAndFlush hữu ích khi cần bắt lỗi constraint sớm."
  },
  {
   "q": "Trường hợp nào phù hợp dùng saveAndFlush()?",
   "o": [
    "Khi muốn trì hoãn ghi DB tối đa",
    "Cần bắt vi phạm constraint sớm hoặc cần ID ngay",
    "Khi lưu hàng triệu bản ghi nhanh nhất",
    "Khi dùng readOnly = true"
   ],
   "a": 1,
   "e": "Flush ép SQL được gửi tới DB ngay."
  },
  {
   "q": "Đối tượng nào dùng để phân trang trong Spring Data JPA?",
   "o": [
    "PageFactory",
    "Cursor",
    "Pageable (PageRequest.of(page, size, sort))",
    "LimitClause"
   ],
   "a": 2,
   "e": "findAll(Pageable) trả về Page<T>."
  },
  {
   "q": "Page index trong PageRequest.of(page, size) bắt đầu từ?",
   "o": [
    "1",
    "-1",
    "Tùy database",
    "0"
   ],
   "a": 3,
   "e": "Page đầu tiên là page = 0."
  },
  {
   "q": "Annotation @Version dùng cho?",
   "o": [
    "Optimistic locking, chống lost update",
    "Đánh số phiên bản API",
    "Pessimistic locking bằng SELECT FOR UPDATE",
    "Versioning schema database"
   ],
   "a": 0,
   "e": "Hibernate tự quản lý và tăng giá trị version khi update."
  },
  {
   "q": "Optimistic locking khi phát hiện xung đột version sẽ?",
   "o": [
    "Tự động ghi đè dữ liệu của người khác",
    "Ném OptimisticLockException (update thất bại)",
    "Khóa hàng đến khi giải phóng",
    "Bỏ qua âm thầm"
   ],
   "a": 1,
   "e": "Cho phép client retry với dữ liệu mới."
  },
  {
   "q": "Thứ tự kế thừa đúng của Spring Data repository?",
   "o": [
    "Repository, JpaRepository, CrudRepository, PagingAndSortingRepository",
    "CrudRepository, Repository, JpaRepository, PagingAndSortingRepository",
    "Repository, CrudRepository, PagingAndSortingRepository, JpaRepository",
    "JpaRepository, Repository, PagingAndSortingRepository, CrudRepository"
   ],
   "a": 2,
   "e": "JpaRepository nằm ở cuối hierarchy, đầy đủ tính năng nhất."
  },
  {
   "q": "Tính năng nào có ở JpaRepository mà CrudRepository không có?",
   "o": [
    "save()",
    "findById()",
    "deleteById()",
    "flush() và các thao tác batch như saveAllAndFlush"
   ],
   "a": 3,
   "e": "save/findById/deleteById đều có trong CrudRepository."
  },
  {
   "q": "@Modifying dùng kèm @Query để làm gì?",
   "o": [
    "Cho phép query UPDATE/DELETE, trả về số dòng ảnh hưởng",
    "Cho phép SELECT với phân trang",
    "Chuyển query thành native",
    "Tắt cache cấp 1"
   ],
   "a": 0,
   "e": "Query dạng thay đổi dữ liệu cần @Modifying."
  },
  {
   "q": "Câu @Query(\"SELECT u FROM User u WHERE u.email = :email\") là loại query nào?",
   "o": [
    "Native SQL",
    "JPQL với named parameter",
    "Derived query",
    "Criteria API"
   ],
   "a": 1,
   "e": "JPQL dùng tên entity và field, tham số đặt tên bằng :name với @Param."
  },
  {
   "q": "Tham số ?1 trong native query nghĩa là gì?",
   "o": [
    "Ghi chú SQL",
    "Hằng số true",
    "Tham số vị trí thứ nhất",
    "Số dòng giới hạn"
   ],
   "a": 2,
   "e": "Positional parameter, đánh số từ 1."
  },
  {
   "q": "findById() khác getOne() ở điểm nào?",
   "o": [
    "findById trả proxy, getOne trả Optional",
    "Hai method giống hệt nhau",
    "findById ném exception khi không tìm thấy",
    "findById query ngay và trả Optional; getOne trả proxy không query"
   ],
   "a": 3,
   "e": "getOne đã deprecated, thay bằng getReferenceById."
  },
  {
   "q": "Phương thức thay thế cho getOne() là gì?",
   "o": [
    "getReferenceById()",
    "findOne()",
    "loadById()",
    "fetchById()"
   ],
   "a": 0,
   "e": "Cùng semantic: trả proxy tham chiếu mà không query ngay."
  },
  {
   "q": "Method findTop10ByOrderByScoreDesc() trả về gì?",
   "o": [
    "10 bản ghi có score thấp nhất",
    "10 bản ghi có score cao nhất",
    "Mọi bản ghi sắp theo score",
    "Bản ghi có id = 10"
   ],
   "a": 1,
   "e": "Top10 giới hạn kết quả, OrderByScoreDesc sắp giảm dần."
  },
  {
   "q": "Method countByStatus(String) trả kiểu nào hợp lý?",
   "o": [
    "List<User>",
    "Optional<User>",
    "long",
    "void"
   ],
   "a": 2,
   "e": "countBy... trả số lượng bản ghi."
  },
  {
   "q": "existsByEmail(String email) trả về?",
   "o": [
    "Optional<String>",
    "int là id",
    "User",
    "boolean"
   ],
   "a": 3,
   "e": "existsBy... kiểm tra sự tồn tại."
  },
  {
   "q": "Khi nào cần dùng native query thay vì JPQL?",
   "o": [
    "Cần tính năng riêng của DB như window function hoặc toán tử mảng PostgreSQL",
    "Khi muốn code portable giữa DB",
    "Khi query đơn giản theo id",
    "Khi dùng derived query"
   ],
   "a": 0,
   "e": "Native query đổi tính portable lấy tính năng đặc thù/hiệu năng."
  },
  {
   "q": "Trong ví dụ Department/Employee, vì sao @ManyToOne dùng fetch = LAZY?",
   "o": [
    "Vì EAGER không được hỗ trợ cho ManyToOne",
    "Tránh load Department không cần thiết (giảm N+1/overhead)",
    "Vì LAZY là bắt buộc của JPA",
    "Để tạo foreign key"
   ],
   "a": 1,
   "e": "ManyToOne mặc định EAGER nên thường đặt LAZY chủ động."
  },
  {
   "q": "Công thức pool size của HikariCP là?",
   "o": [
    "Tn + Cm",
    "Tn * Cm * 2",
    "Tn * (Cm - 1) + 1",
    "Số core * 4 + 1"
   ],
   "a": 2,
   "e": "Tn là số thread tối đa, Cm là số connection đồng thời trung bình mỗi thread cần."
  },
  {
   "q": "Với 100 thread, mỗi request cần 2 connection đồng thời, pool size theo công thức là?",
   "o": [
    "200",
    "100",
    "102",
    "101"
   ],
   "a": 3,
   "e": "100*(2-1)+1 = 101; nhưng thực tế pool tối ưu thường nhỏ hơn nhiều."
  },
  {
   "q": "max-lifetime của HikariCP nên đặt thế nào so với timeout của DB?",
   "o": [
    "Nhỏ hơn timeout của DB",
    "Lớn hơn timeout của DB",
    "Bằng 0",
    "Không liên quan"
   ],
   "a": 0,
   "e": "Để Hikari chủ động thay connection trước khi DB đóng nó."
  },
  {
   "q": "leak-detection-threshold nên dùng ở môi trường nào theo tài liệu?",
   "o": [
    "Chỉ production",
    "Dev/staging",
    "Mọi môi trường với giá trị 1ms",
    "Không bao giờ"
   ],
   "a": 1,
   "e": "Dùng phát hiện rò rỉ connection, có overhead nên chỉ dev/staging."
  }
 ]
};
