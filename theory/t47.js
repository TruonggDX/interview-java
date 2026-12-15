window.THEORY = window.THEORY || {};
window.THEORY["t47"] = [
 {
  "h": "Mục đích của API Gateway",
  "md": "**API Gateway** là điểm vào duy nhất (single entry point) cho mọi request của client, đứng giữa client và các microservice.\n\nChức năng chính:\n\n- **Request Routing**: định tuyến request tới service phù hợp.\n- **Authentication & Authorization** tập trung.\n- **Rate Limiting & Throttling**.\n- **Request/Response Transformation**: đổi cấu trúc request/response.\n- **Load Balancing** giữa các instance.\n- **Caching** response thường dùng.\n- **Circuit Breaking**: chặn lỗi lan truyền.\n- **Logging & Monitoring** tập trung.\n\nLợi ích: client không cần biết chi tiết nhiều service, các mối quan tâm chung (cross-cutting) được làm một lần. Nhược điểm: có thể thành **single point of failure** hoặc nút cổ chai nếu không scale/HA, và nếu nhét business logic vào sẽ thành \"mini monolith\"."
 },
 {
  "h": "Versioning tại API Gateway",
  "md": "Gateway có thể route theo phiên bản API:\n\n- **URL Versioning**: `.../v1/resource` (phổ biến nhất); gateway route `/v1/*` tới service phiên bản 1.\n- **Header-based**: dựa vào custom header như `X-API-Version: 1`.\n- **Content Negotiation**: dựa vào header `Accept`, ví dụ `application/vnd.company.app-v1+json`.\n\nNhờ vậy nhiều phiên bản service chạy song song, client cũ không bị phá khi ra phiên bản mới; gateway cũng có thể rewrite path hoặc chuyển đổi request giữa các phiên bản."
 },
 {
  "h": "Bảo mật tại API Gateway",
  "md": "Gateway là tuyến phòng thủ đầu tiên:\n\n- **Authentication**: OAuth2/OIDC, JWT, API Keys.\n- **Rate Limiting/Throttling**: chống DoS và lạm dụng.\n- **Input Validation**: kiểm tra và làm sạch dữ liệu đầu vào.\n- **TLS/SSL**: mã hóa traffic (thường kết thúc TLS ở gateway).\n- **IP Whitelisting/Blacklisting**.\n- **WAF Integration**.\n\n> Lưu ý: dù gateway đã xác thực, microservice vẫn nên thực hiện phân quyền chi tiết (fine-grained) và không nên mở trực tiếp ra internet (defense in depth)."
 },
 {
  "h": "Xử lý lỗi của downstream services",
  "md": "Gateway phải chịu được khi service phía sau lỗi hoặc chậm:\n\n- **Circuit Breaker** (Resilience4j, Hystrix): tự ngắt kết nối tới service lỗi. Hystrix đã ngừng phát triển (maintenance), dự án mới dùng Resilience4j.\n- **Timeouts**: giới hạn thời gian chờ mỗi request.\n- **Fallbacks**: trả response mặc định hoặc từ cache khi service lỗi.\n- **Retries**: thử lại kèm backoff policy (chỉ với thao tác idempotent).\n- **Bulkhead**: cô lập tài nguyên để lỗi một service không ảnh hưởng service khác.\n\nKết hợp đúng thứ tự: timeout giới hạn thời gian chờ, retry xử lý lỗi thoáng qua, circuit breaker ngăn dội thêm tải vào service đang hỏng, fallback cho trải nghiệm tốt khi mọi thứ thất bại."
 },
 {
  "h": "So sánh AWS API Gateway, Spring Cloud Gateway và Netflix Zuul",
  "md": "| Tiêu chí | AWS API Gateway | Spring Cloud Gateway | Netflix Zuul 1 |\n|---|---|---|---|\n| Mô hình | Managed service, serverless | Non-blocking, reactive (Netty/WebFlux) | Blocking, synchronous (Servlet) |\n| Tích hợp | Sâu với hệ sinh thái AWS (Lambda, IAM, Cognito) | Tốt với Spring ecosystem | Netflix OSS |\n| Tình trạng | Được phát triển, hỗ trợ tích cực | Lựa chọn hiện đại cho Spring | Đã vào maintenance mode |\n\nLưu ý: Spring Cloud Gateway mặc định là reactive (WebFlux); các bản mới còn có biến thể Gateway Server MVC chạy trên Servlet.\n\nChọn: chạy trên AWS và muốn không vận hành hạ tầng thì AWS API Gateway; hệ Spring tự quản lý thì Spring Cloud Gateway; dự án mới không nên dùng Zuul 1 (mô hình blocking, mỗi request chiếm một thread)."
 },
 {
  "h": "Luồng Authentication/Authorization qua Gateway",
  "md": "1. Client gửi request kèm credentials (ví dụ JWT trong header `Authorization`) tới gateway.\n2. Gateway **xác thực token** (chữ ký, thời hạn, issuer...). Không hợp lệ thì từ chối ngay (401).\n3. Nếu hợp lệ, gateway trích xuất thông tin (`userId`, `roles`) và thêm vào header của request trước khi chuyển tiếp.\n4. Gateway **route** request tới microservice tương ứng.\n5. Microservice tin thông tin đã được gateway xác thực (ví dụ `X-User-Id`, `X-User-Roles`) và thực hiện **phân quyền chi tiết** nếu cần.\n\nMô hình này giúp xác thực làm một lần ở rìa, service bên trong không phải lặp lại logic parse token.\n\n> Lưu ý bảo mật: microservice chỉ được tin các header này khi traffic chắc chắn đi qua gateway (mạng nội bộ/mTLS), và gateway phải xóa các header `X-User-*` do client tự gửi để tránh giả mạo."
 }
];
