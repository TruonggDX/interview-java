window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t35"] = {
 "essays": [
  {
   "q": "Connection pooling là gì và có lợi ích gì?",
   "a": "Connection pool (HikariCP, c3p0) quản lý và tái sử dụng các kết nối DB thay vì tạo mới cho mỗi request. Lợi ích: giảm overhead tạo/đóng kết nối, cải thiện hiệu suất ứng dụng, quản lý tài nguyên hiệu quả hơn và tránh connection leak.",
   "kw": [
    [
     "connection pool",
     "pool"
    ],
    [
     "tái sử dụng",
     "reuse"
    ],
    [
     "overhead"
    ],
    [
     "hikari",
     "c3p0"
    ],
    [
     "leak"
    ]
   ]
  },
  {
   "q": "Các thông số quan trọng của HikariCP là gì?",
   "a": "maximumPoolSize: số kết nối tối đa trong pool. minimumIdle: số kết nối idle tối thiểu duy trì. connectionTimeout: thời gian chờ tối đa để lấy kết nối từ pool. idleTimeout: thời gian tối đa một kết nối idle trước khi bị loại. maxLifetime: thời gian tối đa một kết nối tồn tại trong pool.",
   "kw": [
    [
     "maximumpoolsize",
     "maximum-pool-size"
    ],
    [
     "minimumidle",
     "minimum-idle"
    ],
    [
     "connectiontimeout",
     "connection-timeout"
    ],
    [
     "idletimeout",
     "idle-timeout"
    ],
    [
     "maxlifetime",
     "max-lifetime"
    ]
   ]
  },
  {
   "q": "Sharding là gì và các chiến lược sharding chính?",
   "a": "Sharding là phân chia dữ liệu theo chiều ngang (horizontal partitioning) ra nhiều DB instance để cải thiện khả năng mở rộng và hiệu suất. Các chiến lược: Range-based, Hash-based, Directory-based và Geographic sharding.",
   "kw": [
    [
     "sharding"
    ],
    [
     "horizontal",
     "chiều ngang"
    ],
    [
     "range"
    ],
    [
     "hash"
    ],
    [
     "directory",
     "geographic"
    ]
   ]
  },
  {
   "q": "Range-based và Hash-based sharding khác nhau thế nào về ưu nhược điểm?",
   "a": "Range-based chia theo khoảng giá trị (user 1-1M shard 1...): dễ triển khai, dễ thêm shard nhưng dễ gây hotspot/phân bố không đều. Hash-based dùng shard_id = hash(user_id) % N: phân bố đều, tránh hotspot nhưng khó thêm/bớt shard (cần re-sharding) và range query kém.",
   "kw": [
    [
     "range"
    ],
    [
     "hash"
    ],
    [
     "hotspot"
    ],
    [
     "re-sharding",
     "resharding"
    ],
    [
     "range quer"
    ]
   ]
  },
  {
   "q": "Directory-based và Geographic sharding hoạt động ra sao?",
   "a": "Directory-based dùng một lookup service để xác định shard chứa dữ liệu: linh hoạt, dễ đổi chiến lược nhưng phức tạp và lookup service có thể thành bottleneck. Geographic sharding chia theo vị trí địa lý (Asia shard, Europe shard): giảm latency, đáp ứng data residency nhưng có thể phân bố không đều.",
   "kw": [
    [
     "directory",
     "lookup"
    ],
    [
     "bottleneck"
    ],
    [
     "geographic",
     "địa lý"
    ],
    [
     "latency"
    ],
    [
     "data residency",
     "residency"
    ]
   ]
  },
  {
   "q": "Master-Slave replication hoạt động thế nào? Ưu nhược điểm?",
   "a": "Một master xử lý mọi thao tác ghi, nhiều slave sao chép dữ liệu từ master và xử lý đọc. Ưu: tăng hiệu suất đọc (read scaling), backup tự động, failover. Nhược: replication lag, master là single point of failure cho write.",
   "kw": [
    [
     "master",
     "primary"
    ],
    [
     "slave",
     "replica"
    ],
    [
     "replication lag",
     "lag"
    ],
    [
     "single point of failure",
     "spof"
    ],
    [
     "read scaling",
     "đọc"
    ]
   ]
  },
  {
   "q": "Multi-Master replication là gì? Ưu nhược điểm?",
   "a": "Nhiều master đều xử lý được cả đọc và ghi và đồng bộ dữ liệu với nhau. Ưu: không có single point of failure, write scaling, high availability. Nhược: phức tạp hơn, cần conflict resolution khi có write conflict.",
   "kw": [
    [
     "multi-master",
     "nhiều master"
    ],
    [
     "write scaling",
     "ghi"
    ],
    [
     "conflict",
     "xung đột"
    ],
    [
     "high availability",
     "sẵn sàng cao"
    ]
   ]
  },
  {
   "q": "Partitioning khác Sharding thế nào, khi nào dùng?",
   "a": "Partitioning chia một bảng lớn thành các phần nhỏ trong cùng một database instance (dùng khi bảng quá lớn, cải thiện query, dễ quản lý). Sharding chia dữ liệu ra nhiều database instance (dùng khi một instance không chịu nổi tải, cần horizontal scaling hoặc dữ liệu quá lớn cho một server).",
   "kw": [
    [
     "partitioning",
     "partition"
    ],
    [
     "sharding"
    ],
    [
     "cùng một",
     "single instance",
     "same instance",
     "một instance"
    ],
    [
     "nhiều",
     "multiple"
    ]
   ]
  },
  {
   "q": "Sharding ngang khác sharding dọc thế nào?",
   "a": "Sharding ngang chia các hàng của bảng ra nhiều server, mỗi shard cùng schema nhưng khác tập dữ liệu; giải quyết dữ liệu lớn và write throughput cao, scale gần như vô hạn nhưng phức tạp (cross-shard join, rebalancing). Sharding dọc chia các cột ra nhiều server liên kết bằng key chung (vd user_id), hợp khi cột có access pattern khác nhau, đơn giản hơn nhưng bị giới hạn bởi shard lớn nhất và không giải quyết số lượng hàng lớn.",
   "kw": [
    [
     "horizontal",
     "ngang",
     "hàng",
     "row"
    ],
    [
     "vertical",
     "dọc",
     "cột",
     "column"
    ],
    [
     "cross-shard",
     "join"
    ],
    [
     "schema"
    ]
   ]
  },
  {
   "q": "Chuẩn hoá (normalization) là gì và mục tiêu?",
   "a": "Chuẩn hoá là tổ chức cột và bảng trong CSDL quan hệ để giảm dư thừa dữ liệu (redundancy) và cải thiện toàn vẹn dữ liệu (integrity). Lợi ích: tiết kiệm không gian, tránh update anomalies, tăng tính toàn vẹn.",
   "kw": [
    [
     "normalization",
     "chuẩn hóa",
     "chuẩn hoá"
    ],
    [
     "redundancy",
     "dư thừa"
    ],
    [
     "integrity",
     "toàn vẹn"
    ],
    [
     "anomal"
    ]
   ]
  },
  {
   "q": "Giải thích 1NF, 2NF, 3NF kèm ví dụ.",
   "a": "1NF: mỗi ô chứa giá trị atomic và bản ghi duy nhất (cột phone_numbers chứa '090-123, 090-456' vi phạm, tách bảng PhoneNumbers). 2NF: đạt 1NF và thuộc tính non-key phụ thuộc hoàn toàn vào toàn bộ khoá chính composite (OrderDetails(OrderID, ProductID, ProductName): ProductName chỉ phụ thuộc ProductID, tách bảng Products). 3NF: đạt 2NF và không có phụ thuộc bắc cầu (DepartmentLocation phụ thuộc DepartmentID chứ không phải EmployeeID, tách bảng Departments).",
   "kw": [
    [
     "1nf",
     "atomic"
    ],
    [
     "2nf",
     "composite",
     "phụ thuộc hoàn toàn",
     "full"
    ],
    [
     "3nf",
     "bắc cầu",
     "transitive"
    ],
    [
     "non-key",
     "không phải khóa",
     "không phải khoá"
    ]
   ]
  },
  {
   "q": "Khi nào cần de-normalization?",
   "a": "Chuẩn hoá làm tăng số JOIN có thể chậm truy vấn đọc. Trong hệ thống read-heavy như data warehousing thường phi chuẩn hoá để giảm số lượng join và tăng tốc query, đánh đổi bằng dư thừa dữ liệu.",
   "kw": [
    [
     "denormaliz",
     "de-normaliz",
     "phi chuẩn"
    ],
    [
     "join"
    ],
    [
     "read-heavy",
     "đọc nhiều"
    ],
    [
     "data warehouse",
     "warehousing"
    ]
   ]
  },
  {
   "q": "Change Data Capture (CDC) là gì và hoạt động thế nào?",
   "a": "CDC theo dõi và ghi lại các thay đổi INSERT/UPDATE/DELETE trong DB và gửi đến hệ thống khác gần real-time. Cách phổ biến là đọc transaction log (binlog, WAL) bằng công cụ như Debezium, Kafka Connect, Maxwell, nên không ảnh hưởng nhiều tới hiệu suất DB chính.",
   "kw": [
    [
     "cdc",
     "change data capture"
    ],
    [
     "transaction log",
     "binlog",
     "wal"
    ],
    [
     "debezium",
     "kafka connect",
     "maxwell"
    ],
    [
     "real-time",
     "thời gian thực"
    ]
   ]
  },
  {
   "q": "Ứng dụng của CDC là gì?",
   "a": "Đồng bộ dữ liệu giữa microservices, data warehouse, search index (Elasticsearch); real-time analytics cập nhật dashboard; invalidate cache hiệu quả; auditing ghi lại lịch sử thay đổi.",
   "kw": [
    [
     "đồng bộ",
     "sync"
    ],
    [
     "analytics"
    ],
    [
     "cache"
    ],
    [
     "audit"
    ],
    [
     "elasticsearch",
     "microservice",
     "warehouse"
    ]
   ]
  },
  {
   "q": "TimescaleDB là gì? Các đặc điểm chính?",
   "a": "TimescaleDB là extension của PostgreSQL tối ưu cho dữ liệu time-series. Đặc điểm: hypertable tự động chia thành nhiều chunk theo thời gian, hiệu suất ingest/query cao, vẫn dùng SQL của PostgreSQL, continuous aggregates tự tính và lưu kết quả tổng hợp (vd trung bình mỗi giờ). Use case: monitoring/metrics, IoT, dữ liệu tài chính.",
   "kw": [
    [
     "timescaledb",
     "timescale"
    ],
    [
     "hypertable"
    ],
    [
     "chunk"
    ],
    [
     "continuous aggregate"
    ],
    [
     "time-series",
     "chuỗi thời gian"
    ]
   ]
  },
  {
   "q": "Vector Database là gì và vì sao cần?",
   "a": "Vector DB lưu trữ, quản lý và tìm kiếm vector embeddings (biểu diễn số của văn bản, hình ảnh, âm thanh). CSDL truyền thống kém hiệu quả với similarity search nên Vector DB dùng index như HNSW, IVF để tìm kiếm gần đúng (ANN) rất nhanh. Use case: semantic search, recommendation, image/audio search, RAG cho LLM. Ví dụ: Pinecone, Milvus, Weaviate, ChromaDB, pgvector.",
   "kw": [
    [
     "vector",
     "embedding"
    ],
    [
     "similarity",
     "tương đồng"
    ],
    [
     "ann",
     "approximate nearest",
     "hnsw",
     "ivf"
    ],
    [
     "rag",
     "semantic"
    ],
    [
     "pgvector",
     "pinecone",
     "milvus"
    ]
   ]
  },
  {
   "q": "Shared lock và Exclusive lock khác nhau thế nào? Các mức lock granularity?",
   "a": "Shared (S) lock: nhiều giao dịch cùng giữ, dùng cho đọc, ngăn X lock. Exclusive (X) lock: chỉ một giao dịch giữ, chặn cả S và X, dùng cho ghi. Granularity: row-level (đồng thời cao nhất nhưng tốn tài nguyên quản lý), page-level, table-level (đồng thời thấp nhất, ít overhead).",
   "kw": [
    [
     "shared",
     "s lock"
    ],
    [
     "exclusive",
     "x lock"
    ],
    [
     "row-level",
     "row"
    ],
    [
     "table-level",
     "table"
    ],
    [
     "page"
    ]
   ]
  },
  {
   "q": "So sánh pessimistic locking và optimistic locking.",
   "a": "Pessimistic giả định xung đột cao: khoá ngay khi đọc (SELECT ... FOR UPDATE), mở khoá khi xong; an toàn tuyệt đối nhưng giảm concurrency. Optimistic giả định xung đột ít: không khoá khi đọc, khi cập nhật kiểm tra version/timestamp, nếu đã bị đổi thì fail và retry; concurrency cao nhưng cần retry ở tầng ứng dụng và có thể starvation nếu liên tục rollback.",
   "kw": [
    [
     "pessimistic",
     "bi quan"
    ],
    [
     "optimistic",
     "lạc quan"
    ],
    [
     "for update"
    ],
    [
     "version",
     "timestamp"
    ],
    [
     "retry",
     "starvation"
    ]
   ]
  },
  {
   "q": "Deadlock là gì và distributed lock dùng khi nào?",
   "a": "Deadlock: hai hoặc nhiều giao dịch chờ nhau giải phóng lock; DB thường tự phát hiện và kill một giao dịch. Distributed lock cần khi một thao tác chỉ được một tiến trình duy nhất trên toàn hệ phân tán thực hiện (nhiều instance microservice), triển khai bằng Redis (Redlock) hoặc Zookeeper.",
   "kw": [
    [
     "deadlock"
    ],
    [
     "distributed lock",
     "third-party",
     "phân tán"
    ],
    [
     "redis",
     "redlock"
    ],
    [
     "zookeeper"
    ]
   ]
  },
  {
   "q": "Các chiến lược xử lý high concurrency request đến CSDL?",
   "a": "Connection pooling; query và index hiệu quả (quan trọng nhất); read replicas để giảm tải master; caching (Redis, Memcached); optimistic locking; xử lý bất đồng bộ qua message queue (RabbitMQ, Kafka); sharding khi một server không chịu nổi; rate limiting bảo vệ hệ thống.",
   "kw": [
    [
     "pool"
    ],
    [
     "index"
    ],
    [
     "replica"
    ],
    [
     "cache"
    ],
    [
     "queue",
     "kafka",
     "rabbitmq",
     "bất đồng bộ",
     "async"
    ],
    [
     "rate limit"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Lợi ích chính của connection pool là gì?",
   "o": [
    "Tự động thêm index",
    "Tăng kích thước bảng",
    "Tái sử dụng kết nối, giảm overhead tạo/đóng kết nối",
    "Loại bỏ nhu cầu transaction"
   ],
   "a": 2,
   "e": "Tạo kết nối DB tốn chi phí; pool tái sử dụng chúng."
  },
  {
   "q": "Thư viện nào là connection pool phổ biến cho Java?",
   "o": [
    "Debezium",
    "Redlock",
    "Pinecone",
    "HikariCP"
   ],
   "a": 3,
   "e": "HikariCP và c3p0 là connection pool; Debezium là CDC."
  },
  {
   "q": "maximumPoolSize trong HikariCP là gì?",
   "o": [
    "Số kết nối tối đa trong pool",
    "Thời gian tối đa một kết nối tồn tại",
    "Số kết nối nhàn rỗi tối thiểu",
    "Thời gian chờ lấy kết nối"
   ],
   "a": 0,
   "e": "Các thông số còn lại lần lượt là maxLifetime, minimumIdle, connectionTimeout."
  },
  {
   "q": "connectionTimeout trong HikariCP quy định gì?",
   "o": [
    "Thời gian một kết nối idle trước khi bị loại",
    "Thời gian chờ tối đa để lấy một kết nối từ pool",
    "Tuổi thọ tối đa của kết nối",
    "Kích thước pool"
   ],
   "a": 1,
   "e": "Quá thời gian này thì ném lỗi khi không có kết nối rảnh."
  },
  {
   "q": "idleTimeout khác maxLifetime thế nào?",
   "o": [
    "idleTimeout: tổng thời gian tồn tại; maxLifetime: thời gian nhàn rỗi",
    "Hai tham số giống nhau",
    "idleTimeout: thời gian tối đa kết nối nhàn rỗi; maxLifetime: thời gian tối đa kết nối tồn tại",
    "idleTimeout là thời gian chờ lấy kết nối"
   ],
   "a": 2,
   "e": "maxLifetime áp dụng cho tuổi thọ tổng của kết nối trong pool."
  },
  {
   "q": "Trong cấu hình Spring Boot mẫu, minimum-idle: 5 nghĩa là:",
   "o": [
    "Tối đa 5 kết nối",
    "Timeout 5 giây",
    "Mỗi request dùng 5 kết nối",
    "Duy trì tối thiểu 5 kết nối nhàn rỗi"
   ],
   "a": 3,
   "e": "minimumIdle là số kết nối idle tối thiểu."
  },
  {
   "q": "Sharding là kỹ thuật:",
   "o": [
    "Phân chia dữ liệu theo chiều ngang ra nhiều DB instance",
    "Chia một bảng thành nhiều phần trong cùng một instance",
    "Sao chép toàn bộ dữ liệu sang slave",
    "Nén dữ liệu"
   ],
   "a": 0,
   "e": "Chia trong cùng instance là partitioning."
  },
  {
   "q": "Range-based sharding có nhược điểm lớn nhất là:",
   "o": [
    "Rất khó thêm shard mới",
    "Có thể phân bố không đều (hotspot)",
    "Không hỗ trợ range query",
    "Cần lookup service"
   ],
   "a": 1,
   "e": "Ưu điểm của nó là dễ triển khai và dễ thêm shard."
  },
  {
   "q": "Công thức shard_id = hash(user_id) % number_of_shards là của chiến lược nào?",
   "o": [
    "Range-based sharding",
    "Directory-based sharding",
    "Hash-based sharding",
    "Geographic sharding"
   ],
   "a": 2,
   "e": "Hash phân bố đều nhưng re-sharding khó."
  },
  {
   "q": "Nhược điểm của hash-based sharding là:",
   "o": [
    "Dễ gây hotspot",
    "Cần lookup service",
    "Chỉ dùng cho dữ liệu địa lý",
    "Khó thêm/bớt shard (re-sharding) và range query kém"
   ],
   "a": 3,
   "e": "Thay đổi số shard làm đổi kết quả hash."
  },
  {
   "q": "Ưu điểm của hash-based sharding:",
   "o": [
    "Phân bố dữ liệu đều, tránh hotspot",
    "Range query nhanh",
    "Dễ thêm shard mới nhất",
    "Linh hoạt nhất"
   ],
   "a": 0,
   "e": "Hash trải đều dữ liệu."
  },
  {
   "q": "Chiến lược sharding nào linh hoạt nhất nhưng lookup service có thể thành bottleneck?",
   "o": [
    "Range-based",
    "Directory-based",
    "Hash-based",
    "Geographic"
   ],
   "a": 1,
   "e": "Directory-based dùng bảng tra cứu shard."
  },
  {
   "q": "Geographic sharding mang lại lợi ích gì?",
   "o": [
    "Phân bố đều tuyệt đối",
    "Loại bỏ nhu cầu replication",
    "Giảm latency và tuân thủ data residency",
    "Tự động re-sharding"
   ],
   "a": 2,
   "e": "Người dùng được phục vụ từ shard gần họ."
  },
  {
   "q": "Nhược điểm của Geographic sharding là:",
   "o": [
    "Latency cao hơn",
    "Không tuân thủ data residency",
    "Không thể chia theo vùng",
    "Phân bố không đều nếu users tập trung ở một khu vực"
   ],
   "a": 3,
   "e": "Một khu vực đông user tạo hotspot."
  },
  {
   "q": "Trong Master-Slave replication, ai xử lý các thao tác ghi?",
   "o": [
    "Chỉ master",
    "Chỉ slave",
    "Cả master và slave",
    "Một proxy riêng"
   ],
   "a": 0,
   "e": "Slave thường xử lý đọc."
  },
  {
   "q": "Nhược điểm của Master-Slave replication là:",
   "o": [
    "Không có backup",
    "Replication lag và master là single point of failure cho write",
    "Không thể scale đọc",
    "Cần conflict resolution phức tạp"
   ],
   "a": 1,
   "e": "Conflict resolution là vấn đề của multi-master."
  },
  {
   "q": "Ưu điểm nào KHÔNG thuộc Master-Slave replication?",
   "o": [
    "Read scaling",
    "Backup tự động",
    "Write scaling",
    "Failover khi master lỗi"
   ],
   "a": 2,
   "e": "Write scaling là ưu điểm của multi-master."
  },
  {
   "q": "Nhược điểm chính của Multi-Master replication:",
   "o": [
    "Single point of failure cho write",
    "Không scale được ghi",
    "Không có high availability",
    "Phức tạp, cần conflict resolution khi write conflict"
   ],
   "a": 3,
   "e": "Nhiều master cùng ghi nên có thể xung đột."
  },
  {
   "q": "Partitioning khác Sharding ở điểm nào?",
   "o": [
    "Partitioning trong cùng một instance; sharding trên nhiều instance",
    "Partitioning trên nhiều instance; sharding trong cùng một instance",
    "Giống hệt nhau",
    "Partitioning chỉ cho NoSQL"
   ],
   "a": 0,
   "e": "Sharding giải quyết giới hạn của một server."
  },
  {
   "q": "Khi nào nên dùng Sharding thay vì Partitioning?",
   "o": [
    "Khi chỉ muốn dễ quản lý bảng",
    "Khi một instance không đủ xử lý tải hoặc dữ liệu quá lớn cho một server",
    "Khi bảng quá nhỏ",
    "Khi muốn tránh JOIN hoàn toàn"
   ],
   "a": 1,
   "e": "Partitioning phù hợp bảng lớn trong một instance."
  },
  {
   "q": "Sharding dọc (vertical) chia dữ liệu theo:",
   "o": [
    "Hàng của bảng ra nhiều server",
    "Vị trí địa lý",
    "Cột của bảng ra nhiều server",
    "Hash của key"
   ],
   "a": 2,
   "e": "Các shard liên kết bằng key chung như user_id."
  },
  {
   "q": "Nhược điểm của sharding dọc là:",
   "o": [
    "Phức tạp cross-shard join và rebalancing",
    "Phân bố không đều",
    "Cần lookup service",
    "Khả năng scale bị giới hạn bởi shard lớn nhất và không giải quyết số hàng lớn"
   ],
   "a": 3,
   "e": "Đó là nhược điểm của sharding ngang (cross-shard join, rebalancing)."
  },
  {
   "q": "Bảng Users: Shard A giữ (id, name, email), Shard B giữ (id, profile_picture, bio). Đây là:",
   "o": [
    "Sharding dọc",
    "Sharding ngang",
    "Hash-based",
    "Geographic"
   ],
   "a": 0,
   "e": "Chia theo cột."
  },
  {
   "q": "Cột phone_numbers chứa '090-123, 090-456' vi phạm dạng chuẩn nào?",
   "o": [
    "2NF",
    "1NF",
    "3NF",
    "Cả ba đều không vi phạm"
   ],
   "a": 1,
   "e": "1NF yêu cầu giá trị atomic."
  },
  {
   "q": "Bảng OrderDetails(OrderID, ProductID, ProductName) với ProductName chỉ phụ thuộc ProductID vi phạm:",
   "o": [
    "1NF",
    "3NF",
    "2NF",
    "Không vi phạm"
   ],
   "a": 2,
   "e": "Phụ thuộc một phần vào composite key vi phạm 2NF."
  },
  {
   "q": "2NF chỉ thực sự áp dụng cho bảng có đặc điểm nào?",
   "o": [
    "Khoá chính một cột",
    "Không có khoá chính",
    "Có nhiều index",
    "Khoá chính kết hợp (composite)"
   ],
   "a": 3,
   "e": "Phụ thuộc từng phần chỉ xảy ra khi khoá gồm nhiều cột."
  },
  {
   "q": "Employees(EmployeeID, DepartmentID, DepartmentLocation) vi phạm 3NF vì:",
   "o": [
    "DepartmentLocation phụ thuộc bắc cầu qua DepartmentID",
    "Có composite key",
    "Cột không atomic",
    "Thiếu index"
   ],
   "a": 0,
   "e": "Thuộc tính non-key phụ thuộc vào non-key khác."
  },
  {
   "q": "3NF yêu cầu:",
   "o": [
    "Đạt 1NF và không có phụ thuộc bắc cầu",
    "Đạt 2NF và không có phụ thuộc bắc cầu",
    "Mọi cột đều là khoá",
    "Không có JOIN"
   ],
   "a": 1,
   "e": "Cần cả 2NF."
  },
  {
   "q": "Nhược điểm của chuẩn hoá là:",
   "o": [
    "Tăng dư thừa dữ liệu",
    "Giảm toàn vẹn",
    "Tăng số JOIN, có thể chậm truy vấn đọc",
    "Gây update anomalies"
   ],
   "a": 2,
   "e": "Vì thế hệ read-heavy hay de-normalize."
  },
  {
   "q": "Hệ thống nào thường phi chuẩn hoá để tăng tốc truy vấn?",
   "o": [
    "Hệ thống chỉ ghi, cần toàn vẹn tuyệt đối",
    "Bảng cấu hình rất nhỏ",
    "Hệ thống không có JOIN",
    "Data warehousing (read-heavy)"
   ],
   "a": 3,
   "e": "Giảm số join để tăng tốc đọc."
  },
  {
   "q": "CDC thường nắm bắt thay đổi bằng cách nào?",
   "o": [
    "Đọc transaction log (binlog, WAL)",
    "Quét toàn bảng định kỳ bằng SELECT *",
    "Sao chép file dữ liệu thủ công",
    "Dùng trigger duy nhất trên mọi bảng"
   ],
   "a": 0,
   "e": "Đọc log không ảnh hưởng nhiều hiệu suất DB chính."
  },
  {
   "q": "Công cụ nào dùng cho CDC?",
   "o": [
    "HikariCP",
    "Debezium",
    "Redlock",
    "pgvector"
   ],
   "a": 1,
   "e": "Debezium, Kafka Connect, Maxwell là công cụ CDC."
  },
  {
   "q": "Ứng dụng nào KHÔNG phải của CDC?",
   "o": [
    "Đồng bộ dữ liệu sang Elasticsearch",
    "Invalidate cache",
    "Tăng số shard tự động",
    "Auditing lịch sử thay đổi"
   ],
   "a": 2,
   "e": "CDC phục vụ đồng bộ, analytics, cache, audit."
  },
  {
   "q": "Hypertable trong TimescaleDB là:",
   "o": [
    "Index đặc biệt cho vector",
    "Bảng chỉ đọc",
    "Một dạng materialized view thủ công",
    "Bảng chính tự động chia thành các chunk theo thời gian"
   ],
   "a": 3,
   "e": "Giúp quản lý và truy vấn dữ liệu lớn hiệu quả."
  },
  {
   "q": "Continuous Aggregates trong TimescaleDB làm gì?",
   "o": [
    "Tự động tính và lưu kết quả tổng hợp để tăng tốc query",
    "Tự động sharding",
    "Sao chép dữ liệu sang slave",
    "Mã hoá dữ liệu"
   ],
   "a": 0,
   "e": "Ví dụ trung bình mỗi giờ."
  },
  {
   "q": "TimescaleDB là gì so với PostgreSQL?",
   "o": [
    "Một hệ DB NoSQL độc lập, không dùng SQL",
    "Extension của PostgreSQL, vẫn dùng SQL",
    "Một connection pool",
    "Một công cụ CDC"
   ],
   "a": 1,
   "e": "Tối ưu cho time-series."
  },
  {
   "q": "Use case phù hợp với TimescaleDB là:",
   "o": [
    "Semantic search",
    "Phân quyền người dùng",
    "IoT và monitoring metrics",
    "Lưu ảnh nhị phân"
   ],
   "a": 2,
   "e": "Dữ liệu có dấu thời gian lớn."
  },
  {
   "q": "HNSW và IVF là gì trong Vector DB?",
   "o": [
    "Giao thức replication",
    "Kiểu lock",
    "Dạng chuẩn hoá",
    "Thuật toán index cho tìm kiếm gần đúng (ANN)"
   ],
   "a": 3,
   "e": "Giúp similarity search nhanh."
  },
  {
   "q": "Vector DB thường dùng cho:",
   "o": [
    "Semantic search, recommendation, RAG",
    "Chuẩn hoá 3NF",
    "Distributed lock",
    "Connection pooling"
   ],
   "a": 0,
   "e": "Tìm theo ý nghĩa thay vì từ khoá."
  },
  {
   "q": "Extension nào biến PostgreSQL thành vector database?",
   "o": [
    "TimescaleDB",
    "pgvector",
    "Debezium",
    "HikariCP"
   ],
   "a": 1,
   "e": "TimescaleDB dành cho time-series."
  },
  {
   "q": "Shared (S) lock có đặc điểm nào?",
   "o": [
    "Chỉ một giao dịch giữ",
    "Dùng cho INSERT/UPDATE/DELETE",
    "Nhiều giao dịch cùng giữ, chặn X lock",
    "Chặn cả S lock khác"
   ],
   "a": 2,
   "e": "X lock mới là độc quyền."
  },
  {
   "q": "Row-level lock so với table-level lock:",
   "o": [
    "Row-level đồng thời thấp nhất",
    "Table-level đồng thời cao nhất",
    "Table-level tốn overhead nhất",
    "Row-level đồng thời cao nhất nhưng tốn tài nguyên quản lý hơn"
   ],
   "a": 3,
   "e": "Table-level ít overhead nhưng concurrency thấp."
  },
  {
   "q": "Pessimistic locking phù hợp khi:",
   "o": [
    "Xung đột có khả năng xảy ra cao",
    "Xung đột rất hiếm",
    "Chỉ đọc",
    "Không dùng transaction"
   ],
   "a": 0,
   "e": "Khoá ngay khi đọc bằng SELECT ... FOR UPDATE."
  },
  {
   "q": "Nhược điểm của optimistic locking là:",
   "o": [
    "Giảm concurrency mạnh",
    "Cần retry ở tầng ứng dụng, có thể starvation",
    "Giữ khoá rất lâu",
    "Không dùng được version"
   ],
   "a": 1,
   "e": "Nếu version thay đổi, giao dịch thất bại và phải thử lại."
  },
  {
   "q": "Redlock hoặc Zookeeper thường dùng để làm gì?",
   "o": [
    "Chuẩn hoá bảng",
    "Tạo hypertable",
    "Triển khai distributed lock giữa nhiều instance",
    "Đọc binlog"
   ],
   "a": 2,
   "e": "Đảm bảo một thao tác chỉ do một tiến trình thực hiện."
  },
  {
   "q": "Yếu tố nào quan trọng nhất trong xử lý high concurrency DB?",
   "o": [
    "Tăng số lượng master vô hạn",
    "Tắt transaction",
    "Tăng timeout",
    "Query hiệu quả và đánh index hợp lý"
   ],
   "a": 3,
   "e": "Tài liệu nêu đây là yếu tố quan trọng nhất."
  },
  {
   "q": "Gửi email hoặc xử lý video nên xử lý thế nào để giảm tải DB?",
   "o": [
    "Đẩy vào message queue và xử lý bất đồng bộ",
    "Chạy đồng bộ trong transaction",
    "Khoá bảng",
    "Thêm index"
   ],
   "a": 0,
   "e": "Task không cần ngay đưa qua RabbitMQ/Kafka."
  }
 ]
};
