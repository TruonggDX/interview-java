window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t54"] = {
 "essays": [
  {
   "q": "JWT là gì và gồm những phần nào?",
   "a": "JWT (JSON Web Token) là chuẩn mở để tạo access token dựa trên JSON. Một JWT gồm 3 phần ngăn cách bởi dấu chấm: Header (thuật toán alg và loại token typ), Payload (các claims như sub, name, roles, exp, iat) và Signature (chữ ký số).",
   "kw": [
    [
     "header"
    ],
    [
     "payload"
    ],
    [
     "signature",
     "chữ ký",
     "chu ky"
    ],
    [
     "claim"
    ]
   ]
  },
  {
   "q": "Signature của JWT được tạo ra như thế nào và để làm gì?",
   "a": "Signature được tạo bằng cách kết hợp header, payload và một secret key, rồi ký bằng thuật toán chỉ định trong header (vd HS512). Server dùng nó để xác minh token không bị sửa đổi và do chính mình (hoặc bên tin cậy) phát hành.",
   "kw": [
    [
     "secret",
     "khóa",
     "khoa",
     "key"
    ],
    [
     "header"
    ],
    [
     "payload"
    ],
    [
     "thuật toán",
     "thuat toan",
     "alg",
     "hs512",
     "hs256"
    ]
   ]
  },
  {
   "q": "Các claim chuẩn sub, exp, iat trong payload có ý nghĩa gì?",
   "a": "sub là chủ thể (subject) của token, thường là username/user id. iat (issued at) là thời điểm phát hành, exp (expiration) là thời điểm hết hạn; sau exp token bị từ chối. Ngoài ra có thể thêm claim tuỳ ý như roles.",
   "kw": [
    [
     "sub",
     "subject"
    ],
    [
     "exp",
     "hết hạn",
     "het han",
     "expiration"
    ],
    [
     "iat",
     "phát hành",
     "phat hanh",
     "issued"
    ]
   ]
  },
  {
   "q": "Mô tả các grant type chính của OAuth2.",
   "a": "Authorization Code: an toàn nhất, redirect tới provider, nhận code rồi đổi lấy access token. Client Credentials: machine-to-machine, không có người dùng. Password (ROPC): user đưa username/password trực tiếp cho app, không khuyến khích. Implicit: token trả thẳng cho trình duyệt, deprecated. Refresh Token: lấy access token mới mà không cần đăng nhập lại.",
   "kw": [
    [
     "authorization code"
    ],
    [
     "client credentials"
    ],
    [
     "password"
    ],
    [
     "implicit"
    ],
    [
     "refresh"
    ]
   ]
  },
  {
   "q": "Khi nào dùng Authorization Code và khi nào dùng Client Credentials?",
   "a": "Authorization Code dùng cho ứng dụng web truyền thống có người dùng đăng nhập qua provider; code được đổi lấy token ở backend nên an toàn. Client Credentials dùng cho giao tiếp M2M (service gọi service) không có sự tham gia của người dùng.",
   "kw": [
    [
     "authorization code"
    ],
    [
     "client credentials"
    ],
    [
     "m2m",
     "machine"
    ],
    [
     "người dùng",
     "nguoi dung",
     "user"
    ]
   ]
  },
  {
   "q": "Vì sao Implicit và Password grant không được khuyến khích?",
   "a": "Implicit trả access token trực tiếp cho trình duyệt nên dễ bị lộ (deprecated). Password grant bắt người dùng đưa username/password cho client app, làm client biết mật khẩu nên kém an toàn.",
   "kw": [
    [
     "implicit"
    ],
    [
     "password"
    ],
    [
     "kém an toàn",
     "kem an toan",
     "insecure",
     "không khuyến khích",
     "khong khuyen khich"
    ],
    [
     "trình duyệt",
     "trinh duyet",
     "browser"
    ]
   ]
  },
  {
   "q": "JwtAuthenticationFilter hoạt động như thế nào?",
   "a": "Filter (extends OncePerRequestFilter) chặn mỗi request, lấy token từ header Authorization dạng 'Bearer <token>' (cắt 7 ký tự đầu). Nếu token tồn tại và hợp lệ thì tạo Authentication và đặt vào SecurityContextHolder, rồi luôn gọi chain.doFilter để request đi tiếp.",
   "kw": [
    [
     "oncepererequestfilter",
     "filter"
    ],
    [
     "authorization"
    ],
    [
     "bearer"
    ],
    [
     "securitycontextholder",
     "security context"
    ],
    [
     "validate",
     "hợp lệ",
     "hop le"
    ]
   ]
  },
  {
   "q": "Quy trình refresh token diễn ra như thế nào?",
   "a": "Khi access token hết hạn, client gửi refresh token tới endpoint đặc biệt (vd /auth/refresh). Server tìm refresh token trong DB, kiểm tra hạn, lấy user rồi cấp access token mới (có thể kèm refresh token mới). Nếu không tìm thấy thì ném TokenRefreshException.",
   "kw": [
    [
     "refresh token"
    ],
    [
     "access token"
    ],
    [
     "hết hạn",
     "het han",
     "expire",
     "expiration"
    ],
    [
     "database",
     "db"
    ],
    [
     "endpoint",
     "/auth/refresh"
    ]
   ]
  },
  {
   "q": "Vì sao cần refresh token thay vì cho access token sống rất lâu?",
   "a": "Access token ngắn hạn giảm rủi ro khi bị lộ, còn refresh token (lưu server-side, có thể thu hồi) giúp user không phải đăng nhập lại. Vì JWT stateless khó revoke, nên tách hai loại token giúp cân bằng bảo mật và trải nghiệm.",
   "kw": [
    [
     "ngắn hạn",
     "ngan han",
     "short",
     "expire",
     "hết hạn"
    ],
    [
     "refresh token"
    ],
    [
     "revoke",
     "thu hồi",
     "thu hoi"
    ],
    [
     "đăng nhập lại",
     "dang nhap lai",
     "login"
    ]
   ]
  },
  {
   "q": "Cấu hình oauth2Login trong Spring Security gồm những gì?",
   "a": "Dùng http.authorizeRequests(...anyRequest().authenticated()) để yêu cầu xác thực, và oauth2Login với authorizationEndpoint().baseUri('/oauth2/authorize') cùng redirectionEndpoint().baseUri('/oauth2/callback/*') để xác định URL bắt đầu luồng và URL callback nhận code từ provider.",
   "kw": [
    [
     "oauth2login"
    ],
    [
     "authorizationendpoint",
     "authorization endpoint"
    ],
    [
     "redirectionendpoint",
     "redirection endpoint",
     "callback"
    ],
    [
     "authenticated"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "JWT gồm mấy phần và ngăn cách bằng ký tự nào?",
   "o": [
    "3 phần (header, payload, signature) ngăn bằng dấu chấm (.)",
    "2 phần (header, body) ngăn bằng dấu gạch ngang",
    "4 phần ngăn bằng dấu hai chấm (:)",
    "3 phần ngăn bằng dấu gạch chéo (/)"
   ],
   "a": 0,
   "e": "JWT có dạng xxxxx.yyyyy.zzzzz."
  },
  {
   "q": "Phần nào của JWT chứa thuật toán ký (alg)?",
   "o": [
    "Payload",
    "Header",
    "Signature",
    "Claims set"
   ],
   "a": 1,
   "e": "Header chứa alg và typ."
  },
  {
   "q": "Claim exp trong JWT biểu thị điều gì?",
   "o": [
    "Thời điểm token được phát hành",
    "Chủ thể của token",
    "Thời điểm token hết hạn",
    "Thuật toán ký token"
   ],
   "a": 2,
   "e": "exp = expiration time; iat mới là thời điểm phát hành."
  },
  {
   "q": "Claim iat trong JWT biểu thị điều gì?",
   "o": [
    "Thời điểm token hết hạn",
    "Người phát hành secret key",
    "Danh sách quyền của user",
    "Thời điểm token được phát hành"
   ],
   "a": 3,
   "e": "iat = issued at."
  },
  {
   "q": "Signature của JWT được tạo từ những thành phần nào?",
   "o": [
    "Header, payload và secret key, ký bằng thuật toán trong header",
    "Chỉ payload được mã hóa Base64",
    "Chỉ secret key băm bằng SHA",
    "Username và password của người dùng"
   ],
   "a": 0,
   "e": "Signature đảm bảo tính toàn vẹn của header và payload."
  },
  {
   "q": "Phát biểu nào đúng về payload của JWT?",
   "o": [
    "Luôn được mã hóa nên không thể đọc",
    "Chứa các claims về người dùng như sub, name, roles, exp, iat",
    "Chỉ chứa secret key",
    "Chỉ chứa thuật toán ký"
   ],
   "a": 1,
   "e": "Payload mặc định chỉ được Base64URL encode, không mã hóa, nên không đặt dữ liệu nhạy cảm vào."
  },
  {
   "q": "Trong JwtService, đoạn setExpiration(new Date(System.currentTimeMillis() + 86400000)) cho token sống bao lâu?",
   "o": [
    "1 giờ",
    "1 phút",
    "1 ngày",
    "30 ngày"
   ],
   "a": 2,
   "e": "86400000 ms = 24 giờ = 1 ngày."
  },
  {
   "q": "Thuật toán ký trong ví dụ JwtService là gì?",
   "o": [
    "RS256",
    "ES256",
    "none",
    "HS512"
   ],
   "a": 3,
   "e": "signWith(SignatureAlgorithm.HS512, secretKey) dùng HMAC-SHA512 với secret chung."
  },
  {
   "q": "Grant type nào an toàn nhất, dùng cho web app truyền thống?",
   "o": [
    "Authorization Code",
    "Implicit",
    "Resource Owner Password Credentials",
    "Client Credentials"
   ],
   "a": 0,
   "e": "Code được trả về rồi đổi lấy token ở phía backend nên token không lộ qua trình duyệt."
  },
  {
   "q": "Grant type nào phù hợp cho giao tiếp machine-to-machine?",
   "o": [
    "Authorization Code",
    "Client Credentials",
    "Implicit",
    "Refresh Token"
   ],
   "a": 1,
   "e": "Client Credentials không có người dùng tham gia."
  },
  {
   "q": "Grant type nào bị đánh dấu deprecated vì trả access token trực tiếp cho trình duyệt?",
   "o": [
    "Authorization Code",
    "Client Credentials",
    "Implicit",
    "Refresh Token"
   ],
   "a": 2,
   "e": "Implicit kém an toàn vì token lộ ra phía client."
  },
  {
   "q": "Vì sao Resource Owner Password Credentials không được khuyến khích?",
   "o": [
    "Vì không trả về access token",
    "Vì chỉ chạy được trên Docker",
    "Vì không hỗ trợ refresh token",
    "Người dùng đưa username/password trực tiếp cho ứng dụng nên kém an toàn"
   ],
   "a": 3,
   "e": "Client biết mật khẩu của user, vi phạm tinh thần ủy quyền của OAuth2."
  },
  {
   "q": "Refresh Token grant dùng để làm gì?",
   "o": [
    "Lấy access token mới khi cái cũ hết hạn mà không cần đăng nhập lại",
    "Đăng nhập lần đầu bằng mật khẩu",
    "Ký lại signature của JWT",
    "Thu hồi toàn bộ session của user"
   ],
   "a": 0,
   "e": "Refresh token đổi lấy access token mới."
  },
  {
   "q": "Trong Authorization Code flow, ứng dụng dùng authorization code để làm gì?",
   "o": [
    "Giải mã signature",
    "Đổi lấy access token",
    "Thay thế mật khẩu người dùng",
    "Ký JWT phía client"
   ],
   "a": 1,
   "e": "Provider trả code, app gửi code lên token endpoint để lấy token."
  },
  {
   "q": "JwtAuthenticationFilter kế thừa lớp nào?",
   "o": [
    "GenericFilterBean",
    "HandlerInterceptorAdapter",
    "OncePerRequestFilter",
    "AbstractAuthenticationToken"
   ],
   "a": 2,
   "e": "OncePerRequestFilter đảm bảo filter chỉ chạy một lần mỗi request."
  },
  {
   "q": "Token được lấy từ header HTTP nào trong JwtAuthenticationFilter?",
   "o": [
    "Content-Type",
    "X-Request-Id",
    "Accept",
    "Authorization"
   ],
   "a": 3,
   "e": "Header Authorization dạng 'Bearer <token>'."
  },
  {
   "q": "Vì sao extractToken dùng bearerToken.substring(7)?",
   "o": [
    "Bỏ tiền tố 'Bearer ' gồm 7 ký tự",
    "Bỏ 7 ký tự cuối của chữ ký",
    "Giải mã 7 byte đầu của payload",
    "Cắt bớt token cho đủ độ dài"
   ],
   "a": 0,
   "e": "'Bearer ' gồm 6 chữ và 1 khoảng trắng = 7 ký tự."
  },
  {
   "q": "Sau khi validate token thành công, filter làm gì?",
   "o": [
    "Ghi token vào bảng users",
    "Đặt Authentication vào SecurityContextHolder",
    "Tạo session mới và xóa token",
    "Gọi trực tiếp controller"
   ],
   "a": 1,
   "e": "SecurityContextHolder.getContext().setAuthentication(auth)."
  },
  {
   "q": "Nếu token null hoặc không hợp lệ, JwtAuthenticationFilter xử lý ra sao?",
   "o": [
    "Ném exception ngay trong filter",
    "Tự tạo token mới",
    "Không set Authentication nhưng vẫn gọi chain.doFilter",
    "Dừng chuỗi filter và trả 200"
   ],
   "a": 2,
   "e": "chain.doFilter luôn được gọi; các filter sau (vd authorization) sẽ từ chối request chưa xác thực."
  },
  {
   "q": "Endpoint /auth/refresh nhận gì trong request body?",
   "o": [
    "Access token cũ đã hết hạn",
    "Username và password",
    "Secret key của server",
    "Refresh token"
   ],
   "a": 3,
   "e": "RefreshTokenRequest chứa refreshToken."
  },
  {
   "q": "Trong luồng refresh, refreshTokenService.verifyExpiration dùng để làm gì?",
   "o": [
    "Kiểm tra refresh token còn hạn hay không",
    "Giải mã payload của access token",
    "Tạo secret key mới",
    "Xóa user khỏi DB"
   ],
   "a": 0,
   "e": "Refresh token hết hạn thì bị từ chối."
  },
  {
   "q": "Nếu refresh token không có trong database thì ví dụ xử lý thế nào?",
   "o": [
    "Trả về access token rỗng",
    "Ném TokenRefreshException",
    "Tạo refresh token mới tự động",
    "Bỏ qua và cho đăng nhập"
   ],
   "a": 1,
   "e": "orElseThrow(() -> new TokenRefreshException(...))."
  },
  {
   "q": "Phương thức nào trong HttpSecurity cấu hình endpoint callback của OAuth2 login?",
   "o": [
    "authorizationEndpoint().baseUri(...)",
    "csrf().disable()",
    "redirectionEndpoint().baseUri(...)",
    "sessionManagement()"
   ],
   "a": 2,
   "e": "redirectionEndpoint cấu hình URL provider redirect về sau khi đăng nhập."
  },
  {
   "q": "Ưu điểm chính của JWT so với session truyền thống là gì?",
   "o": [
    "Có thể thu hồi token dễ dàng ngay lập tức",
    "Payload được mã hóa hoàn toàn",
    "Không cần secret key",
    "Stateless, server không cần lưu trạng thái session"
   ],
   "a": 3,
   "e": "Nhược điểm của JWT là khó revoke trước khi hết hạn."
  }
 ]
};
