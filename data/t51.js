window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t51"] = {
 "essays": [
  {
   "q": "Hexagonal Architecture (Ports & Adapters) là gì? Ý tưởng cốt lõi?",
   "a": "Là mẫu kiến trúc cho phép ứng dụng được điều khiển bởi nhiều loại client (UI, tests, scripts) và tương tác với nhiều hệ thống (database, message queue, external API). Ý tưởng cốt lõi: tách biệt logic nghiệp vụ (domain) khỏi các yếu tố bên ngoài (infrastructure); bên trong hexagon chứa toàn bộ business logic và không biết gì về thế giới bên ngoài.",
   "kw": [
    [
     "hexagonal",
     "ports and adapters",
     "ports & adapters"
    ],
    [
     "domain",
     "business logic",
     "nghiệp vụ"
    ],
    [
     "infrastructure",
     "bên ngoài"
    ],
    [
     "tách biệt",
     "isolate",
     "separate"
    ]
   ]
  },
  {
   "q": "Ports và Adapters trong Hexagonal Architecture là gì? Phân loại?",
   "a": "Ports là interface định nghĩa cách giao tiếp với business logic: Input Ports (use cases, vd CreateProductUseCase) và Output Ports (repository, event publisher, vd ProductRepository). Adapters là implementation của ports: Input/Driving Adapters điều khiển ứng dụng (ProductController REST), Output/Driven Adapters được ứng dụng điều khiển (ProductRepositoryAdapter dùng JPA).",
   "kw": [
    [
     "port",
     "interface"
    ],
    [
     "adapter"
    ],
    [
     "input",
     "driving"
    ],
    [
     "output",
     "driven"
    ],
    [
     "usecase",
     "use case",
     "repository"
    ]
   ]
  },
  {
   "q": "Dependency Rule trong Hexagonal Architecture là gì?",
   "a": "Mọi sự phụ thuộc hướng vào trong: Infrastructure phụ thuộc Application, Application phụ thuộc Domain, còn Domain không phụ thuộc bất cứ thứ gì.",
   "kw": [
    [
     "hướng vào trong",
     "inward",
     "vào trong"
    ],
    [
     "infrastructure"
    ],
    [
     "application"
    ],
    [
     "domain",
     "không phụ thuộc"
    ]
   ]
  },
  {
   "q": "Vì sao nên tách Domain Model khỏi JPA Entity?",
   "a": "Giữ domain model thuần túy (không có @Entity, @Table) giúp: độc lập framework; dễ đổi công nghệ persistence (JPA sang MyBatis, Oracle sang MongoDB) mà không sửa business logic; tự do mô hình nghiệp vụ phức tạp không bị ràng buộc ORM (vd default constructor); dễ unit test không cần Spring hay DB.",
   "kw": [
    [
     "framework",
     "annotation",
     "độc lập"
    ],
    [
     "persistence",
     "jpa",
     "thay đổi công nghệ"
    ],
    [
     "test",
     "testab"
    ],
    [
     "orm",
     "default constructor"
    ]
   ]
  },
  {
   "q": "Trade-off của việc tách Domain Model và JPA Entity?",
   "a": "Phải viết thêm code mapping giữa domain model và entity. Tuy nhiên, sự linh hoạt và độc lập mang lại thường xứng đáng với công sức đó.",
   "kw": [
    [
     "mapping",
     "map",
     "ánh xạ"
    ],
    [
     "thêm code",
     "code thừa",
     "boilerplate"
    ],
    [
     "linh hoạt",
     "độc lập",
     "xứng đáng"
    ]
   ]
  },
  {
   "q": "Value Object là gì?",
   "a": "Value Object là đối tượng được định danh bởi giá trị của nó chứ không phải bởi ID, thường immutable (bất biến). Ví dụ Money, ProductId.",
   "kw": [
    [
     "giá trị",
     "value"
    ],
    [
     "id",
     "định danh"
    ],
    [
     "immutable",
     "bất biến"
    ],
    [
     "money",
     "productid"
    ]
   ]
  },
  {
   "q": "Lợi ích của việc dùng Value Objects thay cho kiểu nguyên thủy?",
   "a": "Đóng gói validation (vd Money chỉ cộng/trừ cùng tiền tệ); bất biến nên thread-safe và tránh bug do đổi trạng thái; type safety (không truyền nhầm String vào chỗ cần ProductId); làm rõ khái niệm domain trong code.",
   "kw": [
    [
     "validation",
     "đóng gói"
    ],
    [
     "immutab",
     "bất biến",
     "thread-safe",
     "đa luồng"
    ],
    [
     "type safety",
     "an toàn kiểu"
    ],
    [
     "domain",
     "khái niệm"
    ]
   ]
  },
  {
   "q": "Vì sao dùng static factory method thay cho public constructor?",
   "a": "Factory như Product.create() cho phép kiểm tra business rules trước khi tạo (ném exception nếu sai); tự tạo ID hoặc giá trị mặc định; tên method nói rõ ý định (create() khác reconstituteFromDb()); linh hoạt có thể trả về null hoặc subtype, điều constructor không làm được.",
   "kw": [
    [
     "business rule",
     "quy tắc nghiệp vụ"
    ],
    [
     "id",
     "mặc định",
     "default"
    ],
    [
     "tên",
     "intent",
     "ý định",
     "rõ ràng"
    ],
    [
     "subtype",
     "null",
     "linh hoạt"
    ]
   ]
  },
  {
   "q": "Testing Pyramid là gì?",
   "a": "Mô hình trực quan hóa chiến lược test: nhiều unit test ở đáy, vừa phải integration test ở giữa và rất ít end-to-end (E2E) test ở đỉnh.",
   "kw": [
    [
     "pyramid",
     "kim tự tháp"
    ],
    [
     "unit"
    ],
    [
     "integration"
    ],
    [
     "e2e",
     "end-to-end"
    ],
    [
     "nhiều",
     "ít"
    ]
   ]
  },
  {
   "q": "Đặc điểm và mục tiêu của từng tầng trong Testing Pyramid?",
   "a": "Unit: test thành phần nhỏ, biệt lập (Product, Money), rất nhanh, ít/không cần mock, không cần Spring context. Integration: test tương tác giữa các thành phần (ProductService với ProductRepository), chậm hơn, thường dùng H2 in-memory và MockMvc cho REST. E2E: test toàn bộ luồng từ UI/API đến DB, rất chậm và khó bảo trì, chạy trên môi trường giống production (vd Oracle thật).",
   "kw": [
    [
     "unit",
     "nhanh",
     "biệt lập"
    ],
    [
     "integration",
     "h2",
     "mockmvc"
    ],
    [
     "e2e",
     "end-to-end",
     "chậm"
    ],
    [
     "production",
     "môi trường"
    ]
   ]
  },
  {
   "q": "Các chiến lược Scalability phổ biến?",
   "a": "Horizontal scaling (thêm instance sau load balancer, gần như vô hạn, tăng HA); Caching (Redis, cache miss mới query DB, giảm tải DB, tăng tốc); Event-Driven Architecture (message queue Kafka/RabbitMQ, giao tiếp bất đồng bộ, decoupling, tăng resiliency).",
   "kw": [
    [
     "horizontal",
     "scale out"
    ],
    [
     "load balancer"
    ],
    [
     "cache",
     "redis"
    ],
    [
     "event-driven",
     "event driven",
     "kafka",
     "rabbitmq"
    ],
    [
     "decoupl",
     "bất đồng bộ"
    ]
   ]
  },
  {
   "q": "Observability là gì? Cần triển khai những metrics nào cho backend production?",
   "a": "Observability là khả năng hiểu trạng thái bên trong hệ thống từ dữ liệu đầu ra, dựa trên Metrics, Logs, Traces. Metrics (Micrometer + Prometheus): business (orders.created, orders.processing.time với p50/p95/p99, orders.active gauge), application (request rate, response time, error rate 4xx/5xx), JVM (heap, GC pause, thread), database (connection pool, query time, slow query).",
   "kw": [
    [
     "metrics",
     "micrometer",
     "prometheus"
    ],
    [
     "business",
     "orders"
    ],
    [
     "p95",
     "p99",
     "percentile"
    ],
    [
     "jvm",
     "heap",
     "gc"
    ],
    [
     "database",
     "connection pool",
     "slow query"
    ]
   ]
  },
  {
   "q": "Distributed tracing triển khai thế nào trong microservice?",
   "a": "Dùng Spring Cloud Sleuth (abstraction) với Zipkin/Jaeger (Spring Boot 3 thay Sleuth bằng Micrometer Tracing): thêm dependency tracing/zipkin, cấu hình sampler.probability (1.0 cho dev, 0.1 production), @NewSpan/@SpanTag cho span tùy chỉnh, Baggage để truyền thông tin nghiệp vụ như user-id, tenant-id qua các service. Zipkin UI để xem trace, dependency graph, span chậm.",
   "kw": [
    [
     "sleuth",
     "zipkin",
     "jaeger"
    ],
    [
     "sampler",
     "probability",
     "sampling"
    ],
    [
     "span",
     "newspan"
    ],
    [
     "baggage"
    ],
    [
     "trace",
     "bottleneck"
    ]
   ]
  },
  {
   "q": "Structured logging với Correlation ID và MDC hoạt động thế nào?",
   "a": "Log dạng JSON (logstash-logback-encoder). Tạo WebFilter kiểm tra header X-Correlation-ID, nếu không có thì sinh UUID; đưa vào MDC; cấu hình Logback tự thêm trace_id, span_id, correlation_id vào mỗi dòng log; WebClient/RestTemplate truyền header đó xuống các service downstream. Nhờ vậy truy vết toàn bộ chuỗi xử lý của một request.",
   "kw": [
    [
     "correlation"
    ],
    [
     "mdc",
     "mapped diagnostic"
    ],
    [
     "json",
     "structured"
    ],
    [
     "webfilter",
     "header",
     "x-correlation-id"
    ],
    [
     "uuid",
     "downstream"
    ]
   ]
  },
  {
   "q": "ELK Stack được dùng thế nào để gỡ lỗi log?",
   "a": "Logstash parse log JSON và đẩy vào Elasticsearch; Elasticsearch lưu trữ và index log; Kibana cung cấp giao diện tìm kiếm, visualize, dashboard. Dùng KQL, ví dụ correlation_id: \"abc-123-def\" để tìm mọi log của một transaction.",
   "kw": [
    [
     "logstash"
    ],
    [
     "elasticsearch"
    ],
    [
     "kibana"
    ],
    [
     "kql",
     "correlation_id",
     "query"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Hexagonal Architecture còn được gọi là gì?",
   "o": [
    "Ports & Adapters",
    "Model-View-Controller",
    "Layered Pipe & Filter",
    "Event Sourcing"
   ],
   "a": 0,
   "e": "Hexagonal = Ports and Adapters."
  },
  {
   "q": "Ý tưởng cốt lõi của Hexagonal Architecture là gì?",
   "o": [
    "Gộp UI, business logic và DB vào cùng một tầng",
    "Tách logic nghiệp vụ (domain) khỏi các yếu tố bên ngoài (infrastructure)",
    "Dùng một database duy nhất cho mọi service",
    "Mọi class đều phải là singleton"
   ],
   "a": 1,
   "e": "Business logic nằm trong hexagon, không biết thế giới bên ngoài."
  },
  {
   "q": "Input Port (Use Case) là gì?",
   "o": [
    "Class implement truy cập JPA",
    "Controller REST",
    "Interface định nghĩa các hành động bên ngoài có thể thực hiện trên ứng dụng",
    "Bảng database"
   ],
   "a": 2,
   "e": "Ví dụ CreateProductUseCase."
  },
  {
   "q": "Output Port ví dụ là gì?",
   "o": [
    "ProductController",
    "CreateProductUseCase",
    "Swagger UI",
    "ProductRepository (interface) cho persistence"
   ],
   "a": 3,
   "e": "Output port định nghĩa dịch vụ application cần từ infrastructure."
  },
  {
   "q": "ProductController (REST) thuộc loại thành phần nào?",
   "o": [
    "Input/Driving Adapter",
    "Output/Driven Adapter",
    "Output Port",
    "Domain Entity"
   ],
   "a": 0,
   "e": "Nó điều khiển ứng dụng từ bên ngoài."
  },
  {
   "q": "ProductRepositoryAdapter dùng JPA/Hibernate thuộc loại nào?",
   "o": [
    "Input/Driving Adapter",
    "Output/Driven Adapter",
    "Input Port",
    "Value Object"
   ],
   "a": 1,
   "e": "Được ứng dụng điều khiển để truy cập hạ tầng."
  },
  {
   "q": "Dependency Rule của Hexagonal Architecture phát biểu gì?",
   "o": [
    "Domain phụ thuộc Infrastructure",
    "Application phụ thuộc Infrastructure",
    "Mọi phụ thuộc hướng vào trong; Domain không phụ thuộc gì",
    "Mọi tầng phụ thuộc lẫn nhau"
   ],
   "a": 2,
   "e": "Infrastructure -> Application -> Domain."
  },
  {
   "q": "Trong Hexagonal Architecture, tầng nào không phụ thuộc vào bất cứ thứ gì?",
   "o": [
    "Infrastructure",
    "Adapter",
    "Controller",
    "Domain"
   ],
   "a": 3,
   "e": "Domain là lõi thuần túy."
  },
  {
   "q": "Vì sao tách Domain Model khỏi JPA Entity?",
   "o": [
    "Giữ domain độc lập framework, dễ đổi persistence và dễ test",
    "Để giảm số class trong project",
    "Vì JPA không hỗ trợ domain logic",
    "Vì Spring cấm dùng @Entity"
   ],
   "a": 0,
   "e": "Domain không bị ràng buộc bởi @Entity, @Table."
  },
  {
   "q": "Ràng buộc nào của ORM khiến domain model phức tạp bị hạn chế?",
   "o": [
    "Phải dùng static method",
    "Phải có default constructor",
    "Phải implement Serializable cho mọi field",
    "Không được có method"
   ],
   "a": 1,
   "e": "Tài liệu nêu ví dụ default constructor."
  },
  {
   "q": "Lợi ích về testability khi tách Domain Model là gì?",
   "o": [
    "Không cần viết test",
    "Test luôn chạy trên Oracle thật",
    "Unit test được mà không cần Spring context hay database",
    "Chỉ cần E2E test"
   ],
   "a": 2,
   "e": "Domain thuần là POJO."
  },
  {
   "q": "Trade-off của việc tách Domain Model và Entity?",
   "o": [
    "Không thể đổi database",
    "Mất khả năng unit test",
    "Tăng phụ thuộc framework",
    "Phải viết thêm code mapping giữa hai bên"
   ],
   "a": 3,
   "e": "Tuy nhiên thường xứng đáng với công sức."
  },
  {
   "q": "Value Object được định danh bởi gì?",
   "o": [
    "Giá trị của nó",
    "ID duy nhất",
    "Địa chỉ bộ nhớ",
    "Tên class"
   ],
   "a": 0,
   "e": "Entity mới được định danh bằng ID."
  },
  {
   "q": "Đặc điểm điển hình của Value Object?",
   "o": [
    "Mutable và có ID",
    "Immutable (bất biến)",
    "Luôn là singleton",
    "Luôn là abstract"
   ],
   "a": 1,
   "e": "Bất biến nên an toàn đa luồng."
  },
  {
   "q": "Money value object giúp đóng gói validation như thế nào?",
   "o": [
    "Tự động chuyển mọi tiền sang USD",
    "Cho phép cộng khác tiền tệ",
    "Chỉ cho phép cộng/trừ cùng loại tiền tệ",
    "Lưu số tiền dạng String"
   ],
   "a": 2,
   "e": "Logic validation nằm bên trong object."
  },
  {
   "q": "Lợi ích type safety của ProductId so với String là gì?",
   "o": [
    "Tăng tốc độ so sánh chuỗi",
    "Tự sinh ID",
    "Loại bỏ cần DB",
    "Ngăn truyền nhầm String bất kỳ vào chỗ cần ProductId"
   ],
   "a": 3,
   "e": "Compiler bắt được lỗi truyền sai kiểu."
  },
  {
   "q": "Vì sao Value Object bất biến lại thread-safe?",
   "o": [
    "Trạng thái không thay đổi nên không có race condition khi chia sẻ",
    "Vì dùng synchronized mọi nơi",
    "Vì chạy trên single thread",
    "Vì lưu trong Redis"
   ],
   "a": 0,
   "e": "Immutable = an toàn đa luồng."
  },
  {
   "q": "Cách tạo đối tượng được khuyến nghị theo tài liệu là gì?",
   "o": [
    "Public constructor luôn",
    "Static factory method như Product.create()",
    "Reflection",
    "Clone từ object khác"
   ],
   "a": 1,
   "e": "Cho phép kiểm tra business rules."
  },
  {
   "q": "Ưu điểm nào KHÔNG thuộc factory method?",
   "o": [
    "Thực thi business rules trước khi tạo",
    "Tạo ID/giá trị mặc định",
    "Tự động sinh bean Spring singleton",
    "Tên method nói rõ ý định"
   ],
   "a": 2,
   "e": "Việc sinh bean là của Spring container, không phải của factory method."
  },
  {
   "q": "Product.create() khác Product.reconstituteFromDb() ở điểm nào?",
   "o": [
    "Chúng bắt buộc dùng cùng logic validation",
    "Chỉ create() là static",
    "reconstituteFromDb() luôn trả null",
    "Tên nêu rõ mục đích tạo đối tượng (mới vs dựng lại từ DB)"
   ],
   "a": 3,
   "e": "Clear intent là một lý do dùng factory."
  },
  {
   "q": "Điều gì factory method làm được mà constructor không làm được?",
   "o": [
    "Trả về null hoặc một subtype",
    "Khởi tạo field",
    "Nhận tham số",
    "Ném exception"
   ],
   "a": 0,
   "e": "Constructor luôn trả về instance của chính class."
  },
  {
   "q": "Testing Pyramid nhấn mạnh viết loại test nào nhiều nhất?",
   "o": [
    "End-to-End test",
    "Unit test",
    "Integration test",
    "Manual test"
   ],
   "a": 1,
   "e": "Rất ít E2E ở đỉnh."
  },
  {
   "q": "Đặc điểm của Unit Test trong pyramid?",
   "o": [
    "Chậm, cần DB thật",
    "Cần UI thật",
    "Rất nhanh, không cần Spring context, phản hồi ngay",
    "Chạy trên production"
   ],
   "a": 2,
   "e": "Tập trung vào domain model biệt lập."
  },
  {
   "q": "Integration test thường dùng gì để kiểm tra persistence?",
   "o": [
    "Production Oracle DB",
    "Không dùng DB",
    "Chỉ dùng mock của mọi thứ",
    "Database in-memory như H2"
   ],
   "a": 3,
   "e": "Có thể test REST bằng MockMvc."
  },
  {
   "q": "MockMvc dùng để làm gì trong integration test?",
   "o": [
    "Test các REST endpoint",
    "Tạo database in-memory",
    "Quản lý message queue",
    "Đo performance JVM"
   ],
   "a": 0,
   "e": "Test web layer Spring MVC."
  },
  {
   "q": "E2E test có đặc điểm nào?",
   "o": [
    "Rất nhanh và rẻ",
    "Rất chậm, phức tạp để viết và bảo trì, chạy trên môi trường giống production",
    "Không cần môi trường",
    "Chỉ test một class"
   ],
   "a": 1,
   "e": "Nên có ít nhất."
  },
  {
   "q": "Scalability là gì?",
   "o": [
    "Khả năng khôi phục sau lỗi",
    "Khả năng bảo mật dữ liệu",
    "Khả năng xử lý tải tăng lên bằng cách thêm tài nguyên",
    "Khả năng viết code ngắn gọn"
   ],
   "a": 2,
   "e": "Horizontal scaling, caching, event-driven là các chiến lược."
  },
  {
   "q": "Horizontal Scaling (Scale Out) cần thành phần nào đứng trước các instance?",
   "o": [
    "Value Object",
    "JPA Entity",
    "Factory",
    "Load Balancer"
   ],
   "a": 3,
   "e": "Phân phối request đến các instance."
  },
  {
   "q": "Lợi ích chính của Caching Strategy?",
   "o": [
    "Giảm tải đáng kể cho database và tăng tốc phản hồi",
    "Loại bỏ cần DB",
    "Tăng độ chính xác của dữ liệu",
    "Giảm số instance xuống 0"
   ],
   "a": 0,
   "e": "Cache miss mới query DB."
  },
  {
   "q": "Lợi ích của Event-Driven Architecture?",
   "o": [
    "Bắt buộc mọi call đồng bộ",
    "Tăng khả năng mở rộng, resiliency và giảm phụ thuộc trực tiếp giữa các service",
    "Giảm số message broker",
    "Đảm bảo strong consistency tức thời"
   ],
   "a": 1,
   "e": "Service publish event, service khác lắng nghe."
  },
  {
   "q": "Ba trụ cột của Observability?",
   "o": [
    "Unit, Integration, E2E",
    "Port, Adapter, Domain",
    "Metrics, Logs, Traces",
    "Cache, Queue, Lock"
   ],
   "a": 2,
   "e": "Quan sát trạng thái hệ thống từ output."
  },
  {
   "q": "Công cụ nào được đề xuất để thu thập application metrics?",
   "o": [
    "Logstash + Kibana",
    "Zipkin + Jaeger",
    "H2 + MockMvc",
    "Micrometer + Prometheus"
   ],
   "a": 3,
   "e": "Zipkin là tracing, ELK là log."
  },
  {
   "q": "Metric orders.active thuộc loại nào?",
   "o": [
    "Gauge",
    "Counter",
    "Timer",
    "Histogram"
   ],
   "a": 0,
   "e": "Gauge theo dõi giá trị tăng giảm như số đơn đang hoạt động."
  },
  {
   "q": "Percentile nào được nêu cho response time?",
   "o": [
    "min, max",
    "p50, p95, p99",
    "mean only",
    "p10 only"
   ],
   "a": 1,
   "e": "Percentile phản ánh đuôi latency."
  },
  {
   "q": "Cấu hình sampler.probability thường dùng thế nào?",
   "o": [
    "0.1 cho dev, 1.0 cho production",
    "0 cho dev",
    "1.0 cho dev, 0.1 cho production",
    "0.5 cho cả hai môi trường"
   ],
   "a": 2,
   "e": "Giảm overhead ở production."
  },
  {
   "q": "Annotation @NewSpan dùng để làm gì?",
   "o": [
    "Thêm cột vào DB",
    "Khai báo REST endpoint",
    "Tạo bean singleton",
    "Tạo span tùy chỉnh trong tracing"
   ],
   "a": 3,
   "e": "@SpanTag thêm tag vào span."
  },
  {
   "q": "Baggage trong distributed tracing dùng để làm gì?",
   "o": [
    "Truyền thông tin nghiệp vụ như user-id, tenant-id qua các service",
    "Nén log",
    "Lưu trace vào Redis",
    "Giảm sampling"
   ],
   "a": 0,
   "e": "Đi kèm trace xuyên suốt services."
  },
  {
   "q": "Correlation ID dùng để làm gì?",
   "o": [
    "Mã hóa token",
    "Liên kết mọi log của cùng một request xuyên các service",
    "Đánh số bảng DB",
    "Xác thực user"
   ],
   "a": 1,
   "e": "Gắn ở API Gateway và truyền xuống."
  },
  {
   "q": "MDC (Mapped Diagnostic Context) làm gì?",
   "o": [
    "Mapping domain sang entity",
    "Quản lý connection pool",
    "Tự động thêm correlationId, userId... vào mỗi dòng log",
    "Cache metrics"
   ],
   "a": 2,
   "e": "Logback đọc MDC vào log JSON."
  },
  {
   "q": "Nếu request không có header X-Correlation-ID thì WebFilter làm gì?",
   "o": [
    "Từ chối request",
    "Dùng giá trị rỗng",
    "Dùng user id",
    "Tạo UUID mới"
   ],
   "a": 3,
   "e": "Sau đó đưa vào MDC."
  },
  {
   "q": "Định dạng structured logging được khuyến nghị là gì?",
   "o": [
    "JSON",
    "Plain text tự do",
    "XML nhị phân",
    "CSV không header"
   ],
   "a": 0,
   "e": "Dễ parse và query; dùng logstash-logback-encoder."
  },
  {
   "q": "Vai trò Logstash trong ELK?",
   "o": [
    "Lưu và index log",
    "Parse log JSON và đẩy vào Elasticsearch",
    "Hiển thị dashboard",
    "Thu thập trace"
   ],
   "a": 1,
   "e": "Elasticsearch lưu trữ, Kibana hiển thị."
  },
  {
   "q": "Zipkin UI dùng để làm gì?",
   "o": [
    "Tìm kiếm log bằng KQL",
    "Đo CPU JVM",
    "Xem trace, dependency graph giữa service và span chậm",
    "Chạy integration test"
   ],
   "a": 2,
   "e": "Kibana mới là nơi query log."
  },
  {
   "q": "Truy vấn correlation_id: \"abc-123-def\" trong Kibana dùng để làm gì?",
   "o": [
    "Tạo trace mới",
    "Xóa log",
    "Đổi sampling rate",
    "Tìm tất cả log của một transaction cụ thể"
   ],
   "a": 3,
   "e": "KQL = Kibana Query Language."
  },
  {
   "q": "Output port trong Hexagonal thường được implement bởi gì?",
   "o": [
    "Driven (Output) Adapter",
    "Driving Adapter",
    "Domain Entity",
    "Input Port"
   ],
   "a": 0,
   "e": "Adapter kết nối với DB/queue/API."
  }
 ]
};
