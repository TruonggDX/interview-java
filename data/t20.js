window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t20"] = {
 "essays": [
  {
   "q": "Các cách xử lý exception trong Spring Boot/Spring MVC là gì?",
   "a": "Gồm @ExceptionHandler (cấp controller), @ControllerAdvice/@RestControllerAdvice (toàn cục, từ Spring 3.2), ResponseStatusException (từ Spring 5, nhanh gọn cho REST) và HandlerExceptionResolver ở tầng thấp. Tất cả đều giúp Separation of Concerns: code ném exception bình thường, việc xử lý tách riêng.",
   "kw": [
    [
     "@exceptionhandler",
     "exceptionhandler"
    ],
    [
     "@controlleradvice",
     "controlleradvice"
    ],
    [
     "responsestatusexception"
    ],
    [
     "handlerexceptionresolver"
    ],
    [
     "separation of concerns",
     "tách biệt"
    ]
   ]
  },
  {
   "q": "@ExceptionHandler hoạt động thế nào và hạn chế gì?",
   "a": "@ExceptionHandler gắn lên method trong controller để bắt một loại exception cụ thể (vd UserNotFoundException) và trả về response phù hợp như ResponseEntity 404. Hạn chế: chỉ áp dụng cho controller chứa nó, nhiều controller phải lặp lại code.",
   "kw": [
    [
     "@exceptionhandler",
     "exceptionhandler"
    ],
    [
     "controller"
    ],
    [
     "hạn chế",
     "lặp",
     "chỉ áp dụng"
    ],
    [
     "responseentity",
     "404"
    ]
   ]
  },
  {
   "q": "@ControllerAdvice dùng để làm gì?",
   "a": "@ControllerAdvice (từ Spring 3.2) cho phép xử lý exception tập trung cho toàn bộ ứng dụng. Trong class đó dùng các method @ExceptionHandler để bắt từng loại exception và trả về error response thống nhất, ví dụ handler cho exception cụ thể và một handler Exception.class fallback trả 500.",
   "kw": [
    [
     "@controlleradvice",
     "controlleradvice"
    ],
    [
     "toàn cục",
     "global",
     "tập trung"
    ],
    [
     "@exceptionhandler",
     "exceptionhandler"
    ],
    [
     "500",
     "fallback",
     "exception.class"
    ]
   ]
  },
  {
   "q": "ResponseStatusException là gì, ưu nhược điểm?",
   "a": "ResponseStatusException (Spring 5+) cho phép ném exception kèm HTTP status và message ngay tại code (vd throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"...\")). Ưu điểm: không cần tạo custom exception, đơn giản. Nhược điểm: khó tùy chỉnh format của error response và dễ lặp logic.",
   "kw": [
    [
     "responsestatusexception"
    ],
    [
     "http status",
     "httpstatus",
     "status"
    ],
    [
     "không cần",
     "custom exception"
    ],
    [
     "khó tùy chỉnh",
     "format"
    ]
   ]
  },
  {
   "q": "Khác biệt giữa @ControllerAdvice và @RestControllerAdvice?",
   "a": "@RestControllerAdvice = @ControllerAdvice + @ResponseBody nên kết quả trả về được ghi trực tiếp vào body (JSON/XML), phù hợp REST API. @ControllerAdvice dùng cho ứng dụng MVC trả về view (có thể trả ModelAndView hoặc ResponseEntity). Thực tiễn: REST dùng @RestControllerAdvice.",
   "kw": [
    [
     "@restcontrolleradvice",
     "restcontrolleradvice"
    ],
    [
     "@responsebody",
     "responsebody"
    ],
    [
     "@controlleradvice",
     "controlleradvice"
    ],
    [
     "view"
    ],
    [
     "rest"
    ]
   ]
  },
  {
   "q": "Spring Boot xử lý các MVC exception tiêu chuẩn qua cơ chế nào?",
   "a": "Thông qua chuỗi HandlerExceptionResolver: ExceptionHandlerExceptionResolver (xử lý @ExceptionHandler), ResponseStatusExceptionResolver (xử lý @ResponseStatus) và DefaultHandlerExceptionResolver (chuyển exception chuẩn của Spring MVC thành HTTP status tương ứng). Nếu không ai xử lý, Boot chuyển tới trang lỗi /error.",
   "kw": [
    [
     "handlerexceptionresolver"
    ],
    [
     "exceptionhandlerexceptionresolver"
    ],
    [
     "responsestatusexceptionresolver",
     "@responsestatus"
    ],
    [
     "defaulthandlerexceptionresolver"
    ],
    [
     "/error",
     "error"
    ]
   ]
  },
  {
   "q": "Default Error Page của Spring Boot và cách tùy chỉnh?",
   "a": "Spring Boot tự cấu hình endpoint /error (BasicErrorController) hiển thị thông tin lỗi. Có thể tùy chỉnh bằng cách tạo error.html trong src/main/resources/templates/, hoặc implement ErrorController với endpoint /error để tự xử lý, ví dụ đọc RequestDispatcher.ERROR_STATUS_CODE để trả view error-404/error-500.",
   "kw": [
    [
     "/error"
    ],
    [
     "error.html",
     "templates"
    ],
    [
     "errorcontroller"
    ],
    [
     "error_status_code",
     "status code"
    ]
   ]
  },
  {
   "q": "ProblemDetail (RFC 7807) trong Spring 6 là gì?",
   "a": "ProblemDetail (từ Spring 6 / Spring Boot 3) chuẩn hóa error response theo RFC 7807 với các field type, title, status, detail, instance và có thể thêm property mở rộng (errors, timestamp, correlationId...) bằng setProperty. Tạo bằng ProblemDetail.forStatus(...). Ưu điểm: tiêu chuẩn, client dễ parse.",
   "kw": [
    [
     "problemdetail"
    ],
    [
     "rfc 7807",
     "7807"
    ],
    [
     "type",
     "title",
     "detail",
     "instance"
    ],
    [
     "setproperty",
     "property"
    ],
    [
     "spring 6"
    ]
   ]
  },
  {
   "q": "Vì sao và cách kế thừa ResponseEntityExceptionHandler?",
   "a": "ResponseEntityExceptionHandler là base class xử lý sẵn các exception phổ biến của Spring MVC. Kế thừa trong @RestControllerAdvice rồi override các method như handleMethodArgumentNotValid, handleHttpMessageNotReadable để trả cấu trúc lỗi thống nhất (ví dụ ProblemDetail), dùng handleExceptionInternal để dựng response.",
   "kw": [
    [
     "responseentityexceptionhandler"
    ],
    [
     "override",
     "handlemethodargumentnotvalid"
    ],
    [
     "handlehttpmessagenotreadable",
     "malformed"
    ],
    [
     "handleexceptioninternal"
    ],
    [
     "thống nhất",
     "chuẩn hóa"
    ]
   ]
  },
  {
   "q": "Xử lý validation error khi dùng @Valid @RequestBody?",
   "a": "Khi DTO được đánh dấu @Valid không hợp lệ Spring ném MethodArgumentNotValidException. Bắt nó trong @RestControllerAdvice (hoặc override handleMethodArgumentNotValid), lấy ex.getBindingResult().getFieldErrors(), gom thành Map<field, message> và trả 400 Bad Request.",
   "kw": [
    [
     "methodargumentnotvalidexception"
    ],
    [
     "bindingresult",
     "getfielderrors"
    ],
    [
     "400",
     "bad request"
    ],
    [
     "map"
    ],
    [
     "@valid"
    ]
   ]
  },
  {
   "q": "ConstraintViolationException khác MethodArgumentNotValidException thế nào?",
   "a": "MethodArgumentNotValidException ném khi @Valid @RequestBody (object) validate thất bại. ConstraintViolationException ném khi dùng @Validated ở controller/service với tham số primitive/query/path (method-level validation). Handler của nó duyệt getConstraintViolations() và trả 400.",
   "kw": [
    [
     "constraintviolationexception"
    ],
    [
     "methodargumentnotvalidexception"
    ],
    [
     "@validated"
    ],
    [
     "method-level",
     "primitive",
     "tham số"
    ],
    [
     "getconstraintviolations",
     "violation"
    ]
   ]
  },
  {
   "q": "Correlation ID là gì và cài đặt thế nào trong Spring?",
   "a": "Correlation ID là mã định danh gắn vào mỗi request để truy vết qua nhiều service. Tạo OncePerRequestFilter đọc header X-Correlation-Id (hoặc sinh UUID), put vào MDC, set vào response header, gọi chain.doFilter và remove MDC trong finally. Log pattern thêm %X{cid}; error handler có thể thêm vào ProblemDetail.",
   "kw": [
    [
     "correlation id",
     "x-correlation-id"
    ],
    [
     "mdc"
    ],
    [
     "onceperrequestfilter",
     "filter"
    ],
    [
     "%x{cid}",
     "log pattern",
     "log"
    ],
    [
     "uuid"
    ]
   ]
  },
  {
   "q": "Vì sao cần xóa MDC trong khối finally?",
   "a": "Thread của container được tái sử dụng cho nhiều request; nếu không MDC.remove trong finally thì correlation id của request trước có thể rò rỉ sang request sau trên cùng thread, gây log sai.",
   "kw": [
    [
     "mdc"
    ],
    [
     "finally"
    ],
    [
     "thread"
    ],
    [
     "rò rỉ",
     "leak",
     "tái sử dụng",
     "pool"
    ]
   ]
  },
  {
   "q": "Làm sao tránh lộ thông tin nhạy cảm khi handle exception chung (Exception.class)?",
   "a": "Handler fallback cho Exception.class nên trả message chung như \"An unexpected error occurred\" với status 500 thay vì ex.getMessage() hay stack trace, đồng thời log chi tiết phía server để điều tra.",
   "kw": [
    [
     "exception.class",
     "fallback"
    ],
    [
     "500",
     "internal server error"
    ],
    [
     "message chung",
     "unexpected"
    ],
    [
     "log"
    ]
   ]
  },
  {
   "q": "Thứ tự ưu tiên xử lý: @ExceptionHandler trong controller và trong @ControllerAdvice?",
   "a": "Handler cục bộ trong chính controller được ưu tiên, nếu không có thì Spring tìm tới @ExceptionHandler trong @ControllerAdvice. Cách này cho phép override global cho từng controller.",
   "kw": [
    [
     "controller"
    ],
    [
     "controlleradvice"
    ],
    [
     "ưu tiên",
     "cục bộ",
     "local"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Annotation @ControllerAdvice được bổ sung từ phiên bản Spring nào?",
   "o": [
    "Spring 3.2",
    "Spring 2.0",
    "Spring 4.0",
    "Spring 5.0"
   ],
   "a": 0,
   "e": "Từ Spring 3.2 để khắc phục hạn chế của @ExceptionHandler và HandlerExceptionResolver."
  },
  {
   "q": "ResponseStatusException xuất hiện từ phiên bản nào?",
   "o": [
    "Spring 3.2",
    "Spring 4.0",
    "Spring 6",
    "Spring 5"
   ],
   "a": 3,
   "e": "Spring 5 giới thiệu ResponseStatusException cho REST API."
  },
  {
   "q": "Hạn chế chính của @ExceptionHandler đặt trong một controller?",
   "o": [
    "Không bắt được exception tùy chỉnh",
    "Không trả được ResponseEntity",
    "Chỉ áp dụng cho controller đó",
    "Chỉ chạy với @Controller chứ không phải @RestController"
   ],
   "a": 2,
   "e": "Nhiều controller phải lặp lại logic nên dùng @ControllerAdvice."
  },
  {
   "q": "Ưu điểm của ResponseStatusException?",
   "o": [
    "Tùy biến format lỗi cực dễ",
    "Không cần tạo custom exception class",
    "Tự động ghi log và gửi mail",
    "Tự động dịch message"
   ],
   "a": 1,
   "e": "Nhưng khó tùy chỉnh format error response."
  },
  {
   "q": "Nhược điểm của ResponseStatusException?",
   "o": [
    "Không hỗ trợ status 404",
    "Khó tùy chỉnh format của error response",
    "Chỉ dùng được ở tầng service",
    "Không thể ném trong controller"
   ],
   "a": 1,
   "e": "Phù hợp với trường hợp đơn giản."
  },
  {
   "q": "@RestControllerAdvice khác @ControllerAdvice ở điểm nào?",
   "o": [
    "Đã bao gồm @ResponseBody",
    "Chỉ áp dụng cho một package",
    "Không hỗ trợ @ExceptionHandler",
    "Chạy ở tầng Filter"
   ],
   "a": 0,
   "e": "Tương đương @ControllerAdvice + @ResponseBody."
  },
  {
   "q": "Với ứng dụng render view (Thymeleaf), nên dùng annotation nào cho global exception?",
   "o": [
    "@RestControllerAdvice",
    "@ResponseStatus",
    "@RequestBody",
    "@ControllerAdvice"
   ],
   "a": 3,
   "e": "@ControllerAdvice có thể trả ModelAndView/view name."
  },
  {
   "q": "Handler trong @ControllerAdvice nào nên làm fallback cho mọi lỗi chưa bắt?",
   "o": [
    "@ExceptionHandler(NullPointerException.class)",
    "@ExceptionHandler(void.class)",
    "@ExceptionHandler(Exception.class)",
    "@ResponseStatus(OK)"
   ],
   "a": 2,
   "e": "Exception.class bắt các exception chưa có handler cụ thể."
  },
  {
   "q": "Status code phù hợp cho UserNotFoundException trong REST API?",
   "o": [
    "400 Bad Request",
    "401 Unauthorized",
    "404 Not Found",
    "500 Internal Server Error"
   ],
   "a": 2,
   "e": "Tài nguyên không tồn tại là 404."
  },
  {
   "q": "Resolver nào xử lý các method @ExceptionHandler?",
   "o": [
    "ResponseStatusExceptionResolver",
    "ExceptionHandlerExceptionResolver",
    "DefaultHandlerExceptionResolver",
    "SimpleMappingExceptionResolver bắt buộc"
   ],
   "a": 1,
   "e": "Mỗi resolver phụ trách một cơ chế."
  },
  {
   "q": "ResponseStatusExceptionResolver xử lý loại nào?",
   "o": [
    "Exception gắn @ResponseStatus",
    "Exception có @ExceptionHandler",
    "Mọi exception chuẩn của Spring MVC",
    "Chỉ NullPointerException"
   ],
   "a": 0,
   "e": "Map exception sang status code đã khai báo."
  },
  {
   "q": "DefaultHandlerExceptionResolver có tác dụng gì?",
   "o": [
    "Render trang error.html",
    "Ghi log vào file",
    "Validate DTO",
    "Chuyển exception chuẩn của Spring MVC thành HTTP status tương ứng"
   ],
   "a": 3,
   "e": "Ví dụ HttpRequestMethodNotSupportedException thành 405."
  },
  {
   "q": "Đường dẫn trang lỗi mặc định của Spring Boot?",
   "o": [
    "/exception",
    "/fault",
    "/actuator/error",
    "/error"
   ],
   "a": 3,
   "e": "Spring Boot tự cấu hình endpoint /error."
  },
  {
   "q": "Cách nào để tùy chỉnh trang lỗi bằng template?",
   "o": [
    "Tạo error.xml trong META-INF",
    "Đặt error.html trong thư mục webapp/WEB-INF/lib",
    "Tạo error.html trong src/main/resources/templates/",
    "Thêm spring.error.page=custom"
   ],
   "a": 2,
   "e": "Hoặc implement ErrorController."
  },
  {
   "q": "Interface nào được implement để tự xử lý endpoint /error?",
   "o": [
    "HandlerExceptionResolver",
    "ErrorController",
    "ErrorHandler",
    "ExceptionController"
   ],
   "a": 1,
   "e": "Controller custom đánh dấu bằng ErrorController."
  },
  {
   "q": "Attribute nào của request chứa HTTP status code của lỗi trong custom error controller?",
   "o": [
    "RequestDispatcher.ERROR_STATUS_CODE",
    "HttpStatus.CODE",
    "ErrorAttributes.STATUS",
    "javax.servlet.error.message chỉ chứa mã số"
   ],
   "a": 0,
   "e": "request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE)."
  },
  {
   "q": "ProblemDetail được định nghĩa theo chuẩn nào?",
   "o": [
    "RFC 7807",
    "RFC 2616",
    "RFC 6749",
    "RFC 3986"
   ],
   "a": 0,
   "e": "Problem Details for HTTP APIs."
  },
  {
   "q": "ProblemDetail được cung cấp từ phiên bản Spring nào?",
   "o": [
    "Spring 3",
    "Spring 4",
    "Spring 5.0",
    "Spring 6"
   ],
   "a": 3,
   "e": "Spring Framework 6 / Spring Boot 3."
  },
  {
   "q": "Field nào KHÔNG thuộc các field chuẩn của ProblemDetail?",
   "o": [
    "type",
    "title",
    "stackTrace",
    "detail"
   ],
   "a": 2,
   "e": "Chuẩn gồm type, title, status, detail, instance."
  },
  {
   "q": "Phương thức nào thêm thuộc tính mở rộng vào ProblemDetail?",
   "o": [
    "addField",
    "setProperty",
    "putExtra",
    "setAttribute"
   ],
   "a": 1,
   "e": "pd.setProperty(\"errors\", errors)."
  },
  {
   "q": "Cách tạo ProblemDetail với status 404?",
   "o": [
    "new ProblemDetail(404).build()",
    "ProblemDetail.forStatus(HttpStatus.NOT_FOUND)",
    "ProblemDetail.of(NOT_FOUND)",
    "ProblemDetail.create(\"404\")"
   ],
   "a": 1,
   "e": "Factory method forStatus."
  },
  {
   "q": "Lớp nào cung cấp xử lý sẵn các exception phổ biến của Spring MVC để kế thừa?",
   "o": [
    "ResponseEntityExceptionHandler",
    "DefaultErrorAttributes",
    "ExceptionHandlerExceptionResolver",
    "BasicErrorController"
   ],
   "a": 0,
   "e": "Override các handleXxx để chuẩn hóa lỗi."
  },
  {
   "q": "Method nào trong ResponseEntityExceptionHandler dùng để dựng response cuối?",
   "o": [
    "buildResponse",
    "createBody",
    "renderError",
    "handleExceptionInternal"
   ],
   "a": 3,
   "e": "Được gọi sau khi tạo body (ProblemDetail)."
  },
  {
   "q": "HttpMessageNotReadableException thường xảy ra khi nào?",
   "o": [
    "Thiếu header Accept",
    "Vi phạm @NotBlank",
    "JSON body sai định dạng (malformed)",
    "Không tìm thấy bean"
   ],
   "a": 2,
   "e": "Override handleHttpMessageNotReadable để trả 400."
  },
  {
   "q": "Kiểu exception nào được ném khi @Valid @RequestBody không hợp lệ?",
   "o": [
    "ConstraintViolationException",
    "HttpMessageNotReadableException",
    "MethodArgumentNotValidException",
    "IllegalArgumentException"
   ],
   "a": 2,
   "e": "Chứa BindingResult với các FieldError."
  },
  {
   "q": "Để lấy các lỗi theo field từ MethodArgumentNotValidException dùng?",
   "o": [
    "ex.getFieldErrors().all()",
    "ex.getBindingResult().getFieldErrors()",
    "ex.getViolations()",
    "ex.getConstraintViolations()"
   ],
   "a": 1,
   "e": "getConstraintViolations là của ConstraintViolationException."
  },
  {
   "q": "Collectors.toMap(..., (a,b)->a) trong ví dụ gom lỗi có ý nghĩa gì?",
   "o": [
    "Giữ giá trị đầu khi trùng key",
    "Giữ giá trị cuối khi trùng key",
    "Ném exception khi trùng key",
    "Nối hai message lại"
   ],
   "a": 0,
   "e": "Merge function (a,b)->a tránh IllegalStateException duplicate key."
  },
  {
   "q": "ConstraintViolationException thường ném khi nào?",
   "o": [
    "@Valid @RequestBody sai kiểu",
    "JSON malformed",
    "URL không map với controller",
    "Dùng @Validated với tham số primitive/query ở method-level"
   ],
   "a": 3,
   "e": "Validation ở method-level."
  },
  {
   "q": "Với ConstraintViolationException lấy các vi phạm bằng?",
   "o": [
    "getFieldErrors()",
    "getBindingResult()",
    "getErrors()",
    "getConstraintViolations()"
   ],
   "a": 3,
   "e": "Mỗi violation có getPropertyPath và getMessage."
  },
  {
   "q": "Status nên trả cho lỗi validation đầu vào?",
   "o": [
    "200 OK",
    "404 Not Found",
    "400 Bad Request",
    "503 Service Unavailable"
   ],
   "a": 2,
   "e": "Dữ liệu client gửi không hợp lệ."
  },
  {
   "q": "Correlation ID thường được đặt trong header nào?",
   "o": [
    "Authorization",
    "X-Correlation-Id",
    "Accept",
    "Content-Length"
   ],
   "a": 1,
   "e": "Dùng để truy vết request giữa các service."
  },
  {
   "q": "Lớp cha nào phù hợp cho filter chỉ chạy một lần mỗi request?",
   "o": [
    "OncePerRequestFilter",
    "GenericFilterBean bắt buộc",
    "HandlerInterceptorAdapter",
    "DispatcherServlet"
   ],
   "a": 0,
   "e": "doFilterInternal được đảm bảo gọi một lần."
  },
  {
   "q": "MDC (Mapped Diagnostic Context) dùng để làm gì?",
   "o": [
    "Gắn dữ liệu ngữ cảnh theo thread vào log",
    "Cache dữ liệu giữa các request",
    "Mã hóa log",
    "Quản lý transaction"
   ],
   "a": 0,
   "e": "Pattern %X{cid} in giá trị ra log."
  },
  {
   "q": "Vì sao phải MDC.remove(\"cid\") trong finally?",
   "o": [
    "Để giải phóng bộ nhớ heap của JVM ngay",
    "Vì MDC chỉ cho phép một key",
    "Để tránh deadlock",
    "Tránh rò rỉ giá trị sang request khác trên cùng thread tái sử dụng"
   ],
   "a": 3,
   "e": "Thread pool tái sử dụng thread."
  },
  {
   "q": "Nếu không có X-Correlation-Id trong request, ví dụ filter làm gì?",
   "o": [
    "Trả 400",
    "Bỏ qua và không log",
    "Sinh UUID mới",
    "Dùng session id"
   ],
   "a": 2,
   "e": "Optional.ofNullable(header).orElse(UUID.randomUUID().toString())."
  },
  {
   "q": "Trong handler lỗi, đưa correlationId vào ProblemDetail bằng cách nào?",
   "o": [
    "pd.setTitle(MDC.get(\"cid\"))",
    "pd.setProperty(\"correlationId\", MDC.get(\"cid\"))",
    "pd.setStatus(MDC.get(\"cid\"))",
    "MDC.put(pd)"
   ],
   "a": 1,
   "e": "Property mở rộng cho client truy vết."
  },
  {
   "q": "Handler cục bộ @ExceptionHandler trong controller so với trong @ControllerAdvice?",
   "o": [
    "@ControllerAdvice luôn thắng",
    "Handler trong controller được ưu tiên",
    "Hai bên chạy đồng thời",
    "Spring ném lỗi mơ hồ"
   ],
   "a": 1,
   "e": "Cục bộ cụ thể hơn toàn cục."
  },
  {
   "q": "Thông điệp lỗi trả về cho client với Exception.class nên như thế nào?",
   "o": [
    "Thông điệp chung, không lộ stack trace",
    "Toàn bộ stack trace",
    "Câu lệnh SQL gây lỗi",
    "Đường dẫn file nguồn"
   ],
   "a": 0,
   "e": "Tránh lộ thông tin nhạy cảm; log chi tiết ở server."
  },
  {
   "q": "Chuỗi tiền thân của @ControllerAdvice để xử lý exception trước Spring 3.2 gồm?",
   "o": [
    "@RestController và @Valid",
    "ProblemDetail và RFC 7807",
    "ResponseStatusException và @Async",
    "HandlerExceptionResolver và @ExceptionHandler"
   ],
   "a": 3,
   "e": "Cả hai đều có hạn chế rõ ràng."
  },
  {
   "q": "Nguyên tắc nào mà cách xử lý exception tập trung tuân theo?",
   "o": [
    "Single Table Inheritance",
    "Open Session In View",
    "Separation of Concerns",
    "Lazy Initialization"
   ],
   "a": 2,
   "e": "Code ném exception, việc xử lý tách riêng."
  }
 ]
};
