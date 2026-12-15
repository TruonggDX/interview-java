window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t48"] = {
 "essays": [
  {
   "q": "Domain-Driven Design (DDD) là gì và mục tiêu chính?",
   "a": "DDD là phương pháp thiết kế phần mềm tập trung vào mô hình hóa phần mềm phù hợp với một domain (lĩnh vực nghiệp vụ) cụ thể. Mục tiêu chính là giải quyết sự phức tạp của hệ thống lớn bằng cách kết nối implementation với các khái niệm và thuật ngữ của domain đó.",
   "kw": [
    [
     "domain",
     "nghiệp vụ",
     "nghiep vu"
    ],
    [
     "mô hình",
     "mo hinh",
     "model"
    ],
    [
     "phức tạp",
     "phuc tap",
     "complex"
    ],
    [
     "thuật ngữ",
     "thuat ngu",
     "khái niệm",
     "khai niem"
    ]
   ]
  },
  {
   "q": "Ubiquitous Language và Bounded Context là gì?",
   "a": "Ubiquitous Language là ngôn ngữ chung được chia sẻ giữa developers, domain experts và các stakeholders. Bounded Context là ranh giới rõ ràng trong đó một domain model cụ thể được định nghĩa và áp dụng; mỗi Bounded Context có Ubiquitous Language riêng (cùng một từ có thể có nghĩa khác nhau giữa các context).",
   "kw": [
    [
     "ubiquitous language",
     "ngôn ngữ chung",
     "ngon ngu chung"
    ],
    [
     "bounded context"
    ],
    [
     "ranh giới",
     "ranh gioi",
     "boundary"
    ],
    [
     "domain model",
     "mô hình",
     "mo hinh"
    ]
   ]
  },
  {
   "q": "Aggregate và Aggregate Root trong DDD là gì?",
   "a": "Aggregate là một cụm các đối tượng (Entities, Value Objects) được coi như một đơn vị duy nhất. Mỗi Aggregate có một Aggregate Root, là entry point duy nhất để truy cập và sửa đổi Aggregate, giúp đảm bảo tính nhất quán (invariants) bên trong.",
   "kw": [
    [
     "aggregate"
    ],
    [
     "aggregate root",
     "root"
    ],
    [
     "entity",
     "value object"
    ],
    [
     "entry point",
     "điểm vào",
     "diem vao",
     "duy nhất",
     "duy nhat"
    ]
   ]
  },
  {
   "q": "Domain Events là gì?",
   "a": "Domain Events là các sự kiện xảy ra trong domain mà các phần khác của hệ thống có thể quan tâm, ví dụ OrderPlaced, UserRegistered. Chúng giúp các thành phần/bounded context phản ứng với thay đổi mà không phụ thuộc chặt vào nhau.",
   "kw": [
    [
     "sự kiện",
     "su kien",
     "event"
    ],
    [
     "domain"
    ],
    [
     "orderplaced",
     "userregistered",
     "ví dụ",
     "vi du"
    ],
    [
     "quan tâm",
     "quan tam",
     "phản ứng",
     "phan ung",
     "react",
     "subscribe"
    ]
   ]
  },
  {
   "q": "DDD liên hệ với Microservices như thế nào?",
   "a": "DDD rất phù hợp với kiến trúc microservices: mỗi Bounded Context thường tương ứng với một microservice. Điều này giúp xác định ranh giới service một cách tự nhiên và đảm bảo mỗi service có trách nhiệm rõ ràng và gắn kết (cohesive).",
   "kw": [
    [
     "bounded context"
    ],
    [
     "microservice"
    ],
    [
     "ranh giới",
     "ranh gioi",
     "boundary"
    ],
    [
     "cohesive",
     "gắn kết",
     "gan ket",
     "trách nhiệm",
     "trach nhiem"
    ]
   ]
  },
  {
   "q": "CQRS là gì? Commands và Queries khác nhau thế nào?",
   "a": "CQRS (Command Query Responsibility Segregation) là architectural pattern tách biệt thao tác ghi và đọc dữ liệu. Commands thay đổi trạng thái hệ thống (Create, Update, Delete) và không trả về dữ liệu. Queries truy vấn dữ liệu và không thay đổi trạng thái.",
   "kw": [
    [
     "cqrs",
     "command query responsibility segregation"
    ],
    [
     "command"
    ],
    [
     "query"
    ],
    [
     "ghi",
     "write"
    ],
    [
     "đọc",
     "doc",
     "read"
    ]
   ]
  },
  {
   "q": "Vì sao dùng CQRS?",
   "a": "Tối ưu hóa: có thể tối ưu mô hình dữ liệu, cơ sở dữ liệu và công nghệ riêng cho đọc và ghi. Scalability: scale read side và write side độc lập. Bảo mật: dễ áp dụng quyền khác nhau cho thao tác đọc và ghi.",
   "kw": [
    [
     "tối ưu",
     "toi uu",
     "optimiz"
    ],
    [
     "scale",
     "scalability",
     "mở rộng",
     "mo rong"
    ],
    [
     "độc lập",
     "doc lap",
     "independent"
    ],
    [
     "bảo mật",
     "bao mat",
     "quyền",
     "quyen",
     "security"
    ]
   ]
  },
  {
   "q": "Eventual Consistency là gì? Đặc điểm?",
   "a": "Eventual Consistency là mô hình nhất quán trong hệ thống phân tán, đảm bảo nếu không có cập nhật mới thì mọi replica dần dần trở nên nhất quán theo thời gian. Đặc điểm: không nhất quán ngay lập tức; sau một cập nhật có độ trễ (latency) trước khi tất cả replicas được cập nhật. Thường gặp khi CQRS tách read/write model.",
   "kw": [
    [
     "eventual consistency",
     "nhất quán cuối cùng",
     "nhat quan cuoi cung"
    ],
    [
     "replica",
     "bản sao",
     "ban sao"
    ],
    [
     "phân tán",
     "phan tan",
     "distributed"
    ],
    [
     "độ trễ",
     "do tre",
     "latency",
     "dần dần",
     "dan dan"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Mục tiêu chính của DDD là gì?",
   "o": [
    "Giải quyết sự phức tạp của hệ thống lớn bằng cách kết nối implementation với khái niệm của domain",
    "Tăng tốc độ truy vấn SQL",
    "Giảm số lượng class",
    "Thay thế hoàn toàn kiểm thử"
   ],
   "a": 0,
   "e": "DDD mô hình hóa phần mềm theo domain nghiệp vụ."
  },
  {
   "q": "Ubiquitous Language là gì?",
   "o": [
    "Ngôn ngữ lập trình dùng cho mọi service",
    "Ngôn ngữ chung dùng chung bởi developers, domain experts và stakeholders",
    "Bộ từ khóa của ORM",
    "Ngôn ngữ truy vấn DB chung"
   ],
   "a": 1,
   "e": "Giúp mọi người cùng hiểu một thuật ngữ."
  },
  {
   "q": "Bounded Context là gì?",
   "o": [
    "Một bảng trong database",
    "Một lớp tiện ích",
    "Ranh giới rõ ràng nơi một domain model cụ thể được định nghĩa và áp dụng",
    "Một thread pool"
   ],
   "a": 2,
   "e": "Mỗi context có ngôn ngữ riêng."
  },
  {
   "q": "Mỗi Bounded Context có đặc điểm nào?",
   "o": [
    "Dùng chung mô hình với mọi context",
    "Không có ranh giới",
    "Chỉ chứa Value Object",
    "Có Ubiquitous Language riêng"
   ],
   "a": 3,
   "e": "Cùng một từ có thể mang nghĩa khác nhau giữa các context."
  },
  {
   "q": "Aggregate là gì?",
   "o": [
    "Một thư viện tiện ích",
    "Cụm Entities và Value Objects được coi như một đơn vị duy nhất",
    "Một message broker",
    "Một loại cache"
   ],
   "a": 1,
   "e": "Aggregate bao bọc các đối tượng liên quan."
  },
  {
   "q": "Aggregate Root có vai trò gì?",
   "o": [
    "Lớp con của mọi entity",
    "Bộ nhớ đệm của Aggregate",
    "Entry point duy nhất để truy cập và sửa đổi Aggregate",
    "Controller của REST"
   ],
   "a": 2,
   "e": "Mọi thay đổi đi qua root để giữ nhất quán."
  },
  {
   "q": "Ví dụ nào là Domain Event?",
   "o": [
    "PlaceOrderCommand",
    "OrderRepository",
    "HikariDataSource",
    "OrderPlaced"
   ],
   "a": 3,
   "e": "Domain event mô tả điều đã xảy ra, đặt tên ở thì quá khứ."
  },
  {
   "q": "Domain Events dùng để làm gì?",
   "o": [
    "Thông báo sự kiện trong domain cho các phần khác quan tâm",
    "Truy vấn dữ liệu đồng bộ",
    "Mã hóa dữ liệu",
    "Tạo DB schema"
   ],
   "a": 0,
   "e": "Giúp các thành phần phản ứng mà không ghép chặt."
  },
  {
   "q": "Mối quan hệ điển hình giữa Bounded Context và microservice?",
   "o": [
    "Nhiều microservice chia sẻ chung một DB duy nhất",
    "Một microservice chứa mọi Bounded Context",
    "Mỗi Bounded Context thường tương ứng với một microservice",
    "Không có liên hệ"
   ],
   "a": 2,
   "e": "Giúp xác định ranh giới service tự nhiên."
  },
  {
   "q": "Lợi ích của DDD với microservices là gì?",
   "o": [
    "Loại bỏ nhu cầu giao tiếp giữa service",
    "Tự động scale",
    "Không cần thiết kế",
    "Mỗi service có trách nhiệm rõ ràng và gắn kết (cohesive)"
   ],
   "a": 3,
   "e": "Ranh giới theo domain giúp cohesion cao."
  },
  {
   "q": "CQRS viết tắt của gì?",
   "o": [
    "Command Query Responsibility Segregation",
    "Common Query Request Service",
    "Command Queue Resource Sync",
    "Cache Query Read Storage"
   ],
   "a": 0,
   "e": "Tách trách nhiệm ghi và đọc."
  },
  {
   "q": "Commands trong CQRS làm gì?",
   "o": [
    "Chỉ đọc dữ liệu",
    "Thay đổi trạng thái hệ thống và không trả về dữ liệu",
    "Trả về toàn bộ bảng",
    "Luôn không thay đổi trạng thái"
   ],
   "a": 1,
   "e": "Create, Update, Delete là command."
  },
  {
   "q": "Queries trong CQRS làm gì?",
   "o": [
    "Cập nhật dữ liệu",
    "Xóa dữ liệu",
    "Gửi event",
    "Truy vấn dữ liệu và không thay đổi trạng thái"
   ],
   "a": 3,
   "e": "Query không có side effect."
  },
  {
   "q": "Lợi ích của CQRS KHÔNG gồm điều nào?",
   "o": [
    "Đảm bảo nhất quán mạnh tức thời giữa read và write mà không cần đồng bộ",
    "Tối ưu mô hình dữ liệu riêng cho đọc/ghi",
    "Scale read và write độc lập",
    "Áp dụng quyền khác nhau cho đọc/ghi"
   ],
   "a": 0,
   "e": "Tách read/write thường dẫn tới eventual consistency, không phải nhất quán tức thời."
  },
  {
   "q": "Vì sao CQRS giúp scalability?",
   "o": [
    "Gộp đọc và ghi vào một bảng",
    "Có thể scale read side và write side độc lập",
    "Loại bỏ cần DB",
    "Chỉ cần một thread"
   ],
   "a": 1,
   "e": "Tải đọc thường lớn hơn ghi nên scale riêng."
  },
  {
   "q": "Một hệ thống đọc nhiều hơn ghi rất nhiều nên áp dụng ý tưởng nào?",
   "o": [
    "Dùng một bảng duy nhất cho mọi thứ",
    "Bỏ cache",
    "CQRS với read model được tối ưu riêng",
    "Mọi truy vấn qua aggregate"
   ],
   "a": 2,
   "e": "Read model riêng tối ưu hóa cho truy vấn."
  },
  {
   "q": "Eventual Consistency đảm bảo điều gì?",
   "o": [
    "Nếu không có cập nhật mới, mọi replica sẽ dần nhất quán theo thời gian",
    "Mọi replica luôn giống nhau ngay lập tức",
    "Dữ liệu không bao giờ nhất quán",
    "Chỉ một replica được đọc"
   ],
   "a": 0,
   "e": "Nhất quán đạt được sau một khoảng trễ."
  },
  {
   "q": "Đặc điểm của Eventual Consistency?",
   "o": [
    "Luôn nhất quán tức thời",
    "Không nhất quán ngay lập tức, có độ trễ trước khi các replicas cập nhật",
    "Không dùng được trong hệ thống phân tán",
    "Không có replicas"
   ],
   "a": 1,
   "e": "Có thể đọc dữ liệu cũ trong khoảng ngắn."
  },
  {
   "q": "Eventual Consistency được dùng trong loại hệ thống nào?",
   "o": [
    "Chương trình một thread",
    "Tính toán trong CPU",
    "Hệ thống phân tán (distributed systems)",
    "Chỉ ứng dụng desktop"
   ],
   "a": 2,
   "e": "Liên quan tới replica dữ liệu."
  },
  {
   "q": "Trong CQRS tách read/write DB, điều gì thường xảy ra?",
   "o": [
    "Read model luôn cập nhật cùng transaction ghi",
    "Write model được xóa",
    "Không có độ trễ",
    "Read model được cập nhật bất đồng bộ nên có eventual consistency"
   ],
   "a": 3,
   "e": "Đồng bộ qua event nên có độ trễ."
  },
  {
   "q": "Điều nào đúng về Aggregate Root?",
   "o": [
    "Bên ngoài truy cập thẳng entity con",
    "Bên ngoài chỉ nên tham chiếu Aggregate qua root",
    "Mỗi entity con là một root",
    "Root không chứa logic"
   ],
   "a": 1,
   "e": "Root bảo vệ invariants."
  },
  {
   "q": "Điều nào mô tả đúng Domain Event?",
   "o": [
    "Một lệnh yêu cầu thực hiện hành động",
    "Một truy vấn đọc dữ liệu",
    "Sự kiện đã xảy ra trong domain, như UserRegistered",
    "Một cấu hình bean"
   ],
   "a": 2,
   "e": "Event là sự thật đã xảy ra; command là yêu cầu."
  },
  {
   "q": "Từ 'Customer' có nghĩa khác nhau ở Sales và Support. DDD khuyến nghị gì?",
   "o": [
    "Ép dùng một định nghĩa duy nhất toàn công ty",
    "Bỏ khái niệm Customer",
    "Dùng chung một bảng mọi nơi",
    "Tách thành các Bounded Context với mô hình riêng"
   ],
   "a": 3,
   "e": "Bounded Context cho phép mỗi ngữ cảnh có mô hình riêng."
  }
 ]
};
