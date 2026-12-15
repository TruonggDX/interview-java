window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t11"] = {
 "essays": [
  {
   "q": "Có những thư viện chính nào để gửi mail trong Java?",
   "a": "Hai lựa chọn chính: JavaMail API (Jakarta Mail) là API chuẩn để gửi/nhận email, hỗ trợ SMTP, POP3, IMAP; và Spring Boot Mail là abstraction layer trên JavaMail, tích hợp sẵn trong Spring Boot (spring-boot-starter-mail), đơn giản hóa cấu hình và gửi mail.",
   "kw": [
    [
     "javamail",
     "jakarta mail"
    ],
    [
     "spring boot mail",
     "spring-boot-starter-mail",
     "starter-mail"
    ],
    [
     "smtp"
    ],
    [
     "abstraction"
    ]
   ]
  },
  {
   "q": "Các bước gửi email bằng JavaMail API?",
   "a": "Tạo Properties cấu hình SMTP (mail.smtp.auth, starttls.enable, host, port 587), tạo Session với Authenticator cung cấp user/password, tạo MimeMessage (setFrom, setRecipients, setSubject, setText) rồi gọi Transport.send(message).",
   "kw": [
    [
     "properties",
     "mail.smtp"
    ],
    [
     "session",
     "authenticator"
    ],
    [
     "mimemessage",
     "message"
    ],
    [
     "transport.send",
     "transport"
    ]
   ]
  },
  {
   "q": "Gửi email trong Spring Boot cần cấu hình và code thế nào?",
   "a": "Thêm spring-boot-starter-mail, khai báo spring.mail.host/port/username/password và properties mail.smtp.auth, starttls.enable trong application.properties. Trong service inject JavaMailSender, tạo SimpleMailMessage (setTo, setSubject, setText) và gọi mailSender.send(message).",
   "kw": [
    [
     "spring-boot-starter-mail",
     "starter"
    ],
    [
     "application.properties",
     "spring.mail"
    ],
    [
     "javamailsender"
    ],
    [
     "simplemailmessage"
    ]
   ]
  },
  {
   "q": "Kiến trúc tổng quan để gửi hàng triệu email là gì?",
   "a": "Ứng dụng đẩy email job vào message queue (RabbitMQ, Kafka, SQS); nhiều worker service scale ngang lấy job, tạo và gửi mail qua SMTP hoặc Email Service Provider (SendGrid, SES); database lưu trạng thái để retry; kèm phân loại, rate limiting và monitoring.",
   "kw": [
    [
     "message queue",
     "queue",
     "hàng đợi"
    ],
    [
     "worker"
    ],
    [
     "esp",
     "email service provider",
     "sendgrid",
     "ses"
    ],
    [
     "database",
     "trạng thái"
    ],
    [
     "rate limit",
     "throttl"
    ]
   ]
  },
  {
   "q": "Vì sao dùng Message Queue khi gửi số lượng email lớn?",
   "a": "Tách việc tạo email khỏi việc gửi email: ứng dụng chính chỉ đẩy job vào queue nên không bị block và xử lý được các request khác. Các worker xử lý bất đồng bộ phía sau.",
   "kw": [
    [
     "tách",
     "decouple"
    ],
    [
     "không bị block",
     "block",
     "bất đồng bộ",
     "async"
    ],
    [
     "job"
    ],
    [
     "queue"
    ]
   ]
  },
  {
   "q": "Worker Services có vai trò gì?",
   "a": "Là nhiều service (scale horizontally) lắng nghe queue; mỗi worker lấy một job, tạo email rồi gửi qua SMTP server hoặc dịch vụ email bên thứ ba. Có thể là Spring Boot app với @RabbitListener hoặc Kafka Consumer.",
   "kw": [
    [
     "worker"
    ],
    [
     "scale",
     "horizontal"
    ],
    [
     "lấy job",
     "consumer",
     "listener",
     "lắng nghe"
    ],
    [
     "smtp",
     "bên thứ ba",
     "esp"
    ]
   ]
  },
  {
   "q": "Vì sao nên dùng Email Service Provider (ESP) thay vì gửi trực tiếp qua SMTP?",
   "a": "ESP như SendGrid, Amazon SES, Mailgun xử lý được khối lượng lớn, quản lý blacklist/bounce/spam complaints, cung cấp analytics (open rate, click) và đảm bảo deliverability tốt hơn.",
   "kw": [
    [
     "khối lượng lớn",
     "volume",
     "scale"
    ],
    [
     "bounce",
     "blacklist",
     "spam"
    ],
    [
     "analytics"
    ],
    [
     "deliverability"
    ]
   ]
  },
  {
   "q": "Database dùng để làm gì trong hệ thống gửi email?",
   "a": "Lưu thông tin từng email: người nhận, trạng thái (pending, sent, failed, bounced), thời gian gửi, lý do thất bại. Nhờ đó theo dõi được và retry các email thất bại. Có thể dùng PostgreSQL, MySQL.",
   "kw": [
    [
     "trạng thái",
     "status"
    ],
    [
     "pending",
     "sent",
     "failed",
     "bounced"
    ],
    [
     "retry"
    ],
    [
     "lý do thất bại",
     "thời gian",
     "người nhận"
    ]
   ]
  },
  {
   "q": "Phân loại email (segmentation) theo những tiêu chí nào?",
   "a": "Theo loại: transactional (xác nhận đơn, reset password) và marketing (newsletter, promotion); theo độ ưu tiên: cao (OTP, reset password) và thấp (newsletter); theo người nhận (demographics, behavior, preferences). Dùng queue khác nhau hoặc topic/partition khác nhau trong Kafka cho từng loại.",
   "kw": [
    [
     "transactional",
     "marketing"
    ],
    [
     "độ ưu tiên",
     "priority"
    ],
    [
     "người nhận",
     "demographic",
     "behavior"
    ],
    [
     "queue",
     "topic",
     "partition"
    ]
   ]
  },
  {
   "q": "Rate limiting và monitoring trong hệ thống gửi email được thực hiện thế nào?",
   "a": "Rate limiting/throttling giới hạn số email mỗi giây/phút để không bị SMTP server hoặc ESP block, dùng thuật toán Token Bucket hoặc Leaky Bucket. Monitoring theo dõi số mail thành công/thất bại, thời gian xử lý, kích thước queue và cảnh báo khi bất thường, dùng Prometheus + Grafana, ELK.",
   "kw": [
    [
     "rate limit",
     "throttl"
    ],
    [
     "token bucket",
     "leaky bucket"
    ],
    [
     "monitor"
    ],
    [
     "alert",
     "cảnh báo"
    ],
    [
     "prometheus",
     "grafana",
     "elk"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "JavaMail API (Jakarta Mail) hỗ trợ những giao thức nào?",
   "o": [
    "FTP, SSH, Telnet",
    "SMTP, POP3, IMAP",
    "HTTP, HTTPS, WebSocket",
    "gRPC, AMQP, MQTT"
   ],
   "a": 1,
   "e": "JavaMail dùng để gửi và nhận email qua SMTP, POP3, IMAP."
  },
  {
   "q": "Spring Boot Mail là gì?",
   "o": [
    "Một giao thức email mới",
    "Một message broker",
    "Abstraction layer trên JavaMail, tích hợp sẵn trong Spring Boot",
    "Một Email Service Provider"
   ],
   "a": 2,
   "e": "Nó đơn giản hóa cấu hình và gửi email trên nền JavaMail."
  },
  {
   "q": "Starter dependency để gửi mail trong Spring Boot là gì?",
   "o": [
    "spring-boot-starter-web",
    "spring-boot-starter-data-jpa",
    "spring-boot-starter-security",
    "spring-boot-starter-mail"
   ],
   "a": 3,
   "e": "Starter-mail cung cấp JavaMailSender."
  },
  {
   "q": "Trong JavaMail, lớp nào dùng để thực sự gửi message đi?",
   "o": [
    "Transport.send(message)",
    "Session.close()",
    "InternetAddress.parse()",
    "Message.setText()"
   ],
   "a": 0,
   "e": "Transport.send gửi đối tượng message."
  },
  {
   "q": "Cổng và cơ chế bảo mật thường dùng trong ví dụ SMTP Gmail là gì?",
   "o": [
    "Port 80 không mã hóa",
    "Port 587 với starttls.enable=true",
    "Port 22 với SSH",
    "Port 3306"
   ],
   "a": 1,
   "e": "Ví dụ dùng smtp.gmail.com, port 587, STARTTLS."
  },
  {
   "q": "Property nào bật xác thực SMTP trong ví dụ?",
   "o": [
    "mail.smtp.debug=false",
    "mail.pop3.host",
    "mail.smtp.auth=true",
    "mail.store.protocol"
   ],
   "a": 2,
   "e": "mail.smtp.auth yêu cầu xác thực người dùng."
  },
  {
   "q": "Trong JavaMail, Authenticator dùng để làm gì?",
   "o": [
    "Mã hóa nội dung email",
    "Phân tích địa chỉ người nhận",
    "Đặt tiêu đề email",
    "Cung cấp PasswordAuthentication (user/password) cho Session"
   ],
   "a": 3,
   "e": "getPasswordAuthentication trả về thông tin đăng nhập."
  },
  {
   "q": "Lớp nào dùng để tạo email đơn giản trong Spring?",
   "o": [
    "SimpleMailMessage",
    "MimeMessage của Hibernate",
    "EmailEntity",
    "MailQueue"
   ],
   "a": 0,
   "e": "Dùng với JavaMailSender.send()."
  },
  {
   "q": "Bean nào trong Spring dùng để gửi email?",
   "o": [
    "MailListener",
    "JavaMailSender",
    "SmtpController",
    "EmailRepository"
   ],
   "a": 1,
   "e": "Inject JavaMailSender và gọi send()."
  },
  {
   "q": "Cấu hình spring.mail.host=smtp.gmail.com đặt ở đâu?",
   "o": [
    "pom.xml",
    "Dockerfile",
    "application.properties",
    "web.xml bắt buộc"
   ],
   "a": 2,
   "e": "Spring Boot đọc cấu hình mail từ application.properties."
  },
  {
   "q": "Vì sao không nên gửi hàng triệu email trực tiếp trong request của ứng dụng chính?",
   "o": [
    "Vì SMTP không hỗ trợ nhiều email",
    "Vì email không thể gửi từ Java",
    "Vì Java giới hạn 1000 email",
    "Sẽ block ứng dụng chính, nên dùng queue và worker xử lý bất đồng bộ"
   ],
   "a": 3,
   "e": "Queue tách việc tạo và gửi email."
  },
  {
   "q": "Message broker nào được nhắc tới để làm queue?",
   "o": [
    "RabbitMQ, Apache Kafka, AWS SQS",
    "Redis Sentinel, Zookeeper, Nginx",
    "MySQL, PostgreSQL, Oracle",
    "Grafana, Prometheus, ELK"
   ],
   "a": 0,
   "e": "Đó là các message broker phổ biến."
  },
  {
   "q": "Lợi ích chính của message queue trong hệ thống gửi mail là gì?",
   "o": [
    "Mã hóa email",
    "Tách việc tạo email và việc gửi email",
    "Tăng dung lượng hộp thư người nhận",
    "Tự động viết nội dung email"
   ],
   "a": 1,
   "e": "Ứng dụng chính không bị block."
  },
  {
   "q": "Worker service được scale như thế nào?",
   "o": [
    "Chỉ chạy một worker mạnh duy nhất",
    "Chỉ scale bằng cách tăng RAM",
    "Scale horizontally bằng cách chạy nhiều worker lắng nghe queue",
    "Không thể scale"
   ],
   "a": 2,
   "e": "Nhiều worker cùng lấy job từ queue."
  },
  {
   "q": "Worker có thể được triển khai bằng gì?",
   "o": [
    "Một script SQL",
    "Một file HTML tĩnh",
    "Một cron của hệ điều hành bắt buộc",
    "Spring Boot app với @RabbitListener hoặc Kafka Consumer"
   ],
   "a": 3,
   "e": "Gợi ý công nghệ trong tài liệu."
  },
  {
   "q": "ESP nào được liệt kê trong tài liệu?",
   "o": [
    "SendGrid, Amazon SES, Mailgun, Mandrill",
    "Gmail, Yahoo, Outlook",
    "Kafka, RabbitMQ, SQS",
    "Redis, Memcached, Hazelcast"
   ],
   "a": 0,
   "e": "Đó là các Email Service Provider."
  },
  {
   "q": "Lợi ích KHÔNG thuộc về ESP là gì?",
   "o": [
    "Quản lý blacklist, bounce, spam complaint",
    "Tự động viết nội dung email thay người dùng",
    "Cung cấp analytics (open rate, click)",
    "Đảm bảo deliverability tốt hơn"
   ],
   "a": 1,
   "e": "ESP không viết nội dung thay bạn."
  },
  {
   "q": "Deliverability trong ngữ cảnh email là gì?",
   "o": [
    "Tốc độ CPU của server gửi",
    "Dung lượng đính kèm tối đa",
    "Khả năng email đến được hộp thư người nhận thay vì bị chặn",
    "Số lượng worker"
   ],
   "a": 2,
   "e": "ESP giúp tăng tỷ lệ mail đến inbox."
  },
  {
   "q": "Trạng thái nào KHÔNG nằm trong ví dụ lưu trạng thái email?",
   "o": [
    "pending",
    "sent",
    "bounced",
    "encrypted"
   ],
   "a": 3,
   "e": "Tài liệu nêu pending, sent, failed, bounced."
  },
  {
   "q": "Lý do lưu trạng thái từng email trong database?",
   "o": [
    "Theo dõi và retry các email thất bại",
    "Giảm dung lượng queue",
    "Thay thế ESP",
    "Mã hóa nội dung"
   ],
   "a": 0,
   "e": "Có trạng thái và lý do thất bại để retry."
  },
  {
   "q": "Email nào thuộc loại transactional?",
   "o": [
    "Newsletter hàng tuần",
    "Xác nhận đơn hàng",
    "Banner khuyến mãi",
    "Chiến dịch promotion"
   ],
   "a": 1,
   "e": "Reset password và xác nhận đơn là transactional."
  },
  {
   "q": "Email nào nên có độ ưu tiên cao?",
   "o": [
    "Newsletter",
    "Email quảng cáo hàng loạt",
    "OTP, reset password",
    "Báo cáo tuần"
   ],
   "a": 2,
   "e": "Mail OTP cần đến ngay."
  },
  {
   "q": "Cách tách các loại email theo độ ưu tiên thường làm thế nào?",
   "o": [
    "Gộp tất cả vào một queue",
    "Dùng một bảng database",
    "Gửi bằng tay",
    "Dùng queue khác nhau hoặc topic/partition khác nhau trong Kafka"
   ],
   "a": 3,
   "e": "Cách này cho phép xử lý theo ưu tiên riêng."
  },
  {
   "q": "Mục đích của rate limiting/throttling khi gửi email?",
   "o": [
    "Tránh bị SMTP server hoặc ESP block",
    "Tăng tốc độ gửi vô hạn",
    "Mã hóa email",
    "Giảm dung lượng ảnh"
   ],
   "a": 0,
   "e": "Giới hạn số mail trên mỗi giây/phút."
  },
  {
   "q": "Thuật toán nào dùng cho rate limiting?",
   "o": [
    "Quick Sort",
    "Token Bucket hoặc Leaky Bucket",
    "Dijkstra",
    "Mark and Sweep"
   ],
   "a": 1,
   "e": "Đây là hai thuật toán rate limiting phổ biến."
  },
  {
   "q": "Metrics nào cần monitoring trong hệ thống gửi email?",
   "o": [
    "Nhiệt độ phòng server",
    "Số dòng code",
    "Số mail thành công/thất bại, thời gian xử lý, kích thước queue",
    "Số commit"
   ],
   "a": 2,
   "e": "Giúp phát hiện tỷ lệ thất bại cao hoặc queue quá dài."
  },
  {
   "q": "Công cụ monitoring gợi ý là gì?",
   "o": [
    "Photoshop",
    "JUnit",
    "Maven",
    "Prometheus + Grafana, ELK Stack"
   ],
   "a": 3,
   "e": "Dùng để theo dõi metrics và log."
  },
  {
   "q": "So sánh RabbitMQ và Kafka theo tài liệu?",
   "o": [
    "RabbitMQ đơn giản; Kafka throughput cao nhưng phức tạp hơn",
    "Kafka đơn giản hơn RabbitMQ",
    "Cả hai không dùng được cho email",
    "RabbitMQ throughput cao hơn Kafka"
   ],
   "a": 0,
   "e": "Chọn theo quy mô và độ phức tạp chấp nhận được."
  },
  {
   "q": "Thứ tự luồng hoạt động đúng là gì?",
   "o": [
    "Người nhận, ESP, worker, queue, ứng dụng",
    "Ứng dụng tạo job, đưa vào queue, worker lấy job gửi qua ESP, người nhận; worker cập nhật database",
    "Ứng dụng gửi thẳng tới người nhận, queue lưu log",
    "Database tạo job, ứng dụng nhận"
   ],
   "a": 1,
   "e": "Đây là luồng tổng quan của kiến trúc."
  },
  {
   "q": "Session, Transport, MimeMessage của JavaMail nằm trong package nào (Jakarta Mail 2.x+ / Spring Boot 3)?",
   "o": [
    "java.util.concurrent",
    "org.springframework.mail",
    "jakarta.mail và jakarta.mail.internet",
    "java.net.http"
   ],
   "a": 2,
   "e": "Từ Jakarta Mail 2.0 (Spring Boot 3) package đổi từ javax.mail sang jakarta.mail; tài liệu cũ dùng javax.mail."
  }
 ]
};
