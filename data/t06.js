window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t06"] = {
 "essays": [
  {
   "q": "start() khác run() thế nào khi chạy thread?",
   "a": "start() yêu cầu JVM tạo một thread mới rồi gọi run() trong thread đó. Gọi run() trực tiếp chỉ là gọi method thường trong thread hiện tại, không có đa luồng. start() chỉ được gọi một lần, lần hai ném IllegalThreadStateException.",
   "kw": [
    [
     "start"
    ],
    [
     "run"
    ],
    [
     "thread mới",
     "new thread"
    ],
    [
     "illegalthreadstate",
     "một lần",
     "1 lần"
    ]
   ]
  },
  {
   "q": "Các cách tạo Thread trong Java và cách nào được khuyến khích?",
   "a": "Hai cách chính là implements Runnable (khuyến khích) và extends Thread. Runnable cho phép lớp kế thừa lớp khác vì Java đơn kế thừa, tách task khỏi thread, dùng được với lambda và Executor. Extends Thread chỉ nên dùng khi cần tùy biến hành vi Thread.",
   "kw": [
    [
     "runnable"
    ],
    [
     "extends thread",
     "kế thừa thread"
    ],
    [
     "đơn kế thừa",
     "single inheritance"
    ],
    [
     "lambda",
     "executor"
    ]
   ]
  },
  {
   "q": "Vì sao Runnable linh hoạt hơn extends Thread?",
   "a": "Runnable biểu diễn task chứ không phải thread nên cùng một task được tái sử dụng: chạy trên Thread mới, thread pool hay scheduler. Nó là functional interface nên dùng lambda, dễ test (gọi run() trực tiếp) và lớp vẫn kế thừa được lớp khác.",
   "kw": [
    [
     "task"
    ],
    [
     "functional interface",
     "lambda"
    ],
    [
     "tái sử dụng",
     "reuse"
    ],
    [
     "kế thừa",
     "extend"
    ],
    [
     "test"
    ]
   ]
  },
  {
   "q": "TimeUnit hữu ích gì khi quản lý thời gian ngủ của thread?",
   "a": "TimeUnit làm code dễ đọc (TimeUnit.MINUTES.sleep(5) thay cho 5*60*1000), tránh nhầm đơn vị ms/giây và cung cấp chuyển đổi như toMillis, toSeconds. Có thể nhận tham số unit linh hoạt trong method.",
   "kw": [
    [
     "timeunit"
    ],
    [
     "dễ đọc",
     "readab",
     "rõ ràng"
    ],
    [
     "đơn vị",
     "unit"
    ],
    [
     "chuyển đổi",
     "convert",
     "tomillis"
    ]
   ]
  },
  {
   "q": "So sánh Runnable và Callable.",
   "a": "Runnable có void run(), không trả giá trị và không ném checked exception. Callable<V> có V call() throws Exception, thường dùng với ExecutorService.submit() để nhận Future<V>. Exception của Callable được bọc trong ExecutionException khi gọi future.get().",
   "kw": [
    [
     "runnable"
    ],
    [
     "callable"
    ],
    [
     "trả về",
     "return",
     "giá trị"
    ],
    [
     "checked exception",
     "exception"
    ],
    [
     "future"
    ]
   ]
  },
  {
   "q": "Sự khác biệt giữa sleep() và wait()?",
   "a": "sleep() là static method của Thread, tạm dừng thread một khoảng thời gian nhưng KHÔNG giải phóng lock, tự thức dậy khi hết giờ. wait() là method của Object, phải gọi trong synchronized, giải phóng lock và chỉ thức dậy khi có notify()/notifyAll() (hoặc timeout). sleep dùng cho delay, wait dùng cho phối hợp thread.",
   "kw": [
    [
     "sleep"
    ],
    [
     "wait"
    ],
    [
     "lock",
     "monitor"
    ],
    [
     "notify"
    ],
    [
     "synchronized"
    ]
   ]
  },
  {
   "q": "Vì sao Producer-Consumer nên dùng wait/notify thay vì sleep polling?",
   "a": "Polling bằng sleep lãng phí CPU vì liên tục kiểm tra queue dù trống. Với wait/notifyAll, consumer chờ khi queue trống và producer đánh thức khi có item, theo hướng event-driven. wait() nên đặt trong vòng while để kiểm tra lại điều kiện.",
   "kw": [
    [
     "polling"
    ],
    [
     "wait"
    ],
    [
     "notify",
     "notifyall"
    ],
    [
     "cpu"
    ],
    [
     "while"
    ]
   ]
  },
  {
   "q": "Virtual Thread (Java 21+) là gì và khác Platform Thread thế nào?",
   "a": "Virtual thread là thread nhẹ do JVM quản lý, ánh xạ M-N lên một số ít carrier (OS) thread; platform thread ánh xạ 1-1 với OS thread, stack ~1MB. Khi virtual thread gặp blocking I/O, JVM park nó và carrier thread phục vụ virtual thread khác, nên có thể tạo hàng triệu thread với chi phí thấp.",
   "kw": [
    [
     "virtual thread"
    ],
    [
     "carrier",
     "os thread"
    ],
    [
     "m-n",
     "nhẹ",
     "lightweight"
    ],
    [
     "park",
     "blocking"
    ],
    [
     "platform"
    ]
   ]
  },
  {
   "q": "Khi nào nên và không nên dùng Virtual Threads? Pinning là gì?",
   "a": "Nên dùng cho I/O-bound với rất nhiều tác vụ đồng thời, code blocking vẫn scale tốt. Không giúp CPU-bound vì bị giới hạn số core. Pinning là virtual thread giữ chặt carrier thread; ở Java 21 xảy ra khi blocking trong synchronized hoặc gọi native method (JDK 24 đã khắc phục phần synchronized, JEP 491); nên tránh bằng ReentrantLock và hạn chế giữ monitor quanh I/O.",
   "kw": [
    [
     "i/o",
     "io"
    ],
    [
     "cpu-bound",
     "cpu"
    ],
    [
     "pinning",
     "pin"
    ],
    [
     "synchronized"
    ],
    [
     "native"
    ]
   ]
  },
  {
   "q": "Thread Safety là gì và các vấn đề thường gặp cần tránh?",
   "a": "Code thread-safe cho kết quả và trạng thái đúng bất kể số thread truy cập đồng thời và lịch scheduling. Các vấn đề gồm race condition, visibility (thread không thấy cập nhật của thread khác), atomicity (read-modify-write không nguyên tử) và reordering của compiler/CPU.",
   "kw": [
    [
     "thread-safe",
     "thread safe",
     "thread safety"
    ],
    [
     "race condition"
    ],
    [
     "visibility"
    ],
    [
     "atomic"
    ],
    [
     "reorder",
     "ordering"
    ]
   ]
  },
  {
   "q": "Nêu các cách đạt thread safety trong Java.",
   "a": "Dùng synchronized, các Lock (ReentrantLock, ReadWriteLock, StampedLock), volatile cho visibility, các lớp Atomic/LongAdder dựa trên CAS, concurrent collections, immutability (đối tượng bất biến) và thread confinement/ThreadLocal. Chọn công cụ theo nhu cầu: cờ đơn giản dùng volatile, counter dùng atomic/LongAdder, cần timeout/Condition dùng ReentrantLock.",
   "kw": [
    [
     "synchronized"
    ],
    [
     "lock",
     "reentrantlock"
    ],
    [
     "volatile"
    ],
    [
     "atomic",
     "cas"
    ],
    [
     "immutable",
     "bất biến"
    ],
    [
     "concurrent"
    ]
   ]
  },
  {
   "q": "volatile làm gì và khi nào không đủ?",
   "a": "volatile đảm bảo visibility và ngăn reordering cho đọc/ghi biến đơn lẻ: ghi của thread này được thread khác thấy ngay. Nó không đảm bảo atomicity cho thao tác phức hợp như count++ (read-modify-write) nên khi đó cần AtomicInteger hoặc synchronized. Hợp với cờ dừng, trạng thái đơn giản.",
   "kw": [
    [
     "volatile"
    ],
    [
     "visibility"
    ],
    [
     "atomic"
    ],
    [
     "count++",
     "i++",
     "phức hợp",
     "compound"
    ],
    [
     "cờ",
     "flag"
    ]
   ]
  },
  {
   "q": "Khi nào dùng ReentrantLock và ReadWriteLock thay vì synchronized?",
   "a": "ReentrantLock linh hoạt hơn: có tryLock(), timeout, interruptible, fairness và Condition (await/signal) cho nhiều điều kiện chờ; phải unlock trong finally. ReadWriteLock phù hợp khi đọc nhiều hơn ghi, cho phép nhiều reader song song và writer độc quyền.",
   "kw": [
    [
     "reentrantlock",
     "lock"
    ],
    [
     "trylock",
     "timeout"
    ],
    [
     "condition",
     "await"
    ],
    [
     "readwritelock",
     "read-write",
     "đọc"
    ],
    [
     "finally",
     "unlock"
    ]
   ]
  },
  {
   "q": "Double-checked locking Singleton hoạt động thế nào và vì sao cần volatile?",
   "a": "Double-checked locking: kiểm tra instance == null không khóa (fast path), nếu null thì vào synchronized và kiểm tra lại rồi mới tạo instance Singleton. Biến instance phải volatile để ngăn reordering khiến thread khác thấy object chưa khởi tạo đầy đủ (safe publication).",
   "kw": [
    [
     "double-checked",
     "double checked"
    ],
    [
     "synchronized"
    ],
    [
     "volatile"
    ],
    [
     "reorder",
     "reordering"
    ],
    [
     "singleton"
    ]
   ]
  },
  {
   "q": "Triển khai Singleton thread-safe bằng Holder idiom.",
   "a": "Dùng một static nested class SingletonHolder chứa static final INSTANCE; getInstance() trả về SingletonHolder.INSTANCE. JVM chỉ nạp và khởi tạo holder khi getInstance() được gọi lần đầu nên lazy và thread-safe mà không cần synchronized.",
   "kw": [
    [
     "holder"
    ],
    [
     "static"
    ],
    [
     "lazy"
    ],
    [
     "thread-safe",
     "thread safe"
    ],
    [
     "synchronized"
    ]
   ]
  },
  {
   "q": "Làm sao tránh lỗi check-then-act với concurrent collections?",
   "a": "Không dùng if (!map.containsKey(k)) map.put(k, v) vì đây là check-then-act, không nguyên tử giữa hai bước. Dùng thao tác nguyên tử của ConcurrentHashMap như computeIfAbsent(), putIfAbsent() hay compute() để toàn bộ kiểm tra và cập nhật là một compound action duy nhất.",
   "kw": [
    [
     "check-then-act",
     "check then act",
     "compound"
    ],
    [
     "computeifabsent",
     "putifabsent"
    ],
    [
     "concurrenthashmap"
    ],
    [
     "nguyên tử",
     "atomic"
    ]
   ]
  },
  {
   "q": "So sánh ConcurrentHashMap và Collections.synchronizedMap.",
   "a": "synchronizedMap khóa toàn bộ map cho mỗi thao tác nên concurrency thấp. ConcurrentHashMap dùng lock striping (Java 7) hoặc CAS và khóa từng bin (Java 8+), cho phép nhiều thao tác đồng thời, hiệu năng cao hơn.",
   "kw": [
    [
     "synchronizedmap"
    ],
    [
     "concurrenthashmap"
    ],
    [
     "lock striping",
     "striping",
     "cas"
    ],
    [
     "khóa toàn bộ",
     "toàn bộ map",
     "whole map"
    ],
    [
     "concurrency",
     "đồng thời"
    ]
   ]
  },
  {
   "q": "Deadlock là gì và cách ngăn chặn?",
   "a": "Deadlock là khi hai hay nhiều thread bị block mãi vì mỗi thread chờ tài nguyên mà thread kia đang giữ. Ngăn chặn bằng lock ordering (thứ tự lấy lock cố định), lock timeout với tryLock(timeout, unit) và tránh nested lock.",
   "kw": [
    [
     "deadlock"
    ],
    [
     "lock ordering",
     "thứ tự"
    ],
    [
     "trylock",
     "timeout"
    ],
    [
     "nested",
     "lồng"
    ]
   ]
  },
  {
   "q": "Các vấn đề thường gặp trong lập trình đa luồng là gì?",
   "a": "Gồm race condition (kết quả phụ thuộc thứ tự thực thi), deadlock, livelock (thread liên tục phản ứng nhưng không tiến triển), starvation (thread không bao giờ được chạy) và memory consistency errors (không thấy giá trị mới nhất do cache).",
   "kw": [
    [
     "race condition"
    ],
    [
     "deadlock"
    ],
    [
     "livelock"
    ],
    [
     "starvation"
    ],
    [
     "memory consistency",
     "visibility"
    ]
   ]
  },
  {
   "q": "Executor và ExecutorService khác nhau thế nào?",
   "a": "Executor chỉ có execute(Runnable) kiểu fire-and-forget. ExecutorService mở rộng Executor, thêm submit() trả Future (Runnable/Callable), invokeAll/invokeAny và quản lý vòng đời (shutdown, shutdownNow, awaitTermination), hủy task. Thực tế hầu như luôn dùng ExecutorService.",
   "kw": [
    [
     "executor"
    ],
    [
     "executorservice"
    ],
    [
     "submit",
     "future"
    ],
    [
     "shutdown",
     "vòng đời",
     "lifecycle"
    ],
    [
     "execute"
    ]
   ]
  },
  {
   "q": "Thread pool là gì và vì sao nên dùng? Kể các loại thread pool chính.",
   "a": "Thread pool là tập thread tạo sẵn và tái sử dụng để chạy task, giảm chi phí tạo/hủy thread, giới hạn tài nguyên và dễ quản lý. Các loại: fixed, cached (SynchronousQueue, idle 60s), single thread (tuần tự), scheduled (định kỳ/delay), work stealing (ForkJoinPool).",
   "kw": [
    [
     "thread pool"
    ],
    [
     "tái sử dụng",
     "reuse"
    ],
    [
     "fixed"
    ],
    [
     "cached"
    ],
    [
     "scheduled"
    ],
    [
     "work stealing",
     "workstealing"
    ]
   ]
  },
  {
   "q": "Khác biệt giữa execute() và submit() trong ExecutorService?",
   "a": "execute(Runnable) trả void và exception đi tới UncaughtExceptionHandler; không cancel hay lấy kết quả. submit(Runnable/Callable) trả Future<T>, exception được bọc trong Future và lấy qua get() dưới dạng ExecutionException, hỗ trợ cancel().",
   "kw": [
    [
     "execute"
    ],
    [
     "submit"
    ],
    [
     "future"
    ],
    [
     "executionexception",
     "exception"
    ],
    [
     "cancel"
    ]
   ]
  },
  {
   "q": "Cách shutdown thread pool đúng cách?",
   "a": "Gọi shutdown() để ngừng nhận task mới và cho task đang chạy/trong queue hoàn tất; awaitTermination(timeout) để chờ; nếu quá hạn gọi shutdownNow() để interrupt task đang chạy và lấy danh sách task chưa chạy. Nếu bị InterruptedException thì shutdownNow() và khôi phục interrupt flag.",
   "kw": [
    [
     "shutdown"
    ],
    [
     "shutdownnow"
    ],
    [
     "awaittermination"
    ],
    [
     "interrupt"
    ],
    [
     "graceful",
     "timeout"
    ]
   ]
  },
  {
   "q": "Các tham số quan trọng của ThreadPoolExecutor?",
   "a": "corePoolSize (số thread tối thiểu), maximumPoolSize (tối đa), keepAliveTime (thời gian sống của thread dư khi idle), workQueue (BlockingQueue chứa task), ThreadFactory và RejectedExecutionHandler (AbortPolicy mặc định, CallerRuns, Discard, DiscardOldest).",
   "kw": [
    [
     "corepoolsize",
     "core"
    ],
    [
     "maximumpoolsize",
     "maximum"
    ],
    [
     "keepalivetime",
     "keepalive"
    ],
    [
     "workqueue",
     "queue"
    ],
    [
     "rejectedexecutionhandler",
     "reject"
    ]
   ]
  },
  {
   "q": "Luồng xử lý một task trong ThreadPoolExecutor ra sao?",
   "a": "Nếu số thread < corePoolSize thì tạo thread mới; nếu đã đủ core thì đưa task vào workQueue; nếu queue đầy và số thread < maximumPoolSize thì tạo thêm thread; nếu đã đạt max và queue đầy thì gọi RejectedExecutionHandler.",
   "kw": [
    [
     "corepoolsize",
     "core"
    ],
    [
     "queue"
    ],
    [
     "maximumpoolsize",
     "maximum"
    ],
    [
     "reject"
    ]
   ]
  },
  {
   "q": "Cách xác định kích thước thread pool phù hợp?",
   "a": "CPU-bound: khoảng số core + 1. I/O-bound: cores * (1 + wait time / compute time) vì thread chờ I/O nhiều. Workload hỗn hợp bắt đầu từ heuristic (ví dụ cores*2) rồi load test và theo dõi metrics để tinh chỉnh, dùng bounded queue.",
   "kw": [
    [
     "cpu-bound",
     "cpu"
    ],
    [
     "i/o-bound",
     "io-bound",
     "i/o"
    ],
    [
     "cores",
     "availableprocessors"
    ],
    [
     "wait",
     "compute"
    ],
    [
     "load test",
     "monitor",
     "metrics"
    ]
   ]
  },
  {
   "q": "Thread trong pool có start() lại được không và vì sao được tái sử dụng?",
   "a": "Không, start() lần hai ném IllegalThreadStateException. Pool không start lại thread mà worker thread chạy vòng lặp vô tận liên tục lấy task từ workQueue (take() blocking) rồi chạy. Vòng lặp kết thúc khi bị interrupt hoặc timeout (keepAliveTime/allowCoreThreadTimeOut).",
   "kw": [
    [
     "illegalthreadstate",
     "một lần",
     "không"
    ],
    [
     "vòng lặp",
     "loop"
    ],
    [
     "workqueue",
     "queue",
     "take"
    ],
    [
     "interrupt",
     "timeout"
    ]
   ]
  },
  {
   "q": "allowCoreThreadTimeOut() khác keepAliveTime thế nào?",
   "a": "Mặc định keepAliveTime chỉ áp dụng cho thread vượt quá corePoolSize; core thread không bao giờ bị terminate khi idle. allowCoreThreadTimeOut(true) cho phép keepAliveTime áp dụng cả cho core thread nên pool có thể co về 0 thread, phù hợp load thay đổi.",
   "kw": [
    [
     "keepalivetime",
     "keepalive"
    ],
    [
     "core"
    ],
    [
     "allowcorethreadtimeout"
    ],
    [
     "idle"
    ],
    [
     "0 thread",
     "về 0",
     "zero"
    ]
   ]
  },
  {
   "q": "Vì sao không nên dùng Executors.newFixedThreadPool() trong production và giải pháp?",
   "a": "Nó dùng LinkedBlockingQueue không giới hạn nên khi task được submit nhanh hơn tốc độ xử lý, queue phình ra gây OutOfMemoryError, không có backpressure và không tune được. Giải pháp: tự tạo ThreadPoolExecutor với ArrayBlockingQueue có giới hạn, RejectedExecutionHandler (như CallerRunsPolicy) và ThreadFactory đặt tên.",
   "kw": [
    [
     "unbounded",
     "không giới hạn"
    ],
    [
     "outofmemory",
     "oom"
    ],
    [
     "backpressure"
    ],
    [
     "bounded",
     "arrayblockingqueue"
    ],
    [
     "threadpoolexecutor"
    ]
   ]
  },
  {
   "q": "Làm thế nào để xử lý exception trong thread pool?",
   "a": "Có bốn cách: try-catch bên trong task; gọi Future.get() để bắt ExecutionException (getCause() lấy exception gốc); ThreadFactory với UncaughtExceptionHandler (cho execute()); override afterExecute() trong ThreadPoolExecutor tùy biến. Nếu không xử lý, exception của submit() có thể bị nuốt.",
   "kw": [
    [
     "try-catch",
     "try catch"
    ],
    [
     "future",
     "get"
    ],
    [
     "executionexception"
    ],
    [
     "uncaughtexceptionhandler"
    ],
    [
     "afterexecute"
    ]
   ]
  },
  {
   "q": "ForkJoinPool khác ThreadPoolExecutor ở điểm nào?",
   "a": "ForkJoinPool dành cho parallel divide-and-conquer CPU-bound (RecursiveTask/RecursiveAction), mỗi thread có deque riêng và dùng work-stealing: thread rảnh lấy task từ thread khác. ThreadPoolExecutor dùng queue chung, phù hợp task độc lập và I/O-bound. Parallel stream dùng ForkJoinPool.commonPool().",
   "kw": [
    [
     "forkjoinpool",
     "fork join"
    ],
    [
     "work stealing",
     "work-stealing",
     "steal"
    ],
    [
     "deque",
     "queue"
    ],
    [
     "divide",
     "chia nhỏ",
     "recursive"
    ],
    [
     "cpu-bound",
     "cpu"
    ]
   ]
  },
  {
   "q": "Cách chẩn đoán và khắc phục thread pool exhaustion giờ cao điểm?",
   "a": "Chẩn đoán bằng thread dump (jstack) tìm thread BLOCKED/WAITING và theo dõi metrics (executor.active, pool.size, queue.size) qua Actuator/Micrometer. Khắc phục: non-blocking I/O (WebClient), chỉnh pool size theo loại task, dùng atomic thay synchronized, tách pool riêng, virtual threads, circuit breaker và backpressure.",
   "kw": [
    [
     "thread dump",
     "jstack"
    ],
    [
     "metrics",
     "actuator",
     "micrometer"
    ],
    [
     "blocking",
     "non-blocking"
    ],
    [
     "pool size",
     "kích thước"
    ],
    [
     "virtual thread",
     "circuit breaker",
     "backpressure"
    ]
   ]
  },
  {
   "q": "Future và CompletableFuture khác nhau thế nào? Synchronous và Asynchronous?",
   "a": "Future đại diện kết quả bất đồng bộ nhưng phải get() blocking để lấy. CompletableFuture hỗ trợ non-blocking, kết hợp chuỗi (supplyAsync, thenApply) và exceptionally. Synchronous là blocking (xong tác vụ này mới tới tác vụ kế); asynchronous là non-blocking, tận dụng tài nguyên tốt hơn cho I/O-bound.",
   "kw": [
    [
     "future"
    ],
    [
     "completablefuture"
    ],
    [
     "blocking",
     "non-blocking"
    ],
    [
     "thenapply",
     "composition",
     "chuỗi"
    ],
    [
     "synchronous",
     "đồng bộ"
    ],
    [
     "asynchronous",
     "bất đồng bộ"
    ]
   ]
  },
  {
   "q": "Làm thế nào bắt exception ném ra từ một thread khác?",
   "a": "Dùng Thread.UncaughtExceptionHandler, đặt cho một thread bằng setUncaughtExceptionHandler hoặc toàn cục bằng Thread.setDefaultUncaughtExceptionHandler. Handler được gọi với thread và exception khi run() kết thúc do exception chưa bắt; try-catch quanh start() không bắt được.",
   "kw": [
    [
     "uncaughtexceptionhandler"
    ],
    [
     "setdefault",
     "handler"
    ],
    [
     "thread"
    ],
    [
     "exception"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Sự khác biệt chính giữa gọi thread.start() và thread.run()?",
   "o": [
    "start() tạo thread mới và chạy run() trong thread đó; run() gọi trực tiếp chỉ chạy như method thường trong thread hiện tại",
    "start() chạy run() trong thread hiện tại, còn run() tạo thread mới",
    "Hai cách hoàn toàn giống nhau, chỉ khác tên gọi",
    "start() chỉ dùng cho Runnable, run() chỉ dùng cho Callable"
   ],
   "a": 0,
   "e": "start() nhờ JVM tạo thread mới; run() gọi trực tiếp không tạo thread nào."
  },
  {
   "q": "Gọi start() hai lần trên cùng một Thread instance sẽ xảy ra gì?",
   "o": [
    "Thread chạy lại lần thứ hai bình thường",
    "Ném IllegalThreadStateException",
    "Ném InterruptedException",
    "Lần gọi thứ hai bị bỏ qua âm thầm"
   ],
   "a": 1,
   "e": "Một Thread chỉ được start() đúng một lần."
  },
  {
   "q": "Đoạn code sau in ra gì?\n\nRunnable task = () -> System.out.println(Thread.currentThread().getName());\nThread t = new Thread(task);\nt.start();\ntask.run();",
   "o": [
    "Hai dòng đều là Thread-0",
    "Hai dòng đều là main",
    "Một dòng Thread-0 (từ thread mới) và một dòng main (từ lời gọi run() trực tiếp), thứ tự không xác định",
    "Chỉ in một dòng vì run() trực tiếp bị bỏ qua"
   ],
   "a": 2,
   "e": "start() chạy ở thread mới (Thread-0), task.run() chạy ở thread main."
  },
  {
   "q": "Lợi ích của TimeUnit.MINUTES.sleep(5) so với Thread.sleep(5 * 60 * 1000)?",
   "o": [
    "Không ném InterruptedException như Thread.sleep",
    "Không giải phóng lock khi ngủ, khác với Thread.sleep",
    "Chính xác hơn tới mức nanosecond so với Thread.sleep",
    "Dễ đọc, tránh nhầm đơn vị và có sẵn các phương thức chuyển đổi"
   ],
   "a": 3,
   "e": "TimeUnit giúp code rõ nghĩa; vẫn ném InterruptedException và vẫn giữ lock như Thread.sleep."
  },
  {
   "q": "TimeUnit.HOURS.toSeconds(2) trả về giá trị nào?",
   "o": [
    "7200",
    "120",
    "2000",
    "172800"
   ],
   "a": 0,
   "e": "2 giờ = 2 * 3600 = 7200 giây."
  },
  {
   "q": "Vì sao implements Runnable được khuyến khích hơn extends Thread?",
   "o": [
    "Vì Runnable chạy nhanh hơn Thread ở mọi trường hợp",
    "Cho phép lớp kế thừa lớp khác, tách task khỏi cơ chế quản lý thread và dùng được với Executor/lambda",
    "Vì Thread class là abstract nên không thể dùng được",
    "Vì Runnable tự động trả về kết quả của task"
   ],
   "a": 1,
   "e": "Java chỉ đơn kế thừa; Runnable là functional interface, tái sử dụng và test dễ hơn."
  },
  {
   "q": "Phát biểu nào về Runnable là SAI?",
   "o": [
    "Runnable là functional interface",
    "Runnable có thể được truyền cho Thread hoặc ExecutorService",
    "Runnable.run() có thể trả về giá trị và ném checked exception",
    "Cùng một Runnable có thể chạy trong nhiều thread khác nhau"
   ],
   "a": 2,
   "e": "run() là void và không được khai báo ném checked exception; đó là Callable."
  },
  {
   "q": "Khi nào extends Thread là hợp lý?",
   "o": [
    "Khi muốn dùng lambda expression",
    "Khi muốn đưa task vào thread pool",
    "Khi cần kế thừa thêm một lớp khác",
    "Khi cần tùy biến hành vi của chính Thread (override method của Thread)"
   ],
   "a": 3,
   "e": "Trường hợp hiếm; đa số nên dùng Runnable."
  },
  {
   "q": "Runnable là functional interface vì lý do nào?",
   "o": [
    "Chỉ có đúng một abstract method run()",
    "Nó được đánh dấu final",
    "Nó có phương thức trả về giá trị",
    "Nó kế thừa từ Thread"
   ],
   "a": 0,
   "e": "Interface có đúng một abstract method có thể gán bằng lambda."
  },
  {
   "q": "Điểm khác biệt giữa Callable<V> và Runnable?",
   "o": [
    "Callable chỉ chạy được bằng new Thread(), Runnable chỉ chạy được bằng ExecutorService",
    "Callable có call() trả về V và có thể ném checked exception; Runnable có run() void và không ném checked exception",
    "Callable không thể dùng lambda",
    "Runnable trả về Future<V>, Callable thì không"
   ],
   "a": 1,
   "e": "Callable thường dùng với ExecutorService.submit() để nhận Future<V>."
  },
  {
   "q": "Task ném IOException bên trong Callable được submit() sẽ được lấy ra thế nào?",
   "o": [
    "future.get() ném thẳng IOException",
    "Exception bị nuốt và get() trả về null",
    "future.get() ném ExecutionException, gọi getCause() để lấy IOException gốc",
    "Thread gọi submit() nhận exception ngay lập tức"
   ],
   "a": 2,
   "e": "Exception của task được bọc trong ExecutionException."
  },
  {
   "q": "Đoạn code sau cho kết quả gì?\n\nExecutorService ex = Executors.newFixedThreadPool(1);\nFuture<Integer> f = ex.submit(() -> 10 + 20);\nSystem.out.println(f.get());\nex.shutdown();",
   "o": [
    "In ra 10",
    "Không in gì vì Future luôn rỗng",
    "Biên dịch lỗi vì lambda không trả về giá trị",
    "In ra 30"
   ],
   "a": 3,
   "e": "Lambda trả về giá trị nên được hiểu là Callable<Integer>; get() trả 30."
  },
  {
   "q": "Điểm khác biệt chính giữa sleep() và wait()?",
   "o": [
    "sleep() không giải phóng lock, còn wait() giải phóng lock của monitor và phải gọi trong synchronized",
    "sleep() giải phóng lock, wait() thì giữ lock",
    "Cả hai đều giải phóng lock",
    "wait() là static method của Thread, sleep() là method của Object"
   ],
   "a": 0,
   "e": "sleep() là static của Thread; wait() là instance method của Object."
  },
  {
   "q": "wait() phải được gọi ở đâu?",
   "o": [
    "Ở bất kỳ đâu như sleep()",
    "Bên trong synchronized block/method của chính object đó",
    "Chỉ trong static method",
    "Chỉ trong main thread"
   ],
   "a": 1,
   "e": "Nếu không giữ monitor, sẽ ném IllegalMonitorStateException."
  },
  {
   "q": "Thread đang wait() trên object lock sẽ thức dậy khi nào?",
   "o": [
    "Chỉ sau một khoảng thời gian cố định",
    "Ngay khi thread khác gọi Thread.sleep()",
    "Khi thread khác gọi notify()/notifyAll() trên cùng object (hoặc hết timeout/bị interrupt)",
    "Khi thread khác gọi notify() trên bất kỳ object nào"
   ],
   "a": 2,
   "e": "notify phải gọi trên cùng object mà thread đang wait."
  },
  {
   "q": "Trong pattern Producer-Consumer, vì sao nên gọi wait() trong vòng lặp while thay vì if?",
   "o": [
    "Vì wait() luôn trả về ngay khi gọi",
    "Vì while giúp giải phóng lock nhanh hơn",
    "Vì if không biên dịch được với wait()",
    "Để kiểm tra lại điều kiện sau khi thức dậy (có thể bị đánh thức sai hoặc điều kiện đã bị thay đổi)"
   ],
   "a": 3,
   "e": "Cách dùng chuẩn là while (!condition) wait(); để tránh spurious wakeup và race."
  },
  {
   "q": "Dùng sleep() để polling trong Producer-Consumer có nhược điểm gì?",
   "o": [
    "Lãng phí CPU và không hiệu quả vì liên tục kiểm tra queue dù đang trống",
    "Gây ra deadlock chắc chắn",
    "Làm mất dữ liệu trong queue",
    "Không thể biên dịch"
   ],
   "a": 0,
   "e": "wait/notify là event-driven, thread chỉ thức dậy khi cần."
  },
  {
   "q": "Hai thread T1, T2: T1 giữ lock rồi Thread.sleep(3000) trong synchronized; T2 cố vào synchronized cùng lock. Điều gì xảy ra?",
   "o": [
    "T2 vào ngay lập tức",
    "T2 phải chờ khoảng 3 giây vì T1 vẫn giữ lock khi sleep",
    "T1 bị ném IllegalMonitorStateException",
    "Cả hai cùng vào synchronized block"
   ],
   "a": 1,
   "e": "sleep() không giải phóng lock."
  },
  {
   "q": "Điểm khác biệt về bộ nhớ giữa Platform Thread và Virtual Thread?",
   "o": [
    "Virtual thread tốn nhiều bộ nhớ hơn platform thread",
    "Hai loại tốn bộ nhớ giống nhau",
    "Platform thread ~1MB stack mỗi thread; virtual thread chỉ vài KB và stack mở rộng theo nhu cầu",
    "Platform thread không dùng stack"
   ],
   "a": 2,
   "e": "Vì vậy có thể tạo hàng trăm nghìn đến hàng triệu virtual thread."
  },
  {
   "q": "Mô hình ánh xạ của Virtual Thread (Java 21+) là gì?",
   "o": [
    "1-1 với OS thread",
    "Tất cả virtual thread chạy trên đúng một OS thread",
    "Mỗi virtual thread cần một process riêng",
    "M-N: nhiều virtual thread chia sẻ một số ít carrier (OS) thread"
   ],
   "a": 3,
   "e": "JVM scheduler (dựa trên ForkJoinPool) mount/unmount virtual thread lên carrier thread."
  },
  {
   "q": "Khi virtual thread gặp blocking I/O (loom-friendly) thì điều gì xảy ra?",
   "o": [
    "Virtual thread bị park/unmount, carrier thread được giải phóng để chạy virtual thread khác",
    "Carrier thread bị chặn cho đến khi I/O xong",
    "JVM ném lỗi",
    "Virtual thread bị hủy"
   ],
   "a": 0,
   "e": "Đây là lý do code blocking vẫn scale cao với I/O-bound."
  },
  {
   "q": "Virtual thread phù hợp nhất với loại tác vụ nào?",
   "o": [
    "CPU-bound nặng",
    "I/O-bound với rất nhiều tác vụ đồng thời (HTTP, JDBC, ...)",
    "Chỉ tác vụ chạy một lần duy nhất",
    "Tác vụ cần native call dài"
   ],
   "a": 1,
   "e": "Virtual thread không làm CPU nhanh hơn; CPU-bound vẫn bị giới hạn bởi số core."
  },
  {
   "q": "Điều nào có thể gây pinning (giữ chặt carrier thread) của virtual thread?",
   "o": [
    "Dùng ReentrantLock",
    "Gọi Thread.sleep() ở ngoài synchronized",
    "Blocking I/O bên trong synchronized block hoặc gọi native method (JNI)",
    "Dùng Executors.newVirtualThreadPerTaskExecutor()"
   ],
   "a": 2,
   "e": "Pinning xảy ra khi blocking trong synchronized (Java 21-23) hoặc native call; nên ưu tiên ReentrantLock, tránh giữ monitor lâu quanh I/O."
  },
  {
   "q": "Cách tạo executor chạy mỗi task trên một virtual thread riêng?",
   "o": [
    "Executors.newFixedThreadPool(1_000_000)",
    "Executors.newWorkStealingPool()",
    "Executors.newSingleThreadExecutor()",
    "Executors.newVirtualThreadPerTaskExecutor()"
   ],
   "a": 3,
   "e": "Có thể dùng try-with-resources vì ExecutorService là AutoCloseable từ Java 19+."
  },
  {
   "q": "Đoạn code sau có vấn đề gì?\n\nclass Counter {\n    private int count = 0;\n    public void increment() { count++; }\n}\n// nhiều thread gọi increment()",
   "o": [
    "Race condition vì count++ gồm read-modify-write không nguyên tử",
    "Deadlock",
    "Biên dịch lỗi vì thiếu synchronized",
    "Không có vấn đề gì vì int là kiểu nguyên thủy"
   ],
   "a": 0,
   "e": "Hai thread có thể đọc cùng giá trị và ghi đè lẫn nhau, mất cập nhật."
  },
  {
   "q": "volatile đảm bảo điều gì?",
   "o": [
    "Atomicity cho mọi thao tác phức hợp",
    "Visibility và ordering cho đọc/ghi đơn lẻ, nhưng không đảm bảo atomicity cho thao tác phức hợp như i++",
    "Mutual exclusion giống synchronized",
    "Không đảm bảo gì ngoài tốc độ"
   ],
   "a": 1,
   "e": "volatile i++ vẫn là race condition; cần AtomicInteger hoặc lock."
  },
  {
   "q": "Nếu bỏ volatile ở cờ running trong while (running) { ... } thì có thể xảy ra gì?",
   "o": [
    "Chương trình luôn dừng đúng lúc",
    "Ném IllegalStateException",
    "Vòng lặp có thể không bao giờ dừng vì thread không thấy giá trị false mới do cache/reordering",
    "Biến bị ghi hỏng thành giá trị ngẫu nhiên"
   ],
   "a": 2,
   "e": "Đây là vấn đề visibility."
  },
  {
   "q": "Công cụ nào tốt nhất cho bộ đếm chịu contention rất cao?",
   "o": [
    "volatile long",
    "HashMap",
    "Thread.sleep()",
    "LongAdder"
   ],
   "a": 3,
   "e": "LongAdder phân tán cập nhật qua nhiều cell nên tốt hơn AtomicLong dưới contention cao."
  },
  {
   "q": "Khác biệt khi dùng ReentrantLock so với synchronized?",
   "o": [
    "ReentrantLock có tryLock(), timeout, fairness, interruptible và Condition; nhưng phải tự unlock trong finally",
    "ReentrantLock tự động unlock khi ra khỏi block",
    "ReentrantLock không hỗ trợ reentrancy",
    "synchronized hỗ trợ tryLock còn ReentrantLock thì không"
   ],
   "a": 0,
   "e": "Quên unlock trong finally là lỗi thường gặp."
  },
  {
   "q": "Khi nào nên dùng ReentrantReadWriteLock?",
   "o": [
    "Khi chỉ có một thread duy nhất",
    "Khi tải đọc nhiều hơn ghi: nhiều reader đọc song song, writer độc quyền",
    "Khi ghi nhiều hơn đọc rất nhiều",
    "Khi cần cấm hoàn toàn mọi lần đọc"
   ],
   "a": 1,
   "e": "Đọc song song không chặn nhau; ghi cần khóa độc quyền."
  },
  {
   "q": "Singleton double-checked locking cần biến instance khai báo thế nào để đúng?",
   "o": [
    "private static Singleton INSTANCE (không cần volatile)",
    "private static final Singleton INSTANCE = null",
    "private static volatile Singleton INSTANCE",
    "private Singleton INSTANCE (non-static)"
   ],
   "a": 2,
   "e": "volatile ngăn reordering khiến thread khác thấy object chưa khởi tạo đầy đủ."
  },
  {
   "q": "Ưu điểm của Initialization-on-demand holder idiom cho Singleton?",
   "o": [
    "Cần synchronized trên mỗi lần getInstance()",
    "Khởi tạo instance ngay khi nạp lớp ngoài (eager)",
    "Chỉ thread-safe nếu dùng volatile",
    "Lazy, thread-safe nhờ cơ chế khởi tạo lớp của JVM và không cần synchronized"
   ],
   "a": 3,
   "e": "Lớp SingletonHolder chỉ được nạp lần đầu khi getInstance() được gọi."
  },
  {
   "q": "Cách nào đúng để làm 'check-then-act' an toàn với ConcurrentHashMap?",
   "o": [
    "Dùng computeIfAbsent()",
    "if (!map.containsKey(k)) map.put(k, v);",
    "synchronized chỉ quanh put()",
    "Đọc map.get(k) hai lần liên tiếp"
   ],
   "a": 0,
   "e": "containsKey rồi put không nguyên tử; computeIfAbsent thì có."
  },
  {
   "q": "Đối tượng bất biến (immutable) có đặc điểm nào về thread safety?",
   "o": [
    "Luôn cần synchronized khi đọc",
    "Tự nhiên thread-safe, chia sẻ giữa các thread mà không cần khóa",
    "Chỉ thread-safe nếu khai báo volatile",
    "Không thể chia sẻ giữa các thread"
   ],
   "a": 1,
   "e": "Trạng thái không đổi nên không có race condition."
  },
  {
   "q": "Collections.synchronizedMap() so với ConcurrentHashMap?",
   "o": [
    "synchronizedMap có hiệu năng cao hơn ConcurrentHashMap",
    "ConcurrentHashMap khóa toàn bộ map mỗi thao tác",
    "synchronizedMap khóa toàn bộ map mỗi thao tác (concurrency thấp); ConcurrentHashMap khóa mịn/CAS cho phép nhiều thao tác ghi đồng thời",
    "Hai loại giống hệt nhau về cơ chế"
   ],
   "a": 2,
   "e": "ConcurrentHashMap dùng lock striping (Java 7) hoặc CAS + khóa từng bin (Java 8+)."
  },
  {
   "q": "Deadlock là gì?",
   "o": [
    "Thread chạy quá chậm nhưng vẫn tiến triển",
    "Thread liên tục đổi trạng thái để nhường nhau",
    "Thread không bao giờ được cấp CPU vì ưu tiên thấp",
    "Hai hoặc nhiều thread bị block mãi mãi vì mỗi thread chờ tài nguyên mà thread khác đang giữ"
   ],
   "a": 3,
   "e": "Phương án đúng là mô tả deadlock; mô tả thread liên tục nhường nhau là livelock, thread không bao giờ được cấp CPU là starvation."
  },
  {
   "q": "Cách nào KHÔNG giúp ngăn deadlock?",
   "o": [
    "Giữ nhiều lock cùng lúc và lấy lock theo thứ tự ngẫu nhiên mỗi lần",
    "Lock ordering cố định",
    "Dùng tryLock(timeout, unit)",
    "Tránh nested lock"
   ],
   "a": 0,
   "e": "Thứ tự lock không nhất quán là nguyên nhân kinh điển gây deadlock."
  },
  {
   "q": "Livelock khác Starvation ra sao?",
   "o": [
    "Livelock là thread bị block vĩnh viễn, starvation là thread chạy vô hạn",
    "Livelock: các thread liên tục phản ứng lẫn nhau nhưng không tiến triển; Starvation: một thread không bao giờ được thực thi vì thread khác luôn được ưu tiên",
    "Hai khái niệm đồng nghĩa",
    "Livelock chỉ xảy ra với single thread"
   ],
   "a": 1,
   "e": "Cả hai khác deadlock ở chỗ thread không bị block cứng trên lock."
  },
  {
   "q": "Executor khác ExecutorService thế nào?",
   "o": [
    "Executor có shutdown(), ExecutorService thì không",
    "Executor trả về Future, ExecutorService trả void",
    "Executor chỉ có execute(Runnable); ExecutorService thêm submit() trả Future, invokeAll/Any và quản lý vòng đời (shutdown)",
    "Hai interface hoàn toàn giống nhau"
   ],
   "a": 2,
   "e": "ExecutorService mở rộng Executor."
  },
  {
   "q": "Khác biệt giữa execute() và submit()?",
   "o": [
    "execute() trả Future, submit() trả void",
    "submit() không nhận Runnable",
    "Cả hai nuốt exception như nhau",
    "execute() trả void, exception đi tới UncaughtExceptionHandler; submit() trả Future và exception được gói trong Future (lấy qua get())"
   ],
   "a": 3,
   "e": "submit() cho phép cancel, kiểm tra kết quả."
  },
  {
   "q": "Task chạy bằng submit(Runnable) ném RuntimeException mà không ai gọi future.get() thì sao?",
   "o": [
    "Exception bị 'nuốt' trong Future, không in ra console",
    "Chương trình crash ngay lập tức",
    "Exception được in tự động ra stderr",
    "Pool bị shutdown"
   ],
   "a": 0,
   "e": "Nên gọi get() hoặc bọc try-catch bên trong task."
  },
  {
   "q": "Phương thức nào ngừng nhận task mới nhưng vẫn cho task đang chạy và trong queue hoàn thành?",
   "o": [
    "shutdownNow()",
    "shutdown()",
    "awaitTermination()",
    "invokeAll()"
   ],
   "a": 1,
   "e": "shutdownNow() thì cố interrupt task đang chạy và trả về danh sách task chưa chạy."
  },
  {
   "q": "Cách shutdown graceful chuẩn?",
   "o": [
    "Chỉ gọi shutdownNow() ngay",
    "Gọi System.exit()",
    "shutdown(), rồi awaitTermination(timeout), nếu quá hạn thì shutdownNow() và có thể await lần nữa",
    "Không cần shutdown, JVM tự xử lý"
   ],
   "a": 2,
   "e": "Nếu bị interrupt khi chờ thì gọi shutdownNow() và khôi phục interrupt flag."
  },
  {
   "q": "Thứ tự xử lý task trong ThreadPoolExecutor khi submit task mới?",
   "o": [
    "Tạo thread tới maximumPoolSize trước rồi mới dùng queue",
    "Task luôn vào queue trước, không bao giờ tạo thread mới",
    "Reject ngay khi đạt corePoolSize",
    "Dưới corePoolSize thì tạo thread; sau đó vào queue; queue đầy mà chưa đạt maximumPoolSize thì tạo thêm thread; còn lại thì reject"
   ],
   "a": 3,
   "e": "Queue được dùng trước khi mở rộng pool vượt core."
  },
  {
   "q": "Policy từ chối mặc định của ThreadPoolExecutor và hành vi của nó?",
   "o": [
    "AbortPolicy: ném RejectedExecutionException",
    "CallerRunsPolicy: thread gọi tự chạy task",
    "DiscardPolicy: bỏ task cũ nhất",
    "DiscardOldestPolicy: im lặng bỏ qua task mới"
   ],
   "a": 0,
   "e": "CallerRunsPolicy tạo backpressure; DiscardPolicy bỏ task mới; DiscardOldestPolicy bỏ task cũ nhất."
  },
  {
   "q": "Vì sao không nên dùng Executors.newFixedThreadPool() trong production?",
   "o": [
    "Nó tạo quá ít thread",
    "Dùng LinkedBlockingQueue không giới hạn nên có thể gây OutOfMemoryError và không có backpressure",
    "Nó không hỗ trợ submit()",
    "Nó luôn gây deadlock"
   ],
   "a": 1,
   "e": "Nên tự tạo ThreadPoolExecutor với ArrayBlockingQueue bounded và RejectedExecutionHandler phù hợp."
  },
  {
   "q": "Công thức chọn kích thước pool cho I/O-bound?",
   "o": [
    "cores + 1",
    "cores / 2",
    "cores * (1 + wait time / compute time)",
    "1000 cố định"
   ],
   "a": 2,
   "e": "CPU-bound thì khoảng cores + 1."
  },
  {
   "q": "allowCoreThreadTimeOut(true) có tác dụng gì?",
   "o": [
    "Ngăn mọi thread bị terminate",
    "Chỉ áp dụng cho thread vượt quá maximumPoolSize",
    "Tăng corePoolSize lên gấp đôi",
    "Cho phép cả core thread bị terminate khi idle quá keepAliveTime, pool có thể co về 0 thread"
   ],
   "a": 3,
   "e": "Mặc định keepAliveTime chỉ áp dụng cho thread vượt quá corePoolSize."
  },
  {
   "q": "Một worker thread trong pool được tái sử dụng bằng cách nào?",
   "o": [
    "Chạy vòng lặp liên tục lấy task từ workQueue (ví dụ take()) để thực thi, không start() lại",
    "Gọi lại start() trên cùng thread sau mỗi task",
    "Mỗi task tạo một thread mới và hủy thread cũ",
    "Thread được serialize rồi nạp lại"
   ],
   "a": 0,
   "e": "start() lần hai sẽ ném IllegalThreadStateException."
  },
  {
   "q": "ForkJoinPool khác ThreadPoolExecutor ở điểm nào?",
   "o": [
    "Tất cả thread dùng chung một queue và không có work stealing",
    "Mỗi thread có deque riêng và thread rảnh có thể 'steal' task từ thread khác, thích hợp task chia nhỏ CPU-bound",
    "Chỉ nhận Callable",
    "Chỉ dùng cho I/O-bound"
   ],
   "a": 1,
   "e": "Parallel stream dùng ForkJoinPool.commonPool()."
  }
 ]
};
