window.THEORY = window.THEORY || {};
window.THEORY["t59"] = [
 {
  "h": "High Availability microservices trên AWS",
  "md": "Mục tiêu: hệ thống vẫn chạy khi một thành phần hoặc cả một AZ hỏng.\n\n- **Multi-AZ**: deploy ít nhất **2 Availability Zone** (AZ là các data center tách biệt trong một Region).\n- **Auto Scaling Group (ASG)**: tự tăng/giảm số EC2 theo tải, thay instance hỏng.\n- **Elastic Load Balancer (ELB)**: phân phối traffic qua nhiều instance/AZ, health check loại instance lỗi (ALB cho HTTP/L7, NLB cho L4).\n- **RDS Multi-AZ**: standby ở AZ khác, tự failover.\n- **Route 53**: DNS với health check và failover routing.\n- **S3 + CloudFront**: lưu và phân phối nội dung tĩnh qua CDN, giảm độ trễ.\n- **ElastiCache/DynamoDB**: cache và session store.\n\n> Phân biệt: Multi-AZ = high availability (cùng Region); Read Replica = scale đọc; Multi-Region = disaster recovery. Thiết kế **stateless** để scale ngang dễ."
 },
 {
  "h": "So sánh EC2, ECS/EKS và Lambda",
  "md": "| Dịch vụ | Mô tả | Use case |\n|---|---|---|\n| EC2 | Máy ảo, toàn quyền OS và môi trường | App truyền thống, cần kiểm soát hoàn toàn |\n| ECS / EKS | Điều phối container (ECS của AWS, EKS là Kubernetes managed); chạy trên EC2 hoặc Fargate | Microservices đóng gói Docker |\n| Lambda | Serverless, chạy code theo sự kiện, trả tiền theo lần gọi | Tác vụ nhỏ, event-driven, xử lý dữ liệu, backend cho API Gateway |\n\nĐánh đổi:\n- EC2: linh hoạt nhất nhưng phải tự vá OS, scale, quản lý.\n- ECS/EKS: nhất quán môi trường, scale theo container; **Fargate** bỏ việc quản lý server.\n- Lambda: không quản lý hạ tầng, scale tự động, nhưng có **cold start** (đáng kể với Java), giới hạn thời gian chạy (tối đa 15 phút) và không hợp tác vụ chạy dài.\n\n> Với Java trên Lambda: cân nhắc SnapStart hoặc GraalVM native image để giảm cold start."
 },
 {
  "h": "Triển khai ứng dụng Java kèm database",
  "md": "Kiến trúc nhiều tầng điển hình:\n\n- **Application tier**: Java app trên EC2 (có ASG) hoặc ECS/EKS, đặt sau ALB.\n- **Database tier**: **RDS** (SQL, như MySQL/PostgreSQL, có Multi-AZ) hoặc **DynamoDB** (NoSQL). DB nên đặt trong **private subnet**.\n- **Credentials**: lưu trong **AWS Secrets Manager** (có rotation), không hardcode trong code/config.\n- **Access control**: dùng **IAM Role** gắn cho EC2/task thay vì access key, theo nguyên tắc least privilege.\n- **Caching**: **ElastiCache** (Redis hoặc Memcached) giảm tải DB.\n- **Monitoring**: **CloudWatch** cho logs, metrics, alarms.\n- Mạng: VPC, security group chỉ cho app tier truy cập cổng DB.\n\n> Hay bị hỏi: vì sao dùng IAM Role thay vì access key? Credential tạm, tự xoay vòng, không lộ trong source."
 },
 {
  "h": "Quản lý session trên AWS",
  "md": "Khi chạy nhiều instance, session không thể chỉ nằm trong bộ nhớ một server. Các lựa chọn:\n\n- **ElastiCache (Redis)**: kho session tập trung, nhanh; phổ biến nhất (với Spring dùng Spring Session Redis).\n- **DynamoDB**: lưu session state, bền và scale tốt.\n- **JWT**: session **stateless**, thông tin nằm trong token ký số, server không cần lưu. Lưu ý khó thu hồi token trước hạn nên dùng thời hạn ngắn + refresh token.\n- **Sticky sessions (ELB)**: ghim client vào một server. **Không khuyến khích**: mất cân bằng tải, mất session khi instance chết, cản trở scale.\n- **Amazon Cognito**: quản lý user identity, authentication và token/session.\n\n> Câu trả lời tốt: ưu tiên stateless (JWT) hoặc external session store (Redis); tránh sticky session."
 },
 {
  "h": "CI/CD pipeline với dịch vụ AWS",
  "md": "Bộ dịch vụ \"Code*\":\n\n- **CodeCommit**: Git hosting của AWS (nhiều nơi vẫn dùng GitHub/GitLab thay thế).\n- **CodeBuild**: build và chạy test.\n- **CodeDeploy**: tự động deploy lên EC2/ECS/Lambda (hỗ trợ rolling, blue/green).\n- **CodePipeline**: điều phối toàn bộ pipeline Source, Build, Test, Deploy.\n- **ECR**: registry lưu Docker image.\n- **CloudFormation / CDK**: Infrastructure as Code (CDK viết bằng ngôn ngữ lập trình, sinh ra CloudFormation).\n- **CloudWatch**: giám sát pipeline và ứng dụng.\n\n```\nSource (Git) -> CodeBuild (build, test, docker build) -> ECR\n             -> CodeDeploy / ECS (blue-green) -> CloudWatch\n```\n\n> Mẹo: nhấn mạnh IaC để môi trường tái lập được, và blue/green hoặc canary để deploy ít rủi ro, có rollback nhanh."
 }
];
