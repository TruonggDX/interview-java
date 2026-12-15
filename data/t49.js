window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t49"] = {
 "essays": [
  {
   "q": "NFR (Non-Functional Requirements) là gì? Kể tên các nhóm NFR quan trọng.",
   "a": "NFR là các yêu cầu không liên quan trực tiếp đến chức năng nghiệp vụ nhưng ảnh hưởng đến chất lượng và hiệu suất hệ thống. Các nhóm chính: Performance, Scalability, Availability, Reliability, Security, Maintainability, Observability.",
   "kw": [
    [
     "non-functional",
     "phi chức năng",
     "nfr"
    ],
    [
     "performance",
     "hiệu suất"
    ],
    [
     "scalability",
     "mở rộng"
    ],
    [
     "availability",
     "khả dụng",
     "sẵn sàng"
    ],
    [
     "security",
     "bảo mật"
    ],
    [
     "observability",
     "quan sát"
    ]
   ]
  },
  {
   "q": "Phân biệt Response Time, Throughput và Latency.",
   "a": "Response Time là thời gian phản hồi của API (vd < 200ms cho 95% requests). Throughput là số request xử lý được trong một đơn vị thời gian (vd 10,000 RPS). Latency là độ trễ giữa lúc gửi request và nhận response.",
   "kw": [
    [
     "response time",
     "thời gian phản hồi"
    ],
    [
     "throughput",
     "thông lượng",
     "rps"
    ],
    [
     "latency",
     "độ trễ"
    ],
    [
     "95%",
     "percentile",
     "p95"
    ]
   ]
  },
  {
   "q": "Vertical Scaling khác Horizontal Scaling thế nào? Auto-scaling là gì?",
   "a": "Vertical scaling tăng tài nguyên (CPU, RAM) của một server. Horizontal scaling thêm nhiều server/instance và cần load balancer phân tải; mở rộng gần như vô hạn và tăng high availability. Auto-scaling tự động scale dựa trên metrics như CPU, memory, request count.",
   "kw": [
    [
     "vertical",
     "scale up"
    ],
    [
     "horizontal",
     "scale out"
    ],
    [
     "load balancer",
     "cân bằng tải"
    ],
    [
     "auto-scaling",
     "autoscaling",
     "tự động"
    ],
    [
     "metrics",
     "cpu"
    ]
   ]
  },
  {
   "q": "Uptime 99.9% tương đương bao nhiêu downtime mỗi năm? Fault Tolerance và Disaster Recovery là gì?",
   "a": "99.9% uptime tương đương khoảng 8.76 giờ downtime/năm. Fault Tolerance là khả năng tiếp tục hoạt động khi có lỗi. Disaster Recovery là khả năng phục hồi sau sự cố nghiêm trọng.",
   "kw": [
    [
     "8.76",
     "8,76"
    ],
    [
     "fault tolerance",
     "chịu lỗi"
    ],
    [
     "disaster recovery",
     "phục hồi"
    ],
    [
     "uptime"
    ]
   ]
  },
  {
   "q": "Observability gồm những thành phần nào? Phân biệt chúng.",
   "a": "Observability là khả năng hiểu trạng thái bên trong hệ thống từ dữ liệu đầu ra, dựa trên ba trụ cột: Metrics (chỉ số như CPU, memory, request rate), Logs (ghi lại các sự kiện quan trọng) và Traces (theo dõi một request qua nhiều service - distributed tracing).",
   "kw": [
    [
     "metrics",
     "chỉ số"
    ],
    [
     "log"
    ],
    [
     "trace",
     "tracing"
    ],
    [
     "distributed"
    ]
   ]
  },
  {
   "q": "CCU và Peak CCU là gì? Tại sao quan trọng?",
   "a": "CCU (Concurrent Users) là số người dùng đồng thời truy cập hệ thống tại một thời điểm; Peak CCU là giá trị cao nhất trong một khoảng thời gian (thường lúc sự kiện đặc biệt). Quan trọng cho capacity planning, performance testing và cost optimization (tránh over/under-provisioning).",
   "kw": [
    [
     "concurrent",
     "đồng thời"
    ],
    [
     "peak",
     "cao nhất",
     "đỉnh"
    ],
    [
     "capacity planning",
     "hoạch định"
    ],
    [
     "over-provisioning",
     "under-provisioning",
     "cost"
    ]
   ]
  },
  {
   "q": "Tính tài nguyên cho Peak CCU = 100,000 users, mỗi user 5 requests/phút, mỗi server 1,000 RPS, mỗi request giữ 1 DB connection 50ms.",
   "a": "RPS = 100,000 x 5 / 60 = ~8,333. Số server = 8,333 / 1,000 = ~9, thêm buffer 30% thành ~12 servers. DB connections đồng thời = 8,333 x 0.05s = ~417; với pool 50 mỗi server thì 12 x 50 = 600 connections là đủ.",
   "kw": [
    [
     "8,333",
     "8333"
    ],
    [
     "9 server",
     "~9",
     "9 servers"
    ],
    [
     "30%",
     "buffer"
    ],
    [
     "417"
    ],
    [
     "connection pool",
     "pool"
    ]
   ]
  },
  {
   "q": "Nêu các chiến lược scale hệ thống cho Peak CCU.",
   "a": "Auto-scaling tăng instance khi CCU tăng; Pre-warming khởi động trước instance trước sự kiện lớn; Caching dữ liệu tĩnh để giảm tải DB; CDN phân phối static assets; Rate Limiting giới hạn request mỗi user; Queue-based processing xử lý tác vụ nặng bất đồng bộ.",
   "kw": [
    [
     "auto-scaling",
     "autoscaling"
    ],
    [
     "pre-warm",
     "khởi động trước"
    ],
    [
     "cache",
     "caching"
    ],
    [
     "cdn"
    ],
    [
     "rate limit"
    ],
    [
     "queue",
     "bất đồng bộ"
    ]
   ]
  },
  {
   "q": "Hệ thống đặt vé (Ticketing) có những NFR nào và kiến trúc tổng quan ra sao?",
   "a": "NFR: High Availability 99.99%, Consistency tuyệt đối (không bán trùng ghế), Scalability cho peak (vd 100,000 CCU), Low Latency (< 500ms cho 95% requests), Fairness (người đặt trước ưu tiên). Kiến trúc: User -> CDN -> API Gateway -> Load Balancer -> Booking Service Cluster (auto-scaled) -> Redis (seat lock) + Kafka -> PostgreSQL master-slave -> Payment -> Email/SMS.",
   "kw": [
    [
     "99.99"
    ],
    [
     "consistency",
     "nhất quán"
    ],
    [
     "double booking",
     "trùng ghế"
    ],
    [
     "redis"
    ],
    [
     "kafka",
     "queue"
    ],
    [
     "fairness",
     "ưu tiên"
    ]
   ]
  },
  {
   "q": "Giải thích Pessimistic Locking để chống double booking, ưu và nhược điểm.",
   "a": "Dùng transaction với SELECT ... FOR UPDATE để khóa dòng ghế, kiểm tra còn trống rồi UPDATE và COMMIT. Ưu điểm: đảm bảo consistency tuyệt đối. Nhược điểm: giảm throughput và có thể gây deadlock.",
   "kw": [
    [
     "pessimistic",
     "for update"
    ],
    [
     "lock",
     "khóa"
    ],
    [
     "consistency",
     "nhất quán"
    ],
    [
     "throughput"
    ],
    [
     "deadlock"
    ]
   ]
  },
  {
   "q": "Giải thích Optimistic Locking (version-based) khi đặt ghế.",
   "a": "UPDATE seats SET status='booked', version = version+1 WHERE seat_id=... AND version = 5. Nếu affected_rows = 0 nghĩa là ghế đã bị user khác book (version đã đổi). Ưu điểm: throughput cao hơn; nhược điểm: cần retry logic ở application layer.",
   "kw": [
    [
     "optimistic",
     "version"
    ],
    [
     "affected_rows",
     "affected rows",
     "0"
    ],
    [
     "retry"
    ],
    [
     "throughput"
    ]
   ]
  },
  {
   "q": "Distributed Lock với Redis hoạt động thế nào trong đặt vé?",
   "a": "Acquire lock bằng setIfAbsent (SETNX) với key seat_lock:eventId:seatId và TTL (vd 10 giây). Nếu lấy lock thất bại thì báo ghế đang được người khác đặt. Nếu thành công: kiểm tra ghế trong DB, book ghế, gửi message sang Payment Service qua Kafka, và luôn release lock (delete key) trong finally.",
   "kw": [
    [
     "setifabsent",
     "setnx",
     "set if absent"
    ],
    [
     "ttl",
     "10 giây",
     "expire",
     "timeout"
    ],
    [
     "finally",
     "release"
    ],
    [
     "kafka",
     "payment"
    ],
    [
     "redis"
    ]
   ]
  },
  {
   "q": "Queue-based approach giải quyết bài toán fairness khi đặt vé như thế nào?",
   "a": "Request chọn ghế được đưa vào queue FIFO, worker xử lý tuần tự từng request. Nhờ thứ tự FIFO, người đặt trước được ưu tiên và tránh race condition.",
   "kw": [
    [
     "queue",
     "hàng đợi"
    ],
    [
     "fifo"
    ],
    [
     "worker"
    ],
    [
     "tuần tự",
     "sequential"
    ],
    [
     "fairness",
     "ưu tiên"
    ]
   ]
  },
  {
   "q": "Chiến lược Consistency và Resiliency cho hệ thống đặt vé?",
   "a": "Strong consistency cho việc book ghế (distributed lock hoặc pessimistic lock); eventual consistency cho số ghế còn lại hiển thị trên UI (trễ vài giây). Resiliency: Circuit Breaker khi Payment down, Retry với Exponential Backoff khi DB tạm thời lỗi, Timeout cho external calls (vd 5s), Fallback (lưu vé vào DB và gửi email sau).",
   "kw": [
    [
     "strong consistency"
    ],
    [
     "eventual consistency"
    ],
    [
     "circuit breaker"
    ],
    [
     "retry",
     "backoff"
    ],
    [
     "timeout"
    ],
    [
     "fallback"
    ]
   ]
  },
  {
   "q": "So sánh Pull Model, Push Model và Hybrid khi tạo News Feed.",
   "a": "Pull (fanout-on-read): khi mở feed mới query bài từ tất cả bạn bè; luôn mới nhưng chậm và tốn DB. Push (fanout-on-write): khi đăng bài đẩy vào feed cache của followers; đọc cực nhanh nhưng tốn write (10,000 followers = 10,000 writes). Hybrid (khuyến nghị production): celebrities (>1M followers) dùng Pull, user thường dùng Push; khi đọc merge cache với query real-time của celebrities.",
   "kw": [
    [
     "pull",
     "fanout-on-read"
    ],
    [
     "push",
     "fanout-on-write"
    ],
    [
     "hybrid"
    ],
    [
     "celebrit"
    ],
    [
     "merge",
     "cache"
    ]
   ]
  },
  {
   "q": "Chiến lược database sharding cho mạng xã hội?",
   "a": "User Service shard theo user_id bằng hash: shard_id = hash(user_id) % number_of_shards. Post Service shard theo user_id của người đăng bài; Feed Service shard theo user_id của người xem feed.",
   "kw": [
    [
     "shard"
    ],
    [
     "hash"
    ],
    [
     "user_id"
    ],
    [
     "number_of_shards",
     "% "
    ]
   ]
  },
  {
   "q": "Mạng xã hội áp dụng những resiliency pattern và consistency strategy nào?",
   "a": "Rate Limiting posts/comments mỗi phút; Circuit Breaker để Notification down không chặn đăng bài; Graceful Degradation hiển thị cached feed cũ khi Feed Service quá tải; Bulkhead tách thread pool từng service. Strong consistency cho việc lưu bài viết; eventual consistency cho like/comment count và feed (trễ 1-2 giây).",
   "kw": [
    [
     "rate limit"
    ],
    [
     "circuit breaker"
    ],
    [
     "graceful degradation",
     "cached feed"
    ],
    [
     "bulkhead"
    ],
    [
     "eventual consistency"
    ],
    [
     "strong consistency"
    ]
   ]
  },
  {
   "q": "Cascading Failure là gì và các chiến lược ngăn chặn?",
   "a": "Cascading failure là lỗi ở một service lan sang các service khác, có thể sập toàn hệ thống. Ngăn chặn bằng Circuit Breaker, Bulkhead, Rate Limiting, Timeout Management và Load Shedding (chủ động từ chối request ưu tiên thấp khi quá tải).",
   "kw": [
    [
     "cascading",
     "lan truyền",
     "chuỗi"
    ],
    [
     "circuit breaker"
    ],
    [
     "bulkhead"
    ],
    [
     "rate limit"
    ],
    [
     "timeout"
    ],
    [
     "load shedding"
    ]
   ]
  },
  {
   "q": "Circuit Breaker hoạt động ra sao? Nêu các trạng thái và thư viện.",
   "a": "Ngăn việc gọi tới service đang lỗi. Closed (bình thường) -> Open (service lỗi, ngừng gọi, fail nhanh) -> Half-Open (sau một thời gian thử gọi lại để kiểm tra phục hồi). Thư viện: Resilience4j; Hystrix đã deprecated.",
   "kw": [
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
     "resilience4j"
    ],
    [
     "hystrix"
    ]
   ]
  },
  {
   "q": "Retry with Exponential Backoff là gì? Khi nào dùng?",
   "a": "Tự động retry khi gặp lỗi tạm thời (transient errors), tăng delay giữa các lần retry (1s, 2s, 4s, 8s...) và giới hạn số lần retry (vd 3 lần) để tránh làm quá tải thêm.",
   "kw": [
    [
     "transient",
     "tạm thời"
    ],
    [
     "exponential",
     "tăng dần",
     "1s, 2s, 4s"
    ],
    [
     "giới hạn",
     "max",
     "3 lần"
    ],
    [
     "retry"
    ]
   ]
  },
  {
   "q": "Bulkhead, Timeout, Fallback, Health Check là gì?",
   "a": "Bulkhead cô lập tài nguyên (thread pool, connection pool) cho từng service để một service chậm không kéo cả hệ thống. Timeout tránh thread block vô hạn. Fallback trả response mặc định (vd cached data thay vì lỗi 500). Health Check kiểm tra định kỳ để load balancer loại instance không healthy.",
   "kw": [
    [
     "bulkhead",
     "cô lập"
    ],
    [
     "timeout"
    ],
    [
     "fallback",
     "mặc định"
    ],
    [
     "health check"
    ],
    [
     "load balancer"
    ]
   ]
  },
  {
   "q": "Phân biệt Strong, Eventual, Causal, Read-Your-Writes và Monotonic Reads consistency.",
   "a": "Strong: mọi read thấy dữ liệu mới nhất (banking, booking) nhưng latency cao, availability thấp hơn. Eventual: nhất quán sau một khoảng thời gian (social media, analytics). Causal: giữ thứ tự các operation có quan hệ nhân quả. Read-Your-Writes: user luôn thấy dữ liệu chính mình vừa ghi. Monotonic Reads: lần đọc sau không trả giá trị cũ hơn lần đọc trước.",
   "kw": [
    [
     "strong"
    ],
    [
     "eventual"
    ],
    [
     "causal",
     "nhân quả"
    ],
    [
     "read-your-writes",
     "read your writes"
    ],
    [
     "monotonic"
    ]
   ]
  },
  {
   "q": "Các cách offload user context giữa các service cluster và so sánh ưu nhược điểm.",
   "a": "(1) Centralized Redis session store: đơn giản, nhất quán nhưng có thể bottleneck/latency cross-region. (2) JWT stateless: không cần shared storage, scale tốt nhưng token lớn và khó revoke ngay. (3) Kafka event + local cache: decoupled nhưng eventual consistency. (4) Sticky session: đơn giản nhưng không tối ưu load balancing và cluster down thì phải login lại.",
   "kw": [
    [
     "redis"
    ],
    [
     "jwt",
     "stateless"
    ],
    [
     "kafka",
     "event"
    ],
    [
     "sticky"
    ],
    [
     "revoke",
     "bottleneck",
     "eventual"
    ]
   ]
  },
  {
   "q": "Khuyến nghị tổng hợp cho việc truyền user context giữa cluster?",
   "a": "Authentication dùng JWT (stateless); session data dùng Redis cluster có replication cross-region; real-time updates dùng Kafka kết hợp local cache.",
   "kw": [
    [
     "jwt"
    ],
    [
     "redis",
     "replication"
    ],
    [
     "kafka"
    ],
    [
     "local cache",
     "cache"
    ]
   ]
  },
  {
   "q": "Thiết kế hệ thống thanh toán resilient: Saga và Idempotency dùng thế nào?",
   "a": "Saga (Orchestration hoặc Choreography) quản lý chuỗi giao dịch Tạo Order -> Reserve Inventory -> Payment -> Confirm; bước nào lỗi thì chạy compensating transactions để rollback (hoàn kho, hủy order). Idempotency: client gửi Idempotency-Key duy nhất, server lưu key + kết quả (vd Redis); nhận key đã có thì trả kết quả cũ, tránh trừ tiền hai lần khi client retry do timeout.",
   "kw": [
    [
     "saga"
    ],
    [
     "compensating",
     "bù trừ",
     "rollback"
    ],
    [
     "idempotency",
     "idempotent"
    ],
    [
     "idempotency-key",
     "key"
    ],
    [
     "redis"
    ]
   ]
  },
  {
   "q": "Outbox Pattern giải quyết vấn đề gì và hoạt động ra sao?",
   "a": "Đảm bảo nhất quán giữa cập nhật DB và publish event. Lưu Payment và PaymentEvent vào DB trong cùng một local transaction; một Outbox Processor riêng quét bảng outbox và publish sang Kafka/RabbitMQ. Event không bao giờ bị mất dù broker tạm thời không khả dụng.",
   "kw": [
    [
     "outbox"
    ],
    [
     "local transaction",
     "cùng một transaction",
     "cùng transaction"
    ],
    [
     "processor",
     "quét"
    ],
    [
     "kafka",
     "rabbitmq",
     "broker"
    ],
    [
     "không mất",
     "bị mất",
     "at-least-once",
     "không bị mất"
    ]
   ]
  },
  {
   "q": "Xử lý Eventual Consistency và Circuit Breaker cho Bank API trong hệ thống thanh toán?",
   "a": "Bọc lời gọi Bank API bằng Circuit Breaker (Resilience4j); khi API lỗi liên tục, circuit mở, request fail-fast và chuyển tới fallback (lưu giao dịch vào queue xử lý sau hoặc trả PENDING). Reconciliation Service chạy định kỳ (vd 5 phút) query các giao dịch PENDING quá lâu, gọi Bank API kiểm tra trạng thái thực tế và cập nhật lại.",
   "kw": [
    [
     "circuit breaker"
    ],
    [
     "fail-fast",
     "fail fast"
    ],
    [
     "fallback",
     "pending"
    ],
    [
     "reconciliation",
     "đối soát"
    ],
    [
     "định kỳ",
     "5 phút",
     "scheduled"
    ]
   ]
  },
  {
   "q": "API response time 10 giây dù DB query < 100ms: các nguyên nhân có thể?",
   "a": "Connection Pool Starvation (pool cạn, request xếp hàng); Thread Pool Exhaustion (thread Tomcat bị block chờ I/O); Memory pressure (Full GC pause); Lock Contention (synchronized làm tuần tự hóa request); Downstream service latency (không timeout hoặc timeout quá dài).",
   "kw": [
    [
     "connection pool",
     "pool starvation"
    ],
    [
     "thread pool"
    ],
    [
     "gc",
     "memory"
    ],
    [
     "lock contention",
     "synchronized"
    ],
    [
     "downstream",
     "timeout"
    ]
   ]
  },
  {
   "q": "Thiết kế giải pháp cho 100,000 WebSocket connections đồng thời.",
   "a": "Dùng Spring WebFlux + Reactor Netty (non-blocking) thay vì Tomcat; dùng external message broker (RabbitMQ qua STOMP broker relay hoặc Redis Pub/Sub) để phân phối message giữa instance; heartbeat để đóng connection chết; Protobuf thay JSON; shard connection qua load balancer sticky (IP hash/cookie); offload broadcast nặng sang worker riêng.",
   "kw": [
    [
     "webflux",
     "reactor netty",
     "netty"
    ],
    [
     "broker",
     "rabbitmq",
     "redis pub/sub"
    ],
    [
     "heartbeat"
    ],
    [
     "protobuf",
     "protocol buffers"
    ],
    [
     "sticky",
     "shard"
    ]
   ]
  },
  {
   "q": "Ước tính bộ nhớ cho 100,000 WebSocket connections?",
   "a": "Mỗi connection cần buffer ~64KB: 100,000 x 64KB = ~6.4 GB tối thiểu. Thêm ~30% overhead cho Java objects/heap thì cần ~8-9 GB. Khuyến nghị máy ít nhất 16 GB RAM với G1GC.",
   "kw": [
    [
     "64kb",
     "64 kb"
    ],
    [
     "6.4"
    ],
    [
     "30%",
     "overhead"
    ],
    [
     "8-9",
     "8 - 9"
    ],
    [
     "16 gb",
     "g1gc",
     "g1"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Non-Functional Requirements là gì?",
   "o": [
    "Yêu cầu về chất lượng và hiệu suất hệ thống, không phải chức năng nghiệp vụ trực tiếp",
    "Yêu cầu mô tả các use case nghiệp vụ chính của người dùng",
    "Yêu cầu về giao diện UI/UX của ứng dụng",
    "Yêu cầu về quy trình quản lý dự án và deadline"
   ],
   "a": 0,
   "e": "NFR ảnh hưởng đến chất lượng, hiệu suất (performance, scalability, availability, security...)."
  },
  {
   "q": "Response time '< 200ms cho 95% requests' thuộc nhóm NFR nào?",
   "o": [
    "Security",
    "Performance",
    "Maintainability",
    "Compliance"
   ],
   "a": 1,
   "e": "Response Time là chỉ số hiệu suất."
  },
  {
   "q": "Throughput là gì?",
   "o": [
    "Độ trễ giữa request và response",
    "Tỷ lệ thời gian hệ thống hoạt động",
    "Số request có thể xử lý trong một đơn vị thời gian",
    "Tỷ lệ lỗi chấp nhận được"
   ],
   "a": 2,
   "e": "Vd 10,000 RPS. Độ trễ là latency, tỷ lệ uptime là availability."
  },
  {
   "q": "Uptime 99.9% tương đương khoảng bao nhiêu downtime mỗi năm?",
   "o": [
    "~87.6 giờ",
    "~52 phút",
    "~3.65 ngày",
    "~8.76 giờ"
   ],
   "a": 3,
   "e": "0.1% x 8760 giờ = 8.76 giờ."
  },
  {
   "q": "Horizontal Scaling là gì?",
   "o": [
    "Thêm nhiều server/instance để phân tán tải",
    "Tăng CPU/RAM cho một server",
    "Nén dữ liệu để tiết kiệm bộ nhớ",
    "Chia database thành nhiều bảng nhỏ"
   ],
   "a": 0,
   "e": "Vertical scaling mới là tăng tài nguyên một máy."
  },
  {
   "q": "Ba trụ cột của Observability là gì?",
   "o": [
    "CPU, RAM, Disk",
    "Metrics, Logs, Traces",
    "Unit, Integration, E2E",
    "Availability, Reliability, Security"
   ],
   "a": 1,
   "e": "Metrics (chỉ số), Logs (sự kiện), Traces (theo dõi request qua services)."
  },
  {
   "q": "Phát biểu nào về Compliance trong Security NFR là đúng?",
   "o": [
    "Là việc mã hóa dữ liệu at-rest",
    "Là việc giám sát log hệ thống",
    "Là việc tuân thủ các tiêu chuẩn như GDPR, PCI-DSS",
    "Là việc tự động scale theo metrics"
   ],
   "a": 2,
   "e": "Compliance = tuân thủ chuẩn pháp lý/ngành; mã hóa là Data Encryption."
  },
  {
   "q": "Peak CCU là gì?",
   "o": [
    "Số request trung bình mỗi giây",
    "Tổng số user đã đăng ký",
    "Số connection DB tối đa của hệ thống",
    "Số người dùng đồng thời cao nhất trong một khoảng thời gian"
   ],
   "a": 3,
   "e": "Thường xảy ra trong các sự kiện đặc biệt."
  },
  {
   "q": "Peak CCU = 100,000, mỗi user 5 requests/phút. RPS xấp xỉ bao nhiêu?",
   "o": [
    "~8,333",
    "~500,000",
    "~1,667",
    "~83,333"
   ],
   "a": 0,
   "e": "100,000 x 5 / 60 = ~8,333 RPS."
  },
  {
   "q": "Với ~8,333 RPS, mỗi server xử lý 1,000 RPS, buffer 30%. Cần khoảng bao nhiêu server?",
   "o": [
    "~9",
    "~12",
    "~17",
    "~30"
   ],
   "a": 1,
   "e": "8,333/1,000 = ~9; x1.3 = ~12."
  },
  {
   "q": "Mỗi request giữ 1 DB connection 50ms, 8,333 RPS. Số connection đồng thời xấp xỉ?",
   "o": [
    "~8,333",
    "~50",
    "~417",
    "~1,000"
   ],
   "a": 2,
   "e": "8,333 x 0.05 = ~417."
  },
  {
   "q": "Pre-warming trong chiến lược scale cho Peak CCU nghĩa là gì?",
   "o": [
    "Làm nóng cache bằng cách xóa dữ liệu cũ",
    "Giảm số request bằng rate limiting",
    "Nén static assets trước khi đưa lên CDN",
    "Khởi động trước các instance trước sự kiện lớn"
   ],
   "a": 3,
   "e": "Tránh độ trễ khởi động khi tải tăng đột biến."
  },
  {
   "q": "Hệ thống đặt vé yêu cầu tuyệt đối điều gì về consistency?",
   "o": [
    "Không được bán trùng ghế",
    "Mọi dữ liệu hiển thị phải realtime tuyệt đối",
    "Cho phép bán dư để bù hủy vé",
    "Chỉ cần eventual consistency cho việc book ghế"
   ],
   "a": 0,
   "e": "Book ghế cần strong consistency."
  },
  {
   "q": "Trong kiến trúc đặt vé của tài liệu, thành phần nào dùng để lock ghế?",
   "o": [
    "CDN",
    "Redis (Seat Lock)",
    "Email/SMS Service",
    "API Gateway"
   ],
   "a": 1,
   "e": "Redis lưu lock với TTL để tránh double booking."
  },
  {
   "q": "Pessimistic Locking dùng câu lệnh SQL nào để khóa dòng ghế?",
   "o": [
    "SELECT ... WITH NOLOCK",
    "UPDATE ... SET lock = 1 WITHOUT COMMIT",
    "SELECT ... FOR UPDATE",
    "LOCK TABLE ... READ ONLY"
   ],
   "a": 2,
   "e": "FOR UPDATE khóa dòng đến hết transaction."
  },
  {
   "q": "Nhược điểm chính của Pessimistic Locking là gì?",
   "o": [
    "Không đảm bảo consistency",
    "Cần retry logic ở application",
    "Chỉ dùng được với NoSQL",
    "Giảm throughput và có thể gây deadlock"
   ],
   "a": 3,
   "e": "Ưu điểm là consistency tuyệt đối."
  },
  {
   "q": "Trong Optimistic Locking, khi UPDATE ... WHERE version = 5 trả về affected_rows = 0 thì có nghĩa là gì?",
   "o": [
    "Ghế đã bị user khác book/version đã đổi",
    "Update thành công",
    "DB bị mất kết nối",
    "Ghế bị khóa bởi transaction khác"
   ],
   "a": 0,
   "e": "Application cần retry hoặc báo lỗi."
  },
  {
   "q": "Nhược điểm của Optimistic Locking là gì?",
   "o": [
    "Gây deadlock thường xuyên",
    "Cần retry logic ở application layer",
    "Throughput thấp hơn pessimistic",
    "Không thể dùng với SQL"
   ],
   "a": 1,
   "e": "Ưu điểm là throughput cao hơn."
  },
  {
   "q": "Tài liệu khuyến nghị giải pháp nào để chống double booking?",
   "o": [
    "Pessimistic Locking ở DB",
    "Chỉ dùng Queue-based",
    "Distributed Lock với Redis",
    "Không dùng lock mà chỉ retry"
   ],
   "a": 2,
   "e": "Giải pháp 3: Distributed Lock với Redis."
  },
  {
   "q": "Đoạn code redisTemplate.opsForValue().setIfAbsent(lockKey, userId, 10, SECONDS) làm gì?",
   "o": [
    "Luôn ghi đè key và không có hạn",
    "Xóa key sau 10 giây nếu tồn tại",
    "Đọc giá trị key trong 10 giây",
    "Chỉ set key nếu chưa tồn tại, kèm TTL 10 giây"
   ],
   "a": 3,
   "e": "Tương đương SETNX + expire, dùng làm lock."
  },
  {
   "q": "Vì sao phải release lock trong khối finally?",
   "o": [
    "Đảm bảo lock được giải phóng kể cả khi xảy ra exception",
    "Để tăng tốc truy vấn DB",
    "Vì Redis tự xóa key khi gặp finally",
    "Để tránh dùng TTL"
   ],
   "a": 0,
   "e": "Nếu không, ghế bị kẹt đến khi TTL hết."
  },
  {
   "q": "Mục đích của TTL khi acquire lock trên Redis là gì?",
   "o": [
    "Tăng dung lượng bộ nhớ Redis",
    "Tránh lock bị giữ vĩnh viễn nếu process crash",
    "Mã hóa lock key",
    "Đồng bộ lock giữa nhiều DB"
   ],
   "a": 1,
   "e": "Lock tự hết hạn khi holder chết."
  },
  {
   "q": "Queue-based approach giúp đảm bảo điều gì?",
   "o": [
    "Không bao giờ phải dùng lock",
    "Giảm latency xuống 0",
    "Fairness: người đặt trước được ưu tiên theo FIFO",
    "Cho phép nhiều worker book cùng ghế"
   ],
   "a": 2,
   "e": "Worker xử lý tuần tự từng request."
  },
  {
   "q": "Trong hệ thống đặt vé, phần nào dùng Eventual Consistency?",
   "o": [
    "Việc book ghế",
    "Việc ghi nhận thanh toán",
    "Việc kiểm tra ghế trống trong lock",
    "Số ghế còn lại hiển thị trên UI"
   ],
   "a": 3,
   "e": "UI có thể chậm vài giây; book ghế dùng strong consistency."
  },
  {
   "q": "Khi Email Service down, resiliency pattern nào được dùng trong ticketing?",
   "o": [
    "Fallback: lưu vé vào DB và gửi sau",
    "Dừng toàn bộ hệ thống",
    "Bỏ qua việc gửi vé vĩnh viễn",
    "Chuyển sang pessimistic lock"
   ],
   "a": 0,
   "e": "Fallback cung cấp phương án thay thế."
  },
  {
   "q": "Pull Model (fanout-on-read) có nhược điểm gì?",
   "o": [
    "Dữ liệu không bao giờ mới",
    "Chậm và tốn DB nếu user có nhiều bạn bè",
    "Tốn write khi người đăng có nhiều followers",
    "Không thể dùng cache"
   ],
   "a": 1,
   "e": "Ưu điểm là dữ liệu luôn mới nhất."
  },
  {
   "q": "Push Model (fanout-on-write) có nhược điểm gì?",
   "o": [
    "Đọc feed rất chậm",
    "Dữ liệu luôn cũ",
    "Tốn tài nguyên khi write (10,000 followers = 10,000 writes)",
    "Không cần cache"
   ],
   "a": 2,
   "e": "Đổi lại, đọc từ cache cực nhanh."
  },
  {
   "q": "Giải pháp Hybrid cho News Feed áp dụng thế nào?",
   "o": [
    "Celebrities dùng Push, user thường dùng Pull",
    "Tất cả dùng Pull",
    "Tất cả dùng Push",
    "Celebrities (>1M followers) dùng Pull, user thường dùng Push"
   ],
   "a": 3,
   "e": "Merge kết quả cache (push) với query real-time từ celebrities (pull)."
  },
  {
   "q": "Công thức chọn shard theo user_id trong tài liệu là gì?",
   "o": [
    "shard_id = hash(user_id) % number_of_shards",
    "shard_id = user_id * number_of_shards",
    "shard_id = random() % number_of_shards",
    "shard_id = time() / user_id"
   ],
   "a": 0,
   "e": "Hash-based sharding."
  },
  {
   "q": "Feed Service được shard theo khóa nào?",
   "o": [
    "user_id của người đăng bài",
    "user_id của người xem feed",
    "post_id",
    "region của server"
   ],
   "a": 1,
   "e": "Post Service shard theo user_id người đăng."
  },
  {
   "q": "Graceful Degradation khi Feed Service quá tải là gì?",
   "o": [
    "Tắt hoàn toàn tính năng feed",
    "Tăng timeout vô hạn",
    "Hiển thị cached feed cũ thay vì trả lỗi",
    "Chuyển toàn bộ user sang pull model"
   ],
   "a": 2,
   "e": "Giảm chất lượng nhưng vẫn phục vụ được."
  },
  {
   "q": "Mục đích của Bulkhead Pattern là gì?",
   "o": [
    "Giới hạn số request từ mỗi client",
    "Tự động retry khi lỗi",
    "Mã hóa dữ liệu giữa các service",
    "Cô lập tài nguyên (thread pool) để một service chậm không làm sập cả hệ thống"
   ],
   "a": 3,
   "e": "Tên gọi lấy từ vách ngăn trên tàu thủy."
  },
  {
   "q": "Load Shedding là gì?",
   "o": [
    "Chủ động từ chối request ưu tiên thấp khi hệ thống quá tải",
    "Phân phối request đều cho các instance",
    "Cache toàn bộ response",
    "Tăng số thread cho Tomcat"
   ],
   "a": 0,
   "e": "Bảo vệ tài nguyên cốt lõi."
  },
  {
   "q": "Thứ tự trạng thái Circuit Breaker đúng là gì?",
   "o": [
    "Open -> Closed -> Half-Open",
    "Closed -> Open -> Half-Open",
    "Half-Open -> Closed -> Open",
    "Closed -> Half-Open -> Locked"
   ],
   "a": 1,
   "e": "Closed bình thường; Open ngừng gọi; Half-Open thử lại."
  },
  {
   "q": "Thư viện nào bị đánh dấu deprecated trong nhóm Circuit Breaker?",
   "o": [
    "Resilience4j",
    "Spring Cloud Gateway",
    "Hystrix",
    "Micrometer"
   ],
   "a": 2,
   "e": "Resilience4j là thư viện được khuyến nghị."
  },
  {
   "q": "Chuỗi delay trong Exponential Backoff thường là gì?",
   "o": [
    "1s, 1s, 1s, 1s...",
    "1s, 3s, 5s, 7s...",
    "8s, 4s, 2s, 1s...",
    "1s, 2s, 4s, 8s..."
   ],
   "a": 3,
   "e": "Delay tăng gấp đôi sau mỗi lần retry."
  },
  {
   "q": "Retry with backoff nên áp dụng cho loại lỗi nào?",
   "o": [
    "Lỗi tạm thời (transient errors)",
    "Lỗi validation dữ liệu đầu vào",
    "Lỗi logic nghiệp vụ vĩnh viễn",
    "Lỗi 400 Bad Request"
   ],
   "a": 0,
   "e": "Retry lỗi vĩnh viễn là vô ích."
  },
  {
   "q": "Strong Consistency có trade-off gì theo CAP theorem?",
   "o": [
    "Có thể đọc dữ liệu cũ",
    "Latency cao hơn và availability thấp hơn",
    "Không thể dùng cho banking",
    "Luôn có availability 100%"
   ],
   "a": 1,
   "e": "Strong consistency đánh đổi availability/latency."
  },
  {
   "q": "Use case phù hợp với Eventual Consistency là gì?",
   "o": [
    "Banking",
    "Booking ghế",
    "Social media, analytics",
    "Chuyển tiền"
   ],
   "a": 2,
   "e": "Chấp nhận đọc dữ liệu cũ trong thời gian ngắn."
  },
  {
   "q": "Read-Your-Writes Consistency đảm bảo điều gì?",
   "o": [
    "Mọi user thấy cùng dữ liệu tức thời",
    "Các lần đọc không bao giờ trả giá trị cũ hơn",
    "Thứ tự toàn cục của mọi operation",
    "User luôn thấy dữ liệu mà chính họ vừa ghi"
   ],
   "a": 3,
   "e": "Ví dụ: đăng bài xong phải thấy ngay bài của mình."
  },
  {
   "q": "Monotonic Reads đảm bảo gì?",
   "o": [
    "Các lần đọc sau không trả giá trị cũ hơn lần đọc trước",
    "User thấy dữ liệu vừa ghi",
    "Mọi read đều mới nhất",
    "Thứ tự nhân quả giữa các operation"
   ],
   "a": 0,
   "e": "Tránh hiện tượng dữ liệu 'đi lùi'."
  },
  {
   "q": "Nhược điểm của JWT stateless khi truyền context giữa cluster?",
   "o": [
    "Cần shared Redis",
    "Token có thể lớn và không revoke ngay lập tức được",
    "Cần sticky session",
    "Phải đồng bộ qua Kafka"
   ],
   "a": 1,
   "e": "Ưu điểm: không cần shared storage."
  },
  {
   "q": "Nhược điểm của Sticky Session là gì?",
   "o": [
    "Phức tạp, cần Kafka",
    "Dữ liệu luôn eventual",
    "Không tận dụng load balancing tối ưu; cluster down thì user phải login lại",
    "Token quá lớn"
   ],
   "a": 2,
   "e": "Ưu điểm là đơn giản."
  },
  {
   "q": "Khuyến nghị của tài liệu cho authentication khi truyền context?",
   "o": [
    "Sticky session",
    "Kafka + local cache",
    "Lưu trong biến static",
    "JWT (stateless)"
   ],
   "a": 3,
   "e": "Session data dùng Redis cross-region; real-time dùng Kafka."
  },
  {
   "q": "Trong Saga, compensating transaction dùng để làm gì?",
   "o": [
    "Rollback logic các bước đã thực hiện khi một bước sau thất bại",
    "Tăng tốc bước kế tiếp",
    "Mã hóa giao dịch",
    "Sao chép dữ liệu sang replica"
   ],
   "a": 0,
   "e": "Vd thanh toán lỗi thì hoàn kho, hủy order."
  },
  {
   "q": "Idempotency-Key giúp ngăn chặn điều gì?",
   "o": [
    "Tấn công SQL injection",
    "Trừ tiền hai lần khi client retry do timeout",
    "Deadlock ở DB",
    "Mất message ở Kafka"
   ],
   "a": 1,
   "e": "Server trả kết quả đã lưu nếu key đã tồn tại."
  },
  {
   "q": "Outbox Pattern đảm bảo điều gì?",
   "o": [
    "Giao dịch phân tán 2PC",
    "Mã hóa event",
    "Update DB và publish event nhất quán, event không bị mất khi broker tạm down",
    "Loại bỏ nhu cầu message broker"
   ],
   "a": 2,
   "e": "Event lưu cùng local transaction rồi processor publish sau."
  },
  {
   "q": "Khi circuit breaker của Bank API mở, hệ thống thanh toán nên làm gì?",
   "o": [
    "Retry vô hạn tới bank",
    "Xóa giao dịch",
    "Tắt Payment Service",
    "Fail-fast và chuyển tới fallback như queue hoặc trạng thái PENDING"
   ],
   "a": 3,
   "e": "Reconciliation Service sẽ đối soát sau."
  },
  {
   "q": "Reconciliation Service làm gì?",
   "o": [
    "Định kỳ kiểm tra giao dịch PENDING quá lâu với Bank API và cập nhật trạng thái thực",
    "Mã hóa dữ liệu thẻ",
    "Cân bằng tải cho API Gateway",
    "Tạo Idempotency-Key"
   ],
   "a": 0,
   "e": "Xử lý eventual consistency giữa hệ thống và bank."
  },
  {
   "q": "API chậm 10 giây dù DB query < 100ms, nguyên nhân nào sau đây KHÔNG hợp lý theo tài liệu?",
   "o": [
    "Connection pool starvation",
    "Câu SQL thiếu index làm query DB mất vài giây",
    "Thread pool exhaustion",
    "Full GC pause"
   ],
   "a": 1,
   "e": "Giả thiết đã nói DB query nhanh; nghẽn nằm ở pool, thread, GC, lock hoặc downstream."
  },
  {
   "q": "Thread Pool Exhaustion thường do đâu?",
   "o": [
    "Quá nhiều CPU rảnh",
    "Cache hit rate quá cao",
    "Các thread bị block chờ I/O như API ngoài, file system",
    "Dùng CDN"
   ],
   "a": 2,
   "e": "Giải pháp: tách thread pool, xử lý async."
  },
  {
   "q": "Công nghệ nào được đề xuất thay Tomcat cho 100,000 WebSocket connections?",
   "o": [
    "Spring MVC với Tomcat tăng thread",
    "JSP servlet",
    "Apache CGI",
    "Spring WebFlux với Reactor Netty"
   ],
   "a": 3,
   "e": "Xử lý I/O bất đồng bộ non-blocking hiệu quả hơn."
  },
  {
   "q": "100,000 WebSocket connections x 64KB buffer cho kết quả khoảng?",
   "o": [
    "~6.4 GB",
    "~640 MB",
    "~64 GB",
    "~6.4 TB"
   ],
   "a": 0,
   "e": "Thêm 30% overhead thành ~8-9 GB; khuyến nghị 16 GB RAM với G1GC."
  },
  {
   "q": "Vai trò của heartbeat trong hệ thống WebSocket lớn?",
   "o": [
    "Mã hóa payload",
    "Phát hiện và đóng connection chết để giải phóng tài nguyên",
    "Phân phối message giữa instance",
    "Giảm kích thước payload"
   ],
   "a": 1,
   "e": "Giúp tránh rò rỉ connection."
  }
 ]
};
