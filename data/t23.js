window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t23"] = {
 "essays": [
  {
   "q": "Phân biệt fixedRate, fixedDelay và cron trong @Scheduled.",
   "a": "fixedRate tính chu kỳ cố định từ thời điểm task trước BẮT ĐẦU (nếu task chạy lâu hơn chu kỳ thì lần sau bị trễ, bắt đầu ngay khi lần trước xong; chỉ chạy chồng nhau (overlap) nếu method còn là @Async). fixedDelay chờ khoảng thời gian sau khi task trước KẾT THÚC nên luôn có khoảng nghỉ cố định giữa hai lần. cron dùng biểu thức linh hoạt, mặc định theo múi giờ hệ thống và có thể chỉ định zone.",
   "kw": [
    [
     "fixedrate"
    ],
    [
     "fixeddelay"
    ],
    [
     "cron"
    ],
    [
     "bắt đầu",
     "start"
    ],
    [
     "kết thúc",
     "end",
     "finish"
    ],
    [
     "overlap",
     "chồng"
    ]
   ]
  },
  {
   "q": "Làm sao bật scheduling trong Spring Boot?",
   "a": "Thêm @EnableScheduling lên class chính hoặc @Configuration, rồi đánh dấu method trong bean bằng @Scheduled (fixedRate/fixedDelay/cron). Có thể dùng initialDelay để trì hoãn lần chạy đầu sau khi app khởi động.",
   "kw": [
    [
     "@enablescheduling",
     "enablescheduling"
    ],
    [
     "@scheduled",
     "scheduled"
    ],
    [
     "initialdelay"
    ],
    [
     "bean",
     "@component"
    ]
   ]
  },
  {
   "q": "Thread pool mặc định của scheduled tasks và cách cấu hình?",
   "a": "Mặc định Spring dùng scheduler single-thread nên một job chạy lâu làm các job khác bị trễ. Cấu hình bằng SchedulingConfigurer.configureTasks, tạo ThreadPoolTaskScheduler (setPoolSize, setThreadNamePrefix, setRemoveOnCancelPolicy) và registrar.setTaskScheduler. Cần đảm bảo job idempotent khi chạy song song.",
   "kw": [
    [
     "single-thread",
     "một thread",
     "1 thread"
    ],
    [
     "schedulingconfigurer"
    ],
    [
     "threadpooltaskscheduler"
    ],
    [
     "poolsize",
     "pool size"
    ],
    [
     "idempotent"
    ]
   ]
  },
  {
   "q": "@Scheduled xử lý exception thế nào? Làm sao retry?",
   "a": "@Scheduled mặc định log exception và tiếp tục lần chạy sau, không retry tự động. Có thể tự viết vòng lặp retry với exponential backoff (delay *= 2) hoặc dùng Spring Retry (@Retryable/@Recover).",
   "kw": [
    [
     "log",
     "nuốt"
    ],
    [
     "không retry",
     "retry"
    ],
    [
     "backoff",
     "exponential"
    ],
    [
     "spring retry",
     "@retryable",
     "spring-retry"
    ],
    [
     "@recover",
     "recover"
    ]
   ]
  },
  {
   "q": "Vấn đề chạy trùng job trên nhiều instance và giải pháp ShedLock?",
   "a": "Trong môi trường multi-instance (K8s, autoscaling), @Scheduled chạy trên mọi instance nên job bị trùng. ShedLock dùng lock phân tán (vd JDBC LockProvider) để chỉ một instance chạy tại một thời điểm, cấu hình bằng @EnableSchedulerLock và @SchedulerLock(name, lockAtLeastFor, lockAtMostFor). Nên dùng usingDbTime để tránh lệch giờ giữa các node.",
   "kw": [
    [
     "shedlock"
    ],
    [
     "multi-instance",
     "nhiều instance"
    ],
    [
     "@schedulerlock",
     "schedulerlock"
    ],
    [
     "lockatmostfor",
     "lockatleastfor"
    ],
    [
     "lockprovider",
     "usingdbtime",
     "jdbc"
    ]
   ]
  },
  {
   "q": "Idempotency của scheduled job là gì và đạt được thế nào?",
   "a": "Idempotent nghĩa là chạy lại nhiều lần không gây tác dụng phụ khác biệt. Đạt được bằng checkpoint hoặc upsert theo key, đặc biệt quan trọng khi chạy song song hoặc retry.",
   "kw": [
    [
     "idempotent"
    ],
    [
     "checkpoint"
    ],
    [
     "upsert"
    ],
    [
     "tác dụng phụ",
     "side effect",
     "chạy lại"
    ]
   ]
  },
  {
   "q": "Cron expression của Spring có định dạng gì? Ví dụ chạy 8h sáng T2–T6 giờ VN?",
   "a": "Cron của Spring gồm 6 trường: giây phút giờ ngày tháng thứ (sec min hour day month weekday). Ví dụ: @Scheduled(cron = \"0 0 8 * * MON-FRI\", zone = \"Asia/Ho_Chi_Minh\"). Thuộc tính zone đảm bảo đúng múi giờ, nhất là khi có DST.",
   "kw": [
    [
     "6 trường",
     "6 field",
     "sec min hour"
    ],
    [
     "zone"
    ],
    [
     "asia/ho_chi_minh",
     "múi giờ",
     "timezone"
    ],
    [
     "mon-fri"
    ],
    [
     "dst",
     "daylight"
    ]
   ]
  },
  {
   "q": "Scheduling động (dynamic) với TaskScheduler thực hiện thế nào?",
   "a": "Inject TaskScheduler (mặc định là ThreadPoolTaskScheduler), dùng scheduler.schedule(task, new CronTrigger(cron, zoneId)) để tạo job lúc runtime và lưu ScheduledFuture vào Map (ConcurrentHashMap). Hủy bằng future.cancel(false). Phù hợp khi lịch cấu hình từ database/UI.",
   "kw": [
    [
     "taskscheduler"
    ],
    [
     "crontrigger"
    ],
    [
     "scheduledfuture"
    ],
    [
     "cancel"
    ],
    [
     "runtime",
     "động",
     "dynamic"
    ]
   ]
  },
  {
   "q": "Nguyên tắc cho job chạy lâu và không chặn scheduler thread?",
   "a": "Tránh block lâu trong thread scheduler: đẩy việc nặng sang queue (Kafka/RabbitMQ) hoặc @Async pool riêng, chia nhỏ dữ liệu theo batch và commit từng phần để giảm thời gian lock DB, đặt timeout/logging để phát hiện job treo.",
   "kw": [
    [
     "queue",
     "kafka",
     "rabbitmq"
    ],
    [
     "@async",
     "async"
    ],
    [
     "batch"
    ],
    [
     "timeout"
    ],
    [
     "lock"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng Quartz thay vì @Scheduled?",
   "a": "Dùng Quartz khi cần lịch trình phức tạp, misfire instructions, calendars; job persistence, clustering và failover chuẩn (JDBC JobStore); job workflow và quản trị qua UI. Dùng spring-boot-starter-quartz và cấu hình org.quartz.jobStore để bật clustering.",
   "kw": [
    [
     "quartz"
    ],
    [
     "misfire"
    ],
    [
     "clustering",
     "cluster"
    ],
    [
     "persistence",
     "jdbc jobstore",
     "jobstore"
    ],
    [
     "spring-boot-starter-quartz",
     "starter"
    ]
   ]
  },
  {
   "q": "Observability cho scheduled job gồm những gì?",
   "a": "Dùng Micrometer ghi metrics (counter số lần chạy thành công/thất bại, timer thời gian chạy), log có cấu trúc kèm correlation id để truy vết, và expose health/metrics qua Actuator cho Prometheus/Grafana.",
   "kw": [
    [
     "micrometer",
     "meterregistry"
    ],
    [
     "counter",
     "timer"
    ],
    [
     "correlation id"
    ],
    [
     "actuator"
    ],
    [
     "prometheus",
     "grafana"
    ]
   ]
  },
  {
   "q": "initialDelay trong @Scheduled có tác dụng gì?",
   "a": "initialDelay là thời gian chờ trước khi thực thi lần đầu sau khi ứng dụng khởi động, dùng kèm fixedRate/fixedDelay (vd fixedDelay=10_000, initialDelay=5_000).",
   "kw": [
    [
     "initialdelay"
    ],
    [
     "lần đầu",
     "first"
    ],
    [
     "khởi động",
     "startup"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "fixedRate=5000 tính chu kỳ từ thời điểm nào?",
   "o": [
    "Lúc task trước bắt đầu",
    "Lúc task trước kết thúc",
    "Lúc ứng dụng tắt",
    "Lúc cron kích hoạt"
   ],
   "a": 0,
   "e": "fixedDelay mới tính từ lúc kết thúc."
  },
  {
   "q": "fixedDelay=5000 tính 5 giây từ thời điểm nào?",
   "o": [
    "Khi task trước bắt đầu",
    "Khi có request đến",
    "Sau khi context refresh",
    "Sau khi task trước kết thúc"
   ],
   "a": 3,
   "e": "Do đó luôn có khoảng nghỉ cố định giữa hai lần chạy."
  },
  {
   "q": "Cùng một method @Scheduled(fixedRate=5000) chạy mất 12 giây (pool có nhiều thread, không @Async). Điều gì xảy ra?",
   "o": [
    "Spring mở thread khác chạy chồng lần mới sau mỗi 5 giây",
    "Spring hủy lần chạy đang dở",
    "Các lần sau bị trễ, lần mới bắt đầu ngay khi lần trước xong",
    "Ứng dụng ném exception và dừng scheduler"
   ],
   "a": 2,
   "e": "Cùng một method không tự chạy song song với chính nó; chỉ overlap nếu thêm @Async."
  },
  {
   "q": "Khi nào các lần chạy của cùng một job @Scheduled có thể chồng nhau?",
   "o": [
    "Task chạy ngắn hơn chu kỳ",
    "Khi method vừa @Scheduled vừa @Async (việc chạy ở pool khác)",
    "Luôn luôn với fixedRate",
    "Chỉ khi dùng cron"
   ],
   "a": 1,
   "e": "@Async đẩy việc sang executor khác nên lần lịch kế tiếp không phải chờ. Bình thường lần kế tiếp luôn chờ lần trước xong."
  },
  {
   "q": "Cron mặc định dùng múi giờ nào?",
   "o": [
    "UTC",
    "Múi giờ hệ thống",
    "GMT+7",
    "Múi giờ của client"
   ],
   "a": 1,
   "e": "Có thể chỉ định bằng thuộc tính zone."
  },
  {
   "q": "Annotation nào bật scheduling?",
   "o": [
    "@EnableScheduling",
    "@EnableAsync",
    "@Scheduled",
    "@EnableCron"
   ],
   "a": 0,
   "e": "Đặt trên class chính hoặc @Configuration."
  },
  {
   "q": "Cron của Spring có bao nhiêu trường?",
   "o": [
    "5",
    "7 bắt buộc",
    "4",
    "6"
   ],
   "a": 3,
   "e": "sec min hour day month weekday."
  },
  {
   "q": "Biểu thức \"0 0 2 * * *\" chạy khi nào?",
   "o": [
    "Mỗi 2 giờ",
    "Mỗi 2 phút",
    "Mỗi ngày lúc 02:00:00",
    "Mỗi giây thứ 2"
   ],
   "a": 2,
   "e": "Giây 0, phút 0, giờ 2."
  },
  {
   "q": "Biểu thức \"0 0 8 * * MON-FRI\" nghĩa là?",
   "o": [
    "8h sáng mỗi ngày kể cả cuối tuần",
    "8 giờ mỗi phút",
    "8h sáng từ thứ Hai đến thứ Sáu",
    "Thứ Hai và thứ Sáu 8 phút"
   ],
   "a": 2,
   "e": "Trường thứ 6 là weekday."
  },
  {
   "q": "Thuộc tính nào chỉ định múi giờ cho @Scheduled?",
   "o": [
    "timezone",
    "zone",
    "tz",
    "locale"
   ],
   "a": 1,
   "e": "zone = \"Asia/Ho_Chi_Minh\"."
  },
  {
   "q": "Mặc định scheduler của Spring dùng bao nhiêu thread?",
   "o": [
    "Một thread",
    "Số core CPU",
    "10 thread",
    "Không giới hạn"
   ],
   "a": 0,
   "e": "Một job chậm làm các job khác trễ."
  },
  {
   "q": "Interface nào để cấu hình scheduler thread pool?",
   "o": [
    "AsyncConfigurer",
    "WebMvcConfigurer",
    "TaskDecorator",
    "SchedulingConfigurer"
   ],
   "a": 3,
   "e": "Override configureTasks(ScheduledTaskRegistrar)."
  },
  {
   "q": "Lớp nào dùng để tạo thread pool cho scheduled tasks?",
   "o": [
    "ThreadPoolTaskExecutor là bắt buộc duy nhất",
    "ForkJoinTask",
    "TimerTask",
    "ThreadPoolTaskScheduler"
   ],
   "a": 3,
   "e": "Dùng setPoolSize, setThreadNamePrefix."
  },
  {
   "q": "Dùng thread pool cho scheduler cần lưu ý điều gì?",
   "o": [
    "Không cần quan tâm thứ tự",
    "Phải tắt cron",
    "Job phải idempotent để tránh xử lý dữ liệu trùng",
    "Phải dùng fixedRate"
   ],
   "a": 2,
   "e": "Các job chạy song song."
  },
  {
   "q": "Khi @Scheduled method ném exception, mặc định?",
   "o": [
    "Scheduler dừng vĩnh viễn",
    "Exception được log và lần sau vẫn chạy",
    "Tự động retry 3 lần",
    "Ứng dụng tắt"
   ],
   "a": 1,
   "e": "Không có retry tự động."
  },
  {
   "q": "Thư viện nào hỗ trợ @Retryable/@Recover?",
   "o": [
    "Spring Retry",
    "ShedLock",
    "Quartz",
    "Micrometer"
   ],
   "a": 0,
   "e": "spring-retry."
  },
  {
   "q": "Exponential backoff trong ví dụ thực hiện bằng?",
   "o": [
    "delay *= 2 sau mỗi lần thất bại",
    "delay = 0",
    "delay += 0",
    "Giữ delay không đổi"
   ],
   "a": 0,
   "e": "Mỗi lần thử chờ lâu hơn."
  },
  {
   "q": "Vấn đề lớn khi chạy @Scheduled trên nhiều instance?",
   "o": [
    "Job không bao giờ chạy",
    "Cron không hợp lệ",
    "Chỉ instance đầu chạy",
    "Job bị chạy trùng ở mọi instance"
   ],
   "a": 3,
   "e": "Cần distributed lock như ShedLock."
  },
  {
   "q": "ShedLock dùng để làm gì?",
   "o": [
    "Tăng tốc cron",
    "Retry job",
    "Đảm bảo chỉ một instance chạy job tại một thời điểm",
    "Tạo thread pool"
   ],
   "a": 2,
   "e": "Dùng lock chung trong DB/Redis..."
  },
  {
   "q": "Annotation nào của ShedLock đặt trên method job?",
   "o": [
    "@ShedLock",
    "@SchedulerLock",
    "@LockJob",
    "@EnableSchedulerLock"
   ],
   "a": 1,
   "e": "@EnableSchedulerLock bật tính năng trên config."
  },
  {
   "q": "lockAtMostFor trong @SchedulerLock có ý nghĩa gì?",
   "o": [
    "Thời gian tối thiểu giữ lock",
    "Thời gian tối đa giữ lock, kể cả khi node chết",
    "Thời gian chờ lấy lock",
    "Chu kỳ chạy job"
   ],
   "a": 1,
   "e": "Tránh lock bị kẹt mãi."
  },
  {
   "q": "lockAtLeastFor có ý nghĩa gì?",
   "o": [
    "Thời gian tối thiểu giữ lock sau khi job chạy",
    "Thời gian tối đa giữ lock",
    "Delay lần chạy đầu",
    "Timeout của query"
   ],
   "a": 0,
   "e": "Ngăn node khác chạy ngay sau do lệch giờ."
  },
  {
   "q": "usingDbTime() của JdbcTemplateLockProvider dùng để?",
   "o": [
    "Tăng tốc truy vấn",
    "Lưu log chạy",
    "Chọn múi giờ cho cron",
    "Dùng giờ của DB để tránh lệch giờ giữa các node"
   ],
   "a": 3,
   "e": "Đồng bộ thời gian khóa."
  },
  {
   "q": "Cách nào làm job idempotent?",
   "o": [
    "Chạy nhiều thread hơn",
    "Tắt log",
    "Dùng checkpoint hoặc upsert theo key",
    "Đặt fixedRate nhỏ"
   ],
   "a": 2,
   "e": "Chạy lại không gây tác dụng phụ."
  },
  {
   "q": "Cách tạo/cancel job lúc runtime?",
   "o": [
    "@Scheduled(cron=...) sửa trực tiếp",
    "Chỉ khởi động lại ứng dụng",
    "TaskScheduler với ScheduledFuture",
    "ShedLock"
   ],
   "a": 2,
   "e": "scheduler.schedule(task, CronTrigger)."
  },
  {
   "q": "Hủy một ScheduledFuture không ngắt task đang chạy dùng?",
   "o": [
    "cancel(true)",
    "cancel(false)",
    "stop()",
    "terminate()"
   ],
   "a": 1,
   "e": "cancel(false) không interrupt task đang chạy."
  },
  {
   "q": "CronTrigger trong scheduling động nhận tham số nào?",
   "o": [
    "Biểu thức cron và ZoneId",
    "Tên bean",
    "Số thread",
    "Tên queue"
   ],
   "a": 0,
   "e": "new CronTrigger(cron, ZoneId.of(...))."
  },
  {
   "q": "Bean TaskScheduler mặc định là kiểu nào?",
   "o": [
    "SimpleAsyncTaskExecutor",
    "ForkJoinPool",
    "ExecutorService cố định",
    "ThreadPoolTaskScheduler"
   ],
   "a": 3,
   "e": "Có thể tự khai báo để kiểm soát pool size."
  },
  {
   "q": "Với job nặng/lâu nên làm gì?",
   "o": [
    "Chạy trực tiếp trong scheduler thread, không timeout",
    "Tăng cron lên mỗi giây",
    "Tắt transaction",
    "Đẩy sang queue/@Async pool riêng, chia batch"
   ],
   "a": 3,
   "e": "Không chặn scheduler thread."
  },
  {
   "q": "Chia batch và commit từng phần giúp gì?",
   "o": [
    "Tăng thời gian lock",
    "Tắt idempotency",
    "Giảm thời gian lock database",
    "Tăng độ trễ cron"
   ],
   "a": 2,
   "e": "Transaction ngắn hơn."
  },
  {
   "q": "Quartz phù hợp khi nào?",
   "o": [
    "Chỉ một job in-memory đơn giản",
    "Cần persistence, clustering, misfire, calendars",
    "Không cần DB",
    "Chỉ cần delay 5 giây"
   ],
   "a": 1,
   "e": "@Scheduled đủ cho nhu cầu đơn giản."
  },
  {
   "q": "Starter nào của Spring Boot cho Quartz?",
   "o": [
    "spring-boot-starter-quartz",
    "spring-boot-starter-cron",
    "quartz-spring-boot",
    "spring-boot-starter-schedule"
   ],
   "a": 0,
   "e": "Cấu hình org.quartz.jobStore cho clustering."
  },
  {
   "q": "Clustering của Quartz thường dựa trên?",
   "o": [
    "JDBC JobStore",
    "RAMJobStore",
    "File tạm",
    "Cache cục bộ"
   ],
   "a": 0,
   "e": "RAMJobStore không chia sẻ giữa node."
  },
  {
   "q": "Metric nào phù hợp ghi thời gian chạy job với Micrometer?",
   "o": [
    "Gauge duy nhất",
    "Cron",
    "SchedulerLock",
    "Timer"
   ],
   "a": 3,
   "e": "meter.timer(\"jobs.duration\")."
  },
  {
   "q": "Counter jobs.run với tag success dùng để?",
   "o": [
    "Đo thời gian chạy",
    "Hủy job",
    "Đếm số lần chạy thành công/thất bại",
    "Retry job"
   ],
   "a": 2,
   "e": "Phân biệt bằng tag."
  },
  {
   "q": "Công cụ giám sát thường dùng với Actuator metrics?",
   "o": [
    "Hibernate",
    "Prometheus/Grafana",
    "JUnit",
    "Jackson"
   ],
   "a": 1,
   "e": "Expose metrics để giám sát."
  },
  {
   "q": "@Scheduled(fixedDelay=10_000, initialDelay=5_000) chạy lần đầu khi nào?",
   "o": [
    "Ngay lập tức",
    "5 giây sau khi khởi động",
    "10 giây sau khi khởi động",
    "Sau 15 giây"
   ],
   "a": 1,
   "e": "Các lần sau cách nhau 10 giây sau khi task kết thúc."
  }
 ]
};
