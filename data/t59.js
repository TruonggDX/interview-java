window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t59"] = {
 "essays": [
  {
   "q": "Thiết kế High Availability cho microservices trên AWS cần những thành phần nào?",
   "a": "Deploy trên ít nhất 2 Availability Zone, dùng Auto Scaling Group để tự tăng/giảm EC2 theo tải, Elastic Load Balancer phân phối traffic đa AZ, RDS Multi-AZ có standby ở AZ khác, Route 53 cấu hình DNS failover. Ngoài ra dùng S3 và CloudFront cho nội dung tĩnh, DynamoDB/ElastiCache cho caching và session store.",
   "kw": [
    [
     "az",
     "availability zone"
    ],
    [
     "auto scaling",
     "asg"
    ],
    [
     "load balancer",
     "elb"
    ],
    [
     "rds",
     "multi-az"
    ],
    [
     "route 53",
     "dns"
    ],
    [
     "cloudfront",
     "s3"
    ]
   ]
  },
  {
   "q": "Vì sao cần deploy trên nhiều Availability Zone?",
   "a": "Mỗi AZ là một vị trí/trung tâm dữ liệu tách biệt. Deploy trên ít nhất 2 AZ giúp hệ thống vẫn chạy khi một AZ gặp sự cố, đảm bảo tính sẵn sàng cao.",
   "kw": [
    [
     "az",
     "availability zone"
    ],
    [
     "sự cố",
     "failure",
     "outage"
    ],
    [
     "sẵn sàng",
     "availability"
    ],
    [
     "2",
     "hai",
     "nhiều"
    ]
   ]
  },
  {
   "q": "Auto Scaling Group và Elastic Load Balancer phối hợp thế nào?",
   "a": "ASG tự động tăng hoặc giảm số lượng EC2 instance dựa trên tải. ELB phân phối traffic đến các instance trên nhiều AZ, chỉ gửi đến instance khỏe. Hai dịch vụ kết hợp giúp hệ thống co giãn và chịu lỗi.",
   "kw": [
    [
     "asg",
     "auto scaling"
    ],
    [
     "elb",
     "load balancer"
    ],
    [
     "ec2",
     "instance"
    ],
    [
     "tải",
     "load",
     "traffic"
    ]
   ]
  },
  {
   "q": "RDS Multi-AZ đảm bảo HA như thế nào?",
   "a": "RDS Multi-AZ tự động duy trì một standby DB instance ở AZ khác; khi instance chính gặp sự cố có thể failover sang standby. Giúp database không là điểm lỗi duy nhất.",
   "kw": [
    [
     "rds"
    ],
    [
     "multi-az"
    ],
    [
     "standby"
    ],
    [
     "az"
    ],
    [
     "failover"
    ]
   ]
  },
  {
   "q": "Vai trò của Route 53, S3 và CloudFront trong kiến trúc HA?",
   "a": "Route 53 cấu hình DNS failover. S3 lưu trữ tài nguyên tĩnh. CloudFront là CDN phân phối nội dung đến người dùng cuối với độ trễ thấp.",
   "kw": [
    [
     "route 53",
     "dns"
    ],
    [
     "failover"
    ],
    [
     "s3",
     "tĩnh",
     "static"
    ],
    [
     "cloudfront",
     "cdn"
    ],
    [
     "độ trễ",
     "latency"
    ]
   ]
  },
  {
   "q": "So sánh EC2, ECS/EKS và Lambda.",
   "a": "EC2 là máy chủ ảo, toàn quyền kiểm soát OS và môi trường, hợp ứng dụng truyền thống. ECS/EKS điều phối container Docker, hợp kiến trúc microservices. Lambda là serverless, chạy code theo sự kiện mà không quản lý server, hợp tác vụ nhỏ, event-driven, xử lý dữ liệu, backend cho API Gateway.",
   "kw": [
    [
     "ec2",
     "máy chủ ảo",
     "virtual server"
    ],
    [
     "ecs",
     "eks",
     "container"
    ],
    [
     "lambda",
     "serverless"
    ],
    [
     "event"
    ],
    [
     "microservices",
     "docker"
    ]
   ]
  },
  {
   "q": "Triển khai ứng dụng Java kèm database trên AWS gồm những tầng nào?",
   "a": "Application tier: Java app trên EC2 (có ASG) hoặc ECS/EKS. Database tier: RDS cho SQL hoặc DynamoDB cho NoSQL. Thêm ElastiCache (Redis/Memcached) để giảm tải DB.",
   "kw": [
    [
     "ec2",
     "ecs",
     "eks"
    ],
    [
     "rds",
     "sql"
    ],
    [
     "dynamodb",
     "nosql"
    ],
    [
     "elasticache",
     "redis",
     "memcached"
    ],
    [
     "tier",
     "tầng"
    ]
   ]
  },
  {
   "q": "Quản lý credentials và quyền truy cập cho ứng dụng trên AWS thế nào?",
   "a": "Lưu DB credentials trong AWS Secrets Manager thay vì hardcode. Dùng IAM Roles để cấp quyền cho ứng dụng truy cập các dịch vụ AWS khác mà không cần lưu access key. Dùng CloudWatch để theo dõi logs, metrics và tạo alarms.",
   "kw": [
    [
     "secrets manager"
    ],
    [
     "iam role",
     "iam"
    ],
    [
     "credentials",
     "hardcode",
     "mật khẩu"
    ],
    [
     "cloudwatch"
    ],
    [
     "alarm",
     "metrics",
     "logs"
    ]
   ]
  },
  {
   "q": "Có những cách nào xử lý session management trên AWS?",
   "a": "ElastiCache (Redis) làm session store tập trung (phổ biến nhất); DynamoDB lưu session state; JWT cho session stateless; Sticky Sessions trên ELB (không khuyến khích); Amazon Cognito quản lý danh tính, authentication và session.",
   "kw": [
    [
     "elasticache",
     "redis"
    ],
    [
     "dynamodb"
    ],
    [
     "jwt",
     "stateless"
    ],
    [
     "sticky"
    ],
    [
     "cognito"
    ]
   ]
  },
  {
   "q": "Vì sao Sticky Sessions không được khuyến khích?",
   "a": "Sticky Sessions gửi request của cùng một client đến cùng một server nên làm giảm tính linh hoạt và khả năng mở rộng: tải phân phối không đều và mất session nếu server đó chết. Nên dùng session store tập trung hoặc JWT stateless.",
   "kw": [
    [
     "sticky"
    ],
    [
     "cùng một",
     "same server",
     "cùng server"
    ],
    [
     "mở rộng",
     "scal"
    ],
    [
     "linh hoạt",
     "flexib",
     "tải"
    ],
    [
     "redis",
     "jwt",
     "tập trung",
     "stateless"
    ]
   ]
  },
  {
   "q": "Mô tả CI/CD pipeline bằng các dịch vụ AWS.",
   "a": "CodeCommit là Git hosting; CodeBuild build và test code; CodeDeploy tự động hóa deploy; CodePipeline điều phối toàn bộ pipeline từ build đến deploy; ECR lưu Docker image. CloudFormation/CDK dùng Infrastructure as Code, CloudWatch giám sát pipeline và ứng dụng.",
   "kw": [
    [
     "codecommit",
     "git"
    ],
    [
     "codebuild",
     "build"
    ],
    [
     "codedeploy",
     "deploy"
    ],
    [
     "codepipeline",
     "pipeline"
    ],
    [
     "ecr",
     "docker image"
    ],
    [
     "cloudformation",
     "cdk",
     "iac"
    ]
   ]
  },
  {
   "q": "Infrastructure as Code trên AWS là gì và dùng công cụ nào?",
   "a": "IaC là định nghĩa và quản lý tài nguyên hạ tầng bằng code thay vì thao tác thủ công, giúp lặp lại và version hóa được. Trên AWS dùng CloudFormation hoặc CDK.",
   "kw": [
    [
     "iac",
     "infrastructure as code"
    ],
    [
     "cloudformation"
    ],
    [
     "cdk"
    ],
    [
     "code",
     "mã"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Để đảm bảo HA khi một AZ gặp sự cố, nên deploy ứng dụng trên ít nhất bao nhiêu AZ?",
   "o": [
    "Ít nhất 2 AZ",
    "Chỉ 1 AZ",
    "Một AZ là đủ nếu có nhiều instance",
    "Ít nhất 3 Region khác nhau"
   ],
   "a": 0,
   "e": "Tối thiểu 2 AZ để một AZ lỗi vẫn còn AZ còn lại phục vụ."
  },
  {
   "q": "Dịch vụ nào tự động tăng/giảm số lượng EC2 instance theo tải?",
   "o": [
    "Route 53",
    "Auto Scaling Group",
    "CloudFront",
    "Secrets Manager"
   ],
   "a": 1,
   "e": "ASG co giãn theo tải."
  },
  {
   "q": "Elastic Load Balancer làm gì?",
   "o": [
    "Lưu trữ Docker image",
    "Quản lý credentials",
    "Phân phối traffic đến các instance trên nhiều AZ",
    "Build mã nguồn"
   ],
   "a": 2,
   "e": "ELB cân bằng tải đa AZ."
  },
  {
   "q": "RDS Multi-AZ cung cấp gì?",
   "o": [
    "Nhiều read replica ghi độc lập",
    "Cache in-memory cho DB",
    "Backup thủ công mỗi ngày",
    "Standby DB instance tự động ở một AZ khác"
   ],
   "a": 3,
   "e": "Multi-AZ là cơ chế HA với standby."
  },
  {
   "q": "Dịch vụ nào cấu hình DNS failover?",
   "o": [
    "Route 53",
    "CloudFront",
    "CodeDeploy",
    "Cognito"
   ],
   "a": 0,
   "e": "Route 53 là dịch vụ DNS của AWS."
  },
  {
   "q": "Nội dung tĩnh (static) nên lưu ở đâu?",
   "o": [
    "RDS",
    "S3",
    "Lambda",
    "CodeBuild"
   ],
   "a": 1,
   "e": "S3 lưu trữ tài nguyên tĩnh."
  },
  {
   "q": "CloudFront là dịch vụ gì?",
   "o": [
    "Dịch vụ Git hosting",
    "Dịch vụ quản lý secrets",
    "CDN phân phối nội dung đến người dùng với độ trễ thấp",
    "Dịch vụ điều phối container"
   ],
   "a": 2,
   "e": "CDN đặt cache gần người dùng."
  },
  {
   "q": "Dịch vụ nào dùng cho caching và session store theo tài liệu (ngoài DynamoDB)?",
   "o": [
    "CodePipeline",
    "ECR",
    "CloudFormation",
    "ElastiCache"
   ],
   "a": 3,
   "e": "ElastiCache hỗ trợ Redis/Memcached."
  },
  {
   "q": "EC2 là gì?",
   "o": [
    "Máy chủ ảo, toàn quyền kiểm soát OS và môi trường",
    "Dịch vụ serverless chạy code theo sự kiện",
    "Dịch vụ quản lý identity",
    "Dịch vụ lưu trữ Git"
   ],
   "a": 0,
   "e": "EC2 là Elastic Compute Cloud."
  },
  {
   "q": "ECS/EKS phù hợp nhất cho trường hợp nào?",
   "o": [
    "Ứng dụng cần kiểm soát hoàn toàn kernel OS",
    "Ứng dụng đóng gói Docker, kiến trúc microservices",
    "Một hàm nhỏ chạy vài giây theo sự kiện",
    "Lưu trữ file tĩnh"
   ],
   "a": 1,
   "e": "ECS/EKS điều phối container."
  },
  {
   "q": "Lambda phù hợp nhất với trường hợp nào?",
   "o": [
    "Ứng dụng truyền thống cần kiểm soát OS",
    "Chạy database quan hệ lâu dài",
    "Tác vụ nhỏ, event-driven, backend cho API Gateway",
    "Lưu trữ Docker image"
   ],
   "a": 2,
   "e": "Lambda là serverless."
  },
  {
   "q": "Đặc điểm nào đúng với Lambda?",
   "o": [
    "Phải tự patch hệ điều hành",
    "Chỉ chạy được container Docker tự quản",
    "Cần cấu hình ASG thủ công",
    "Chạy code theo sự kiện mà không cần quản lý server"
   ],
   "a": 3,
   "e": "Serverless: AWS quản lý hạ tầng."
  },
  {
   "q": "Đặc điểm nào đúng với EC2 so với Lambda?",
   "o": [
    "EC2 cho kiểm soát toàn bộ môi trường nhưng phải tự quản lý server",
    "EC2 tự động scale về 0",
    "EC2 không có OS",
    "EC2 chỉ chạy theo event"
   ],
   "a": 0,
   "e": "EC2 linh hoạt nhưng cần vận hành."
  },
  {
   "q": "Dịch vụ nào dùng cho database SQL trên AWS theo tài liệu?",
   "o": [
    "DynamoDB",
    "RDS",
    "S3",
    "Lambda"
   ],
   "a": 1,
   "e": "DynamoDB dùng cho NoSQL."
  },
  {
   "q": "Dịch vụ nào là NoSQL database trong tài liệu?",
   "o": [
    "RDS",
    "ECR",
    "DynamoDB",
    "CodeBuild"
   ],
   "a": 2,
   "e": "RDS dành cho SQL."
  },
  {
   "q": "DB credentials nên lưu ở đâu?",
   "o": [
    "Hardcode trong source code",
    "File properties commit lên Git",
    "Biến môi trường không mã hóa trên EC2",
    "AWS Secrets Manager"
   ],
   "a": 3,
   "e": "Secrets Manager quản lý secret an toàn."
  },
  {
   "q": "Để ứng dụng truy cập các dịch vụ AWS khác một cách an toàn nên dùng gì?",
   "o": [
    "IAM Roles",
    "Access key hardcode",
    "Quyền root của tài khoản",
    "Sticky session"
   ],
   "a": 0,
   "e": "IAM Role cấp quyền tạm thời cho app."
  },
  {
   "q": "Dịch vụ nào theo dõi logs, metrics và tạo alarms?",
   "o": [
    "CodeDeploy",
    "CloudWatch",
    "Cognito",
    "Route 53"
   ],
   "a": 1,
   "e": "CloudWatch là monitoring của AWS."
  },
  {
   "q": "Lựa chọn phổ biến nhất để làm session store tập trung?",
   "o": [
    "Sticky Sessions",
    "Local memory của từng server",
    "ElastiCache (Redis)",
    "File trên đĩa EC2"
   ],
   "a": 2,
   "e": "Redis là session store tập trung phổ biến."
  },
  {
   "q": "JWT giúp xử lý session thế nào?",
   "o": [
    "Lưu session trong RAM của load balancer",
    "Bắt buộc dùng sticky session",
    "Lưu session trong CodeCommit",
    "Tạo session stateless, không lưu session trên server"
   ],
   "a": 3,
   "e": "Thông tin nằm trong token."
  },
  {
   "q": "Sticky Sessions của ELB hoạt động ra sao?",
   "o": [
    "Gửi request của cùng client đến cùng server",
    "Gửi request ngẫu nhiên đến mọi server",
    "Chặn request lặp lại",
    "Lưu session trong DynamoDB"
   ],
   "a": 0,
   "e": "Vì vậy giảm tính linh hoạt, scale."
  },
  {
   "q": "Dịch vụ nào quản lý danh tính người dùng, authentication và session?",
   "o": [
    "Amazon S3",
    "Amazon Cognito",
    "AWS CodePipeline",
    "Amazon ECR"
   ],
   "a": 1,
   "e": "Cognito là identity service."
  },
  {
   "q": "Dịch vụ nào là Git hosting của AWS?",
   "o": [
    "CodeBuild",
    "CodeDeploy",
    "CodeCommit",
    "ECR"
   ],
   "a": 2,
   "e": "CodeCommit tương tự GitHub."
  },
  {
   "q": "Dịch vụ nào build và test code?",
   "o": [
    "CodeCommit",
    "Route 53",
    "CloudFront",
    "CodeBuild"
   ],
   "a": 3,
   "e": "CodeBuild chạy build/test."
  },
  {
   "q": "Dịch vụ nào điều phối toàn bộ pipeline từ build đến deploy?",
   "o": [
    "CodePipeline",
    "CodeBuild",
    "ECR",
    "CloudWatch"
   ],
   "a": 0,
   "e": "CodePipeline là orchestrator của CI/CD."
  },
  {
   "q": "ECR dùng để làm gì?",
   "o": [
    "Lưu trữ file tĩnh",
    "Lưu trữ Docker image",
    "Quản lý DNS",
    "Quản lý user"
   ],
   "a": 1,
   "e": "ECR: Elastic Container Registry."
  },
  {
   "q": "CloudFormation/CDK thuộc nhóm nào?",
   "o": [
    "Caching",
    "Load balancing",
    "Infrastructure as Code",
    "Identity management"
   ],
   "a": 2,
   "e": "Định nghĩa tài nguyên AWS bằng code."
  },
  {
   "q": "Dịch vụ nào tự động hóa việc deploy ứng dụng?",
   "o": [
    "CodeCommit",
    "Secrets Manager",
    "ElastiCache",
    "CodeDeploy"
   ],
   "a": 3,
   "e": "CodeDeploy tự động deploy."
  }
 ]
};
