window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t52"] = {
 "essays": [
  {
   "q": "Domain-Driven Design (DDD) là gì và mục tiêu chính của nó?",
   "a": "DDD là phương pháp thiết kế phần mềm tập trung mô hình hóa domain (lĩnh vực nghiệp vụ) một cách chính xác và phong phú, với sự hợp tác chặt chẽ giữa chuyên gia kỹ thuật và domain expert. Mục tiêu: đặt business logic vào trung tâm thiết kế, tạo ngôn ngữ chung (Ubiquitous Language) giữa developer và domain expert, và tách domain logic khỏi infrastructure concerns.",
   "kw": [
    [
     "domain",
     "nghiep vu",
     "nghiệp vụ"
    ],
    [
     "mô hình",
     "mo hinh",
     "model"
    ],
    [
     "ubiquitous language",
     "ngôn ngữ chung",
     "ngon ngu chung"
    ],
    [
     "infrastructure",
     "tách biệt",
     "tach biet"
    ],
    [
     "domain expert",
     "chuyên gia"
    ]
   ]
  },
  {
   "q": "Kể tên các thành phần (building blocks) chính của DDD.",
   "a": "Entities: đối tượng có định danh duy nhất. Value Objects: đối tượng được định danh bởi giá trị. Aggregates: nhóm entity và value object quản lý như một đơn vị. Domain Events: sự kiện quan trọng đã xảy ra trong domain. Repositories: abstraction để truy cập và lưu aggregates. Services: logic nghiệp vụ không thuộc entity cụ thể nào.",
   "kw": [
    [
     "entit"
    ],
    [
     "value object"
    ],
    [
     "aggregate"
    ],
    [
     "domain event"
    ],
    [
     "repositor"
    ],
    [
     "service"
    ]
   ]
  },
  {
   "q": "Aggregate và Aggregate Root là gì?",
   "a": "Aggregate là cụm các domain object (entity và value object) được coi như một đơn vị duy nhất khi thay đổi dữ liệu. Mỗi aggregate có một Aggregate Root, là entity duy nhất làm entry point cho mọi thao tác trên aggregate. Các object bên trong chỉ được truy cập thông qua root.",
   "kw": [
    [
     "aggregate"
    ],
    [
     "root"
    ],
    [
     "entry point",
     "điểm vào",
     "diem vao"
    ],
    [
     "đơn vị",
     "don vi",
     "unit"
    ],
    [
     "entity"
    ]
   ]
  },
  {
   "q": "Nêu các quy tắc quan trọng của Aggregate.",
   "a": "(1) Chỉ Aggregate Root được tham chiếu từ bên ngoài, các entity bên trong truy cập qua root. (2) Root chịu trách nhiệm duy trì invariants (business rules) luôn đúng. (3) Một transaction chỉ nên sửa đổi một aggregate, không vượt ranh giới aggregate, để đảm bảo nhất quán. (4) Các aggregate tham chiếu nhau bằng ID, không giữ object trực tiếp.",
   "kw": [
    [
     "root"
    ],
    [
     "invariant",
     "bất biến",
     "bat bien",
     "business rule"
    ],
    [
     "transaction"
    ],
    [
     "một aggregate",
     "1 aggregate",
     "ranh giới",
     "ranh gioi",
     "boundary"
    ],
    [
     "tham chiếu",
     "tham chieu",
     "reference"
    ]
   ]
  },
  {
   "q": "Lợi ích của việc thiết kế Aggregate là gì?",
   "a": "Đảm bảo tính nhất quán dữ liệu vì invariants do root bảo vệ. Giảm độ phức tạp bằng cách giới hạn phạm vi transaction. Làm rõ ranh giới và trách nhiệm giữa các nhóm object.",
   "kw": [
    [
     "nhất quán",
     "nhat quan",
     "consisten"
    ],
    [
     "phức tạp",
     "phuc tap",
     "complex"
    ],
    [
     "transaction",
     "phạm vi",
     "pham vi"
    ],
    [
     "ranh giới",
     "ranh gioi",
     "boundar",
     "trách nhiệm",
     "trach nhiem"
    ]
   ]
  },
  {
   "q": "Value Object là gì? Nêu các đặc điểm.",
   "a": "Value Object là đối tượng không có identity riêng, được định nghĩa hoàn toàn bởi thuộc tính. Đặc điểm: immutable (bất biến sau khi tạo), không có trường id, equality dựa trên giá trị (so sánh tất cả thuộc tính). Ví dụ: Money, Address, DateRange.",
   "kw": [
    [
     "value object"
    ],
    [
     "immutable",
     "bất biến",
     "bat bien"
    ],
    [
     "identity",
     "không có id",
     "khong co id",
     "định danh",
     "dinh danh"
    ],
    [
     "equality",
     "bằng",
     "bang",
     "so sánh",
     "so sanh"
    ],
    [
     "money",
     "address",
     "daterange"
    ]
   ]
  },
  {
   "q": "Lợi ích của Value Object (ví dụ ProductId, Money)?",
   "a": "Type Safety: không thể vô tình truyền String vào nơi cần ProductId. Encapsulation: logic validation được đóng gói bên trong. Immutability: an toàn trong môi trường đa luồng.",
   "kw": [
    [
     "type safety",
     "kiểu",
     "kieu",
     "type-safe"
    ],
    [
     "encapsulation",
     "đóng gói",
     "dong goi",
     "validation"
    ],
    [
     "immutab",
     "bất biến",
     "bat bien"
    ],
    [
     "đa luồng",
     "da luong",
     "thread"
    ]
   ]
  },
  {
   "q": "Khi viết một Value Object trong Java (như Money), cần chú ý những gì?",
   "a": "Khai báo class final, các field final, constructor private kèm static factory (of, zero), validate đầu vào (không null), không có setter. Các phép toán (add, multiply) trả về instance mới thay vì sửa đổi. Phải override equals() và hashCode() dựa trên tất cả thuộc tính.",
   "kw": [
    [
     "final"
    ],
    [
     "equals"
    ],
    [
     "hashcode"
    ],
    [
     "setter",
     "không thay đổi",
     "khong thay doi",
     "instance mới",
     "instance moi"
    ],
    [
     "validat",
     "factory"
    ]
   ]
  },
  {
   "q": "So sánh Entity và Value Object.",
   "a": "Entity có ID duy nhất, so sánh bằng ID, mutable, có lifecycle riêng (created, updated, deleted); ví dụ User, Order, Product. Value Object không có ID, so sánh bằng tất cả thuộc tính, immutable, không có lifecycle độc lập; ví dụ Money, Address, DateRange.",
   "kw": [
    [
     "entity"
    ],
    [
     "id",
     "identity",
     "định danh",
     "dinh danh"
    ],
    [
     "value object"
    ],
    [
     "immutable",
     "bất biến",
     "bat bien"
    ],
    [
     "mutable",
     "lifecycle"
    ]
   ]
  },
  {
   "q": "Khi nào dùng Entity, khi nào dùng Value Object?",
   "a": "Dùng Entity khi đối tượng cần được theo dõi qua thời gian, hoặc hai đối tượng cùng thuộc tính vẫn khác nhau (hai người cùng tên). Dùng Value Object khi chỉ quan tâm giá trị, muốn đảm bảo immutability và đóng gói validation logic.",
   "kw": [
    [
     "entity"
    ],
    [
     "theo dõi",
     "theo doi",
     "track",
     "thời gian",
     "thoi gian"
    ],
    [
     "value object"
    ],
    [
     "giá trị",
     "gia tri",
     "value"
    ],
    [
     "immutab",
     "validation"
    ]
   ]
  },
  {
   "q": "Domain Event là gì? Đặc điểm của nó?",
   "a": "Domain Event là sự kiện quan trọng đã xảy ra trong domain mà các phần khác của hệ thống có thể quan tâm. Tên ở thì quá khứ (OrderPlaced, PaymentCompleted), immutable, chứa thông tin sự kiện như timestamp, aggregate ID và dữ liệu liên quan.",
   "kw": [
    [
     "event",
     "sự kiện",
     "su kien"
    ],
    [
     "quá khứ",
     "qua khu",
     "past"
    ],
    [
     "immutable",
     "bất biến",
     "bat bien"
    ],
    [
     "timestamp",
     "occurredon",
     "aggregate id",
     "thời gian",
     "thoi gian"
    ]
   ]
  },
  {
   "q": "Lợi ích của Domain Events?",
   "a": "Decoupling: các phần hệ thống phản ứng với sự kiện mà không cần biết nhau. Audit Trail: lưu events để theo dõi lịch sử. Event Sourcing: dựng lại trạng thái hiện tại từ chuỗi events.",
   "kw": [
    [
     "decoupl",
     "tách rời",
     "tach roi",
     "lỏng",
     "long lẻo"
    ],
    [
     "audit",
     "lịch sử",
     "lich su",
     "history"
    ],
    [
     "event sourcing"
    ]
   ]
  },
  {
   "q": "Aggregate thu thập và phát Domain Events như thế nào?",
   "a": "Aggregate giữ một danh sách domainEvents; khi factory method hoặc business method chạy, nó gọi addDomainEvent(...) (ví dụ Product.create thêm ProductCreatedEvent). Getter trả về unmodifiableList, và có clearDomainEvents() để xóa sau khi đã publish.",
   "kw": [
    [
     "list",
     "danh sách",
     "danh sach"
    ],
    [
     "adddomainevent",
     "add"
    ],
    [
     "unmodifiable",
     "getdomainevents"
    ],
    [
     "clear",
     "publish"
    ]
   ]
  },
  {
   "q": "Repository Pattern trong DDD là gì? Nguyên tắc?",
   "a": "Repository là abstraction cung cấp interface giống collection để truy cập và lưu aggregate, che giấu chi tiết lưu trữ (database, file, memory). Nguyên tắc: chỉ có repository cho Aggregate Root (không có cho entity bên trong), và trả về domain object chứ không phải database entity.",
   "kw": [
    [
     "repository"
    ],
    [
     "collection"
    ],
    [
     "aggregate root"
    ],
    [
     "domain object",
     "domain model"
    ],
    [
     "che giấu",
     "che giau",
     "abstraction",
     "hide"
    ]
   ]
  },
  {
   "q": "Giải thích mô hình Port và Adapter của Repository trong ví dụ.",
   "a": "Port là interface ProductRepository nằm ở Application/Domain layer (save, findById, findAll, deleteById). Adapter là ProductRepositoryAdapter ở Infrastructure layer, implement port, dùng JpaProductRepository và map qua lại giữa domain model và JPA entity bằng toEntity/toDomain.",
   "kw": [
    [
     "port"
    ],
    [
     "adapter"
    ],
    [
     "infrastructure"
    ],
    [
     "jpa"
    ],
    [
     "map",
     "toentity",
     "todomain",
     "chuyển đổi",
     "chuyen doi"
    ]
   ]
  },
  {
   "q": "Factory Pattern trong DDD dùng để làm gì và khi nào cần?",
   "a": "Factory đóng gói logic phức tạp của việc tạo aggregate/entity. Dùng khi tạo đối tượng phức tạp (nhiều bước, nhiều validation), khi cần tạo đối tượng khác nhau theo điều kiện, hoặc muốn che giấu logic tạo khỏi client. Thường là static factory method trong Aggregate Root với constructor private.",
   "kw": [
    [
     "factory"
    ],
    [
     "đóng gói",
     "dong goi",
     "encapsulat"
    ],
    [
     "validation",
     "phức tạp",
     "phuc tap",
     "complex"
    ],
    [
     "private"
    ],
    [
     "aggregate"
    ]
   ]
  },
  {
   "q": "Phân biệt factory method create() và reconstitute() trong aggregate.",
   "a": "create() dùng để tạo aggregate mới: validate đầu vào, sinh ID mới (ProductId.generate()) và trạng thái ban đầu. reconstitute() dùng để dựng lại aggregate từ dữ liệu đã lưu (database) với ID và status có sẵn, không sinh ID mới và không chạy lại luồng tạo mới.",
   "kw": [
    [
     "create"
    ],
    [
     "reconstitute",
     "tái tạo",
     "tai tao",
     "dựng lại",
     "dung lai"
    ],
    [
     "database",
     "đã lưu",
     "da luu",
     "persist"
    ],
    [
     "id",
     "validate"
    ]
   ]
  },
  {
   "q": "Phân biệt Domain Service và Application Service.",
   "a": "Domain Service chứa business logic không thuộc entity cụ thể, thuộc Domain Layer, stateless, đặt tên theo hành động nghiệp vụ (ví dụ PricingService tính discount). Application Service điều phối use case: phối hợp domain object, repository, external service, quản lý transaction, nhưng không chứa business logic.",
   "kw": [
    [
     "domain service"
    ],
    [
     "application service"
    ],
    [
     "stateless"
    ],
    [
     "orchestrat",
     "điều phối",
     "dieu phoi"
    ],
    [
     "transaction"
    ],
    [
     "business logic"
    ]
   ]
  },
  {
   "q": "Ubiquitous Language là gì và áp dụng vào code như thế nào?",
   "a": "Là ngôn ngữ chung của developer và domain expert để mô tả domain, phải phản ánh trực tiếp trong code. Tên class, method, variable dùng thuật ngữ domain, tránh từ kỹ thuật chung chung như Manager, Handler, Processor. Ví dụ domain expert nói đặt hàng thì code là placeOrder() chứ không phải createOrder(); Order có submit(), cancel(), ship() thay vì process(), update(), delete().",
   "kw": [
    [
     "ubiquitous language",
     "ngôn ngữ chung",
     "ngon ngu chung"
    ],
    [
     "domain expert",
     "developer"
    ],
    [
     "thuật ngữ",
     "thuat ngu",
     "term"
    ],
    [
     "manager",
     "handler",
     "processor",
     "chung chung"
    ],
    [
     "placeorder",
     "submit",
     "cancel",
     "ship"
    ]
   ]
  },
  {
   "q": "Bounded Context là gì? Cho ví dụ.",
   "a": "Bounded Context là ranh giới rõ ràng trong đó một domain model cụ thể được định nghĩa và áp dụng; mỗi context có thể có model riêng cho cùng một khái niệm. Ví dụ Customer: Sales có creditLimit, discountRate; Shipping chỉ cần shippingAddress, contactPhone; Support có ticketHistory, supportLevel.",
   "kw": [
    [
     "bounded context",
     "ranh giới",
     "ranh gioi",
     "boundary"
    ],
    [
     "model"
    ],
    [
     "customer"
    ],
    [
     "sales",
     "shipping",
     "support"
    ]
   ]
  },
  {
   "q": "Lợi ích của Bounded Context?",
   "a": "Giảm độ phức tạp bằng cách chia nhỏ domain. Mỗi team làm việc độc lập trên context của mình. Tránh tạo ra một God Model chứa mọi thứ.",
   "kw": [
    [
     "phức tạp",
     "phuc tap",
     "complex"
    ],
    [
     "chia nhỏ",
     "chia nho",
     "split",
     "divide"
    ],
    [
     "team",
     "độc lập",
     "doc lap",
     "independent"
    ],
    [
     "god model"
    ]
   ]
  },
  {
   "q": "Nêu các cách giao tiếp giữa các Bounded Context.",
   "a": "Shared Kernel: chia sẻ một phần nhỏ của model. Customer-Supplier: một context cung cấp API cho context khác. Anti-Corruption Layer (ACL): lớp dịch (translation layer) bảo vệ domain model khỏi các model bên ngoài.",
   "kw": [
    [
     "shared kernel"
    ],
    [
     "customer-supplier",
     "customer supplier"
    ],
    [
     "anti-corruption",
     "anti corruption",
     "acl"
    ],
    [
     "translation",
     "lớp dịch",
     "lop dich"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "DDD chủ yếu tập trung vào điều gì?",
   "o": [
    "Mô hình hóa domain và đặt business logic vào trung tâm thiết kế",
    "Tối ưu hiệu năng truy vấn cơ sở dữ liệu",
    "Chuẩn hóa giao diện người dùng cho mọi ứng dụng",
    "Tự động sinh code từ sơ đồ lớp UML"
   ],
   "a": 0,
   "e": "DDD là phương pháp thiết kế lấy domain và business logic làm trung tâm."
  },
  {
   "q": "Mục tiêu nào KHÔNG thuộc mục tiêu chính của DDD?",
   "o": [
    "Tạo ngôn ngữ chung giữa developer và domain expert",
    "Đặt business logic vào trung tâm thiết kế",
    "Tách domain logic khỏi infrastructure concerns",
    "Gắn chặt domain logic với chi tiết infrastructure để dễ triển khai"
   ],
   "a": 3,
   "e": "DDD yêu cầu tách domain logic khỏi infrastructure, không gắn chặt."
  },
  {
   "q": "Trong DDD, Entity khác Value Object ở điểm cốt lõi nào?",
   "o": [
    "Entity luôn immutable còn Value Object thì mutable",
    "Entity không có lifecycle còn Value Object có lifecycle",
    "Entity có định danh duy nhất, còn Value Object được định danh bởi giá trị",
    "Entity so sánh bằng mọi thuộc tính còn Value Object so sánh bằng ID"
   ],
   "a": 2,
   "e": "Entity: identity; Value Object: giá trị thuộc tính."
  },
  {
   "q": "Aggregate Root là gì?",
   "o": [
    "Class cơ sở mà mọi entity trong hệ thống phải kế thừa",
    "Entity duy nhất làm điểm vào cho mọi thao tác trên aggregate",
    "Bảng gốc trong database chứa khóa ngoại của mọi bảng",
    "Service điều phối transaction giữa nhiều aggregate"
   ],
   "a": 1,
   "e": "Aggregate Root là entry point duy nhất của aggregate."
  },
  {
   "q": "Quy tắc nào đúng về việc tham chiếu tới entity bên trong một aggregate?",
   "o": [
    "Mọi entity trong aggregate đều có thể được repository riêng truy cập trực tiếp",
    "Từ bên ngoài chỉ tham chiếu Aggregate Root, entity bên trong truy cập qua root",
    "Client có thể sửa trực tiếp OrderLine mà không cần qua Order",
    "Aggregate khác được phép giữ tham chiếu đến mọi entity bên trong"
   ],
   "a": 1,
   "e": "Chỉ root được tham chiếu từ ngoài để bảo vệ invariants."
  },
  {
   "q": "Invariants của một aggregate do thành phần nào chịu trách nhiệm đảm bảo?",
   "o": [
    "Aggregate Root",
    "Application Service",
    "Repository",
    "Controller"
   ],
   "a": 0,
   "e": "Root bảo đảm mọi business rule của aggregate luôn thỏa mãn."
  },
  {
   "q": "Theo nguyên tắc DDD, một transaction nên sửa đổi bao nhiêu aggregate?",
   "o": [
    "Tối đa hai aggregate liên quan trực tiếp",
    "Tất cả aggregate liên quan đến use case",
    "Không giới hạn miễn là cùng bounded context",
    "Một aggregate"
   ],
   "a": 3,
   "e": "Transaction không nên vượt ranh giới một aggregate để đảm bảo nhất quán."
  },
  {
   "q": "Trong ví dụ Order, vì sao addOrderLine() kiểm tra status != DRAFT và ném IllegalStateException?",
   "o": [
    "Để tránh lỗi NullPointerException khi tạo OrderLine",
    "Để cải thiện hiệu năng khi tính tổng tiền",
    "Để Aggregate Root duy trì invariant: chỉ thêm item khi order còn DRAFT",
    "Để repository biết cần lưu order hay không"
   ],
   "a": 2,
   "e": "Đây là business rule do root bảo vệ."
  },
  {
   "q": "Trong ví dụ Order, submit() ném lỗi trong trường hợp nào?",
   "o": [
    "Khi status đang là DRAFT",
    "Khi totalAmount bằng Money.zero()",
    "Khi orderLines rỗng",
    "Khi customerId là null"
   ],
   "a": 2,
   "e": "submit() ném IllegalStateException(\"Cannot submit an empty order\") nếu không có order line."
  },
  {
   "q": "Vì sao constructor của Order được khai báo private kèm static factory method create()?",
   "o": [
    "Để Order không thể bị kế thừa trong Java",
    "Để kiểm soát cách tạo aggregate, đảm bảo luôn khởi tạo ở trạng thái hợp lệ",
    "Để tăng tốc độ tạo đối tượng",
    "Để framework JPA bắt buộc dùng"
   ],
   "a": 1,
   "e": "Factory method đóng gói logic tạo và khởi tạo trạng thái hợp lệ (DRAFT, tổng tiền zero)."
  },
  {
   "q": "Trong ví dụ Order, phương thức recalculateTotal() được gọi sau addOrderLine nhằm mục đích gì?",
   "o": [
    "Đảm bảo tổng tiền luôn đúng với các order line",
    "Gửi domain event OrderPlaced",
    "Lưu order xuống database",
    "Kiểm tra quyền của khách hàng"
   ],
   "a": 0,
   "e": "Đó là cách root duy trì tính nhất quán của totalAmount."
  },
  {
   "q": "Điều nào KHÔNG phải đặc điểm của Value Object?",
   "o": [
    "Immutable sau khi tạo",
    "Equality dựa trên giá trị các thuộc tính",
    "Không cần định danh riêng",
    "Có trường id riêng để phân biệt từng instance"
   ],
   "a": 3,
   "e": "Value Object không có id."
  },
  {
   "q": "Hai đối tượng Money cùng amount và currency được coi là gì trong DDD?",
   "o": [
    "Khác nhau vì là hai instance riêng biệt",
    "Bằng nhau chỉ khi cùng reference trong bộ nhớ",
    "Khác nhau vì chưa có ID",
    "Bằng nhau, vì Value Object so sánh theo giá trị"
   ],
   "a": 3,
   "e": "Value Object override equals/hashCode theo thuộc tính."
  },
  {
   "q": "Vì sao class Money được khai báo final với các field final?",
   "o": [
    "Để cho phép kế thừa mở rộng",
    "Để cho phép setter an toàn hơn",
    "Để đảm bảo immutability",
    "Để tăng tốc truy vấn database"
   ],
   "a": 2,
   "e": "final class và field final giúp object bất biến sau khi tạo."
  },
  {
   "q": "Phương thức Money.add(other) trong ví dụ xử lý thế nào khi hai Money khác currency?",
   "o": [
    "Tự động quy đổi sang currency của this",
    "Ném IllegalArgumentException",
    "Trả về this không đổi",
    "Cộng amount và giữ currency của other"
   ],
   "a": 1,
   "e": "Ví dụ ném IllegalArgumentException(\"Cannot add money with different currencies\")."
  },
  {
   "q": "Money.add() trả về gì?",
   "o": [
    "Một instance Money mới, không sửa đổi đối tượng hiện tại",
    "Chính đối tượng this sau khi cập nhật amount",
    "void, cập nhật amount tại chỗ",
    "Một BigDecimal thuần"
   ],
   "a": 0,
   "e": "Value Object bất biến nên phép toán trả về instance mới."
  },
  {
   "q": "Lợi ích Type Safety của ProductId (so với dùng String) là gì?",
   "o": [
    "Không thể vô tình truyền một String vào nơi cần ProductId",
    "Tự động sinh UUID cho mọi bảng",
    "Giúp truy vấn SQL nhanh hơn",
    "Cho phép ID null an toàn hơn"
   ],
   "a": 0,
   "e": "Compiler ngăn nhầm lẫn kiểu giữa các loại ID/chuỗi."
  },
  {
   "q": "Value Object phù hợp thế nào trong môi trường đa luồng?",
   "o": [
    "Cần synchronized ở mọi getter",
    "Không an toàn vì equals dựa trên giá trị",
    "Chỉ an toàn khi dùng volatile",
    "An toàn vì immutable nên không bị thay đổi giữa các thread"
   ],
   "a": 3,
   "e": "Immutability loại bỏ vấn đề chia sẻ trạng thái thay đổi."
  },
  {
   "q": "Ví dụ nào thường được mô hình hóa là Entity?",
   "o": [
    "Money, Address, DateRange",
    "Currency và Color",
    "User, Order, Product",
    "Email và PhoneNumber"
   ],
   "a": 2,
   "e": "Entity có identity và lifecycle; các lựa chọn còn lại là Value Object."
  },
  {
   "q": "Ví dụ nào thường được mô hình hóa là Value Object?",
   "o": [
    "User, Order, Product",
    "Money, Address, DateRange",
    "Customer và Invoice",
    "Employee và Department"
   ],
   "a": 1,
   "e": "Các đối tượng chỉ cần giá trị, không cần định danh."
  },
  {
   "q": "Hai người cùng tên nhưng là hai người khác nhau gợi ý nên mô hình hóa bằng gì?",
   "o": [
    "Value Object",
    "Entity",
    "Domain Event",
    "Domain Service"
   ],
   "a": 1,
   "e": "Hai đối tượng cùng thuộc tính vẫn khác nhau cần identity, tức Entity."
  },
  {
   "q": "Entity so sánh equality bằng cách nào?",
   "o": [
    "Bằng ID",
    "Bằng tất cả thuộc tính",
    "Bằng hashCode của reference",
    "Bằng timestamp tạo"
   ],
   "a": 0,
   "e": "Entity định danh bằng ID duy nhất."
  },
  {
   "q": "Quy ước đặt tên Domain Event đúng là gì?",
   "o": [
    "Ở dạng mệnh lệnh như PlaceOrder",
    "Ở dạng danh từ chung như OrderEvent",
    "Dạng động từ nguyên thể như CompletePayment",
    "Ở thì quá khứ như OrderPlaced, PaymentCompleted"
   ],
   "a": 3,
   "e": "Domain Event là việc đã xảy ra nên dùng thì quá khứ."
  },
  {
   "q": "Domain Event nên có tính chất nào?",
   "o": [
    "Mutable để các listener cập nhật dữ liệu",
    "Không chứa dữ liệu, chỉ là cờ boolean",
    "Immutable và chứa thông tin như timestamp, aggregate ID",
    "Chỉ chứa tên class của handler"
   ],
   "a": 2,
   "e": "Event mô tả sự kiện đã xảy ra nên không được thay đổi."
  },
  {
   "q": "Trong ProductCreatedEvent, trường occurredOn thể hiện điều gì?",
   "o": [
    "ID của người dùng thực hiện",
    "Phiên bản của aggregate",
    "Thời điểm sự kiện xảy ra (Instant)",
    "Tên bounded context"
   ],
   "a": 2,
   "e": "occurredOn = Instant.now() khi tạo event."
  },
  {
   "q": "Domain Events giúp đạt lợi ích decoupling như thế nào?",
   "o": [
    "Gộp mọi logic vào một service duy nhất",
    "Các phần hệ thống phản ứng với sự kiện mà không cần biết nhau",
    "Cho phép gọi trực tiếp method của aggregate khác",
    "Loại bỏ nhu cầu dùng repository"
   ],
   "a": 1,
   "e": "Publisher không cần biết subscriber."
  },
  {
   "q": "Event Sourcing liên quan đến Domain Events ở điểm nào?",
   "o": [
    "Dựng lại trạng thái hiện tại từ chuỗi events",
    "Thay thế hoàn toàn Value Object",
    "Chỉ dùng để gửi email thông báo",
    "Tự động tạo bảng database từ events"
   ],
   "a": 0,
   "e": "Event Sourcing lưu chuỗi events và replay để có trạng thái."
  },
  {
   "q": "Trong Product, getDomainEvents() trả về Collections.unmodifiableList(domainEvents) nhằm mục đích gì?",
   "o": [
    "Tăng tốc độ duyệt danh sách",
    "Tự động xóa event sau khi đọc",
    "Cho phép nhiều thread ghi đồng thời",
    "Ngăn code bên ngoài sửa trực tiếp danh sách event"
   ],
   "a": 3,
   "e": "Đảm bảo encapsulation của aggregate."
  },
  {
   "q": "Repository trong DDD nên được tạo cho đối tượng nào?",
   "o": [
    "Mọi entity và value object",
    "Mọi bảng trong database",
    "Chỉ các Value Object",
    "Chỉ Aggregate Root"
   ],
   "a": 3,
   "e": "Không có repository cho entity bên trong aggregate."
  },
  {
   "q": "Repository trong DDD nên trả về loại đối tượng nào?",
   "o": [
    "Database entity (JPA entity) trực tiếp",
    "DTO của tầng controller",
    "Domain object",
    "Kết quả ResultSet thô"
   ],
   "a": 2,
   "e": "Repository che giấu chi tiết lưu trữ và trả domain object."
  },
  {
   "q": "Repository giống interface nào về mặt khái niệm?",
   "o": [
    "Một message queue",
    "Một collection để truy cập và lưu aggregates",
    "Một HTTP client",
    "Một bộ nhớ cache phân tán"
   ],
   "a": 1,
   "e": "DDD mô tả repository như collection-like abstraction."
  },
  {
   "q": "Trong ví dụ Port/Adapter, ProductRepositoryAdapter nằm ở đâu?",
   "o": [
    "Infrastructure Layer",
    "Domain Layer",
    "Presentation Layer",
    "Value Object package"
   ],
   "a": 0,
   "e": "Adapter là implementation phụ thuộc JPA nên ở Infrastructure."
  },
  {
   "q": "Trong ví dụ, interface ProductRepository (port) được mô tả đặt ở đâu?",
   "o": [
    "Application Layer",
    "Infrastructure Layer",
    "Trong class JpaProductRepository",
    "Trong database schema"
   ],
   "a": 0,
   "e": "Port là interface, adapter ở Infrastructure implement nó."
  },
  {
   "q": "Mục đích của hai phương thức toEntity/toDomain trong adapter là gì?",
   "o": [
    "Chuyển đổi giữa JSON và XML",
    "Mã hóa dữ liệu trước khi lưu",
    "Sinh khóa chính tự động",
    "Chuyển đổi giữa domain model và JPA entity"
   ],
   "a": 3,
   "e": "Giữ domain model độc lập với persistence model."
  },
  {
   "q": "Khi nào nên dùng Factory trong DDD?",
   "o": [
    "Khi object chỉ có một field",
    "Khi muốn mọi field đều public",
    "Khi việc tạo đối tượng phức tạp, nhiều bước hoặc nhiều validation",
    "Khi cần tăng số lượng setter"
   ],
   "a": 2,
   "e": "Factory đóng gói logic tạo phức tạp."
  },
  {
   "q": "Product.reconstitute(...) khác Product.create(...) ở điểm nào?",
   "o": [
    "reconstitute sinh ID mới còn create dùng ID cũ",
    "reconstitute dựng lại từ dữ liệu có sẵn với ID và status đã lưu, create sinh ID mới và validate",
    "create dùng để đọc database còn reconstitute để lưu",
    "Cả hai hoàn toàn giống nhau"
   ],
   "a": 1,
   "e": "reconstitute dùng khi nạp từ database."
  },
  {
   "q": "Trong Product.create(), ba hàm validate kiểm tra điều gì?",
   "o": [
    "Tên đủ 100 ký tự, giá âm, tồn kho bằng 0",
    "Tên không rỗng, giá dương, tồn kho không âm",
    "ID không null, status ACTIVE, tên duy nhất",
    "Tên viết hoa, giá nguyên, tồn kho chẵn"
   ],
   "a": 1,
   "e": "validateName, validatePrice (>0), validateStock (>=0)."
  },
  {
   "q": "Đặc điểm nào đúng với Domain Service?",
   "o": [
    "Stateless và chứa business logic không thuộc entity cụ thể nào",
    "Quản lý transaction và mapping DTO",
    "Giữ trạng thái của từng người dùng",
    "Chỉ chứa code truy cập database"
   ],
   "a": 0,
   "e": "Ví dụ PricingService tính discount."
  },
  {
   "q": "Đặc điểm nào đúng với Application Service?",
   "o": [
    "Chứa toàn bộ business rule của domain",
    "Là một Value Object",
    "Chỉ được đặt trong Infrastructure",
    "Điều phối use case, quản lý transaction, không chứa business logic"
   ],
   "a": 3,
   "e": "Business logic nằm trong domain model."
  },
  {
   "q": "Trong ví dụ ProductService.createProduct, bước nào KHÔNG thuộc trách nhiệm của application service?",
   "o": [
    "Tạo domain object qua Product.create",
    "Lưu qua productRepository.save",
    "Tự cài đặt thuật toán tính discount phức tạp trong service",
    "Map kết quả sang response DTO"
   ],
   "a": 2,
   "e": "Logic nghiệp vụ nên ở domain model/domain service; application service chỉ điều phối."
  },
  {
   "q": "Annotation @Transactional thường được đặt ở lớp nào theo ví dụ DDD này?",
   "o": [
    "Value Object",
    "Domain Event",
    "Application Service",
    "Aggregate Root"
   ],
   "a": 2,
   "e": "Application Service quản lý transaction."
  },
  {
   "q": "Theo Ubiquitous Language, domain expert nói đặt hàng thì tên method nên là gì?",
   "o": [
    "createOrder()",
    "placeOrder()",
    "processOrder()",
    "handleOrder()"
   ],
   "a": 1,
   "e": "Code phải dùng đúng thuật ngữ của domain expert."
  },
  {
   "q": "Tên class nào vi phạm Ubiquitous Language theo tài liệu?",
   "o": [
    "OrderManager hoặc DataProcessor (thuật ngữ kỹ thuật chung chung)",
    "Order với các method submit(), cancel()",
    "Shipment với method ship()",
    "Invoice với method issue()"
   ],
   "a": 0,
   "e": "Nên tránh Manager, Handler, Processor."
  },
  {
   "q": "Trong Bounded Context, cùng khái niệm Customer ở Shipping Context thường cần gì?",
   "o": [
    "creditLimit và discountRate",
    "ticketHistory và supportLevel",
    "orderHistory và loyaltyPoint",
    "shippingAddress và contactPhone"
   ],
   "a": 3,
   "e": "Mỗi context chỉ chứa thuộc tính cần cho mình; creditLimit thuộc Sales, ticketHistory thuộc Support."
  },
  {
   "q": "Điều nào là lợi ích của Bounded Context?",
   "o": [
    "Mọi service dùng chung một model duy nhất",
    "Loại bỏ nhu cầu giao tiếp giữa các hệ thống",
    "Bắt buộc dùng chung một database",
    "Các team làm việc độc lập và tránh God Model"
   ],
   "a": 3,
   "e": "Bounded Context chia nhỏ domain, giảm phức tạp."
  },
  {
   "q": "Anti-Corruption Layer dùng để làm gì?",
   "o": [
    "Mã hóa dữ liệu giữa các service",
    "Cache kết quả truy vấn",
    "Dịch model bên ngoài để bảo vệ domain model của mình",
    "Xác thực người dùng bằng JWT"
   ],
   "a": 2,
   "e": "ACL là translation layer giữa các context."
  },
  {
   "q": "Mẫu giao tiếp nào mô tả việc chia sẻ một phần nhỏ của model giữa hai context?",
   "o": [
    "Customer-Supplier",
    "Shared Kernel",
    "Anti-Corruption Layer",
    "Event Sourcing"
   ],
   "a": 1,
   "e": "Shared Kernel chia sẻ một phần nhỏ model."
  },
  {
   "q": "Mẫu Customer-Supplier giữa các bounded context nghĩa là gì?",
   "o": [
    "Một context cung cấp API cho context khác sử dụng",
    "Hai context dùng chung toàn bộ code",
    "Context phải sao chép database của nhau",
    "Context không được giao tiếp"
   ],
   "a": 0,
   "e": "Supplier cung cấp API, customer tiêu thụ."
  }
 ]
};
