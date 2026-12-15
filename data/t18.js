window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t18"] = {
 "essays": [
  {
   "q": "Microservices là gì? Nêu các đặc điểm chính.",
   "a": "Microservices là kiến trúc chia ứng dụng thành nhiều service nhỏ, mỗi service chạy trong process riêng và giao tiếp qua cơ chế nhẹ (HTTP/REST hoặc messaging). Đặc điểm: triển khai độc lập (independently deployable), liên kết lỏng (loosely coupled), tổ chức theo business capability, quản lý dữ liệu phi tập trung, cô lập lỗi và scale độc lập.",
   "kw": [
    [
     "service nhỏ",
     "nhiều service",
     "small service"
    ],
    [
     "độc lập",
     "independent"
    ],
    [
     "loosely coupled",
     "liên kết lỏng"
    ],
    [
     "decentralized",
     "phi tập trung",
     "data"
    ],
    [
     "rest",
     "messaging",
     "http"
    ]
   ]
  },
  {
   "q": "Ưu và nhược điểm của Microservices?",
   "a": "Ưu điểm: deploy độc lập, linh hoạt công nghệ, cô lập lỗi (fault isolation), scale từng service, codebase nhỏ dễ hiểu, nhiều team làm song song. Nhược điểm: độ phức tạp của hệ phân tán, network latency, khó đảm bảo ACID/data consistency, tốn chi phí vận hành nhiều service, testing tích hợp phức tạp, cần orchestration/choreography.",
   "kw": [
    [
     "independent",
     "độc lập",
     "deploy"
    ],
    [
     "fault isolation",
     "cô lập lỗi"
    ],
    [
     "scal",
     "mở rộng"
    ],
    [
     "phức tạp",
     "complexity"
    ],
    [
     "latency",
     "network"
    ],
    [
     "consistency",
     "acid",
     "nhất quán"
    ]
   ]
  },
  {
   "q": "Circuit Breaker pattern là gì? Có những trạng thái nào?",
   "a": "Circuit Breaker ngăn cascading failures (lỗi lan truyền) trong hệ phân tán. Ba trạng thái: Closed (bình thường, request đi qua), Open (đạt ngưỡng lỗi, request bị reject ngay và trả fallback), Half-Open (sau thời gian chờ cho một số request thử để kiểm tra service đã phục hồi chưa; thành công thì về Closed, thất bại thì về Open).",
   "kw": [
    [
     "cascading",
     "lan truyền"
    ],
    [
     "closed"
    ],
    [
     "open"
    ],
    [
     "half-open",
     "half open"
    ],
    [
     "fallback"
    ]
   ]
  },
  {
   "q": "Cấu hình Circuit Breaker với Resilience4j gồm những tham số chính nào?",
   "a": "Dùng @CircuitBreaker(name, fallbackMethod) và cấu hình trong resilience4j.circuitbreaker.instances: slidingWindowSize, minimumNumberOfCalls (số call tối thiểu trước khi tính tỉ lệ lỗi), failureRateThreshold (ngưỡng % lỗi để mở), waitDurationInOpenState, permittedNumberOfCallsInHalfOpenState, slowCallRateThreshold/slowCallDurationThreshold. Method fallback phải cùng tham số và thêm tham số Exception ở cuối.",
   "kw": [
    [
     "slidingwindowsize",
     "sliding window"
    ],
    [
     "failureratethreshold",
     "failure rate"
    ],
    [
     "waitdurationinopenstate",
     "wait duration"
    ],
    [
     "halfopen",
     "half-open",
     "half open"
    ],
    [
     "fallback"
    ]
   ]
  },
  {
   "q": "@SpringBootApplication khác @EnableAutoConfiguration thế nào?",
   "a": "@SpringBootApplication là annotation tiện lợi kết hợp @Configuration (nguồn bean definition), @EnableAutoConfiguration (bật auto-config) và @ComponentScan (scan component trong package hiện tại và sub-package). @EnableAutoConfiguration chỉ xử lý auto-configuration dựa trên classpath, không gồm component scanning và configuration.",
   "kw": [
    [
     "@configuration",
     "configuration"
    ],
    [
     "enableautoconfiguration",
     "auto-configuration"
    ],
    [
     "componentscan",
     "component scan"
    ],
    [
     "classpath"
    ]
   ]
  },
  {
   "q": "Có những cách nào xử lý distributed transaction trong microservices?",
   "a": "Các pattern phổ biến: Saga (choreography: mỗi service publish/lắng nghe event; orchestration: service trung tâm điều phối), Two-Phase Commit (prepare rồi commit), event-driven architecture với event sourcing/CQRS và eventual consistency, và compensating transactions (mỗi bước có giao dịch bù để undo).",
   "kw": [
    [
     "saga"
    ],
    [
     "choreography"
    ],
    [
     "orchestration"
    ],
    [
     "2pc",
     "two-phase",
     "two phase"
    ],
    [
     "compensat",
     "bù"
    ],
    [
     "eventual consistency",
     "event-driven"
    ]
   ]
  },
  {
   "q": "Spring Boot Actuator là gì? Các endpoint quan trọng?",
   "a": "Actuator cung cấp tính năng production-ready để monitor và quản lý ứng dụng. Endpoint quan trọng: /actuator/health, /metrics, /info, /env, /loggers, /threaddump, /heapdump. Bật qua management.endpoints.web.exposure.include (ví dụ health,info,metrics,prometheus); có thể viết custom HealthIndicator trả Health.up()/down() kèm detail.",
   "kw": [
    [
     "actuator"
    ],
    [
     "health"
    ],
    [
     "metrics"
    ],
    [
     "exposure",
     "include",
     "expose"
    ],
    [
     "healthindicator",
     "health indicator"
    ]
   ]
  },
  {
   "q": "Service Discovery là gì và có những giải pháp nào?",
   "a": "Service Discovery cho phép các service tự động tìm và giao tiếp với nhau mà không hardcode IP/hostname, cần thiết vì instance trong cloud tạo/hủy động. Các giải pháp: Eureka (Netflix OSS), Consul, Kubernetes Service Discovery, Zookeeper.",
   "kw": [
    [
     "service registry",
     "registry",
     "đăng ký"
    ],
    [
     "hardcode",
     "tự động"
    ],
    [
     "eureka"
    ],
    [
     "consul",
     "kubernetes",
     "zookeeper"
    ]
   ]
  },
  {
   "q": "Client-side discovery khác server-side discovery thế nào?",
   "a": "Client-side: client query Service Registry lấy danh sách instance rồi tự chọn một (bằng thuật toán load balancing) để gọi; ví dụ Eureka, Consul. Server-side: client gửi request tới Load Balancer/API Gateway, thành phần này query registry và forward tới một instance; ví dụ AWS ELB, Kubernetes Service.",
   "kw": [
    [
     "client-side",
     "client side"
    ],
    [
     "server-side",
     "server side"
    ],
    [
     "registry"
    ],
    [
     "load balancer",
     "gateway"
    ],
    [
     "eureka",
     "kubernetes",
     "elb"
    ]
   ]
  },
  {
   "q": "Eureka hoạt động như thế nào (Server và Client)?",
   "a": "Eureka Server (@EnableEurekaServer) đóng vai trò Service Registry. Mỗi microservice là Eureka Client (@EnableDiscoveryClient) đăng ký với server khi khởi động và định kỳ gửi heartbeat báo vẫn sống. Khi cần gọi service khác, client query Eureka lấy danh sách instance. Với server cấu hình register-with-eureka=false và fetch-registry=false; client cấu hình defaultZone trỏ tới server.",
   "kw": [
    [
     "registry",
     "server"
    ],
    [
     "heartbeat"
    ],
    [
     "enableeurekaserver",
     "eureka server"
    ],
    [
     "discoveryclient",
     "eureka client"
    ],
    [
     "defaultzone",
     "register"
    ]
   ]
  },
  {
   "q": "Load Balancer là gì? Phân biệt client-side và server-side load balancing.",
   "a": "Load Balancer phân phối request tới nhiều instance của một service để tăng availability và performance. Client-side: client chọn instance theo thuật toán (round-robin, random, weighted), ví dụ Spring Cloud LoadBalancer (Ribbon đã deprecated), dùng @LoadBalanced trên RestTemplate. Server-side: load balancer bên ngoài như Nginx, HAProxy, AWS ELB, Kubernetes Service.",
   "kw": [
    [
     "availability",
     "performance"
    ],
    [
     "client-side",
     "client side"
    ],
    [
     "server-side",
     "server side"
    ],
    [
     "round-robin",
     "thuật toán",
     "random"
    ],
    [
     "@loadbalanced",
     "loadbalanced",
     "spring cloud loadbalancer"
    ]
   ]
  },
  {
   "q": "Các phương pháp Configuration Management trong microservices?",
   "a": "(1) Spring Cloud Config Server (@EnableConfigServer, lưu cấu hình trên Git); (2) biến môi trường với placeholder ${DB_URL:default}; (3) Kubernetes ConfigMaps/Secrets; (4) Feature toggles dùng @Value hoặc @ConditionalOnProperty để bật/tắt tính năng bằng property.",
   "kw": [
    [
     "config server",
     "spring cloud config"
    ],
    [
     "environment variable",
     "biến môi trường"
    ],
    [
     "configmap",
     "secret",
     "kubernetes"
    ],
    [
     "feature toggle",
     "conditionalonproperty"
    ]
   ]
  },
  {
   "q": "@SpringBootTest khác @WebMvcTest thế nào?",
   "a": "@SpringBootTest load full application context (tất cả bean), chậm hơn, dùng cho integration testing và có thể test với database thật (kèm @AutoConfigureMockMvc). @WebMvcTest chỉ load web layer (controller và bean liên quan web), nhanh hơn, dùng test controller, các dependency như service phải mock bằng @MockBean và không load database bean.",
   "kw": [
    [
     "full",
     "toàn bộ",
     "all beans"
    ],
    [
     "web layer",
     "controller"
    ],
    [
     "mockmvc"
    ],
    [
     "mockbean",
     "mock"
    ],
    [
     "nhanh",
     "chậm",
     "speed"
    ]
   ]
  },
  {
   "q": "API Gateway Pattern là gì? Gateway đảm nhận những chức năng nào?",
   "a": "API Gateway là single entry point cho mọi client request. Nó xử lý routing, authentication/authorization, rate limiting, request/response transformation, protocol translation, load balancing, caching, analytics/monitoring và circuit breaking. Với Spring Cloud Gateway, route khai báo bằng RouteLocator hoặc config, uri dạng lb://SERVICE-NAME để đi qua load balancer.",
   "kw": [
    [
     "single entry point",
     "điểm vào duy nhất",
     "entry point"
    ],
    [
     "routing"
    ],
    [
     "authentication",
     "authorization",
     "xác thực"
    ],
    [
     "rate limit",
     "throttl"
    ],
    [
     "lb://",
     "load balanc"
    ]
   ]
  },
  {
   "q": "Best practices cho logging trong microservices?",
   "a": "Dùng centralized logging (ELK: Elasticsearch lưu, Logstash thu thập xử lý, Kibana hiển thị); gắn Correlation ID (header X-Correlation-Id, đưa vào MDC bằng OncePerRequestFilter, xóa ở finally) để theo dõi request xuyên service; structured logging với tham số rõ ràng; dùng đúng log level TRACE/DEBUG/INFO/WARN/ERROR.",
   "kw": [
    [
     "elk",
     "elasticsearch",
     "centralized"
    ],
    [
     "correlation id",
     "correlation-id",
     "correlationid"
    ],
    [
     "mdc"
    ],
    [
     "log level",
     "trace",
     "debug"
    ],
    [
     "structured"
    ]
   ]
  },
  {
   "q": "Spring Boot Starter là gì? Làm sao loại bỏ dependency không cần thiết?",
   "a": "Starter là dependency descriptor gom nhóm các dependency liên quan để đơn giản hóa quản lý dependency (ví dụ spring-boot-starter-web, -data-jpa, -security, -test, -actuator). Để loại bỏ: dùng <exclusions> trong Maven (ví dụ loại starter-tomcat rồi thêm starter-jetty), hoặc @SpringBootApplication(exclude = {DataSourceAutoConfiguration.class, ...}) để loại một auto-configuration.",
   "kw": [
    [
     "starter"
    ],
    [
     "dependency"
    ],
    [
     "exclusion",
     "exclude"
    ],
    [
     "jetty",
     "tomcat"
    ]
   ]
  },
  {
   "q": "Auto-configuration trong Spring Boot hoạt động thế nào?",
   "a": "Spring Boot tự cấu hình bean dựa trên classpath, bean đã có và properties, thông qua các annotation @Conditional như @ConditionalOnClass (có class trên classpath), @ConditionalOnMissingBean (chưa có bean do user định nghĩa), @ConditionalOnProperty. Có thể viết custom auto-configuration kết hợp @EnableConfigurationProperties để bind properties.",
   "kw": [
    [
     "classpath"
    ],
    [
     "@conditional",
     "conditional"
    ],
    [
     "conditionalonmissingbean",
     "missingbean",
     "chưa có bean"
    ],
    [
     "conditionalonclass"
    ],
    [
     "properties"
    ]
   ]
  },
  {
   "q": "Các biện pháp bảo mật cho Spring Boot application?",
   "a": "Dùng Spring Security (cấu hình HttpSecurity: CSRF, authorizeHttpRequests với permitAll/hasRole/authenticated, oauth2Login); input validation với @Valid/@Validated và các constraint (@NotBlank, @Size, @Email, @Pattern); secure headers (frameOptions deny, Content-Security-Policy). Lưu ý WebSecurityConfigurerAdapter đã bị gỡ từ Spring Security 6, bản mới dùng SecurityFilterChain bean.",
   "kw": [
    [
     "spring security"
    ],
    [
     "csrf",
     "authoriz"
    ],
    [
     "validation",
     "@valid",
     "validated"
    ],
    [
     "header",
     "csp",
     "content-security-policy",
     "frameoptions"
    ]
   ]
  },
  {
   "q": "Phân biệt @Component, @Service, @Repository, @Controller, @RestController.",
   "a": "Tất cả là specialization của @Component để component scan. @Component: chung chung. @Service: business logic layer. @Repository: data access layer, kèm exception translation từ SQLException sang DataAccessException. @Controller: Web MVC controller (presentation). @RestController: controller RESTful (@Controller + @ResponseBody).",
   "kw": [
    [
     "@component",
     "component"
    ],
    [
     "@service",
     "business"
    ],
    [
     "@repository",
     "exception translation",
     "dataaccessexception"
    ],
    [
     "@controller",
     "mvc"
    ],
    [
     "@restcontroller",
     "restcontroller"
    ]
   ]
  },
  {
   "q": "Externalize Configuration trong Spring Boot gồm những cách nào?",
   "a": "application.properties/yaml với placeholder ${PORT:8080}; biến môi trường (export DB_URL=...); tham số dòng lệnh (java -jar app.jar --server.port=9090 --spring.profiles.active=prod); profiles (application-dev.yml, application-prod.yml, @Profile) để tách cấu hình theo môi trường. Giúp cùng một artifact chạy ở nhiều môi trường mà không sửa code.",
   "kw": [
    [
     "application.properties",
     "yaml",
     "yml"
    ],
    [
     "environment",
     "biến môi trường",
     "env"
    ],
    [
     "command-line",
     "dòng lệnh",
     "command line"
    ],
    [
     "profile"
    ]
   ]
  },
  {
   "q": "Vì sao Spring Boot phù hợp cho microservices trên cloud?",
   "a": "Thiết lập nhanh nhờ auto-configuration và opinionated defaults; embedded server (Tomcat/Jetty/Undertow) đóng gói thành standalone JAR dễ deploy; có production-ready features (health, metrics); tích hợp hệ sinh thái Spring (Cloud, Data, Security); scale ngang với load balancing/auto-scaling; tích hợp tracing/monitoring (Zipkin, Prometheus); đóng gói container Docker/Kubernetes; hỗ trợ service discovery (Eureka) và gateway.",
   "kw": [
    [
     "auto-configuration",
     "thiết lập nhanh",
     "opinionated"
    ],
    [
     "embedded",
     "jar"
    ],
    [
     "production-ready",
     "actuator",
     "health"
    ],
    [
     "spring cloud",
     "ecosystem",
     "hệ sinh thái"
    ],
    [
     "docker",
     "kubernetes",
     "container"
    ]
   ]
  },
  {
   "q": "Các thành phần chính để xây hệ thống microservices với Spring Cloud?",
   "a": "Eureka Server (service registry), Eureka Client (các microservice), Spring Cloud Gateway (API gateway, route lb://service), Spring Cloud Config (cấu hình tập trung từ Git, client dùng spring.config.import), Spring Cloud LoadBalancer (client-side load balancing), Resilience4j (circuit breaker, retry, rate limiter).",
   "kw": [
    [
     "eureka"
    ],
    [
     "gateway"
    ],
    [
     "config server",
     "spring cloud config",
     "config"
    ],
    [
     "loadbalancer",
     "load balancer"
    ],
    [
     "resilience4j"
    ]
   ]
  },
  {
   "q": "Cách kết hợp Retry, CircuitBreaker, TimeLimiter, RateLimiter trong Resilience4j?",
   "a": "Các annotation có thể xếp chồng trên một method (thường async với CompletableFuture), cấu hình qua resilience4j.<module>.instances.<name> (maxAttempts, timeoutDuration, limitForPeriod). Thứ tự bao mặc định (ngoài vào trong): Retry, CircuitBreaker, RateLimiter, TimeLimiter; TimeLimiter nằm bên trong, sát lời gọi async (CompletableFuture) để giới hạn thời gian chờ. RateLimiter giới hạn số call mỗi chu kỳ (limitForPeriod, limitRefreshPeriod, timeoutDuration).",
   "kw": [
    [
     "retry"
    ],
    [
     "circuitbreaker",
     "circuit breaker"
    ],
    [
     "timelimiter",
     "time limiter",
     "timeout"
    ],
    [
     "ratelimiter",
     "rate limit"
    ]
   ]
  },
  {
   "q": "API Composition khác CQRS (Materialized View) thế nào?",
   "a": "API Composition: một service (aggregator ở Gateway hoặc BFF) gọi nhiều service con rồi gộp response; dễ triển khai, phù hợp truy vấn đơn giản, nhưng latency cộng dồn và phụ thuộc nhiều service. CQRS + Materialized View: tách write và read, read model đồng bộ qua event (outbox/CDC), tối ưu cho truy vấn phức tạp và hiệu năng đọc.",
   "kw": [
    [
     "api composition",
     "aggregator",
     "bff"
    ],
    [
     "cqrs"
    ],
    [
     "materialized view",
     "read model"
    ],
    [
     "event",
     "outbox",
     "cdc"
    ]
   ]
  },
  {
   "q": "Idempotency-Key cho REST API dùng để làm gì và cài đặt thế nào?",
   "a": "Giúp request lặp lại (retry) không tạo tác dụng phụ trùng, ví dụ thanh toán hai lần. Client gửi header Idempotency-Key; server lưu key với unique index (CREATE UNIQUE INDEX trên idempotency_key). Khi insert bị conflict thì load và trả kết quả đã lưu thay vì xử lý lại.",
   "kw": [
    [
     "idempotency",
     "idempotent"
    ],
    [
     "unique index",
     "unique"
    ],
    [
     "header",
     "key"
    ],
    [
     "kết quả đã lưu",
     "existing",
     "trả lại",
     "conflict"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Đặc điểm nào KHÔNG thuộc kiến trúc microservices?",
   "o": [
    "Toàn bộ ứng dụng deploy như một khối duy nhất",
    "Triển khai độc lập từng service",
    "Quản lý dữ liệu phi tập trung",
    "Cô lập lỗi giữa các service"
   ],
   "a": 0,
   "e": "Triển khai một khối là đặc điểm của monolith."
  },
  {
   "q": "Nhược điểm nào đúng của microservices?",
   "o": [
    "Không thể dùng nhiều ngôn ngữ",
    "Khó đảm bảo ACID transaction giữa các service",
    "Không thể scale độc lập",
    "Không thể triển khai độc lập"
   ],
   "a": 1,
   "e": "Dữ liệu phân tán nên consistency khó hơn, thường dùng saga/eventual consistency."
  },
  {
   "q": "Ưu điểm nào đúng của microservices?",
   "o": [
    "Testing tích hợp đơn giản hơn",
    "Không có network latency",
    "Có thể scale từng service theo nhu cầu",
    "Mọi service bắt buộc dùng chung một database"
   ],
   "a": 2,
   "e": "Scale độc lập là lợi ích cốt lõi; ngược lại network và testing phức tạp hơn."
  },
  {
   "q": "Circuit Breaker ở trạng thái Open sẽ làm gì với request?",
   "o": [
    "Chuyển tất cả tới service gốc",
    "Xếp hàng chờ vô hạn",
    "Tự động retry đến khi thành công",
    "Reject ngay và trả về fallback"
   ],
   "a": 3,
   "e": "Open: đã vượt ngưỡng lỗi, không gọi service nữa."
  },
  {
   "q": "Trạng thái Half-Open của Circuit Breaker dùng để?",
   "o": [
    "Cho một số request thử kiểm tra service đã phục hồi chưa",
    "Chặn mọi request vĩnh viễn",
    "Ghi log lỗi",
    "Tăng sliding window"
   ],
   "a": 0,
   "e": "Thành công thì về Closed, thất bại thì về Open."
  },
  {
   "q": "Thứ tự chuyển trạng thái điển hình của Circuit Breaker?",
   "o": [
    "Open -> Closed -> Half-Open -> Open",
    "Closed -> Open -> Half-Open -> Closed",
    "Half-Open -> Closed -> Open -> Half-Open",
    "Closed -> Half-Open -> Open -> Closed"
   ],
   "a": 1,
   "e": "Lỗi vượt ngưỡng thì mở, hết thời gian chờ thì thử lại ở half-open."
  },
  {
   "q": "Trong Resilience4j, failureRateThreshold: 50 nghĩa là?",
   "o": [
    "Cho phép tối đa 50 call",
    "Chờ 50 giây ở Open",
    "Mở circuit khi tỉ lệ call lỗi đạt 50%",
    "Cửa sổ trượt có 50 call"
   ],
   "a": 2,
   "e": "Tỉ lệ lỗi tính trên sliding window sau khi đủ minimumNumberOfCalls."
  },
  {
   "q": "minimumNumberOfCalls: 5 có ý nghĩa gì?",
   "o": [
    "Tối đa 5 call đồng thời",
    "Retry 5 lần",
    "5 call ở trạng thái Open",
    "Cần tối thiểu 5 call trước khi tính tỉ lệ lỗi"
   ],
   "a": 3,
   "e": "Tránh mở circuit khi mẫu quá ít."
  },
  {
   "q": "waitDurationInOpenState: 5s cấu hình điều gì?",
   "o": [
    "Thời gian ở Open trước khi chuyển sang Half-Open",
    "Timeout của mỗi request",
    "Thời gian retry",
    "Cửa sổ đo slow call"
   ],
   "a": 0,
   "e": "Sau 5s (nếu automaticTransition bật) circuit sang Half-Open."
  },
  {
   "q": "Method fallback của @CircuitBreaker cần có đặc điểm gì?",
   "o": [
    "Phải là static",
    "Cùng tham số với method gốc, thêm tham số Exception ở cuối",
    "Phải trả về void",
    "Phải nằm ở class khác"
   ],
   "a": 1,
   "e": "Như fallbackGetUser(String id, Exception e)."
  },
  {
   "q": "@SpringBootApplication KHÔNG bao gồm annotation nào?",
   "o": [
    "@Configuration",
    "@EnableAutoConfiguration",
    "@EnableEurekaClient",
    "@ComponentScan"
   ],
   "a": 2,
   "e": "Ba annotation đầu mới là thành phần của @SpringBootApplication."
  },
  {
   "q": "@EnableAutoConfiguration một mình khác @SpringBootApplication ở chỗ?",
   "o": [
    "Không bật auto-configuration",
    "Không đọc được application.yml",
    "Không chạy được main",
    "Không bật component scanning"
   ],
   "a": 3,
   "e": "@SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan."
  },
  {
   "q": "Saga choreography khác orchestration thế nào?",
   "o": [
    "Choreography dùng event giữa các service, orchestration có service trung tâm điều phối",
    "Choreography có điều phối trung tâm, orchestration dùng event",
    "Cả hai đều dùng two-phase commit",
    "Choreography không dùng compensation"
   ],
   "a": 0,
   "e": "Choreography phi tập trung; orchestration tập trung vào orchestrator."
  },
  {
   "q": "Two-Phase Commit gồm hai pha nào?",
   "o": [
    "Read rồi Write",
    "Prepare rồi Commit/Rollback do coordinator ra lệnh",
    "Lock rồi Unlock",
    "Publish rồi Subscribe"
   ],
   "a": 1,
   "e": "Participant chuẩn bị, sau đó coordinator quyết định commit hoặc rollback."
  },
  {
   "q": "Compensating transaction là gì?",
   "o": [
    "Giao dịch chạy song song để tăng tốc",
    "Giao dịch đọc dữ liệu cũ",
    "Giao dịch bù dùng để undo tác dụng của một bước đã commit",
    "Giao dịch lưu cache"
   ],
   "a": 2,
   "e": "Dùng trong saga, ví dụ refund để bù cho charge."
  },
  {
   "q": "Endpoint Actuator nào dùng để kiểm tra sức khỏe ứng dụng?",
   "o": [
    "/actuator/env",
    "/actuator/loggers",
    "/actuator/info",
    "/actuator/health"
   ],
   "a": 3,
   "e": "Health trả trạng thái UP/DOWN; env hiển thị properties, loggers quản lý log level."
  },
  {
   "q": "Endpoint /actuator/loggers dùng để?",
   "o": [
    "Xem và thay đổi log level",
    "Xem thread dump",
    "Xem heap dump",
    "Xem thông tin build"
   ],
   "a": 0,
   "e": "threaddump và heapdump là endpoint riêng."
  },
  {
   "q": "Để Actuator expose prometheus ta cấu hình?",
   "o": [
    "spring.actuator.prometheus=true",
    "management.endpoints.web.exposure.include có prometheus",
    "server.actuator.enabled=prometheus",
    "eureka.client.prometheus=true"
   ],
   "a": 1,
   "e": "Cần include endpoint trong exposure (và có dependency micrometer-registry-prometheus)."
  },
  {
   "q": "Custom health check trong Actuator thực hiện bằng cách nào?",
   "o": [
    "Extend HttpServlet",
    "Implement CommandLineRunner",
    "Implement HealthIndicator và trả Health.up()/down()",
    "Dùng @Scheduled ghi log"
   ],
   "a": 2,
   "e": "Bean HealthIndicator được tích hợp vào /actuator/health."
  },
  {
   "q": "Giải pháp nào KHÔNG phải công cụ service discovery?",
   "o": [
    "Eureka",
    "Consul",
    "Zookeeper",
    "Logstash"
   ],
   "a": 3,
   "e": "Logstash là thành phần của ELK dùng thu thập log."
  },
  {
   "q": "Annotation đánh dấu một ứng dụng là Eureka Server là?",
   "o": [
    "@EnableEurekaServer",
    "@EnableDiscoveryClient",
    "@EnableConfigServer",
    "@EnableEurekaClient"
   ],
   "a": 0,
   "e": "@EnableDiscoveryClient dành cho client, @EnableConfigServer cho config server."
  },
  {
   "q": "Eureka Server cấu hình register-with-eureka=false và fetch-registry=false vì?",
   "o": [
    "Để tắt heartbeat của client",
    "Server không cần tự đăng ký hay lấy registry từ chính nó",
    "Để bật server-side discovery",
    "Để tăng bảo mật"
   ],
   "a": 1,
   "e": "Chạy standalone nên không có peer để đăng ký."
  },
  {
   "q": "Eureka client chứng tỏ nó còn sống bằng cách nào?",
   "o": [
    "Server ping từng client bằng ICMP",
    "Client đóng và mở lại connection",
    "Gửi heartbeat định kỳ tới Eureka Server",
    "Ghi file lên Git"
   ],
   "a": 2,
   "e": "Không có heartbeat thì instance bị loại khỏi registry."
  },
  {
   "q": "Client-side discovery ví dụ nào?",
   "o": [
    "AWS Elastic Load Balancer",
    "Kubernetes Service",
    "Nginx",
    "Netflix Eureka"
   ],
   "a": 3,
   "e": "ELB, Kubernetes Service là server-side."
  },
  {
   "q": "Server-side load balancing ví dụ nào?",
   "o": [
    "Nginx, HAProxy, AWS ELB",
    "Spring Cloud LoadBalancer",
    "@LoadBalanced RestTemplate",
    "Netflix Ribbon"
   ],
   "a": 0,
   "e": "Các lựa chọn khác là client-side."
  },
  {
   "q": "Annotation nào bật client-side load balancing cho RestTemplate?",
   "o": [
    "@Autowired",
    "@LoadBalanced",
    "@EnableLoadBalancer",
    "@Primary"
   ],
   "a": 1,
   "e": "Cho phép gọi bằng tên service như http://order-service/..."
  },
  {
   "q": "Thư viện client-side load balancing nào đã deprecated?",
   "o": [
    "Spring Cloud LoadBalancer",
    "Resilience4j",
    "Netflix Ribbon",
    "Eureka"
   ],
   "a": 2,
   "e": "Spring Cloud LoadBalancer là thay thế."
  },
  {
   "q": "Spring Cloud Config Server lưu cấu hình ở đâu trong ví dụ?",
   "o": [
    "Eureka registry",
    "Trong bộ nhớ của gateway",
    "File jar của client",
    "Git repository (spring.cloud.config.server.git.uri)"
   ],
   "a": 3,
   "e": "Config client import qua spring.config.import=optional:configserver:..."
  },
  {
   "q": "Placeholder ${DB_URL:jdbc:postgresql://localhost:5432/mydb} nghĩa là?",
   "o": [
    "Dùng biến DB_URL nếu có, nếu không dùng giá trị mặc định",
    "Luôn dùng giá trị mặc định",
    "Bắt buộc phải có DB_URL",
    "Đọc DB_URL từ Git"
   ],
   "a": 0,
   "e": "Cú pháp ${key:default}."
  },
  {
   "q": "@ConditionalOnProperty(name=\"feature.newCheckout.enabled\", havingValue=\"true\") làm gì?",
   "o": [
    "Luôn tạo bean",
    "Chỉ tạo bean khi property có giá trị true",
    "Tạo bean khi property không tồn tại",
    "Xóa property"
   ],
   "a": 1,
   "e": "Dùng triển khai feature toggle; matchIfMissing xử lý khi thiếu property."
  },
  {
   "q": "@WebMvcTest(UserController.class) load những gì?",
   "o": [
    "Toàn bộ application context",
    "Chỉ repository và database",
    "Chỉ web layer; service cần mock bằng @MockBean",
    "Chỉ Eureka client"
   ],
   "a": 2,
   "e": "Nhanh hơn @SpringBootTest vì không load full context."
  },
  {
   "q": "Test integration với database thật nên dùng annotation nào?",
   "o": [
    "@WebMvcTest",
    "@MockBean đơn thuần",
    "@Test đơn thuần",
    "@SpringBootTest"
   ],
   "a": 3,
   "e": "@SpringBootTest load full context gồm repository và datasource."
  },
  {
   "q": "URI lb://USER-SERVICE trong Spring Cloud Gateway nghĩa là?",
   "o": [
    "Route qua load balancer tới service tên USER-SERVICE trong registry",
    "Gọi thẳng IP cố định",
    "Dùng giao thức lb riêng của Kubernetes",
    "Gọi tới localhost"
   ],
   "a": 0,
   "e": "lb = load balanced, tên service được resolve qua discovery."
  },
  {
   "q": "Chức năng nào KHÔNG phải của API Gateway?",
   "o": [
    "Routing",
    "Lưu trữ dữ liệu nghiệp vụ chính của từng service",
    "Rate limiting",
    "Authentication"
   ],
   "a": 1,
   "e": "Dữ liệu thuộc về từng service, không phải gateway."
  },
  {
   "q": "Correlation ID trong logging microservices dùng để?",
   "o": [
    "Mã hóa log",
    "Tăng tốc ghi log",
    "Theo dõi một request xuyên nhiều service",
    "Tự động xóa log cũ"
   ],
   "a": 2,
   "e": "Đặt vào MDC để mọi dòng log của request có cùng ID."
  },
  {
   "q": "Vì sao CorrelationIdFilter gọi MDC.remove trong finally?",
   "o": [
    "Để tăng tốc filter",
    "Vì MDC tự xóa nếu không gọi",
    "Để đổi tên header",
    "Tránh rò rỉ ID sang request khác do thread được tái sử dụng"
   ],
   "a": 3,
   "e": "Thread pool tái dùng thread nên phải dọn MDC."
  },
  {
   "q": "Trong ELK stack, Kibana đảm nhiệm vai trò gì?",
   "o": [
    "Visualization",
    "Lưu trữ log",
    "Thu thập và xử lý log",
    "Gửi alert qua SMS"
   ],
   "a": 0,
   "e": "Elasticsearch lưu, Logstash thu thập/xử lý, Kibana hiển thị."
  },
  {
   "q": "Để chuyển Tomcat sang Jetty trong Spring Boot cần làm gì?",
   "o": [
    "Đổi tên annotation @SpringBootApplication",
    "Exclude spring-boot-starter-tomcat và thêm spring-boot-starter-jetty",
    "Đặt server.type=jetty không cần dependency",
    "Cài Jetty như server ngoài bắt buộc"
   ],
   "a": 1,
   "e": "Dùng <exclusions> trong starter-web."
  },
  {
   "q": "Cách tắt một auto-configuration cụ thể?",
   "o": [
    "@Disable(DataSourceAutoConfiguration.class)",
    "Xóa @Configuration",
    "@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)",
    "@NoAutoConfig"
   ],
   "a": 2,
   "e": "Thuộc tính exclude của @SpringBootApplication/@EnableAutoConfiguration."
  },
  {
   "q": "@ConditionalOnMissingBean(DataSource.class) nghĩa là?",
   "o": [
    "Luôn ghi đè DataSource có sẵn",
    "Chỉ tạo khi DataSource có trên classpath",
    "Xóa DataSource",
    "Chỉ tạo bean này khi chưa có bean DataSource khác"
   ],
   "a": 3,
   "e": "Cho phép người dùng override auto-configuration."
  },
  {
   "q": "@Repository ngoài đánh dấu data access layer còn có lợi ích gì?",
   "o": [
    "Exception translation từ SQLException sang DataAccessException",
    "Tự động tạo bảng",
    "Tự động commit",
    "Tự động cache"
   ],
   "a": 0,
   "e": "Đây là điểm khác với @Component thông thường."
  },
  {
   "q": "@RestController tương đương với?",
   "o": [
    "@Service + @ResponseBody",
    "@Controller + @ResponseBody",
    "@Component + @Transactional",
    "@Controller + @Repository"
   ],
   "a": 1,
   "e": "Trả dữ liệu trực tiếp (JSON) thay vì view."
  },
  {
   "q": "Lệnh nào đặt profile prod khi chạy jar?",
   "o": [
    "java -jar app.jar -Dprofile=prod.yml",
    "java -jar prod app.jar",
    "java -jar app.jar --spring.profiles.active=prod",
    "java -jar app.jar --profile prod"
   ],
   "a": 2,
   "e": "Tham số dòng lệnh --spring.profiles.active."
  },
  {
   "q": "Cho OAuth2 Resource Server, service downstream verify gì?",
   "o": [
    "Chỉ session cookie",
    "Chỉ địa chỉ IP gateway",
    "Password người dùng",
    "JWT của request"
   ],
   "a": 3,
   "e": "oauth2ResourceServer(o -> o.jwt()) cấu hình kiểm tra JWT."
  },
  {
   "q": "Theo tài liệu, thứ tự bao Resilience4j nên là?",
   "o": [
    "Retry ngoài CircuitBreaker; TimeLimiter nằm bên trong, sát lời gọi",
    "CircuitBreaker ngoài Retry",
    "TimeLimiter ngoài tất cả",
    "Không có thứ tự, tùy ngẫu nhiên"
   ],
   "a": 0,
   "e": "Mặc định: Retry > CircuitBreaker > RateLimiter > TimeLimiter (ngoài vào trong), nên mỗi lần retry đều được circuit breaker ghi nhận."
  },
  {
   "q": "Cấu hình RateLimiter limitForPeriod: 100, limitRefreshPeriod: 1s nghĩa là?",
   "o": [
    "Chờ 100 giây giữa các call",
    "Cho phép 100 call mỗi giây",
    "Tối đa 100 call đồng thời",
    "Retry 100 lần mỗi giây"
   ],
   "a": 1,
   "e": "Hết quota thì call bị từ chối (timeoutDuration: 0 là không chờ)."
  },
  {
   "q": "Giải pháp nào hợp lý khi gọi API có thể bị retry thanh toán hai lần?",
   "o": [
    "Tăng timeout",
    "Dùng Circuit Breaker",
    "Idempotency-Key với unique index",
    "Tắt retry ở server"
   ],
   "a": 2,
   "e": "Unique key ngăn xử lý trùng, trả lại kết quả cũ."
  }
 ]
};
