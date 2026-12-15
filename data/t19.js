window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t19"] = {
 "essays": [
  {
   "q": "@Controller là gì và thường trả về gì?",
   "a": "@Controller là annotation cơ bản đánh dấu một lớp là Spring MVC Controller. Các method thường trả về String là tên view (HTML/JSP/Thymeleaf), sau đó ViewResolver render ra giao diện. Phù hợp cho ứng dụng web truyền thống (server-side rendering).",
   "kw": [
    [
     "@controller",
     "controller"
    ],
    [
     "view"
    ],
    [
     "viewresolver",
     "view resolver"
    ],
    [
     "string",
     "tên view"
    ]
   ]
  },
  {
   "q": "@RestController là gì? Khác gì @Controller?",
   "a": "@RestController = @Controller + @ResponseBody, được giới thiệu từ Spring 4.0 để đơn giản hóa REST API. Mọi method tự động ghi giá trị trả về vào HTTP response body (JSON/XML) qua HttpMessageConverter thay vì tìm view. Dùng @Controller cho app trả về view, @RestController cho RESTful API.",
   "kw": [
    [
     "@responsebody",
     "responsebody"
    ],
    [
     "@controller"
    ],
    [
     "json",
     "xml"
    ],
    [
     "view"
    ],
    [
     "spring 4",
     "4.0"
    ]
   ]
  },
  {
   "q": "Phân biệt @PathVariable và @RequestParam.",
   "a": "@PathVariable lấy giá trị từ biến trong đường dẫn URL ({userId} trong /users/{userId}), dùng để xác định một tài nguyên cụ thể. @RequestParam lấy từ query parameter (sau dấu ?) hoặc form parameter, dùng để lọc, sắp xếp, phân trang; có thể có required và defaultValue.",
   "kw": [
    [
     "pathvariable",
     "path variable"
    ],
    [
     "requestparam",
     "request param",
     "query param"
    ],
    [
     "{}",
     "đường dẫn",
     "path"
    ],
    [
     "?",
     "query",
     "truy vấn"
    ],
    [
     "defaultvalue",
     "required"
    ]
   ]
  },
  {
   "q": "So sánh @RequestBody, @RequestParam, @PathVariable và @ModelAttribute.",
   "a": "@RequestBody đọc JSON/XML body thành object qua HttpMessageConverter (dùng cho REST). @RequestParam đọc query/form param đơn, mảng hoặc file. @PathVariable lấy biến trong path để định danh tài nguyên. @ModelAttribute bind nhiều field từ query/form vào một POJO, thường dùng cho MVC form, ít dùng với JSON REST.",
   "kw": [
    [
     "@requestbody",
     "requestbody"
    ],
    [
     "httpmessageconverter",
     "message converter"
    ],
    [
     "@modelattribute",
     "modelattribute"
    ],
    [
     "pojo",
     "form"
    ],
    [
     "query",
     "form param"
    ]
   ]
  },
  {
   "q": "Filter và Interceptor khác nhau về phạm vi hoạt động như thế nào?",
   "a": "Filter thuộc Servlet API (javax/jakarta.servlet.Filter), chạy ở tầng Servlet Container và chặn mọi request trước khi tới DispatcherServlet. Interceptor là khái niệm của Spring MVC, chạy bên trong Spring context sau khi DispatcherServlet nhận request và trước khi vào Controller, chỉ chặn request do DispatcherServlet xử lý.",
   "kw": [
    [
     "filter"
    ],
    [
     "interceptor",
     "handlerinterceptor"
    ],
    [
     "servlet container",
     "servlet"
    ],
    [
     "dispatcherservlet"
    ],
    [
     "spring mvc",
     "spring context"
    ]
   ]
  },
  {
   "q": "Các method của HandlerInterceptor được gọi khi nào?",
   "a": "preHandle chạy trước Controller; trả về false thì request bị dừng. postHandle chạy sau khi Controller xử lý xong nhưng trước khi render view, cho phép sửa ModelAndView. afterCompletion chạy sau khi view đã render xong, dùng dọn dẹp tài nguyên.",
   "kw": [
    [
     "prehandle"
    ],
    [
     "posthandle"
    ],
    [
     "aftercompletion"
    ],
    [
     "false",
     "dừng"
    ],
    [
     "modelandview",
     "view"
    ]
   ]
  },
  {
   "q": "Luồng thực thi request qua Filter, DispatcherServlet và Interceptor?",
   "a": "Request đi qua Servlet Container → Filter → DispatcherServlet → Interceptor.preHandle → Controller → Interceptor.postHandle → render View → Interceptor.afterCompletion → DispatcherServlet → Filter → Response. Filter bao ngoài cùng nên nó xử lý cả chiều đi lẫn chiều về.",
   "kw": [
    [
     "filter"
    ],
    [
     "dispatcherservlet"
    ],
    [
     "prehandle"
    ],
    [
     "controller"
    ],
    [
     "aftercompletion"
    ]
   ]
  },
  {
   "q": "Khi nào chọn Filter, khi nào chọn Interceptor?",
   "a": "Chọn Filter cho tác vụ độc lập với Spring như logging request thô, nén GZIP, bảo mật mức thấp, hoặc muốn xử lý mọi request. Chọn Interceptor khi cần truy cập Spring context (gọi service bean), logic gắn với vòng đời request trong Spring MVC, hoặc áp dụng cho nhóm URL cụ thể bằng addPathPatterns/excludePathPatterns.",
   "kw": [
    [
     "filter"
    ],
    [
     "interceptor"
    ],
    [
     "spring context",
     "bean"
    ],
    [
     "addpathpatterns",
     "path pattern",
     "url"
    ],
    [
     "gzip",
     "logging",
     "nén"
    ]
   ]
  },
  {
   "q": "Cách đăng ký Interceptor trong Spring Boot?",
   "a": "Tạo class implements HandlerInterceptor, sau đó trong @Configuration implements WebMvcConfigurer override addInterceptors(InterceptorRegistry) và gọi registry.addInterceptor(...).addPathPatterns(\"/api/**\").excludePathPatterns(\"/api/public/**\"). Filter thì chỉ cần @Component là được tự động đăng ký.",
   "kw": [
    [
     "webmvcconfigurer"
    ],
    [
     "addinterceptors"
    ],
    [
     "interceptorregistry",
     "registry"
    ],
    [
     "addpathpatterns"
    ],
    [
     "excludepathpatterns"
    ]
   ]
  },
  {
   "q": "Servlet Container là gì? Nhiệm vụ chính?",
   "a": "Servlet Container (web container) như Tomcat, Jetty, Undertow quản lý vòng đời Servlet (init, destroy), nhận request và tạo HttpServletRequest/HttpServletResponse, quản lý thread pool để xử lý đồng thời, và hỗ trợ session, security. Spring Boot nhúng sẵn (embedded) container nên ứng dụng tự chạy được.",
   "kw": [
    [
     "tomcat",
     "jetty",
     "undertow"
    ],
    [
     "vòng đời",
     "lifecycle"
    ],
    [
     "thread"
    ],
    [
     "httpservletrequest",
     "request"
    ],
    [
     "embedded",
     "nhúng"
    ]
   ]
  },
  {
   "q": "DispatcherServlet là gì?",
   "a": "DispatcherServlet là trái tim của Spring MVC, hoạt động như Front Controller: mọi request đi qua nó đầu tiên. Nó không tự xử lý mà điều phối request tới HandlerMapping, HandlerAdapter, Controller, ViewResolver hoặc HttpMessageConverter.",
   "kw": [
    [
     "front controller"
    ],
    [
     "dispatcherservlet"
    ],
    [
     "điều phối",
     "dispatch"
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
   "q": "Mô tả luồng xử lý request chi tiết trong Spring MVC.",
   "a": "Client gửi request → Servlet Container → Filter chain → DispatcherServlet. DispatcherServlet hỏi HandlerMapping tìm handler, dùng HandlerAdapter gọi method handler (resolve các tham số như @PathVariable, @RequestBody). Controller chạy và trả về ModelAndView hoặc object. Với @Controller thì ViewResolver tìm view để render; với @RestController thì HttpMessageConverter (Jackson) serialize thành JSON. Cuối cùng response gửi về client.",
   "kw": [
    [
     "handlermapping"
    ],
    [
     "handleradapter"
    ],
    [
     "viewresolver"
    ],
    [
     "httpmessageconverter",
     "message converter"
    ],
    [
     "filter"
    ]
   ]
  },
  {
   "q": "Mối quan hệ giữa Servlet Container và DispatcherServlet?",
   "a": "Servlet Container là môi trường chạy của DispatcherServlet. Khi Spring Boot khởi động nó đăng ký DispatcherServlet với embedded container; container quản lý vòng đời servlet và chuyển các request phù hợp cho nó, sau đó DispatcherServlet điều phối nội bộ trong Spring MVC.",
   "kw": [
    [
     "servlet container",
     "container"
    ],
    [
     "dispatcherservlet"
    ],
    [
     "đăng ký",
     "register"
    ],
    [
     "vòng đời",
     "lifecycle"
    ]
   ]
  },
  {
   "q": "Cách validate dữ liệu request với @Valid và BindingResult?",
   "a": "Gắn Bean Validation annotation (@NotBlank, @Email, @Size, @Pattern) lên DTO và đặt @Valid/@Validated trước @RequestBody. BindingResult đặt ngay sau tham số được validate sẽ chứa lỗi để tự xử lý (br.hasErrors(), getFieldErrors()). Nếu không khai báo BindingResult, Spring ném MethodArgumentNotValidException.",
   "kw": [
    [
     "@valid",
     "@validated"
    ],
    [
     "bindingresult"
    ],
    [
     "methodargumentnotvalidexception"
    ],
    [
     "bean validation",
     "@notblank",
     "@email"
    ]
   ]
  },
  {
   "q": "@InitBinder dùng để làm gì?",
   "a": "@InitBinder đánh dấu method cấu hình WebDataBinder để chuẩn hóa việc binding dữ liệu, ví dụ đăng ký StringTrimmerEditor để trim chuỗi, hoặc custom editor/formatter cho kiểu dữ liệu. Nó áp dụng trong controller chứa nó (hoặc toàn cục nếu đặt trong @ControllerAdvice).",
   "kw": [
    [
     "@initbinder",
     "initbinder"
    ],
    [
     "webdatabinder",
     "binder"
    ],
    [
     "stringtrimmereditor",
     "trim"
    ],
    [
     "editor",
     "format"
    ]
   ]
  },
  {
   "q": "Upload file với MultipartFile hoạt động thế nào?",
   "a": "Dùng endpoint consumes=MULTIPART_FORM_DATA_VALUE và tham số MultipartFile (hoặc List<MultipartFile> cho nhiều file) với @RequestPart hoặc @RequestParam. Có thể đọc getOriginalFilename(), getBytes(). Giới hạn kích thước cấu hình bằng spring.servlet.multipart.max-file-size và max-request-size.",
   "kw": [
    [
     "multipartfile"
    ],
    [
     "multipart"
    ],
    [
     "@requestpart",
     "requestpart"
    ],
    [
     "max-file-size"
    ],
    [
     "max-request-size"
    ]
   ]
  },
  {
   "q": "Khi nào dùng @RequestPart thay vì @RequestParam cho upload?",
   "a": "Dùng @RequestPart khi request multipart trộn file với các phần JSON (mỗi part có content type riêng và được HttpMessageConverter xử lý). Dùng @RequestParam khi chỉ có các file/field đơn giản.",
   "kw": [
    [
     "@requestpart",
     "requestpart"
    ],
    [
     "@requestparam",
     "requestparam"
    ],
    [
     "json"
    ],
    [
     "file"
    ]
   ]
  },
  {
   "q": "Phân trang và sắp xếp với Pageable/Page trong Spring MVC?",
   "a": "Controller nhận tham số Pageable (Spring Data tự resolve từ query như ?page=0&size=20&sort=name,asc&sort=price,desc) và trả về Page<T> chứa dữ liệu cùng thông tin tổng số phần tử/trang. Có thể tùy biến bằng PageableHandlerMethodArgumentResolver: setOneIndexedParameters(true) để page bắt đầu từ 1, setMaxPageSize để giới hạn size.",
   "kw": [
    [
     "pageable"
    ],
    [
     "page"
    ],
    [
     "size"
    ],
    [
     "sort"
    ],
    [
     "pageablehandlermethodargumentresolver",
     "argument resolver"
    ]
   ]
  },
  {
   "q": "Content Negotiation trong Spring MVC là gì? produces và consumes khác nhau thế nào?",
   "a": "Content negotiation là việc chọn định dạng response phù hợp, mặc định dựa vào Accept header (ví dụ application/json). produces khai báo loại nội dung method trả về (khớp với Accept), consumes khai báo loại nội dung method chấp nhận từ request (khớp với Content-Type). Có thể bật tham số ?format=json/xml qua ContentNegotiationConfigurer.",
   "kw": [
    [
     "accept"
    ],
    [
     "produces"
    ],
    [
     "consumes"
    ],
    [
     "content-type",
     "content type"
    ],
    [
     "contentnegotiationconfigurer",
     "format"
    ]
   ]
  },
  {
   "q": "HttpMessageConverter là gì và thứ tự của chúng ảnh hưởng thế nào?",
   "a": "HttpMessageConverter chuyển đổi giữa HTTP body và object Java (đọc @RequestBody, ghi @ResponseBody), ví dụ MappingJackson2HttpMessageConverter cho JSON. Spring chọn converter đầu tiên hỗ trợ kiểu và media type, nên thứ tự quan trọng. Có thể thêm converter tùy chỉnh bằng extendMessageConverters của WebMvcConfigurer.",
   "kw": [
    [
     "httpmessageconverter",
     "message converter"
    ],
    [
     "jackson",
     "mappingjackson2httpmessageconverter"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "extendmessageconverters",
     "webmvcconfigurer"
    ]
   ]
  },
  {
   "q": "Làm sao tùy biến ObjectMapper của Jackson trong Spring Boot?",
   "a": "Khai báo bean ObjectMapper (hoặc dùng JsonMapper.builder()) và cấu hình, ví dụ serializationInclusion(JsonInclude.Include.NON_NULL) để bỏ field null, và tắt DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES để bỏ qua field lạ khi deserialize.",
   "kw": [
    [
     "objectmapper",
     "jsonmapper"
    ],
    [
     "non_null"
    ],
    [
     "fail_on_unknown_properties"
    ],
    [
     "bean"
    ]
   ]
  },
  {
   "q": "Servlet Container quản lý thread cho request thế nào?",
   "a": "Container tạo và quản lý thread pool; mỗi request thường được xử lý trong một thread riêng của pool đó, cho phép phục vụ nhiều request đồng thời.",
   "kw": [
    [
     "thread pool",
     "thread"
    ],
    [
     "mỗi request",
     "request"
    ],
    [
     "đồng thời",
     "concurrent"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Method trong @Controller trả về String \"hello-view\" thì điều gì xảy ra?",
   "o": [
    "ViewResolver dùng chuỗi đó làm tên view để render",
    "Chuỗi được ghi thẳng vào response body dưới dạng JSON",
    "Spring ném HttpMessageNotWritableException",
    "Chuỗi được dùng làm URL redirect mặc định"
   ],
   "a": 0,
   "e": "Với @Controller (không có @ResponseBody) String là tên view cho ViewResolver."
  },
  {
   "q": "@RestController tương đương với tổ hợp nào?",
   "o": [
    "@Component + @RequestMapping",
    "@Controller + @RequestBody",
    "@Service + @ResponseBody",
    "@Controller + @ResponseBody"
   ],
   "a": 3,
   "e": "@RestController gộp @Controller và @ResponseBody."
  },
  {
   "q": "@RestController được giới thiệu từ phiên bản Spring nào?",
   "o": [
    "Spring 2.5",
    "Spring 3.2",
    "Spring 4.0",
    "Spring 5.0"
   ],
   "a": 2,
   "e": "Spring 4.0 giới thiệu @RestController để đơn giản hóa REST API."
  },
  {
   "q": "Với URL /api/users/123 và mapping /users/{userId}, annotation nào lấy được 123?",
   "o": [
    "@RequestParam",
    "@PathVariable",
    "@RequestBody",
    "@RequestHeader"
   ],
   "a": 1,
   "e": "Giá trị nằm trong path nên dùng @PathVariable."
  },
  {
   "q": "Với URL /api/users?page=1&sort=name, page và sort được lấy bằng gì?",
   "o": [
    "@PathVariable",
    "@RequestParam",
    "@RequestPart",
    "@ResponseBody"
   ],
   "a": 1,
   "e": "Tham số sau dấu ? là query parameter nên dùng @RequestParam."
  },
  {
   "q": "Thuộc tính nào của @RequestParam cho phép đặt giá trị khi tham số vắng mặt?",
   "o": [
    "defaultValue",
    "fallback",
    "orElse",
    "initial"
   ],
   "a": 0,
   "e": "@RequestParam(defaultValue=\"0\") dùng giá trị mặc định khi thiếu tham số."
  },
  {
   "q": "Phát biểu nào đúng về Filter?",
   "o": [
    "Là khái niệm riêng của Spring MVC, chạy sau DispatcherServlet",
    "Chỉ chặn request đi tới @RestController",
    "Được quản lý hoàn toàn bởi Spring IoC Container",
    "Thuộc Servlet API và chặn request trước DispatcherServlet"
   ],
   "a": 3,
   "e": "Filter thuộc Servlet API, hoạt động ở tầng Servlet Container."
  },
  {
   "q": "Interface nào Interceptor phải implement trong Spring MVC?",
   "o": [
    "javax.servlet.Filter",
    "HandlerMapping",
    "HandlerInterceptor",
    "WebMvcConfigurer"
   ],
   "a": 2,
   "e": "Interceptor implement HandlerInterceptor với preHandle, postHandle, afterCompletion."
  },
  {
   "q": "Method nào của Filter bị gọi để xử lý request?",
   "o": [
    "preHandle",
    "handle",
    "doFilter",
    "intercept"
   ],
   "a": 2,
   "e": "javax.servlet.Filter có init, doFilter, destroy."
  },
  {
   "q": "preHandle trả về false sẽ có kết quả gì?",
   "o": [
    "Controller vẫn chạy nhưng bỏ qua postHandle",
    "Request bị dừng, không tới Controller",
    "Spring ném exception 500",
    "Request chuyển sang Interceptor tiếp theo bỏ qua Controller"
   ],
   "a": 1,
   "e": "false nghĩa là chuỗi xử lý bị chặn tại đó."
  },
  {
   "q": "postHandle được gọi vào thời điểm nào?",
   "o": [
    "Sau khi Controller xử lý xong nhưng trước khi render view",
    "Trước khi Controller chạy",
    "Sau khi view đã render xong",
    "Sau khi response được gửi về client"
   ],
   "a": 0,
   "e": "postHandle cho phép sửa ModelAndView trước khi render."
  },
  {
   "q": "Method nào của HandlerInterceptor phù hợp để dọn dẹp tài nguyên sau khi view render?",
   "o": [
    "preHandle",
    "postHandle",
    "doFilter",
    "afterCompletion"
   ],
   "a": 3,
   "e": "afterCompletion chạy sau khi hoàn tất xử lý và render view."
  },
  {
   "q": "Thứ tự đúng của một request đi vào ứng dụng Spring MVC?",
   "o": [
    "Interceptor → Filter → DispatcherServlet → Controller",
    "DispatcherServlet → Filter → Controller → Interceptor",
    "Filter → Controller → DispatcherServlet → Interceptor",
    "Filter → DispatcherServlet → Interceptor → Controller"
   ],
   "a": 3,
   "e": "Filter chạy ở container trước DispatcherServlet, Interceptor sau đó."
  },
  {
   "q": "Tác vụ nào phù hợp nhất để làm trong Filter hơn là Interceptor?",
   "o": [
    "Gọi service bean để kiểm tra quyền theo nghiệp vụ",
    "Thêm thuộc tính vào Model trước khi render view",
    "Nén GZIP response hoặc logging request thô",
    "Áp dụng logic cho nhóm URL cụ thể của Spring MVC"
   ],
   "a": 2,
   "e": "Các tác vụ mức thấp độc lập Spring dùng Filter."
  },
  {
   "q": "Tác vụ nào phù hợp hơn với Interceptor?",
   "o": [
    "Nén GZIP",
    "Kiểm tra quyền dựa trên logic nghiệp vụ cần gọi bean service",
    "Xử lý request không qua DispatcherServlet",
    "Thêm header ở tầng container cho mọi request tĩnh"
   ],
   "a": 1,
   "e": "Interceptor có quyền truy cập Spring context nên gọi được bean."
  },
  {
   "q": "Cách nào đúng để loại trừ URL khỏi một Interceptor?",
   "o": [
    "excludePathPatterns trên InterceptorRegistration",
    "@Exclude trên class interceptor",
    "Trả về true trong postHandle",
    "Thuộc tính interceptor.exclude trong application.properties"
   ],
   "a": 0,
   "e": "registry.addInterceptor(...).excludePathPatterns(\"/api/public/**\")."
  },
  {
   "q": "Một Filter được đánh dấu @Component trong Spring Boot sẽ như thế nào?",
   "o": [
    "Được tự động đăng ký",
    "Phải đăng ký thủ công trong web.xml",
    "Không bao giờ được gọi",
    "Chỉ chạy khi có @WebFilter"
   ],
   "a": 0,
   "e": "Spring Boot tự đăng ký bean Filter."
  },
  {
   "q": "Servlet Container nào sau đây KHÔNG phải ví dụ đúng?",
   "o": [
    "Tomcat",
    "Jetty",
    "Undertow",
    "Hibernate"
   ],
   "a": 3,
   "e": "Hibernate là ORM, không phải servlet container."
  },
  {
   "q": "Trong Spring Boot, Servlet Container thường được cung cấp như thế nào?",
   "o": [
    "Bắt buộc cài riêng và deploy WAR",
    "Chỉ dùng được với JBoss",
    "Embedded sẵn trong ứng dụng",
    "Do Spring Cloud cung cấp"
   ],
   "a": 2,
   "e": "Embedded container giúp ứng dụng tự chạy."
  },
  {
   "q": "Mẫu thiết kế nào mô tả DispatcherServlet?",
   "o": [
    "Singleton",
    "Front Controller",
    "Observer",
    "Decorator"
   ],
   "a": 1,
   "e": "Mọi request đi qua một servlet trung tâm để điều phối."
  },
  {
   "q": "Thành phần nào tìm Controller/method xử lý request dựa trên URL và HTTP method?",
   "o": [
    "ViewResolver",
    "HandlerMapping",
    "HandlerAdapter",
    "MessageConverter"
   ],
   "a": 1,
   "e": "HandlerMapping ánh xạ request tới handler."
  },
  {
   "q": "HandlerAdapter có vai trò gì?",
   "o": [
    "Gọi method handler và truyền các tham số cần thiết",
    "Tìm view phù hợp",
    "Serialize object thành JSON",
    "Đăng ký servlet với container"
   ],
   "a": 0,
   "e": "HandlerAdapter thực thi handler đã tìm thấy."
  },
  {
   "q": "Với @RestController trả về object, thành phần nào chuyển object thành JSON?",
   "o": [
    "ViewResolver",
    "HandlerMapping",
    "InitBinder",
    "HttpMessageConverter (như MappingJackson2HttpMessageConverter)"
   ],
   "a": 3,
   "e": "Message converter serialize object, không dùng ViewResolver."
  },
  {
   "q": "ViewResolver chỉ tham gia vào luồng nào?",
   "o": [
    "Mọi request @RestController",
    "Chỉ khi upload file",
    "Khi Controller trả về tên view (@Controller)",
    "Chỉ trong Filter chain"
   ],
   "a": 2,
   "e": "@RestController bỏ qua ViewResolver."
  },
  {
   "q": "Khi dùng @Valid @RequestBody mà không có BindingResult và dữ liệu sai, chuyện gì xảy ra?",
   "o": [
    "Spring bỏ qua validation",
    "Controller tự động trả 200 với lỗi trong body",
    "Spring ném MethodArgumentNotValidException",
    "Ném NullPointerException"
   ],
   "a": 2,
   "e": "Không có BindingResult thì exception được ném."
  },
  {
   "q": "BindingResult cần đặt ở đâu trong chữ ký method?",
   "o": [
    "Ngay trước tham số được validate",
    "Ngay sau tham số được validate",
    "Ở vị trí bất kỳ",
    "Là field của controller"
   ],
   "a": 1,
   "e": "BindingResult phải đứng liền sau đối tượng cần validate."
  },
  {
   "q": "Annotation @Pattern(regexp=...) thuộc loại nào?",
   "o": [
    "Bean Validation constraint",
    "Spring MVC mapping",
    "Jackson annotation",
    "Servlet annotation"
   ],
   "a": 0,
   "e": "Cùng nhóm với @NotBlank, @Email, @Size."
  },
  {
   "q": "@InitBinder thường dùng với StringTrimmerEditor để làm gì?",
   "o": [
    "Mã hóa mật khẩu",
    "Chuyển chuỗi sang JSON",
    "Loại bỏ field null khỏi response",
    "Trim khoảng trắng của chuỗi khi binding"
   ],
   "a": 3,
   "e": "StringTrimmerEditor(true) trim và chuyển chuỗi rỗng thành null."
  },
  {
   "q": "Đối tượng nào @InitBinder cấu hình?",
   "o": [
    "ObjectMapper",
    "DispatcherServlet",
    "HandlerAdapter",
    "WebDataBinder"
   ],
   "a": 3,
   "e": "Method @InitBinder nhận WebDataBinder."
  },
  {
   "q": "@ModelAttribute thường dùng cho trường hợp nào?",
   "o": [
    "Đọc JSON body",
    "Lấy biến trong path",
    "Bind nhiều field của form/query vào một POJO",
    "Upload file nhị phân"
   ],
   "a": 2,
   "e": "Thường cho MVC form; ít dùng với JSON REST."
  },
  {
   "q": "Với body JSON {\"name\":\"A\"}, annotation nào bind vào object?",
   "o": [
    "@ModelAttribute",
    "@RequestBody",
    "@RequestParam",
    "@PathVariable"
   ],
   "a": 1,
   "e": "@RequestBody dùng HttpMessageConverter đọc body."
  },
  {
   "q": "Cấu hình nào giới hạn kích thước một file upload?",
   "o": [
    "spring.servlet.multipart.max-file-size",
    "server.upload.limit",
    "spring.http.file-size",
    "spring.mvc.max-upload"
   ],
   "a": 0,
   "e": "Kèm max-request-size cho cả request."
  },
  {
   "q": "Thuộc tính consumes của endpoint upload file thường đặt bằng giá trị nào?",
   "o": [
    "MediaType.MULTIPART_FORM_DATA_VALUE",
    "MediaType.APPLICATION_JSON_VALUE",
    "MediaType.TEXT_PLAIN_VALUE",
    "MediaType.APPLICATION_XML_VALUE"
   ],
   "a": 0,
   "e": "Upload dùng multipart/form-data."
  },
  {
   "q": "Kiểu tham số nào đúng để upload nhiều file với cùng một field?",
   "o": [
    "InputStream đơn",
    "Map<String,File> bắt buộc",
    "String chứa đường dẫn",
    "List<MultipartFile>"
   ],
   "a": 3,
   "e": "@RequestPart(\"files\") List<MultipartFile> files."
  },
  {
   "q": "Request ?page=0&size=20&sort=name,asc được Spring map vào tham số nào?",
   "o": [
    "Page",
    "Specification",
    "Pageable",
    "Sort đặt trong @RequestBody"
   ],
   "a": 2,
   "e": "Pageable được resolve tự động; Page là kiểu trả về."
  },
  {
   "q": "PageableHandlerMethodArgumentResolver.setOneIndexedParameters(true) có tác dụng gì?",
   "o": [
    "Số trang bắt đầu từ 0 và tối đa 1 trang",
    "Số trang bắt đầu từ 1",
    "Tắt sắp xếp",
    "Giới hạn size là 1"
   ],
   "a": 1,
   "e": "Mặc định page bắt đầu từ 0."
  },
  {
   "q": "setMaxPageSize(200) dùng để làm gì?",
   "o": [
    "Giới hạn tổng số trang",
    "Giới hạn kích thước trang tối đa",
    "Đặt size mặc định",
    "Giới hạn số field sort"
   ],
   "a": 1,
   "e": "Chặn client yêu cầu size quá lớn."
  },
  {
   "q": "Content negotiation mặc định dựa chủ yếu vào đâu?",
   "o": [
    "Accept header",
    "Cookie",
    "User-Agent",
    "Authorization header"
   ],
   "a": 0,
   "e": "Accept chỉ định định dạng client muốn nhận."
  },
  {
   "q": "Thuộc tính produces của @GetMapping dùng để làm gì?",
   "o": [
    "Khai báo media type method nhận vào",
    "Đặt tên view",
    "Giới hạn số request",
    "Khai báo media type method trả về"
   ],
   "a": 3,
   "e": "consumes mới là loại nội dung nhận vào."
  },
  {
   "q": "Muốn bật ?format=json/xml cho content negotiation, cấu hình qua đâu?",
   "o": [
    "HandlerInterceptor",
    "MultipartResolver",
    "ContentNegotiationConfigurer",
    "PageableConfig"
   ],
   "a": 2,
   "e": "Cấu hình trong WebMvcConfigurer."
  },
  {
   "q": "Thứ tự HttpMessageConverter ảnh hưởng điều gì?",
   "o": [
    "Thứ tự chạy các Filter",
    "Số lượng thread xử lý",
    "Converter nào được chọn để đọc/ghi",
    "Tên view"
   ],
   "a": 2,
   "e": "Spring chọn converter phù hợp đầu tiên."
  },
  {
   "q": "Để thêm HttpMessageConverter tùy chỉnh mà không thay các converter mặc định, override method nào?",
   "o": [
    "configureMessageConverters",
    "extendMessageConverters",
    "addInterceptors",
    "addArgumentResolvers"
   ],
   "a": 1,
   "e": "configureMessageConverters sẽ thay thế mặc định; extend thì bổ sung."
  },
  {
   "q": "Cấu hình Jackson FAIL_ON_UNKNOWN_PROPERTIES=false có ý nghĩa gì?",
   "o": [
    "Bỏ qua field lạ trong JSON khi deserialize",
    "Báo lỗi khi gặp field lạ",
    "Bỏ field null khi serialize",
    "Đổi tên field sang snake_case"
   ],
   "a": 0,
   "e": "Mặc định Jackson ném exception với field không biết."
  },
  {
   "q": "JsonInclude.Include.NON_NULL có tác dụng gì?",
   "o": [
    "Bắt buộc mọi field không null",
    "Chuyển null thành chuỗi rỗng",
    "Bỏ field có giá trị 0",
    "Không serialize các field null"
   ],
   "a": 3,
   "e": "Giảm kích thước JSON."
  },
  {
   "q": "Servlet Container xử lý đồng thời nhiều request nhờ cơ chế nào?",
   "o": [
    "Một thread duy nhất",
    "Process fork cho mỗi request",
    "Chỉ dựa vào @Async",
    "Thread pool"
   ],
   "a": 3,
   "e": "Container quản lý thread pool, mỗi request thường một thread."
  }
 ]
};
