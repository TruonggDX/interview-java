window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t28"] = {
 "essays": [
  {
   "q": "Spring Boot Caching là gì và hỗ trợ những provider nào?",
   "a": "Spring Boot cung cấp abstraction layer đơn giản để implement caching, hỗ trợ nhiều cache provider như EhCache, Hazelcast, Redis, Caffeine và Simple (in-memory).",
   "kw": [
    [
     "abstraction"
    ],
    [
     "caffeine"
    ],
    [
     "redis"
    ],
    [
     "ehcache",
     "hazelcast"
    ]
   ]
  },
  {
   "q": "Các bước bật caching trong Spring Boot?",
   "a": "Thêm dependency spring-boot-starter-cache (tuỳ chọn thêm provider như Caffeine), thêm @EnableCaching vào class application hoặc configuration class, rồi dùng các annotation @Cacheable/@CachePut/@CacheEvict/@Caching, cuối cùng cấu hình provider (tuỳ chọn) bằng spring.cache.type.",
   "kw": [
    [
     "spring-boot-starter-cache",
     "starter-cache"
    ],
    [
     "@enablecaching",
     "enablecaching"
    ],
    [
     "@cacheable",
     "cacheable"
    ],
    [
     "spring.cache.type",
     "provider"
    ]
   ]
  },
  {
   "q": "@Cacheable hoạt động thế nào và các thuộc tính value/key?",
   "a": "@Cacheable cache kết quả của method: gọi lại với cùng tham số thì lấy từ cache thay vì thực thi method. `value` là tên cache, `key` là key lưu trong cache dùng SpEL (vd `#id`).",
   "kw": [
    [
     "cacheable"
    ],
    [
     "tên cache",
     "value",
     "cache name"
    ],
    [
     "key"
    ],
    [
     "spel"
    ]
   ]
  },
  {
   "q": "@CachePut khác @Cacheable ở điểm nào?",
   "a": "@CachePut luôn thực thi method và cập nhật cache bằng kết quả mới (không kiểm tra cache trước). @Cacheable nếu cache hit sẽ bỏ qua việc thực thi method. @CachePut thường dùng cho update.",
   "kw": [
    [
     "cacheput"
    ],
    [
     "luôn thực thi",
     "always"
    ],
    [
     "cập nhật",
     "update"
    ],
    [
     "cacheable"
    ]
   ]
  },
  {
   "q": "@CacheEvict dùng khi nào và allEntries làm gì?",
   "a": "@CacheEvict xóa một hoặc nhiều entry khỏi cache, thường dùng khi xóa/cập nhật dữ liệu gốc. `key` xóa một entry; `allEntries = true` xóa tất cả entry trong cache đó.",
   "kw": [
    [
     "cacheevict"
    ],
    [
     "xóa",
     "evict",
     "remove"
    ],
    [
     "allentries"
    ],
    [
     "key"
    ]
   ]
  },
  {
   "q": "@Caching dùng để làm gì?",
   "a": "Kết hợp nhiều cache operation trên một method, ví dụ nhiều @CacheEvict cho các cache khác nhau (evict user theo id và xóa toàn bộ cache userList) khi updateUser.",
   "kw": [
    [
     "@caching",
     "caching"
    ],
    [
     "nhiều",
     "multiple",
     "kết hợp"
    ],
    [
     "evict"
    ]
   ]
  },
  {
   "q": "Cấu hình Caffeine và Redis làm cache provider như thế nào?",
   "a": "Caffeine: thêm dependency caffeine, `spring.cache.type=caffeine`, `spring.cache.cache-names=users,products`, `spring.cache.caffeine.spec=maximumSize=500,expireAfterAccess=600s`. Redis: thêm spring-boot-starter-data-redis, `spring.cache.type=redis`, cấu hình host/port và `spring.cache.redis.time-to-live`.",
   "kw": [
    [
     "caffeine"
    ],
    [
     "redis"
    ],
    [
     "spring.cache.type"
    ],
    [
     "maximumsize",
     "expire",
     "time-to-live",
     "ttl"
    ]
   ]
  },
  {
   "q": "Mô tả luồng hoạt động của @Cacheable.",
   "a": "Client gọi method → Spring AOP proxy intercept → kiểm tra cache theo key. Cache hit: trả giá trị từ cache ngay, không chạy method. Cache miss: thực thi method, lưu kết quả vào cache rồi trả về cho client.",
   "kw": [
    [
     "proxy",
     "aop"
    ],
    [
     "cache hit"
    ],
    [
     "cache miss"
    ],
    [
     "lưu",
     "store",
     "put"
    ]
   ]
  },
  {
   "q": "Luồng hoạt động của @CachePut và @CacheEvict?",
   "a": "@CachePut: proxy intercept, luôn thực thi method rồi lưu/cập nhật kết quả vào cache với key tương ứng. @CacheEvict: proxy intercept, thực thi method rồi xóa entry (hoặc tất cả nếu allEntries=true) khỏi cache.",
   "kw": [
    [
     "cacheput"
    ],
    [
     "cacheevict"
    ],
    [
     "thực thi",
     "execute"
    ],
    [
     "xóa",
     "evict"
    ],
    [
     "cập nhật",
     "update"
    ]
   ]
  },
  {
   "q": "Self-invocation ảnh hưởng thế nào tới caching annotations?",
   "a": "Giống @Transactional, caching dựa trên AOP proxy nên chỉ hoạt động khi method được gọi từ bên ngoài class. Lời gọi nội bộ (this.method()) bỏ qua proxy nên không kích hoạt caching.",
   "kw": [
    [
     "self-invocation",
     "nội bộ",
     "internal"
    ],
    [
     "proxy"
    ],
    [
     "bên ngoài",
     "external"
    ],
    [
     "transactional"
    ]
   ]
  },
  {
   "q": "Key generation mặc định và cách tuỳ chỉnh? Thuộc tính condition làm gì?",
   "a": "Mặc định Spring dùng tất cả tham số của method để tạo key; tuỳ chỉnh bằng `key` (SpEL) hoặc `keyGenerator`. `condition` (SpEL) chỉ cache khi điều kiện thỏa, vd `condition = \"#id > 10\"`.",
   "kw": [
    [
     "tham số",
     "parameter"
    ],
    [
     "keygenerator",
     "key"
    ],
    [
     "condition"
    ],
    [
     "spel"
    ]
   ]
  },
  {
   "q": "Thiết kế chiến lược caching đa tầng cho catalog sản phẩm traffic cao.",
   "a": "Tầng 1: application-level cache (Caffeine/Guava) trong bộ nhớ, giới hạn maximumSize và expireAfterWrite. Tầng 2: distributed cache (Redis/Memcached) chia sẻ giữa các instance, TTL 15-30 phút, Redis Cluster cho HA, cache-aside với write-through. Tầng 3: CDN/edge cache (Cloudflare, CloudFront) cho hình ảnh, CSS/JS và API response với header Cache-Control.",
   "kw": [
    [
     "caffeine",
     "local",
     "application-level"
    ],
    [
     "redis",
     "distributed"
    ],
    [
     "cdn",
     "edge"
    ],
    [
     "ttl"
    ],
    [
     "cache-control"
    ]
   ]
  },
  {
   "q": "Tầng application-level cache với Caffeine cấu hình những gì?",
   "a": "Dùng CaffeineCacheManager với Caffeine builder: `maximumSize` giới hạn số item để tránh OutOfMemoryError, `expireAfterWrite` tự xóa entry sau một khoảng thời gian, `recordStats()` bật thống kê để theo dõi hiệu quả cache.",
   "kw": [
    [
     "caffeinecachemanager",
     "caffeine"
    ],
    [
     "maximumsize"
    ],
    [
     "expireafterwrite"
    ],
    [
     "recordstats",
     "thống kê"
    ]
   ]
  },
  {
   "q": "Cache invalidation là gì? Ví dụ chiến lược trong hệ thống đa tầng?",
   "a": "Là xóa hoặc cập nhật entry trong cache khi dữ liệu gốc thay đổi để tránh stale data. Ví dụ khi updateProduct: lưu DB, evict local cache (Caffeine), xóa key trong Redis, rồi publish event (Redis Pub/Sub hoặc Kafka) để các instance khác cũng invalidate cache local.",
   "kw": [
    [
     "stale",
     "cũ"
    ],
    [
     "evict",
     "xóa"
    ],
    [
     "local",
     "caffeine"
    ],
    [
     "redis"
    ],
    [
     "pub/sub",
     "event",
     "kafka"
    ]
   ]
  },
  {
   "q": "Cache Stampede là gì?",
   "a": "Còn gọi là dog-piling: khi một cache entry hết hạn, nhiều request đồng thời cùng cố tải lại dữ liệu từ database, gây quá tải DB.",
   "kw": [
    [
     "stampede",
     "dog-pil"
    ],
    [
     "hết hạn",
     "expire"
    ],
    [
     "đồng thời",
     "concurrent"
    ],
    [
     "database",
     "db"
    ]
   ]
  },
  {
   "q": "Phòng chống Cache Stampede bằng distributed lock như thế nào?",
   "a": "Chỉ cho một request duy nhất tải lại dữ liệu: acquire lock bằng Redis `setIfAbsent(lockKey, value, TTL ngắn)`. Request giữ lock load từ DB và cập nhật cache; các request khác chờ ngắn rồi đọc lại từ cache. Lock cần TTL và phải được giải phóng (finally); chỉ owner nên xóa lock.",
   "kw": [
    [
     "distributed lock",
     "lock"
    ],
    [
     "setifabsent",
     "setnx"
    ],
    [
     "ttl"
    ],
    [
     "một request",
     "single",
     "chỉ một"
    ],
    [
     "cache"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Dependency nào cung cấp abstraction caching của Spring Boot?",
   "o": [
    "spring-boot-starter-cache",
    "spring-boot-starter-redis-cache",
    "spring-cache-core",
    "spring-boot-starter-web-cache"
   ],
   "a": 0,
   "e": "Starter này kèm @EnableCaching/annotations."
  },
  {
   "q": "Annotation nào bật caching trong Spring?",
   "o": [
    "@EnableCache",
    "@EnableCaching",
    "@CacheEnabled",
    "@Cacheable"
   ],
   "a": 1,
   "e": "Đặt trên class chính hoặc configuration class."
  },
  {
   "q": "@Cacheable(value = \"users\", key = \"#id\"): `value` là gì?",
   "o": [
    "Giá trị trả về",
    "Thời gian sống của entry",
    "Tên của cache",
    "Kiểu key"
   ],
   "a": 2,
   "e": "key mới là biểu thức SpEL xác định key."
  },
  {
   "q": "Trong @Cacheable, key được viết bằng ngôn ngữ nào?",
   "o": [
    "OGNL",
    "JSONPath",
    "XPath",
    "SpEL (Spring Expression Language)"
   ],
   "a": 3,
   "e": "Ví dụ `#id`, `#user.id`."
  },
  {
   "q": "Khi gọi method @Cacheable với cùng tham số lần thứ hai (cache hit), điều gì xảy ra?",
   "o": [
    "Trả giá trị từ cache, không thực thi method",
    "Method vẫn chạy rồi so sánh với cache",
    "Cache bị xóa rồi tải lại",
    "Ném CacheException"
   ],
   "a": 0,
   "e": "Cache hit bỏ qua thực thi method."
  },
  {
   "q": "Annotation nào luôn thực thi method và cập nhật cache?",
   "o": [
    "@Cacheable",
    "@CachePut",
    "@CacheEvict",
    "@CacheConfig"
   ],
   "a": 1,
   "e": "@CachePut không kiểm tra cache trước."
  },
  {
   "q": "@Cacheable và @CachePut khác nhau cơ bản ở đâu?",
   "o": [
    "@Cacheable luôn chạy method, @CachePut không bao giờ",
    "Chỉ khác tên",
    "@Cacheable có thể bỏ qua method khi hit, @CachePut luôn chạy method",
    "@CachePut chỉ dùng với Redis"
   ],
   "a": 2,
   "e": "Khác biệt về việc có thực thi method hay không."
  },
  {
   "q": "Annotation nào xóa entry khỏi cache?",
   "o": [
    "@CacheRemove",
    "@CachePurge",
    "@CacheDelete",
    "@CacheEvict"
   ],
   "a": 3,
   "e": "Dùng key hoặc allEntries."
  },
  {
   "q": "`@CacheEvict(value = \"users\", allEntries = true)` làm gì?",
   "o": [
    "Xóa toàn bộ entry trong cache users",
    "Chỉ xóa entry có id lớn nhất",
    "Xóa mọi cache trong ứng dụng",
    "Tắt cache users"
   ],
   "a": 0,
   "e": "allEntries=true xóa cả cache có tên đó."
  },
  {
   "q": "Annotation @Caching dùng để làm gì?",
   "o": [
    "Bật cache cho cả class",
    "Kết hợp nhiều cache operation trên một method",
    "Cấu hình TTL",
    "Tạo cache provider"
   ],
   "a": 1,
   "e": "Ví dụ nhiều @CacheEvict trong evict = {...}."
  },
  {
   "q": "Thuộc tính cấu hình để chọn provider Caffeine là gì?",
   "o": [
    "spring.caffeine.enabled=true",
    "cache.provider=caffeine",
    "spring.cache.type=caffeine",
    "spring.cache.provider=caffeine"
   ],
   "a": 2,
   "e": "Cũng có spring.cache.caffeine.spec."
  },
  {
   "q": "`spring.cache.caffeine.spec=maximumSize=500,expireAfterAccess=600s` nghĩa là gì?",
   "o": [
    "Cache 500 giây, tối đa 600 entry",
    "Hết hạn 600 giây sau khi ghi",
    "Cache 500MB",
    "Tối đa 500 entry, hết hạn 600 giây sau lần truy cập cuối"
   ],
   "a": 3,
   "e": "expireAfterAccess tính từ lần truy cập gần nhất."
  },
  {
   "q": "Thuộc tính nào đặt TTL cho Redis cache?",
   "o": [
    "spring.cache.redis.time-to-live",
    "spring.redis.ttl",
    "spring.cache.redis.expire-in",
    "spring.cache.ttl"
   ],
   "a": 0,
   "e": "Giá trị tính bằng ms trong ví dụ (600000)."
  },
  {
   "q": "Cơ chế nội bộ nào giúp @Cacheable hoạt động?",
   "o": [
    "Bytecode của JVM tự cache",
    "Spring AOP proxy intercept lời gọi method",
    "Servlet Filter",
    "Database trigger"
   ],
   "a": 1,
   "e": "Proxy kiểm tra cache trước khi gọi method thật."
  },
  {
   "q": "Vì sao self-invocation làm @Cacheable không hoạt động?",
   "o": [
    "Vì key bị trùng",
    "Vì cache bị đầy",
    "Lời gọi nội bộ không đi qua proxy",
    "Vì SpEL lỗi"
   ],
   "a": 2,
   "e": "Giống @Transactional."
  },
  {
   "q": "Cách nào khắc phục việc self-invocation làm @Cacheable không hoạt động?",
   "o": [
    "Thêm @EnableCaching lần nữa",
    "Đổi method sang private",
    "Tăng TTL của cache",
    "Tách method sang bean khác (hoặc inject proxy chính nó / dùng AspectJ mode)"
   ],
   "a": 3,
   "e": "Lời gọi phải đi qua proxy thì interceptor cache mới chạy."
  },
  {
   "q": "Key mặc định của @Cacheable được tạo từ đâu?",
   "o": [
    "Tất cả tham số của method",
    "Chỉ tham số đầu tiên",
    "Tên method",
    "Giá trị trả về"
   ],
   "a": 0,
   "e": "Tuỳ chỉnh bằng key hoặc keyGenerator."
  },
  {
   "q": "`@Cacheable(value=\"users\", key=\"#id\", condition=\"#id > 10\")` với id = 5 thì sao?",
   "o": [
    "Cache kết quả",
    "Không cache kết quả (method vẫn chạy)",
    "Ném lỗi",
    "Chỉ cache khi id < 10"
   ],
   "a": 1,
   "e": "condition false thì không cache."
  },
  {
   "q": "Cache provider nào là in-memory mặc định đơn giản của Spring Boot?",
   "o": [
    "Redis",
    "Hazelcast",
    "Simple (ConcurrentMapCache)",
    "Memcached"
   ],
   "a": 2,
   "e": "Simple là fallback khi không có provider khác."
  },
  {
   "q": "Ưu điểm của cache tầng 1 (Caffeine) trong thiết kế đa tầng?",
   "o": [
    "Chia sẻ giữa nhiều instance",
    "Gần người dùng địa lý",
    "Dung lượng không giới hạn",
    "Truy xuất nhanh nhất vì nằm ngay trong bộ nhớ ứng dụng"
   ],
   "a": 3,
   "e": "Caffeine là local cache."
  },
  {
   "q": "Vì sao cần maximumSize cho Caffeine?",
   "o": [
    "Để tránh OutOfMemoryError",
    "Để tăng TTL",
    "Để bật Redis",
    "Để tắt expire"
   ],
   "a": 0,
   "e": "Local cache chiếm heap."
  },
  {
   "q": "`expireAfterWrite(5, TimeUnit.MINUTES)` nghĩa là gì?",
   "o": [
    "Sau 5 phút kể từ lần đọc cuối",
    "Entry hết hạn sau 5 phút kể từ lần ghi",
    "Sau 5 giờ",
    "Không bao giờ hết hạn"
   ],
   "a": 1,
   "e": "expireAfterAccess mới tính từ lần truy cập."
  },
  {
   "q": "`recordStats()` của Caffeine dùng để làm gì?",
   "o": [
    "Lưu entry xuống đĩa",
    "Tăng kích thước cache",
    "Bật thống kê (hit rate...) để theo dõi cache",
    "Tắt eviction"
   ],
   "a": 2,
   "e": "Hữu ích để tối ưu."
  },
  {
   "q": "Vai trò của tầng 2 Redis trong thiết kế?",
   "o": [
    "Cache tài nguyên tĩnh gần người dùng",
    "Cache nội bộ từng JVM",
    "Thay thế database",
    "Distributed cache chia sẻ giữa các instance, đảm bảo nhất quán"
   ],
   "a": 3,
   "e": "CDN là tầng 3."
  },
  {
   "q": "TTL gợi ý cho chi tiết sản phẩm ở tầng Redis trong tài liệu?",
   "o": [
    "15-30 phút",
    "5-10 giây",
    "24 giờ",
    "Vĩnh viễn"
   ],
   "a": 0,
   "e": "Cache chi tiết sản phẩm TTL ngắn-trung bình."
  },
  {
   "q": "Redis Cluster được dùng để làm gì?",
   "o": [
    "Giảm dung lượng ảnh",
    "Đảm bảo tính sẵn sàng cao (High Availability)",
    "Tạo bản sao ứng dụng",
    "Mã hóa dữ liệu"
   ],
   "a": 1,
   "e": "Tránh single point of failure."
  },
  {
   "q": "Pattern nào được nhắc cho tầng Redis?",
   "o": [
    "Read-through only",
    "Write-behind duy nhất",
    "Cache-aside kết hợp write-through khi cập nhật",
    "Không dùng pattern"
   ],
   "a": 2,
   "e": "Theo tài liệu."
  },
  {
   "q": "Tầng 3 CDN/Edge cache phù hợp cho nội dung nào?",
   "o": [
    "Giao dịch thanh toán nhạy cảm",
    "Session đăng nhập riêng từng user",
    "Dữ liệu tồn kho theo thời gian thực chính xác tuyệt đối",
    "Hình ảnh sản phẩm, CSS, JS và API response có Cache-Control phù hợp"
   ],
   "a": 3,
   "e": "CDN cache nội dung tĩnh gần người dùng."
  },
  {
   "q": "Công nghệ nào là ví dụ CDN trong tài liệu?",
   "o": [
    "Cloudflare, AWS CloudFront",
    "Caffeine, Guava",
    "Redis, Memcached",
    "Hazelcast, EhCache"
   ],
   "a": 0,
   "e": "Hai nhóm còn lại là local/distributed cache."
  },
  {
   "q": "Cache invalidation là gì?",
   "o": [
    "Tăng kích thước cache",
    "Xóa hoặc cập nhật entry cache khi dữ liệu gốc thay đổi để tránh stale data",
    "Nén dữ liệu cache",
    "Sao lưu cache"
   ],
   "a": 1,
   "e": "Mục tiêu: tránh trả dữ liệu cũ."
  },
  {
   "q": "Trong ví dụ updateProduct, sau khi lưu DB thì cần làm gì để đảm bảo nhất quán đa instance?",
   "o": [
    "Chỉ xóa cache của instance hiện tại",
    "Restart tất cả instance",
    "Evict local cache, xóa Redis key và publish event để các instance khác invalidate",
    "Tăng TTL lên 1 ngày"
   ],
   "a": 2,
   "e": "Local cache của các instance khác cũng cần bị vô hiệu hóa."
  },
  {
   "q": "Kênh nào được gợi ý để thông báo invalidation giữa các instance?",
   "o": [
    "FTP",
    "SMTP",
    "SNMP",
    "Redis Pub/Sub hoặc Kafka"
   ],
   "a": 3,
   "e": "Publish event product-updates."
  },
  {
   "q": "Cache Stampede còn gọi là gì?",
   "o": [
    "Dog-piling",
    "Cache poisoning",
    "Cache warming",
    "Cache aside"
   ],
   "a": 0,
   "e": "Nhiều request cùng tải lại DB khi entry hết hạn."
  },
  {
   "q": "Nguyên nhân của Cache Stampede?",
   "o": [
    "Cache đầy bộ nhớ",
    "Entry hết hạn và nhiều request đồng thời tải lại từ DB",
    "Key bị sai SpEL",
    "Redis mất kết nối"
   ],
   "a": 1,
   "e": "Gây quá tải database."
  },
  {
   "q": "Cách phòng chống Cache Stampede trong tài liệu?",
   "o": [
    "Tăng số thread DB",
    "Xóa cache mỗi phút",
    "Distributed lock: chỉ một request tải lại từ DB",
    "Tắt cache"
   ],
   "a": 2,
   "e": "Các request khác chờ rồi đọc cache."
  },
  {
   "q": "Lệnh Redis nào dùng để acquire lock nguyên tử với TTL?",
   "o": [
    "opsForValue().get(key)",
    "delete(key)",
    "expire() sau khi set riêng lẻ",
    "setIfAbsent(key, value, timeout, unit) (SET NX EX)"
   ],
   "a": 3,
   "e": "setIfAbsent trả true nếu lấy được lock."
  },
  {
   "q": "Vì sao lock cần TTL ngắn?",
   "o": [
    "Để lock tự hết hạn nếu instance giữ lock bị crash",
    "Để tăng tốc DB",
    "Để tránh dùng Redis",
    "Để cache sống lâu hơn"
   ],
   "a": 0,
   "e": "Tránh deadlock vĩnh viễn."
  },
  {
   "q": "Trong mã ví dụ, vấn đề nào của `finally { redisTemplate.delete(lockKey); }` khi request KHÔNG giành được lock?",
   "o": [
    "Không có vấn đề gì",
    "Nó có thể xóa lock của request đang giữ lock",
    "Làm cache hết hạn",
    "Làm Redis hết bộ nhớ"
   ],
   "a": 1,
   "e": "Chỉ owner mới nên release lock (kiểm tra giá trị/owner)."
  },
  {
   "q": "Request không giành được lock thường làm gì?",
   "o": [
    "Ngay lập tức truy vấn DB",
    "Ném lỗi cho client",
    "Chờ một chút rồi đọc lại từ cache",
    "Xóa cache"
   ],
   "a": 2,
   "e": "Tránh nhiều request cùng tải DB."
  },
  {
   "q": "Phát biểu nào về @CachePut là ĐÚNG?",
   "o": [
    "Chỉ thực thi khi cache miss",
    "Chỉ xóa cache",
    "Không bao giờ chạm vào cache",
    "Luôn thực thi method rồi cập nhật cache"
   ],
   "a": 3,
   "e": "Phù hợp cho update."
  }
 ]
};
