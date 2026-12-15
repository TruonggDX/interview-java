window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t56"] = {
 "essays": [
  {
   "q": "Phân biệt Latency và Throughput. Đo lường thế nào?",
   "a": "Latency là độ trễ xử lý của một request (ms), mục tiêu thường là P95/P99 thấp và ổn định. Throughput là số request xử lý trên đơn vị thời gian (req/s), mục tiêu là tối đa hóa mà vẫn giữ SLA latency. Đo bằng APM (New Relic/Datadog), Prometheus histogram (P50/P95/P99), access log nginx, load test (k6/JMeter).",
   "kw": [
    [
     "latency",
     "độ trễ",
     "do tre"
    ],
    [
     "throughput"
    ],
    [
     "p95",
     "p99",
     "percentile"
    ],
    [
     "load test",
     "k6",
     "jmeter",
     "apm",
     "prometheus"
    ]
   ]
  },
  {
   "q": "Cách xác định bottleneck là CPU, I/O, GC hay Database?",
   "a": "Dùng công cụ OS (top, htop, iostat, vmstat, pidstat) để phân biệt CPU-bound và IO-bound; công cụ Java (JFR, async-profiler, VisualVM); công cụ DB (EXPLAIN ANALYZE, slow query log, pg_stat_statements). Quy trình đi từ ngoài vào trong (LB/nginx → app → cache → DB) và loại trừ dần.",
   "kw": [
    [
     "cpu",
     "io",
     "i/o"
    ],
    [
     "jfr",
     "async-profiler",
     "visualvm",
     "profiler"
    ],
    [
     "explain",
     "slow query"
    ],
    [
     "loại trừ",
     "loai tru",
     "từ ngoài vào trong",
     "tu ngoai vao trong"
    ]
   ]
  },
  {
   "q": "Cấu hình connection pool HikariCP như thế nào?",
   "a": "Connection pool tái sử dụng kết nối, tránh tạo/đóng kết nối tốn kém và kiểm soát số kết nối tối đa. maximumPoolSize tham khảo khoảng CPU core x 2 đến x 4 cho workload I/O nặng và phải đo để chỉnh. Các tham số: minimum-idle, idle-timeout, max-lifetime (nhỏ hơn timeout của DB/proxy), connection-timeout.",
   "kw": [
    [
     "hikari",
     "connection pool"
    ],
    [
     "maximum-pool-size",
     "maximumpoolsize",
     "pool size"
    ],
    [
     "max-lifetime",
     "maxlifetime",
     "idle-timeout",
     "connection-timeout"
    ],
    [
     "tái sử dụng",
     "tai su dung",
     "reuse"
    ]
   ]
  },
  {
   "q": "N+1 queries là gì và khắc phục thế nào trong JPA/Hibernate?",
   "a": "N+1 là một truy vấn chính rồi thêm N truy vấn phụ cho từng bản ghi con. Khắc phục: fetch join (join fetch), @BatchSize hoặc hibernate.default_batch_fetch_size, hoặc EntityGraph để kiểm soát fetch.",
   "kw": [
    [
     "n+1"
    ],
    [
     "fetch join",
     "join fetch"
    ],
    [
     "batchsize",
     "batch_fetch_size",
     "default_batch_fetch_size"
    ],
    [
     "entitygraph"
    ]
   ]
  },
  {
   "q": "Khi nào nên tạo index và composite index cần lưu ý gì?",
   "a": "Tạo index cho cột thường dùng để lọc, join, sort; tránh index trên cột low selectivity (nhiều giá trị lặp). Với composite index thứ tự cột quan trọng (quy tắc leftmost prefix): từ độ chọn lọc cao đến thấp hoặc theo điều kiện truy vấn phổ biến. Dùng EXPLAIN/EXPLAIN ANALYZE để kiểm tra.",
   "kw": [
    [
     "index"
    ],
    [
     "selectivity",
     "chọn lọc",
     "chon loc"
    ],
    [
     "composite",
     "thứ tự cột",
     "thu tu cot"
    ],
    [
     "explain"
    ]
   ]
  },
  {
   "q": "OFFSET/LIMIT và Keyset Pagination khác nhau thế nào?",
   "a": "OFFSET lớn làm chậm vì DB vẫn phải duyệt và bỏ qua nhiều hàng. Keyset (seek) pagination dùng con trỏ là giá trị key cuối của trang trước, ví dụ WHERE (created_at, id) < (:last, :lastId) ORDER BY ... LIMIT 20, nên hiệu năng ổn định với dữ liệu lớn.",
   "kw": [
    [
     "offset"
    ],
    [
     "keyset",
     "seek",
     "con trỏ",
     "con tro",
     "cursor"
    ],
    [
     "skip",
     "bỏ qua",
     "bo qua"
    ],
    [
     "limit"
    ]
   ]
  },
  {
   "q": "Mô tả các chiến lược caching: cache-aside, read/write-through, write-behind.",
   "a": "Cache-aside (phổ biến): app đọc cache, miss thì đọc DB rồi set cache. Read-through/Write-through: cache layer nói chuyện với DB, đơn giản hóa app nhưng tăng coupling. Write-behind: ghi vào cache ngay, đẩy xuống DB bất đồng bộ. Spring dùng @Cacheable và @CacheEvict.",
   "kw": [
    [
     "cache-aside",
     "cache aside"
    ],
    [
     "read-through",
     "write-through"
    ],
    [
     "write-behind"
    ],
    [
     "@cacheable",
     "cacheable"
    ],
    [
     "@cacheevict",
     "cacheevict"
    ]
   ]
  },
  {
   "q": "Cache stampede là gì và giảm thiểu thế nào?",
   "a": "Stampede (thundering herd) là nhiều request cùng lúc miss cache và dồn tải vào DB. Giảm thiểu bằng jitter cho TTL để tránh hết hạn đồng loạt, soft TTL + background refresh, và lock/mutex khi rebuild cache (một request rebuild, các request khác chờ ngắn hoặc dùng fallback).",
   "kw": [
    [
     "stampede",
     "thundering herd"
    ],
    [
     "jitter",
     "randomized"
    ],
    [
     "lock",
     "mutex",
     "setnx"
    ],
    [
     "background refresh",
     "soft ttl"
    ],
    [
     "ttl"
    ]
   ]
  },
  {
   "q": "So sánh các GC chính của JVM và cách đặt heap.",
   "a": "G1GC (mặc định từ Java 9+, nên có từ Java 11/17/21) cân bằng, pause predictable. ZGC/Shenandoah có độ trễ cực thấp, phù hợp latency-sensitive. Parallel GC cho throughput cao nhưng pause dài hơn. Nên đặt -Xms = -Xmx để tránh resize heap, vd -Xms4g -Xmx4g.",
   "kw": [
    [
     "g1",
     "g1gc"
    ],
    [
     "zgc",
     "shenandoah"
    ],
    [
     "parallel"
    ],
    [
     "-xms",
     "-xmx",
     "heap"
    ],
    [
     "pause"
    ]
   ]
  },
  {
   "q": "Phân tích GC log để nhận biết triệu chứng nào?",
   "a": "Pause lâu (P99 vượt SLA) thì tăng heap, hạ MaxGCPauseMillis, xem allocation rate và đối tượng sống lâu. GC liên tục thường do leak, heap quá nhỏ hoặc cấp phát quá nhiều. Công cụ: GCeasy.io, JClarity Censum, JFR, GChisto; bật log bằng -Xlog:gc*.",
   "kw": [
    [
     "pause"
    ],
    [
     "maxgcpausemillis",
     "heap"
    ],
    [
     "allocation",
     "leak"
    ],
    [
     "gceasy",
     "censum",
     "jfr",
     "-xlog"
    ]
   ]
  },
  {
   "q": "Memory leak trong Java: nguyên nhân, phát hiện và khắc phục?",
   "a": "Nguyên nhân phổ biến: static collection, ThreadLocal quên remove(), listener không deregister, cache không có eviction, giữ reference không cần. Phát hiện bằng heap dump (jcmd/jmap) và phân tích bằng Eclipse MAT, VisualVM, JFR. Khắc phục: giải phóng reference, gọi TL.remove() trong finally (quan trọng với thread pool), thêm eviction cho cache.",
   "kw": [
    [
     "static"
    ],
    [
     "threadlocal",
     "remove"
    ],
    [
     "heap dump",
     "jmap",
     "jcmd"
    ],
    [
     "mat",
     "visualvm",
     "jfr"
    ],
    [
     "eviction",
     "listener"
    ]
   ]
  },
  {
   "q": "Cách tính kích thước thread pool và dùng CompletableFuture?",
   "a": "Công thức tham khảo N_threads ≈ N_cpu x U_cpu x (1 + W/C) với W/C là tỉ lệ thời gian chờ trên tính toán; luôn đo để hiệu chỉnh. CompletableFuture.supplyAsync(task, executor) chạy các tác vụ I/O song song, rồi thenCombine để ghép kết quả và join() để lấy.",
   "kw": [
    [
     "n_cpu",
     "cpu"
    ],
    [
     "w/c",
     "wait",
     "chờ",
     "cho"
    ],
    [
     "completablefuture",
     "supplyasync"
    ],
    [
     "thencombine",
     "join",
     "song song"
    ],
    [
     "executor",
     "thread pool"
    ]
   ]
  },
  {
   "q": "Có những cách nào tối ưu HTTP?",
   "a": "Client tái sử dụng TCP/TLS (keep-alive), bật nén gzip/br, dùng HTTP/2 multiplexing và connection pool (vd OkHttp ConnectionPool). Phía server nginx cấu hình keepalive_timeout, gzip on và HTTP/2.",
   "kw": [
    [
     "keep-alive",
     "keepalive"
    ],
    [
     "gzip",
     "br",
     "nén",
     "nen",
     "compression"
    ],
    [
     "http/2",
     "multiplex"
    ],
    [
     "connection pool",
     "connectionpool"
    ]
   ]
  },
  {
   "q": "JSON và Protobuf khác nhau thế nào, và tinh chỉnh Jackson ra sao?",
   "a": "JSON linh hoạt, dễ debug nhưng nặng. Protobuf/Avro nhỏ, nhanh, schema-based, tốt cho giao tiếp inter-service. Jackson có thể disable WRITE_DATES_AS_TIMESTAMPS, disable FAIL_ON_UNKNOWN_PROPERTIES, và setSerializationInclusion(NON_NULL) để giảm kích thước payload.",
   "kw": [
    [
     "json"
    ],
    [
     "protobuf",
     "avro"
    ],
    [
     "schema"
    ],
    [
     "fail_on_unknown_properties",
     "non_null",
     "jackson"
    ]
   ]
  },
  {
   "q": "Quan trắc hiệu năng với Micrometer/Prometheus gồm những gì?",
   "a": "Các loại metric: Counter, Gauge, Timer, Histogram (phục vụ SLA/SLO). Micrometer thu thập metric, Prometheus lưu trữ và Grafana hiển thị. Ví dụ Timer.builder(...).publishPercentileHistogram().publishPercentiles(0.5, 0.95, 0.99).register(registry).",
   "kw": [
    [
     "counter",
     "gauge",
     "timer",
     "histogram"
    ],
    [
     "micrometer"
    ],
    [
     "prometheus"
    ],
    [
     "grafana"
    ],
    [
     "percentile"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Latency được định nghĩa là gì?",
   "o": [
    "Thời gian xử lý của một request",
    "Số request xử lý mỗi giây",
    "Số kết nối tối đa đồng thời",
    "Dung lượng băng thông mạng"
   ],
   "a": 0,
   "e": "Throughput mới là số request trên đơn vị thời gian."
  },
  {
   "q": "Throughput đo điều gì?",
   "o": [
    "Thời gian phản hồi của một request",
    "Số request xử lý trên đơn vị thời gian",
    "Thời gian GC pause",
    "Kích thước heap"
   ],
   "a": 1,
   "e": "Đơn vị thường là req/s."
  },
  {
   "q": "Chỉ số nào thường dùng để mô tả latency trong SLA?",
   "o": [
    "Giá trị trung bình CPU",
    "Số thread đang chạy",
    "P95/P99",
    "Dung lượng đĩa"
   ],
   "a": 2,
   "e": "Percentile phản ánh đuôi chậm tốt hơn trung bình."
  },
  {
   "q": "Trong k6 ví dụ, thresholds http_req_duration: ['p(95)<200'] có nghĩa gì?",
   "o": [
    "Tối đa 95 request mỗi giây",
    "Chỉ 200 request được chạy",
    "Request đầu tiên chậm hơn 95ms",
    "95% request phải có thời gian phản hồi dưới 200ms"
   ],
   "a": 3,
   "e": "Nếu vi phạm threshold test sẽ fail."
  },
  {
   "q": "Công cụ nào dùng để load test?",
   "o": [
    "k6 hoặc JMeter",
    "Eclipse MAT",
    "GCeasy",
    "Flyway"
   ],
   "a": 0,
   "e": "MAT dùng cho heap dump, GCeasy cho GC log."
  },
  {
   "q": "Công cụ nào của DB giúp xem kế hoạch thực thi và thời gian thật của query?",
   "o": [
    "jstack",
    "EXPLAIN ANALYZE",
    "iostat",
    "jmap"
   ],
   "a": 1,
   "e": "EXPLAIN ANALYZE thực thi query và trả số liệu thực tế."
  },
  {
   "q": "Phương pháp tìm bottleneck được khuyến nghị là gì?",
   "o": [
    "Tối ưu DB trước rồi mới đo",
    "Tăng heap ngay lập tức",
    "Đi từ ngoài vào trong (LB → app → cache → DB) và loại trừ",
    "Thêm thread vào pool trước khi đo"
   ],
   "a": 2,
   "e": "Đo lường trước, tối ưu sau."
  },
  {
   "q": "Mục đích chính của connection pool là gì?",
   "o": [
    "Mã hóa kết nối đến DB",
    "Tự động tạo index",
    "Cache kết quả query",
    "Tái sử dụng kết nối, tránh tạo/đóng kết nối tốn kém và giới hạn số kết nối"
   ],
   "a": 3,
   "e": "HikariCP là connection pool mặc định của Spring Boot."
  },
  {
   "q": "Giá trị tham khảo cho maximumPoolSize với workload I/O nặng là?",
   "o": [
    "Khoảng CPU core x 2 đến CPU core x 4, rồi đo để điều chỉnh",
    "Luôn bằng 1",
    "Bằng số request mỗi giây",
    "Càng lớn càng tốt, ví dụ 10000"
   ],
   "a": 0,
   "e": "Pool quá lớn gây tranh chấp trên DB."
  },
  {
   "q": "Trong HikariCP, max-lifetime nên đặt thế nào?",
   "o": [
    "Lớn hơn timeout của DB",
    "Nhỏ hơn timeout của DB/proxy",
    "Bằng 0 để vô hạn",
    "Bằng connection-timeout"
   ],
   "a": 1,
   "e": "Để pool chủ động đóng kết nối trước khi DB/proxy cắt."
  },
  {
   "q": "Triệu chứng của N+1 query là gì?",
   "o": [
    "Một truy vấn duy nhất chạy rất lâu",
    "Truy vấn bị deadlock",
    "Một truy vấn chính rồi N truy vấn phụ cho từng bản ghi con",
    "Kết quả trả về rỗng"
   ],
   "a": 2,
   "e": "Thường do lazy loading trong vòng lặp."
  },
  {
   "q": "Cách nào KHÔNG giúp khắc phục N+1?",
   "o": [
    "join fetch",
    "@BatchSize / default_batch_fetch_size",
    "EntityGraph",
    "Tăng maximumPoolSize của connection pool"
   ],
   "a": 3,
   "e": "Tăng pool không giảm số truy vấn."
  },
  {
   "q": "hibernate.default_batch_fetch_size=50 có tác dụng gì?",
   "o": [
    "Nạp các quan hệ lazy theo lô tối đa 50 bản ghi mỗi truy vấn",
    "Giới hạn 50 kết nối DB",
    "Cache 50 entity",
    "Giới hạn trang 50 dòng"
   ],
   "a": 0,
   "e": "Giảm N+1 thành khoảng N/50 + 1 truy vấn."
  },
  {
   "q": "Nên tạo index trên cột nào?",
   "o": [
    "Cột có rất ít giá trị khác nhau",
    "Cột thường dùng để lọc, join, sort",
    "Mọi cột trong bảng",
    "Cột hiếm khi được truy vấn"
   ],
   "a": 1,
   "e": "Cột low selectivity thường không hiệu quả."
  },
  {
   "q": "Index composite (user_id, created_at DESC) phù hợp nhất cho truy vấn nào?",
   "o": [
    "WHERE created_at > ? mà không lọc user_id",
    "WHERE LOWER(email) = ?",
    "WHERE user_id = ? ORDER BY created_at DESC LIMIT 20",
    "SELECT COUNT(*) toàn bảng"
   ],
   "a": 2,
   "e": "Thứ tự cột và hướng sắp xếp khớp với điều kiện truy vấn."
  },
  {
   "q": "Vì sao OFFSET lớn làm truy vấn chậm?",
   "o": [
    "Vì OFFSET khóa toàn bộ bảng",
    "Vì OFFSET tắt index",
    "Vì OFFSET mã hóa kết quả",
    "DB vẫn phải duyệt và bỏ qua nhiều hàng trước khi trả kết quả"
   ],
   "a": 3,
   "e": "Chi phí tăng theo giá trị offset."
  },
  {
   "q": "Keyset pagination dùng gì để lấy trang kế tiếp?",
   "o": [
    "Giá trị key của bản ghi cuối trang trước",
    "Số trang tính từ 1",
    "Tổng số hàng của bảng",
    "Số thread của pool"
   ],
   "a": 0,
   "e": "Ví dụ WHERE (created_at, id) < (:lastCreatedAt, :lastId)."
  },
  {
   "q": "Vì sao keyset dùng cả created_at và id?",
   "o": [
    "Để giảm kích thước index",
    "Để thứ tự ổn định và duy nhất khi created_at trùng nhau",
    "Để tránh dùng LIMIT",
    "Để bật cache"
   ],
   "a": 1,
   "e": "id làm tie-breaker."
  },
  {
   "q": "Trong cache-aside, khi cache miss thì làm gì?",
   "o": [
    "Trả lỗi 404",
    "Ghi trực tiếp vào cache mà không đọc DB",
    "Đọc từ DB rồi set vào cache",
    "Xóa toàn bộ cache"
   ],
   "a": 2,
   "e": "App chịu trách nhiệm nạp cache."
  },
  {
   "q": "Write-behind (write-back) hoạt động thế nào?",
   "o": [
    "Ghi đồng bộ vào DB trước rồi mới cache",
    "Không ghi DB bao giờ",
    "Chỉ ghi khi cache đầy",
    "Ghi vào cache ngay và đẩy xuống DB bất đồng bộ"
   ],
   "a": 3,
   "e": "Nhanh nhưng có rủi ro mất dữ liệu nếu cache lỗi trước khi flush."
  },
  {
   "q": "Nhược điểm của read-through/write-through được tài liệu nêu là gì?",
   "o": [
    "Đơn giản hóa app nhưng tăng coupling với cache layer",
    "Không thể dùng với Redis",
    "Luôn chậm hơn cache-aside 10 lần",
    "Không đảm bảo bất kỳ dữ liệu nào"
   ],
   "a": 0,
   "e": "Cache layer phải biết cách nói chuyện với DB."
  },
  {
   "q": "@Cacheable(unless = \"#result == null\") có tác dụng gì?",
   "o": [
    "Luôn cache null",
    "Không cache kết quả null",
    "Xóa cache khi result null",
    "Ném exception khi null"
   ],
   "a": 1,
   "e": "unless được đánh giá sau khi method chạy."
  },
  {
   "q": "@CacheEvict được dùng khi nào?",
   "o": [
    "Khi đọc dữ liệu lần đầu",
    "Khi khởi động ứng dụng",
    "Khi cập nhật dữ liệu để xóa entry cache cũ",
    "Khi cần tăng TTL"
   ],
   "a": 2,
   "e": "Giữ cache nhất quán với DB."
  },
  {
   "q": "Cache stampede xảy ra khi nào?",
   "o": [
    "Cache đầy bộ nhớ",
    "DB mất kết nối",
    "Key bị ghi đè bởi thread khác",
    "Nhiều request cùng lúc miss cache và dồn tải vào DB"
   ],
   "a": 3,
   "e": "Còn gọi là thundering herd."
  },
  {
   "q": "Cách nào giúp tránh nhiều key hết hạn đồng loạt?",
   "o": [
    "Thêm jitter (randomized) vào TTL",
    "Đặt TTL bằng 0",
    "Dùng TTL thật dài cho mọi key",
    "Xóa cache định kỳ"
   ],
   "a": 0,
   "e": "TTL ngẫu nhiên phân tán thời điểm hết hạn."
  },
  {
   "q": "Trong pseudo-code dùng redis.setnx(key+\":lock\", ...), mục đích là gì?",
   "o": [
    "Mã hóa giá trị cache",
    "Chỉ một request được rebuild cache, các request khác chờ hoặc fallback",
    "Tăng TTL của key",
    "Đếm số lần truy cập"
   ],
   "a": 1,
   "e": "Lock tránh dồn tải DB; finally xóa lock."
  },
  {
   "q": "GC nào là mặc định ở Java 11+?",
   "o": [
    "Parallel GC",
    "ZGC",
    "G1GC",
    "Serial GC"
   ],
   "a": 2,
   "e": "G1 cân bằng giữa throughput và pause predictable."
  },
  {
   "q": "GC nào phù hợp cho ứng dụng nhạy cảm với độ trễ?",
   "o": [
    "Parallel GC",
    "Serial GC",
    "Không GC nào phù hợp",
    "ZGC/Shenandoah"
   ],
   "a": 3,
   "e": "ZGC/Shenandoah có pause cực thấp."
  },
  {
   "q": "Parallel GC có đặc điểm gì?",
   "o": [
    "Throughput cao nhưng pause dài hơn",
    "Pause cực thấp, throughput thấp",
    "Chỉ chạy trên single core",
    "Không dừng ứng dụng bao giờ"
   ],
   "a": 0,
   "e": "Phù hợp batch/throughput-oriented."
  },
  {
   "q": "Vì sao nên đặt -Xms bằng -Xmx?",
   "o": [
    "Để tắt GC",
    "Để tránh việc resize heap trong lúc chạy",
    "Để tăng số thread",
    "Để giảm kích thước file JAR"
   ],
   "a": 1,
   "e": "Ví dụ -Xms4g -Xmx4g."
  },
  {
   "q": "Flag -XX:MaxGCPauseMillis=200 cho G1 có nghĩa gì?",
   "o": [
    "Giới hạn cứng 200 lần GC mỗi giờ",
    "Heap tối đa 200MB",
    "Mục tiêu thời gian pause tối đa khoảng 200ms",
    "GC chạy mỗi 200ms"
   ],
   "a": 2,
   "e": "Đây là mục tiêu (soft goal), không phải đảm bảo cứng."
  },
  {
   "q": "Flag -XX:+HeapDumpOnOutOfMemoryError dùng để làm gì?",
   "o": [
    "Tăng heap khi sắp hết bộ nhớ",
    "Tắt OOM",
    "Ghi GC log",
    "Tự động tạo heap dump khi xảy ra OutOfMemoryError"
   ],
   "a": 3,
   "e": "HeapDumpPath chỉ nơi lưu file."
  },
  {
   "q": "Triệu chứng GC liên tục (frequent GC) thường do?",
   "o": [
    "Leak, heap quá nhỏ hoặc cấp phát quá nhiều",
    "CPU quá nhàn rỗi",
    "Connection pool quá lớn",
    "Index thiếu"
   ],
   "a": 0,
   "e": "Cần kiểm tra heap dump và allocation rate."
  },
  {
   "q": "Nguyên nhân phổ biến của memory leak trong Java là?",
   "o": [
    "Dùng quá nhiều interface",
    "ThreadLocal quên gọi remove(), static collection phình mãi",
    "Dùng quá ít biến local",
    "Dùng try-with-resources"
   ],
   "a": 1,
   "e": "Với thread pool, ThreadLocal sống theo thread."
  },
  {
   "q": "Công cụ nào phân tích heap dump?",
   "o": [
    "k6",
    "EXPLAIN ANALYZE",
    "Eclipse MAT",
    "Flyway"
   ],
   "a": 2,
   "e": "Eclipse MAT tìm dominator và leak suspect."
  },
  {
   "q": "Với thread pool, vì sao phải gọi TL.remove() trong finally?",
   "o": [
    "Vì ThreadLocal tự xóa khi thread chết nhanh",
    "Vì remove() tăng tốc GC toàn cục",
    "Vì JVM yêu cầu bắt buộc",
    "Vì thread được tái sử dụng nên giá trị ThreadLocal tồn tại mãi và gây leak"
   ],
   "a": 3,
   "e": "Thread pool giữ thread sống lâu nên reference không được giải phóng."
  },
  {
   "q": "Công thức sizing N_threads ≈ N_cpu x U_cpu x (1 + W/C), W/C là gì?",
   "o": [
    "Tỉ lệ thời gian chờ (wait) trên thời gian tính toán (compute)",
    "Tỉ lệ ghi trên đọc",
    "Tỉ lệ cache hit",
    "Tỉ lệ worker trên client"
   ],
   "a": 0,
   "e": "Workload I/O nặng có W/C lớn nên cần nhiều thread hơn."
  },
  {
   "q": "thenCombine trong CompletableFuture dùng để làm gì?",
   "o": [
    "Chạy tuần tự hai tác vụ phụ thuộc",
    "Kết hợp kết quả của hai future độc lập",
    "Hủy một future",
    "Chuyển future sang kiểu Thread"
   ],
   "a": 1,
   "e": "Ví dụ ghép Product và List<Review>."
  },
  {
   "q": "Tối ưu HTTP nào giúp tái sử dụng kết nối TCP/TLS?",
   "o": [
    "Nén gzip",
    "Tăng timeout",
    "Keep-Alive",
    "Tắt TLS"
   ],
   "a": 2,
   "e": "Giảm chi phí handshake."
  },
  {
   "q": "HTTP/2 mang lại lợi ích nào được nhắc đến?",
   "o": [
    "Bắt buộc mỗi request một kết nối mới",
    "Không hỗ trợ nén header",
    "Chỉ dùng được cho WebSocket",
    "Multiplexing nhiều request trên một kết nối"
   ],
   "a": 3,
   "e": "Cùng một kết nối xử lý nhiều stream song song."
  },
  {
   "q": "Protobuf so với JSON có ưu điểm gì?",
   "o": [
    "Nhỏ, nhanh, schema-based, tốt cho giao tiếp inter-service",
    "Dễ đọc trực tiếp bằng mắt hơn JSON",
    "Không cần định nghĩa schema",
    "Chỉ dùng được trong trình duyệt"
   ],
   "a": 0,
   "e": "JSON linh hoạt và dễ debug hơn nhưng nặng."
  },
  {
   "q": "setSerializationInclusion(JsonInclude.Include.NON_NULL) trong Jackson làm gì?",
   "o": [
    "Ném lỗi khi field null",
    "Bỏ qua các field null khi serialize",
    "Thay null bằng chuỗi rỗng",
    "Sắp xếp field theo tên"
   ],
   "a": 1,
   "e": "Giảm kích thước JSON."
  },
  {
   "q": "Loại metric nào dùng để ghi nhận phân phối độ trễ cho SLA/SLO?",
   "o": [
    "Counter",
    "Gauge",
    "Timer/Histogram",
    "Tag"
   ],
   "a": 2,
   "e": "Timer với publishPercentiles cho P50/P95/P99."
  }
 ]
};
