window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t57"] = {
 "essays": [
  {
   "q": "Các lệnh Docker cơ bản và công dụng?",
   "a": "docker build -t name:tag . để build image từ Dockerfile; docker run -p 8080:8080 --name x -d image để chạy container (map port, tên, chạy nền); docker ps liệt kê container đang chạy; docker logs xem log; docker exec -it container /bin/bash để vào shell.",
   "kw": [
    [
     "docker build"
    ],
    [
     "docker run"
    ],
    [
     "docker ps"
    ],
    [
     "docker logs"
    ],
    [
     "docker exec"
    ]
   ]
  },
  {
   "q": "Giải thích các lệnh trong một Dockerfile Java cơ bản.",
   "a": "FROM chọn base image (vd openjdk:11-jre-slim); WORKDIR đặt thư mục làm việc; COPY chép file JAR vào image; EXPOSE khai báo port 8080; CMD [\"java\",\"-jar\",\"app.jar\"] là lệnh chạy ứng dụng khi container start.",
   "kw": [
    [
     "from",
     "base image"
    ],
    [
     "workdir"
    ],
    [
     "copy"
    ],
    [
     "expose"
    ],
    [
     "cmd"
    ]
   ]
  },
  {
   "q": "Docker Compose là gì?",
   "a": "Là công cụ định nghĩa và chạy ứng dụng Docker đa container bằng file YAML cấu hình các service, network và volume. Ví dụ service app (build, ports, environment, depends_on) và service db (postgres, volumes).",
   "kw": [
    [
     "đa container",
     "da container",
     "multi-container",
     "multi container"
    ],
    [
     "yaml"
    ],
    [
     "service"
    ],
    [
     "volume",
     "network"
    ],
    [
     "depends_on"
    ]
   ]
  },
  {
   "q": "Các giai đoạn của CI/CD pipeline thường gồm gì?",
   "a": "Checkout code, setup môi trường (JDK), build (mvn package), chạy test, rồi deploy: build và push Docker image lên registry. Trong GitHub Actions job deploy dùng needs để chỉ chạy sau khi build-and-test thành công.",
   "kw": [
    [
     "checkout"
    ],
    [
     "build"
    ],
    [
     "test"
    ],
    [
     "push",
     "docker image",
     "registry"
    ],
    [
     "needs",
     "deploy"
    ]
   ]
  },
  {
   "q": "Docker Volumes dùng để làm gì? Named volume khác bind mount ra sao?",
   "a": "Volume lưu dữ liệu bền vững, tách biệt vòng đời container. Named volume (vd db-data) do Docker quản lý và được khuyến khích. Bind mount map thư mục host vào container (vd ./init-scripts).",
   "kw": [
    [
     "bền vững",
     "ben vung",
     "persist"
    ],
    [
     "named volume"
    ],
    [
     "bind mount"
    ],
    [
     "vòng đời",
     "vong doi",
     "lifecycle"
    ]
   ]
  },
  {
   "q": "Các loại Docker network chính?",
   "a": "Bridge (mặc định): network riêng, container cùng network giao tiếp qua tên service. Host: container chia sẻ network namespace với host. Overlay: dùng cho Docker Swarm để kết nối container trên các host khác nhau.",
   "kw": [
    [
     "bridge"
    ],
    [
     "host"
    ],
    [
     "overlay"
    ],
    [
     "swarm",
     "nhiều host",
     "nhieu host"
    ]
   ]
  },
  {
   "q": "Multi-stage build là gì và lợi ích?",
   "a": "Kỹ thuật tách môi trường build và runtime trong một Dockerfile: stage build dùng Maven + JDK để compile, stage runtime dùng JRE slim và chỉ COPY --from=build file JAR. Kết quả là image nhỏ gọn hơn vì không chứa công cụ build.",
   "kw": [
    [
     "multi-stage",
     "multi stage"
    ],
    [
     "build",
     "runtime"
    ],
    [
     "copy --from",
     "--from"
    ],
    [
     "nhỏ",
     "nho",
     "size",
     "small"
    ]
   ]
  },
  {
   "q": "Continuous Deployment cần những yếu tố nào?",
   "a": "CD tự động deploy mọi thay đổi đã qua CI lên production. Cần: automated testing toàn diện, quản lý cấu hình môi trường tự động, deployment strategies (Blue-Green, Canary), rollback procedures tự động và monitoring/alerting.",
   "kw": [
    [
     "automated test",
     "test tự động",
     "test tu dong"
    ],
    [
     "deployment strateg",
     "blue-green",
     "canary"
    ],
    [
     "rollback"
    ],
    [
     "monitoring",
     "giám sát",
     "giam sat"
    ]
   ]
  },
  {
   "q": "Các best practice bảo mật cho Docker?",
   "a": "Dùng official base images; giảm số layer để giảm bề mặt tấn công; không chạy container bằng root; quét lỗ hổng image (Trivy, Snyk); quản lý secret đúng cách (Docker Secrets, HashiCorp Vault), không hardcode vào image.",
   "kw": [
    [
     "official",
     "chính thức",
     "chinh thuc"
    ],
    [
     "root"
    ],
    [
     "trivy",
     "snyk",
     "scan",
     "quét",
     "quet"
    ],
    [
     "secret",
     "vault"
    ],
    [
     "layer"
    ]
   ]
  },
  {
   "q": "Container orchestration là gì và có những tính năng nào?",
   "a": "Là tự động hóa việc quản lý, deploy, scaling và networking của container, với công cụ như Kubernetes, Docker Swarm, Amazon ECS. Tính năng: service discovery và load balancing, auto scaling, self-healing (tự khởi động lại container lỗi), rolling updates và rollbacks.",
   "kw": [
    [
     "kubernetes",
     "swarm",
     "ecs"
    ],
    [
     "service discovery",
     "load balanc"
    ],
    [
     "scaling"
    ],
    [
     "self-healing",
     "self healing"
    ],
    [
     "rolling"
    ]
   ]
  },
  {
   "q": "Feature toggle là gì và lợi ích?",
   "a": "Feature toggle (flag) bật/tắt tính năng khi runtime không cần deploy lại. Lợi ích: tách deployment khỏi release (deploy code nhưng chưa release), canary release cho nhóm nhỏ user, A/B testing, và kill switch để tắt nhanh tính năng lỗi.",
   "kw": [
    [
     "feature toggle",
     "feature flag"
    ],
    [
     "decouple",
     "tách",
     "tach",
     "deploy"
    ],
    [
     "canary"
    ],
    [
     "kill switch"
    ],
    [
     "a/b"
    ]
   ]
  },
  {
   "q": "So sánh Blue-Green, Canary và Rolling deployment.",
   "a": "Blue-Green: hai môi trường production giống hệt, deploy vào môi trường không hoạt động rồi chuyển traffic. Canary: dần chuyển một phần nhỏ traffic sang phiên bản mới. Rolling: thay thế tuần tự từng instance cũ bằng instance mới. A/B Testing: nhiều phiên bản cho các nhóm người dùng để so sánh.",
   "kw": [
    [
     "blue-green",
     "blue green"
    ],
    [
     "canary"
    ],
    [
     "rolling"
    ],
    [
     "traffic"
    ],
    [
     "a/b"
    ]
   ]
  },
  {
   "q": "Đảm bảo chất lượng trong CI bằng những cách nào?",
   "a": "Automated testing (unit, integration, end-to-end), code quality gates với SonarQube (quality, coverage, bugs), security scanning SAST/DAST, performance testing cơ bản và static code analysis (linting, coding conventions).",
   "kw": [
    [
     "unit",
     "integration",
     "end-to-end",
     "automated test"
    ],
    [
     "sonarqube",
     "quality gate"
    ],
    [
     "sast",
     "dast",
     "security scan"
    ],
    [
     "static",
     "lint"
    ]
   ]
  },
  {
   "q": "Xử lý thay đổi DB schema trong CD thế nào?",
   "a": "Dùng công cụ migration như Flyway hoặc Liquibase: tạo script migration mới (vd V2__Add_new_column.sql), commit vào source control, CI build ứng dụng, khi app khởi động công cụ tự áp dụng các script chưa chạy. Best practice: thay đổi schema phải tương thích ngược (backward-compatible).",
   "kw": [
    [
     "flyway",
     "liquibase"
    ],
    [
     "migration"
    ],
    [
     "source control",
     "commit"
    ],
    [
     "backward",
     "tương thích ngược",
     "tuong thich nguoc"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Lệnh nào build image từ Dockerfile với tag my-java-app:1.0?",
   "o": [
    "docker build -t my-java-app:1.0 .",
    "docker run -t my-java-app:1.0 .",
    "docker create my-java-app:1.0",
    "docker image my-java-app:1.0 ."
   ],
   "a": 0,
   "e": "-t đặt tag, dấu chấm là build context."
  },
  {
   "q": "Trong docker run -p 8080:8080 --name my-app-container -d ..., cờ -d nghĩa là gì?",
   "o": [
    "Xóa container sau khi dừng",
    "Chạy container ở chế độ nền (detached)",
    "Bật chế độ debug",
    "Dùng driver overlay"
   ],
   "a": 1,
   "e": "-p map port host:container, --name đặt tên."
  },
  {
   "q": "Lệnh nào liệt kê các container đang chạy?",
   "o": [
    "docker images",
    "docker list",
    "docker ps",
    "docker inspect"
   ],
   "a": 2,
   "e": "docker ps -a hiển thị cả container đã dừng."
  },
  {
   "q": "Lệnh nào mở shell tương tác trong container đang chạy?",
   "o": [
    "docker run -it my-app-container /bin/bash",
    "docker attach --shell my-app-container",
    "docker logs -it my-app-container",
    "docker exec -it my-app-container /bin/bash"
   ],
   "a": 3,
   "e": "docker exec chạy lệnh trong container hiện có."
  },
  {
   "q": "Lệnh docker logs dùng để làm gì?",
   "o": [
    "Xem log đầu ra của container",
    "Xem lịch sử build image",
    "Xem lịch sử commit Git",
    "Xem danh sách volume"
   ],
   "a": 0,
   "e": "Hiển thị stdout/stderr của container."
  },
  {
   "q": "Chỉ thị nào trong Dockerfile xác định lệnh chạy khi container khởi động?",
   "o": [
    "EXPOSE",
    "CMD",
    "WORKDIR",
    "COPY"
   ],
   "a": 1,
   "e": "CMD [\"java\",\"-jar\",\"app.jar\"]."
  },
  {
   "q": "Chỉ thị EXPOSE 8080 có tác dụng gì?",
   "o": [
    "Tự động publish port ra host",
    "Mở port trên firewall của host",
    "Khai báo (tài liệu hóa) port ứng dụng lắng nghe",
    "Chặn các port khác"
   ],
   "a": 2,
   "e": "Vẫn cần -p hoặc ports trong compose để publish ra host."
  },
  {
   "q": "WORKDIR /app làm gì?",
   "o": [
    "Tạo volume tên app",
    "Copy thư mục app từ host",
    "Chỉ định user chạy container",
    "Đặt thư mục làm việc cho các lệnh sau trong image"
   ],
   "a": 3,
   "e": "COPY và CMD sau đó tương đối với /app."
  },
  {
   "q": "Docker Compose dùng định dạng file nào?",
   "o": [
    "YAML",
    "XML",
    "Properties",
    "JSON-LD"
   ],
   "a": 0,
   "e": "Mặc định docker-compose.yml."
  },
  {
   "q": "depends_on trong Compose đảm bảo điều gì?",
   "o": [
    "DB chắc chắn đã sẵn sàng nhận kết nối",
    "Thứ tự khởi động service (app khởi động sau db)",
    "Hai service dùng chung network namespace",
    "Service db tự động restart khi app lỗi"
   ],
   "a": 1,
   "e": "depends_on chỉ quyết định thứ tự start, không chờ service healthy."
  },
  {
   "q": "Trong Compose, app kết nối db bằng hostname nào (DB_HOST=db)?",
   "o": [
    "localhost",
    "127.0.0.1 của host",
    "Tên service db",
    "Tên image postgres:13"
   ],
   "a": 2,
   "e": "Container cùng network giao tiếp qua tên service."
  },
  {
   "q": "Trong GitHub Actions ví dụ, job deploy có needs: build-and-test nghĩa là gì?",
   "o": [
    "Hai job chạy song song",
    "Deploy chạy trước build",
    "Job build sẽ bị bỏ qua",
    "Job deploy chỉ chạy sau khi build-and-test thành công"
   ],
   "a": 3,
   "e": "needs tạo phụ thuộc giữa các job."
  },
  {
   "q": "Trong pipeline ví dụ, bước docker/build-push-action làm gì?",
   "o": [
    "Build và push Docker image lên registry",
    "Chạy unit test",
    "Cài đặt JDK 11",
    "Checkout code"
   ],
   "a": 0,
   "e": "Tags: your-docker-hub/my-app:latest."
  },
  {
   "q": "Bước actions/checkout trong CI dùng để làm gì?",
   "o": [
    "Triển khai lên production",
    "Lấy mã nguồn repository về runner",
    "Build Docker image",
    "Chạy SonarQube"
   ],
   "a": 1,
   "e": "Là bước đầu tiên của hầu hết workflow."
  },
  {
   "q": "Docker volume dùng để làm gì?",
   "o": [
    "Tăng RAM cho container",
    "Cấu hình network overlay",
    "Lưu dữ liệu bền vững tách biệt với vòng đời container",
    "Quét lỗ hổng image"
   ],
   "a": 2,
   "e": "Xóa container không làm mất dữ liệu trong volume."
  },
  {
   "q": "Phát biểu nào đúng về named volume và bind mount?",
   "o": [
    "Bind mount được Docker quản lý trong /var/lib/docker/volumes",
    "Named volume luôn map thư mục host cụ thể",
    "Cả hai đều bị xóa khi container dừng",
    "Named volume được Docker quản lý và khuyến khích, bind mount map thư mục host vào container"
   ],
   "a": 3,
   "e": "Ví dụ ./init-scripts:/docker-entrypoint-initdb.d là bind mount."
  },
  {
   "q": "Network driver mặc định của Docker là gì?",
   "o": [
    "Bridge",
    "Host",
    "Overlay",
    "None"
   ],
   "a": 0,
   "e": "Container cùng bridge network giao tiếp qua tên service."
  },
  {
   "q": "Host network mode có đặc điểm gì?",
   "o": [
    "Mỗi container có IP riêng ảo hóa hoàn toàn",
    "Container chia sẻ network namespace với host",
    "Kết nối container trên nhiều host Swarm",
    "Chặn mọi kết nối ra ngoài"
   ],
   "a": 1,
   "e": "Không cần map port."
  },
  {
   "q": "Overlay network dùng trong trường hợp nào?",
   "o": [
    "Chạy duy nhất một container trên một host",
    "Cô lập container khỏi mọi mạng",
    "Docker Swarm, kết nối container trên các host khác nhau",
    "Thay thế volume"
   ],
   "a": 2,
   "e": "Overlay trải rộng nhiều Docker host."
  },
  {
   "q": "Lợi ích chính của multi-stage build là gì?",
   "o": [
    "Build nhanh hơn gấp 10 lần luôn luôn",
    "Không cần Dockerfile",
    "Image luôn chạy bằng root",
    "Image runtime nhỏ gọn vì không chứa công cụ build"
   ],
   "a": 3,
   "e": "Chỉ copy artifact cần thiết từ stage build."
  },
  {
   "q": "COPY --from=build /app/target/*.jar app.jar có nghĩa gì?",
   "o": [
    "Copy file JAR từ stage tên build sang stage hiện tại",
    "Copy từ Docker Hub tên build",
    "Copy từ host vào stage build",
    "Xóa file JAR của stage build"
   ],
   "a": 0,
   "e": "--from tham chiếu stage đã đặt tên bằng AS."
  },
  {
   "q": "Vì sao trong stage build COPY pom.xml trước rồi RUN mvn dependency:go-offline?",
   "o": [
    "Để Maven bỏ qua test",
    "Để tận dụng layer cache cho dependency khi source thay đổi",
    "Để giảm kích thước JAR",
    "Để image chạy bằng non-root"
   ],
   "a": 1,
   "e": "Dependency chỉ tải lại khi pom.xml đổi."
  },
  {
   "q": "Continuous Deployment khác gì Continuous Delivery theo tài liệu?",
   "o": [
    "CD yêu cầu duyệt thủ công trước mỗi lần deploy",
    "CD chỉ build mà không deploy",
    "CD tự động deploy mọi thay đổi đã qua CI lên production",
    "CD chỉ chạy unit test"
   ],
   "a": 2,
   "e": "Continuous Deployment không có bước thủ công trước production."
  },
  {
   "q": "Yếu tố nào KHÔNG thuộc yêu cầu của Continuous Deployment?",
   "o": [
    "Automated Testing toàn diện",
    "Rollback procedures tự động",
    "Monitoring và cảnh báo",
    "Deploy thủ công qua FTP vào server"
   ],
   "a": 3,
   "e": "CD yêu cầu tự động hóa."
  },
  {
   "q": "Best practice bảo mật Docker nào đúng?",
   "o": [
    "Không chạy container bằng root",
    "Luôn chạy bằng root cho tiện",
    "Hardcode password vào Dockerfile",
    "Dùng image từ nguồn không rõ ràng cho nhanh"
   ],
   "a": 0,
   "e": "Dùng user non-root, quét image bằng Trivy/Snyk, quản lý secret bằng Docker Secrets/Vault."
  },
  {
   "q": "Công cụ nào quét lỗ hổng image Docker?",
   "o": [
    "Flyway",
    "Trivy hoặc Snyk",
    "Liquibase",
    "SonarLint"
   ],
   "a": 1,
   "e": "Flyway/Liquibase là migration DB."
  },
  {
   "q": "Vì sao nên giảm số layer của image theo tài liệu?",
   "o": [
    "Tăng số lượng port mở",
    "Cho phép chạy bằng root",
    "Giảm bề mặt tấn công",
    "Tăng kích thước image"
   ],
   "a": 2,
   "e": "Ít layer và ít thành phần thì ít lỗ hổng tiềm ẩn."
  },
  {
   "q": "Tính năng self-healing của orchestration là gì?",
   "o": [
    "Tự viết lại code ứng dụng",
    "Tự xóa log cũ",
    "Tự mã hóa image",
    "Tự động khởi động lại container bị lỗi"
   ],
   "a": 3,
   "e": "Kubernetes, Swarm, ECS đều hỗ trợ."
  },
  {
   "q": "Công cụ nào KHÔNG phải container orchestration?",
   "o": [
    "Flyway",
    "Kubernetes",
    "Docker Swarm",
    "Amazon ECS"
   ],
   "a": 0,
   "e": "Flyway là công cụ DB migration."
  },
  {
   "q": "Feature toggle giúp 'decouple deployment from release' nghĩa là gì?",
   "o": [
    "Không cần deploy code nữa",
    "Deploy code mới nhưng chưa release tính năng cho người dùng",
    "Release trước rồi mới deploy",
    "Deploy và release luôn xảy ra cùng lúc"
   ],
   "a": 1,
   "e": "Bật flag lúc runtime là thời điểm release."
  },
  {
   "q": "Kill Switch trong feature toggles dùng để làm gì?",
   "o": [
    "Xóa toàn bộ database",
    "Dừng toàn bộ container",
    "Nhanh chóng tắt tính năng bị lỗi mà không cần deploy lại",
    "Rollback schema"
   ],
   "a": 2,
   "e": "Giảm thời gian khắc phục sự cố."
  },
  {
   "q": "Blue-Green deployment hoạt động thế nào?",
   "o": [
    "Chuyển 5% traffic sang phiên bản mới",
    "Thay từng instance tuần tự",
    "Deploy cùng lúc lên một môi trường duy nhất",
    "Deploy vào môi trường không hoạt động rồi chuyển traffic sang"
   ],
   "a": 3,
   "e": "Rollback nhanh bằng cách chuyển traffic về môi trường cũ."
  },
  {
   "q": "Chiến lược nào dần dần chuyển một phần nhỏ traffic sang phiên bản mới?",
   "o": [
    "Canary",
    "Blue-Green",
    "Big Bang",
    "Recreate"
   ],
   "a": 0,
   "e": "Quan sát chỉ số rồi tăng dần tỉ lệ."
  },
  {
   "q": "Rolling deployment hoạt động thế nào?",
   "o": [
    "Chuyển toàn bộ traffic một lần sang môi trường mới",
    "Thay thế các instance cũ bằng instance mới một cách tuần tự",
    "Chạy hai phiên bản cho hai nhóm người dùng để so sánh",
    "Dừng toàn bộ hệ thống rồi triển khai"
   ],
   "a": 1,
   "e": "Không cần môi trường nhân đôi như Blue-Green."
  },
  {
   "q": "SonarQube trong CI dùng để làm gì?",
   "o": [
    "Build Docker image",
    "Quản lý secret",
    "Kiểm tra code quality, coverage, bugs (quality gate)",
    "Chạy migration DB"
   ],
   "a": 2,
   "e": "Quality gate có thể làm fail pipeline."
  },
  {
   "q": "SAST và DAST khác nhau thế nào?",
   "o": [
    "SAST kiểm thử động, DAST phân tích tĩnh",
    "Cả hai đều chỉ quét image",
    "SAST dành cho DB, DAST dành cho UI",
    "SAST phân tích tĩnh mã nguồn, DAST kiểm thử ứng dụng đang chạy"
   ],
   "a": 3,
   "e": "Static vs Dynamic Application Security Testing."
  },
  {
   "q": "Công cụ nào dùng cho DB migration trong CD?",
   "o": [
    "Flyway hoặc Liquibase",
    "Trivy",
    "SonarQube",
    "Prometheus"
   ],
   "a": 0,
   "e": "Script ví dụ V2__Add_new_column.sql."
  },
  {
   "q": "Flyway/Liquibase áp dụng migration khi nào theo tài liệu?",
   "o": [
    "Chỉ khi DBA chạy thủ công",
    "Khi ứng dụng khởi động, tự động chạy các script chưa được áp dụng",
    "Khi build Docker image",
    "Mỗi lần có request đầu tiên"
   ],
   "a": 1,
   "e": "Flyway theo dõi phiên bản đã áp dụng trong bảng lịch sử."
  },
  {
   "q": "Best practice nào cho thay đổi schema trong CD?",
   "o": [
    "Xóa cột cũ ngay trong cùng release",
    "Sửa trực tiếp trên production",
    "Thay đổi phải tương thích ngược (backward-compatible)",
    "Không dùng version cho script"
   ],
   "a": 2,
   "e": "Cho phép phiên bản app cũ/mới cùng chạy khi rolling/canary."
  }
 ]
};
