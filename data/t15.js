window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t15"] = {
 "essays": [
  {
   "q": "Spring Security là gì và hoạt động ở mức cốt lõi như thế nào?",
   "a": "Spring Security là framework mạnh, tùy biến cao để xử lý authentication và authorization trong ứng dụng Java. Về cốt lõi nó là một chuỗi servlet filter (FilterChain), mỗi filter làm một nhiệm vụ như kiểm tra xác thực hay phân quyền. Nó tích hợp tốt với Spring MVC/Boot, hỗ trợ OAuth2, SAML, tự tạo trang login/logout và chống CSRF.",
   "kw": [
    [
     "authentication",
     "xác thực"
    ],
    [
     "authorization",
     "phân quyền"
    ],
    [
     "filter"
    ],
    [
     "filterchain",
     "chuỗi"
    ],
    [
     "csrf"
    ]
   ]
  },
  {
   "q": "Các bước implement Spring Security cơ bản trong Spring Boot?",
   "a": "Bước 1: thêm spring-boot-starter-security. Bước 2: khai báo @Configuration @EnableWebSecurity với bean SecurityFilterChain (HttpSecurity: authorizeHttpRequests, formLogin, logout) và bean PasswordEncoder (BCrypt). Bước 3: viết UserDetailsService (loadUserByUsername) để nạp thông tin user từ DB, ném UsernameNotFoundException nếu không có.",
   "kw": [
    [
     "spring-boot-starter-security",
     "starter"
    ],
    [
     "securityfilterchain"
    ],
    [
     "@enablewebsecurity",
     "enablewebsecurity"
    ],
    [
     "passwordencoder",
     "bcrypt"
    ],
    [
     "userdetailsservice",
     "loaduserbyusername"
    ]
   ]
  },
  {
   "q": "Authentication khác Authorization thế nào?",
   "a": "Authentication xác thực danh tính (bạn là ai), thực hiện bởi AuthenticationManager/AuthenticationProvider và kết quả lưu trong SecurityContext. Authorization là phân quyền (được làm gì), quyết định dựa trên Authentication hiện có (roles/authorities). Luồng: Request, Filter Chain, Authentication, SecurityContext, Authorization, Controller.",
   "kw": [
    [
     "authentication"
    ],
    [
     "authorization"
    ],
    [
     "authenticationmanager",
     "authenticationprovider"
    ],
    [
     "securitycontext"
    ],
    [
     "role",
     "authorit"
    ]
   ]
  },
  {
   "q": "Security Filter Chain hoạt động thế nào? Kể một số filter thường gặp.",
   "a": "Spring Security ghép nhiều filter theo thứ tự cố định; request đi qua từng filter. Thường gặp: UsernamePasswordAuthenticationFilter (form login), BearerTokenAuthenticationFilter (lấy Authorization: Bearer cho JWT), ExceptionTranslationFilter (chuyển exception thành 401/403), FilterSecurityInterceptor (kiểm tra ủy quyền cuối cùng; phiên bản mới là AuthorizationFilter).",
   "kw": [
    [
     "filter chain",
     "filterchain",
     "securityfilterchain"
    ],
    [
     "usernamepasswordauthenticationfilter",
     "form login"
    ],
    [
     "bearertokenauthenticationfilter",
     "bearer"
    ],
    [
     "exceptiontranslationfilter",
     "401",
     "403"
    ],
    [
     "filtersecurityinterceptor",
     "authorizationfilter",
     "ủy quyền"
    ]
   ]
  },
  {
   "q": "Làm thế nào kiểm soát truy cập theo role bằng annotation? Cần bật gì?",
   "a": "Dùng @Secured(\"ROLE_ADMIN\") hoặc @RolesAllowed (JSR-250) để chỉ định role được gọi method, hoặc @PreAuthorize(\"hasRole('ADMIN')\") dùng SpEL cho điều kiện phức tạp. Phải bật method security: @EnableMethodSecurity(securedEnabled = true, jsr250Enabled = true); @PreAuthorize/@PostAuthorize (prePostEnabled) bật mặc định.",
   "kw": [
    [
     "@secured",
     "secured"
    ],
    [
     "@preauthorize",
     "preauthorize"
    ],
    [
     "spel"
    ],
    [
     "@enablemethodsecurity",
     "enablemethodsecurity"
    ],
    [
     "role"
    ]
   ]
  },
  {
   "q": "@PreAuthorize khác @PostAuthorize như thế nào?",
   "a": "@PreAuthorize kiểm tra điều kiện (SpEL) trước khi method chạy; nếu không thỏa, method không được gọi và ném AccessDeniedException. @PostAuthorize kiểm tra sau khi method chạy, cho phép dựa vào returnObject để quyết định có trả kết quả cho người dùng hay không. Dùng Pre để chặn việc thực thi, Post khi cần xét kết quả trả về.",
   "kw": [
    [
     "@preauthorize",
     "preauthorize",
     "trước"
    ],
    [
     "@postauthorize",
     "postauthorize",
     "sau"
    ],
    [
     "spel"
    ],
    [
     "accessdeniedexception"
    ],
    [
     "returnobject",
     "kết quả trả về"
    ]
   ]
  },
  {
   "q": "Giải thích ví dụ @PreAuthorize(\"hasRole('ADMIN') or #username == authentication.principal.username\").",
   "a": "Biểu thức SpEL cho phép method chạy nếu user có role ADMIN hoặc tham số username trùng với username của principal đang đăng nhập. Nghĩa là chỉ ADMIN hoặc chính người dùng đó mới xem được thông tin của họ. #username tham chiếu tham số method, authentication.principal là người dùng hiện tại.",
   "kw": [
    [
     "hasrole",
     "admin"
    ],
    [
     "#username",
     "tham số",
     "parameter"
    ],
    [
     "authentication.principal",
     "principal"
    ],
    [
     "spel"
    ]
   ]
  },
  {
   "q": "Giải thích ví dụ @PostAuthorize(\"returnObject.username == authentication.principal.username\").",
   "a": "Method vẫn được thực thi, nhưng kết quả chỉ được trả về nếu username của User trả về khớp username của người dùng hiện tại; nếu không sẽ bị từ chối (AccessDeniedException). returnObject là giá trị trả về của method.",
   "kw": [
    [
     "returnobject"
    ],
    [
     "sau khi",
     "after",
     "thực thi"
    ],
    [
     "principal",
     "authentication"
    ],
    [
     "accessdenied",
     "từ chối"
    ]
   ]
  },
  {
   "q": "CSRF là gì? Khi nào cần bật hoặc tắt?",
   "a": "CSRF (Cross-Site Request Forgery) là tấn công lợi dụng cookie session gửi tự động của trình duyệt để thực hiện request thay đổi trạng thái (POST/PUT/DELETE). Cần bật cho ứng dụng stateful dùng cookie session. API stateless dùng JWT/Bearer token thường tắt vì không dựa vào cookie session; có thể tắt theo đường dẫn bằng ignoringRequestMatchers(\"/api/**\").",
   "kw": [
    [
     "csrf"
    ],
    [
     "cookie",
     "session"
    ],
    [
     "stateless",
     "jwt",
     "bearer"
    ],
    [
     "stateful"
    ],
    [
     "ignoringrequestmatchers",
     "đường dẫn",
     "path"
    ]
   ]
  },
  {
   "q": "Làm thế nào cấu hình stateless authentication với JWT trong Spring Security?",
   "a": "Dùng Resource Server JWT: oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults())) và khai báo bean JwtDecoder (ví dụ NimbusJwtDecoder.withPublicKey(key).build()). Đặt SessionCreationPolicy.STATELESS; client gửi header Authorization: Bearer <token>.",
   "kw": [
    [
     "oauth2resourceserver",
     "resource server"
    ],
    [
     "jwtdecoder",
     "nimbus"
    ],
    [
     "stateless",
     "sessioncreationpolicy"
    ],
    [
     "bearer",
     "authorization"
    ]
   ]
  },
  {
   "q": "PasswordEncoder: nên dùng loại nào và DelegatingPasswordEncoder là gì?",
   "a": "Nên dùng BCryptPasswordEncoder làm mặc định an toàn. DelegatingPasswordEncoder (tạo bằng PasswordEncoderFactories.createDelegatingPasswordEncoder()) hỗ trợ nhiều scheme băm thông qua tiền tố {id}, ví dụ mật khẩu lưu dạng {bcrypt}$2a$..., cho phép nâng cấp thuật toán dần.",
   "kw": [
    [
     "bcrypt"
    ],
    [
     "delegatingpasswordencoder",
     "delegating"
    ],
    [
     "{id}",
     "tiền tố",
     "prefix",
     "{bcrypt}"
    ],
    [
     "nhiều scheme",
     "multiple",
     "nhiều thuật toán"
    ]
   ]
  },
  {
   "q": "CORS khác CSRF thế nào?",
   "a": "CORS là chính sách của trình duyệt cho request cross-origin; cấu hình danh sách origin, method, header được phép (và allowCredentials). CSRF là tấn công dựa trên cookie session tự động gửi, chủ yếu ở app stateful. CORS kiểm soát ai được gọi API từ origin khác, CSRF bảo vệ chống request giả mạo.",
   "kw": [
    [
     "cors"
    ],
    [
     "cross-origin",
     "origin"
    ],
    [
     "csrf"
    ],
    [
     "cookie",
     "session"
    ],
    [
     "allowedorigins",
     "allowedmethods",
     "cấu hình",
     "configuration"
    ]
   ]
  },
  {
   "q": "Method Security với SpEL: cho ví dụ biểu thức nâng cao.",
   "a": "Có thể kết hợp nhiều điều kiện: @PreAuthorize(\"hasAuthority('SCOPE_read') and #id == authentication.name\") yêu cầu scope read và id trùng tên user đang đăng nhập; hoặc @PreAuthorize(\"hasRole('ADMIN') or @projectGuard.canEdit(authentication, #pid)\") gọi một bean tùy biến (projectGuard) để kiểm tra quyền.",
   "kw": [
    [
     "hasauthority",
     "scope"
    ],
    [
     "hasrole"
    ],
    [
     "#id",
     "tham số",
     "parameter"
    ],
    [
     "@projectguard",
     "bean",
     "guard"
    ],
    [
     "spel"
    ]
   ]
  },
  {
   "q": "Custom AuthenticationProvider hoạt động thế nào?",
   "a": "Implement AuthenticationProvider với authenticate(Authentication): lấy username/credentials, nạp user qua UserDetailsService, so khớp mật khẩu bằng PasswordEncoder.matches, ném BadCredentialsException nếu sai, nếu đúng trả UsernamePasswordAuthenticationToken (user, null, authorities). Method supports() khai báo loại token được hỗ trợ. Đăng ký bằng http.authenticationProvider(provider).",
   "kw": [
    [
     "authenticationprovider"
    ],
    [
     "authenticate"
    ],
    [
     "supports"
    ],
    [
     "passwordencoder",
     "matches"
    ],
    [
     "badcredentialsexception"
    ],
    [
     "usernamepasswordauthenticationtoken"
    ]
   ]
  },
  {
   "q": "OAuth 2.0 là gì và có những vai trò nào?",
   "a": "OAuth 2.0 là giao thức ủy quyền (authorization) cho phép ứng dụng bên thứ ba truy cập tài nguyên thay mặt người dùng mà không chia sẻ mật khẩu, dùng access token. Bốn vai trò: Resource Owner (người dùng), Client (ứng dụng yêu cầu), Authorization Server (cấp token), Resource Server (chứa tài nguyên).",
   "kw": [
    [
     "oauth"
    ],
    [
     "access token"
    ],
    [
     "resource owner"
    ],
    [
     "client"
    ],
    [
     "authorization server"
    ],
    [
     "resource server"
    ]
   ]
  },
  {
   "q": "Mô tả luồng OAuth 2.0 và cách cấu hình OAuth2 Client trong Spring Boot.",
   "a": "Luồng: người dùng truy cập tài nguyên bảo vệ, ứng dụng redirect tới OAuth provider, người dùng đăng nhập và cấp quyền, provider cấp access token, ứng dụng dùng token truy cập tài nguyên. Trong Spring Boot: thêm spring-boot-starter-oauth2-client, khai báo registration (client-id, client-secret, scope) và provider trong application.yml, rồi bật .oauth2Login() trong SecurityFilterChain; lấy user bằng @AuthenticationPrincipal OAuth2User.",
   "kw": [
    [
     "redirect",
     "chuyển hướng"
    ],
    [
     "access token"
    ],
    [
     "spring-boot-starter-oauth2-client",
     "oauth2-client"
    ],
    [
     "client-id",
     "client-secret",
     "registration"
    ],
    [
     "oauth2login"
    ],
    [
     "@authenticationprincipal",
     "oauth2user"
    ]
   ]
  },
  {
   "q": "Test Spring Security như thế nào?",
   "a": "Web layer: @WebMvcTest kết hợp MockMvc và @WithMockUser(roles=\"ADMIN\") để giả lập user đăng nhập. Full context: @SpringBootTest với TestRestTemplate hoặc WebTestClient. Có thể test method security với @WithMockUser hoặc @WithUserDetails.",
   "kw": [
    [
     "@webmvctest",
     "webmvctest"
    ],
    [
     "@withmockuser",
     "withmockuser"
    ],
    [
     "mockmvc"
    ],
    [
     "@springboottest",
     "springboottest"
    ],
    [
     "@withuserdetails",
     "withuserdetails"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Về cốt lõi, Spring Security hoạt động dựa trên gì?",
   "o": [
    "Một chuỗi servlet filters",
    "Một thread pool riêng",
    "Một database nhúng",
    "Một JVM agent bắt buộc"
   ],
   "a": 0,
   "e": "Spring Security là chuỗi filter (FilterChain) thêm authentication và authorization vào ứng dụng web."
  },
  {
   "q": "Dependency nào thêm Spring Security vào ứng dụng Spring Boot?",
   "o": [
    "spring-boot-starter-web chỉ cần là đủ",
    "spring-boot-starter-security",
    "spring-boot-starter-data-jpa",
    "spring-boot-starter-actuator"
   ],
   "a": 1,
   "e": "Starter security kéo Spring Security vào và bật cấu hình mặc định."
  },
  {
   "q": "Từ Spring Security 5.7+, cách cấu hình được khuyến nghị là?",
   "o": [
    "Kế thừa WebSecurityConfigurerAdapter",
    "Chỉ dùng XML",
    "Khai báo bean SecurityFilterChain nhận HttpSecurity",
    "Viết servlet filter thủ công"
   ],
   "a": 2,
   "e": "Cách hiện đại là component-based với bean SecurityFilterChain."
  },
  {
   "q": "Đoạn cấu hình sau có tác dụng gì?\nauth.requestMatchers(\"/public/**\").permitAll()\n    .requestMatchers(\"/admin/**\").hasRole(\"ADMIN\")\n    .anyRequest().authenticated()",
   "o": [
    "Tất cả endpoint mở",
    "Chỉ /admin cần đăng nhập",
    "/public chỉ ADMIN truy cập",
    "/public mở cho mọi người, /admin chỉ ADMIN, còn lại cần đăng nhập"
   ],
   "a": 3,
   "e": "Các rule được khớp theo thứ tự: permitAll, hasRole, rồi anyRequest().authenticated()."
  },
  {
   "q": "Interface nào Spring Security dùng để nạp thông tin user theo username?",
   "o": [
    "UserDetailsService",
    "AuthenticationManager",
    "PasswordEncoder",
    "SecurityContext"
   ],
   "a": 0,
   "e": "UserDetailsService.loadUserByUsername trả UserDetails."
  },
  {
   "q": "Nếu loadUserByUsername không tìm thấy user, nên ném exception nào?",
   "o": [
    "BadCredentialsException",
    "UsernameNotFoundException",
    "AccessDeniedException",
    "IllegalStateException"
   ],
   "a": 1,
   "e": "UserDetailsService dùng UsernameNotFoundException khi không có user."
  },
  {
   "q": "Authentication trả lời câu hỏi nào?",
   "o": [
    "Bạn được làm gì",
    "Bạn kết nối từ origin nào",
    "Bạn là ai",
    "Request có đúng định dạng JSON không"
   ],
   "a": 2,
   "e": "Authentication xác thực danh tính; Authorization quyết định quyền."
  },
  {
   "q": "Kết quả authentication được lưu ở đâu?",
   "o": [
    "Trong bean singleton tùy ý",
    "Trong file application.yml",
    "Trong ApplicationContext event",
    "SecurityContext"
   ],
   "a": 3,
   "e": "SecurityContext (SecurityContextHolder) giữ Authentication hiện tại."
  },
  {
   "q": "Thứ tự luồng cơ bản của một request đã bảo mật là?",
   "o": [
    "Filter Chain, Authentication, SecurityContext, Authorization, Controller",
    "Controller, Authorization, Authentication",
    "Authorization, Filter Chain, Controller",
    "Controller, Filter Chain, SecurityContext"
   ],
   "a": 0,
   "e": "Theo tài liệu: Request, Filter Chain, Authentication, SecurityContext, Authorization, Controller."
  },
  {
   "q": "Filter nào xử lý form login?",
   "o": [
    "BearerTokenAuthenticationFilter",
    "UsernamePasswordAuthenticationFilter",
    "ExceptionTranslationFilter",
    "CorsFilter"
   ],
   "a": 1,
   "e": "UsernamePasswordAuthenticationFilter xử lý đăng nhập bằng form."
  },
  {
   "q": "Filter nào trích header Authorization: Bearer cho JWT?",
   "o": [
    "UsernamePasswordAuthenticationFilter",
    "ExceptionTranslationFilter",
    "BearerTokenAuthenticationFilter",
    "SessionManagementFilter"
   ],
   "a": 2,
   "e": "Bearer filter đọc token từ header Authorization."
  },
  {
   "q": "ExceptionTranslationFilter có vai trò gì?",
   "o": [
    "Băm mật khẩu",
    "Tạo JWT",
    "Mở session",
    "Chuyển exception bảo mật thành phản hồi 401/403 phù hợp"
   ],
   "a": 3,
   "e": "Filter này xử lý AuthenticationException/AccessDeniedException thành 401/403."
  },
  {
   "q": "Trong Spring Security, HTTP 401 và 403 khác nhau thế nào?",
   "o": [
    "401: chưa xác thực; 403: đã xác thực nhưng không đủ quyền",
    "401: không đủ quyền; 403: chưa xác thực",
    "Cả hai đều là lỗi server",
    "401 là redirect; 403 là timeout"
   ],
   "a": 0,
   "e": "401 Unauthorized liên quan authentication, 403 Forbidden liên quan authorization."
  },
  {
   "q": "Annotation nào dùng SpEL để kiểm tra quyền phức tạp trên method?",
   "o": [
    "@Secured",
    "@PreAuthorize",
    "@Lazy",
    "@Transactional"
   ],
   "a": 1,
   "e": "@PreAuthorize cho phép biểu thức SpEL; @Secured chỉ liệt kê role."
  },
  {
   "q": "@Secured(\"ROLE_ADMIN\") khác @PreAuthorize(\"hasRole('ADMIN')\") ở điểm chính nào?",
   "o": [
    "@Secured hỗ trợ SpEL, @PreAuthorize thì không",
    "Hai annotation giống hệt nhau",
    "@Secured chỉ liệt kê role, @PreAuthorize hỗ trợ SpEL",
    "@Secured chạy sau method"
   ],
   "a": 2,
   "e": "@PreAuthorize là expression-based, linh hoạt hơn."
  },
  {
   "q": "Để dùng @PreAuthorize/@PostAuthorize cần bật gì?",
   "o": [
    "@EnableCaching",
    "@EnableAsync",
    "@EnableScheduling",
    "@EnableMethodSecurity(prePostEnabled = true)"
   ],
   "a": 3,
   "e": "Method security phải được bật mới có hiệu lực."
  },
  {
   "q": "@PreAuthorize kiểm tra điều kiện vào thời điểm nào?",
   "o": [
    "Trước khi method được thực thi",
    "Sau khi method chạy xong",
    "Khi application shutdown",
    "Khi build"
   ],
   "a": 0,
   "e": "Pre nghĩa là trước, nếu fail method không được gọi."
  },
  {
   "q": "Khi @PreAuthorize không thỏa điều kiện, điều gì xảy ra?",
   "o": [
    "Method chạy bình thường",
    "Method không được gọi và AccessDeniedException bị ném",
    "Method chạy rồi rollback",
    "Spring trả về null im lặng"
   ],
   "a": 1,
   "e": "Điều kiện fail sẽ chặn thực thi bằng AccessDeniedException."
  },
  {
   "q": "@PostAuthorize phù hợp nhất khi nào?",
   "o": [
    "Cần chặn method chạy từ đầu",
    "Cần tắt CSRF",
    "Cần kiểm tra giá trị trả về trước khi trả cho người dùng",
    "Cần băm mật khẩu"
   ],
   "a": 2,
   "e": "Post dùng returnObject để quyết định trả kết quả hay không."
  },
  {
   "q": "Với @PostAuthorize(\"returnObject.username == authentication.principal.username\"), method được thực thi không?",
   "o": [
    "Không, bị chặn từ trước",
    "Chỉ chạy khi là ADMIN",
    "Chỉ chạy nếu tắt CSRF",
    "Có, method chạy rồi kết quả mới bị kiểm tra"
   ],
   "a": 3,
   "e": "Post kiểm tra sau khi method đã chạy, nên method vẫn có side effect."
  },
  {
   "q": "Biểu thức #username trong SpEL của @PreAuthorize đại diện cho gì?",
   "o": [
    "Tham số method có tên username",
    "Tên bean",
    "Tên class",
    "Biến môi trường"
   ],
   "a": 0,
   "e": "#tên tham chiếu tới tham số của method."
  },
  {
   "q": "Khi nào nên bật CSRF protection?",
   "o": [
    "API stateless chỉ dùng Bearer token",
    "Ứng dụng stateful dùng cookie session",
    "Mọi API không bao giờ cần",
    "Chỉ cho GET request"
   ],
   "a": 1,
   "e": "CSRF tấn công dựa vào cookie tự gửi nên cần bật khi dùng session cookie."
  },
  {
   "q": "Vì sao API stateless dùng JWT thường tắt CSRF?",
   "o": [
    "Vì JWT mã hóa CSRF",
    "Vì Spring không hỗ trợ CSRF cho API",
    "Vì không dựa vào cookie session tự động gửi",
    "Vì CSRF chỉ ảnh hưởng GET"
   ],
   "a": 2,
   "e": "Token gửi qua header Bearer nên trình duyệt không tự đính kèm."
  },
  {
   "q": "Cách nào tắt CSRF riêng cho một số đường dẫn?",
   "o": [
    "csrf.enable(\"/api/**\")",
    "http.cors().disable()",
    "Dùng @CsrfOff trên class",
    "csrf.ignoringRequestMatchers(\"/api/**\")"
   ],
   "a": 3,
   "e": "ignoringRequestMatchers loại trừ các path khỏi CSRF check."
  },
  {
   "q": "CSRF bảo vệ chủ yếu cho loại request nào?",
   "o": [
    "Request thay đổi trạng thái như POST/PUT/DELETE",
    "Request GET tĩnh",
    "Request OPTIONS",
    "Request HEAD"
   ],
   "a": 0,
   "e": "Các request thay đổi dữ liệu mới là mục tiêu của tấn công CSRF."
  },
  {
   "q": "Cấu hình nào dùng để bật Resource Server JWT?",
   "o": [
    "oauth2Login()",
    "oauth2ResourceServer(oauth -> oauth.jwt(...))",
    "formLogin()",
    "httpBasic() với JWT"
   ],
   "a": 1,
   "e": "Resource Server xác thực Bearer JWT; oauth2Login dành cho client đăng nhập qua provider."
  },
  {
   "q": "Bean nào dùng để giải mã/kiểm tra JWT trong resource server?",
   "o": [
    "PasswordEncoder",
    "UserDetailsService",
    "JwtDecoder",
    "AuthenticationEntryPoint"
   ],
   "a": 2,
   "e": "JwtDecoder (ví dụ NimbusJwtDecoder) xác thực chữ ký và parse token."
  },
  {
   "q": "SessionCreationPolicy.STATELESS có nghĩa gì?",
   "o": [
    "Luôn tạo session mới mỗi request",
    "Bắt buộc tạo session",
    "Lưu mật khẩu vào cookie",
    "Spring Security không tạo/dùng HttpSession để lưu SecurityContext"
   ],
   "a": 3,
   "e": "STATELESS dùng cho API token, không duy trì session phía server."
  },
  {
   "q": "Client gửi JWT tới resource server bằng cách nào?",
   "o": [
    "Header Authorization: Bearer <token>",
    "Query param password",
    "Cookie JSESSIONID",
    "Trường form username"
   ],
   "a": 0,
   "e": "Chuẩn là Authorization: Bearer."
  },
  {
   "q": "PasswordEncoder nào là mặc định an toàn được khuyến nghị?",
   "o": [
    "MD5",
    "BCryptPasswordEncoder",
    "Lưu plaintext",
    "Base64 encode"
   ],
   "a": 1,
   "e": "BCrypt là hash có salt, được khuyến nghị."
  },
  {
   "q": "DelegatingPasswordEncoder nhận biết thuật toán băm bằng cách nào?",
   "o": [
    "Độ dài mật khẩu",
    "Tên người dùng",
    "Tiền tố {id} như {bcrypt} trong chuỗi mật khẩu",
    "Cột database riêng"
   ],
   "a": 2,
   "e": "Tiền tố {id} cho phép dùng nhiều scheme."
  },
  {
   "q": "Mật khẩu lưu \"{bcrypt}$2a$10$...\" cho thấy điều gì?",
   "o": [
    "Mật khẩu chưa băm",
    "Dùng MD5",
    "Dùng JWT",
    "Đang dùng DelegatingPasswordEncoder với scheme bcrypt"
   ],
   "a": 3,
   "e": "Prefix {bcrypt} là định dạng của DelegatingPasswordEncoder."
  },
  {
   "q": "CORS là gì?",
   "o": [
    "Chính sách của trình duyệt cho request cross-origin",
    "Một loại tấn công cookie session",
    "Thuật toán băm mật khẩu",
    "Giao thức OAuth"
   ],
   "a": 0,
   "e": "CORS cấu hình origin/method/header được phép; CSRF mới là tấn công."
  },
  {
   "q": "Cấu hình nào cho phép gửi cookie/credentials trong request cross-origin?",
   "o": [
    "setAllowedHeaders(\"*\")",
    "setAllowCredentials(true)",
    "csrf.disable()",
    "setAllowedMethods(List.of(\"GET\"))"
   ],
   "a": 1,
   "e": "allowCredentials cho phép trình duyệt gửi credentials cross-origin."
  },
  {
   "q": "Điểm khác nhau chính giữa CORS và CSRF?",
   "o": [
    "CORS là tấn công; CSRF là chính sách trình duyệt",
    "Hai khái niệm giống nhau",
    "CORS là chính sách trình duyệt; CSRF là tấn công lợi dụng cookie session",
    "CORS chỉ cho GET, CSRF chỉ cho POST"
   ],
   "a": 2,
   "e": "Đây là hai khái niệm khác biệt, thường bị nhầm."
  },
  {
   "q": "Biểu thức nào đúng: user cần scope read và id trùng tên đăng nhập?",
   "o": [
    "hasRole('SCOPE_read') and #id == authentication.name",
    "hasAuthority('SCOPE_read') or #id == authentication.name",
    "hasAuthority('SCOPE_read') and #id",
    "hasAuthority('SCOPE_read') and #id == authentication.name"
   ],
   "a": 3,
   "e": "Cần hasAuthority (scope là authority, hasRole tự thêm ROLE_), nối bằng and, và so sánh tham số với authentication.name."
  },
  {
   "q": "Trong @PreAuthorize(\"... or @projectGuard.canEdit(authentication, #pid)\"), @projectGuard nghĩa là gì?",
   "o": [
    "Gọi method trên bean có tên projectGuard",
    "Annotation tự tạo",
    "Biến cục bộ",
    "Role tên projectGuard"
   ],
   "a": 0,
   "e": "@beanName trong SpEL tham chiếu bean Spring."
  },
  {
   "q": "Method supports(Class<?>) trong AuthenticationProvider để làm gì?",
   "o": [
    "Kiểm tra mật khẩu",
    "Khai báo loại Authentication token provider này xử lý",
    "Tạo JWT",
    "Đóng session"
   ],
   "a": 1,
   "e": "supports cho ProviderManager biết provider có xử lý token kiểu đó không."
  },
  {
   "q": "Trong custom AuthenticationProvider, mật khẩu thô được so khớp bằng gì?",
   "o": [
    "raw.equals(user.getPassword())",
    "user.getPassword().hashCode()",
    "encoder.matches(raw, user.getPassword())",
    "so sánh độ dài"
   ],
   "a": 2,
   "e": "PasswordEncoder.matches so khớp mật khẩu thô với hash."
  },
  {
   "q": "Khi mật khẩu sai trong custom provider, nên làm gì?",
   "o": [
    "Trả về null im lặng",
    "Trả về token hợp lệ",
    "Gọi System.exit",
    "Ném BadCredentialsException"
   ],
   "a": 3,
   "e": "BadCredentialsException báo xác thực thất bại."
  },
  {
   "q": "Custom AuthenticationProvider được đăng ký vào cấu hình bằng gì?",
   "o": [
    "http.authenticationProvider(provider)",
    "http.csrf(provider)",
    "@EnableAsync",
    "http.cors(provider)"
   ],
   "a": 0,
   "e": "HttpSecurity.authenticationProvider thêm provider vào xác thực."
  },
  {
   "q": "Trong OAuth 2.0, ai cấp access token?",
   "o": [
    "Resource Owner",
    "Authorization Server",
    "Resource Server",
    "Client"
   ],
   "a": 1,
   "e": "Authorization Server cấp token sau khi xác thực thành công."
  },
  {
   "q": "Resource Owner trong OAuth 2.0 là ai?",
   "o": [
    "Server lưu tài nguyên",
    "Server cấp token",
    "Người dùng sở hữu tài nguyên",
    "Ứng dụng bên thứ ba"
   ],
   "a": 2,
   "e": "Resource Owner là người dùng (chủ dữ liệu)."
  },
  {
   "q": "Mục đích chính của OAuth 2.0 là gì?",
   "o": [
    "Băm mật khẩu",
    "Mã hóa database",
    "Chống CSRF",
    "Ủy quyền cho ứng dụng bên thứ ba truy cập tài nguyên mà không chia sẻ mật khẩu"
   ],
   "a": 3,
   "e": "OAuth 2.0 là authorization protocol dùng access token."
  },
  {
   "q": "Để đăng nhập bằng OAuth2 provider như Google trong Spring Boot, dùng cấu hình nào trong HttpSecurity?",
   "o": [
    "oauth2Login(...)",
    "oauth2ResourceServer(...)",
    "httpBasic(...)",
    "cors(...)"
   ],
   "a": 0,
   "e": "oauth2Login bật đăng nhập OAuth2 phía client."
  },
  {
   "q": "Dependency nào dùng cho OAuth2 client trong Spring Boot?",
   "o": [
    "spring-boot-starter-jdbc",
    "spring-boot-starter-oauth2-client",
    "spring-boot-starter-mail",
    "spring-boot-starter-batch"
   ],
   "a": 1,
   "e": "Starter oauth2-client cung cấp tính năng đăng nhập OAuth2."
  },
  {
   "q": "@AuthenticationPrincipal OAuth2User dùng để làm gì?",
   "o": [
    "Tạo token",
    "Tắt CSRF",
    "Lấy thông tin user đã đăng nhập qua OAuth2 trong controller",
    "Băm mật khẩu"
   ],
   "a": 2,
   "e": "Annotation inject principal hiện tại làm tham số."
  },
  {
   "q": "Để test endpoint cần role ADMIN ở web layer, nên dùng gì?",
   "o": [
    "@DataJpaTest",
    "Chạy thủ công bằng trình duyệt",
    "@Scheduled",
    "@WebMvcTest + MockMvc + @WithMockUser(roles=\"ADMIN\")"
   ],
   "a": 3,
   "e": "@WithMockUser giả lập user đã đăng nhập cho test."
  },
  {
   "q": "Test full context với bảo mật dùng công cụ nào?",
   "o": [
    "@SpringBootTest với TestRestTemplate hoặc WebTestClient",
    "@WebMvcTest với @MockBean",
    "@JsonTest",
    "@DataMongoTest"
   ],
   "a": 0,
   "e": "@SpringBootTest nạp full context và gọi qua HTTP client."
  },
  {
   "q": "@WithUserDetails khác @WithMockUser ở điểm nào?",
   "o": [
    "Tạo user giả hoàn toàn không dùng service",
    "Nạp user thật qua UserDetailsService",
    "Tắt toàn bộ bảo mật",
    "Chỉ dùng cho CORS"
   ],
   "a": 1,
   "e": "@WithUserDetails dùng UserDetailsService để nạp user theo username."
  }
 ]
};
