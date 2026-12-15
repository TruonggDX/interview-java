window.THEORY = window.THEORY || {};
window.THEORY["t46"] = [
 {
  "h": "Load Balancing là gì và các thuật toán",
  "md": "**Load Balancer** phân phối traffic tới nhiều server backend để tăng khả năng chịu tải, tính sẵn sàng (high availability) và tránh một server bị quá tải.\n\n| Thuật toán | Cách hoạt động | Phù hợp |\n|---|---|---|\n| Round Robin | Lần lượt từng server | Đơn giản nhất, server đồng đều |\n| Weighted Round Robin | Round Robin có trọng số | Server mạnh yếu khác nhau |\n| Least Connection | Chọn server có ít kết nối đang hoạt động nhất | Request có thời gian xử lý chênh lệch |\n| IP Hash | Hash IP client để chọn server | Một client luôn tới cùng một server |\n| Resource Based | Dựa trên CPU, memory hiện tại | Tải không đều, cần số liệu realtime |\n\n> Hay bị hỏi: khi nào Least Connection tốt hơn Round Robin (request dài ngắn không đều)."
 },
 {
  "h": "Client-side Load Balancing",
  "md": "Ở mô hình client-side, **client** (ví dụ một microservice) lấy danh sách instance của service đích từ **service discovery** (Eureka, Consul) rồi tự quyết định gửi tới instance nào.\n\n**Ribbon** (Netflix) là thư viện kinh điển, nhưng đã vào **maintenance mode** và được thay bằng **Spring Cloud LoadBalancer** (Ribbon đã bị loại khỏi Spring Cloud từ bản 2020.0, dự án mới nên dùng LoadBalancer). Ribbon cho chọn rule: `RoundRobinRule`, `AvailabilityFilteringRule`, `WeightedResponseTimeRule`...\n\n```java\n@Configuration\npublic class RibbonConfig {\n    @Bean\n    public IRule ribbonRule() {\n        return new RoundRobinRule();\n    }\n}\n```\n\nƯu điểm: không cần thêm một hop trung gian, không có điểm nghẽn tập trung. Nhược điểm: logic LB nằm trong từng client, phụ thuộc ngôn ngữ/thư viện."
 },
 {
  "h": "Server-side Load Balancing với Nginx",
  "md": "Ở mô hình server-side, một load balancer chuyên dụng (**Nginx, HAProxy, AWS ELB**) đứng trước các server và phân phối traffic. Client chỉ biết địa chỉ của LB.\n\n```nginx\nupstream backend_servers {\n    # Weighted: backend1 nhận nhiều traffic hơn\n    # server backend1.example.com weight=3;\n    # server backend2.example.com weight=2;\n    ip_hash;                       # hoặc dùng thuật toán khác\n    server backend1.example.com;\n    server backend2.example.com;\n}\n\nserver {\n    listen 80;\n    location / {\n        proxy_pass http://backend_servers;\n    }\n}\n```\n\nMặc định Nginx dùng round robin; thêm `least_conn;` hoặc `ip_hash;` để đổi thuật toán. LB có thể chạy ở tầng 4 (TCP) hoặc tầng 7 (HTTP, route theo path/header)."
 },
 {
  "h": "Session Persistence",
  "md": "Khi client cần giữ session với cùng một server qua nhiều request, có các cách:\n\n- **Sticky Sessions (Session Affinity)**: LB luôn gửi request của một client tới cùng một server (ví dụ `ip_hash`, cookie affinity). Đơn giản nhưng mất session khi server chết và phân phối tải không đều (`ip_hash` còn lệch khi nhiều client cùng sau một NAT/proxy).\n- **Session Replication**: các server trong cluster chia sẻ session với nhau. Tốn băng thông, khó scale lớn.\n- **Centralized Session Storage**: lưu session ở Redis/Memcached dùng chung. Server trở nên stateless, scale dễ (phổ biến, qua Spring Session).\n- **JWT Token**: nhét thông tin session vào token gửi qua lại, server hoàn toàn **stateless**.\n\n> Hướng hiện đại: ưu tiên server stateless (Redis hoặc JWT) để LB có thể chọn bất kỳ server nào, không cần sticky."
 },
 {
  "h": "Health Checks",
  "md": "Load balancer kiểm tra định kỳ \"sức khỏe\" các backend để **chỉ gửi traffic tới server đang hoạt động**, tự loại server lỗi và đưa lại khi hồi phục.\n\nSpring Boot Actuator cung cấp sẵn `/actuator/health`; hoặc tự viết:\n\n```java\n@RestController\npublic class HealthController {\n    @GetMapping(\"/health\")\n    public ResponseEntity<String> healthCheck() {\n        if (isSystemHealthy()) {            // kiểm tra DB, service phụ thuộc...\n            return ResponseEntity.ok(\"UP\");\n        }\n        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(\"DOWN\");\n    }\n}\n```\n\nPhân biệt **liveness** (process còn sống, không thì restart) với **readiness** (sẵn sàng nhận traffic, không thì tạm bỏ khỏi LB), như trong Kubernetes. Không nên để health check quá nặng hoặc phụ thuộc quá nhiều dependency ngoài, vì một lỗi nhỏ có thể khiến cả cụm bị loại."
 }
];
