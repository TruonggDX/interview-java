window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t55"] = {
 "essays": [
  {
   "q": "SQL Injection là gì?",
   "a": "SQL Injection là kỹ thuật tấn công chèn các câu lệnh SQL độc hại vào input của ứng dụng để DB thực thi ngoài ý muốn (vd bypass đăng nhập, đọc/xóa dữ liệu).",
   "kw": [
    [
     "sql injection",
     "sql"
    ],
    [
     "chèn",
     "chen",
     "inject"
    ],
    [
     "input",
     "đầu vào",
     "dau vao"
    ],
    [
     "độc hại",
     "doc hai",
     "malicious"
    ]
   ]
  },
  {
   "q": "Cách ngăn chặn SQL Injection hiệu quả nhất?",
   "a": "Dùng Prepared Statement (parameterized query): dữ liệu đầu vào được gửi tách biệt với câu lệnh SQL nên DB không bao giờ thực thi nó như một phần của lệnh. ORM như JPA/Hibernate cũng tự dùng prepared statement. Không nối chuỗi để tạo query.",
   "kw": [
    [
     "prepared statement",
     "parameterized",
     "tham số hóa",
     "tham so hoa"
    ],
    [
     "orm",
     "jpa",
     "hibernate"
    ],
    [
     "tách biệt",
     "tach biet",
     "separate",
     "riêng",
     "rieng"
    ],
    [
     "nối chuỗi",
     "noi chuoi",
     "concatenat"
    ]
   ]
  },
  {
   "q": "CORS là gì và cấu hình trong Spring MVC như thế nào?",
   "a": "CORS (Cross-Origin Resource Sharing) là cơ chế cho phép tài nguyên/API được yêu cầu từ domain khác. Trong Spring MVC, implement WebMvcConfigurer.addCorsMappings: addMapping('/api/**'), allowedOrigins, allowedMethods, allowedHeaders, allowCredentials(true), maxAge(3600) để cache pre-flight.",
   "kw": [
    [
     "cors",
     "cross-origin"
    ],
    [
     "webmvcconfigurer",
     "addcorsmappings"
    ],
    [
     "allowedorigins",
     "origin"
    ],
    [
     "allowcredentials",
     "credentials",
     "cookie"
    ],
    [
     "maxage",
     "pre-flight",
     "preflight"
    ]
   ]
  },
  {
   "q": "Cấu hình CORS trong Spring WebFlux khác gì?",
   "a": "Trong WebFlux khai báo bean CorsWebFilter: tạo CorsConfiguration (origins, methods, headers, allowCredentials), đăng ký vào UrlBasedCorsConfigurationSource theo path rồi trả về new CorsWebFilter(source).",
   "kw": [
    [
     "corswebfilter"
    ],
    [
     "corsconfiguration"
    ],
    [
     "urlbasedcorsconfigurationsource",
     "source"
    ],
    [
     "webflux"
    ]
   ]
  },
  {
   "q": "XSS là gì và cách ngăn chặn?",
   "a": "XSS (Cross-Site Scripting) là tấn công chèn script độc hại vào trang web đáng tin cậy để chạy trên trình duyệt nạn nhân. Phòng chống: Output Encoding (chuyển < thành &lt;), Content Security Policy (chỉ cho phép nguồn script tin cậy), và Input Sanitization (vd OWASP Java HTML Sanitizer).",
   "kw": [
    [
     "xss",
     "cross-site scripting"
    ],
    [
     "output encoding",
     "encode",
     "mã hóa đầu ra",
     "ma hoa dau ra"
    ],
    [
     "csp",
     "content security policy"
    ],
    [
     "sanitiz",
     "làm sạch",
     "lam sach"
    ]
   ]
  },
  {
   "q": "CSRF là gì và Spring Security bảo vệ thế nào?",
   "a": "CSRF là tấn công lừa người dùng đang đăng nhập thực hiện hành động ngoài ý muốn trên một site. Spring Security dùng CSRF token: server tạo token gửi cho client, client phải gửi lại token trong mỗi request thay đổi trạng thái (POST, PUT, DELETE). Có thể dùng CookieCsrfTokenRepository.",
   "kw": [
    [
     "csrf"
    ],
    [
     "token"
    ],
    [
     "post",
     "put",
     "delete",
     "thay đổi trạng thái",
     "thay doi trang thai"
    ],
    [
     "cookiecsrftokenrepository",
     "cookie"
    ]
   ]
  },
  {
   "q": "Nên lưu trữ mật khẩu như thế nào?",
   "a": "Không bao giờ lưu plain text. Dùng thuật toán hashing mạnh có salt như BCrypt, SCrypt, Argon2 thông qua PasswordEncoder của Spring Security (vd bean BCryptPasswordEncoder).",
   "kw": [
    [
     "hash",
     "băm",
     "bam"
    ],
    [
     "salt"
    ],
    [
     "bcrypt",
     "scrypt",
     "argon2"
    ],
    [
     "passwordencoder"
    ],
    [
     "plain text"
    ]
   ]
  },
  {
   "q": "Input Validation trong Spring được thực hiện thế nào?",
   "a": "Luôn kiểm tra mọi dữ liệu đầu vào từ người dùng bằng Bean Validation (jakarta.validation, trước đây javax.validation) với các annotation như @NotNull, @Size(min,max), @Email trên DTO.",
   "kw": [
    [
     "bean validation",
     "javax.validation",
     "validation"
    ],
    [
     "@notnull",
     "notnull"
    ],
    [
     "@size",
     "size"
    ],
    [
     "@email",
     "email"
    ],
    [
     "dto"
    ]
   ]
  },
  {
   "q": "Những security headers nào thường cấu hình và để làm gì?",
   "a": "frameOptions().deny() chống Clickjacking; xssProtection là header X-XSS-Protection cũ (trình duyệt hiện đại đã bỏ, nên dựa vào CSP chống XSS); contentSecurityPolicy(\"default-src 'self'\") giới hạn nguồn tài nguyên; httpStrictTransportSecurity (HSTS) ép dùng HTTPS với includeSubDomains và maxAge.",
   "kw": [
    [
     "frame",
     "clickjacking"
    ],
    [
     "csp",
     "content security policy",
     "contentsecuritypolicy"
    ],
    [
     "hsts",
     "strict transport",
     "httpstricttransportsecurity"
    ],
    [
     "xss"
    ]
   ]
  },
  {
   "q": "Xử lý file upload an toàn cần những biện pháp nào?",
   "a": "Validate loại file (Content-Type và phần mở rộng), giới hạn kích thước tối đa, quét malware bằng công cụ antivirus, và lưu file ở nơi không truy cập trực tiếp được từ URL và không cho phép thực thi.",
   "kw": [
    [
     "file type",
     "content-type",
     "loại file",
     "loai file",
     "phần mở rộng",
     "extension"
    ],
    [
     "size",
     "kích thước",
     "kich thuoc"
    ],
    [
     "malware",
     "virus",
     "scan"
    ],
    [
     "thực thi",
     "thuc thi",
     "execute",
     "url"
    ]
   ]
  },
  {
   "q": "RBAC trong Spring Security được cấu hình ra sao?",
   "a": "Bật method security bằng @EnableMethodSecurity (Spring Security 6; bản cũ là @EnableGlobalMethodSecurity(prePostEnabled = true)) cho MVC hoặc @EnableReactiveMethodSecurity cho WebFlux, rồi dùng @PreAuthorize(\"hasRole('ADMIN')\") hoặc hasAnyRole('USER','ADMIN') trên các method/endpoint.",
   "kw": [
    [
     "rbac",
     "role"
    ],
    [
     "@preauthorize",
     "preauthorize"
    ],
    [
     "hasrole",
     "hasanyrole"
    ],
    [
     "enableglobalmethodsecurity",
     "enablereactivemethodsecurity",
     "method security"
    ]
   ]
  },
  {
   "q": "Cách quản lý session an toàn trong Spring Security?",
   "a": "Dùng SessionCreationPolicy.IF_REQUIRED, giới hạn số session đồng thời cho một user, và đăng ký HttpSessionEventPublisher để Spring Security quản lý được vòng đời session.",
   "kw": [
    [
     "sessioncreationpolicy",
     "if_required"
    ],
    [
     "đồng thời",
     "dong thoi",
     "concurrent",
     "giới hạn",
     "gioi han"
    ],
    [
     "httpsessioneventpublisher"
    ],
    [
     "session"
    ]
   ]
  },
  {
   "q": "So sánh Session-based và Token-based security.",
   "a": "Session-based (stateful): server lưu session data, gửi session ID qua cookie; khó scale ngang vì phải chia sẻ session, nhưng dễ revoke; hợp web truyền thống/monolith. Token-based (stateless, vd JWT): token chứa user data và được ký, client gửi mỗi request; dễ scale nhưng khó revoke trước hạn (cần blacklist); hợp microservices, SPA, mobile.",
   "kw": [
    [
     "stateful",
     "session"
    ],
    [
     "stateless",
     "token",
     "jwt"
    ],
    [
     "scale",
     "mở rộng",
     "mo rong"
    ],
    [
     "revoke",
     "blacklist",
     "thu hồi",
     "thu hoi"
    ],
    [
     "microservice",
     "spa",
     "mobile"
    ]
   ]
  },
  {
   "q": "Security Middleware là gì trong Spring Security?",
   "a": "Là các thành phần trung gian trong chuỗi xử lý request, thực thi logic bảo mật trước khi request tới controller. Trong Spring Security đó chính là Filter Chain.",
   "kw": [
    [
     "filter chain",
     "filterchain"
    ],
    [
     "trung gian",
     "middleware"
    ],
    [
     "controller"
    ],
    [
     "request"
    ]
   ]
  },
  {
   "q": "Rate Limiting là gì và có những thuật toán nào?",
   "a": "Rate Limiting giới hạn số request mà một user hoặc IP được thực hiện trong một khoảng thời gian. Các thuật toán phổ biến: Token Bucket, Leaky Bucket, Fixed Window Counter.",
   "kw": [
    [
     "rate limit",
     "giới hạn",
     "gioi han"
    ],
    [
     "token bucket"
    ],
    [
     "leaky bucket"
    ],
    [
     "fixed window"
    ]
   ]
  },
  {
   "q": "Bảo mật microservices với Spring Boot bằng JWT như thế nào?",
   "a": "Dùng một Authorization Server (Keycloak, Okta hoặc tự xây) để cấp JWT; mỗi microservice là Resource Server xác thực JWT trong từng request (oauth2ResourceServer().jwt() với ReactiveJwtDecoder trỏ tới issuer). Phân quyền path bằng pathMatchers (permitAll, hasRole).",
   "kw": [
    [
     "authorization server",
     "keycloak",
     "okta"
    ],
    [
     "resource server",
     "oauth2resourceserver"
    ],
    [
     "jwt"
    ],
    [
     "jwtdecoder",
     "issuer"
    ],
    [
     "pathmatchers",
     "hasrole",
     "permitall"
    ]
   ]
  },
  {
   "q": "Method-level security với @PreAuthorize và @PostAuthorize khác nhau thế nào?",
   "a": "@PreAuthorize kiểm tra quyền trước khi method chạy (vd hasRole('ADMIN') or #userId == authentication.principal.id). @PostAuthorize kiểm tra sau khi method chạy, dựa trên returnObject (vd returnObject.userId == authentication.principal.id).",
   "kw": [
    [
     "@preauthorize",
     "preauthorize",
     "trước",
     "truoc",
     "before"
    ],
    [
     "@postauthorize",
     "postauthorize",
     "sau",
     "after"
    ],
    [
     "returnobject"
    ],
    [
     "authentication.principal",
     "principal"
    ]
   ]
  },
  {
   "q": "Mã hóa dữ liệu nhạy cảm trong DB với JPA thế nào?",
   "a": "Dùng JPA AttributeConverter (@Converter) để tự động mã hóa khi ghi (convertToDatabaseColumn) và giải mã khi đọc (convertToEntityAttribute), gọi một EncryptionService dùng AES/GCM. Áp dụng lên field entity bằng @Convert(converter = ...).",
   "kw": [
    [
     "attributeconverter",
     "converter"
    ],
    [
     "converttodatabasecolumn",
     "mã hóa",
     "ma hoa",
     "encrypt"
    ],
    [
     "converttoentityattribute",
     "giải mã",
     "giai ma",
     "decrypt"
    ],
    [
     "aes",
     "gcm"
    ],
    [
     "@convert"
    ]
   ]
  },
  {
   "q": "Audit Logging bằng Spring AOP được thiết kế thế nào?",
   "a": "Tạo annotation @Auditable(action, resource) và một @Aspect dùng @Around('@annotation(auditable)'). Aspect lấy username từ SecurityContext, gọi joinPoint.proceed(), đặt status SUCCESS hoặc FAILURE (kèm message khi lỗi, ném lại exception) và lưu AuditLog trong finally.",
   "kw": [
    [
     "aop",
     "aspect"
    ],
    [
     "@auditable",
     "auditable",
     "annotation"
    ],
    [
     "@around",
     "around",
     "proceed",
     "joinpoint"
    ],
    [
     "success",
     "failure"
    ],
    [
     "finally",
     "auditlog",
     "audit"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Cách hiệu quả nhất để ngăn chặn SQL Injection là gì?",
   "o": [
    "Dùng Prepared Statement/parameterized query",
    "Thay dấu nháy đơn bằng dấu nháy kép",
    "Chỉ kiểm tra độ dài của input",
    "Ẩn thông báo lỗi SQL khỏi người dùng"
   ],
   "a": 0,
   "e": "Prepared statement gửi dữ liệu tách biệt khỏi câu lệnh SQL nên không bị thực thi như code."
  },
  {
   "q": "Đoạn code nào dễ bị SQL Injection?",
   "o": [
    "connection.prepareStatement(\"... WHERE username = ?\") rồi setString",
    "\"SELECT * FROM users WHERE username = '\" + username + \"'\" chạy qua Statement",
    "@Query(\"... WHERE u.username = :username\") với @Param",
    "Spring Data JPA derived query findByUsername"
   ],
   "a": 1,
   "e": "Nối chuỗi trực tiếp input vào SQL là nguyên nhân SQLi."
  },
  {
   "q": "Vì sao JPA/Hibernate giúp giảm nguy cơ SQL Injection?",
   "o": [
    "Mã hóa toàn bộ dữ liệu trong DB",
    "Chặn mọi ký tự đặc biệt trong input",
    "Tự động dùng prepared statements với tham số",
    "Không cho phép viết câu lệnh SQL"
   ],
   "a": 2,
   "e": "Lưu ý vẫn có thể bị injection nếu nối chuỗi vào JPQL/native query."
  },
  {
   "q": "Trong PreparedStatement, giá trị tham số được gán bằng phương thức nào?",
   "o": [
    "stmt.append(username)",
    "stmt.concat(username)",
    "stmt.executeQuery(username)",
    "stmt.setString(1, username)"
   ],
   "a": 3,
   "e": "Chỉ số tham số bắt đầu từ 1."
  },
  {
   "q": "CORS là viết tắt của?",
   "o": [
    "Cross-Origin Resource Sharing",
    "Cross-Origin Request Signing",
    "Centralized Origin Resource Security",
    "Cross-Object Resource Sharing"
   ],
   "a": 0,
   "e": "CORS cho phép tài nguyên được yêu cầu từ domain khác."
  },
  {
   "q": "Trong addCorsMappings, allowCredentials(true) có tác dụng gì?",
   "o": [
    "Cho phép mọi domain truy cập",
    "Cho phép gửi cookie/credentials trong request cross-origin",
    "Tắt kiểm tra CSRF",
    "Mã hóa cookie bằng HTTPS"
   ],
   "a": 1,
   "e": "Lưu ý không nên kết hợp allowCredentials với origin '*'."
  },
  {
   "q": "maxAge(3600) trong cấu hình CORS có nghĩa là gì?",
   "o": [
    "Cookie hết hạn sau 3600 giây",
    "Session timeout là 1 giờ",
    "Cache kết quả pre-flight request trong 3600 giây",
    "Giới hạn 3600 request mỗi giờ"
   ],
   "a": 2,
   "e": "maxAge đơn vị giây, liên quan Access-Control-Max-Age."
  },
  {
   "q": "Trong Spring WebFlux, bean nào dùng để cấu hình CORS?",
   "o": [
    "WebMvcConfigurer",
    "CorsFilterRegistration",
    "CorsInterceptor",
    "CorsWebFilter"
   ],
   "a": 3,
   "e": "CorsWebFilter nhận UrlBasedCorsConfigurationSource."
  },
  {
   "q": "Output Encoding chống XSS bằng cách nào?",
   "o": [
    "Chuyển ký tự đặc biệt như < thành &lt; trước khi hiển thị",
    "Xóa toàn bộ dữ liệu người dùng nhập",
    "Mã hóa mật khẩu bằng BCrypt",
    "Chặn mọi request từ domain khác"
   ],
   "a": 0,
   "e": "Trình duyệt hiển thị chữ thay vì thực thi script."
  },
  {
   "q": "Header nào chỉ định các nguồn script đáng tin cậy để giảm XSS?",
   "o": [
    "X-Frame-Options",
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "Access-Control-Max-Age"
   ],
   "a": 1,
   "e": "CSP giới hạn nguồn tải script/tài nguyên."
  },
  {
   "q": "Với đoạn Sanitizers.FORMATTING.sanitize(\"<script>alert('XSS')</script>Hello\"), kết quả theo tài liệu là gì?",
   "o": [
    "<script>alert('XSS')</script>Hello",
    "&lt;script&gt;Hello",
    "Hello",
    "alert('XSS')Hello"
   ],
   "a": 2,
   "e": "Sanitizer loại bỏ thẻ script nguy hiểm, chỉ giữ nội dung an toàn."
  },
  {
   "q": "CSRF khai thác điều gì?",
   "o": [
    "Lỗ hổng trong câu lệnh SQL",
    "Việc mật khẩu lưu plain text",
    "Việc file upload không được quét",
    "Việc người dùng đang đăng nhập nên trình duyệt tự gửi kèm cookie xác thực"
   ],
   "a": 3,
   "e": "Attacker lừa user gửi request thay đổi trạng thái tới site mà họ đã đăng nhập."
  },
  {
   "q": "Spring Security chống CSRF bằng cơ chế nào?",
   "o": [
    "CSRF token do server tạo và client gửi lại trong request thay đổi trạng thái",
    "Chặn mọi request POST",
    "Yêu cầu HTTPS cho mọi request",
    "Mã hóa toàn bộ body request"
   ],
   "a": 0,
   "e": "Token gửi trong POST/PUT/DELETE; kẻ tấn công không biết token."
  },
  {
   "q": "CookieCsrfTokenRepository.withHttpOnlyFalse() cho phép điều gì?",
   "o": [
    "Tắt hoàn toàn CSRF protection",
    "JavaScript phía client đọc được cookie CSRF token",
    "Cookie chỉ gửi qua HTTPS",
    "Cookie không bao giờ hết hạn"
   ],
   "a": 1,
   "e": "HttpOnly=false để JS (vd Angular/SPA) đọc token và gửi lại trong header."
  },
  {
   "q": "Cách lưu trữ mật khẩu đúng là gì?",
   "o": [
    "Mã hóa AES và lưu kèm khóa trong DB",
    "Lưu MD5 không salt",
    "Hash mạnh có salt bằng BCrypt/SCrypt/Argon2 qua PasswordEncoder",
    "Lưu plain text nhưng phân quyền chặt"
   ],
   "a": 2,
   "e": "Hash một chiều có salt; không lưu plain text hay mã hóa đảo ngược được."
  },
  {
   "q": "Salt trong hashing mật khẩu có tác dụng gì?",
   "o": [
    "Giúp giải mã hash nhanh hơn",
    "Rút ngắn độ dài hash",
    "Mã hóa hash bằng khóa công khai",
    "Làm cùng một mật khẩu cho ra hash khác nhau, chống rainbow table"
   ],
   "a": 3,
   "e": "Salt ngẫu nhiên cho từng mật khẩu."
  },
  {
   "q": "Bean nào dùng để mã hóa mật khẩu trong ví dụ?",
   "o": [
    "BCryptPasswordEncoder",
    "Base64PasswordEncoder",
    "PlainTextPasswordEncoder",
    "JwtPasswordEncoder"
   ],
   "a": 0,
   "e": "Bean kiểu PasswordEncoder trả về new BCryptPasswordEncoder()."
  },
  {
   "q": "Annotation nào kiểm tra định dạng email trong Bean Validation?",
   "o": [
    "@Mail",
    "@Email",
    "@Pattern(email)",
    "@NotEmail"
   ],
   "a": 1,
   "e": "@Email, cùng @NotNull và @Size là các constraint thường dùng."
  },
  {
   "q": "@Size(min = 3, max = 50) trên username có ý nghĩa gì?",
   "o": [
    "Giá trị số từ 3 đến 50",
    "Phải có đúng 50 ký tự",
    "Độ dài chuỗi phải từ 3 đến 50 ký tự",
    "Phải có tối thiểu 3 chữ số"
   ],
   "a": 2,
   "e": "@Size áp dụng cho độ dài chuỗi/collection."
  },
  {
   "q": "frameOptions().deny() dùng để chống tấn công nào?",
   "o": [
    "SQL Injection",
    "CSRF",
    "Brute force",
    "Clickjacking"
   ],
   "a": 3,
   "e": "Không cho trang bị nhúng trong iframe."
  },
  {
   "q": "HSTS (httpStrictTransportSecurity) yêu cầu trình duyệt làm gì?",
   "o": [
    "Luôn truy cập site qua HTTPS trong khoảng thời gian maxAge",
    "Chặn mọi cookie bên thứ ba",
    "Tắt cache cho trang",
    "Chỉ cho phép script cùng origin"
   ],
   "a": 0,
   "e": "Ví dụ maxAgeInSeconds(31536000) = 1 năm."
  },
  {
   "q": "contentSecurityPolicy(\"default-src 'self'\") có nghĩa gì?",
   "o": [
    "Cho phép tải từ mọi domain",
    "Chỉ cho phép tải tài nguyên từ cùng origin",
    "Chặn mọi tài nguyên kể cả cùng origin",
    "Chỉ cho phép script inline"
   ],
   "a": 1,
   "e": "'self' = cùng origin với trang."
  },
  {
   "q": "Biện pháp nào KHÔNG phù hợp khi xử lý file upload an toàn?",
   "o": [
    "Giới hạn kích thước tối đa của file",
    "Quét malware bằng công cụ antivirus",
    "Lưu file vào thư mục public và cho phép thực thi để truy cập nhanh",
    "Kiểm tra Content-Type và phần mở rộng file"
   ],
   "a": 2,
   "e": "File upload nên lưu ở nơi không truy cập trực tiếp qua URL và không cho phép thực thi."
  },
  {
   "q": "Annotation nào bật @PreAuthorize cho Spring MVC trong ví dụ?",
   "o": [
    "@EnableWebSecurity(prePost = true)",
    "@EnableAspectJAutoProxy",
    "@EnableAuthorization",
    "@EnableMethodSecurity (bản cũ: @EnableGlobalMethodSecurity(prePostEnabled = true))"
   ],
   "a": 3,
   "e": "Với WebFlux dùng @EnableReactiveMethodSecurity."
  },
  {
   "q": "@PreAuthorize(\"hasAnyRole('USER','ADMIN')\") cho phép ai truy cập?",
   "o": [
    "Người dùng có role USER hoặc ADMIN",
    "Chỉ người có cả USER và ADMIN",
    "Chỉ ADMIN",
    "Mọi người dùng kể cả chưa đăng nhập"
   ],
   "a": 0,
   "e": "hasAnyRole thỏa mãn nếu có ít nhất một role."
  },
  {
   "q": "Chính sách session SessionCreationPolicy.IF_REQUIRED nghĩa là gì?",
   "o": [
    "Không bao giờ tạo session",
    "Chỉ tạo session khi cần thiết",
    "Luôn tạo session mới cho mỗi request",
    "Chỉ dùng session đã có sẵn, không tạo mới"
   ],
   "a": 1,
   "e": "IF_REQUIRED là mặc định; STATELESS mới là không tạo session."
  },
  {
   "q": "HttpSessionEventPublisher dùng để làm gì?",
   "o": [
    "Mã hóa session ID",
    "Gửi email khi user đăng nhập",
    "Giúp Spring Security nhận sự kiện vòng đời session (quản lý session đồng thời)",
    "Tạo CSRF token"
   ],
   "a": 2,
   "e": "Cần thiết để theo dõi hết hạn session khi giới hạn concurrent sessions."
  },
  {
   "q": "Nhược điểm chính của Session-based security là gì?",
   "o": [
    "Không thể revoke session",
    "Không dùng được cookie",
    "Chỉ hoạt động với mobile app",
    "Khó scale ngang vì cần chia sẻ session state"
   ],
   "a": 3,
   "e": "Session lưu trên server nên cần sticky session hoặc shared store như Redis."
  },
  {
   "q": "Nhược điểm chính của Token-based (JWT) là gì?",
   "o": [
    "Khó revoke token trước khi hết hạn, cần blacklist",
    "Cần lưu session trên server",
    "Không scale được",
    "Không dùng được cho SPA"
   ],
   "a": 0,
   "e": "Token stateless nên server không dễ vô hiệu hóa token đã phát hành."
  },
  {
   "q": "Token-based security phù hợp nhất với kiểu ứng dụng nào?",
   "o": [
    "Ứng dụng monolith truyền thống render server-side",
    "Microservices, SPA, mobile app",
    "Chỉ ứng dụng desktop",
    "Ứng dụng không cần xác thực"
   ],
   "a": 1,
   "e": "Session-based phù hợp web truyền thống/monolith."
  },
  {
   "q": "Trong Spring Security, Security Middleware chính là gì?",
   "o": [
    "DispatcherServlet",
    "Bean Factory",
    "Filter Chain",
    "JPA EntityManager"
   ],
   "a": 2,
   "e": "Các filter thực thi logic bảo mật trước khi request tới controller."
  },
  {
   "q": "Thuật toán nào KHÔNG thuộc nhóm rate limiting phổ biến?",
   "o": [
    "Token Bucket",
    "Leaky Bucket",
    "Fixed Window Counter",
    "Round Robin Hashing"
   ],
   "a": 3,
   "e": "Round Robin là thuật toán load balancing."
  },
  {
   "q": "Mục tiêu của Rate Limiting là gì?",
   "o": [
    "Giới hạn số request của một user/IP trong khoảng thời gian nhất định",
    "Mã hóa lưu lượng mạng",
    "Tăng tốc độ phản hồi bằng cache",
    "Xác thực danh tính người dùng"
   ],
   "a": 0,
   "e": "Giúp chống lạm dụng và DoS."
  },
  {
   "q": "Trong kiến trúc microservices với JWT, mỗi microservice đóng vai trò gì?",
   "o": [
    "Authorization Server cấp token",
    "Resource Server xác thực JWT trong mỗi request",
    "OAuth2 Client duy nhất",
    "Identity Provider cho cả hệ thống"
   ],
   "a": 1,
   "e": "Authorization Server (Keycloak, Okta...) cấp token."
  },
  {
   "q": "ReactiveJwtDecoders.fromIssuerLocation(\"https://auth-server.com\") làm gì?",
   "o": [
    "Tạo JWT mới cho client",
    "Mã hóa mật khẩu người dùng",
    "Cấu hình decoder kết nối tới Authorization Server để xác thực JWT",
    "Cấu hình CORS cho issuer"
   ],
   "a": 2,
   "e": "Decoder lấy metadata/khóa công khai từ issuer."
  },
  {
   "q": "Trong cấu hình WebFlux, pathMatchers(\"/api/v1/public/**\").permitAll() có nghĩa gì?",
   "o": [
    "Chỉ ADMIN truy cập được",
    "Chặn mọi request tới path đó",
    "Bắt buộc có JWT hợp lệ",
    "Các path public được truy cập không cần xác thực"
   ],
   "a": 3,
   "e": "anyExchange().authenticated() áp dụng cho phần còn lại."
  },
  {
   "q": "Khác biệt giữa @PreAuthorize và @PostAuthorize?",
   "o": [
    "@PreAuthorize kiểm tra trước khi chạy method, @PostAuthorize kiểm tra sau và dùng returnObject",
    "@PreAuthorize chạy sau method, @PostAuthorize chạy trước",
    "Cả hai đều chỉ kiểm tra sau khi method chạy",
    "@PostAuthorize chỉ dùng cho controller"
   ],
   "a": 0,
   "e": "@PostAuthorize hữu ích để kiểm tra quyền sở hữu của đối tượng trả về."
  },
  {
   "q": "Biểu thức #userId == authentication.principal.id trong @PreAuthorize dùng để làm gì?",
   "o": [
    "Kiểm tra userId là số nguyên",
    "So sánh tham số userId với id của người dùng đang đăng nhập",
    "Lấy userId từ cookie",
    "Hash userId trước khi truy vấn"
   ],
   "a": 1,
   "e": "SpEL cho phép tham chiếu tham số method và authentication."
  },
  {
   "q": "Cơ chế nào được dùng để mã hóa/giải mã dữ liệu nhạy cảm tự động với JPA?",
   "o": [
    "EntityListener",
    "HandlerInterceptor",
    "AttributeConverter",
    "JpaRepository"
   ],
   "a": 2,
   "e": "convertToDatabaseColumn mã hóa, convertToEntityAttribute giải mã."
  },
  {
   "q": "Trong SsnConverter, phương thức convertToDatabaseColumn làm gì?",
   "o": [
    "Giải mã giá trị khi đọc lên",
    "Xóa cột khỏi bảng",
    "Tạo index cho cột",
    "Mã hóa giá trị trước khi lưu xuống database"
   ],
   "a": 3,
   "e": "convertToEntityAttribute là chiều ngược lại (giải mã)."
  },
  {
   "q": "Thuật toán mã hóa được nhắc trong ví dụ EncryptionService là gì?",
   "o": [
    "AES/GCM",
    "MD5",
    "BCrypt",
    "SHA-1"
   ],
   "a": 0,
   "e": "AES/GCM là mã hóa đối xứng có xác thực; BCrypt/MD5/SHA-1 là hash."
  },
  {
   "q": "Audit Logging trong ví dụ được cài đặt bằng kỹ thuật nào?",
   "o": [
    "Servlet Filter",
    "Spring AOP với @Aspect và @Around",
    "JPA Entity Listener",
    "Scheduled Task"
   ],
   "a": 1,
   "e": "Aspect chặn các method gắn @Auditable."
  },
  {
   "q": "Trong AuditAspect, khối finally được dùng để làm gì?",
   "o": [
    "Ném lại exception cho caller",
    "Đóng kết nối database",
    "Luôn lưu AuditLog dù method thành công hay lỗi",
    "Đặt status SUCCESS"
   ],
   "a": 2,
   "e": "auditLogRepository.save(auditLog) nằm trong finally."
  },
  {
   "q": "Khi method được audit ném exception, AuditAspect xử lý ra sao?",
   "o": [
    "Nuốt exception và trả null",
    "Đặt status SUCCESS",
    "Bỏ qua việc ghi log",
    "Đặt status FAILURE, ghi details là message rồi ném lại exception"
   ],
   "a": 3,
   "e": "catch -> setStatus('FAILURE'), setDetails(e.getMessage()), throw e."
  },
  {
   "q": "Phát biểu nào về @Auditable là đúng?",
   "o": [
    "Có @Retention(RUNTIME) và @Target(METHOD), chứa action và resource",
    "Chỉ áp dụng cho class và dùng SOURCE retention",
    "Không có thuộc tính nào",
    "Chỉ tồn tại ở compile time"
   ],
   "a": 0,
   "e": "Cần RUNTIME retention để aspect đọc được qua reflection."
  }
 ]
};
