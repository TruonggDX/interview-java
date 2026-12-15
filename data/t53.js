window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t53"] = {
 "essays": [
  {
   "q": "REST là gì? Nó là giao thức hay kiến trúc?",
   "a": "REST (Representational State Transfer) là một kiểu kiến trúc (architectural style) để thiết kế ứng dụng mạng, không phải giao thức hay tiêu chuẩn. Nó dựa trên tập các ràng buộc (constraints) nhằm tạo hệ thống phân tán có khả năng mở rộng, hiệu suất cao và dễ bảo trì.",
   "kw": [
    [
     "architectural style",
     "kiến trúc",
     "kien truc",
     "kiểu kiến trúc"
    ],
    [
     "constraint",
     "ràng buộc",
     "rang buoc"
    ],
    [
     "không phải giao thức",
     "khong phai giao thuc",
     "not a protocol"
    ],
    [
     "mở rộng",
     "mo rong",
     "scalab"
    ]
   ]
  },
  {
   "q": "Nêu các ràng buộc chính của REST.",
   "a": "Client-Server (tách client và server), Stateless (mỗi request chứa đủ thông tin, server không lưu state của client), Cacheable (response đánh dấu cacheable hay không), Uniform Interface (giao diện đồng nhất) và Layered System (nhiều lớp như proxy, cache, load balancer).",
   "kw": [
    [
     "client-server",
     "client server"
    ],
    [
     "stateless"
    ],
    [
     "cache"
    ],
    [
     "uniform interface",
     "giao diện đồng nhất",
     "giao dien dong nhat"
    ],
    [
     "layered",
     "phân lớp",
     "phan lop"
    ]
   ]
  },
  {
   "q": "Uniform Interface gồm những thành phần nào?",
   "a": "Gồm 4 phần: Identification of resources (mỗi tài nguyên có URI duy nhất như /users/123), Manipulation of resources through representations (tương tác qua biểu diễn JSON/XML), Self-descriptive messages (message chứa đủ thông tin để xử lý) và HATEOAS (response chứa link để client khám phá hành động khác).",
   "kw": [
    [
     "uri",
     "identification"
    ],
    [
     "representation",
     "biểu diễn",
     "bieu dien",
     "json"
    ],
    [
     "self-descriptive",
     "self descriptive",
     "tự mô tả",
     "tu mo ta"
    ],
    [
     "hateoas",
     "hypermedia"
    ]
   ]
  },
  {
   "q": "Stateless trong REST nghĩa là gì?",
   "a": "Mỗi request từ client phải chứa tất cả thông tin cần thiết để server hiểu và xử lý nó. Server không lưu bất kỳ trạng thái nào của client giữa các request, nhờ đó dễ scale và mọi instance đều có thể xử lý request.",
   "kw": [
    [
     "stateless",
     "không lưu trạng thái",
     "khong luu trang thai"
    ],
    [
     "request"
    ],
    [
     "đầy đủ",
     "day du",
     "tất cả thông tin",
     "tat ca thong tin",
     "all information",
     "đủ thông tin",
     "du thong tin"
    ],
    [
     "server"
    ]
   ]
  },
  {
   "q": "Web Service là gì?",
   "a": "Web Service là hệ thống phần mềm được thiết kế để hỗ trợ khả năng tương tác giữa các máy tính khác nhau trên cùng một mạng. Nó cho phép các ứng dụng giao tiếp và trao đổi dữ liệu với nhau, bất kể ngôn ngữ lập trình hay nền tảng.",
   "kw": [
    [
     "tương tác",
     "tuong tac",
     "interoperab"
    ],
    [
     "mạng",
     "mang",
     "network"
    ],
    [
     "trao đổi dữ liệu",
     "trao doi du lieu",
     "giao tiếp",
     "giao tiep"
    ],
    [
     "ngôn ngữ",
     "nền tảng",
     "ngon ngu",
     "nen tang",
     "platform"
    ]
   ]
  },
  {
   "q": "So sánh SOAP và REST.",
   "a": "SOAP là giao thức với quy tắc nghiêm ngặt, dùng XML, mô tả bằng WSDL, chạy trên HTTP/SMTP/TCP, có thể stateful hoặc stateless, bảo mật tích hợp WS-Security, nặng và khó cache. REST là kiến trúc linh hoạt (JSON, XML, text), gần như luôn dùng HTTP/HTTPS, stateless, dựa vào HTTPS/OAuth2/JWT, nhẹ, nhanh và tận dụng cache của HTTP.",
   "kw": [
    [
     "soap"
    ],
    [
     "rest"
    ],
    [
     "xml"
    ],
    [
     "wsdl"
    ],
    [
     "json"
    ],
    [
     "ws-security",
     "ws security"
    ],
    [
     "cache"
    ]
   ]
  },
  {
   "q": "Tại sao REST phổ biến nhưng ngân hàng vẫn dùng SOAP?",
   "a": "Vì SOAP có WS-Security bảo mật cấp message (mã hóa/ký chỉ một phần message), WS-ReliableMessaging và WS-AtomicTransaction đảm bảo tin cậy và giao dịch phân tán (two-phase commit), nhiều hệ thống legacy đã xây bằng SOAP và việc viết lại tốn kém rủi ro, và WSDL cung cấp hợp đồng chặt chẽ giữa client và server.",
   "kw": [
    [
     "ws-security",
     "ws security",
     "message-level",
     "cấp message",
     "cap message"
    ],
    [
     "reliable",
     "tin cậy",
     "tin cay"
    ],
    [
     "transaction",
     "giao dịch",
     "giao dich"
    ],
    [
     "legacy",
     "kế thừa",
     "ke thua"
    ],
    [
     "wsdl",
     "contract",
     "hợp đồng",
     "hop dong"
    ]
   ]
  },
  {
   "q": "Các chuẩn bảo mật của SOAP là gì?",
   "a": "WS-Security cung cấp integrity, confidentiality và authentication cho thông điệp SOAP. XML Encryption mã hóa một phần hoặc toàn bộ thông điệp XML. XML Signature ký số một phần hoặc toàn bộ thông điệp để đảm bảo toàn vẹn và chống chối bỏ (non-repudiation).",
   "kw": [
    [
     "ws-security",
     "ws security"
    ],
    [
     "xml encryption",
     "mã hóa",
     "ma hoa"
    ],
    [
     "xml signature",
     "ký số",
     "ky so",
     "signature"
    ],
    [
     "non-repudiation",
     "chống chối bỏ",
     "chong choi bo",
     "toàn vẹn",
     "toan ven",
     "integrity"
    ]
   ]
  },
  {
   "q": "Khi định nghĩa một API cần quan tâm đến những thông số nào?",
   "a": "Endpoint và HTTP method, headers (Content-Type, Accept, Authorization), path parameters, query parameters, request body, response body, status codes, authentication và authorization, rate limiting và versioning.",
   "kw": [
    [
     "endpoint"
    ],
    [
     "header"
    ],
    [
     "path param",
     "path parameter"
    ],
    [
     "query"
    ],
    [
     "status code",
     "mã trạng thái",
     "ma trang thai"
    ],
    [
     "authentication",
     "xác thực",
     "xac thuc"
    ],
    [
     "rate limit"
    ],
    [
     "version"
    ]
   ]
  },
  {
   "q": "Nêu các bước định nghĩa một API (ví dụ API lấy danh sách sản phẩm).",
   "a": "Bước 1 xác định mục đích; 2 thiết kế endpoint và method (GET /products); 3 định nghĩa query parameters (search, category, minPrice, maxPrice, page, size, sort); 4 thiết kế cấu trúc response (content, thông tin phân trang, lỗi 400); 5 xác định status code (200, 400, 401, 403); 6 viết tài liệu bằng OpenAPI/Swagger.",
   "kw": [
    [
     "mục đích",
     "muc dich",
     "purpose"
    ],
    [
     "endpoint",
     "method"
    ],
    [
     "query param",
     "tham số",
     "tham so"
    ],
    [
     "response"
    ],
    [
     "status code"
    ],
    [
     "openapi",
     "swagger",
     "tài liệu",
     "tai lieu",
     "documentation"
    ]
   ]
  },
  {
   "q": "So sánh GET và POST.",
   "a": "GET lấy dữ liệu, idempotent, tham số gửi qua query string trong URL, bị giới hạn độ dài URL, có thể cache, lưu history và bookmark, kém an toàn cho dữ liệu nhạy cảm vì lộ trên URL. POST gửi dữ liệu để tạo tài nguyên, không idempotent, dữ liệu trong request body, không giới hạn kích thước, mặc định không được cache, và dữ liệu nằm trong body nên không lộ trên URL/history/log (nhưng vẫn cần HTTPS mới thật sự an toàn).",
   "kw": [
    [
     "get"
    ],
    [
     "post"
    ],
    [
     "idempotent"
    ],
    [
     "query string",
     "url"
    ],
    [
     "body"
    ],
    [
     "cache"
    ]
   ]
  },
  {
   "q": "Phân biệt các HTTP method GET, POST, PUT, PATCH.",
   "a": "GET lấy tài nguyên, safe và idempotent. POST tạo tài nguyên mới, không safe, không idempotent. PUT cập nhật toàn bộ tài nguyên (có thể tạo mới nếu chưa có), idempotent. PATCH cập nhật một phần tài nguyên, không nhất thiết idempotent.",
   "kw": [
    [
     "get"
    ],
    [
     "post"
    ],
    [
     "put"
    ],
    [
     "patch"
    ],
    [
     "idempotent"
    ],
    [
     "toàn bộ",
     "toan bo",
     "full",
     "replace"
    ],
    [
     "một phần",
     "mot phan",
     "partial"
    ]
   ]
  },
  {
   "q": "Khi nào dùng PUT và khi nào dùng POST để tạo mới tài nguyên?",
   "a": "Dùng POST khi client không biết URL của tài nguyên sẽ tạo; server quyết định URL và trả về trong header Location (kèm 201 Created). Dùng PUT khi client biết và chỉ định URL của tài nguyên, ví dụ PUT /users/123.",
   "kw": [
    [
     "post"
    ],
    [
     "put"
    ],
    [
     "location"
    ],
    [
     "client biết",
     "client biet",
     "chỉ định",
     "chi dinh",
     "url"
    ],
    [
     "server quyết định",
     "server quyet dinh",
     "server decide"
    ]
   ]
  },
  {
   "q": "Phân biệt 200 và 201.",
   "a": "200 OK nghĩa là request thành công, dùng cho GET, PUT, PATCH thành công. 201 Created nghĩa là request thành công và một tài nguyên mới đã được tạo, dùng cho POST thành công, thường kèm header Location.",
   "kw": [
    [
     "200",
     "ok"
    ],
    [
     "201",
     "created"
    ],
    [
     "post"
    ],
    [
     "tài nguyên mới",
     "tai nguyen moi",
     "new resource",
     "tạo",
     "tao"
    ]
   ]
  },
  {
   "q": "Phân biệt 401 và 403.",
   "a": "401 Unauthorized là lỗi xác thực (authentication): client chưa cung cấp hoặc cung cấp sai thông tin xác thực, có thể thử lại sau khi xác thực. 403 Forbidden là lỗi phân quyền (authorization): client đã xác thực nhưng không có quyền truy cập tài nguyên, thử lại cũng không thành công.",
   "kw": [
    [
     "401"
    ],
    [
     "403"
    ],
    [
     "authentication",
     "xác thực",
     "xac thuc"
    ],
    [
     "authorization",
     "phân quyền",
     "phan quyen"
    ],
    [
     "quyền",
     "quyen",
     "permission"
    ]
   ]
  },
  {
   "q": "Phân biệt 503 và 504.",
   "a": "503 Service Unavailable: server không thể xử lý request tạm thời do quá tải hoặc bảo trì. 504 Gateway Timeout: server đóng vai gateway/proxy không nhận được phản hồi kịp thời từ upstream server phía sau.",
   "kw": [
    [
     "503",
     "service unavailable"
    ],
    [
     "504",
     "gateway timeout"
    ],
    [
     "quá tải",
     "qua tai",
     "bảo trì",
     "bao tri",
     "overload",
     "maintenance"
    ],
    [
     "upstream",
     "proxy",
     "gateway"
    ]
   ]
  },
  {
   "q": "Nhóm mã 3xx là gì? Nêu các mã phổ biến.",
   "a": "3xx là nhóm Redirection: client cần thực hiện hành động bổ sung để hoàn thành request. 301 Moved Permanently: chuyển vĩnh viễn sang URL mới. 302 Found hoặc 307 Temporary Redirect: chuyển tạm thời, client vẫn dùng URL gốc. 304 Not Modified: dùng cho caching, cache của client vẫn hợp lệ.",
   "kw": [
    [
     "redirect",
     "chuyển hướng",
     "chuyen huong"
    ],
    [
     "301",
     "moved permanently"
    ],
    [
     "302",
     "307",
     "temporary"
    ],
    [
     "304",
     "not modified"
    ],
    [
     "cache"
    ]
   ]
  },
  {
   "q": "Thiết kế REST API để quản lý ghế trong rạp chiếu phim.",
   "a": "Resources: cinemas, theaters, showtimes, seats, bookings. Endpoints: GET /showtimes/{showtimeId}/seats (danh sách ghế và status), GET /showtimes/{showtimeId}/seats/{seatId}, POST /bookings (body gồm showtimeId, seatIds, userId; trả 201 Created với header Location: /bookings/789), POST /bookings/{bookingId}/confirm để xác nhận và thanh toán, DELETE /bookings/{bookingId} để hủy.",
   "kw": [
    [
     "showtime"
    ],
    [
     "seats",
     "ghế",
     "ghe"
    ],
    [
     "booking"
    ],
    [
     "post"
    ],
    [
     "201",
     "location"
    ],
    [
     "delete"
    ]
   ]
  },
  {
   "q": "Thiết kế Filtering và Sorting cho GET /products.",
   "a": "Filtering dùng query parameters: lọc chính xác (?status=AVAILABLE), theo khoảng (?price_gte=100&price_lte=500), full-text (?q=laptop). Sorting dùng tham số sort: ?sort=price (tăng dần mặc định), ?sort=-price (giảm dần dùng dấu -), nhiều trường ?sort=category,-price.",
   "kw": [
    [
     "filter",
     "lọc",
     "loc"
    ],
    [
     "query param"
    ],
    [
     "sort",
     "sắp xếp",
     "sap xep"
    ],
    [
     "asc",
     "tăng dần",
     "tang dan"
    ],
    [
     "desc",
     "giảm dần",
     "giam dan",
     "-price"
    ]
   ]
  },
  {
   "q": "Có những kiểu Pagination nào? So sánh.",
   "a": "Page-based (?page=2&size=20) dùng số trang và kích thước trang. Offset-based (?offset=40&limit=20) bỏ qua N phần tử rồi lấy limit. Cursor-based (?limit=20&after_cursor=abcde) dùng con trỏ tới phần tử kế tiếp, phù hợp tập dữ liệu rất lớn và thay đổi liên tục. Response nên trả cả data và thông tin phân trang (currentPage, pageSize, totalItems, totalPages, nextPage).",
   "kw": [
    [
     "page-based",
     "page based",
     "page"
    ],
    [
     "offset"
    ],
    [
     "cursor"
    ],
    [
     "limit",
     "size"
    ],
    [
     "totalitems",
     "totalpages",
     "tổng",
     "tong",
     "total"
    ]
   ]
  },
  {
   "q": "Tại sao cần API Versioning và có những chiến lược nào?",
   "a": "Cần versioning để tránh breaking changes làm hỏng client cũ, quản lý vòng đời API và giao tiếp rõ ràng về thay đổi. Các chiến lược: URI path (/v1/users), query parameter (?version=1), custom header (X-API-Version: 1) và media type/content negotiation (Accept: application/vnd.example.v1+json).",
   "kw": [
    [
     "breaking change"
    ],
    [
     "uri path",
     "path",
     "/v1"
    ],
    [
     "query param",
     "?version"
    ],
    [
     "header",
     "x-api-version"
    ],
    [
     "media type",
     "content negotiation",
     "accept",
     "vnd"
    ]
   ]
  },
  {
   "q": "So sánh ưu nhược điểm của các chiến lược API Versioning.",
   "a": "URI path: rõ ràng, dễ cache nhưng vi phạm nguyên tắc URI đại diện một tài nguyên. Query param: dễ implement, không đổi URI nhưng khó cache hơn. Custom header: URI sạch nhưng ít trực quan, cần công cụ đặc biệt để test. Media type: được coi là RESTful nhất nhưng phức tạp nhất để implement và dùng.",
   "kw": [
    [
     "uri path",
     "path"
    ],
    [
     "query"
    ],
    [
     "header"
    ],
    [
     "media type"
    ],
    [
     "cache"
    ],
    [
     "restful"
    ]
   ]
  },
  {
   "q": "Triển khai Pagination, Filtering, Sorting trong Spring MVC như thế nào?",
   "a": "Controller nhận @RequestParam (page, size, category, sortBy, sortDirection) với giá trị mặc định, validate size tối đa (ví dụ 100), dựng Sort.by(direction, sortBy), tạo PageRequest.of(page, size, sort), gọi service trả Page<Product> rồi map sang PagedResponse chứa content, page, size, totalElements, totalPages.",
   "kw": [
    [
     "requestparam"
    ],
    [
     "pagerequest",
     "pageable"
    ],
    [
     "sort"
    ],
    [
     "page<",
     "page"
    ],
    [
     "validate",
     "100",
     "giới hạn",
     "gioi han"
    ]
   ]
  },
  {
   "q": "Dùng JPA Specification để filter nâng cao như thế nào?",
   "a": "Specification cho phép xây truy vấn động an toàn. Bắt đầu từ Specification.where(null), rồi với mỗi điều kiện filter khác null thì spec = spec.and((root, query, cb) -> cb.equal / cb.greaterThanOrEqualTo / cb.like(...)). Cuối cùng gọi repository.findAll(spec, pageable).",
   "kw": [
    [
     "specification"
    ],
    [
     "and",
     "kết hợp",
     "ket hop"
    ],
    [
     "criteriabuilder",
     "cb.",
     "root"
    ],
    [
     "findall",
     "pageable"
    ],
    [
     "động",
     "dong",
     "dynamic"
    ]
   ]
  },
  {
   "q": "Thiết kế Error Handling toàn diện cho REST API với Spring.",
   "a": "Dùng @RestControllerAdvice tạo GlobalExceptionHandler với các @ExceptionHandler cho MethodArgumentNotValidException (validation), ResourceNotFoundException (404) và Exception chung (500). Trả về ErrorResponse thống nhất gồm timestamp, status, error, message, path, validationErrors và correlationId.",
   "kw": [
    [
     "restcontrolleradvice",
     "controlleradvice"
    ],
    [
     "exceptionhandler"
    ],
    [
     "errorresponse",
     "timestamp",
     "path"
    ],
    [
     "validation"
    ],
    [
     "404",
     "500"
    ],
    [
     "correlation"
    ]
   ]
  },
  {
   "q": "Validation cho request trong Spring thực hiện thế nào?",
   "a": "Dùng Bean Validation trên DTO với các annotation như @NotBlank, @Size, @NotNull, @DecimalMin, @Min. Ở controller đánh dấu tham số @Valid @RequestBody (và @Validated trên class nếu cần); khi không hợp lệ sẽ ném MethodArgumentNotValidException để GlobalExceptionHandler xử lý.",
   "kw": [
    [
     "bean validation",
     "validation"
    ],
    [
     "notblank",
     "notnull",
     "size",
     "min"
    ],
    [
     "@valid",
     "valid"
    ],
    [
     "dto",
     "requestbody"
    ],
    [
     "methodargumentnotvalid",
     "exception"
    ]
   ]
  },
  {
   "q": "HATEOAS là gì và triển khai trong Spring thế nào?",
   "a": "HATEOAS (Hypermedia as the Engine of Application State) là ràng buộc của REST cho phép client tương tác với API thông qua các hypermedia link trong response. Trong Spring dùng Spring HATEOAS: bọc object bằng EntityModel.of(product) rồi add link bằng linkTo(methodOn(Controller.class).method(...)).withSelfRel() hoặc withRel(\"reviews\").",
   "kw": [
    [
     "hateoas",
     "hypermedia"
    ],
    [
     "link"
    ],
    [
     "entitymodel"
    ],
    [
     "linkto",
     "methodon"
    ],
    [
     "selfrel",
     "withrel",
     "rel"
    ]
   ]
  },
  {
   "q": "Triển khai Rate Limiting cho API như thế nào?",
   "a": "Dùng một WebFilter kết hợp Redis để đếm request theo client (API key hoặc IP). Với mỗi request tăng counter key rate_limit:{clientId} (INCR); khi count == 1 đặt expire (ví dụ 1 phút); nếu count vượt ngưỡng (ví dụ 100 request/phút) thì trả HTTP 429 Too Many Requests, ngược lại cho đi tiếp chain.",
   "kw": [
    [
     "webfilter",
     "filter"
    ],
    [
     "redis"
    ],
    [
     "increment",
     "incr",
     "counter",
     "đếm",
     "dem"
    ],
    [
     "expire",
     "ttl"
    ],
    [
     "429",
     "too many requests"
    ]
   ]
  },
  {
   "q": "Tài liệu hóa API với OpenAPI/Swagger trong Spring như thế nào?",
   "a": "Dùng springdoc-openapi để tự động tạo tài liệu OpenAPI 3. Cấu hình bằng @OpenAPIDefinition (info, security) và @SecurityScheme (bearerAuth, JWT). Trên controller dùng @Tag, @Operation, @ApiResponse, @Parameter để mô tả endpoint, response và tham số.",
   "kw": [
    [
     "springdoc",
     "openapi",
     "swagger"
    ],
    [
     "openapidefinition",
     "securityscheme",
     "bearer",
     "jwt"
    ],
    [
     "tag"
    ],
    [
     "operation"
    ],
    [
     "apiresponse",
     "parameter"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "REST (Representational State Transfer) thực chất là gì?",
   "o": [
    "Một kiểu kiến trúc dựa trên các ràng buộc, không phải giao thức",
    "Một giao thức truyền tải ở tầng TCP",
    "Một chuẩn mã hóa dữ liệu của W3C",
    "Một framework Java của Spring"
   ],
   "a": 0,
   "e": "REST là architectural style, không phải protocol hay standard."
  },
  {
   "q": "Ràng buộc Stateless của REST có nghĩa là gì?",
   "o": [
    "Server lưu session của client trong bộ nhớ",
    "Client không được gửi header",
    "Response không bao giờ có body",
    "Mỗi request chứa đủ thông tin, server không lưu trạng thái client giữa các request"
   ],
   "a": 3,
   "e": "Stateless giúp dễ scale vì mọi instance xử lý được mọi request."
  },
  {
   "q": "Ví dụ /users/123 minh họa thành phần nào của Uniform Interface?",
   "o": [
    "HATEOAS",
    "Layered System",
    "Identification of resources",
    "Self-descriptive messages"
   ],
   "a": 2,
   "e": "Mỗi tài nguyên được xác định bởi URI duy nhất."
  },
  {
   "q": "Web Service là gì?",
   "o": [
    "Một trang web tĩnh phục vụ HTML",
    "Hệ thống phần mềm cho phép các máy tính khác nhau trên mạng tương tác, độc lập ngôn ngữ và nền tảng",
    "Một loại cơ sở dữ liệu quan hệ",
    "Một trình duyệt dành cho API"
   ],
   "a": 1,
   "e": "Web Service cho phép ứng dụng giao tiếp bất kể ngôn ngữ hay nền tảng."
  },
  {
   "q": "Điểm khác biệt về loại giữa SOAP và REST là gì?",
   "o": [
    "SOAP là kiến trúc còn REST là giao thức",
    "SOAP là giao thức với quy tắc nghiêm ngặt, REST là kiến trúc",
    "Cả hai đều là giao thức",
    "Cả hai đều là ngôn ngữ lập trình"
   ],
   "a": 1,
   "e": "SOAP = Simple Object Access Protocol; REST = architectural style."
  },
  {
   "q": "Về caching, SOAP và REST khác nhau thế nào?",
   "o": [
    "REST dễ tận dụng cache của HTTP, SOAP khó cache hơn",
    "SOAP cache dễ hơn REST",
    "Cả hai đều không thể cache",
    "REST không hỗ trợ cache"
   ],
   "a": 0,
   "e": "REST dùng cơ chế cache HTTP chuẩn."
  },
  {
   "q": "Ngân hàng vẫn dùng SOAP vì WS-Security cho phép điều gì?",
   "o": [
    "Chỉ mã hóa toàn bộ kênh truyền TLS",
    "Bỏ qua mọi xác thực",
    "Chuyển mọi dữ liệu sang JSON",
    "Mã hóa và ký số chỉ một phần message, giữ header khác dạng clear text cho intermediary"
   ],
   "a": 3,
   "e": "Bảo mật cấp message linh hoạt hơn bảo mật cấp kênh truyền HTTPS."
  },
  {
   "q": "WS-AtomicTransaction hỗ trợ điều gì?",
   "o": [
    "Cache phân tán",
    "Phân trang dữ liệu",
    "Giao dịch phân tán (two-phase commit) qua nhiều dịch vụ",
    "Giới hạn tốc độ request"
   ],
   "a": 2,
   "e": "WS-AtomicTransaction hỗ trợ distributed transaction."
  },
  {
   "q": "WSDL đóng vai trò gì trong SOAP?",
   "o": [
    "Chuẩn mã hóa message",
    "Giao thức truyền tải",
    "Hợp đồng chi tiết, chặt chẽ giữa client và server",
    "Công cụ cache"
   ],
   "a": 2,
   "e": "WSDL (Web Services Description Language) giảm hiểu lầm khi tích hợp."
  },
  {
   "q": "Chuẩn nào dùng để ký số message XML đảm bảo toàn vẹn và chống chối bỏ?",
   "o": [
    "XML Encryption",
    "XML Signature",
    "OAuth2",
    "CORS"
   ],
   "a": 1,
   "e": "XML Encryption mã hóa, XML Signature ký số."
  },
  {
   "q": "Header Accept trong HTTP request dùng để làm gì?",
   "o": [
    "Cho biết định dạng mà client muốn nhận trong response",
    "Mô tả định dạng của request body",
    "Chứa thông tin xác thực",
    "Chỉ định phiên bản server"
   ],
   "a": 0,
   "e": "Content-Type mô tả request body; Accept là định dạng mong muốn nhận."
  },
  {
   "q": "Điểm nào đúng khi so sánh GET và POST?",
   "o": [
    "POST idempotent, GET thì không",
    "Cả hai đều không idempotent",
    "Cả hai đều luôn tạo tài nguyên mới",
    "GET idempotent, POST thì không"
   ],
   "a": 3,
   "e": "Gọi POST nhiều lần có thể tạo nhiều tài nguyên mới."
  },
  {
   "q": "Vì sao GET kém an toàn cho dữ liệu nhạy cảm?",
   "o": [
    "Vì GET không dùng được HTTPS",
    "Vì GET luôn có body",
    "Vì GET bị mã hóa yếu hơn",
    "Dữ liệu hiển thị trên URL và có thể lưu trong lịch sử trình duyệt"
   ],
   "a": 3,
   "e": "Tham số trong query string lộ ra URL, history, log."
  },
  {
   "q": "Hạn chế dữ liệu của GET là gì?",
   "o": [
    "Không giới hạn",
    "Chỉ gửi được số nguyên",
    "Bị giới hạn bởi độ dài tối đa của URL",
    "Chỉ gửi được JSON"
   ],
   "a": 2,
   "e": "URL thường bị giới hạn khoảng 2048 ký tự."
  },
  {
   "q": "PUT khác POST ở tính chất nào?",
   "o": [
    "PUT không bao giờ cập nhật",
    "PUT idempotent",
    "PUT luôn trả 201",
    "PUT không dùng URL cụ thể"
   ],
   "a": 1,
   "e": "Gọi PUT nhiều lần cùng dữ liệu cho cùng kết quả."
  },
  {
   "q": "PATCH dùng để làm gì?",
   "o": [
    "Cập nhật một phần tài nguyên đã tồn tại",
    "Thay thế toàn bộ tài nguyên",
    "Xóa tài nguyên",
    "Tạo tài nguyên mới tại URL do server chọn"
   ],
   "a": 0,
   "e": "PUT cập nhật toàn bộ; PATCH một phần và không nhất thiết idempotent."
  },
  {
   "q": "PATCH {\"stock\": \"+1\"} (tăng thêm 1) gọi lặp lại nhiều lần thì sao?",
   "o": [
    "Kết quả khác nhau mỗi lần gọi, tức không idempotent",
    "Luôn idempotent vì là PATCH",
    "Luôn safe vì chỉ cập nhật một phần",
    "Luôn tạo tài nguyên mới"
   ],
   "a": 0,
   "e": "PATCH không đảm bảo idempotent; kiểu 'tăng thêm 1' thì không, còn 'set status=ACTIVE' thì có."
  },
  {
   "q": "Khi client KHÔNG biết URL của tài nguyên sẽ tạo, nên dùng phương thức nào?",
   "o": [
    "PUT với URL do client đoán",
    "GET với query tạo mới",
    "DELETE rồi tạo lại",
    "POST, server trả URL trong header Location"
   ],
   "a": 3,
   "e": "POST để server quyết định URL; PUT khi client chỉ định URL như PUT /users/123."
  },
  {
   "q": "Mã trạng thái nào dùng khi POST tạo tài nguyên mới thành công?",
   "o": [
    "200 OK",
    "204 No Content",
    "201 Created",
    "302 Found"
   ],
   "a": 2,
   "e": "201 nghĩa là request thành công và tài nguyên mới đã được tạo."
  },
  {
   "q": "401 Unauthorized thực chất chỉ lỗi gì?",
   "o": [
    "Lỗi phân quyền của user đã đăng nhập",
    "Lỗi xác thực (chưa cung cấp hoặc sai thông tin xác thực)",
    "Lỗi server quá tải",
    "Lỗi URL không tồn tại"
   ],
   "a": 1,
   "e": "401 liên quan authentication; 403 liên quan authorization."
  },
  {
   "q": "403 Forbidden nghĩa là gì?",
   "o": [
    "Chưa gửi token",
    "Đã xác thực nhưng không có quyền truy cập tài nguyên",
    "Server chưa sẵn sàng",
    "Tài nguyên không tồn tại"
   ],
   "a": 1,
   "e": "Thử lại với cùng quyền sẽ không thành công."
  },
  {
   "q": "503 Service Unavailable mô tả tình huống nào?",
   "o": [
    "Server tạm thời không xử lý được do quá tải hoặc bảo trì",
    "Gateway không nhận được phản hồi từ upstream",
    "Client gửi sai cú pháp",
    "Tài nguyên đã chuyển vĩnh viễn"
   ],
   "a": 0,
   "e": "503 là tình trạng tạm thời; 504 liên quan upstream timeout."
  },
  {
   "q": "504 Gateway Timeout xảy ra khi nào?",
   "o": [
    "Server đang bảo trì",
    "Client chưa đăng nhập",
    "Request body quá lớn",
    "Gateway/proxy không nhận được phản hồi kịp thời từ upstream server"
   ],
   "a": 3,
   "e": "504 là lỗi timeout ở gateway/proxy."
  },
  {
   "q": "Mã 301 Moved Permanently nói với client điều gì?",
   "o": [
    "Tài nguyên chuyển tạm thời",
    "Cache vẫn còn hợp lệ",
    "Tài nguyên đã chuyển vĩnh viễn, nên dùng URL mới cho các request sau",
    "Cần xác thực lại"
   ],
   "a": 2,
   "e": "302/307 là tạm thời, 301 là vĩnh viễn."
  },
  {
   "q": "Mã 304 Not Modified được dùng để làm gì?",
   "o": [
    "Báo tài nguyên đã bị xóa",
    "Báo lỗi xác thực",
    "Báo cache của client vẫn hợp lệ, không cần tải lại",
    "Báo server quá tải"
   ],
   "a": 2,
   "e": "304 phục vụ cơ chế caching."
  },
  {
   "q": "Khi tạo booking thành công bằng POST /bookings, response đúng là gì?",
   "o": [
    "200 OK không có header",
    "201 Created kèm header Location: /bookings/{id}",
    "404 Not Found",
    "301 Moved Permanently"
   ],
   "a": 1,
   "e": "Server quyết định URL của booking và trả trong Location."
  },
  {
   "q": "Trong filter, cú pháp ?sort=-price có nghĩa là gì?",
   "o": [
    "Sắp xếp giảm dần theo price",
    "Sắp xếp tăng dần theo price",
    "Loại trừ trường price",
    "Lọc price âm"
   ],
   "a": 0,
   "e": "Dấu - biểu thị desc; mặc định là asc."
  },
  {
   "q": "?sort=category,-price nghĩa là gì?",
   "o": [
    "Sắp xếp price tăng dần, sau đó category giảm dần",
    "Chỉ sắp xếp theo category",
    "Lọc category và price",
    "Sắp xếp category tăng dần, sau đó price giảm dần"
   ],
   "a": 3,
   "e": "Nhiều trường phân tách bởi dấu phẩy, - là giảm dần."
  },
  {
   "q": "Kiểu pagination nào phù hợp nhất cho tập dữ liệu rất lớn và thay đổi liên tục?",
   "o": [
    "Page-based pagination",
    "Offset-based pagination",
    "Không phân trang",
    "Cursor-based pagination"
   ],
   "a": 3,
   "e": "Cursor trỏ tới phần tử kế tiếp, ổn định khi dữ liệu thay đổi."
  },
  {
   "q": "?offset=40&limit=20 nghĩa là gì?",
   "o": [
    "Lấy trang 40 với 20 phần tử",
    "Lấy 40 phần tử sau cursor 20",
    "Bỏ qua 40 phần tử đầu rồi lấy 20 phần tử tiếp theo",
    "Lấy 60 phần tử đầu"
   ],
   "a": 2,
   "e": "Đó là offset-based pagination."
  },
  {
   "q": "Chiến lược versioning nào đặt version trực tiếp trong URL như /v1/users?",
   "o": [
    "Query Parameter Versioning",
    "URI Path Versioning",
    "Custom Header Versioning",
    "Media Type Versioning"
   ],
   "a": 1,
   "e": "Phổ biến và đơn giản nhất, rõ ràng và dễ cache."
  },
  {
   "q": "Nhược điểm của URI Path Versioning là gì?",
   "o": [
    "Vi phạm nguyên tắc URI nên đại diện cho một tài nguyên duy nhất",
    "Khó cache",
    "Ít trực quan, cần công cụ đặc biệt",
    "Phức tạp nhất để implement"
   ],
   "a": 0,
   "e": "Ưu điểm: rõ ràng, dễ hiểu, dễ cache."
  },
  {
   "q": "Chiến lược versioning nào được coi là RESTful nhất nhưng phức tạp nhất?",
   "o": [
    "Media Type Versioning (Accept: application/vnd.example.v1+json)",
    "URI Path Versioning",
    "Query Parameter Versioning",
    "Custom Header Versioning"
   ],
   "a": 0,
   "e": "Dùng content negotiation qua Accept header."
  },
  {
   "q": "Trong Spring, @GetMapping(headers = \"X-API-Version=1\") thể hiện chiến lược nào?",
   "o": [
    "Query Parameter Versioning",
    "URI Path Versioning",
    "Media Type Versioning",
    "Custom Header Versioning"
   ],
   "a": 3,
   "e": "Version nằm trong custom HTTP header."
  },
  {
   "q": "Nhược điểm của Query Parameter Versioning là gì?",
   "o": [
    "Vi phạm quy ước HTTP method",
    "Không thể dùng trong Spring",
    "Khó cache hơn URI path versioning",
    "Bắt buộc đổi URI"
   ],
   "a": 2,
   "e": "Ưu điểm: dễ implement, không đổi URI."
  },
  {
   "q": "Trong ví dụ ProductController, vì sao kiểm tra size > 100 và ném InvalidRequestException?",
   "o": [
    "Để bắt buộc client dùng sort",
    "Giới hạn page size tối đa để tránh truy vấn quá lớn",
    "Để bật cache",
    "Để tránh lỗi 404"
   ],
   "a": 1,
   "e": "Validate page size là thực hành tốt khi phân trang."
  },
  {
   "q": "JPA Specification giải quyết vấn đề gì?",
   "o": [
    "Tự động tạo bảng database",
    "Xây dựng truy vấn động với nhiều điều kiện filter tùy chọn",
    "Mã hóa dữ liệu nhạy cảm",
    "Quản lý phiên người dùng"
   ],
   "a": 1,
   "e": "Mỗi filter khác null được and() vào spec."
  },
  {
   "q": "Annotation nào dùng để tạo handler xử lý exception toàn cục cho mọi controller REST?",
   "o": [
    "@RestControllerAdvice",
    "@RestController",
    "@Component",
    "@EnableWebSecurity"
   ],
   "a": 0,
   "e": "Kết hợp @ExceptionHandler trong GlobalExceptionHandler."
  },
  {
   "q": "Exception nào được ném khi @Valid @RequestBody thất bại validation?",
   "o": [
    "ResourceNotFoundException",
    "NullPointerException",
    "HttpRequestMethodNotSupportedException",
    "MethodArgumentNotValidException"
   ],
   "a": 3,
   "e": "Handler này trả lỗi validation cho client."
  },
  {
   "q": "Annotation Bean Validation nào dùng cho chuỗi không được rỗng hoặc toàn khoảng trắng?",
   "o": [
    "@NotNull",
    "@Min",
    "@NotBlank",
    "@DecimalMin"
   ],
   "a": 2,
   "e": "@NotBlank kiểm tra chuỗi có nội dung; @NotNull chỉ kiểm tra khác null."
  },
  {
   "q": "Với Spring HATEOAS, lớp nào bọc đối tượng để thêm link?",
   "o": [
    "ResponseEntity",
    "PagedResponse",
    "EntityModel",
    "HttpEntity"
   ],
   "a": 2,
   "e": "EntityModel.of(product) rồi add link."
  },
  {
   "q": "HATEOAS cho phép client làm gì?",
   "o": [
    "Bỏ qua việc xác thực",
    "Khám phá các hành động và tài nguyên khác qua link trong response",
    "Cache vĩnh viễn response",
    "Tự sinh version API"
   ],
   "a": 1,
   "e": "Hypermedia as the Engine of Application State."
  },
  {
   "q": "Trong RateLimitFilter dùng Redis, khi nào đặt expire cho key?",
   "o": [
    "Khi count == 1 (request đầu tiên của cửa sổ)",
    "Mỗi request đều đặt lại expire",
    "Khi count > 100",
    "Sau khi trả response thành công"
   ],
   "a": 0,
   "e": "Đặt TTL ở lần tăng đầu tiên để cửa sổ 1 phút bắt đầu."
  },
  {
   "q": "Vượt giới hạn rate limit nên trả HTTP status nào?",
   "o": [
    "401 Unauthorized",
    "403 Forbidden",
    "504 Gateway Timeout",
    "429 Too Many Requests"
   ],
   "a": 3,
   "e": "Code dùng HttpStatus.TOO_MANY_REQUESTS."
  },
  {
   "q": "Công cụ nào thường dùng để tự động tạo tài liệu OpenAPI 3 trong Spring?",
   "o": [
    "Hibernate Validator",
    "Spring Cloud Gateway",
    "Lombok",
    "springdoc-openapi"
   ],
   "a": 3,
   "e": "springdoc-openapi sinh Swagger UI/OpenAPI từ annotation."
  }
 ]
};
