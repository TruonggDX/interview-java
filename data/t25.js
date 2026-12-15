window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t25"] = {
 "essays": [
  {
   "q": "Mặc định Spring Boot đóng gói ứng dụng dưới dạng nào và khác gì WAR?",
   "a": "Mặc định Spring Boot tạo JAR chạy được (executable) với embedded server bên trong, chỉ cần `java -jar`. WAR (Web Application Archive) được dùng để deploy lên external servlet container như Tomcat, WildFly, WebSphere; khi đó container bên ngoài cung cấp servlet container.",
   "kw": [
    [
     "jar"
    ],
    [
     "war"
    ],
    [
     "embedded"
    ],
    [
     "external",
     "bên ngoài"
    ]
   ]
  },
  {
   "q": "Các bước tạo file WAR cho ứng dụng Spring Boot?",
   "a": "1) Đổi `<packaging>war</packaging>` trong pom.xml. 2) Đánh dấu spring-boot-starter-tomcat là scope `provided` để không đóng gói Tomcat nhúng. 3) Cho class chính extends SpringBootServletInitializer và override configure(). 4) Build bằng `mvn clean package`, file WAR nằm trong target/. 5) Copy vào thư mục webapps của Tomcat và khởi động server.",
   "kw": [
    [
     "packaging"
    ],
    [
     "provided"
    ],
    [
     "springbootservletinitializer"
    ],
    [
     "configure"
    ],
    [
     "webapps"
    ]
   ]
  },
  {
   "q": "Vì sao phải đặt spring-boot-starter-tomcat là scope provided khi build WAR?",
   "a": "Để embedded Tomcat không bị đóng gói vào WAR, tránh xung đột với servlet container của external server vì container bên ngoài đã cung cấp servlet API/runtime.",
   "kw": [
    [
     "provided"
    ],
    [
     "tomcat"
    ],
    [
     "xung đột",
     "conflict",
     "không đóng gói"
    ],
    [
     "external",
     "bên ngoài"
    ]
   ]
  },
  {
   "q": "SpringBootServletInitializer dùng để làm gì?",
   "a": "Là lớp cho phép ứng dụng Spring Boot khởi động khi được deploy vào external servlet container (thay cho main()). Class chính kế thừa nó và override `configure(SpringApplicationBuilder)` để trả về `application.sources(MyApplication.class)`.",
   "kw": [
    [
     "springbootservletinitializer"
    ],
    [
     "configure"
    ],
    [
     "sources"
    ],
    [
     "servlet container",
     "external"
    ]
   ]
  },
  {
   "q": "Embedded container là gì, có ưu điểm gì và Spring Boot hỗ trợ những loại nào?",
   "a": "Embedded container là servlet container (Tomcat, Jetty, Undertow) được đóng gói bên trong ứng dụng; chỉ cần chạy một file JAR. Ưu điểm: đơn giản (không cần cài/cấu hình server riêng), portable (chạy ở đâu có JVM), phù hợp microservices vì mỗi service có server riêng, dễ scale và deploy độc lập. Mặc định là Tomcat.",
   "kw": [
    [
     "tomcat"
    ],
    [
     "jetty"
    ],
    [
     "undertow"
    ],
    [
     "jar"
    ],
    [
     "microservice"
    ]
   ]
  },
  {
   "q": "Làm thế nào để đổi embedded Tomcat sang Jetty?",
   "a": "Trong spring-boot-starter-web, thêm `<exclusion>` loại spring-boot-starter-tomcat, rồi thêm dependency spring-boot-starter-jetty.",
   "kw": [
    [
     "exclusion",
     "exclude",
     "loại bỏ"
    ],
    [
     "starter-web"
    ],
    [
     "starter-jetty",
     "jetty"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng external container thay vì embedded?",
   "a": "Khi môi trường production yêu cầu một application server cụ thể (Tomcat, WildFly, WebSphere cài sẵn), khi cần quản lý nhiều ứng dụng trên cùng một server, hoặc cần các tính năng nâng cao của enterprise application server. Cách deploy là đóng gói WAR.",
   "kw": [
    [
     "application server",
     "production"
    ],
    [
     "nhiều ứng dụng",
     "multiple"
    ],
    [
     "war"
    ]
   ]
  },
  {
   "q": "Dockerfile cơ bản cho ứng dụng Spring Boot gồm những gì và cách build/run?",
   "a": "Dockerfile dùng base image JDK (vd `FROM eclipse-temurin:17-jre-alpine` (image openjdk cũ đã deprecated)), `VOLUME /tmp`, `COPY target/myapp.jar app.jar`, `ENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]`. Build: `docker build -t myapp:latest .`; chạy: `docker run -p 8080:8080 myapp:latest`. Container dễ deploy trên Docker Swarm/Kubernetes.",
   "kw": [
    [
     "from",
     "base image",
     "openjdk",
     "temurin"
    ],
    [
     "copy"
    ],
    [
     "entrypoint"
    ],
    [
     "docker build"
    ],
    [
     "docker run",
     "-p"
    ]
   ]
  },
  {
   "q": "Graceful shutdown là gì và vì sao quan trọng?",
   "a": "Graceful shutdown đảm bảo ứng dụng tắt sạch sẽ: ngừng nhận request mới nhưng cho các request đang chạy hoàn thành, thay vì terminate đột ngột. Đặc biệt quan trọng trong môi trường container/orchestration hoặc khi ứng dụng là một phần hệ thống lớn.",
   "kw": [
    [
     "request mới",
     "new request"
    ],
    [
     "hoàn thành",
     "complete",
     "finish"
    ],
    [
     "sạch",
     "clean",
     "graceful"
    ],
    [
     "container"
    ]
   ]
  },
  {
   "q": "Cấu hình graceful shutdown bằng properties trong Spring Boot (2.3+) như thế nào?",
   "a": "Đặt `server.shutdown=graceful` và `spring.lifecycle.timeout-per-shutdown-phase=2m` (mặc định 30s). Khi nhận SIGTERM, server ngừng nhận request mới, chờ tối đa thời gian timeout để request hiện tại hoàn thành rồi mới shutdown.",
   "kw": [
    [
     "server.shutdown"
    ],
    [
     "graceful"
    ],
    [
     "timeout-per-shutdown-phase",
     "timeout"
    ],
    [
     "sigterm"
    ]
   ]
  },
  {
   "q": "Dùng Actuator để trigger shutdown như thế nào?",
   "a": "Thêm spring-boot-starter-actuator, bật `management.endpoint.shutdown.enabled=true` (từ Boot 3.4: `management.endpoint.shutdown.access=unrestricted`) và expose endpoint `management.endpoints.web.exposure.include=health,info,shutdown`, kết hợp `server.shutdown=graceful`. Sau đó gửi `curl -X POST http://localhost:8080/actuator/shutdown`.",
   "kw": [
    [
     "actuator"
    ],
    [
     "shutdown"
    ],
    [
     "post"
    ],
    [
     "expose",
     "exposure"
    ]
   ]
  },
  {
   "q": "SmartLifecycle dùng để làm gì trong graceful shutdown?",
   "a": "Một bean implement SmartLifecycle (start(), stop(), isRunning()) cho phép kiểm soát chi tiết quá trình startup/shutdown, ví dụ thực hiện cleanup logic trong stop() khi ứng dụng tắt.",
   "kw": [
    [
     "smartlifecycle"
    ],
    [
     "stop"
    ],
    [
     "cleanup",
     "dọn dẹp"
    ],
    [
     "startup",
     "start"
    ]
   ]
  },
  {
   "q": "Zero-downtime deployment là gì và có những chiến lược phổ biến nào?",
   "a": "Là deploy mà luôn có ít nhất một instance đang chạy trong suốt quá trình. Các chiến lược: Blue-Green, Rolling, Canary, Load Balancer với health checks, và graceful shutdown kết hợp readiness/liveness probes (Kubernetes).",
   "kw": [
    [
     "blue-green",
     "blue green"
    ],
    [
     "rolling"
    ],
    [
     "canary"
    ],
    [
     "health check"
    ],
    [
     "readiness",
     "liveness"
    ]
   ]
  },
  {
   "q": "Mô tả Blue-Green Deployment.",
   "a": "Duy trì hai môi trường giống hệt nhau: Blue (đang chạy) và Green (mới). Deploy phiên bản mới lên Green, test, rồi chuyển traffic từ Blue sang Green qua load balancer. Nếu có sự cố thì chuyển lại về Blue (rollback nhanh).",
   "kw": [
    [
     "blue"
    ],
    [
     "green"
    ],
    [
     "load balancer",
     "traffic"
    ],
    [
     "rollback",
     "chuyển lại"
    ]
   ]
  },
  {
   "q": "Rolling Deployment hoạt động ra sao và cấu hình trong Kubernetes thế nào?",
   "a": "Cập nhật từng instance một: shutdown instance, deploy bản mới, khởi động lại, lặp lại cho các instance còn lại; luôn còn ít nhất N-1 instance chạy. Trong Kubernetes dùng `strategy.type: RollingUpdate` với `maxUnavailable` (tối đa pod không sẵn sàng) và `maxSurge` (tối đa pod mới tạo thêm).",
   "kw": [
    [
     "từng instance",
     "one by one",
     "từng"
    ],
    [
     "rollingupdate",
     "rolling"
    ],
    [
     "maxunavailable"
    ],
    [
     "maxsurge"
    ]
   ]
  },
  {
   "q": "Canary Deployment là gì?",
   "a": "Deploy phiên bản mới cho một phần nhỏ traffic (vd 10%) trước, monitor metrics và lỗi; nếu ổn thì tăng dần lên 50% rồi 100%, nếu có vấn đề thì rollback ngay.",
   "kw": [
    [
     "canary"
    ],
    [
     "phần nhỏ",
     "10%",
     "small"
    ],
    [
     "monitor",
     "metrics"
    ],
    [
     "rollback"
    ]
   ]
  },
  {
   "q": "Phân biệt Liveness Probe và Readiness Probe trong Kubernetes.",
   "a": "Liveness probe kiểm tra container còn chạy không; nếu fail Kubernetes restart container. Readiness probe kiểm tra container sẵn sàng nhận traffic chưa; nếu fail Kubernetes không route traffic tới pod đó (nhưng không restart). Spring Boot expose /actuator/health/liveness và /actuator/health/readiness.",
   "kw": [
    [
     "liveness"
    ],
    [
     "readiness"
    ],
    [
     "restart"
    ],
    [
     "traffic"
    ],
    [
     "actuator/health",
     "health"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Mặc định, Spring Boot đóng gói ứng dụng thành định dạng nào?",
   "o": [
    "JAR với embedded server",
    "WAR để deploy lên external server",
    "EAR chứa nhiều module",
    "ZIP phải giải nén thủ công"
   ],
   "a": 0,
   "e": "Spring Boot mặc định tạo executable JAR có embedded server, chạy bằng java -jar."
  },
  {
   "q": "Để build WAR trong Maven, thay đổi nào là bắt buộc trong pom.xml?",
   "o": [
    "Đặt <packaging>jar</packaging>",
    "Đặt <packaging>war</packaging>",
    "Thêm plugin docker-maven-plugin",
    "Đặt <packaging>pom</packaging>"
   ],
   "a": 1,
   "e": "Packaging war cho Maven biết tạo file WAR thay vì JAR."
  },
  {
   "q": "Scope nào của spring-boot-starter-tomcat phù hợp khi build WAR để deploy lên Tomcat bên ngoài?",
   "o": [
    "compile",
    "runtime",
    "provided",
    "test"
   ],
   "a": 2,
   "e": "provided: dependency có lúc compile nhưng không đóng gói vì container ngoài cung cấp."
  },
  {
   "q": "Class chính cần kế thừa lớp nào để ứng dụng chạy được trong external servlet container?",
   "o": [
    "SpringApplicationBuilder",
    "WebApplicationInitializer tự viết lại toàn bộ",
    "ServletContextListener",
    "SpringBootServletInitializer"
   ],
   "a": 3,
   "e": "SpringBootServletInitializer là điểm khởi động khi deploy dạng WAR; SpringApplicationBuilder chỉ là tham số của configure()."
  },
  {
   "q": "Phương thức nào được override trong SpringBootServletInitializer?",
   "o": [
    "configure(SpringApplicationBuilder)",
    "main(String[])",
    "init(ServletConfig)",
    "run(ApplicationArguments)"
   ],
   "a": 0,
   "e": "configure() trả về application.sources(MyApplication.class)."
  },
  {
   "q": "Sau khi chạy `mvn clean package` để build WAR, file nằm ở đâu?",
   "o": [
    "Thư mục src/main/webapp",
    "Thư mục target/",
    "Thư mục webapps của Tomcat tự động",
    "Thư mục .m2/repository"
   ],
   "a": 1,
   "e": "File WAR tạo trong target/, sau đó phải copy thủ công vào webapps."
  },
  {
   "q": "Khi deploy WAR lên Tomcat bên ngoài, bạn copy file vào đâu?",
   "o": [
    "Thư mục conf của Tomcat",
    "Thư mục logs của Tomcat",
    "Thư mục webapps của Tomcat",
    "Thư mục bin của Tomcat"
   ],
   "a": 2,
   "e": "Tomcat tự deploy các WAR trong webapps."
  },
  {
   "q": "Embedded container nào là mặc định của spring-boot-starter-web?",
   "o": [
    "Jetty",
    "Undertow",
    "Netty",
    "Tomcat"
   ],
   "a": 3,
   "e": "Tomcat là mặc định; Jetty và Undertow có thể thay thế."
  },
  {
   "q": "Cách đổi embedded container từ Tomcat sang Jetty là gì?",
   "o": [
    "Exclude spring-boot-starter-tomcat khỏi starter-web và thêm spring-boot-starter-jetty",
    "Chỉ cần thêm spring-boot-starter-jetty, Tomcat tự bị gỡ",
    "Đặt server.container=jetty trong application.properties",
    "Đổi packaging sang war"
   ],
   "a": 0,
   "e": "Phải exclusion Tomcat, nếu không cả hai cùng có trên classpath và Tomcat vẫn được ưu tiên."
  },
  {
   "q": "Ưu điểm nào KHÔNG thuộc về embedded container?",
   "o": [
    "Đơn giản, không cần cài server riêng",
    "Quản lý tập trung nhiều ứng dụng trên một application server dùng chung",
    "Portable: chạy ở bất kỳ đâu có JVM",
    "Phù hợp microservices, scale độc lập"
   ],
   "a": 1,
   "e": "Quản lý nhiều app trên cùng server là lý do dùng external container."
  },
  {
   "q": "Tình huống nào nên chọn external container?",
   "o": [
    "Xây microservice nhỏ chạy trong Docker",
    "Chạy thử nhanh trên máy dev bằng java -jar",
    "Production bắt buộc dùng WebSphere cài sẵn, nhiều app chung server",
    "Cần một file chạy portable duy nhất"
   ],
   "a": 2,
   "e": "Yêu cầu app server cụ thể hoặc nhiều app trên cùng server là lý do dùng external."
  },
  {
   "q": "Trong Dockerfile ví dụ, ENTRYPOINT dùng để làm gì?",
   "o": [
    "Copy file JAR vào image",
    "Chọn base image JDK",
    "Mở port 8080 ra ngoài host",
    "Xác định lệnh chạy ứng dụng khi container khởi động"
   ],
   "a": 3,
   "e": "COPY copy file, FROM chọn base image, còn mở port là -p của docker run."
  },
  {
   "q": "Lệnh nào map port 8080 của container ra host?",
   "o": [
    "docker run -p 8080:8080 myapp:latest",
    "docker build -p 8080 myapp",
    "docker expose 8080 myapp:latest",
    "docker run --net 8080 myapp:latest"
   ],
   "a": 0,
   "e": "Tham số -p host:container của docker run."
  },
  {
   "q": "Spring Boot có thể graceful shutdown bằng properties từ phiên bản nào?",
   "o": [
    "1.5+",
    "2.3+",
    "2.0+",
    "3.0+ trở lên mới có"
   ],
   "a": 1,
   "e": "server.shutdown=graceful được hỗ trợ từ Spring Boot 2.3."
  },
  {
   "q": "Thuộc tính nào bật graceful shutdown?",
   "o": [
    "server.graceful=true",
    "spring.shutdown.mode=graceful",
    "server.shutdown=graceful",
    "management.shutdown=graceful"
   ],
   "a": 2,
   "e": "Giá trị mặc định của server.shutdown là immediate."
  },
  {
   "q": "Giá trị mặc định của spring.lifecycle.timeout-per-shutdown-phase là bao nhiêu?",
   "o": [
    "10 giây",
    "2 phút",
    "Không giới hạn",
    "30 giây"
   ],
   "a": 3,
   "e": "Mặc định 30s; ví dụ trong tài liệu đặt 2m."
  },
  {
   "q": "Khi graceful shutdown được bật và nhận SIGTERM, server làm gì?",
   "o": [
    "Ngừng nhận request mới và chờ request hiện tại hoàn thành tối đa theo timeout",
    "Hủy ngay các request đang chạy",
    "Tiếp tục nhận request mới đến hết timeout",
    "Restart lại ứng dụng"
   ],
   "a": 0,
   "e": "Graceful: dừng nhận mới, drain các request đang xử lý."
  },
  {
   "q": "Endpoint Actuator nào dùng để trigger shutdown và dùng HTTP method nào?",
   "o": [
    "GET /actuator/shutdown",
    "POST /actuator/shutdown",
    "DELETE /actuator/stop",
    "PUT /actuator/shutdown"
   ],
   "a": 1,
   "e": "Endpoint shutdown phải được enable và expose, gọi bằng POST."
  },
  {
   "q": "Để dùng được endpoint /actuator/shutdown cần cấu hình gì?",
   "o": [
    "Chỉ cần thêm dependency actuator",
    "Chỉ cần server.shutdown=graceful",
    "management.endpoint.shutdown.enabled=true và expose shutdown trong management.endpoints.web.exposure.include",
    "Đặt spring.actuator.shutdown=on"
   ],
   "a": 2,
   "e": "Endpoint shutdown mặc định không enabled và không được expose qua web."
  },
  {
   "q": "SmartLifecycle cho phép làm gì?",
   "o": [
    "Tự động scale số instance",
    "Tạo health check cho Kubernetes",
    "Thay thế hoàn toàn @PreDestroy trong mọi trường hợp",
    "Kiểm soát chi tiết startup/shutdown của bean"
   ],
   "a": 3,
   "e": "SmartLifecycle cung cấp các callback start()/stop() có thứ tự phase."
  },
  {
   "q": "Mục tiêu của zero-downtime deployment là gì?",
   "o": [
    "Luôn có ít nhất một instance đang chạy trong suốt quá trình deploy",
    "Deploy nhanh nhất có thể bất kể gián đoạn",
    "Tắt hết instance cũ rồi mới bật instance mới",
    "Chỉ deploy ngoài giờ cao điểm"
   ],
   "a": 0,
   "e": "Zero-downtime nghĩa là không gián đoạn dịch vụ."
  },
  {
   "q": "Trong Blue-Green Deployment, bước chuyển traffic thường thực hiện qua đâu?",
   "o": [
    "Database",
    "Load balancer",
    "Build tool Maven",
    "Class loader"
   ],
   "a": 1,
   "e": "Load balancer đổi target từ Blue sang Green."
  },
  {
   "q": "Ưu điểm lớn của Blue-Green so với deploy trực tiếp?",
   "o": [
    "Tốn ít tài nguyên hơn vì chỉ cần một môi trường",
    "Không cần test trước khi chuyển",
    "Rollback nhanh bằng cách chuyển traffic lại môi trường cũ",
    "Chỉ một phần nhỏ người dùng bị ảnh hưởng"
   ],
   "a": 2,
   "e": "Blue-Green cần gấp đôi môi trường nhưng rollback tức thì; phần nhỏ người dùng là Canary."
  },
  {
   "q": "Với N instance, Rolling Deployment đảm bảo điều gì?",
   "o": [
    "Tất cả N instance bị tắt cùng lúc",
    "Chỉ 1 instance chạy trong lúc deploy",
    "Mỗi instance chạy hai phiên bản song song",
    "Luôn còn ít nhất N-1 instance đang chạy"
   ],
   "a": 3,
   "e": "Cập nhật từng instance một nên luôn còn N-1 instance phục vụ."
  },
  {
   "q": "Trong Kubernetes RollingUpdate, maxUnavailable: 1 có nghĩa gì?",
   "o": [
    "Tối đa 1 pod có thể không sẵn sàng trong quá trình update",
    "Tối đa 1 pod mới được tạo thêm",
    "Chỉ 1 replica được chạy",
    "Cho phép rollback 1 lần"
   ],
   "a": 0,
   "e": "maxSurge mới là số pod mới tạo thêm."
  },
  {
   "q": "Trong Kubernetes RollingUpdate, maxSurge: 1 có nghĩa gì?",
   "o": [
    "Tối đa 1 pod bị tắt",
    "Tối đa 1 pod mới được tạo vượt quá số replicas",
    "Mỗi pod chờ 1 giây",
    "Chỉ 1 node được dùng"
   ],
   "a": 1,
   "e": "maxSurge giới hạn số pod vượt quá số replicas mong muốn."
  },
  {
   "q": "Canary Deployment khác Blue-Green ở điểm nào?",
   "o": [
    "Chuyển 100% traffic cùng lúc",
    "Không bao giờ cần monitor",
    "Cho một phần nhỏ traffic dùng phiên bản mới và tăng dần",
    "Luôn dùng hai database riêng"
   ],
   "a": 2,
   "e": "Canary tăng dần 10% -> 50% -> 100%, dựa trên metrics."
  },
  {
   "q": "Với Canary, nếu phát hiện lỗi ở 10% traffic thì làm gì?",
   "o": [
    "Tăng lên 100% để xác nhận lỗi",
    "Bỏ qua và chờ người dùng báo",
    "Tắt toàn bộ hệ thống",
    "Rollback ngay lập tức"
   ],
   "a": 3,
   "e": "Mục đích Canary là phát hiện sớm với phạm vi ảnh hưởng nhỏ."
  },
  {
   "q": "Load balancer với health check hỗ trợ zero-downtime bằng cách nào?",
   "o": [
    "Không route traffic đến instance chưa pass health check",
    "Tự động sửa lỗi ứng dụng",
    "Nhân đôi số request",
    "Lưu cache toàn bộ response"
   ],
   "a": 0,
   "e": "Instance đang deploy sẽ fail health check nên bị loại khỏi pool tới khi sẵn sàng."
  },
  {
   "q": "Endpoint Spring Boot thường được load balancer dùng để kiểm tra sức khỏe là gì?",
   "o": [
    "/actuator/shutdown",
    "/actuator/health",
    "/actuator/env",
    "/health/ping luôn có sẵn mặc định"
   ],
   "a": 1,
   "e": "Cần expose health: management.endpoints.web.exposure.include=health."
  },
  {
   "q": "Nếu Liveness probe fail, Kubernetes sẽ làm gì?",
   "o": [
    "Ngừng route traffic nhưng không restart",
    "Scale thêm pod",
    "Restart container",
    "Rollback deployment"
   ],
   "a": 2,
   "e": "Readiness fail mới là ngừng route traffic."
  },
  {
   "q": "Nếu Readiness probe fail, Kubernetes sẽ làm gì?",
   "o": [
    "Restart container ngay",
    "Xóa pod vĩnh viễn",
    "Tăng replicas",
    "Không route traffic đến pod đó"
   ],
   "a": 3,
   "e": "Readiness báo pod chưa sẵn sàng nhận traffic."
  },
  {
   "q": "Đường dẫn probe tương ứng của Spring Boot Actuator cho liveness là gì?",
   "o": [
    "/actuator/health/liveness",
    "/actuator/liveness-check",
    "/actuator/health/ready-now",
    "/liveness"
   ],
   "a": 0,
   "e": "Spring Boot hỗ trợ /actuator/health/liveness và /actuator/health/readiness."
  },
  {
   "q": "Vì sao nên kết hợp graceful shutdown với readiness probe khi rolling update?",
   "o": [
    "Để pod khởi động nhanh hơn",
    "Để pod cũ ngừng nhận traffic mới và hoàn tất request đang xử lý trước khi bị tắt",
    "Để tránh phải dùng load balancer",
    "Để tăng số replicas"
   ],
   "a": 1,
   "e": "Kết hợp nhiều kỹ thuật mới đạt zero-downtime."
  },
  {
   "q": "Đọc cấu hình: `server.shutdown=graceful` + `spring.lifecycle.timeout-per-shutdown-phase=30s`. Request mất 45 giây khi nhận SIGTERM sẽ ra sao?",
   "o": [
    "Server chờ đủ 45 giây",
    "Server từ chối shutdown",
    "Quá timeout 30s nên shutdown vẫn tiếp tục và request có thể bị cắt",
    "Request tự chuyển sang instance khác"
   ],
   "a": 2,
   "e": "Timeout là mức tối đa chờ; quá hạn thì shutdown tiếp tục."
  },
  {
   "q": "Khi rolling/canary khiến hai phiên bản ứng dụng chạy song song, cần lưu ý điều gì?",
   "o": [
    "Phải dùng cùng một JVM cho cả hai",
    "Phải tắt health check",
    "Không thể rollback",
    "Bản mới phải tương thích ngược (đặc biệt với DB schema)"
   ],
   "a": 3,
   "e": "Hai phiên bản cùng truy cập một DB nên thay đổi schema phải backward-compatible."
  },
  {
   "q": "Tại sao embedded container phù hợp với microservices?",
   "o": [
    "Mỗi service có server riêng, dễ scale và deploy độc lập",
    "Tất cả service dùng chung một Tomcat",
    "Không cần JVM",
    "Không thể scale ngang"
   ],
   "a": 0,
   "e": "Mỗi microservice tự đóng gói server, độc lập với nhau."
  },
  {
   "q": "Phát biểu nào về spring-boot-starter-tomcat với WAR là ĐÚNG?",
   "o": [
    "Phải bỏ hoàn toàn spring-boot-starter-web",
    "Đặt provided để Tomcat nhúng không vào WAR",
    "Phải đặt scope test",
    "Phải đặt scope runtime để đóng gói Tomcat"
   ],
   "a": 1,
   "e": "Các starter khác vẫn cần; chỉ Tomcat được provided."
  },
  {
   "q": "Thông tin nào đúng về Rolling Deployment so với Blue-Green?",
   "o": [
    "Cần đúng hai môi trường giống hệt nhau",
    "Luôn rollback tức thì bằng đổi traffic",
    "Không cần nhân đôi toàn bộ môi trường nhưng trong lúc update có hai phiên bản cùng chạy",
    "Chỉ áp dụng cho database"
   ],
   "a": 2,
   "e": "Rolling thay thế dần instance, nên có lúc phiên bản cũ và mới cùng tồn tại."
  },
  {
   "q": "Sau khi bật graceful shutdown, khi shutdown bắt đầu thì request mới đến server sẽ ra sao?",
   "o": [
    "Được xử lý bình thường đến khi hết timeout",
    "Được xếp hàng để xử lý sau khi restart",
    "Tự động chuyển sang Jetty",
    "Không được nhận (bị từ chối)"
   ],
   "a": 3,
   "e": "Server ngừng nhận request mới trong pha graceful shutdown."
  }
 ]
};
