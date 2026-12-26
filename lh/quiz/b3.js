window.LH = window.LH || {lessons:{}, quiz:{}, exams:{}};
window.LH.quiz["b3"] = [
 {
  "q": "Dòng đầu tiên của một HTTP request chứa những thông tin nào?",
  "o": [
   "Method, đường dẫn và phiên bản HTTP",
   "Mã trạng thái, phiên bản HTTP và độ dài body",
   "Tên máy chủ, cổng và kiểu nội dung trả về",
   "Method, mã trạng thái và tên header đầu tiên"
  ],
  "a": 0,
  "e": "Dòng đầu request có dạng `GET /actuator/health HTTP/1.1`: method, đường dẫn, phiên bản. Mã trạng thái nằm ở dòng đầu của response, còn Host và Content-Type là header.",
  "s": 1
 },
 {
  "q": "Trong kết quả `curl -v`, các dòng bắt đầu bằng `<` biểu thị điều gì?",
  "o": [
   "Dòng của request gửi đi từ client",
   "Dòng của response nhận về từ máy chủ",
   "Thông tin kết nối TCP và TLS",
   "Thông báo lỗi của chính chương trình curl"
  ],
  "a": 1,
  "e": "Trong curl -v: `>` là request gửi đi, `<` là response nhận về, `*` là thông tin kết nối. Nhầm giữa `>` và `<` là lỗi hay gặp.",
  "s": 1
 },
 {
  "q": "Điểm khác biệt chính giữa PUT và PATCH khi cập nhật `/projects/42` là gì?",
  "o": [
   "PUT chỉ đổi một trường, PATCH thay thế toàn bộ dữ liệu",
   "PUT dùng cho tạo mới, PATCH dùng cho cập nhật",
   "PUT gửi bản đầy đủ để thay thế, PATCH chỉ gửi phần cần đổi",
   "PUT không có body, PATCH bắt buộc có body"
  ],
  "a": 2,
  "e": "PUT thay bằng bản đầy đủ, PATCH chỉ sửa phần thay đổi (ví dụ chỉ gửi tên mới). Tạo mới là việc của POST.",
  "s": 2
 },
 {
  "q": "Cách thiết kế nào để xoá dự án có id 5 đúng chuẩn REST?",
  "o": [
   "`POST /api/v1/deleteProject?id=5`",
   "`GET /api/v1/projects/delete/5`",
   "`PUT /api/v1/removeProject/5`",
   "`DELETE /api/v1/projects/5`"
  ],
  "a": 3,
  "e": "Method đã nói thao tác (DELETE), URL chỉ tài nguyên. Các phương án còn lại đưa động từ vào URL và/hoặc dùng sai method; GET không được làm thay đổi dữ liệu.",
  "s": 2
 },
 {
  "q": "Máy chủ nhận `PATCH /api/v1/projects/1` nhưng API không hỗ trợ PATCH trên đường dẫn này. Mã phù hợp nhất là gì?",
  "o": [
   "405 Method Not Allowed, kèm header Allow",
   "404 Not Found vì đường dẫn không tồn tại",
   "415 Unsupported Media Type vì thiếu Content-Type",
   "400 Bad Request vì body sai dạng"
  ],
  "a": 0,
  "e": "Đường dẫn có tồn tại nhưng method không được hỗ trợ nên trả 405 và header `Allow` liệt kê method hợp lệ. 404 dành cho tài nguyên không có; 415 liên quan kiểu nội dung.",
  "s": 2
 },
 {
  "q": "API trả `204 No Content` sau một lệnh DELETE. Điều nào đúng?",
  "o": [
   "Thất bại vì không có dữ liệu trả về",
   "Thành công và response không có body",
   "Thành công và body chứa bản ghi vừa xoá",
   "Cần gọi lại vì máy chủ chưa xử lý xong"
  ],
  "a": 1,
  "e": "204 thuộc nhóm 2xx: thành công nhưng không có nội dung. Logout và DELETE trong API mẫu cũng trả 204.",
  "s": 3
 },
 {
  "q": "Mã `304 Not Modified` thuộc nhóm nào và có ý nghĩa gì?",
  "o": [
   "Nhóm 2xx; tạo thành công và trả về body rỗng",
   "Nhóm 4xx; client gửi sai ETag nên bị từ chối",
   "Nhóm 3xx; bản client đang giữ vẫn dùng được, không có body",
   "Nhóm 3xx; trình duyệt phải chuyển tới URL trong Location"
  ],
  "a": 2,
  "e": "304 thuộc 3xx nhưng không phải chuyển hướng: nó xác nhận bản trong cache còn đúng (khi `If-None-Match` khớp ETag) và không kèm body. Chuyển hướng bằng Location là 301/302/308.",
  "s": 3
 },
 {
  "q": "Người dùng đã đăng nhập hợp lệ nhưng không có quyền `PROJECT:CREATE` mà gọi tạo dự án. API nên trả mã nào?",
  "o": [
   "401 Unauthorized",
   "404 Not Found",
   "422 Unprocessable Content",
   "403 Forbidden"
  ],
  "a": 3,
  "e": "Server biết bạn là ai nhưng từ chối quyền nên là 403. 401 dành cho chưa xác thực (không token, hết hạn, sai).",
  "s": 4
 },
 {
  "q": "Gửi body `{\"name\": \"A\"` (thiếu dấu đóng ngoặc) tới `POST /api/v1/projects`. Mã nào đúng nhất?",
  "o": [
   "400 Bad Request",
   "422 Unprocessable Content",
   "409 Conflict",
   "415 Unsupported Media Type"
  ],
  "a": 0,
  "e": "JSON hỏng là lỗi sai dạng nên 400. 422 dành cho dữ liệu đúng dạng nhưng sai nghiệp vụ; 415 là kiểu nội dung không được hỗ trợ.",
  "s": 4
 },
 {
  "q": "Tạo dự án với mã `LMS` trong khi đã có dự án mã `LMS`. Mã phù hợp nhất là gì?",
  "o": [
   "400 Bad Request",
   "409 Conflict",
   "412 Precondition Failed",
   "428 Precondition Required"
  ],
  "a": 1,
  "e": "Trùng mã là xung đột với dữ liệu hiện có nên 409. 412/428 liên quan đến If-Match/version, không liên quan tới trùng khoá.",
  "s": 4
 },
 {
  "q": "Body JSON đúng cú pháp, đủ trường, nhưng `endDate` sớm hơn `startDate`. Theo quy ước API mẫu trả mã nào?",
  "o": [
   "400 Bad Request",
   "409 Conflict",
   "422 Unprocessable Content",
   "415 Unsupported Media Type"
  ],
  "a": 2,
  "e": "Dữ liệu đúng dạng nhưng vi phạm quy tắc nghiệp vụ nên 422. 400 chỉ dùng khi sai dạng (JSON hỏng, sai kiểu, thiếu trường). 409 là xung đột với dữ liệu đã có.",
  "s": 4
 },
 {
  "q": "Gửi `Content-Type: text/plain` tới một endpoint chỉ nhận JSON. Máy chủ trả mã nào?",
  "o": [
   "406 Not Acceptable",
   "400 Bad Request",
   "405 Method Not Allowed",
   "415 Unsupported Media Type"
  ],
  "a": 3,
  "e": "415 báo kiểu nội dung bạn gửi (Content-Type) không được hỗ trợ. 406 liên quan header Accept, tức kiểu bạn muốn nhận.",
  "s": 4
 },
 {
  "q": "Vì sao với tài khoản đã đăng nhập nhưng thiếu quyền, API nên trả 403 chứ không phải 401?",
  "o": [
   "401 làm frontend đi làm mới token hoặc đăng nhập lại, trong khi lỗi thật là thiếu quyền",
   "403 được xử lý nhanh hơn 401 vì máy chủ không cần kiểm tra token của người dùng",
   "401 chỉ được dùng cho các lỗi phát sinh phía máy chủ chứ không phải phía client",
   "403 cho phép trình duyệt tự lưu cache kết quả để lần sau không phải hỏi lại"
  ],
  "a": 0,
  "e": "401 báo cần xác thực nên giao diện xử lý bằng làm mới token/đăng nhập lại. Thiếu quyền cần 403 để giao diện báo đúng lý do. Cả hai đều là lỗi 4xx, không liên quan tốc độ hay cache.",
  "s": 4
 },
 {
  "q": "API trả `200 OK` kèm body `{\"error\": \"Không tìm thấy\"}` khi tài nguyên không tồn tại. Vấn đề chính là gì?",
  "o": [
   "Body JSON không được chứa trường error",
   "Frontend, log và giám sát đều coi đây là thành công",
   "Mã 200 làm máy chủ tốn thêm băng thông",
   "Trình duyệt sẽ chặn response vì sai kiểu"
  ],
  "a": 1,
  "e": "Mã trạng thái là tín hiệu chuẩn mà frontend, log, công cụ giám sát dựa vào; lỗi phải dùng 4xx/5xx (ở đây 404). Về kỹ thuật body có thể chứa bất kỳ JSON nào.",
  "s": 5
 },
 {
  "q": "Vì sao trang đăng nhập nên dùng một thông báo chung \"Sai tên đăng nhập hoặc mật khẩu\"?",
  "o": [
   "Để rút ngắn thời gian xử lý của server",
   "Để tránh phải trả mã 401",
   "Để kẻ tấn công không dò ra tài khoản nào có thật",
   "Vì tiêu chuẩn HTTP bắt buộc thông báo cố định"
  ],
  "a": 2,
  "e": "Nếu báo riêng \"sai user\" và \"sai mật khẩu\", kẻ xấu biết user nào tồn tại. Đây là quy tắc bảo mật, không phải yêu cầu của HTTP.",
  "s": 5
 },
 {
  "q": "Một `@ExceptionHandler` bắt mọi exception rồi trả 500 kèm `e.getMessage()`. Rủi ro lớn nhất là gì?",
  "o": [
   "Client không đọc được JSON do sai Content-Type",
   "Spring ngừng ghi log cho các lỗi đã bị bắt",
   "Mã 500 tự động bị Spring đổi thành 200",
   "Lộ chi tiết nội bộ như tên bảng hoặc câu SQL"
  ],
  "a": 3,
  "e": "Message của exception có thể chứa tên bảng, câu SQL. Nên trả thông báo chung và ghi chi tiết vào log phía server (kèm requestId để tra).",
  "s": 5
 },
 {
  "q": "Header nào phải có trong response 401 theo HTTP để nói rõ cần xác thực kiểu gì (ví dụ Bearer)?",
  "o": [
   "WWW-Authenticate",
   "Authorization",
   "Retry-After",
   "Allow"
  ],
  "a": 0,
  "e": "401 phải kèm `WWW-Authenticate`. `Authorization` là header client gửi lên; `Retry-After` đi với 429/503; `Allow` đi với 405.",
  "s": 5
 },
 {
  "q": "Kiểu nội dung của lỗi theo ProblemDetail (RFC 9457) là gì?",
  "o": [
   "application/error+xml",
   "application/problem+json",
   "text/problem",
   "application/json-error"
  ],
  "a": 1,
  "e": "ProblemDetail dùng media type `application/problem+json`, có các trường chuẩn như type, title, status, detail, instance; API mẫu thêm code, requestId.",
  "s": 5
 },
 {
  "q": "Header `Accept` khác `Content-Type` ở điểm nào?",
  "o": [
   "Accept là định dạng body gửi đi, Content-Type là định dạng muốn nhận",
   "Accept chỉ dùng trong response, Content-Type chỉ dùng trong request",
   "Accept là định dạng muốn nhận, Content-Type là định dạng của body gửi đi",
   "Hai header này luôn phải có cùng giá trị"
  ],
  "a": 2,
  "e": "Content-Type mô tả body đang gửi (sai thì 415). Accept nói client muốn nhận định dạng nào (không đáp ứng được thì 406). Hai header độc lập.",
  "s": 6
 },
 {
  "q": "Dự án 3 đang ở version 0. Client gọi tiếp lệnh sau. Kết quả đúng là gì?\n```\nGET /api/v1/projects/3\nIf-None-Match: \"0\"\n```",
  "o": [
   "200 kèm body đầy đủ",
   "412 Precondition Failed",
   "428 Precondition Required",
   "304, không có body"
  ],
  "a": 3,
  "e": "ETag bằng version nên hiện là \"0\", trùng với If-None-Match, nên server trả 304 chỉ gồm header. 412/428 thuộc về If-Match khi sửa/xoá, không phải GET có If-None-Match.",
  "s": 7
 },
 {
  "q": "Sau `POST /api/v1/projects` thành công, API mẫu trả những gì?",
  "o": [
   "201 kèm Location chỉ tài nguyên mới và ETag bằng version",
   "200 kèm Location và ETag bằng thời gian tạo",
   "204 không body, client tự tạo URL",
   "302 kèm Location để trình duyệt chuyển trang"
  ],
  "a": 0,
  "e": "Tạo thành công trả 201, body là dự án vừa lưu, `Location` là địa chỉ mới, `ETag: \"0\"` bằng version. 302 là chuyển hướng, 204 không có body.",
  "s": 7
 },
 {
  "q": "`Cache-Control: no-cache, private` trong response chi tiết dự án có nghĩa gì?",
  "o": [
   "Tuyệt đối không được lưu bản sao, nhưng cache dùng chung vẫn được giữ",
   "Phải xác thực lại với server trước khi dùng bản lưu; chỉ cache riêng được giữ",
   "Được dùng bản lưu mà không cần hỏi server, cache dùng chung được giữ",
   "Chỉ máy chủ NGINX phía trước ứng dụng mới được lưu bản sao"
  ],
  "a": 1,
  "e": "`no-cache` không cấm lưu mà bắt phải xác thực lại (qua ETag/304) trước khi dùng. `private` hạn chế cho cache riêng của trình duyệt. `no-store` mới là cấm lưu.",
  "s": 7
 },
 {
  "q": "Hai lệnh sau chạy liên tiếp, dự án 2 đang ở version 0. Kết quả của lệnh thứ hai là gì?\n```\nPUT /api/v1/projects/2  If-Match: \"0\"   (lần 1)\nPUT /api/v1/projects/2  If-Match: \"0\"   (lần 2)\n```",
  "o": [
   "200 với ETag \"2\"",
   "428 Precondition Required",
   "412 Precondition Failed",
   "409 Conflict"
  ],
  "a": 2,
  "e": "Lần 1 thành công, version thành 1 và ETag \"1\". Lần 2 vẫn gửi \"0\" nên không còn khớp, trả 412 (kèm currentVersion). 428 chỉ khi hoàn toàn không gửi điều kiện.",
  "s": 8
 },
 {
  "q": "Client gọi `PUT /api/v1/projects/2` không có header If-Match và cũng không có trường version. Theo API mẫu trả mã nào?",
  "o": [
   "412 Precondition Failed",
   "400 Bad Request",
   "409 Conflict",
   "428 Precondition Required"
  ],
  "a": 3,
  "e": "Server bắt buộc có version nên thiếu thì 428. 412 dùng khi có gửi nhưng giá trị đã cũ.",
  "s": 8
 },
 {
  "q": "Mục đích chính của If-Match khi sửa hoặc xoá là gì?",
  "o": [
   "Tránh ghi đè lên bản mới mà người khác vừa lưu",
   "Giảm dung lượng response bằng cách bỏ body",
   "Mã hóa nội dung body khi gửi lên server",
   "Xác thực danh tính người gửi request"
  ],
  "a": 0,
  "e": "If-Match gắn thao tác với phiên bản đang giữ (khoá lạc quan): nếu bản trên server đã đổi thì từ chối bằng 412. Giảm băng thông là việc của If-None-Match/304.",
  "s": 8
 },
 {
  "q": "Cookie `training_rt` có `Path=/auth`. Trình duyệt sẽ gửi cookie này tới URL nào?",
  "o": [
   "`/api/v1/me` nhưng không gửi tới `/auth/refresh-token`",
   "`/auth/refresh-token` nhưng không gửi tới `/api/v1/me`",
   "Mọi URL của cùng host",
   "Chỉ khi JavaScript đọc cookie bằng document.cookie"
  ],
  "a": 1,
  "e": "Path giới hạn phạm vi: chỉ URL có đường dẫn khớp tiền tố `/auth` mới nhận cookie này. HttpOnly cấm JS đọc nhưng không quyết định việc gửi.",
  "s": 9
 },
 {
  "q": "`Set-Cookie: training_at=; Path=/; Max-Age=0; HttpOnly` có tác dụng gì?",
  "o": [
   "Đặt cookie sống mãi mãi không hết hạn",
   "Chỉ cho phép gửi cookie qua HTTPS",
   "Yêu cầu trình duyệt xoá cookie training_at",
   "Cho phép JavaScript đọc cookie này"
  ],
  "a": 2,
  "e": "Max-Age=0 (kèm giá trị rỗng) báo cookie đã hết hạn nên trình duyệt xoá nó. Logout dùng cách này; sau đó gọi `/me` trả 401.",
  "s": 9
 },
 {
  "q": "So sánh `SameSite=Strict` và `SameSite=Lax`, phát biểu nào đúng?",
  "o": [
   "Strict luôn gửi cookie từ site khác; Lax không bao giờ gửi, kể cả điều hướng",
   "Cả hai đều chặn mọi request có kèm cookie của trang khác",
   "Strict chỉ áp dụng cho kết nối HTTPS, còn Lax chỉ dành cho HTTP",
   "Strict không gửi cookie từ site khác; Lax vẫn thường gửi khi điều hướng cấp cao bằng GET"
  ],
  "a": 3,
  "e": "API mẫu dùng Strict cho refresh token (chặt hơn) và Lax cho access token. SameSite không phụ thuộc giao thức; Secure mới là thuộc tính về HTTPS.",
  "s": 9
 },
 {
  "q": "Phát biểu nào về JWT có chữ ký (HS256) là đúng?",
  "o": [
   "Payload ai cũng đọc được; chữ ký chỉ giúp phát hiện token bị sửa",
   "Payload bị mã hóa bằng khóa bí mật nên chỉ server mới đọc được",
   "Có chữ ký nên an toàn khi đặt mật khẩu vào payload",
   "Payload chỉ giải mã được khi biết APP_JWT_SECRET"
  ],
  "a": 0,
  "e": "JWT chỉ ký, không mã hoá: header và payload là Base64URL nên đọc được không cần khoá. Vì vậy chỉ để id, role; tuyệt đối không để mật khẩu hay CMND.",
  "s": 10
 },
 {
  "q": "Payload JWT có `iat: 1795544101` và `exp: 1795545001`. Access token sống bao lâu?",
  "o": [
   "15 giây",
   "15 phút",
   "1 giờ",
   "7 ngày"
  ],
  "a": 1,
  "e": "exp - iat = 1795545001 - 1795544101 = 900 giây = 15 phút, khớp `Max-Age=900` của cookie access token. 7 ngày (604800 giây) là refresh token.",
  "s": 10
 },
 {
  "q": "Trang có lỗ hổng XSS. So sánh giữa token ở `localStorage` và token ở cookie `HttpOnly`, điều nào đúng?",
  "o": [
   "Cả hai đều bị script độc đọc trực tiếp và gửi đi nơi khác",
   "Cả hai đều an toàn vì script không đọc được cả hai nơi",
   "Script đọc được token ở localStorage nhưng không đọc được cookie HttpOnly",
   "Cookie HttpOnly bị đọc được còn localStorage thì không"
  ],
  "a": 2,
  "e": "HttpOnly chặn JS đọc trực tiếp cookie. Tuy vậy script vẫn có thể gửi request từ trang và trình duyệt tự đính cookie, nên XSS vẫn nguy hiểm; SameSite giúp giảm CSRF.",
  "s": 10
 },
 {
  "q": "Một ưu điểm của cookie phiên (session ID) so với JWT tự xác thực là gì?",
  "o": [
   "Server không phải lưu bất cứ dữ liệu phiên nào",
   "Phiên không bao giờ hết hạn dù để lâu",
   "Hoạt động được mà không cần dùng cookie nào",
   "Xóa phiên trong kho có thể chặn người dùng ngay"
  ],
  "a": 3,
  "e": "Với session, server tra mã trong kho nên xoá phiên là hết hiệu lực ngay. JWT tự xác thực thường còn hiệu lực đến lúc hết hạn nếu không có cơ chế thu hồi thêm.",
  "s": 11
 },
 {
  "q": "Trong luồng đăng nhập Keycloak, `302` kèm `Location: https://app.example.com/callback?code=abc&state=xyz` có nghĩa gì?",
  "o": [
   "Trình duyệt được chuyển về app; app đổi code lấy token",
   "Tài nguyên mới vừa được tạo ra tại đúng URL đó",
   "Phiên đăng nhập của người dùng đã bị thu hồi",
   "Lỗi 4xx, client cần gửi lại request ban đầu"
  ],
  "a": 0,
  "e": "302 + Location khiến trình duyệt tự mở URL đó; code được app đổi lấy token qua `/token`. Location đi với 201 mới là địa chỉ tài nguyên mới và trình duyệt không tự chuyển.",
  "s": 11
 },
 {
  "q": "Trang ở `http://localhost:4200` gọi API ở `http://localhost:8080`. Hai địa chỉ này có cùng origin không?",
  "o": [
   "Có, vì cùng host localhost",
   "Không, vì khác cổng",
   "Có, vì cùng giao thức http",
   "Không, vì khác đường dẫn"
  ],
  "a": 1,
  "e": "Origin = giao thức + tên máy chủ + cổng. Khác cổng nên khác origin và trình duyệt áp dụng CORS. Đường dẫn không thuộc origin.",
  "s": 12
 },
 {
  "q": "`curl` gọi API nhận 200 nhưng trang web gọi cùng API báo lỗi CORS. Giải thích nào đúng?",
  "o": [
   "Máy chủ chưa nhận được request từ trang web",
   "curl được ưu tiên hơn trình duyệt về quyền",
   "CORS do trình duyệt áp dụng; curl không áp dụng nó",
   "API chỉ cho phép các client có dùng cookie"
  ],
  "a": 2,
  "e": "Chính sách CORS do trình duyệt thực thi: nếu response thiếu header Access-Control-Allow-Origin phù hợp, JS không được đọc. Lỗi CORS không có nghĩa server chưa nhận request.",
  "s": 12
 },
 {
  "q": "Phát biểu nào về CORS là SAI?",
  "o": [
   "Access-Control-Expose-Headers cho JavaScript đọc thêm ETag hoặc Location",
   "Không nên đặt Allow-Origin: * cho API có đăng nhập",
   "Postman và curl không áp dụng CORS",
   "CORS là lớp bảo mật bảo vệ API khỏi mọi client không được phép"
  ],
  "a": 3,
  "e": "CORS không phải bảo mật của API: ai cũng có thể gọi bằng curl/Postman. API vẫn phải có xác thực và phân quyền. Ba phát biểu còn lại đúng.",
  "s": 12
 },
 {
  "q": "Tên URL nào đúng quy ước API mẫu cho tài nguyên phòng họp?",
  "o": [
   "`/api/v1/meeting-rooms`",
   "`/api/v1/MeetingRoom`",
   "`/api/v1/getMeetingRooms`",
   "`/api/meeting_room/v1`"
  ],
  "a": 0,
  "e": "Quy ước: danh từ số nhiều, chữ thường, nối bằng gạch ngang, có phiên bản `/v1`. Các phương án khác dùng chữ hoa, động từ hoặc gạch dưới.",
  "s": 13
 },
 {
  "q": "Kết quả `/search` có `page: 1, pageSize: 2, totalCount: 4`. `pageCount` và `hasNext` là gì?",
  "o": [
   "pageCount = 4, hasNext = true",
   "pageCount = 2, hasNext = true",
   "pageCount = 2, hasNext = false",
   "pageCount = 1, hasNext = false"
  ],
  "a": 1,
  "e": "pageCount = ceil(4 / 2) = 2. Đang ở trang 1 trong 2 trang nên còn trang sau: hasNext = true.",
  "s": 13
 },
 {
  "q": "Bản ghi DNS nào dùng để cho một tên miền trỏ sang tên miền khác?",
  "o": [
   "A",
   "MX",
   "CNAME",
   "TXT"
  ],
  "a": 2,
  "e": "CNAME là bí danh sang tên miền khác. A trả IPv4 (AAAA trả IPv6), MX chỉ máy nhận thư, TXT lưu văn bản như xác minh tên miền.",
  "s": 14
 },
 {
  "q": "Người dùng mở `https://app.example.com/todos` (không ghi cổng). Client kết nối tới cổng nào?",
  "o": [
   "80",
   "8080",
   "3000",
   "443"
  ],
  "a": 3,
  "e": "Khi URL bỏ cổng, HTTP mặc định dùng 80 và HTTPS dùng 443. DNS chỉ trả IP; không hề chứa thông tin cổng.",
  "s": 14
 },
 {
  "q": "HTTPS (TLS) cung cấp những bảo đảm nào?",
  "o": [
   "Bí mật, toàn vẹn và xác thực server bằng chứng chỉ",
   "Chỉ bí mật, không phát hiện được việc sửa dữ liệu",
   "Che giấu payload khỏi cả DevTools của người dùng",
   "Tự động kiểm tra quyền truy cập API"
  ],
  "a": 0,
  "e": "TLS mã hoá, phát hiện sửa đổi và xác thực server qua chứng chỉ. Nó không che payload khỏi chính trình duyệt/DevTools và không thay phân quyền.",
  "s": 15
 },
 {
  "q": "`curl https://wrong.host.badssl.com` báo lỗi chứng chỉ (SEC_E_WRONG_PRINCIPAL). Nguyên nhân là gì?",
  "o": [
   "Cổng 443 trên máy chủ chưa được mở",
   "Tên miền truy cập không khớp với chứng chỉ máy chủ",
   "DNS không phân giải được tên miền này",
   "Client chưa gửi cookie đăng nhập hợp lệ"
  ],
  "a": 1,
  "e": "Client kiểm tra chứng chỉ: đúng tên miền, còn hạn, chuỗi tin cậy. Wrong principal nghĩa là tên không khớp. Lỗi DNS hay cổng đóng sẽ cho thông báo kết nối khác.",
  "s": 15
 },
 {
  "q": "NGINX có hai khối server cùng `listen 80`, `server_name` lần lượt là `app.example.com` và `docs.example.com`. NGINX chọn khối nào dựa trên gì?",
  "o": [
   "Địa chỉ IP của client",
   "Cổng nguồn của client",
   "Header Host của request",
   "Kiểu nội dung trong Content-Type"
  ],
  "a": 2,
  "e": "Với HTTP/1.1, request mang `Host: docs.example.com` và NGINX đối chiếu với server_name. Với HTTPS, SNI giúp chọn chứng chỉ khi bắt tay TLS.",
  "s": 16
 },
 {
  "q": "Cấu hình có `location /api/ { proxy_pass http://127.0.0.1:8080; }` và `location / { proxy_pass http://127.0.0.1:3000; }`. Request `GET /api/todos` đi đâu?",
  "o": [
   "Tới cổng 3000 với đường dẫn /api/todos",
   "Tới cổng 8080 với đường dẫn /todos",
   "Tới cổng 80 của chính NGINX",
   "Tới cổng 8080 với đường dẫn /api/todos"
  ],
  "a": 3,
  "e": "Location `/api/` khớp tiền tố dài hơn nên được chọn; `proxy_pass` không có phần đường dẫn nên giữ nguyên URI `/api/todos`. `location /` chỉ nhận phần còn lại.",
  "s": 16
 },
 {
  "q": "NGINX có `return 308 https://app.example.com$request_uri;`. Request `http://app.example.com/a?x=1` nhận gì?",
  "o": [
   "308 với Location: https://app.example.com/a?x=1",
   "200 với nội dung trang",
   "308 với Location: https://app.example.com/",
   "301 với Location: https://app.example.com:443/a"
  ],
  "a": 0,
  "e": "`$request_uri` giữ nguyên đường dẫn cùng query string nên URL đích là `https://app.example.com/a?x=1`. Cổng 443 là mặc định nên không cần ghi.",
  "s": 16
 }
];
