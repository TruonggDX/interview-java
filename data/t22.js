window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t22"] = {
 "essays": [
  {
   "q": "Vì sao cần ứng dụng bất đồng bộ (async)?",
   "a": "Async cải thiện hiệu suất với tác vụ I/O-bound (gọi API, query DB, đọc/ghi file) vì thread không bị block mà được giải phóng xử lý request khác. Nó tăng khả năng mở rộng (scalability), khả năng phản hồi (responsiveness) và dùng tài nguyên hiệu quả hơn vì cần ít thread, ít bộ nhớ hơn.",
   "kw": [
    [
     "i/o",
     "io-bound",
     "i/o-bound"
    ],
    [
     "block"
    ],
    [
     "scalability",
     "mở rộng"
    ],
    [
     "responsiveness",
     "phản hồi"
    ],
    [
     "thread"
    ]
   ]
  },
  {
   "q": "Các bước implement async trong Spring Boot?",
   "a": "Bước 1: bật @EnableAsync trên class chính hoặc @Configuration. Bước 2: đánh dấu method cần chạy bất đồng bộ bằng @Async. Bước 3 (tùy chọn): cấu hình ThreadPoolTaskExecutor và chỉ định tên executor trong @Async(\"taskExecutor\").",
   "kw": [
    [
     "@enableasync",
     "enableasync"
    ],
    [
     "@async"
    ],
    [
     "threadpooltaskexecutor",
     "executor"
    ],
    [
     "thread pool",
     "threadpool"
    ]
   ]
  },
  {
   "q": "Điều kiện để @Async hoạt động đúng?",
   "a": "Method phải public và được gọi từ bean khác; không được gọi từ bên trong cùng class (self-invocation) vì khi đó proxy bị bỏ qua và method chạy đồng bộ. @Async hoạt động dựa trên proxy.",
   "kw": [
    [
     "public"
    ],
    [
     "self-invocation",
     "cùng class",
     "bên trong cùng"
    ],
    [
     "proxy"
    ],
    [
     "đồng bộ",
     "synchronous"
    ]
   ]
  },
  {
   "q": "Cấu hình ThreadPoolTaskExecutor cho @Async?",
   "a": "Tạo @Bean Executor là ThreadPoolTaskExecutor với setCorePoolSize, setMaxPoolSize, setQueueCapacity, setThreadNamePrefix rồi initialize(). Executor mặc định của Spring Framework thuần (SimpleAsyncTaskExecutor) tạo thread mới cho mỗi tác vụ nên cần tùy chỉnh để kiểm soát số thread (Spring Boot tự cấu hình sẵn một ThreadPoolTaskExecutor nhưng vẫn nên khai báo tường minh).",
   "kw": [
    [
     "corepoolsize",
     "core pool"
    ],
    [
     "maxpoolsize",
     "max pool"
    ],
    [
     "queuecapacity",
     "queue"
    ],
    [
     "threadnameprefix",
     "prefix"
    ],
    [
     "simpleasynctaskexecutor"
    ]
   ]
  },
  {
   "q": "Giải thích corePoolSize, maxPoolSize, queueCapacity.",
   "a": "corePoolSize là số thread luôn duy trì; khi hết core thread, tác vụ mới vào queue tới queueCapacity; khi queue đầy thì pool tăng thread tới maxPoolSize; vượt quá nữa thì bị từ chối (policy mặc định ném RejectedExecutionException, Spring bọc thành TaskRejectedException).",
   "kw": [
    [
     "corepoolsize",
     "core"
    ],
    [
     "maxpoolsize",
     "max"
    ],
    [
     "queuecapacity",
     "queue"
    ],
    [
     "rejected",
     "từ chối"
    ]
   ]
  },
  {
   "q": "Phân biệt sync và async.",
   "a": "Sync chạy tuần tự, thread bị block khi chờ I/O, cần nhiều thread hơn, code đơn giản, hợp với CPU-bound/ứng dụng đơn giản. Async chạy đồng thời, non-blocking, dùng ít thread hơn, scalability (khả năng mở rộng) tốt hơn, hợp I/O-bound nhưng code phức tạp hơn (concurrency, callback, Future).",
   "kw": [
    [
     "blocking",
     "block"
    ],
    [
     "non-blocking"
    ],
    [
     "tuần tự",
     "sequential"
    ],
    [
     "scalab",
     "mở rộng"
    ],
    [
     "i/o",
     "cpu"
    ]
   ]
  },
  {
   "q": "Xử lý exception trong method @Async trả về Future/CompletableFuture?",
   "a": "Exception xảy ra trên thread khác nên không bắt được bằng try-catch ở caller thông thường. Với Future/CompletableFuture, exception được bọc trong ExecutionException và ném ra khi gọi get(); lấy nguyên nhân bằng getCause(). Với CompletableFuture còn có thể dùng exceptionally/handle.",
   "kw": [
    [
     "future",
     "completablefuture"
    ],
    [
     "executionexception"
    ],
    [
     "get()",
     "get"
    ],
    [
     "getcause",
     "cause"
    ]
   ]
  },
  {
   "q": "Xử lý exception cho method @Async trả về void?",
   "a": "Với method trả về void (không có Future), implement AsyncUncaughtExceptionHandler (method handleUncaughtException(Throwable, Method, Object...)) rồi đăng ký bằng cách cho @Configuration @EnableAsync implements AsyncConfigurer và override getAsyncUncaughtExceptionHandler (và getAsyncExecutor).",
   "kw": [
    [
     "asyncuncaughtexceptionhandler"
    ],
    [
     "asyncconfigurer"
    ],
    [
     "getasyncuncaughtexceptionhandler",
     "handleuncaughtexception"
    ],
    [
     "void"
    ]
   ]
  },
  {
   "q": "Vì sao không thể try-catch ở caller để bắt exception của @Async void?",
   "a": "Vì method chạy trên thread khác với caller; caller trả về ngay sau khi submit tác vụ, nên exception không lan ngược về caller. Cần AsyncUncaughtExceptionHandler.",
   "kw": [
    [
     "thread khác",
     "thread"
    ],
    [
     "caller"
    ],
    [
     "asyncuncaughtexceptionhandler",
     "handler"
    ]
   ]
  },
  {
   "q": "Khi nào async không phù hợp?",
   "a": "Với tác vụ CPU-bound thuần hoặc ứng dụng đơn giản thì sync dễ hiểu hơn và async không mang lại nhiều lợi ích; async còn làm code phức tạp hơn do quản lý concurrency, exception và transaction context.",
   "kw": [
    [
     "cpu-bound",
     "cpu"
    ],
    [
     "phức tạp",
     "complex"
    ],
    [
     "đơn giản",
     "simple"
    ],
    [
     "concurrency"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Async đặc biệt hiệu quả với loại tác vụ nào?",
   "o": [
    "I/O-bound",
    "CPU-bound thuần",
    "Tính toán số học nặng",
    "Không có loại nào"
   ],
   "a": 0,
   "e": "Thread không phải block chờ I/O."
  },
  {
   "q": "Lợi ích nào KHÔNG phải của lập trình bất đồng bộ?",
   "o": [
    "Cải thiện scalability",
    "Tăng responsiveness",
    "Dùng tài nguyên hiệu quả hơn",
    "Code luôn đơn giản hơn code đồng bộ"
   ],
   "a": 3,
   "e": "Async thường làm code phức tạp hơn."
  },
  {
   "q": "Annotation nào bật hỗ trợ async trong Spring?",
   "o": [
    "@EnableScheduling",
    "@Async",
    "@EnableAsync",
    "@EnableThreads"
   ],
   "a": 2,
   "e": "Đặt trên class @Configuration hoặc class chính."
  },
  {
   "q": "Annotation nào đánh dấu method chạy bất đồng bộ?",
   "o": [
    "@EnableAsync",
    "@Async",
    "@Concurrent",
    "@Background"
   ],
   "a": 1,
   "e": "@EnableAsync chỉ để bật hỗ trợ."
  },
  {
   "q": "Điều kiện của method @Async trong tài liệu?",
   "o": [
    "Phải private",
    "Phải public và không gọi từ cùng class",
    "Phải static",
    "Phải trả về String"
   ],
   "a": 1,
   "e": "Self-invocation bỏ qua proxy."
  },
  {
   "q": "Gọi method @Async từ method khác trong cùng class sẽ ra sao?",
   "o": [
    "Chạy đồng bộ vì không qua proxy",
    "Chạy bất đồng bộ bình thường",
    "Ném BeanCreationException",
    "Chạy hai lần"
   ],
   "a": 0,
   "e": "@Async dựa trên AOP proxy."
  },
  {
   "q": "Executor mặc định khi không cấu hình (trong Spring Framework thuần) theo tài liệu là?",
   "o": [
    "ForkJoinPool.commonPool",
    "FixedThreadPool kích thước 1",
    "VirtualThreadExecutor",
    "SimpleAsyncTaskExecutor"
   ],
   "a": 3,
   "e": "Nó tạo thread mới cho mỗi tác vụ nên nên tùy chỉnh ThreadPoolTaskExecutor."
  },
  {
   "q": "Lớp nào để cấu hình thread pool cho @Async?",
   "o": [
    "ThreadPoolTaskScheduler chỉ dùng cho cron",
    "ExecutorUtils",
    "ThreadPoolTaskExecutor",
    "AsyncPoolFactory"
   ],
   "a": 2,
   "e": "Cấu hình core, max, queue."
  },
  {
   "q": "Cách chỉ định executor cụ thể cho method @Async?",
   "o": [
    "@Async(pool=\"taskExecutor\")",
    "@Executor(\"taskExecutor\")",
    "@Async(\"taskExecutor\")",
    "@Async.executor(taskExecutor)"
   ],
   "a": 2,
   "e": "Dùng tên bean executor."
  },
  {
   "q": "setThreadNamePrefix(\"AsyncThread-\") có tác dụng gì?",
   "o": [
    "Giới hạn số thread",
    "Đặt tiền tố tên thread để dễ debug/log",
    "Đặt độ ưu tiên",
    "Đặt timeout"
   ],
   "a": 1,
   "e": "Giúp nhận biết thread async."
  },
  {
   "q": "Thứ tự mở rộng của ThreadPoolExecutor?",
   "o": [
    "Core threads → queue → max threads",
    "Core → max → queue",
    "Max → core → queue",
    "Queue → core → max"
   ],
   "a": 0,
   "e": "Chỉ tạo thread vượt core khi queue đã đầy."
  },
  {
   "q": "Với core=5, max=10, queue=25, khi nào pool tạo thread thứ 6?",
   "o": [
    "Ngay khi task thứ 6 đến",
    "Khi queue có 1 phần tử",
    "Khi task thứ 10 đến",
    "Khi 5 thread core bận và queue đã đầy 25"
   ],
   "a": 3,
   "e": "Queue phải đầy trước khi tăng tới max."
  },
  {
   "q": "Ứng dụng đồng bộ có đặc điểm nào?",
   "o": [
    "Non-blocking",
    "Luôn dùng ít thread nhất",
    "Chạy các tác vụ độc lập đồng thời",
    "Thread bị block khi chờ I/O"
   ],
   "a": 3,
   "e": "Đây là đặc điểm blocking."
  },
  {
   "q": "Ứng dụng bất đồng bộ có nhược điểm nào?",
   "o": [
    "Tốn nhiều thread hơn",
    "Không scale được",
    "Code phức tạp hơn do quản lý concurrency, callback, Future",
    "Không dùng được cho I/O"
   ],
   "a": 2,
   "e": "Đánh đổi lấy hiệu suất."
  },
  {
   "q": "Tác vụ CPU-bound phù hợp hơn với?",
   "o": [
    "Luôn async",
    "Sync/đơn giản; async không giúp nhiều",
    "Chỉ chạy bằng @Async",
    "Chỉ chạy trong Filter"
   ],
   "a": 1,
   "e": "Async lợi nhất cho I/O-bound."
  },
  {
   "q": "Method @Async trả về CompletableFuture<String>, exception bên trong được xử lý thế nào khi gọi get()?",
   "o": [
    "Được bọc trong ExecutionException",
    "Ném trực tiếp RuntimeException gốc",
    "Bị nuốt im lặng",
    "Ném InterruptedException"
   ],
   "a": 0,
   "e": "Dùng getCause() lấy exception gốc."
  },
  {
   "q": "Trong ví dụ caller, lấy message gốc của exception qua?",
   "o": [
    "e.getCause().getMessage()",
    "e.getMessage() luôn là message gốc",
    "e.getRoot()",
    "e.getSource()"
   ],
   "a": 0,
   "e": "ExecutionException bọc nguyên nhân."
  },
  {
   "q": "Exception trong method @Async void được xử lý bằng gì?",
   "o": [
    "@ExceptionHandler trong @ControllerAdvice",
    "try-catch ở caller",
    "ErrorController",
    "AsyncUncaughtExceptionHandler"
   ],
   "a": 3,
   "e": "Không có Future nên cần handler riêng."
  },
  {
   "q": "Interface nào để cấu hình executor và exception handler chung cho async?",
   "o": [
    "WebMvcConfigurer",
    "SchedulingConfigurer",
    "AsyncConfigurer",
    "TaskDecorator"
   ],
   "a": 2,
   "e": "Override getAsyncExecutor và getAsyncUncaughtExceptionHandler."
  },
  {
   "q": "Method nào của AsyncUncaughtExceptionHandler nhận thông tin exception, method và tham số?",
   "o": [
    "onError",
    "handleUncaughtException",
    "catchAsync",
    "handleFailure"
   ],
   "a": 1,
   "e": "Chữ ký (Throwable, Method, Object...)."
  },
  {
   "q": "Tại sao Thread.sleep(5000) trong sendEmail @Async không làm chậm caller?",
   "o": [
    "Sleep bị bỏ qua",
    "Method chạy trên thread khác, caller trả về ngay",
    "Spring rút ngắn sleep",
    "Caller chờ bằng future ngầm"
   ],
   "a": 1,
   "e": "Caller không bị block."
  },
  {
   "q": "Kiểu trả về nào hợp lệ để caller lấy được kết quả từ @Async?",
   "o": [
    "CompletableFuture<T> hoặc Future<T>",
    "String trực tiếp",
    "int",
    "StringBuilder"
   ],
   "a": 0,
   "e": "Void hoặc Future/CompletableFuture là các kiểu hợp lệ."
  },
  {
   "q": "Đặt @EnableAsync ở đâu là hợp lệ?",
   "o": [
    "Chỉ trên interface",
    "Chỉ trên method @Async",
    "Chỉ trong file XML",
    "Class chính hoặc class @Configuration"
   ],
   "a": 3,
   "e": "Bất kỳ @Configuration nào."
  },
  {
   "q": "Điều nào đúng về self-invocation với @Async?",
   "o": [
    "Luôn hoạt động tốt",
    "Chỉ xảy ra với @Transactional",
    "Là lỗi thường gặp khiến method không chạy bất đồng bộ",
    "Chỉ xảy ra khi dùng Java 8"
   ],
   "a": 2,
   "e": "Giải pháp: tách ra bean khác."
  },
  {
   "q": "setQueueCapacity(25) quy định gì?",
   "o": [
    "Số thread tối đa",
    "Số tác vụ mỗi giây",
    "Sức chứa hàng đợi tác vụ chờ",
    "Kích thước heap"
   ],
   "a": 2,
   "e": "Tác vụ chờ trong queue khi core thread bận."
  },
  {
   "q": "Tài liệu nêu lợi ích 'Resource Efficiency' của async là?",
   "o": [
    "Tăng số thread để nhanh hơn",
    "Giảm số thread cần thiết nên giảm bộ nhớ",
    "Loại bỏ nhu cầu database",
    "Tự cache dữ liệu"
   ],
   "a": 1,
   "e": "Ít thread hơn xử lý cùng lượng request."
  },
  {
   "q": "Trong sync, vì sao cần nhiều thread hơn để xử lý nhiều request?",
   "o": [
    "Mỗi thread bị block khi chờ I/O",
    "Vì synchronized",
    "Vì GC",
    "Vì JIT"
   ],
   "a": 0,
   "e": "Thread không thể phục vụ request khác khi block."
  },
  {
   "q": "Trong ví dụ tài liệu, method nào được gọi để khởi tạo thread pool của ThreadPoolTaskExecutor trước khi trả về bean?",
   "o": [
    "start()",
    "run()",
    "open()",
    "initialize()"
   ],
   "a": 3,
   "e": "Ví dụ gọi executor.initialize(); (khi khai báo @Bean Spring cũng tự khởi tạo qua afterPropertiesSet, nhưng cần gọi tay nếu tạo ngoài container)."
  },
  {
   "q": "Điểm khác biệt chính giữa @Async và gọi method thường?",
   "o": [
    "@Async luôn nhanh hơn 10 lần",
    "@Async chạy sau khi transaction commit",
    "Không khác gì",
    "@Async chạy trên thread khác trong executor"
   ],
   "a": 3,
   "e": "Chạy qua TaskExecutor."
  },
  {
   "q": "Với void @Async không có handler cấu hình, exception thường?",
   "o": [
    "Ném về caller",
    "Rollback transaction của caller",
    "Chỉ bị log, caller không biết",
    "Dừng toàn bộ ứng dụng"
   ],
   "a": 2,
   "e": "Mặc định SimpleAsyncUncaughtExceptionHandler log lỗi."
  }
 ]
};
