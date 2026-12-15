window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t47"] = {
 "essays": [
  {
   "q": "API Gateway là gì và có những chức năng chính nào?",
   "a": "API Gateway là điểm vào duy nhất (single entry point) cho mọi client request, đóng vai trò lớp trung gian giữa client và các microservices. Chức năng: Request Routing, Authentication & Authorization tập trung, Rate Limiting & Throttling, Request/Response Transformation, Load Balancing, Caching, Circuit Breaking, Logging & Monitoring tập trung.",
   "kw": [
    [
     "single entry point",
     "điểm vào duy nhất",
     "diem vao duy nhat",
     "entry point"
    ],
    [
     "routing",
     "định tuyến",
     "dinh tuyen"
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
     "circuit break",
     "caching",
     "logging"
    ]
   ]
  },
  {
   "q": "Xử lý versioning tại API Gateway như thế nào?",
   "a": "URL Versioning: .../v1/resource (phổ biến nhất), gateway route /v1/* tới service phiên bản 1. Header-based Versioning: dựa vào custom header như X-API-Version: 1. Content Negotiation: dựa vào header Accept, ví dụ application/vnd.company.app-v1+json.",
   "kw": [
    [
     "url",
     "/v1"
    ],
    [
     "header",
     "x-api-version"
    ],
    [
     "accept",
     "content negotiation"
    ],
    [
     "route",
     "định tuyến",
     "dinh tuyen"
    ]
   ]
  },
  {
   "q": "Các biện pháp bảo mật ở API Gateway?",
   "a": "Authentication bằng OAuth2/OIDC, JWT, API Keys; Rate Limiting/Throttling chống DoS và lạm dụng; Input Validation kiểm tra và làm sạch dữ liệu đầu vào; TLS/SSL mã hóa traffic; IP Whitelisting/Blacklisting; tích hợp WAF.",
   "kw": [
    [
     "oauth2",
     "oidc",
     "jwt",
     "api key"
    ],
    [
     "rate limit",
     "throttl"
    ],
    [
     "input validation",
     "validation"
    ],
    [
     "tls",
     "ssl"
    ],
    [
     "waf",
     "ip whitelist",
     "blacklist"
    ]
   ]
  },
  {
   "q": "API Gateway xử lý lỗi của downstream services bằng cách nào?",
   "a": "Circuit Breaker (Resilience4j, Hystrix) tự động ngắt kết nối tới service lỗi; Timeouts đặt thời gian chờ tối đa; Fallbacks trả response mặc định hoặc từ cache; Retries tự thử lại với backoff policy; Bulkhead cô lập tài nguyên để lỗi một service không ảnh hưởng service khác.",
   "kw": [
    [
     "circuit breaker"
    ],
    [
     "timeout"
    ],
    [
     "fallback"
    ],
    [
     "retry",
     "backoff"
    ],
    [
     "bulkhead"
    ]
   ]
  },
  {
   "q": "So sánh AWS API Gateway, Spring Cloud Gateway và Netflix Zuul 1.",
   "a": "AWS API Gateway: managed service, serverless, tích hợp sâu với hệ sinh thái AWS, được phát triển tích cực. Spring Cloud Gateway: non-blocking, reactive, tích hợp tốt với Spring, là lựa chọn hiện đại cho Spring. Netflix Zuul 1: blocking, synchronous, tích hợp Netflix OSS, đã vào maintenance mode.",
   "kw": [
    [
     "aws",
     "managed",
     "serverless"
    ],
    [
     "spring cloud gateway",
     "reactive",
     "non-blocking"
    ],
    [
     "zuul",
     "blocking"
    ],
    [
     "maintenance"
    ]
   ]
  },
  {
   "q": "Mô tả luồng Authentication/Authorization qua API Gateway.",
   "a": "Client gửi request kèm credentials (JWT trong header Authorization) tới Gateway. Gateway xác thực token (chữ ký, hết hạn); không hợp lệ thì từ chối. Nếu hợp lệ, gateway trích thông tin (userId, roles) và thêm vào header (X-User-Id, X-User-Roles) rồi định tuyến tới microservice. Microservice tin tưởng thông tin đã xác thực và thực hiện phân quyền chi tiết (fine-grained authorization) nếu cần.",
   "kw": [
    [
     "jwt",
     "token"
    ],
    [
     "xác thực",
     "xac thuc",
     "validate",
     "verify",
     "chữ ký",
     "chu ky",
     "signature"
    ],
    [
     "header",
     "x-user-id"
    ],
    [
     "định tuyến",
     "dinh tuyen",
     "route",
     "forward"
    ],
    [
     "fine-grained",
     "phân quyền",
     "phan quyen",
     "authorization"
    ]
   ]
  },
  {
   "q": "Vì sao nên tập trung authentication tại API Gateway nhưng vẫn cần authorization chi tiết ở microservice?",
   "a": "Tập trung authentication ở gateway tránh lặp code xác thực ở mọi service và có điểm kiểm soát duy nhất. Tuy nhiên quyết định phân quyền nghiệp vụ (ai được thao tác trên tài nguyên cụ thể) cần ngữ cảnh domain nên microservice thực hiện fine-grained authorization dựa trên userId/roles từ header đáng tin cậy. Cần đảm bảo service chỉ nhận traffic từ gateway.",
   "kw": [
    [
     "tập trung",
     "tap trung",
     "centraliz",
     "single"
    ],
    [
     "fine-grained",
     "chi tiết",
     "chi tiet"
    ],
    [
     "microservice"
    ],
    [
     "header",
     "roles",
     "userid"
    ]
   ]
  },
  {
   "q": "Lợi ích của việc dùng API Gateway trong kiến trúc microservices?",
   "a": "Client chỉ làm việc với một điểm vào, không cần biết địa chỉ từng service; các cross-cutting concern (auth, rate limit, logging, caching, circuit breaking) xử lý tập trung; có thể transform request/response và quản lý versioning. Cần lưu ý gateway có thể trở thành single point of failure/bottleneck nên phải scale và có redundancy.",
   "kw": [
    [
     "single entry point",
     "điểm vào",
     "diem vao",
     "entry point"
    ],
    [
     "cross-cutting",
     "tập trung",
     "tap trung",
     "centraliz"
    ],
    [
     "auth",
     "rate limit",
     "logging"
    ],
    [
     "single point of failure",
     "bottleneck",
     "nút thắt",
     "nut that"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "API Gateway đóng vai trò gì?",
   "o": [
    "Điểm vào duy nhất giữa client và các microservices",
    "Cơ sở dữ liệu trung tâm",
    "Công cụ build CI",
    "Message broker"
   ],
   "a": 0,
   "e": "Single entry point cho mọi request."
  },
  {
   "q": "Chức năng nào KHÔNG phải của API Gateway điển hình?",
   "o": [
    "Request Routing",
    "Lưu trữ dữ liệu nghiệp vụ chính của các service",
    "Rate Limiting",
    "Logging & Monitoring"
   ],
   "a": 1,
   "e": "Dữ liệu nghiệp vụ thuộc từng microservice."
  },
  {
   "q": "Request Routing là gì?",
   "o": [
    "Mã hóa request",
    "Nén response",
    "Định tuyến request đến service phù hợp",
    "Sinh token"
   ],
   "a": 2,
   "e": "Gateway chọn service đích."
  },
  {
   "q": "Request/Response Transformation là gì?",
   "o": [
    "Đổi mật khẩu người dùng",
    "Chuyển DB sang NoSQL",
    "Nhân bản service",
    "Thay đổi cấu trúc request hoặc response"
   ],
   "a": 3,
   "e": "Ví dụ đổi header hoặc body."
  },
  {
   "q": "Circuit Breaking trong gateway nhằm mục đích?",
   "o": [
    "Tăng tốc cache",
    "Ngăn lỗi lan truyền khi service downstream lỗi",
    "Mã hóa traffic",
    "Gán version API"
   ],
   "a": 1,
   "e": "Ngắt kết nối service lỗi."
  },
  {
   "q": "URL Versioning tại gateway hoạt động thế nào?",
   "o": [
    "Đọc header X-API-Version",
    "Đọc Accept header",
    "Gateway route /v1/* đến service phiên bản 1",
    "Đọc cookie phiên bản"
   ],
   "a": 2,
   "e": "Phiên bản nằm trong đường dẫn."
  },
  {
   "q": "Header-based Versioning dùng gì?",
   "o": [
    "Segment /v1 trong URL",
    "Query ?v=1 bắt buộc",
    "Token JWT",
    "Custom header như X-API-Version: 1"
   ],
   "a": 3,
   "e": "Phiên bản qua header tùy chỉnh."
  },
  {
   "q": "Accept: application/vnd.company.app-v1+json thuộc kiểu versioning nào?",
   "o": [
    "Content Negotiation",
    "URL Versioning",
    "Query Parameter",
    "Header X-API-Version"
   ],
   "a": 0,
   "e": "Phiên bản trong media type."
  },
  {
   "q": "Cách versioning nào được nêu là phổ biến nhất?",
   "o": [
    "Header Versioning",
    "Content Negotiation",
    "URL Versioning",
    "Subdomain"
   ],
   "a": 2,
   "e": "Dễ dùng và rõ ràng."
  },
  {
   "q": "Giao thức bảo mật nào dùng để mã hóa traffic ở gateway?",
   "o": [
    "OAuth2",
    "JWT",
    "CORS",
    "TLS/SSL"
   ],
   "a": 3,
   "e": "TLS/SSL mã hóa kênh truyền."
  },
  {
   "q": "Input Validation ở gateway nhằm?",
   "o": [
    "Kiểm tra và làm sạch dữ liệu đầu vào",
    "Mã hóa dữ liệu lưu trữ",
    "Cân bằng tải",
    "Sinh API key"
   ],
   "a": 0,
   "e": "Giảm rủi ro injection và dữ liệu xấu."
  },
  {
   "q": "WAF integration giúp?",
   "o": [
    "Tăng tốc DB",
    "Lọc traffic độc hại (tấn công web)",
    "Quản lý session",
    "Nén JSON"
   ],
   "a": 1,
   "e": "WAF là firewall cho ứng dụng web."
  },
  {
   "q": "Cách xác thực nào gateway thường dùng?",
   "o": [
    "Chỉ username/password trong URL",
    "Chỉ IP nguồn",
    "Không xác thực",
    "OAuth2/OIDC, JWT, API Keys"
   ],
   "a": 3,
   "e": "Là các cơ chế chuẩn."
  },
  {
   "q": "Resilience4j và Hystrix dùng để làm gì trong gateway?",
   "o": [
    "Triển khai Circuit Breaker",
    "Routing",
    "Logging",
    "Mã hóa"
   ],
   "a": 0,
   "e": "Ngắt kết nối service lỗi tự động."
  },
  {
   "q": "Fallback ở gateway là gì?",
   "o": [
    "Tự động tăng số instance",
    "Trả về response mặc định hoặc từ cache khi service lỗi",
    "Chặn IP",
    "Mã hóa lại token"
   ],
   "a": 1,
   "e": "Giúp client vẫn nhận được phản hồi."
  },
  {
   "q": "Retries cần đi kèm gì để tránh bão request?",
   "o": [
    "Thêm nhiều instance",
    "Tắt timeout",
    "Backoff policy",
    "Tắt circuit breaker"
   ],
   "a": 2,
   "e": "Backoff giãn cách các lần thử."
  },
  {
   "q": "Bulkhead Pattern đảm bảo điều gì?",
   "o": [
    "Lỗi ở một service không làm cạn tài nguyên của service khác",
    "Mọi request đều được retry",
    "Mọi response được cache",
    "Mọi user đều có token"
   ],
   "a": 0,
   "e": "Cô lập tài nguyên theo phần."
  },
  {
   "q": "Spring Cloud Gateway có mô hình nào?",
   "o": [
    "Blocking, synchronous",
    "Non-blocking, reactive",
    "Serverless managed",
    "Chỉ batch"
   ],
   "a": 1,
   "e": "Xây trên Spring WebFlux/Netty."
  },
  {
   "q": "Netflix Zuul 1 có mô hình nào?",
   "o": [
    "Non-blocking reactive",
    "Serverless",
    "Blocking, synchronous",
    "Event-driven hoàn toàn"
   ],
   "a": 2,
   "e": "Mỗi request chiếm một thread."
  },
  {
   "q": "Netflix Zuul 1 hiện ở trạng thái nào?",
   "o": [
    "Phát triển tích cực",
    "Là mặc định của Spring Boot",
    "Đã thay thế Spring Cloud Gateway",
    "Maintenance mode"
   ],
   "a": 3,
   "e": "Spring Cloud Gateway là lựa chọn hiện đại."
  },
  {
   "q": "AWS API Gateway là loại nào?",
   "o": [
    "Thư viện Java chạy cùng ứng dụng",
    "Managed service, serverless",
    "Reverse proxy tự host trên Zuul",
    "Message queue"
   ],
   "a": 1,
   "e": "Tích hợp sâu với hệ sinh thái AWS."
  },
  {
   "q": "Bước đầu tiên trong luồng xác thực qua gateway?",
   "o": [
    "Microservice phát hành token",
    "Gateway truy vấn DB người dùng cho mọi request",
    "Client gửi request kèm JWT trong header Authorization",
    "Client gọi trực tiếp microservice"
   ],
   "a": 2,
   "e": "Gateway nhận credentials rồi xác thực."
  },
  {
   "q": "Gateway kiểm tra gì khi xác thực JWT?",
   "o": [
    "Kích thước token",
    "Số lượng microservice",
    "Địa chỉ MAC",
    "Chữ ký và ngày hết hạn"
   ],
   "a": 3,
   "e": "Token hợp lệ nếu chữ ký đúng và chưa hết hạn."
  },
  {
   "q": "Nếu token không hợp lệ, gateway làm gì?",
   "o": [
    "Từ chối request",
    "Chuyển tiếp đến microservice",
    "Tạo token mới",
    "Bỏ qua kiểm tra"
   ],
   "a": 0,
   "e": "Không định tuyến request chưa xác thực."
  },
  {
   "q": "Gateway thêm gì vào request sau khi xác thực token hợp lệ?",
   "o": [
    "Mật khẩu người dùng",
    "Khóa riêng của gateway",
    "Header như X-User-Id, X-User-Roles",
    "Chuỗi kết nối DB"
   ],
   "a": 2,
   "e": "Microservice dựa vào thông tin này."
  },
  {
   "q": "Microservice sau gateway thường thực hiện gì?",
   "o": [
    "Xác thực lại chữ ký JWT bằng cách gọi client",
    "Không bao giờ phân quyền",
    "Định tuyến đến service khác",
    "Phân quyền chi tiết (fine-grained authorization) nếu cần"
   ],
   "a": 3,
   "e": "Gateway xác thực, service quyết định quyền chi tiết."
  },
  {
   "q": "Rủi ro khi microservice tin tưởng header X-User-Id từ gateway?",
   "o": [
    "Nếu gọi trực tiếp, kẻ tấn công có thể giả mạo header",
    "Header bị mã hóa nên không dùng được",
    "JWT bị hết hạn ngay",
    "Gateway bị chậm"
   ],
   "a": 0,
   "e": "Cần đảm bảo service chỉ nhận traffic từ gateway (mạng nội bộ, mTLS)."
  }
 ]
};
