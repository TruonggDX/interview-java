window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t46"] = {
 "essays": [
  {
   "q": "Nêu các thuật toán Load Balancing phổ biến.",
   "a": "Round Robin: phân phối lần lượt, đơn giản nhất. Least Connection: chuyển tới server có ít kết nối đang hoạt động nhất, hữu ích khi thời gian xử lý khác nhau. IP Hash: hash địa chỉ IP client để luôn tới cùng một server. Weighted Round Robin: round robin có trọng số, server mạnh nhận nhiều hơn. Resource Based: dựa trên tài nguyên hiện tại (CPU, memory).",
   "kw": [
    [
     "round robin"
    ],
    [
     "least connection",
     "ít kết nối",
     "it ket noi"
    ],
    [
     "ip hash"
    ],
    [
     "weighted",
     "trọng số",
     "trong so"
    ],
    [
     "resource",
     "cpu"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng Least Connection thay vì Round Robin?",
   "a": "Khi các request có thời gian xử lý khác nhau nhiều: Round Robin chia đều số lượng request nhưng có thể dồn nhiều request nặng vào một server, trong khi Least Connection gửi tới server đang có ít kết nối hoạt động nhất nên cân bằng tải thực tế tốt hơn.",
   "kw": [
    [
     "least connection"
    ],
    [
     "round robin"
    ],
    [
     "thời gian xử lý",
     "thoi gian xu ly",
     "processing time",
     "khác nhau",
     "khac nhau"
    ],
    [
     "kết nối",
     "ket noi",
     "connection"
    ]
   ]
  },
  {
   "q": "Weighted Round Robin hoạt động thế nào? Cho ví dụ với Nginx.",
   "a": "Giống Round Robin nhưng mỗi server có trọng số, server mạnh hơn nhận nhiều request hơn. Trong Nginx dùng tham số weight: server backend1 weight=3; backend2 weight=2; backend3; (mặc định 1) thì chia traffic xấp xỉ 3/6, 2/6, 1/6.",
   "kw": [
    [
     "weight",
     "trọng số",
     "trong so"
    ],
    [
     "round robin"
    ],
    [
     "server mạnh",
     "server manh",
     "mạnh hơn",
     "manh hon",
     "powerful"
    ],
    [
     "nginx",
     "upstream"
    ]
   ]
  },
  {
   "q": "Client-side load balancing là gì? Ribbon và Spring Cloud LoadBalancer?",
   "a": "Client (vd microservice) lấy danh sách instance của service khác từ service discovery (Eureka) và tự quyết định gửi request đến instance nào. Ribbon là thư viện client-side load balancing nhưng đã vào maintenance mode, được thay bằng Spring Cloud LoadBalancer. Ribbon cho cấu hình rule như RoundRobinRule, AvailabilityFilteringRule, WeightedResponseTimeRule qua IRule.",
   "kw": [
    [
     "client-side",
     "phía client",
     "phia client",
     "client"
    ],
    [
     "eureka",
     "service discovery"
    ],
    [
     "ribbon"
    ],
    [
     "spring cloud loadbalancer",
     "loadbalancer"
    ],
    [
     "maintenance"
    ]
   ]
  },
  {
   "q": "Server-side load balancing là gì? Cấu hình Nginx upstream ra sao?",
   "a": "Một load balancer (Nginx, HAProxy, AWS ELB) đứng trước các server backend và phân phối traffic. Trong Nginx khai báo upstream backend_servers { server backend1...; server backend2...; } (có thể thêm ip_hash hoặc weight) và dùng proxy_pass http://backend_servers trong location để chuyển request đến nhóm server.",
   "kw": [
    [
     "nginx",
     "haproxy",
     "elb"
    ],
    [
     "upstream"
    ],
    [
     "proxy_pass",
     "proxy pass"
    ],
    [
     "ip_hash",
     "weight"
    ]
   ]
  },
  {
   "q": "Các cách xử lý session persistence khi load balancing?",
   "a": "Sticky Sessions (Session Affinity): cùng client luôn tới cùng server (vd ip_hash). Session Replication: các server trong cluster chia sẻ session. Centralized Session Storage: lưu session ở kho tập trung như Redis/Memcached. JWT Tokens: lưu thông tin trong token, hệ thống stateless.",
   "kw": [
    [
     "sticky",
     "affinity"
    ],
    [
     "replication",
     "sao chép",
     "sao chep"
    ],
    [
     "redis",
     "memcached",
     "centralized",
     "tập trung",
     "tap trung"
    ],
    [
     "jwt",
     "stateless"
    ]
   ]
  },
  {
   "q": "Health Check trong load balancing là gì và cài đặt thế nào?",
   "a": "Load balancer định kỳ kiểm tra sức khỏe các server backend để chỉ gửi traffic tới server đang hoạt động tốt. Backend cung cấp endpoint như /actuator/health (Spring Boot Actuator) hoặc /health tự viết, kiểm tra dependency (DB, external services) và trả về 200 UP hoặc 503 SERVICE_UNAVAILABLE DOWN khi không khỏe.",
   "kw": [
    [
     "health"
    ],
    [
     "định kỳ",
     "dinh ky",
     "periodic"
    ],
    [
     "actuator",
     "/health"
    ],
    [
     "503",
     "service_unavailable",
     "down"
    ],
    [
     "200",
     "up"
    ]
   ]
  },
  {
   "q": "So sánh Sticky Sessions và Centralized Session Storage.",
   "a": "Sticky Sessions đơn giản nhưng gắn client với một server: server chết thì mất session và tải có thể lệch. Centralized Session Storage (Redis) cho phép mọi server truy cập cùng session nên server stateless, dễ scale và failover, nhưng cần thêm hạ tầng và có độ trễ mạng. JWT cũng giúp stateless mà không cần kho session.",
   "kw": [
    [
     "sticky"
    ],
    [
     "redis",
     "centralized",
     "tập trung",
     "tap trung"
    ],
    [
     "stateless"
    ],
    [
     "scale",
     "failover",
     "mất session",
     "mat session"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Thuật toán Round Robin phân phối request thế nào?",
   "o": [
    "Lần lượt đến từng server",
    "Dựa trên hash IP client",
    "Đến server ít kết nối nhất",
    "Dựa trên CPU hiện tại"
   ],
   "a": 0,
   "e": "Round Robin xoay vòng, đơn giản nhất."
  },
  {
   "q": "Least Connection chuyển request đến đâu?",
   "o": [
    "Server đầu danh sách",
    "Server có ít kết nối đang hoạt động nhất",
    "Server có trọng số lớn nhất",
    "Server gần client nhất"
   ],
   "a": 1,
   "e": "Hữu ích khi thời gian xử lý khác nhau."
  },
  {
   "q": "IP Hash đảm bảo điều gì?",
   "o": [
    "Mọi server nhận số request bằng nhau",
    "Server ít tải nhất luôn được chọn",
    "Một client luôn được điều hướng đến cùng một server",
    "Request được gửi tới mọi server"
   ],
   "a": 2,
   "e": "Hash IP client xác định server."
  },
  {
   "q": "Weighted Round Robin khác Round Robin ở điểm nào?",
   "o": [
    "Server được chọn ngẫu nhiên",
    "Dùng hash IP",
    "Chỉ dùng cho server ít kết nối",
    "Mỗi server có trọng số, server mạnh nhận nhiều request hơn"
   ],
   "a": 3,
   "e": "Trọng số phản ánh năng lực server."
  },
  {
   "q": "Resource Based dựa trên tiêu chí nào?",
   "o": [
    "Địa chỉ IP client",
    "Tài nguyên hiện tại của server như CPU, memory",
    "Thứ tự đăng ký",
    "Số lần gọi trước đó"
   ],
   "a": 1,
   "e": "Chọn server dựa trên tải thực tế."
  },
  {
   "q": "Khi request có thời gian xử lý chênh lệch lớn, thuật toán nào phù hợp?",
   "o": [
    "Round Robin",
    "IP Hash",
    "Least Connection",
    "Random cố định"
   ],
   "a": 2,
   "e": "Round Robin có thể dồn request nặng vào một server."
  },
  {
   "q": "Cần client luôn tới cùng server mà không dùng cookie, chọn?",
   "o": [
    "Round Robin",
    "Least Connection",
    "Weighted Round Robin",
    "IP Hash"
   ],
   "a": 3,
   "e": "IP Hash là cách đơn giản cho sticky theo IP."
  },
  {
   "q": "Ribbon hiện ở trạng thái nào?",
   "o": [
    "Maintenance mode, được thay bằng Spring Cloud LoadBalancer",
    "Đang phát triển mạnh",
    "Đã tích hợp vào Nginx",
    "Chỉ dùng cho server-side"
   ],
   "a": 0,
   "e": "Spring Cloud LoadBalancer là lựa chọn hiện đại."
  },
  {
   "q": "Ribbon là loại load balancing nào?",
   "o": [
    "Server-side load balancing",
    "DNS load balancing",
    "Client-side load balancing",
    "Hardware load balancing"
   ],
   "a": 2,
   "e": "Client tự chọn instance từ danh sách."
  },
  {
   "q": "Client-side load balancing lấy danh sách instance từ đâu?",
   "o": [
    "File cấu hình nginx.conf",
    "Database quan hệ",
    "Header HTTP",
    "Service discovery như Eureka"
   ],
   "a": 3,
   "e": "Client gọi Eureka để biết các instance."
  },
  {
   "q": "Trong cấu hình Ribbon, IRule dùng để làm gì?",
   "o": [
    "Chọn rule/chiến lược chọn instance (RoundRobinRule, ...)",
    "Cấu hình timeout",
    "Mã hóa kết nối",
    "Khai báo route"
   ],
   "a": 0,
   "e": "IRule định nghĩa thuật toán chọn server."
  },
  {
   "q": "Rule nào là của Ribbon?",
   "o": [
    "IpHashRule",
    "WeightedResponseTimeRule",
    "LeastConnRule",
    "ResourceRule"
   ],
   "a": 1,
   "e": "Ribbon có RoundRobinRule, AvailabilityFilteringRule, WeightedResponseTimeRule."
  },
  {
   "q": "Nginx, HAProxy, AWS ELB là ví dụ của loại nào?",
   "o": [
    "Client-side load balancer",
    "Service registry",
    "API client",
    "Server-side load balancer"
   ],
   "a": 3,
   "e": "Đứng trước các server và phân phối traffic."
  },
  {
   "q": "Trong Nginx, block upstream dùng để làm gì?",
   "o": [
    "Khai báo nhóm server backend",
    "Cấu hình cổng listen",
    "Khai báo chứng chỉ TLS",
    "Định nghĩa log format"
   ],
   "a": 0,
   "e": "Upstream là nhóm server để proxy_pass."
  },
  {
   "q": "Lệnh nào chuyển request đến nhóm server đã khai báo?",
   "o": [
    "listen 80;",
    "proxy_pass http://backend_servers;",
    "ip_hash;",
    "server_name backend;"
   ],
   "a": 1,
   "e": "proxy_pass trỏ tới upstream."
  },
  {
   "q": "Chỉ thị ip_hash; trong upstream thực hiện gì?",
   "o": [
    "Tăng trọng số",
    "Tắt health check",
    "Dùng thuật toán IP Hash cho nhóm server",
    "Bật SSL"
   ],
   "a": 2,
   "e": "ip_hash chọn server dựa trên IP client."
  },
  {
   "q": "Với weight=3, weight=2 và server mặc định, tổng tỉ lệ traffic cho server đầu là?",
   "o": [
    "3/6",
    "3/5",
    "1/3",
    "1/2"
   ],
   "a": 0,
   "e": "Tổng trọng số 3+2+1 = 6; server mặc định có weight=1."
  },
  {
   "q": "Sticky Sessions còn gọi là gì?",
   "o": [
    "Session Replication",
    "Session Affinity",
    "Session Pooling",
    "Session Sharding"
   ],
   "a": 1,
   "e": "Các request cùng client tới cùng server."
  },
  {
   "q": "Session Replication nghĩa là gì?",
   "o": [
    "Mỗi client có server riêng",
    "Session được lưu trong cookie",
    "Các server trong cluster chia sẻ thông tin session với nhau",
    "Session xóa sau mỗi request"
   ],
   "a": 2,
   "e": "Mỗi server có bản sao session."
  },
  {
   "q": "Kho lưu session tập trung thường dùng gì?",
   "o": [
    "Nginx",
    "Eureka",
    "Hikari",
    "Redis hoặc Memcached"
   ],
   "a": 3,
   "e": "Mọi server cùng truy cập kho này."
  },
  {
   "q": "Giải pháp nào làm hệ thống stateless bằng cách lưu thông tin trong token?",
   "o": [
    "Sticky Sessions",
    "JWT Tokens",
    "Session Replication",
    "IP Hash"
   ],
   "a": 1,
   "e": "Token chứa thông tin gửi qua lại."
  },
  {
   "q": "Nhược điểm chính của Sticky Sessions?",
   "o": [
    "Không dùng được với Nginx",
    "Làm mọi request đi qua Redis",
    "Server chết thì mất session của các client gắn với nó",
    "Bắt buộc dùng JWT"
   ],
   "a": 2,
   "e": "Client bị gắn với một server."
  },
  {
   "q": "Mục đích của health check?",
   "o": [
    "Mã hóa traffic",
    "Thêm trọng số",
    "Giảm số kết nối",
    "Chỉ gửi traffic tới server hoạt động tốt"
   ],
   "a": 3,
   "e": "Load balancer kiểm tra định kỳ."
  },
  {
   "q": "Endpoint Actuator cho health check là gì?",
   "o": [
    "/actuator/health",
    "/actuator/metrics",
    "/actuator/env",
    "/actuator/beans"
   ],
   "a": 0,
   "e": "Spring Boot Actuator cung cấp /actuator/health."
  },
  {
   "q": "Khi isSystemHealthy() trả về false, HealthController ví dụ trả về?",
   "o": [
    "HTTP 200 UP",
    "HTTP 404",
    "HTTP 503 SERVICE_UNAVAILABLE với body DOWN",
    "HTTP 500 không body"
   ],
   "a": 2,
   "e": "ResponseEntity.status(SERVICE_UNAVAILABLE).body(\"DOWN\")."
  },
  {
   "q": "Theo ví dụ, health check phản ánh khả năng phục vụ thật bằng cách kiểm tra gì?",
   "o": [
    "Chỉ kiểm tra process còn chạy",
    "Chỉ kiểm tra CPU",
    "Chỉ ping client",
    "Các dependency như DB và external services"
   ],
   "a": 3,
   "e": "Kiểm tra dependency quan trọng (DB, external services) phản ánh khả năng phục vụ thật; tuy nhiên không nên để health check quá nặng."
  }
 ]
};
