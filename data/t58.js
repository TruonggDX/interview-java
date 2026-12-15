window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t58"] = {
 "essays": [
  {
   "q": "Kafka là gì? Kể các thành phần chính.",
   "a": "Kafka là nền tảng streaming sự kiện phân tán (distributed event streaming platform), dùng để xây dựng pipeline dữ liệu real-time và ứng dụng streaming. Các thành phần chính: Broker (server Kafka, cluster gồm nhiều broker), Topic, Partition, Producer, Consumer, Consumer Group, Offset và ZooKeeper/KRaft để quản lý metadata.",
   "kw": [
    [
     "distributed",
     "phân tán"
    ],
    [
     "streaming",
     "event streaming"
    ],
    [
     "broker"
    ],
    [
     "topic"
    ],
    [
     "partition"
    ],
    [
     "producer",
     "consumer"
    ]
   ]
  },
  {
   "q": "Topic và Partition trong Kafka là gì? Vì sao cần chia partition?",
   "a": "Topic là danh mục (category) để publish message, tương tự một bảng trong database. Mỗi topic được chia thành nhiều partition, dữ liệu ghi tuần tự và bất biến (immutable) trong partition. Partition cho phép xử lý song song (parallelism), đảm bảo thứ tự trong partition và mở rộng (scalability) bằng cách thêm partition.",
   "kw": [
    [
     "topic"
    ],
    [
     "partition"
    ],
    [
     "immutable",
     "bất biến"
    ],
    [
     "song song",
     "parallel"
    ],
    [
     "thứ tự",
     "order"
    ]
   ]
  },
  {
   "q": "Consumer Group và Offset hoạt động thế nào?",
   "a": "Consumer Group là nhóm consumer cùng đọc một topic; mỗi message trong một partition chỉ được đọc bởi một consumer duy nhất trong group, nên group giúp chia tải (load balancing). Offset là vị trí của message trong partition, consumer dùng offset để theo dõi message nào đã xử lý và commit offset sau khi xử lý.",
   "kw": [
    [
     "consumer group",
     "nhóm consumer"
    ],
    [
     "offset"
    ],
    [
     "partition"
    ],
    [
     "một consumer",
     "one consumer",
     "duy nhất"
    ],
    [
     "commit"
    ]
   ]
  },
  {
   "q": "ZooKeeper và KRaft dùng để làm gì?",
   "a": "ZooKeeper/KRaft dùng để quản lý metadata của cluster như thông tin broker, topic, partition. ZooKeeper đang dần được thay thế bởi KRaft (Kafka tự quản lý metadata bằng Raft, không cần hệ thống ngoài).",
   "kw": [
    [
     "metadata"
    ],
    [
     "zookeeper"
    ],
    [
     "kraft"
    ],
    [
     "broker",
     "cluster"
    ]
   ]
  },
  {
   "q": "Kafka có những mức delivery guarantee nào?",
   "a": "At-most-once: tối đa một lần, có thể mất message. At-least-once: ít nhất một lần, có thể bị duplicate. Exactly-once semantics: xử lý chính xác một lần, đạt được nhờ idempotent producer kết hợp transactional writes.",
   "kw": [
    [
     "at-most-once",
     "tối đa một lần"
    ],
    [
     "at-least-once",
     "ít nhất một lần"
    ],
    [
     "exactly-once",
     "chính xác một lần"
    ],
    [
     "idempotent"
    ],
    [
     "transaction",
     "transactional"
    ]
   ]
  },
  {
   "q": "Các chế độ acks của Kafka Producer là gì và khác nhau ra sao?",
   "a": "acks=0 (fire and forget): không chờ xác nhận, nhanh nhất nhưng có thể mất message. acks=1: chờ leader xác nhận, cân bằng nhưng mất message nếu leader crash trước khi follower sao chép. acks=all (-1): chờ leader và toàn bộ ISR, bền nhất nhưng độ trễ cao nhất.",
   "kw": [
    [
     "acks=0",
     "fire and forget"
    ],
    [
     "acks=1",
     "leader"
    ],
    [
     "acks=all",
     "isr",
     "in-sync"
    ],
    [
     "độ bền",
     "durability"
    ],
    [
     "độ trễ",
     "latency"
    ]
   ]
  },
  {
   "q": "Khi nào dùng acks=all? Nên kết hợp cấu hình nào?",
   "a": "Dùng cho dữ liệu quan trọng như giao dịch tài chính, critical business data. Nên bật enable.idempotence=true cùng acks=all và đặt số replica tối thiểu trong ISR phải ack (min.insync.replicas, cấu hình ở topic/broker, ví dụ 2). Khi đó không mất message miễn là còn ít nhất một replica trong ISR hoạt động.",
   "kw": [
    [
     "acks=all",
     "all"
    ],
    [
     "idempotence",
     "idempotent"
    ],
    [
     "isr",
     "in-sync"
    ],
    [
     "min.insync.replicas",
     "min insync"
    ],
    [
     "financial",
     "tài chính",
     "critical"
    ]
   ]
  },
  {
   "q": "Producer chọn partition cho message như thế nào?",
   "a": "Không có key: message được gửi round-robin đến các partition. Có key: message cùng key luôn vào cùng một partition nên giữ được thứ tự xử lý. Ngoài ra có thể viết Custom Partitioner (implement Partitioner) để tự định nghĩa logic chọn partition.",
   "kw": [
    [
     "round-robin"
    ],
    [
     "key"
    ],
    [
     "cùng một partition",
     "same partition",
     "cùng partition"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "custom partitioner",
     "partitioner"
    ]
   ]
  },
  {
   "q": "Vì sao partitioning quan trọng?",
   "a": "Parallelism: nhiều consumer xử lý các partition khác nhau cùng lúc. Ordering: message cùng key giữ thứ tự trong một partition. Scalability: thêm partition để xử lý nhiều tải hơn.",
   "kw": [
    [
     "parallel",
     "song song"
    ],
    [
     "ordering",
     "thứ tự"
    ],
    [
     "scalab",
     "mở rộng"
    ],
    [
     "partition"
    ]
   ]
  },
  {
   "q": "Cách gửi message bằng KafkaTemplate và cách biết gửi thành công hay thất bại?",
   "a": "Dùng kafkaTemplate.send(topic, message) hoặc send(topic, key, message) để gửi kèm key. send là bất đồng bộ, trả về future (Spring Kafka 3.x là CompletableFuture, dùng whenComplete; bản 2.x là ListenableFuture với addCallback) để xử lý kết quả thành công hoặc lỗi khi gửi.",
   "kw": [
    [
     "kafkatemplate"
    ],
    [
     "send"
    ],
    [
     "key"
    ],
    [
     "callback",
     "future"
    ]
   ]
  },
  {
   "q": "Consumer trong Spring Kafka đọc message và commit offset thủ công như thế nào?",
   "a": "Dùng @KafkaListener(topics, groupId) trên method nhận message. Với manual commit, đặt enable.auto.commit=false và nhận tham số Acknowledgment, gọi acknowledgment.acknowledge() sau khi xử lý thành công. Nếu lỗi thì không commit để message có thể được xử lý lại.",
   "kw": [
    [
     "@kafkalistener",
     "kafkalistener"
    ],
    [
     "groupid",
     "group id",
     "group"
    ],
    [
     "acknowledgment",
     "acknowledge"
    ],
    [
     "enable.auto.commit",
     "auto commit",
     "manual"
    ],
    [
     "offset"
    ]
   ]
  },
  {
   "q": "auto.offset.reset earliest và latest khác nhau thế nào?",
   "a": "Cấu hình này quyết định consumer bắt đầu đọc từ đâu khi group chưa có offset đã commit. earliest đọc từ message đầu tiên của partition, latest chỉ đọc message mới đến sau khi consumer bắt đầu.",
   "kw": [
    [
     "auto.offset.reset",
     "offset reset"
    ],
    [
     "earliest"
    ],
    [
     "latest"
    ],
    [
     "offset"
    ]
   ]
  },
  {
   "q": "Bài toán Sync-to-Async (Request-Reply) với Kafka là gì và thách thức?",
   "a": "Booking Service nhận HTTP request (sync), phải gửi message Kafka (async) đến Reservation Service, rồi nhận message phản hồi qua Kafka và trả HTTP response trên cùng kết nối ban đầu. Thách thức: biết message phản hồi thuộc request HTTP nào, và làm sao thread HTTP chờ hiệu quả đến khi có phản hồi.",
   "kw": [
    [
     "sync",
     "đồng bộ"
    ],
    [
     "async",
     "bất đồng bộ"
    ],
    [
     "http"
    ],
    [
     "phản hồi",
     "reply",
     "response"
    ],
    [
     "chờ",
     "wait",
     "block"
    ]
   ]
  },
  {
   "q": "Giải pháp Correlation ID + CompletableFuture hoạt động ra sao?",
   "a": "Booking Service tạo correlationId (UUID), tạo CompletableFuture lưu vào ConcurrentHashMap với key là correlationId, gửi message kèm correlationId và replyTopic. Reservation Service xử lý rồi gửi phản hồi chứa cùng correlationId vào replyTopic. Consumer của Booking Service tìm Future theo correlationId và gọi future.complete(), thread HTTP đang future.get(timeout) được đánh thức và trả response.",
   "kw": [
    [
     "correlationid",
     "correlation id"
    ],
    [
     "completablefuture",
     "future"
    ],
    [
     "concurrenthashmap",
     "map"
    ],
    [
     "replytopic",
     "reply topic"
    ],
    [
     "complete"
    ],
    [
     "timeout",
     "get"
    ]
   ]
  },
  {
   "q": "Khi triển khai Request-Reply qua Kafka cần lưu ý gì?",
   "a": "Chống memory leak bằng cleanup các Future không bao giờ hoàn thành (timeout, mất message). Luôn đặt timeout cho future.get() để thread không bị block vô thời hạn. Xử lý cả success và error trong reply, làm Reservation Service idempotent để tránh duplicate booking khi retry, và monitor số pending request cùng timeout rate.",
   "kw": [
    [
     "memory leak",
     "cleanup",
     "dọn"
    ],
    [
     "timeout"
    ],
    [
     "error",
     "lỗi"
    ],
    [
     "idempotent",
     "idempotency"
    ],
    [
     "monitor",
     "giám sát"
    ]
   ]
  },
  {
   "q": "Kafka Error Handling trong Spring Kafka gồm những chiến lược nào?",
   "a": "Retry with backoff (thử lại với delay tăng dần, dùng @RetryableTopic với attempts và @Backoff), Dead Letter Queue/Topic (gửi message lỗi đến topic riêng để xử lý sau), Skip and Log (bỏ qua và log), Circuit Breaker (tạm dừng consumer khi quá nhiều lỗi).",
   "kw": [
    [
     "retry",
     "thử lại"
    ],
    [
     "backoff"
    ],
    [
     "dead letter",
     "dlq",
     "dlt"
    ],
    [
     "skip",
     "bỏ qua"
    ],
    [
     "circuit breaker"
    ]
   ]
  },
  {
   "q": "RabbitMQ là gì? Các thành phần chính?",
   "a": "RabbitMQ là message broker dùng giao thức AMQP, tập trung vào routing message phức tạp và đảm bảo message được deliver đúng consumer. Thành phần: Exchange (nhận message từ producer và route theo rule), Queue (lưu message đến khi consumer xử lý), Binding (nối exchange với queue), Routing Key và Message Acknowledgment.",
   "kw": [
    [
     "amqp"
    ],
    [
     "exchange"
    ],
    [
     "queue"
    ],
    [
     "binding"
    ],
    [
     "routing key"
    ],
    [
     "acknowledg"
    ]
   ]
  },
  {
   "q": "Các loại Exchange trong RabbitMQ?",
   "a": "Direct: route theo routing key khớp chính xác. Fanout: broadcast đến tất cả queue đã bind. Topic: route theo pattern matching của routing key. Headers: route dựa trên message headers.",
   "kw": [
    [
     "direct"
    ],
    [
     "fanout",
     "broadcast"
    ],
    [
     "topic",
     "pattern"
    ],
    [
     "headers",
     "header"
    ]
   ]
  },
  {
   "q": "So sánh RabbitMQ và Kafka.",
   "a": "RabbitMQ là message broker, xóa message sau khi consume, ordering theo queue, phù hợp task queue/RPC, đơn giản hơn. Kafka là event streaming platform, giữ message theo thời gian cấu hình, ordering theo partition, throughput rất cao, phù hợp event streaming/log aggregation, phức tạp hơn.",
   "kw": [
    [
     "broker"
    ],
    [
     "streaming"
    ],
    [
     "retention",
     "giữ lại",
     "xóa sau"
    ],
    [
     "queue",
     "partition"
    ],
    [
     "task queue",
     "log aggregation",
     "use case"
    ]
   ]
  },
  {
   "q": "Publish-Subscribe và Point-to-Point khác nhau thế nào trong Kafka?",
   "a": "Publish-Subscribe: một message gửi đến nhiều consumer; trong Kafka dùng nhiều consumer thuộc các group khác nhau (khác groupId) cùng đọc một topic. Point-to-Point: một message chỉ xử lý bởi một consumer; dùng nhiều consumer trong cùng group để load balancing.",
   "kw": [
    [
     "publish-subscribe",
     "pub/sub",
     "pubsub"
    ],
    [
     "point-to-point"
    ],
    [
     "group"
    ],
    [
     "groupid",
     "group id",
     "khác group"
    ],
    [
     "load balancing",
     "chia tải"
    ]
   ]
  },
  {
   "q": "Dead Letter Queue là gì? Cấu hình thế nào trong Spring Kafka?",
   "a": "DLQ là queue/topic riêng nhận các message không xử lý được sau khi retry để xử lý hoặc điều tra sau. Trong Spring Kafka dùng @RetryableTopic với dltTopicSuffix và dltStrategy, một handler (@DltHandler hoặc @KafkaListener) lắng nghe topic DLT để log, gửi cảnh báo.",
   "kw": [
    [
     "dead letter",
     "dlq",
     "dlt"
    ],
    [
     "retryabletopic",
     "retry"
    ],
    [
     "không xử lý",
     "lỗi",
     "fail"
    ],
    [
     "topic"
    ]
   ]
  },
  {
   "q": "Event-Driven Architecture là gì? Event Sourcing là gì?",
   "a": "EDA là kiến trúc trong đó các service giao tiếp qua events thay vì gọi trực tiếp. Event Sourcing lưu mọi thay đổi trạng thái dưới dạng chuỗi event (event store); trạng thái hiện tại được dựng lại (reconstruct) bằng cách apply lại các event theo thứ tự.",
   "kw": [
    [
     "event-driven",
     "eda"
    ],
    [
     "event sourcing"
    ],
    [
     "event store",
     "chuỗi event",
     "sequence of events"
    ],
    [
     "reconstruct",
     "apply",
     "dựng lại"
    ]
   ]
  },
  {
   "q": "CQRS là gì?",
   "a": "CQRS (Command Query Responsibility Segregation) tách biệt model cho thao tác ghi (command) và đọc (query). Command side xử lý ghi và publish event, query side đọc từ read model riêng, cho phép tối ưu và scale từng phía độc lập.",
   "kw": [
    [
     "cqrs"
    ],
    [
     "command"
    ],
    [
     "query"
    ],
    [
     "tách",
     "segregation",
     "separate"
    ],
    [
     "read",
     "write",
     "đọc",
     "ghi"
    ]
   ]
  },
  {
   "q": "Eventual Consistency là gì?",
   "a": "Dữ liệu giữa các service sẽ đồng bộ sau một khoảng thời gian chứ không ngay lập tức. Ví dụ Service A publish OrderCreatedEvent, Service B consume sau đó để cập nhật inventory nên dữ liệu nhất quán dần theo thời gian.",
   "kw": [
    [
     "eventual",
     "cuối cùng",
     "nhất quán dần"
    ],
    [
     "đồng bộ",
     "consistent",
     "consistency"
    ],
    [
     "event"
    ],
    [
     "không ngay",
     "sau một khoảng"
    ]
   ]
  },
  {
   "q": "Choreography và Orchestration khác nhau thế nào?",
   "a": "Choreography: các service tự quyết định hành động dựa trên events, phân tán (decentralized), ví dụ Payment và Inventory cùng lắng nghe order-created. Orchestration: một service trung tâm (orchestrator) điều phối workflow, gọi lần lượt các service (centralized).",
   "kw": [
    [
     "choreography"
    ],
    [
     "orchestration"
    ],
    [
     "decentralized",
     "phân tán"
    ],
    [
     "centralized",
     "trung tâm",
     "orchestrator"
    ],
    [
     "event"
    ]
   ]
  },
  {
   "q": "Kể các Integration Pattern (EIP) cơ bản.",
   "a": "Message Router/Content-Based Router (route theo header hoặc nội dung), Splitter (chia message lớn thành nhiều message nhỏ), Aggregator (gộp nhiều message thành một), Message Translator (chuyển đổi format message), Message Filter.",
   "kw": [
    [
     "router"
    ],
    [
     "splitter",
     "chia"
    ],
    [
     "aggregator",
     "gộp"
    ],
    [
     "translator",
     "chuyển đổi"
    ],
    [
     "enterprise integration",
     "eip"
    ]
   ]
  },
  {
   "q": "Các best practice khi dùng Kafka?",
   "a": "Dùng key cho message cần thứ tự; replication factor >= 3 cho production; bật idempotence; monitor consumer lag; dùng schema registry (Avro, Protobuf); có error handling và DLQ; tune batch size và linger.ms; dùng compression (snappy, lz4). Consumer nên xử lý idempotent và commit offset sau khi xử lý thành công.",
   "kw": [
    [
     "key"
    ],
    [
     "replication"
    ],
    [
     "idempotent",
     "idempotence"
    ],
    [
     "consumer lag",
     "lag"
    ],
    [
     "dlq",
     "dead letter"
    ],
    [
     "commit"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Trong Kafka, Partition có đặc điểm nào sau đây?",
   "o": [
    "Dữ liệu được ghi tuần tự và bất biến (immutable)",
    "Dữ liệu có thể sửa tại chỗ theo offset",
    "Mỗi partition chứa một bản sao toàn bộ topic",
    "Mỗi partition chỉ lưu đúng một message"
   ],
   "a": 0,
   "e": "Partition là log append-only, ghi tuần tự và không thể sửa."
  },
  {
   "q": "Trong một Consumer Group, một message của một partition được đọc bởi bao nhiêu consumer?",
   "o": [
    "Tất cả consumer trong group",
    "Chỉ một consumer duy nhất trong group",
    "Hai consumer ngẫu nhiên",
    "Số consumer bằng số replica"
   ],
   "a": 1,
   "e": "Mỗi partition được gán cho một consumer trong group tại một thời điểm."
  },
  {
   "q": "Offset trong Kafka là gì?",
   "o": [
    "Số lượng message trong topic",
    "Thời gian sống của message",
    "Vị trí của message trong partition",
    "Địa chỉ IP của broker"
   ],
   "a": 2,
   "e": "Consumer dùng offset để biết đã xử lý đến đâu."
  },
  {
   "q": "Thành phần nào đang dần thay thế ZooKeeper trong việc quản lý metadata của Kafka?",
   "o": [
    "Zuul",
    "Raftd",
    "Eureka",
    "KRaft"
   ],
   "a": 3,
   "e": "KRaft cho phép Kafka tự quản lý metadata, không cần ZooKeeper."
  },
  {
   "q": "Guarantee nào có thể làm message bị duplicate?",
   "o": [
    "At-least-once",
    "At-most-once",
    "Exactly-once",
    "Fire-and-forget không retry"
   ],
   "a": 0,
   "e": "At-least-once đảm bảo không mất nhưng retry có thể gây trùng; at-most-once thì có thể mất."
  },
  {
   "q": "Exactly-once semantics trong Kafka đạt được nhờ kết hợp gì?",
   "o": [
    "acks=0 và auto commit",
    "Idempotent producer và transactional writes",
    "Round-robin partitioner và retries=0",
    "Sticky session và JWT"
   ],
   "a": 1,
   "e": "Idempotence loại trùng khi retry, transaction đảm bảo ghi nguyên tử."
  },
  {
   "q": "Cấu hình nào của Producer quyết định mức đảm bảo message được ghi vào broker?",
   "o": [
    "auto.offset.reset",
    "group.id",
    "acks",
    "fetch.min.bytes"
   ],
   "a": 2,
   "e": "acks là cấu hình Producer về mức xác nhận."
  },
  {
   "q": "acks=0 phù hợp nhất với trường hợp nào?",
   "o": [
    "Giao dịch tài chính",
    "Đơn hàng thanh toán",
    "Dữ liệu audit bắt buộc",
    "Logging metrics không quan trọng, telemetry"
   ],
   "a": 3,
   "e": "acks=0 nhanh nhất nhưng có thể mất message nên chỉ dùng cho dữ liệu không quan trọng."
  },
  {
   "q": "Với acks=1, trường hợp nào có thể mất message?",
   "o": [
    "Leader crash sau khi gửi ack nhưng trước khi follower kịp sao chép",
    "Cả ISR crash sau khi sao chép xong",
    "Consumer commit sai offset",
    "Producer gửi message có key"
   ],
   "a": 0,
   "e": "Chỉ leader xác nhận nên dữ liệu chưa replicate có thể mất."
  },
  {
   "q": "acks=all chờ xác nhận từ đâu?",
   "o": [
    "Chỉ leader",
    "Leader và tất cả follower trong ISR",
    "Không chờ ai",
    "Chỉ một follower bất kỳ"
   ],
   "a": 1,
   "e": "ISR là tập In-Sync Replicas."
  },
  {
   "q": "Nhược điểm chính của acks=all là gì?",
   "o": [
    "Có thể mất message dễ nhất",
    "Không dùng được với idempotence",
    "Độ trễ cao nhất, hiệu suất thấp hơn",
    "Không dùng được với key"
   ],
   "a": 2,
   "e": "Phải chờ nhiều replica nên chậm hơn."
  },
  {
   "q": "Message không có key sẽ được Producer gửi đến partition theo cách nào?",
   "o": [
    "Luôn vào partition 0",
    "Theo hash của value",
    "Luôn vào partition cuối",
    "Round-robin"
   ],
   "a": 3,
   "e": "Không key thì phân phối round-robin."
  },
  {
   "q": "Điều gì đảm bảo thứ tự xử lý các message liên quan trong Kafka?",
   "o": [
    "Dùng cùng key để chúng vào cùng một partition",
    "Dùng nhiều topic khác nhau",
    "Tăng số consumer lên nhiều hơn số partition",
    "Đặt acks=0"
   ],
   "a": 0,
   "e": "Thứ tự chỉ được bảo đảm trong một partition."
  },
  {
   "q": "Để tự định nghĩa logic chọn partition, ta implement interface nào?",
   "o": [
    "Serializer",
    "Partitioner",
    "ConsumerInterceptor",
    "PartitionAssigner"
   ],
   "a": 1,
   "e": "CustomPartitioner implements Partitioner."
  },
  {
   "q": "Trong ví dụ CustomPartitioner, key bắt đầu bằng \"VIP\" được route đến đâu?",
   "o": [
    "Partition cuối cùng",
    "Partition ngẫu nhiên",
    "Partition 0",
    "Một topic khác"
   ],
   "a": 2,
   "e": "Code trả về 0 cho key VIP."
  },
  {
   "q": "Annotation nào dùng để consume message trong Spring Kafka?",
   "o": [
    "@KafkaConsumer",
    "@MessageMapping",
    "@EventHandler",
    "@KafkaListener"
   ],
   "a": 3,
   "e": "@KafkaListener(topics, groupId) khai báo consumer."
  },
  {
   "q": "Để commit offset thủ công trong Spring Kafka, ta gọi gì?",
   "o": [
    "acknowledgment.acknowledge()",
    "kafkaTemplate.commit()",
    "consumer.close()",
    "producer.flush()"
   ],
   "a": 0,
   "e": "Acknowledgment nhận vào tham số của listener."
  },
  {
   "q": "Với manual commit, khi xử lý message bị lỗi nên làm gì?",
   "o": [
    "Commit ngay để bỏ qua",
    "Không commit offset để có thể xử lý lại",
    "Tăng acks lên all",
    "Xóa topic"
   ],
   "a": 1,
   "e": "Chỉ commit sau khi xử lý thành công."
  },
  {
   "q": "auto.offset.reset=earliest nghĩa là gì?",
   "o": [
    "Chỉ đọc message mới nhất",
    "Luôn đọc lại sau mỗi lần poll",
    "Đọc từ message đầu tiên khi chưa có offset đã commit",
    "Bỏ qua mọi message cũ vĩnh viễn"
   ],
   "a": 2,
   "e": "latest mới là chỉ đọc message mới."
  },
  {
   "q": "Trong Request-Reply qua Kafka, Booking Service lưu CompletableFuture ở đâu?",
   "o": [
    "Trong database SQL",
    "Trong header HTTP",
    "Trong offset của consumer",
    "Trong ConcurrentHashMap với key là correlationId"
   ],
   "a": 3,
   "e": "Map thread-safe cho phép consumer thread tra cứu Future."
  },
  {
   "q": "Vì sao dùng ConcurrentHashMap cho pendingRequests?",
   "o": [
    "Được truy cập đồng thời bởi thread HTTP và Kafka consumer thread",
    "Để tự sort theo key",
    "Vì HashMap không cho phép key String",
    "Để lưu được giá trị null"
   ],
   "a": 0,
   "e": "Nhiều thread truy cập đồng thời nên cần thread-safe."
  },
  {
   "q": "Message gửi từ Booking Service cần chứa những thông tin nào để nhận phản hồi?",
   "o": [
    "Chỉ userId",
    "correlationId và replyTopic",
    "Chỉ timestamp",
    "Chỉ tên consumer group"
   ],
   "a": 1,
   "e": "correlationId để khớp request, replyTopic để biết topic trả về."
  },
  {
   "q": "Thread xử lý HTTP request chờ phản hồi bằng cách nào?",
   "o": [
    "Busy-wait vòng lặp while",
    "Gọi Thread.stop()",
    "future.get(timeout, unit): block đến khi Future xong hoặc hết giờ",
    "Gửi lại request liên tục"
   ],
   "a": 2,
   "e": "get có timeout tránh block vô hạn."
  },
  {
   "q": "Khi nhận reply với correlationId, Kafka consumer của Booking Service làm gì?",
   "o": [
    "Gửi lại request mới",
    "Xóa topic reply",
    "Commit transaction DB",
    "Tìm Future tương ứng trong map và gọi complete"
   ],
   "a": 3,
   "e": "complete làm thread HTTP đang chờ được đánh thức."
  },
  {
   "q": "Vì sao cần cleanup định kỳ pendingRequests?",
   "o": [
    "Để tránh memory leak do Future không bao giờ hoàn thành",
    "Để tăng throughput của Kafka",
    "Để tạo thêm partition",
    "Để thay đổi correlationId"
   ],
   "a": 0,
   "e": "Message mất hoặc timeout sẽ để lại entry trong map."
  },
  {
   "q": "Trong BookingController ví dụ, TimeoutException được trả về HTTP status nào?",
   "o": [
    "404 NOT_FOUND",
    "408 REQUEST_TIMEOUT",
    "500 INTERNAL_SERVER_ERROR",
    "409 CONFLICT"
   ],
   "a": 1,
   "e": "Code trả HttpStatus.REQUEST_TIMEOUT."
  },
  {
   "q": "Reservation Service nên xử lý thế nào để tránh duplicate booking khi message bị retry?",
   "o": [
    "Đặt acks=0",
    "Tắt consumer group",
    "Xử lý idempotent",
    "Bỏ correlationId"
   ],
   "a": 2,
   "e": "Idempotency giúp xử lý lặp không gây hiệu ứng phụ trùng."
  },
  {
   "q": "Annotation nào của Spring Kafka cấu hình retry nhiều attempts với backoff và DLT?",
   "o": [
    "@KafkaRetry",
    "@Transactional",
    "@EnableKafkaRetry",
    "@RetryableTopic"
   ],
   "a": 3,
   "e": "@RetryableTopic có attempts, backoff, dltStrategy."
  },
  {
   "q": "Với @Backoff(delay=1000, multiplier=2.0), thời gian chờ giữa các lần retry thay đổi thế nào?",
   "o": [
    "Tăng gấp đôi sau mỗi lần thử lại",
    "Giữ cố định 1 giây",
    "Giảm một nửa mỗi lần",
    "Ngẫu nhiên từ 0 đến 1 giây"
   ],
   "a": 0,
   "e": "Multiplier 2.0 nhân delay mỗi lần."
  },
  {
   "q": "Dead Letter Queue dùng để làm gì?",
   "o": [
    "Tăng tốc độ gửi message",
    "Chứa message không xử lý được để xử lý hoặc điều tra sau",
    "Tự động xóa message hết hạn",
    "Thay thế consumer group"
   ],
   "a": 1,
   "e": "DLQ là nơi cô lập message lỗi."
  },
  {
   "q": "Chiến lược error handling nào tạm dừng consumer khi có quá nhiều lỗi?",
   "o": [
    "Skip and Log",
    "Retry with Backoff",
    "Circuit Breaker",
    "Round-robin"
   ],
   "a": 2,
   "e": "Circuit breaker ngừng xử lý để tránh lỗi dây chuyền."
  },
  {
   "q": "RabbitMQ sử dụng giao thức nào?",
   "o": [
    "gRPC",
    "SMTP",
    "FTP",
    "AMQP"
   ],
   "a": 3,
   "e": "AMQP: Advanced Message Queuing Protocol."
  },
  {
   "q": "Exchange nào broadcast message đến tất cả queue đã bind?",
   "o": [
    "Fanout",
    "Direct",
    "Topic",
    "Headers"
   ],
   "a": 0,
   "e": "Fanout bỏ qua routing key."
  },
  {
   "q": "Trong RabbitMQ, Binding là gì?",
   "o": [
    "Kết nối TCP giữa producer và broker",
    "Liên kết giữa exchange và queue kèm routing key",
    "Bản sao của queue",
    "Cơ chế lưu offset"
   ],
   "a": 1,
   "e": "Binding định nghĩa quy tắc route."
  },
  {
   "q": "Use case điển hình của Kafka so với RabbitMQ là gì?",
   "o": [
    "Task queue nhỏ và RPC",
    "Gửi email transactional",
    "Event streaming, log aggregation",
    "Lưu trữ file nhị phân"
   ],
   "a": 2,
   "e": "RabbitMQ hợp task queue/RPC."
  },
  {
   "q": "Để nhiều service độc lập cùng nhận một event từ một topic (Publish-Subscribe), cần làm gì trong Kafka?",
   "o": [
    "Dùng cùng một groupId",
    "Dùng acks=0",
    "Dùng một partition duy nhất",
    "Dùng các groupId khác nhau cho từng consumer"
   ],
   "a": 3,
   "e": "Mỗi group nhận đủ bản sao stream."
  },
  {
   "q": "Để chia tải task giữa nhiều worker (Point-to-Point), cần làm gì?",
   "o": [
    "Các consumer dùng cùng một groupId",
    "Mỗi consumer một groupId khác",
    "Tắt partition",
    "Dùng Fanout Exchange"
   ],
   "a": 0,
   "e": "Cùng group thì mỗi message chỉ một consumer xử lý."
  },
  {
   "q": "Annotation @SendTo trong Spring Kafka dùng để làm gì?",
   "o": [
    "Gửi email",
    "Gửi giá trị trả về của listener sang topic khác",
    "Commit offset",
    "Tạo partition"
   ],
   "a": 1,
   "e": "Dùng cho Request-Reply và Message Translator."
  },
  {
   "q": "Event Sourcing là gì?",
   "o": [
    "Chỉ lưu trạng thái cuối cùng trong bảng",
    "Lưu log ứng dụng vào file",
    "Lưu mọi thay đổi trạng thái dưới dạng chuỗi event",
    "Cache kết quả query"
   ],
   "a": 2,
   "e": "Trạng thái được dựng lại bằng cách apply các event."
  },
  {
   "q": "Trong Event Sourcing, làm sao có trạng thái hiện tại của Order?",
   "o": [
    "Đọc dòng cuối của bảng",
    "Gọi API bên thứ ba",
    "Xóa các event cũ",
    "Apply lần lượt các event của order lên một object Order"
   ],
   "a": 3,
   "e": "Hàm reconstruct áp dụng events."
  },
  {
   "q": "CQRS tách biệt điều gì?",
   "o": [
    "Model cho thao tác đọc và ghi",
    "Frontend và backend",
    "Dev và prod",
    "Producer và broker"
   ],
   "a": 0,
   "e": "Command Query Responsibility Segregation."
  },
  {
   "q": "Eventual Consistency nghĩa là gì?",
   "o": [
    "Dữ liệu luôn nhất quán tức thì",
    "Dữ liệu sẽ nhất quán sau một khoảng thời gian, không ngay lập tức",
    "Dữ liệu không bao giờ nhất quán",
    "Chỉ nhất quán trong một node"
   ],
   "a": 1,
   "e": "Thường gặp khi các service giao tiếp qua event."
  },
  {
   "q": "Choreography khác Orchestration ở điểm nào?",
   "o": [
    "Choreography có orchestrator còn Orchestration thì không",
    "Cả hai đều dùng service trung tâm",
    "Choreography phân tán theo events, Orchestration có service trung tâm điều phối",
    "Cả hai đều không dùng event"
   ],
   "a": 2,
   "e": "Orchestrator như OrderOrchestrator gọi lần lượt các service."
  },
  {
   "q": "Pattern nào chia một message lớn thành nhiều message nhỏ?",
   "o": [
    "Aggregator",
    "Translator",
    "Router",
    "Splitter"
   ],
   "a": 3,
   "e": "Ví dụ BulkOrder tách thành từng order riêng."
  },
  {
   "q": "Pattern nào gộp nhiều message thành một?",
   "o": [
    "Aggregator",
    "Splitter",
    "Message Filter",
    "Content-Based Router"
   ],
   "a": 0,
   "e": "Ví dụ gom OrderItem thành Order hoàn chỉnh."
  },
  {
   "q": "Content-Based Router route message dựa trên gì?",
   "o": [
    "Địa chỉ IP của producer",
    "Nội dung của message",
    "Thứ tự partition",
    "Kích thước batch"
   ],
   "a": 1,
   "e": "Ví dụ order lớn hơn 10000 đi service high-value."
  },
  {
   "q": "Message Translator làm gì?",
   "o": [
    "Mã hóa mật khẩu",
    "Chia message",
    "Chuyển đổi format của message",
    "Gộp message"
   ],
   "a": 2,
   "e": "Ví dụ LegacyOrder sang ModernOrder."
  },
  {
   "q": "Replication factor khuyến nghị cho production theo best practices là bao nhiêu?",
   "o": [
    "1",
    "Đúng 2",
    "0",
    "Từ 3 trở lên"
   ],
   "a": 3,
   "e": "Đảm bảo chịu lỗi broker."
  },
  {
   "q": "Chỉ số nào nên monitor ở consumer theo best practices?",
   "o": [
    "Consumer lag",
    "Số dòng log",
    "Kích thước heap của producer",
    "Số lượng topic"
   ],
   "a": 0,
   "e": "Lag cho biết consumer chậm bao nhiêu so với producer."
  },
  {
   "q": "Schema Registry thường dùng với format nào?",
   "o": [
    "Chỉ plain text",
    "Avro, Protobuf",
    "Chỉ XML",
    "Chỉ CSV"
   ],
   "a": 1,
   "e": "Dùng để quản lý schema message."
  }
 ]
};
