window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t27"] = {
 "essays": [
  {
   "q": "Reactive Programming là gì và Spring hỗ trợ qua đâu?",
   "a": "Reactive Programming là paradigm tập trung vào asynchronous data streams và propagation of change. Trong Spring được hỗ trợ qua Spring WebFlux và Project Reactor.",
   "kw": [
    [
     "asynchronous",
     "bất đồng bộ"
    ],
    [
     "stream"
    ],
    [
     "webflux"
    ],
    [
     "reactor"
    ]
   ]
  },
  {
   "q": "Nêu các khái niệm cốt lõi của reactive: non-blocking, backpressure, Reactive Streams.",
   "a": "Non-blocking: thao tác không block thread, xử lý nhiều request với ít thread. Backpressure: consumer kiểm soát tốc độ producer gửi dữ liệu để tránh quá tải. Reactive Streams: specification chuẩn cho asynchronous stream processing với non-blocking backpressure.",
   "kw": [
    [
     "non-blocking",
     "không block"
    ],
    [
     "backpressure"
    ],
    [
     "reactive streams",
     "specification"
    ],
    [
     "consumer"
    ],
    [
     "producer"
    ]
   ]
  },
  {
   "q": "Mono và Flux khác nhau thế nào?",
   "a": "Mono đại diện cho stream có 0 hoặc 1 phần tử; Flux đại diện cho stream 0 đến N phần tử. Cả hai là Publisher của Project Reactor.",
   "kw": [
    [
     "mono"
    ],
    [
     "flux"
    ],
    [
     "0 hoặc 1",
     "0..1",
     "một phần tử"
    ],
    [
     "0 đến n",
     "n phần tử",
     "nhiều"
    ]
   ]
  },
  {
   "q": "Khi nào nên chọn WebFlux, khi nào chọn Spring MVC?",
   "a": "WebFlux khi có nhiều request I/O-bound đồng thời (gọi microservice, DB), streaming data (SSE, upload/download lớn), pipeline reactive end-to-end, DB reactive (MongoDB, Cassandra, R2DBC), cần backpressure. MVC khi tác vụ CPU-bound chiếm ưu thế, team chưa quen reactive, dùng thư viện blocking như JDBC/JPA, hoặc CRUD đơn giản không cần concurrency cao.",
   "kw": [
    [
     "i/o-bound",
     "io-bound",
     "i/o"
    ],
    [
     "streaming",
     "sse"
    ],
    [
     "r2dbc",
     "reactive database",
     "mongodb"
    ],
    [
     "cpu-bound"
    ],
    [
     "jdbc",
     "jpa",
     "blocking"
    ]
   ]
  },
  {
   "q": "So sánh mô hình thread của Spring MVC và WebFlux.",
   "a": "MVC blocking: mỗi request chiếm một thread của pool (Tomcat) đến khi xong; 200 request đồng thời cần ~200 thread, tốn bộ nhớ (stack ~1MB/thread) và context switching. WebFlux non-blocking: một số ít event loop thread (thường bằng số core CPU) xử lý hàng ngàn request; khi I/O bắt đầu thread được giải phóng, khi xong callback chạy trên thread rảnh.",
   "kw": [
    [
     "thread-per-request",
     "một thread",
     "mỗi request"
    ],
    [
     "event loop"
    ],
    [
     "context switch",
     "bộ nhớ",
     "memory"
    ],
    [
     "callback"
    ]
   ]
  },
  {
   "q": "Cạm bẫy lớn nhất khi dùng WebFlux là gì và cách khắc phục?",
   "a": "Block event loop: gọi blocking (jdbcTemplate, Thread.sleep) trong reactive chain làm đóng băng event loop và phá vỡ lợi ích reactive. Khắc phục: bọc lời gọi blocking bằng Mono.fromCallable(...).subscribeOn(Schedulers.boundedElastic()) để offload; tốt nhất dùng R2DBC (DB non-blocking thực sự).",
   "kw": [
    [
     "block",
     "blocking"
    ],
    [
     "event loop"
    ],
    [
     "boundedelastic"
    ],
    [
     "subscribeon"
    ],
    [
     "r2dbc"
    ]
   ]
  },
  {
   "q": "So sánh RestTemplate và WebClient.",
   "a": "RestTemplate: blocking, synchronous, mỗi request một thread, API imperative, thuộc spring-web, ở maintenance mode (sẽ bị deprecated). WebClient: non-blocking, asynchronous, reactive, ít thread (event loop), API fluent/functional, thuộc spring-webflux, được khuyến khích cho ứng dụng mới.",
   "kw": [
    [
     "blocking"
    ],
    [
     "non-blocking"
    ],
    [
     "maintenance",
     "deprecated"
    ],
    [
     "fluent",
     "functional"
    ],
    [
     "spring-webflux",
     "webflux"
    ]
   ]
  },
  {
   "q": "Xử lý lỗi trong WebFlux với WebClient: các toán tử chính?",
   "a": "`onStatus(predicate, response -> Mono.error(...))` xử lý theo HTTP status; `onErrorReturn(value)` trả giá trị mặc định khi lỗi; `doOnError` thực hiện side-effect (log) khi lỗi; `onErrorResume(e -> Mono...)` chuyển sang Mono/Flux khác khi lỗi.",
   "kw": [
    [
     "onstatus"
    ],
    [
     "onerrorreturn"
    ],
    [
     "doonerror"
    ],
    [
     "onerrorresume"
    ]
   ]
  },
  {
   "q": "Làm sao implement timeout trong WebFlux?",
   "a": "Dùng `.timeout(Duration.ofSeconds(3))` trên Mono/Flux: ném TimeoutException nếu quá thời gian. Có thể truyền fallback: `.timeout(Duration.ofSeconds(3), Mono.just(new Data(\"fallback\")))` để trả giá trị dự phòng thay vì lỗi.",
   "kw": [
    [
     "timeout"
    ],
    [
     "duration"
    ],
    [
     "timeoutexception"
    ],
    [
     "fallback"
    ]
   ]
  },
  {
   "q": "Khác biệt giữa subscribe() và block()?",
   "a": "subscribe() non-blocking, asynchronous: kích hoạt stream và xử lý kết quả ở luồng khác. block() blocking: chờ stream hoàn thành rồi trả kết quả; chỉ nên dùng trong test hoặc ứng dụng non-reactive. Không có subscribe thì stream không chạy.",
   "kw": [
    [
     "subscribe"
    ],
    [
     "block"
    ],
    [
     "non-blocking",
     "bất đồng bộ",
     "asynchronous"
    ],
    [
     "test"
    ]
   ]
  },
  {
   "q": "Test ứng dụng WebFlux như thế nào?",
   "a": "Dùng WebTestClient cùng `@WebFluxTest(controllers = ...)`, `@Autowired WebTestClient`, mock service bằng `@MockBean` (Spring Boot 3.4+: `@MockitoBean`) trả về `Mono.just(...)`. Gọi `webTestClient.get().uri(...).exchange().expectStatus().isOk().expectBody(User.class).isEqualTo(user)`.",
   "kw": [
    [
     "webtestclient"
    ],
    [
     "webfluxtest"
    ],
    [
     "mockbean",
     "mock"
    ],
    [
     "exchange",
     "expectstatus"
    ]
   ]
  },
  {
   "q": "Cấu hình WebFlux Security như thế nào?",
   "a": "Dùng spring-boot-starter-security và `@EnableWebFluxSecurity`, khai báo bean `SecurityWebFilterChain` nhận `ServerHttpSecurity`, cấu hình `authorizeExchange` với `pathMatchers(...).permitAll()/hasRole(...)` và `anyExchange().authenticated()`, httpBasic, csrf...",
   "kw": [
    [
     "enablewebfluxsecurity"
    ],
    [
     "securitywebfilterchain"
    ],
    [
     "serverhttpsecurity"
    ],
    [
     "authorizeexchange",
     "pathmatchers"
    ]
   ]
  },
  {
   "q": "Streaming data trong WebFlux (SSE) được làm thế nào?",
   "a": "Controller trả về `Flux<T>` với `produces = MediaType.TEXT_EVENT_STREAM_VALUE` (Server-Sent Events); ví dụ `Flux.interval(Duration.ofSeconds(1)).map(...)` đẩy dữ liệu mỗi giây tới client.",
   "kw": [
    [
     "flux"
    ],
    [
     "text_event_stream",
     "server-sent events",
     "sse"
    ],
    [
     "interval"
    ]
   ]
  },
  {
   "q": "Backpressure là gì và vì sao cần?",
   "a": "Backpressure là cơ chế cho phép consumer kiểm soát tốc độ producer gửi dữ liệu. Nếu producer gửi 1 triệu item/giây còn consumer chỉ xử lý 1 nghìn item/giây, dữ liệu dồn trong buffer gây OutOfMemoryError.",
   "kw": [
    [
     "consumer"
    ],
    [
     "producer"
    ],
    [
     "tốc độ",
     "rate"
    ],
    [
     "outofmemory",
     "oom",
     "quá tải",
     "buffer"
    ]
   ]
  },
  {
   "q": "Các chiến lược triển khai backpressure trong Reactor?",
   "a": "Buffer (gom thành batch, vd buffer(100)); Window (gom theo cửa sổ thời gian); Request-pull (consumer yêu cầu số lượng item cụ thể, vd limitRate); Drop/Latest (bỏ item khi consumer không kịp, vd OverflowStrategy.DROP, onBackpressureBuffer với DROP_OLDEST).",
   "kw": [
    [
     "buffer"
    ],
    [
     "window"
    ],
    [
     "request",
     "pull",
     "limitrate"
    ],
    [
     "drop",
     "latest"
    ]
   ]
  },
  {
   "q": "Luồng xử lý một request trong WebFlux?",
   "a": "Request → server (Netty/Tomcat) → HttpHandler (điểm vào) → WebFilter chain (non-blocking, cho security/logging) → DispatcherHandler (tương tự DispatcherServlet) → HandlerMapping (tìm handler) → HandlerAdapter (gọi handler, trả Mono<HandlerResult>) → Controller method trả Mono/Flux → ghi kết quả vào ServerHttpResponse.",
   "kw": [
    [
     "httphandler"
    ],
    [
     "webfilter"
    ],
    [
     "dispatcherhandler"
    ],
    [
     "handlermapping"
    ],
    [
     "handleradapter"
    ]
   ]
  },
  {
   "q": "Threading model (event loop) của WebFlux hoạt động ra sao?",
   "a": "Một số ít event loop thread (thường bằng số core) xử lý mọi request. Khi có I/O, thread không bị block mà đăng ký callback rồi xử lý request khác; khi I/O xong, callback được đưa vào hàng đợi cho event loop thread rảnh thực thi.",
   "kw": [
    [
     "event loop"
    ],
    [
     "callback"
    ],
    [
     "số core",
     "cpu core",
     "số lõi"
    ],
    [
     "non-blocking"
    ]
   ]
  },
  {
   "q": "Các Scheduler của Reactor và khi nào dùng?",
   "a": "Schedulers.parallel(): pool kích thước cố định, tối ưu tác vụ CPU-bound. Schedulers.boundedElastic(): pool động cho blocking I/O, nơi offload JDBC/thư viện blocking. Schedulers.single(): một thread duy nhất, đảm bảo thực thi tuần tự.",
   "kw": [
    [
     "parallel"
    ],
    [
     "boundedelastic"
    ],
    [
     "single"
    ],
    [
     "cpu-bound"
    ],
    [
     "blocking"
    ]
   ]
  },
  {
   "q": "So sánh map, flatMap và concatMap.",
   "a": "map: T -> U đồng bộ, chuyển đổi giá trị từng item, giữ thứ tự. flatMap: T -> Publisher<U> bất đồng bộ, xử lý các item đồng thời/song song, kết quả có thể xen kẽ nên không đảm bảo thứ tự, tối ưu performance. concatMap: T -> Publisher<U> nhưng tuần tự, chờ lời gọi trước hoàn thành, đảm bảo thứ tự giống Flux gốc.",
   "kw": [
    [
     "map"
    ],
    [
     "flatmap"
    ],
    [
     "concatmap"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "song song",
     "concurrent",
     "đồng thời",
     "tuần tự",
     "sequential"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Reactive Programming tập trung vào điều gì?",
   "o": [
    "Asynchronous data streams và propagation of change",
    "Đa luồng bằng synchronized",
    "Tối ưu truy vấn SQL",
    "Biên dịch ahead-of-time"
   ],
   "a": 0,
   "e": "Đó là định nghĩa của paradigm reactive."
  },
  {
   "q": "Mono đại diện cho gì?",
   "o": [
    "Stream có 0 đến N phần tử",
    "Stream có 0 hoặc 1 phần tử",
    "Stream vô hạn luôn có phần tử",
    "Một giá trị đồng bộ không null"
   ],
   "a": 1,
   "e": "Flux là 0..N."
  },
  {
   "q": "Flux đại diện cho gì?",
   "o": [
    "Chỉ đúng một phần tử",
    "Danh sách đã load đầy đủ",
    "Stream có 0 đến N phần tử",
    "Một Future đồng bộ"
   ],
   "a": 2,
   "e": "Mono là 0 hoặc 1 phần tử."
  },
  {
   "q": "Reactive Streams là gì?",
   "o": [
    "Một framework web của Spring MVC",
    "Một ORM reactive",
    "Một giao thức HTTP/3",
    "Specification chuẩn cho asynchronous stream processing với non-blocking backpressure"
   ],
   "a": 3,
   "e": "Project Reactor là một implementation."
  },
  {
   "q": "Cơ chế nào cho phép consumer kiểm soát tốc độ producer?",
   "o": [
    "Backpressure",
    "Context switching",
    "Dependency Injection",
    "Lazy loading"
   ],
   "a": 0,
   "e": "Backpressure tránh quá tải consumer."
  },
  {
   "q": "Tình huống nào phù hợp nhất cho WebFlux?",
   "o": [
    "Ứng dụng CRUD nhỏ dùng JPA",
    "Gateway gọi nhiều microservice I/O-bound với số request đồng thời lớn",
    "Tính toán ảnh nặng CPU-bound",
    "Team chưa có kinh nghiệm reactive và dùng JDBC"
   ],
   "a": 1,
   "e": "WebFlux phát huy ở I/O-bound concurrency cao."
  },
  {
   "q": "Tình huống nào nên dùng Spring MVC thay vì WebFlux?",
   "o": [
    "Streaming SSE tới hàng ngàn client",
    "Dùng MongoDB reactive end-to-end",
    "Ứng dụng dùng JDBC/JPA blocking, CRUD đơn giản",
    "Cần backpressure"
   ],
   "a": 2,
   "e": "Thư viện blocking không hợp với reactive."
  },
  {
   "q": "Với Spring MVC, 200 request đồng thời blocking cần khoảng bao nhiêu thread?",
   "o": [
    "Khoảng số core CPU",
    "Chỉ 1 thread",
    "Khoảng 20 thread",
    "Khoảng 200 thread"
   ],
   "a": 3,
   "e": "Mỗi request chiếm một thread."
  },
  {
   "q": "WebFlux thường dùng số event loop thread bằng bao nhiêu?",
   "o": [
    "Xấp xỉ số core CPU",
    "Bằng số request đồng thời",
    "Luôn 200",
    "Luôn 1"
   ],
   "a": 0,
   "e": "Ít thread xử lý hàng ngàn request nhờ non-blocking."
  },
  {
   "q": "Khi I/O trong WebFlux hoàn thành, điều gì xảy ra?",
   "o": [
    "Thread ban đầu bị đánh thức, vì nó vẫn đang chờ",
    "Callback được thực thi trên một event loop thread rảnh",
    "Request bị huỷ",
    "Một thread mới luôn được tạo"
   ],
   "a": 1,
   "e": "Thread không bị giữ trong lúc chờ I/O."
  },
  {
   "q": "Sai lầm nghiêm trọng nhất khi dùng reactive là gì?",
   "o": [
    "Dùng quá nhiều Mono",
    "Dùng Flux thay List",
    "Gọi blocking (JDBC, Thread.sleep) trên event loop",
    "Đặt tên biến dài"
   ],
   "a": 2,
   "e": "Block event loop làm đóng băng hệ thống."
  },
  {
   "q": "Cách xử lý blocking call JDBC trong reactive chain?",
   "o": [
    "Gọi trực tiếp trong map()",
    "Dùng Schedulers.parallel() cho mọi blocking call",
    "Dùng block() ngay trong chain",
    "Bọc bằng Mono.fromCallable rồi subscribeOn(Schedulers.boundedElastic())"
   ],
   "a": 3,
   "e": "boundedElastic dành cho blocking I/O; parallel cho CPU-bound."
  },
  {
   "q": "Giải pháp tốt nhất để truy cập DB trong WebFlux?",
   "o": [
    "R2DBC (driver reactive non-blocking)",
    "JDBC với JdbcTemplate",
    "Hibernate session đồng bộ",
    "File cache cục bộ"
   ],
   "a": 0,
   "e": "R2DBC hoàn toàn non-blocking."
  },
  {
   "q": "RestTemplate có đặc điểm nào?",
   "o": [
    "Non-blocking, reactive",
    "Blocking, synchronous, đang ở maintenance mode",
    "Thuộc spring-webflux",
    "Khuyến khích cho ứng dụng mới"
   ],
   "a": 1,
   "e": "WebClient là lựa chọn được khuyến khích."
  },
  {
   "q": "WebClient thuộc dependency nào?",
   "o": [
    "spring-web",
    "spring-jdbc",
    "spring-webflux",
    "spring-tx"
   ],
   "a": 2,
   "e": "RestTemplate thuộc spring-web."
  },
  {
   "q": "Đoạn `restTemplate.getForObject(url, User.class)` có đặc điểm gì?",
   "o": [
    "Trả về Mono<User> ngay lập tức",
    "Tự động retry",
    "Không tốn thread",
    "Thread bị block cho tới khi có response"
   ],
   "a": 3,
   "e": "Đây là cách gọi đồng bộ."
  },
  {
   "q": "Với WebClient, ví dụ `client.get().uri(\"/users/1\").retrieve().bodyToMono(User.class)` trả về gì?",
   "o": [
    "Mono<User>, chưa thực thi cho tới khi được subscribe",
    "User đã được tải xong",
    "Flux<User>",
    "void"
   ],
   "a": 0,
   "e": "Reactive stream lazy, cần subscribe."
  },
  {
   "q": "Trong chuỗi WebClient, `onStatus(HttpStatusCode::is4xxClientError, ...)` dùng để làm gì?",
   "o": [
    "Tự retry request lỗi",
    "Ánh xạ HTTP status lỗi 4xx thành một exception/Mono.error tùy chỉnh",
    "Đặt timeout",
    "Chuyển sang giao thức khác"
   ],
   "a": 1,
   "e": "onStatus xử lý lỗi theo status code."
  },
  {
   "q": "`onErrorReturn(new User(\"default\"))` làm gì khi gặp lỗi?",
   "o": [
    "Chuyển sang một Mono khác dựa trên exception",
    "Chỉ ghi log mà không đổi stream",
    "Trả về giá trị mặc định",
    "Retry vô hạn"
   ],
   "a": 2,
   "e": "onErrorResume mới chuyển sang Mono khác."
  },
  {
   "q": "`doOnError` khác `onErrorResume` thế nào?",
   "o": [
    "Hai toán tử giống hệt nhau, cùng thay thế stream khi lỗi",
    "doOnError nuốt lỗi và trả về stream rỗng cho downstream",
    "onErrorResume chỉ dùng để ghi log mà không đổi luồng lỗi",
    "doOnError chỉ thực hiện side-effect (vd log), lỗi vẫn lan tiếp; onErrorResume thay thế stream bằng một publisher khác"
   ],
   "a": 3,
   "e": "doOnError không xử lý/nuốt lỗi."
  },
  {
   "q": "`.timeout(Duration.ofSeconds(3))` khi quá 3 giây sẽ làm gì?",
   "o": [
    "Ném TimeoutException",
    "Trả null",
    "Block thêm 3 giây",
    "Tự retry"
   ],
   "a": 0,
   "e": "Có thể cung cấp fallback bằng tham số thứ hai."
  },
  {
   "q": "`.timeout(Duration.ofSeconds(3), Mono.just(new Data(\"fallback\")))` có tác dụng gì?",
   "o": [
    "Hủy toàn bộ stream",
    "Hết 3 giây thì chuyển sang Mono fallback thay vì ném lỗi",
    "Retry 3 lần",
    "Tăng timeout thêm 3 giây"
   ],
   "a": 1,
   "e": "Tham số thứ hai là publisher dự phòng."
  },
  {
   "q": "Đặc điểm của subscribe() là gì?",
   "o": [
    "Block cho tới khi stream hoàn thành",
    "Chỉ dùng trong test",
    "Non-blocking, kích hoạt stream và xử lý kết quả bất đồng bộ",
    "Luôn trả về giá trị đồng bộ"
   ],
   "a": 2,
   "e": "Đó là block()."
  },
  {
   "q": "block() nên dùng ở đâu?",
   "o": [
    "Trong controller WebFlux ở production",
    "Trong WebFilter",
    "Trong event loop để đơn giản",
    "Trong test hoặc ứng dụng non-reactive"
   ],
   "a": 3,
   "e": "block() trong luồng reactive sẽ block event loop."
  },
  {
   "q": "Nếu một Mono không có ai subscribe thì sao?",
   "o": [
    "Pipeline không chạy",
    "Chạy ngay trên main thread",
    "Chạy với backpressure tối đa",
    "Ném exception"
   ],
   "a": 0,
   "e": "Reactor là lazy: chưa subscribe thì chưa thực thi."
  },
  {
   "q": "Công cụ chính để test controller WebFlux là gì?",
   "o": [
    "MockMvc",
    "WebTestClient",
    "TestRestTemplate bắt buộc",
    "JdbcTemplate"
   ],
   "a": 1,
   "e": "MockMvc dùng cho Spring MVC."
  },
  {
   "q": "Annotation nào dùng để test slice WebFlux controller?",
   "o": [
    "@WebMvcTest",
    "@DataJpaTest",
    "@WebFluxTest",
    "@JsonTest"
   ],
   "a": 2,
   "e": "@WebFluxTest(controllers = ...) cấu hình WebTestClient."
  },
  {
   "q": "Trong test WebFlux, service được mock trả về gì?",
   "o": [
    "user trực tiếp",
    "Optional.of(user)",
    "CompletableFuture.completedFuture(user)",
    "Mono.just(user)"
   ],
   "a": 3,
   "e": "Method của service reactive trả Mono/Flux."
  },
  {
   "q": "Annotation nào bật security cho WebFlux?",
   "o": [
    "@EnableWebFluxSecurity",
    "@EnableWebSecurity",
    "@EnableReactiveMethod",
    "@EnableSecurityWebFlux"
   ],
   "a": 0,
   "e": "@EnableWebSecurity dùng cho MVC servlet."
  },
  {
   "q": "Bean nào định nghĩa cấu hình bảo mật trong WebFlux?",
   "o": [
    "SecurityFilterChain",
    "SecurityWebFilterChain",
    "WebSecurityConfigurerAdapter",
    "AuthenticationManagerBuilder"
   ],
   "a": 1,
   "e": "SecurityFilterChain dùng trong servlet stack."
  },
  {
   "q": "Trong WebFlux security, `.anyExchange().authenticated()` nghĩa là gì?",
   "o": [
    "Cho phép tất cả không cần đăng nhập",
    "Chỉ áp dụng cho /admin",
    "Mọi exchange còn lại đều yêu cầu đã xác thực",
    "Tắt CSRF"
   ],
   "a": 2,
   "e": "Đặt cuối sau các pathMatchers cụ thể."
  },
  {
   "q": "MediaType nào dùng cho Server-Sent Events trong WebFlux?",
   "o": [
    "APPLICATION_JSON_VALUE",
    "APPLICATION_STREAM_XML",
    "TEXT_HTML_VALUE",
    "TEXT_EVENT_STREAM_VALUE"
   ],
   "a": 3,
   "e": "produces = text/event-stream."
  },
  {
   "q": "Nếu consumer chậm hơn nhiều so với producer và không có backpressure thì rủi ro chính là gì?",
   "o": [
    "Dữ liệu dồn trong buffer gây OutOfMemoryError",
    "Dữ liệu tự động bị nén",
    "Producer tự dừng vĩnh viễn",
    "Không có rủi ro"
   ],
   "a": 0,
   "e": "Backpressure ngăn việc này."
  },
  {
   "q": "`Flux.range(1, 1000000).buffer(100)` làm gì?",
   "o": [
    "Giới hạn chỉ 100 item đầu",
    "Gom 100 item thành một List trước khi emit",
    "Bỏ 100 item đầu",
    "Chạy trên 100 thread"
   ],
   "a": 1,
   "e": "Đó là Buffer strategy."
  },
  {
   "q": "`window(Duration.ofSeconds(1))` thuộc chiến lược nào?",
   "o": [
    "Drop",
    "Request-pull",
    "Window theo cửa sổ thời gian",
    "Retry"
   ],
   "a": 2,
   "e": "Gom các item trong mỗi 1 giây."
  },
  {
   "q": "`FluxSink.OverflowStrategy.DROP` trong Flux.create có nghĩa gì?",
   "o": [
    "Buffer vô hạn",
    "Ném lỗi ngay",
    "Block producer",
    "Bỏ item mới nếu consumer đang bận"
   ],
   "a": 3,
   "e": "Chiến lược drop khi consumer không kịp."
  },
  {
   "q": "`onBackpressureBuffer(1000, BufferOverflowStrategy.DROP_OLDEST)` làm gì khi buffer đầy?",
   "o": [
    "Bỏ event cũ nhất",
    "Bỏ event mới nhất và giữ cũ",
    "Ném lỗi và dừng",
    "Chặn producer"
   ],
   "a": 0,
   "e": "DROP_OLDEST xoá phần tử cũ nhất để nhường chỗ."
  },
  {
   "q": "`limitRate(8192)` trong upload file có mục đích gì?",
   "o": [
    "Giới hạn kích thước file tối đa 8KB",
    "Yêu cầu dữ liệu theo lô giới hạn (đọc 8KB mỗi lần) để kiểm soát backpressure",
    "Mã hóa dữ liệu",
    "Tăng số thread lên 8192"
   ],
   "a": 1,
   "e": "limitRate là cách request-pull."
  },
  {
   "q": "Thứ tự đúng của thành phần xử lý request trong WebFlux?",
   "o": [
    "DispatcherServlet → Filter → Controller",
    "WebFilter → HttpHandler → HandlerAdapter → HandlerMapping",
    "HttpHandler → WebFilter chain → DispatcherHandler → HandlerMapping → HandlerAdapter",
    "HandlerMapping → HttpHandler → Filter"
   ],
   "a": 2,
   "e": "DispatcherHandler tương tự DispatcherServlet."
  },
  {
   "q": "WebFilter trong WebFlux khác Servlet Filter ở điểm nào?",
   "o": [
    "Chạy blocking hoàn toàn",
    "Không dùng được cho security",
    "Chỉ chạy sau controller",
    "Tương tự nhưng non-blocking"
   ],
   "a": 3,
   "e": "Dùng cho cross-cutting concern như security, logging."
  },
  {
   "q": "Scheduler nào tối ưu cho tác vụ CPU-bound?",
   "o": [
    "Schedulers.parallel()",
    "Schedulers.boundedElastic()",
    "Schedulers.single()",
    "Schedulers.immediate() là bắt buộc"
   ],
   "a": 0,
   "e": "parallel là pool cố định."
  },
  {
   "q": "Scheduler nào để offload JDBC/blocking?",
   "o": [
    "Schedulers.parallel()",
    "Schedulers.boundedElastic()",
    "Event loop của Netty",
    "Schedulers.single()"
   ],
   "a": 1,
   "e": "boundedElastic là pool động cho blocking I/O."
  },
  {
   "q": "Schedulers.single() dùng để làm gì?",
   "o": [
    "Pool nhiều thread cho blocking",
    "Chạy song song tối đa",
    "Một thread duy nhất đảm bảo thực thi tuần tự",
    "Thực thi trên event loop"
   ],
   "a": 2,
   "e": "Phù hợp tác vụ cần tuần tự."
  },
  {
   "q": "Toán tử nào KHÔNG đảm bảo thứ tự kết quả?",
   "o": [
    "concatMap",
    "map",
    "Cả map và concatMap",
    "flatMap"
   ],
   "a": 3,
   "e": "flatMap chạy đồng thời và interleaving."
  },
  {
   "q": "Toán tử nào đảm bảo thứ tự, xử lý tuần tự từng publisher?",
   "o": [
    "concatMap",
    "flatMap",
    "Cả hai như nhau",
    "Không có"
   ],
   "a": 0,
   "e": "concatMap chờ publisher trước hoàn thành."
  },
  {
   "q": "map phù hợp khi nào?",
   "o": [
    "Gọi API bất đồng bộ cho mỗi item",
    "Chuyển đổi giá trị item một cách đồng bộ (T -> U)",
    "Cần đảm bảo thứ tự khi gọi async",
    "Gom item thành batch"
   ],
   "a": 1,
   "e": "Hàm trong map trả về giá trị, không phải Publisher."
  }
 ]
};
