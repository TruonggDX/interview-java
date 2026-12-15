window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t16"] = {
 "essays": [
  {
   "q": "Kể các thuộc tính chính của @Transactional.",
   "a": "propagation (hành vi khi gọi lồng nhau, ví dụ REQUIRED, REQUIRES_NEW), isolation (mức cô lập như READ_COMMITTED, SERIALIZABLE), timeout (thời gian tối đa), readOnly (đánh dấu chỉ đọc để tối ưu), rollbackFor/noRollbackFor (exception nào trigger hoặc không trigger rollback).",
   "kw": [
    [
     "propagation"
    ],
    [
     "isolation"
    ],
    [
     "timeout"
    ],
    [
     "readonly"
    ],
    [
     "rollbackfor",
     "norollbackfor"
    ]
   ]
  },
  {
   "q": "Vì sao gọi method @Transactional bên trong cùng class không có hiệu lực?",
   "a": "Spring quản lý transaction qua proxy (AOP). Gọi từ ngoài đi qua proxy nên transaction được bắt đầu, nhưng gọi this.otherMethod() trong cùng class không qua proxy nên thuộc tính transaction của method bên trong bị bỏ qua. Khắc phục: tách sang bean khác hoặc dùng AopContext.currentProxy().",
   "kw": [
    [
     "proxy"
    ],
    [
     "this",
     "self-invocation",
     "cùng class",
     "cùng lớp",
     "gọi nội bộ"
    ],
    [
     "aop"
    ],
    [
     "bean khác",
     "aopcontext"
    ]
   ]
  },
  {
   "q": "@Transactional trên private method có tác dụng không? Vì sao?",
   "a": "Không có hiệu lực. Spring AOP dùng proxy JDK (yêu cầu interface) hoặc CGLIB (yêu cầu method public/protected và không final) để áp dụng advice; proxy không truy cập được private method. Tương tự với final và static method.",
   "kw": [
    [
     "private"
    ],
    [
     "proxy"
    ],
    [
     "cglib",
     "jdk"
    ],
    [
     "public",
     "protected"
    ],
    [
     "final",
     "static"
    ]
   ]
  },
  {
   "q": "Các propagation phổ biến trong Spring và ý nghĩa?",
   "a": "REQUIRED (mặc định): tham gia transaction hiện có, chưa có thì tạo mới. REQUIRES_NEW: luôn tạo transaction mới, suspend transaction hiện tại. NESTED: tạo savepoint trong transaction hiện tại. SUPPORTS: tham gia nếu có, không thì chạy không TX. MANDATORY: bắt buộc phải có TX, không có thì ném exception. NEVER: không được có TX, có thì ném exception. NOT_SUPPORTED: tạm ngừng TX nếu có, chạy non-transactional.",
   "kw": [
    [
     "required"
    ],
    [
     "requires_new"
    ],
    [
     "nested",
     "savepoint"
    ],
    [
     "supports"
    ],
    [
     "mandatory"
    ],
    [
     "never",
     "not_supported"
    ]
   ]
  },
  {
   "q": "REQUIRES_NEW khác REQUIRED thế nào trong ví dụ placeOrder gọi payment.charge()?",
   "a": "Với REQUIRED, charge() tham gia chung transaction nên nếu nó ném runtime exception thì toàn bộ placeOrder rollback. Với REQUIRES_NEW, charge() chạy trong transaction riêng (transaction của order bị suspend), nên lỗi của nó không rollback order nếu bị catch và xử lý, order vẫn có thể commit.",
   "kw": [
    [
     "required"
    ],
    [
     "requires_new"
    ],
    [
     "suspend",
     "treo"
    ],
    [
     "rollback"
    ],
    [
     "transaction riêng",
     "transaction mới",
     "independent",
     "new transaction"
    ]
   ]
  },
  {
   "q": "NESTED propagation hoạt động như thế nào?",
   "a": "NESTED tạo savepoint trong transaction hiện tại. Nếu method con lỗi chỉ rollback về savepoint của nó và parent không bị rollback toàn phần nếu catch exception. Cần driver/transaction manager hỗ trợ savepoint, thường là DataSourceTransactionManager.",
   "kw": [
    [
     "savepoint"
    ],
    [
     "nested"
    ],
    [
     "parent"
    ],
    [
     "rollback"
    ],
    [
     "datasourcetransactionmanager",
     "driver",
     "hỗ trợ"
    ]
   ]
  },
  {
   "q": "Quy tắc rollback mặc định của @Transactional? Cách thay đổi?",
   "a": "Mặc định rollback với RuntimeException và Error, không rollback với checked exception. Dùng rollbackFor = IOException.class để ép rollback checked exception, noRollbackFor = CustomBusinessException.class để ngăn rollback với một runtime exception cụ thể.",
   "kw": [
    [
     "runtimeexception",
     "unchecked"
    ],
    [
     "error"
    ],
    [
     "checked"
    ],
    [
     "rollbackfor"
    ],
    [
     "norollbackfor"
    ]
   ]
  },
  {
   "q": "Điều gì xảy ra nếu catch exception trong method @Transactional mà không ném lại?",
   "a": "Transaction coi như thành công và sẽ commit, không rollback. Nếu vẫn muốn rollback, gọi TransactionAspectSupport.currentTransactionStatus().setRollbackOnly() hoặc ném lại exception.",
   "kw": [
    [
     "catch",
     "bắt"
    ],
    [
     "commit",
     "không rollback"
    ],
    [
     "setrollbackonly"
    ],
    [
     "ném lại",
     "rethrow",
     "throw"
    ]
   ]
  },
  {
   "q": "Các transaction isolation level và các hiện tượng chúng ngăn chặn?",
   "a": "READ_UNCOMMITTED thấp nhất: có thể dirty read, non-repeatable read, phantom read. READ_COMMITTED ngăn dirty read. REPEATABLE_READ ngăn dirty read và non-repeatable read, còn phantom read. SERIALIZABLE cao nhất ngăn mọi vấn đề concurrency nhưng giảm hiệu suất.",
   "kw": [
    [
     "read_uncommitted",
     "dirty read"
    ],
    [
     "read_committed"
    ],
    [
     "repeatable_read",
     "non-repeatable"
    ],
    [
     "serializable"
    ],
    [
     "phantom"
    ]
   ]
  },
  {
   "q": "readOnly=true có tác dụng gì với JPA/Hibernate?",
   "a": "Là hint cho provider rằng transaction chỉ đọc: tránh flush không cần thiết và có thể tối ưu execution plan; với Hibernate đặt session ở chế độ read-only nên một số thay đổi trên entity managed có thể không được flush. Không nên dùng readOnly để thay thế việc tách đọc/ghi rõ ràng.",
   "kw": [
    [
     "readonly",
     "chỉ đọc"
    ],
    [
     "flush"
    ],
    [
     "hibernate",
     "session"
    ],
    [
     "hint",
     "tối ưu",
     "optimize"
    ]
   ]
  },
  {
   "q": "Transaction hoạt động thế nào với @Async và reactive?",
   "a": "@Async chạy method trên thread khác nên không kế thừa transaction context hiện tại; @Transactional trên method async mở transaction riêng trong thread đó. Reactive (WebFlux, R2DBC) quản lý transaction theo reactor context, dùng TransactionalOperator hoặc @Transactional reactive, không dùng thread-local như servlet.",
   "kw": [
    [
     "@async",
     "async",
     "thread khác"
    ],
    [
     "không kế thừa",
     "context",
     "riêng"
    ],
    [
     "reactive",
     "webflux",
     "r2dbc"
    ],
    [
     "transactionaloperator"
    ],
    [
     "reactor context",
     "thread-local",
     "threadlocal"
    ]
   ]
  },
  {
   "q": "Khi có nhiều DataSource, chọn đúng TransactionManager như thế nào?",
   "a": "Mỗi datasource có một PlatformTransactionManager; đặt tên bean (ví dụ txManagerA, txManagerB) và tham chiếu bằng @Transactional(transactionManager = \"txManagerA\").",
   "kw": [
    [
     "platformtransactionmanager",
     "transactionmanager"
    ],
    [
     "tên bean",
     "bean name",
     "qualifier"
    ],
    [
     "datasource"
    ],
    [
     "transactionmanager ="
    ]
   ]
  },
  {
   "q": "Các cách xử lý distributed transaction trong microservices?",
   "a": "Saga pattern (phổ biến nhất): chuỗi local transaction cùng compensating transaction để đạt eventual consistency. Two-Phase Commit (2PC): strong consistency nhưng cần transaction coordinator và ảnh hưởng availability. Event-driven: dùng message queue và các thao tác idempotent.",
   "kw": [
    [
     "saga"
    ],
    [
     "compensating",
     "bù trừ"
    ],
    [
     "eventual consistency"
    ],
    [
     "2pc",
     "two-phase",
     "two phase"
    ],
    [
     "event",
     "idempotent"
    ]
   ]
  },
  {
   "q": "Cách xử lý long-running transaction?",
   "a": "Chia nhỏ thành nhiều transaction nhỏ, xử lý theo lô (batch), dùng optimistic locking với @Version thay vì khóa lâu, hoặc chuyển sang mô hình bất đồng bộ/event-driven.",
   "kw": [
    [
     "chia nhỏ",
     "split",
     "nhỏ"
    ],
    [
     "batch",
     "lô"
    ],
    [
     "optimistic",
     "@version",
     "version"
    ],
    [
     "event",
     "bất đồng bộ",
     "async"
    ]
   ]
  },
  {
   "q": "Nêu các pitfall thường gặp với @Transactional.",
   "a": "Self-invocation không qua proxy; private/final/static method không được proxy; @Transactional trên interface có thể không hiệu lực với CGLIB (nên đặt trên class/method public); catch và nuốt exception thì không rollback (trừ setRollbackOnly); đặt ở controller làm giữ kết nối DB lâu và dễ lỗi N+1 (nên đặt ở service); open-in-view vô tình truy cập lazy ngoài TX (cân nhắc spring.jpa.open-in-view=false).",
   "kw": [
    [
     "self-invocation",
     "gọi nội bộ"
    ],
    [
     "private",
     "final",
     "static"
    ],
    [
     "catch",
     "nuốt"
    ],
    [
     "controller",
     "service layer",
     "service"
    ],
    [
     "open-in-view",
     "lazy"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Thuộc tính nào của @Transactional quy định hành vi khi một transactional method gọi method khác?",
   "o": [
    "propagation",
    "isolation",
    "timeout",
    "readOnly"
   ],
   "a": 0,
   "e": "propagation định nghĩa cách tham gia hoặc tạo transaction."
  },
  {
   "q": "Thuộc tính nào giới hạn thời gian tối đa transaction được chạy?",
   "o": [
    "isolation",
    "timeout",
    "propagation",
    "rollbackFor"
   ],
   "a": 1,
   "e": "timeout đặt thời gian tối đa của transaction."
  },
  {
   "q": "Vì sao @Transactional trên method được gọi qua this.method() trong cùng class không có hiệu lực?",
   "o": [
    "Method đó luôn là static",
    "Spring cấm lồng @Transactional",
    "Lời gọi không đi qua proxy",
    "JVM bỏ qua annotation"
   ],
   "a": 2,
   "e": "Transaction được áp dụng bởi proxy AOP, self-invocation bỏ qua proxy."
  },
  {
   "q": "Cách nào KHÔNG khắc phục được self-invocation của @Transactional?",
   "o": [
    "Tách method sang bean khác",
    "AopContext.currentProxy() với exposeProxy=true",
    "AspectJ weaving",
    "Thêm timeout lớn hơn"
   ],
   "a": 3,
   "e": "Timeout không liên quan tới việc có qua proxy hay không."
  },
  {
   "q": "Chiến lược nào được dùng phổ biến nhất cho distributed transaction trong microservices?",
   "o": [
    "Saga pattern",
    "Two-Phase Commit luôn luôn",
    "Dùng một database chung duy nhất bắt buộc",
    "Tắt transaction"
   ],
   "a": 0,
   "e": "Saga với local và compensating transaction đạt eventual consistency."
  },
  {
   "q": "Two-Phase Commit (2PC) có đặc điểm nào?",
   "o": [
    "Eventual consistency, không cần coordinator",
    "Strong consistency nhưng cần coordinator và ảnh hưởng availability",
    "Không có rollback",
    "Chỉ dùng cho NoSQL"
   ],
   "a": 1,
   "e": "2PC đảm bảo nhất quán mạnh nhưng nặng và giảm availability."
  },
  {
   "q": "Saga pattern đạt được loại nhất quán nào?",
   "o": [
    "Strong consistency tuyệt đối",
    "Không có nhất quán",
    "Eventual consistency",
    "Chỉ nhất quán trong một node"
   ],
   "a": 2,
   "e": "Saga dùng chuỗi local transaction và compensating transaction."
  },
  {
   "q": "Isolation level nào cho phép Dirty Read?",
   "o": [
    "READ_COMMITTED",
    "REPEATABLE_READ",
    "SERIALIZABLE",
    "READ_UNCOMMITTED"
   ],
   "a": 3,
   "e": "READ_UNCOMMITTED là mức thấp nhất, không ngăn dirty read."
  },
  {
   "q": "READ_COMMITTED ngăn được hiện tượng nào?",
   "o": [
    "Dirty Read",
    "Non-repeatable Read",
    "Phantom Read",
    "Mọi hiện tượng"
   ],
   "a": 0,
   "e": "READ_COMMITTED chỉ ngăn dirty read; còn non-repeatable và phantom."
  },
  {
   "q": "REPEATABLE_READ vẫn có thể xảy ra hiện tượng nào theo tài liệu?",
   "o": [
    "Dirty Read",
    "Phantom Read",
    "Non-repeatable Read",
    "Không hiện tượng nào"
   ],
   "a": 1,
   "e": "REPEATABLE_READ ngăn dirty và non-repeatable, còn phantom."
  },
  {
   "q": "Isolation level nào cao nhất và có chi phí hiệu suất lớn nhất?",
   "o": [
    "READ_COMMITTED",
    "REPEATABLE_READ",
    "SERIALIZABLE",
    "READ_UNCOMMITTED"
   ],
   "a": 2,
   "e": "SERIALIZABLE ngăn mọi vấn đề concurrency nhưng giảm hiệu suất."
  },
  {
   "q": "Cách nào KHÔNG phải cách xử lý long-running transaction?",
   "o": [
    "Chia nhỏ transaction",
    "Xử lý batch",
    "Dùng optimistic locking với @Version",
    "Tăng timeout lên vô hạn và giữ khóa lâu"
   ],
   "a": 3,
   "e": "Giữ transaction và khóa lâu là vấn đề cần tránh, không phải giải pháp."
  },
  {
   "q": "Optimistic locking trong JPA thường dùng gì?",
   "o": [
    "@Version",
    "@Lock(PESSIMISTIC_WRITE)",
    "@Async",
    "@Lazy"
   ],
   "a": 0,
   "e": "@Version phát hiện xung đột khi cập nhật, tránh khóa dữ liệu lâu."
  },
  {
   "q": "Vì sao @Transactional trên private method không hiệu lực?",
   "o": [
    "Private method không compile",
    "Proxy (JDK hoặc CGLIB) không truy cập/override được private method",
    "Spring cấm annotation trên private",
    "Transaction chỉ chạy trên thread chính"
   ],
   "a": 1,
   "e": "Proxy chỉ intercept method public/protected."
  },
  {
   "q": "Propagation mặc định của @Transactional là gì?",
   "o": [
    "REQUIRES_NEW",
    "NESTED",
    "REQUIRED",
    "SUPPORTS"
   ],
   "a": 2,
   "e": "REQUIRED tham gia TX hiện có hoặc tạo mới nếu chưa có."
  },
  {
   "q": "REQUIRES_NEW làm gì với transaction hiện tại?",
   "o": [
    "Tham gia vào nó",
    "Rollback nó",
    "Bỏ qua transaction mới",
    "Suspend nó và tạo transaction mới độc lập"
   ],
   "a": 3,
   "e": "REQUIRES_NEW luôn tạo transaction mới, tạm treo transaction cũ."
  },
  {
   "q": "Propagation nào tạo savepoint trong transaction hiện tại?",
   "o": [
    "NESTED",
    "REQUIRES_NEW",
    "SUPPORTS",
    "NEVER"
   ],
   "a": 0,
   "e": "NESTED dùng savepoint để rollback cục bộ."
  },
  {
   "q": "Propagation nào ném exception nếu KHÔNG có transaction đang chạy?",
   "o": [
    "SUPPORTS",
    "MANDATORY",
    "NOT_SUPPORTED",
    "REQUIRED"
   ],
   "a": 1,
   "e": "MANDATORY bắt buộc phải có TX sẵn."
  },
  {
   "q": "Propagation nào ném exception nếu ĐANG có transaction?",
   "o": [
    "MANDATORY",
    "NOT_SUPPORTED",
    "NEVER",
    "SUPPORTS"
   ],
   "a": 2,
   "e": "NEVER không cho phép có TX; có thì ném exception."
  },
  {
   "q": "NOT_SUPPORTED khác NEVER ở điểm nào?",
   "o": [
    "NOT_SUPPORTED ném exception nếu có TX; NEVER tạm ngừng",
    "Hai cái giống hệt nhau",
    "NOT_SUPPORTED luôn tạo TX mới",
    "NOT_SUPPORTED tạm ngừng TX hiện có rồi chạy non-transactional; NEVER ném exception nếu có TX"
   ],
   "a": 3,
   "e": "Cả hai chạy không TX nhưng xử lý TX hiện có khác nhau."
  },
  {
   "q": "SUPPORTS hoạt động thế nào?",
   "o": [
    "Tham gia TX nếu có, nếu không thì chạy không TX",
    "Luôn tạo TX mới",
    "Luôn ném exception khi không có TX",
    "Luôn ném exception khi có TX"
   ],
   "a": 0,
   "e": "SUPPORTS linh hoạt: có thì tham gia, không thì thôi."
  },
  {
   "q": "Trong placeOrder (@Transactional, REQUIRED) gọi payment.charge() (REQUIRES_NEW) bị lỗi nhưng được catch. Order ra sao?",
   "o": [
    "Order chắc chắn rollback",
    "Order vẫn có thể commit",
    "Order bị treo vĩnh viễn",
    "Payment commit còn order bị xóa bắt buộc"
   ],
   "a": 1,
   "e": "Hai transaction độc lập; lỗi payment bị catch không làm rollback order."
  },
  {
   "q": "Với NESTED, khi child() ném exception nhưng parent catch, điều gì xảy ra?",
   "o": [
    "Toàn bộ parent chắc chắn rollback",
    "Parent commit rồi child rollback hoàn toàn độc lập như REQUIRES_NEW",
    "Chỉ rollback đến savepoint của child, parent tiếp tục",
    "Savepoint bị bỏ qua"
   ],
   "a": 2,
   "e": "NESTED cho phép rollback cục bộ về savepoint."
  },
  {
   "q": "Mặc định, @Transactional rollback với loại exception nào?",
   "o": [
    "Mọi checked exception",
    "Chỉ IOException",
    "Không rollback gì cả",
    "RuntimeException và Error"
   ],
   "a": 3,
   "e": "Checked exception mặc định không rollback."
  },
  {
   "q": "Method ném IOException (checked) trong @Transactional mặc định sẽ?",
   "o": [
    "Commit, không rollback",
    "Rollback",
    "Suspend transaction",
    "Ném thêm AccessDeniedException"
   ],
   "a": 0,
   "e": "Cần rollbackFor để ép rollback checked exception."
  },
  {
   "q": "Làm thế nào để rollback khi gặp IOException?",
   "o": [
    "@Transactional(noRollbackFor = IOException.class)",
    "@Transactional(rollbackFor = IOException.class)",
    "@Transactional(readOnly = true)",
    "@Transactional(timeout = 0)"
   ],
   "a": 1,
   "e": "rollbackFor mở rộng rule rollback cho checked exception."
  },
  {
   "q": "noRollbackFor dùng để làm gì?",
   "o": [
    "Ép rollback với checked exception",
    "Đặt timeout",
    "Ngăn rollback với một exception cụ thể (thường là runtime)",
    "Chọn isolation"
   ],
   "a": 2,
   "e": "noRollbackFor loại trừ exception khỏi rule rollback."
  },
  {
   "q": "Nếu catch exception trong method @Transactional và không ném lại, điều gì xảy ra mặc định?",
   "o": [
    "Transaction rollback",
    "Transaction treo",
    "Ném UnexpectedRollbackException luôn",
    "Transaction commit như bình thường"
   ],
   "a": 3,
   "e": "Proxy không thấy exception nên không rollback."
  },
  {
   "q": "Cách đánh dấu rollback thủ công khi đã catch exception là gì?",
   "o": [
    "TransactionAspectSupport.currentTransactionStatus().setRollbackOnly()",
    "Gọi System.gc()",
    "Đặt readOnly=true",
    "Dùng @Lazy"
   ],
   "a": 0,
   "e": "setRollbackOnly đánh dấu transaction chỉ được phép rollback."
  },
  {
   "q": "readOnly=true có tác dụng gì?",
   "o": [
    "Cấm hoàn toàn mọi lệnh SQL",
    "Hint cho provider: tránh flush không cần thiết và tối ưu cho truy vấn",
    "Tự động thêm cache",
    "Tăng isolation level"
   ],
   "a": 1,
   "e": "readOnly là hint tối ưu, không thay thế việc tách đọc/ghi."
  },
  {
   "q": "@Async method và transaction của caller quan hệ thế nào?",
   "o": [
    "Tự động kế thừa transaction của caller",
    "Chia sẻ cùng connection với caller",
    "Chạy thread khác nên không kế thừa transaction của caller",
    "Luôn rollback cùng caller"
   ],
   "a": 2,
   "e": "Transaction gắn với thread (ThreadLocal) nên async không kế thừa."
  },
  {
   "q": "Transaction trong Spring WebFlux/R2DBC được quản lý bằng gì?",
   "o": [
    "ThreadLocal như servlet",
    "Proxy JDK bắt buộc",
    "Không có transaction",
    "Reactor context và TransactionalOperator"
   ],
   "a": 3,
   "e": "Reactive không dựa trên thread-local nên dùng reactor context."
  },
  {
   "q": "Khi có nhiều DataSource, chọn transaction manager bằng cách nào?",
   "o": [
    "@Transactional(transactionManager = \"txManagerA\")",
    "@Primary bắt buộc ở tầng controller",
    "Không thể chọn",
    "Dùng @Async"
   ],
   "a": 0,
   "e": "Tham chiếu theo tên bean PlatformTransactionManager."
  },
  {
   "q": "Vì sao không nên đặt @Transactional ở controller layer?",
   "o": [
    "Controller không thể là bean",
    "Giữ kết nối DB lâu và dễ lỗi N+1 khi lazy loading",
    "Spring cấm",
    "Làm mất CSRF"
   ],
   "a": 1,
   "e": "Nên đặt ở service layer."
  },
  {
   "q": "Pitfall nào liên quan @Transactional trên interface?",
   "o": [
    "Luôn hiệu lực trong mọi trường hợp",
    "Bắt buộc dùng private",
    "Có thể không hiệu lực với CGLIB; nên đặt trên class/method public",
    "Chỉ dùng với static"
   ],
   "a": 2,
   "e": "Đặt trên class/method public là an toàn nhất."
  },
  {
   "q": "Khuyến nghị nào về open-in-view?",
   "o": [
    "Luôn bật để tránh lỗi mọi nơi",
    "Bật để tăng tốc DB",
    "Bắt buộc với reactive",
    "Cân nhắc tắt spring.jpa.open-in-view=false"
   ],
   "a": 3,
   "e": "Open-in-view dễ gây truy cập lazy ngoài TX không chủ ý."
  },
  {
   "q": "Method nào KHÔNG được proxy để áp dụng @Transactional?",
   "o": [
    "private, final hoặc static method",
    "public method của class bình thường",
    "protected method (CGLIB)",
    "Method gọi từ bean khác"
   ],
   "a": 0,
   "e": "Proxy không áp dụng cho private/final/static."
  }
 ]
};
