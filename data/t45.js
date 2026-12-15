window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t45"] = {
 "essays": [
  {
   "q": "Rate Limiting là gì và triển khai với Spring Cloud Gateway như thế nào?",
   "a": "Rate Limiting giới hạn số request mà một client được phép gửi trong một khoảng thời gian để bảo vệ API khỏi bị lạm dụng. Với Spring Cloud Gateway dùng filter RequestRateLimiter kết hợp Redis (RedisRateLimiter) và một KeyResolver bean để xác định khóa giới hạn (vd theo IP). Cấu hình replenishRate (số request/giây) và burstCapacity (số request tối đa tức thời).",
   "kw": [
    [
     "rate limit",
     "giới hạn",
     "gioi han"
    ],
    [
     "requestratelimiter",
     "redis"
    ],
    [
     "keyresolver",
     "key resolver"
    ],
    [
     "replenishrate",
     "burstcapacity",
     "replenish",
     "burst"
    ]
   ]
  },
  {
   "q": "Giải thích replenishRate và burstCapacity của redis-rate-limiter.",
   "a": "replenishRate là số request mỗi giây được phép (tốc độ nạp lại token vào bucket). burstCapacity là số request tối đa cho phép trong một khoảng ngắn (dung lượng bucket), cho phép đột biến tạm thời. Ví dụ replenishRate=10, burstCapacity=20: trung bình 10 req/s, burst tối đa 20.",
   "kw": [
    [
     "replenishrate",
     "replenish",
     "mỗi giây",
     "moi giay",
     "per second"
    ],
    [
     "burstcapacity",
     "burst"
    ],
    [
     "token bucket",
     "bucket",
     "token"
    ],
    [
     "tối đa",
     "toi da",
     "max"
    ]
   ]
  },
  {
   "q": "KeyResolver trong Spring Cloud Gateway dùng để làm gì?",
   "a": "KeyResolver xác định khóa dùng để áp dụng rate limit cho mỗi request (ví dụ theo IP, theo user, theo API key). Nó trả về Mono<String> từ ServerWebExchange. Mỗi khóa có một bucket giới hạn riêng được lưu trong Redis.",
   "kw": [
    [
     "keyresolver",
     "key resolver"
    ],
    [
     "ip",
     "user",
     "api key"
    ],
    [
     "mono",
     "exchange"
    ],
    [
     "redis",
     "bucket"
    ]
   ]
  },
  {
   "q": "DoS là gì? Nêu các biện pháp bảo vệ.",
   "a": "DoS (Denial-of-Service) là tấn công làm hệ thống không phục vụ được người dùng hợp lệ. Biện pháp: Rate Limiting giới hạn request từ một nguồn, Request Filtering lọc request đáng ngờ, Connection Timeout đóng các kết nối kéo dài bất thường, Blacklisting IP chặn IP độc hại và dùng WAF (Web Application Firewall) để lọc traffic.",
   "kw": [
    [
     "dos",
     "denial-of-service",
     "denial of service"
    ],
    [
     "rate limit"
    ],
    [
     "timeout"
    ],
    [
     "blacklist",
     "chặn ip",
     "chan ip"
    ],
    [
     "waf",
     "firewall"
    ]
   ]
  },
  {
   "q": "Làm thế nào xử lý high concurrency bằng ExecutorService và CompletableFuture?",
   "a": "ExecutorService quản lý một pool thread cố định (vd Executors.newFixedThreadPool(10)) để tái sử dụng thread thay vì tạo mới cho mỗi request. CompletableFuture.supplyAsync(task, executor) chạy tác vụ tốn thời gian bất đồng bộ trên pool này và trả về CompletableFuture<Result> để không chặn thread gọi. Giới hạn kích thước pool giúp kiểm soát tài nguyên.",
   "kw": [
    [
     "executorservice",
     "thread pool",
     "pool"
    ],
    [
     "completablefuture",
     "supplyasync"
    ],
    [
     "bất đồng bộ",
     "bat dong bo",
     "async",
     "asynchronous"
    ],
    [
     "tái sử dụng",
     "tai su dung",
     "reuse",
     "giới hạn",
     "gioi han"
    ]
   ]
  },
  {
   "q": "Các annotation caching của Spring: @Cacheable, @CachePut, @CacheEvict khác nhau thế nào?",
   "a": "@EnableCaching bật cache. @Cacheable: kiểm tra cache trước, chỉ chạy method khi chưa có và lưu kết quả (lần đầu mới truy DB). @CachePut: luôn chạy method và cập nhật giá trị trong cache (vd updateUser). @CacheEvict: xóa entry khỏi cache (vd deleteUser). Cần một CacheManager (vd ConcurrentMapCacheManager) và key SpEL như #id.",
   "kw": [
    [
     "@cacheable",
     "cacheable"
    ],
    [
     "@cacheput",
     "cacheput"
    ],
    [
     "@cacheevict",
     "cacheevict"
    ],
    [
     "enablecaching",
     "cachemanager"
    ]
   ]
  },
  {
   "q": "Connection Pooling là gì? Cấu hình HikariCP ra sao?",
   "a": "Connection pooling duy trì sẵn một tập kết nối DB để tái sử dụng thay vì mở/đóng kết nối mỗi request. HikariCP là mặc định trong Spring Boot. Cấu hình chính: maximum-pool-size (tối đa kết nối), minimum-idle (số kết nối rảnh tối thiểu), connection-timeout (thời gian chờ lấy kết nối, vd 30s), idle-timeout (thời gian tối đa kết nối rảnh, vd 10 phút), max-lifetime (tuổi thọ tối đa của kết nối, vd 30 phút).",
   "kw": [
    [
     "hikaricp",
     "hikari"
    ],
    [
     "maximum-pool-size",
     "pool size",
     "maximumpoolsize"
    ],
    [
     "minimum-idle",
     "idle"
    ],
    [
     "connection-timeout",
     "timeout"
    ],
    [
     "max-lifetime",
     "maxlifetime",
     "lifetime"
    ]
   ]
  },
  {
   "q": "Xử lý timeout trong WebFlux như thế nào?",
   "a": "Dùng toán tử timeout() trên Mono/Flux, ví dụ webClient.get().uri(\"/data\").retrieve().bodyToMono(Response.class).timeout(Duration.ofSeconds(5)). Nếu quá thời gian chờ sẽ ném TimeoutException. Timeout ngăn request treo vô hạn chiếm tài nguyên và nên kết hợp với fallback/retry/circuit breaker.",
   "kw": [
    [
     "timeout"
    ],
    [
     "mono",
     "webflux",
     "webclient"
    ],
    [
     "duration",
     "giây",
     "giay",
     "second"
    ],
    [
     "timeoutexception",
     "exception",
     "ném",
     "nem"
    ]
   ]
  },
  {
   "q": "Load Shedding là gì? Nêu các kỹ thuật.",
   "a": "Load shedding là chủ động từ chối một phần request để bảo vệ hệ thống khỏi quá tải. Kỹ thuật: Priority Queues (ưu tiên request quan trọng), Request Throttling (giảm tần suất xử lý), Graceful Degradation (tắt tính năng không quan trọng), Circuit Breaking (ngắt kết nối tới service lỗi) và Bulkhead (cô lập tài nguyên cho các phần khác nhau).",
   "kw": [
    [
     "từ chối",
     "tu choi",
     "shed",
     "reject"
    ],
    [
     "priority",
     "ưu tiên",
     "uu tien"
    ],
    [
     "throttl"
    ],
    [
     "graceful degradation",
     "degradation"
    ],
    [
     "bulkhead",
     "circuit break"
    ]
   ]
  },
  {
   "q": "Retry Mechanism với Spring Retry: @Retryable, @Backoff, @Recover dùng thế nào?",
   "a": "@Retryable khai báo method sẽ được thử lại khi gặp exception chỉ định (value = IOException.class), với maxAttempts (vd 3). @Backoff(delay = 1000) đặt thời gian chờ giữa các lần thử (1 giây). @Recover là method fallback được gọi khi đã thử hết số lần, trả về giá trị mặc định (chữ ký nhận exception tương ứng).",
   "kw": [
    [
     "@retryable",
     "retryable"
    ],
    [
     "maxattempts",
     "số lần",
     "so lan"
    ],
    [
     "@backoff",
     "backoff",
     "delay"
    ],
    [
     "@recover",
     "recover",
     "fallback"
    ]
   ]
  },
  {
   "q": "Nêu các chiến lược API Versioning.",
   "a": "URL Versioning (/api/v1/users) phổ biến nhất. Header Versioning (header X-API-Version: 1). Content Negotiation qua Accept header (Accept: application/vnd.company.app-v1+json). Query Parameter Versioning (/api/users?version=1), ít dùng.",
   "kw": [
    [
     "url"
    ],
    [
     "header"
    ],
    [
     "accept",
     "content negotiation"
    ],
    [
     "query"
    ]
   ]
  },
  {
   "q": "Circuit Breaker là gì và vai trò trong bảo vệ API?",
   "a": "Circuit Breaker tự động ngắt kết nối tới service đang lỗi hoặc chậm để ngăn lỗi lan truyền và tránh lãng phí tài nguyên, sau đó thử lại dần khi service hồi phục. Nó được xem là một kỹ thuật load shedding và thường triển khai bằng Resilience4j. (Chi tiết ở chủ đề Spring Boot & Microservices.)",
   "kw": [
    [
     "circuit breaker"
    ],
    [
     "ngắt",
     "ngat",
     "open",
     "cut",
     "ngăn",
     "ngan"
    ],
    [
     "lỗi lan truyền",
     "cascad",
     "lan truyen",
     "lan"
    ],
    [
     "resilience4j",
     "fallback"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Mục đích của Rate Limiting là gì?",
   "o": [
    "Giới hạn số request của một client trong một khoảng thời gian để chống lạm dụng",
    "Tăng tốc độ phản hồi bằng cách lưu cache",
    "Mã hóa traffic giữa client và server",
    "Phân phối request đều giữa các server"
   ],
   "a": 0,
   "e": "Rate limiting bảo vệ API khỏi bị lạm dụng."
  },
  {
   "q": "Trong Spring Cloud Gateway, filter nào dùng cho rate limiting?",
   "o": [
    "CircuitBreaker",
    "RequestRateLimiter",
    "StripPrefix",
    "RewritePath"
   ],
   "a": 1,
   "e": "Filter RequestRateLimiter dùng RedisRateLimiter."
  },
  {
   "q": "Lưu trữ nào được dùng làm backend cho redis-rate-limiter?",
   "o": [
    "MySQL",
    "Kafka",
    "Redis",
    "Elasticsearch"
   ],
   "a": 2,
   "e": "RedisRateLimiter lưu trạng thái bucket ở Redis."
  },
  {
   "q": "replenishRate: 10 nghĩa là gì?",
   "o": [
    "Tối đa 10 request tức thời",
    "Chờ 10 giây giữa các request",
    "Tối đa 10 kết nối đồng thời",
    "Cho phép 10 request mỗi giây"
   ],
   "a": 3,
   "e": "replenishRate là số request mỗi giây."
  },
  {
   "q": "burstCapacity: 20 nghĩa là gì?",
   "o": [
    "Số giây tối đa khóa client",
    "Số request tối đa có thể xử lý trong một đợt đột biến",
    "Số IP được phép",
    "Số thread trong pool"
   ],
   "a": 1,
   "e": "burstCapacity là dung lượng bucket cho phép burst."
  },
  {
   "q": "KeyResolver trong ví dụ dùng khóa nào?",
   "o": [
    "User ID từ JWT",
    "Đường dẫn request",
    "Địa chỉ IP của client",
    "API key"
   ],
   "a": 2,
   "e": "Ví dụ lấy remoteAddress.getAddress().getHostAddress()."
  },
  {
   "q": "Trả về kiểu gì của KeyResolver.resolve(exchange)?",
   "o": [
    "String",
    "Flux<Integer>",
    "Optional<String>",
    "Mono<String>"
   ],
   "a": 3,
   "e": "Kiểu reactive: Mono<String> chứa khóa."
  },
  {
   "q": "Cấu hình key-resolver: \"#{@userKeyResolver}\" dùng cú pháp nào?",
   "o": [
    "SpEL tham chiếu bean userKeyResolver",
    "Cú pháp YAML anchor",
    "Biểu thức regex",
    "JSONPath"
   ],
   "a": 0,
   "e": "#{@beanName} là SpEL tham chiếu bean."
  },
  {
   "q": "DoS là viết tắt của gì?",
   "o": [
    "Data over Socket",
    "Distributed Object Server",
    "Denial-of-Service",
    "Domain of Security"
   ],
   "a": 2,
   "e": "Tấn công làm hệ thống không phục vụ người dùng hợp lệ."
  },
  {
   "q": "Biện pháp nào KHÔNG thuộc bảo vệ DoS trong tài liệu?",
   "o": [
    "Rate Limiting",
    "Blacklisting IP",
    "WAF",
    "Tăng kích thước pool thread lên vô hạn"
   ],
   "a": 3,
   "e": "Pool vô hạn làm hệ thống dễ cạn kiệt tài nguyên hơn."
  },
  {
   "q": "Connection Timeout trong bối cảnh DoS dùng để làm gì?",
   "o": [
    "Đóng các kết nối kéo dài bất thường",
    "Mã hóa kết nối",
    "Cache response",
    "Ưu tiên request quan trọng"
   ],
   "a": 0,
   "e": "Ngăn kẻ tấn công giữ kết nối chiếm tài nguyên."
  },
  {
   "q": "WAF là gì?",
   "o": [
    "Web API Framework",
    "Web Application Firewall lọc traffic độc hại",
    "Wide Area Fabric",
    "Workload Auto Filter"
   ],
   "a": 1,
   "e": "WAF là firewall chuyên dụng cho ứng dụng web."
  },
  {
   "q": "Executors.newFixedThreadPool(10) tạo gì?",
   "o": [
    "Pool tự tăng không giới hạn",
    "Một thread duy nhất",
    "Mỗi task một thread mới",
    "Pool với đúng 10 thread tái sử dụng"
   ],
   "a": 3,
   "e": "Fixed pool giữ số thread cố định."
  },
  {
   "q": "CompletableFuture.supplyAsync(task, executor) khác supplyAsync(task) ở điểm nào?",
   "o": [
    "Chạy task trên executor được chỉ định thay vì ForkJoinPool.commonPool()",
    "Chạy đồng bộ trên thread gọi",
    "Không trả về kết quả",
    "Bắt buộc dùng thread riêng cho mỗi task"
   ],
   "a": 0,
   "e": "Tham số executor chọn pool thực thi."
  },
  {
   "q": "Lợi ích của xử lý bất đồng bộ bằng CompletableFuture trong controller/service?",
   "o": [
    "Tự động cache kết quả",
    "Không chặn thread gọi trong lúc xử lý tác vụ tốn thời gian",
    "Đảm bảo kết quả nhận ngay lập tức",
    "Loại bỏ nhu cầu thread pool"
   ],
   "a": 1,
   "e": "Trả về future và xử lý ở thread khác."
  },
  {
   "q": "Annotation nào bật caching trong Spring?",
   "o": [
    "@Cacheable",
    "@CacheManager",
    "@EnableCaching",
    "@Caching"
   ],
   "a": 2,
   "e": "@EnableCaching trên configuration; @Cacheable chỉ đánh dấu method."
  },
  {
   "q": "@Cacheable(value=\"users\", key=\"#id\") hoạt động thế nào?",
   "o": [
    "Nếu key đã có trong cache thì trả về luôn, không chạy method",
    "Luôn chạy method rồi cập nhật cache",
    "Xóa entry khỏi cache",
    "Chỉ chạy method khi cache có lỗi"
   ],
   "a": 0,
   "e": "Lần đầu mới truy cập DB; các lần sau lấy từ cache."
  },
  {
   "q": "@CachePut khác @Cacheable ở điểm nào?",
   "o": [
    "@CachePut bỏ qua method và lấy từ cache",
    "@CachePut luôn chạy method và cập nhật cache",
    "@CachePut xóa cache",
    "@CachePut chỉ chạy lần đầu"
   ],
   "a": 1,
   "e": "CachePut dùng cho update giữ cache đồng bộ."
  },
  {
   "q": "@CacheEvict dùng khi nào?",
   "o": [
    "Khi muốn thêm entry vào cache",
    "Khi muốn tăng TTL",
    "Khi xóa dữ liệu, cần loại entry khỏi cache",
    "Khi đọc dữ liệu lần đầu"
   ],
   "a": 2,
   "e": "deleteUser xóa khỏi DB và cache."
  },
  {
   "q": "ConcurrentMapCacheManager(\"users\",\"products\") tạo gì?",
   "o": [
    "Cache phân tán qua Redis",
    "Cache có TTL tự động",
    "Cache trên đĩa",
    "Cache in-memory dựa trên ConcurrentHashMap với hai cache tên users và products"
   ],
   "a": 3,
   "e": "Đây là cache đơn giản trong bộ nhớ, không phân tán."
  },
  {
   "q": "Connection pool mặc định trong Spring Boot là gì?",
   "o": [
    "C3P0",
    "HikariCP",
    "Tomcat JDBC",
    "DBCP2"
   ],
   "a": 1,
   "e": "Spring Boot dùng HikariCP mặc định."
  },
  {
   "q": "Lợi ích chính của connection pooling?",
   "o": [
    "Mã hóa dữ liệu DB",
    "Giảm kích thước bảng",
    "Tái sử dụng kết nối DB, tránh chi phí mở/đóng kết nối mỗi request",
    "Tự sinh index"
   ],
   "a": 2,
   "e": "Mở kết nối DB là tốn kém."
  },
  {
   "q": "Với hikari: connection-timeout: 30000 nghĩa là gì?",
   "o": [
    "Kết nối bị đóng sau 30 giây",
    "Thời gian tối đa của một query",
    "Pool giữ 30000 kết nối",
    "Chờ tối đa 30 giây để lấy được kết nối từ pool"
   ],
   "a": 3,
   "e": "Đơn vị là mili giây (30 giây)."
  },
  {
   "q": "Với hikari: max-lifetime: 1800000 là bao lâu?",
   "o": [
    "30 phút",
    "10 phút",
    "30 giây",
    "18 phút"
   ],
   "a": 0,
   "e": "1800000 ms = 30 phút."
  },
  {
   "q": "idle-timeout: 600000 tương đương?",
   "o": [
    "1 phút",
    "30 phút",
    "10 phút",
    "60 giây"
   ],
   "a": 2,
   "e": "600000 ms = 10 phút."
  },
  {
   "q": "Toán tử nào đặt thời gian chờ cho Mono trong WebFlux?",
   "o": [
    "delayElement",
    "retry",
    "limitRate",
    "timeout(Duration)"
   ],
   "a": 3,
   "e": "timeout ném TimeoutException khi quá hạn."
  },
  {
   "q": "webClient...bodyToMono(Response.class).timeout(Duration.ofSeconds(5)) nếu quá 5 giây thì sao?",
   "o": [
    "Ném TimeoutException",
    "Trả về null",
    "Tự động retry vô hạn",
    "Trả về Response rỗng"
   ],
   "a": 0,
   "e": "Mono phát tín hiệu lỗi TimeoutException."
  },
  {
   "q": "Load Shedding là gì?",
   "o": [
    "Tăng tài nguyên khi quá tải",
    "Chủ động từ chối một phần request để bảo vệ hệ thống khỏi quá tải",
    "Cache mọi request",
    "Chuyển request sang server khác"
   ],
   "a": 1,
   "e": "Đánh đổi một phần request để giữ hệ thống sống."
  },
  {
   "q": "Kỹ thuật nào ưu tiên xử lý request quan trọng hơn?",
   "o": [
    "Graceful Degradation",
    "Bulkhead",
    "Connection Pooling",
    "Priority Queues"
   ],
   "a": 3,
   "e": "Priority queue xếp request theo mức ưu tiên."
  },
  {
   "q": "Graceful Degradation là gì?",
   "o": [
    "Tắt bớt các tính năng không quan trọng khi hệ thống quá tải",
    "Dừng toàn bộ hệ thống",
    "Tăng số retry",
    "Mã hóa mạnh hơn"
   ],
   "a": 0,
   "e": "Hệ thống giảm chức năng nhưng vẫn hoạt động."
  },
  {
   "q": "Bulkhead Pattern làm gì?",
   "o": [
    "Ngắt kết nối khi lỗi liên tục",
    "Cô lập tài nguyên cho các phần khác nhau của hệ thống",
    "Thử lại có backoff",
    "Cache response"
   ],
   "a": 1,
   "e": "Một phần lỗi không làm cạn tài nguyên phần khác."
  },
  {
   "q": "@Retryable(value={IOException.class}, maxAttempts=3) thử lại khi nào?",
   "o": [
    "Với mọi exception",
    "Chỉ khi trả về null",
    "Khi method ném IOException, tối đa 3 lần thử",
    "Vô hạn"
   ],
   "a": 2,
   "e": "value chỉ định exception; maxAttempts gồm cả lần gọi đầu."
  },
  {
   "q": "@Recover dùng để làm gì?",
   "o": [
    "Method fallback được gọi sau khi hết số lần retry",
    "Method chạy trước mỗi lần retry",
    "Method hủy retry",
    "Cấu hình delay"
   ],
   "a": 0,
   "e": "Trả về giá trị mặc định sau thất bại."
  },
  {
   "q": "@Backoff(delay = 1000) nghĩa là gì?",
   "o": [
    "Thử lại 1000 lần",
    "Chờ 1 giây giữa các lần thử lại",
    "Timeout 1000 giây",
    "Giảm tốc 1000 request"
   ],
   "a": 1,
   "e": "delay tính bằng ms."
  },
  {
   "q": "Chiến lược versioning nào phổ biến nhất?",
   "o": [
    "Header Versioning",
    "Query Parameter Versioning",
    "URL Versioning (/api/v1/...)",
    "Content Negotiation"
   ],
   "a": 2,
   "e": "URL versioning dễ thấy, dễ cache và route."
  },
  {
   "q": "Chiến lược versioning nào dùng header Accept như application/vnd.company.app-v1+json?",
   "o": [
    "URL Versioning",
    "Query Parameter Versioning",
    "Custom header X-API-Version",
    "Content Negotiation"
   ],
   "a": 3,
   "e": "Phiên bản được mã hóa trong media type."
  },
  {
   "q": "GET /api/users?version=1 là chiến lược nào?",
   "o": [
    "URL Versioning",
    "Query Parameter Versioning (ít dùng)",
    "Header Versioning",
    "Content Negotiation"
   ],
   "a": 1,
   "e": "Phiên bản trong query string."
  }
 ]
};
