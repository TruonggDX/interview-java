window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t21"] = {
 "essays": [
  {
   "q": "Spring Boot Actuator là gì?",
   "a": "Actuator là sub-project của Spring Boot cung cấp các tính năng production-ready để giám sát và quản lý ứng dụng đang chạy. Nó expose thông tin vận hành (health, metrics, info, env...) qua HTTP endpoints hoặc JMX beans.",
   "kw": [
    [
     "actuator"
    ],
    [
     "production-ready",
     "production"
    ],
    [
     "giám sát",
     "monitor"
    ],
    [
     "http",
     "jmx"
    ],
    [
     "endpoint"
    ]
   ]
  },
  {
   "q": "Actuator mang lại những lợi ích chính nào?",
   "a": "Health monitoring (trạng thái app và dependency như DB, message queue), metrics (memory, CPU, HTTP request count, response time), application info (version, build), xem environment properties, thay đổi log level lúc runtime và xem thread dump.",
   "kw": [
    [
     "health"
    ],
    [
     "metrics"
    ],
    [
     "info"
    ],
    [
     "log level",
     "logger",
     "loggers"
    ],
    [
     "thread dump",
     "threaddump"
    ]
   ]
  },
  {
   "q": "Kể tên các endpoint phổ biến của Actuator.",
   "a": "/actuator/health (sức khỏe), /info (thông tin tùy chỉnh), /metrics, /env (environment properties), /loggers (xem và đổi log level), /threaddump, /httptrace (HTTP trace; từ Boot 3 đổi thành httpexchanges), /shutdown (graceful shutdown, cần enable).",
   "kw": [
    [
     "health"
    ],
    [
     "info"
    ],
    [
     "metrics"
    ],
    [
     "env"
    ],
    [
     "loggers"
    ],
    [
     "shutdown"
    ]
   ]
  },
  {
   "q": "Các bước thiết lập Actuator cơ bản?",
   "a": "Thêm dependency spring-boot-starter-actuator, cấu hình trong application.properties (management.endpoints.web.exposure.include để chọn endpoint expose, management.endpoint.health.show-details, management.endpoints.web.base-path), sau đó truy cập http://localhost:8080/actuator/health, /info, /metrics.",
   "kw": [
    [
     "spring-boot-starter-actuator",
     "starter"
    ],
    [
     "exposure.include",
     "expose"
    ],
    [
     "show-details"
    ],
    [
     "base-path"
    ],
    [
     "/actuator"
    ]
   ]
  },
  {
   "q": "Cấu hình expose endpoint thế nào và vì sao cần cẩn thận với giá trị *?",
   "a": "management.endpoints.web.exposure.include=* expose tất cả endpoint, còn include=health,info,metrics chỉ expose một số. Dùng * ở production nguy hiểm vì lộ thông tin nhạy cảm (env, threaddump, loggers...). Nên chỉ expose những gì cần.",
   "kw": [
    [
     "exposure.include",
     "include"
    ],
    [
     "*",
     "tất cả"
    ],
    [
     "nhạy cảm",
     "sensitive",
     "production"
    ],
    [
     "health,info",
     "một số",
     "cụ thể"
    ]
   ]
  },
  {
   "q": "Làm sao bảo mật Actuator endpoints?",
   "a": "Dùng Spring Security: permitAll cho /actuator/health, các /actuator/** còn lại yêu cầu hasRole(\"ADMIN\"), cùng với httpBasic. Có thể thêm tách port riêng cho actuator và chỉ bind vào 127.0.0.1 để chỉ internal monitoring truy cập.",
   "kw": [
    [
     "spring security",
     "securityfilterchain"
    ],
    [
     "hasrole",
     "admin"
    ],
    [
     "permitall"
    ],
    [
     "/actuator/**",
     "actuator"
    ],
    [
     "port"
    ]
   ]
  },
  {
   "q": "Cách tùy chỉnh endpoint /actuator/info?",
   "a": "Cách 1: khai báo properties info.app.name, info.app.version... trong application.properties (với Boot 2.6+ cần bật management.info.env.enabled=true). Cách 2: implement InfoContributor và dùng builder.withDetail(...) trong method contribute, đăng ký là @Component.",
   "kw": [
    [
     "info"
    ],
    [
     "infocontributor"
    ],
    [
     "info.app",
     "properties"
    ],
    [
     "withdetail",
     "builder"
    ],
    [
     "@component"
    ]
   ]
  },
  {
   "q": "Tạo custom HealthIndicator như thế nào?",
   "a": "Tạo @Component implements HealthIndicator, override health(): kiểm tra dịch vụ và trả Health.up() hoặc Health.down() kèm withDetail(...) rồi build(). Kết quả được gộp vào /actuator/health.",
   "kw": [
    [
     "healthindicator"
    ],
    [
     "health.up",
     "up"
    ],
    [
     "health.down",
     "down"
    ],
    [
     "withdetail",
     "detail"
    ],
    [
     "health()"
    ]
   ]
  },
  {
   "q": "Cách tạo custom Actuator endpoint?",
   "a": "Tạo @Component với @Endpoint(id=\"custom\"), dùng @ReadOperation cho thao tác đọc (GET), @WriteOperation cho thao tác ghi (POST) với @Selector để lấy path variable. Endpoint khả dụng tại /actuator/custom (cần expose).",
   "kw": [
    [
     "@endpoint",
     "endpoint"
    ],
    [
     "@readoperation",
     "readoperation"
    ],
    [
     "@writeoperation",
     "writeoperation"
    ],
    [
     "@selector",
     "selector"
    ],
    [
     "/actuator/custom",
     "id"
    ]
   ]
  },
  {
   "q": "Tạo custom metrics với Micrometer thế nào?",
   "a": "Inject MeterRegistry vào bean rồi đăng ký Counter (Counter.builder(name).register(registry), gọi increment()) hoặc Gauge (Gauge.builder(name, supplier).register(registry)). Metric xuất hiện tại /actuator/metrics.",
   "kw": [
    [
     "meterregistry",
     "micrometer"
    ],
    [
     "counter"
    ],
    [
     "gauge"
    ],
    [
     "register"
    ],
    [
     "increment"
    ]
   ]
  },
  {
   "q": "Cấu hình graceful shutdown với Actuator?",
   "a": "Bật management.endpoint.shutdown.enabled=true và expose endpoint shutdown; cấu hình server.shutdown=graceful và spring.lifecycle.timeout-per-shutdown-phase=2m. Sau đó POST tới /actuator/shutdown để tắt ứng dụng, cho phép request đang chạy hoàn tất.",
   "kw": [
    [
     "shutdown"
    ],
    [
     "graceful"
    ],
    [
     "timeout-per-shutdown-phase",
     "timeout"
    ],
    [
     "post"
    ],
    [
     "enabled"
    ]
   ]
  },
  {
   "q": "Làm sao chạy Actuator trên port riêng và lợi ích?",
   "a": "Đặt management.server.port=9090 (khác server.port) và có thể management.server.address=127.0.0.1. Lợi ích: chỉ expose actuator cho công cụ monitoring nội bộ, tách khỏi traffic của ứng dụng chính.",
   "kw": [
    [
     "management.server.port",
     "port riêng",
     "port"
    ],
    [
     "127.0.0.1",
     "address"
    ],
    [
     "internal",
     "nội bộ"
    ],
    [
     "server.port"
    ]
   ]
  },
  {
   "q": "Health check details và health group cấu hình thế nào?",
   "a": "show-details có thể là never/when-authorized/always; show-components cũng tương tự. Có thể tạo group với management.endpoint.health.group.custom.include=db,diskSpace và truy cập /actuator/health/custom để xem sức khỏe của nhóm.",
   "kw": [
    [
     "show-details",
     "when-authorized"
    ],
    [
     "show-components",
     "components"
    ],
    [
     "group"
    ],
    [
     "/actuator/health/custom",
     "health/custom"
    ],
    [
     "db",
     "diskspace"
    ]
   ]
  },
  {
   "q": "Thay đổi base path của Actuator?",
   "a": "Dùng management.endpoints.web.base-path=/monitoring thay cho mặc định /actuator, khi đó health ở /monitoring/health.",
   "kw": [
    [
     "base-path"
    ],
    [
     "/actuator",
     "mặc định"
    ],
    [
     "management.endpoints.web"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Actuator là gì trong hệ sinh thái Spring Boot?",
   "o": [
    "Sub-project cung cấp tính năng production-ready để giám sát và quản lý app",
    "Thư viện ORM",
    "Công cụ build Maven plugin",
    "Framework test"
   ],
   "a": 0,
   "e": "Expose thông tin vận hành qua HTTP hoặc JMX."
  },
  {
   "q": "Actuator expose thông tin vận hành qua những cơ chế nào?",
   "o": [
    "Chỉ qua file log",
    "Chỉ qua SOAP",
    "Chỉ qua WebSocket",
    "HTTP endpoints hoặc JMX beans"
   ],
   "a": 3,
   "e": "Hai kênh chính: HTTP và JMX."
  },
  {
   "q": "Dependency nào để thêm Actuator?",
   "o": [
    "spring-boot-starter-monitor",
    "spring-actuator-core",
    "spring-boot-starter-actuator",
    "spring-boot-devtools"
   ],
   "a": 2,
   "e": "Starter tiêu chuẩn."
  },
  {
   "q": "Endpoint nào hiển thị trạng thái sức khỏe ứng dụng?",
   "o": [
    "/actuator/status",
    "/actuator/health",
    "/actuator/up",
    "/actuator/alive"
   ],
   "a": 1,
   "e": "health tổng hợp các HealthIndicator."
  },
  {
   "q": "Endpoint nào để xem và thay đổi log level lúc runtime?",
   "o": [
    "/actuator/logs",
    "/actuator/loggers",
    "/actuator/log4j",
    "/actuator/env"
   ],
   "a": 1,
   "e": "loggers cho phép đổi level bằng POST."
  },
  {
   "q": "Endpoint nào hiển thị các environment properties?",
   "o": [
    "/actuator/env",
    "/actuator/config",
    "/actuator/properties",
    "/actuator/info"
   ],
   "a": 0,
   "e": "env hiển thị property sources."
  },
  {
   "q": "Endpoint nào cho xem trạng thái các thread?",
   "o": [
    "/actuator/threads",
    "/actuator/metrics",
    "/actuator/health",
    "/actuator/threaddump"
   ],
   "a": 3,
   "e": "threaddump trả thread dump."
  },
  {
   "q": "Endpoint /actuator/shutdown yêu cầu điều gì?",
   "o": [
    "Luôn bật mặc định, gọi bằng GET",
    "Chỉ dùng được qua JMX",
    "Phải được enable và expose, gọi bằng POST",
    "Chỉ hoạt động trong profile dev tự động"
   ],
   "a": 2,
   "e": "Bật bằng management.endpoint.shutdown.enabled=true."
  },
  {
   "q": "Base path mặc định của Actuator?",
   "o": [
    "/management",
    "/monitoring",
    "/actuator",
    "/admin"
   ],
   "a": 2,
   "e": "Đổi bằng management.endpoints.web.base-path."
  },
  {
   "q": "Property nào đổi base path của Actuator?",
   "o": [
    "management.base",
    "management.endpoints.web.base-path",
    "actuator.path",
    "server.actuator.path"
   ],
   "a": 1,
   "e": "Ví dụ /monitoring."
  },
  {
   "q": "Property nào quyết định endpoint nào được expose qua web?",
   "o": [
    "management.endpoints.web.exposure.include",
    "management.endpoints.enabled",
    "actuator.expose",
    "management.web.include"
   ],
   "a": 0,
   "e": "Có thể là * hoặc danh sách."
  },
  {
   "q": "Vì sao không nên dùng exposure.include=* ở production?",
   "o": [
    "Làm chậm khởi động Hibernate",
    "Vô hiệu hóa health check",
    "Làm mất log",
    "Có thể lộ thông tin nhạy cảm"
   ],
   "a": 3,
   "e": "Tránh expose env, threaddump... không cần thiết."
  },
  {
   "q": "Property nào hiển thị chi tiết health check?",
   "o": [
    "management.health.detail",
    "management.endpoints.health.verbose",
    "health.show",
    "management.endpoint.health.show-details"
   ],
   "a": 3,
   "e": "Giá trị: never, when-authorized, always."
  },
  {
   "q": "Giá trị show-details nào chỉ hiện chi tiết khi user được ủy quyền?",
   "o": [
    "always",
    "never",
    "when-authorized",
    "on-demand"
   ],
   "a": 2,
   "e": "always luôn hiện, never không bao giờ."
  },
  {
   "q": "Cách bảo vệ Actuator hợp lý nhất?",
   "o": [
    "Để mở toàn bộ mọi endpoint cho tiện debug trên mọi môi trường",
    "Dùng Spring Security: health công khai, các endpoint còn lại yêu cầu ADMIN",
    "Chỉ cần đổi tên base path của endpoint là đã đủ an toàn",
    "Chỉ dựa vào firewall trên máy tính của lập trình viên"
   ],
   "a": 1,
   "e": "Endpoint chứa thông tin nhạy cảm."
  },
  {
   "q": "Trong cấu hình security mẫu, /actuator/** được yêu cầu gì?",
   "o": [
    "hasRole(\"ADMIN\")",
    "permitAll()",
    "denyAll()",
    "anonymous()"
   ],
   "a": 0,
   "e": "Chỉ /actuator/health được permitAll."
  },
  {
   "q": "Cách khai báo thông tin /actuator/info bằng properties?",
   "o": [
    "info.app.name=..., info.app.version=...",
    "actuator.info.name=...",
    "management.info.app=...",
    "app.info.version=..."
   ],
   "a": 0,
   "e": "Prefix info.*."
  },
  {
   "q": "Interface nào để đóng góp thông tin tùy chỉnh vào /info bằng code?",
   "o": [
    "HealthIndicator",
    "MeterBinder",
    "InfoProvider",
    "InfoContributor"
   ],
   "a": 3,
   "e": "Method contribute(Info.Builder)."
  },
  {
   "q": "Interface nào dùng để tạo custom health check?",
   "o": [
    "InfoContributor",
    "HealthChecker",
    "HealthIndicator",
    "StatusProvider"
   ],
   "a": 2,
   "e": "Method health() trả Health."
  },
  {
   "q": "Health.down().withDetail(...).build() trả về gì?",
   "o": [
    "Một exception",
    "Một Health có trạng thái DOWN kèm detail",
    "Một Health UP",
    "Một Map rỗng"
   ],
   "a": 1,
   "e": "Dùng khi dịch vụ không sẵn sàng."
  },
  {
   "q": "Annotation nào định nghĩa một custom endpoint Actuator?",
   "o": [
    "@RestEndpoint",
    "@Endpoint(id = \"custom\")",
    "@ActuatorMapping",
    "@ManagementController"
   ],
   "a": 1,
   "e": "Đi cùng @ReadOperation/@WriteOperation."
  },
  {
   "q": "@ReadOperation tương ứng với HTTP method nào của web endpoint?",
   "o": [
    "GET",
    "POST",
    "DELETE",
    "PUT"
   ],
   "a": 0,
   "e": "@WriteOperation tương ứng POST."
  },
  {
   "q": "@WriteOperation tương ứng HTTP method nào?",
   "o": [
    "GET",
    "HEAD",
    "TRACE",
    "POST"
   ],
   "a": 3,
   "e": "Thao tác ghi/cập nhật."
  },
  {
   "q": "@Selector trong endpoint dùng để làm gì?",
   "o": [
    "Chọn bean cần inject",
    "Chọn format JSON",
    "Lấy một phần path làm tham số",
    "Lọc theo role"
   ],
   "a": 2,
   "e": "Tương tự path variable."
  },
  {
   "q": "Custom endpoint có id = \"custom\" sẽ ở URL nào (mặc định)?",
   "o": [
    "/custom",
    "/actuator/endpoint/custom",
    "/actuator/custom",
    "/management/custom"
   ],
   "a": 2,
   "e": "Cần được expose."
  },
  {
   "q": "Custom metrics trong Spring Boot dùng thư viện nào?",
   "o": [
    "Log4j",
    "Micrometer (MeterRegistry)",
    "JUnit",
    "Jackson"
   ],
   "a": 1,
   "e": "Inject MeterRegistry để đăng ký metric."
  },
  {
   "q": "Counter trong Micrometer dùng để làm gì?",
   "o": [
    "Đếm số lần xảy ra, chỉ tăng",
    "Đo giá trị tức thời có thể tăng giảm",
    "Đo phân phối độ trễ",
    "Lưu log"
   ],
   "a": 0,
   "e": "Gauge mới đo giá trị tức thời."
  },
  {
   "q": "Gauge trong Micrometer thể hiện điều gì?",
   "o": [
    "Số lần tăng dần",
    "Thời gian chạy tổng",
    "Số exception đã bắt",
    "Giá trị tức thời có thể tăng hoặc giảm"
   ],
   "a": 3,
   "e": "Ví dụ số phần tử trong queue."
  },
  {
   "q": "Để graceful shutdown ứng dụng, property nào cần đặt?",
   "o": [
    "server.stop=soft",
    "management.shutdown=graceful-only",
    "spring.stop=graceful",
    "server.shutdown=graceful"
   ],
   "a": 3,
   "e": "Kèm spring.lifecycle.timeout-per-shutdown-phase."
  },
  {
   "q": "spring.lifecycle.timeout-per-shutdown-phase=2m nghĩa là gì?",
   "o": [
    "Ứng dụng chạy tối đa 2 phút",
    "Health check mỗi 2 phút",
    "Mỗi phase shutdown chờ tối đa 2 phút",
    "Timeout request là 2 phút"
   ],
   "a": 2,
   "e": "Cho phép request đang chạy hoàn tất."
  },
  {
   "q": "Cách chạy Actuator trên port khác ứng dụng chính?",
   "o": [
    "actuator.port=9090",
    "management.server.port=9090",
    "server.actuator.port=9090",
    "management.port.main=9090"
   ],
   "a": 1,
   "e": "Dùng cho internal monitoring."
  },
  {
   "q": "management.server.address=127.0.0.1 có tác dụng gì?",
   "o": [
    "Chỉ cho phép truy cập actuator từ localhost",
    "Mở cho mọi IP",
    "Đổi địa chỉ DB",
    "Đặt tên host cho app chính"
   ],
   "a": 0,
   "e": "Giới hạn truy cập nội bộ."
  },
  {
   "q": "Truy cập nhóm health tên custom ở URL nào?",
   "o": [
    "/actuator/health/custom",
    "/actuator/custom/health",
    "/actuator/group/custom",
    "/actuator/health?group=custom bắt buộc"
   ],
   "a": 0,
   "e": "Sau khi cấu hình health.group.custom.include."
  },
  {
   "q": "Cấu hình management.endpoint.health.group.custom.include=db,diskSpace có ý nghĩa gì?",
   "o": [
    "Tắt db và diskSpace",
    "Đổi tên indicator",
    "Chỉ định schema DB",
    "Tạo nhóm health gồm db và diskSpace"
   ],
   "a": 3,
   "e": "Nhóm dùng để xem sức khỏe của tập con."
  },
  {
   "q": "Endpoint /actuator/httptrace trong tài liệu hiển thị gì?",
   "o": [
    "Danh sách bean",
    "Cấu hình DB",
    "HTTP trace information (HTTP request/response gần đây)",
    "Log lỗi hệ thống"
   ],
   "a": 2,
   "e": "Từ Spring Boot 3 chức năng này thành httpexchanges."
  },
  {
   "q": "Lợi ích nào KHÔNG thuộc Actuator?",
   "o": [
    "Health monitoring",
    "Sinh code CRUD tự động từ entity",
    "Metrics thu thập",
    "Đổi log level runtime"
   ],
   "a": 1,
   "e": "Sinh CRUD không phải chức năng của Actuator."
  }
 ]
};
