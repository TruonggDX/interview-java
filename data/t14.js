window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t14"] = {
 "essays": [
  {
   "q": "AOP là gì? Cross-cutting concern là gì?",
   "a": "AOP (Aspect-Oriented Programming) là mô hình lập trình tách các mối quan tâm xuyên suốt (cross-cutting concerns) khỏi logic nghiệp vụ chính. Cross-cutting concern là chức năng cần ở nhiều nơi nhưng không thuộc nghiệp vụ cốt lõi như logging, security, transaction management, caching. Chúng được đóng gói vào các module riêng gọi là Aspect, tránh lặp code.",
   "kw": [
    [
     "aop",
     "aspect-oriented",
     "hướng khía cạnh"
    ],
    [
     "cross-cutting",
     "xuyên suốt"
    ],
    [
     "logging",
     "log"
    ],
    [
     "transaction"
    ],
    [
     "aspect"
    ]
   ]
  },
  {
   "q": "Giải thích các khái niệm Aspect, Join Point, Advice, Pointcut trong Spring AOP.",
   "a": "Aspect là module (class có @Aspect) chứa code cho một cross-cutting concern. Join Point là một điểm trong quá trình thực thi chương trình; trong Spring AOP luôn là việc thực thi một method. Advice là hành động aspect thực hiện tại join point (Before, After, AfterReturning, AfterThrowing, Around). Pointcut là biểu thức chọn các join point mà advice áp dụng, giống mệnh đề WHERE.",
   "kw": [
    [
     "aspect"
    ],
    [
     "join point",
     "joinpoint"
    ],
    [
     "advice"
    ],
    [
     "pointcut"
    ],
    [
     "method",
     "phương thức"
    ]
   ]
  },
  {
   "q": "Spring AOP hoạt động thế nào thông qua proxy?",
   "a": "Spring tạo đối tượng proxy bao quanh bean gốc và inject proxy thay vì bean thật. Khi gọi method trên proxy, proxy chạy các advice tương ứng trước/sau rồi ủy quyền cho method của bean gốc.",
   "kw": [
    [
     "proxy"
    ],
    [
     "bean gốc",
     "target",
     "đối tượng đích"
    ],
    [
     "advice"
    ],
    [
     "inject"
    ],
    [
     "ủy quyền",
     "delegate"
    ]
   ]
  },
  {
   "q": "Bạn đã dùng AOP khi nào? Cho ví dụ gián tiếp và trực tiếp.",
   "a": "Gián tiếp: gần như luôn dùng khi làm việc với Spring, điển hình là @Transactional, Spring tạo proxy và advice around bắt đầu transaction, commit khi thành công hoặc rollback khi có exception. Trực tiếp: tự viết Aspect cho logging (tên method, tham số, thời gian thực thi cho tầng service/controller) hoặc auditing (ai làm hành động quan trọng, lúc nào).",
   "kw": [
    [
     "@transactional",
     "transaction"
    ],
    [
     "proxy"
    ],
    [
     "logging",
     "log"
    ],
    [
     "auditing",
     "audit"
    ],
    [
     "aspect"
    ]
   ]
  },
  {
   "q": "Liệt kê và phân biệt 5 loại advice trong Spring AOP.",
   "a": "@Before chạy trước join point. @After chạy sau join point dù thành công hay ném exception (giống finally). @AfterReturning chỉ chạy khi join point hoàn thành thành công. @AfterThrowing chỉ chạy khi join point ném exception. @Around bao quanh join point, mạnh nhất: có thể quyết định gọi proceed() hay không, đổi tham số và đổi kết quả trả về.",
   "kw": [
    [
     "@before",
     "before"
    ],
    [
     "@after",
     "after"
    ],
    [
     "@afterreturning",
     "afterreturning"
    ],
    [
     "@afterthrowing",
     "afterthrowing"
    ],
    [
     "@around",
     "around"
    ],
    [
     "proceed"
    ]
   ]
  },
  {
   "q": "Vai trò của ProceedingJoinPoint.proceed() trong advice @Around?",
   "a": "proceed() gọi method gốc (join point). Advice @Around chỉ có ProceedingJoinPoint, nên phải gọi proceed() và trả về kết quả; nếu không gọi thì method gốc không chạy. Code trước proceed() chạy như before, sau proceed() chạy như after, và có thể thay đổi giá trị trả về.",
   "kw": [
    [
     "proceed"
    ],
    [
     "proceedingjoinpoint"
    ],
    [
     "@around",
     "around"
    ],
    [
     "method gốc",
     "original",
     "target"
    ],
    [
     "return",
     "trả về",
     "kết quả"
    ]
   ]
  },
  {
   "q": "Pointcut là gì? Viết ví dụ expression chọn mọi method trong package service và giải thích @annotation.",
   "a": "Pointcut là biểu thức xác định join point nào được áp dụng advice. Ví dụ execution(* com.example.service.*.*(..)) chọn mọi method của mọi class trong package service. @annotation(com.example.Loggable) chọn các method được gắn annotation Loggable. Có thể tái sử dụng bằng @Pointcut trên một method rỗng rồi tham chiếu tên.",
   "kw": [
    [
     "pointcut"
    ],
    [
     "execution"
    ],
    [
     "@annotation",
     "annotation"
    ],
    [
     "@pointcut",
     "reusable",
     "tái sử dụng"
    ]
   ]
  },
  {
   "q": "Làm thế nào dùng AOP để ghi log thời gian thực thi bằng custom annotation?",
   "a": "Tạo annotation @Loggable (@Target METHOD, @Retention RUNTIME). Viết @Aspect @Component với advice @Around(\"@annotation(Loggable)\"): ghi start time, gọi joinPoint.proceed(), tính thời gian và log, rồi trả về kết quả. Gắn @Loggable lên method cần log. Cách khác là pointcut execution cho cả package service.",
   "kw": [
    [
     "@interface",
     "annotation",
     "loggable"
    ],
    [
     "@around",
     "around"
    ],
    [
     "proceed"
    ],
    [
     "@aspect",
     "aspect"
    ],
    [
     "thời gian",
     "time",
     "execution"
    ]
   ]
  },
  {
   "q": "Lợi ích của AOP là gì?",
   "a": "Tách biệt mối quan tâm (separation of concerns), giảm trùng lặp code do tập trung logging/security vào một nơi, dễ bảo trì khi đổi cross-cutting logic, tăng tính module hóa, và business logic gọn hơn nên dễ test.",
   "kw": [
    [
     "separation of concerns",
     "tách biệt"
    ],
    [
     "trùng lặp",
     "duplication",
     "lặp"
    ],
    [
     "bảo trì",
     "maintain"
    ],
    [
     "module"
    ],
    [
     "test"
    ]
   ]
  },
  {
   "q": "Proxy-based AOP của Spring khác AspectJ weaving thế nào?",
   "a": "Proxy-based (mặc định) tạo proxy quanh bean, chỉ intercept lời gọi method public/protected đi qua proxy, không bắt được self-invocation, constructor hay field access; đơn giản, không cần weaving. AspectJ dệt advice vào bytecode (compile-time hoặc load-time), bắt được nhiều join point hơn (constructor, field get/set, gọi nội bộ) nhưng phức tạp, cần plugin/agent.",
   "kw": [
    [
     "proxy"
    ],
    [
     "aspectj"
    ],
    [
     "weav",
     "dệt"
    ],
    [
     "self-invocation",
     "gọi nội bộ",
     "internal call"
    ],
    [
     "constructor"
    ],
    [
     "bytecode",
     "compile-time",
     "load-time"
    ]
   ]
  },
  {
   "q": "Khi nào nên chọn AspectJ thay vì Spring AOP mặc định? Cấu hình LTW cơ bản?",
   "a": "Khi cần bắt join point mà proxy không hỗ trợ (gọi nội bộ, constructor, field access) hoặc cần hiệu năng/độ phủ cao. Load-time weaving cấu hình bằng spring-instrument agent và @EnableLoadTimeWeaving.",
   "kw": [
    [
     "aspectj"
    ],
    [
     "gọi nội bộ",
     "self-invocation",
     "constructor"
    ],
    [
     "load-time",
     "ltw"
    ],
    [
     "spring-instrument",
     "agent"
    ],
    [
     "@enableloadtimeweaving",
     "enableloadtimeweaving"
    ]
   ]
  },
  {
   "q": "Tại sao @Transactional không chạy khi gọi method nội bộ (self-invocation)?",
   "a": "Vì Spring AOP dùng proxy: lời gọi this.someTxMethod() đi thẳng vào đối tượng thật, không qua proxy nên advice transaction không áp dụng.",
   "kw": [
    [
     "proxy"
    ],
    [
     "this"
    ],
    [
     "self-invocation",
     "gọi nội bộ",
     "cùng class",
     "cùng lớp"
    ],
    [
     "advice",
     "aop"
    ]
   ]
  },
  {
   "q": "Có những cách nào khắc phục vấn đề self-invocation?",
   "a": "Tách method sang bean khác rồi inject để gọi qua proxy; hoặc lấy proxy hiện tại bằng ((MyService) AopContext.currentProxy()).method() (cần exposeProxy=true); hoặc dùng AspectJ weaving (ít dùng trong Boot app).",
   "kw": [
    [
     "bean khác",
     "another bean",
     "tách",
     "refactor"
    ],
    [
     "aopcontext",
     "currentproxy"
    ],
    [
     "exposeproxy"
    ],
    [
     "aspectj",
     "weaving"
    ]
   ]
  },
  {
   "q": "Nêu các pitfall thường gặp với Spring AOP.",
   "a": "final class/method không thể override bởi CGLIB; private method không được proxy; self-invocation không kích hoạt advice; cần proxyTargetClass=true để ép CGLIB khi class không có interface; trong @Around nên dùng try/finally để cleanup/log khi proceed() ném lỗi; pointcut quá rộng ảnh hưởng hiệu năng.",
   "kw": [
    [
     "final"
    ],
    [
     "private"
    ],
    [
     "self-invocation",
     "internal call",
     "gọi nội bộ"
    ],
    [
     "proxytargetclass",
     "cglib"
    ],
    [
     "try/finally",
     "finally"
    ],
    [
     "pointcut rộng",
     "hiệu năng",
     "performance"
    ]
   ]
  },
  {
   "q": "Làm thế nào sắp thứ tự thực thi nhiều Aspect? Thứ tự khuyến nghị?",
   "a": "Dùng @Order(n) hoặc implement Ordered; số nhỏ chạy trước. Thứ tự thường khuyến nghị: transaction/security, rồi validation, rồi logging/metrics.",
   "kw": [
    [
     "@order",
     "order",
     "ordered"
    ],
    [
     "số nhỏ",
     "nhỏ hơn",
     "lower",
     "chạy trước"
    ],
    [
     "transaction",
     "security"
    ],
    [
     "validation"
    ],
    [
     "logging",
     "metrics"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "AOP chủ yếu giải quyết vấn đề gì?",
   "o": [
    "Tách các cross-cutting concern khỏi logic nghiệp vụ",
    "Tăng tốc độ truy vấn database",
    "Quản lý kết nối mạng",
    "Biên dịch code nhanh hơn"
   ],
   "a": 0,
   "e": "AOP đóng gói logging, security, transaction... thành aspect riêng."
  },
  {
   "q": "Chức năng nào là ví dụ điển hình của cross-cutting concern?",
   "o": [
    "Tính tổng đơn hàng",
    "Logging",
    "Mapping DTO sang entity cụ thể của một use case",
    "Công thức tính thuế của một sản phẩm"
   ],
   "a": 1,
   "e": "Logging cần ở nhiều nơi và không phải nghiệp vụ cốt lõi."
  },
  {
   "q": "Trong Spring AOP, join point luôn là gì?",
   "o": [
    "Việc truy cập một field",
    "Việc gọi constructor",
    "Việc thực thi một method",
    "Việc ném exception ở bất kỳ đâu"
   ],
   "a": 2,
   "e": "Spring AOP chỉ hỗ trợ method execution join point."
  },
  {
   "q": "Pointcut được ví như thành phần nào trong SQL?",
   "o": [
    "Mệnh đề ORDER BY",
    "Câu lệnh INSERT",
    "Khóa ngoại",
    "Mệnh đề WHERE lọc join point"
   ],
   "a": 3,
   "e": "Pointcut lọc ra các join point sẽ áp dụng advice."
  },
  {
   "q": "Advice nào chạy sau join point bất kể thành công hay thất bại?",
   "o": [
    "@After",
    "@AfterReturning",
    "@AfterThrowing",
    "@Before"
   ],
   "a": 0,
   "e": "@After tương tự finally, chạy cả khi có exception."
  },
  {
   "q": "Advice nào chỉ chạy khi method kết thúc thành công và cho phép nhận giá trị trả về?",
   "o": [
    "@After",
    "@AfterReturning",
    "@AfterThrowing",
    "@Before"
   ],
   "a": 1,
   "e": "@AfterReturning(returning=\"result\") nhận kết quả khi thành công."
  },
  {
   "q": "@AfterThrowing được kích hoạt khi nào?",
   "o": [
    "Khi join point trả về thành công",
    "Trước khi method chạy",
    "Khi join point ném exception",
    "Luôn luôn sau mỗi lời gọi"
   ],
   "a": 2,
   "e": "Advice này chỉ chạy khi method ném exception."
  },
  {
   "q": "Advice nào mạnh nhất và có thể quyết định có gọi method gốc hay không?",
   "o": [
    "@Before",
    "@After",
    "@AfterReturning",
    "@Around"
   ],
   "a": 3,
   "e": "@Around bao quanh join point và điều khiển việc proceed()."
  },
  {
   "q": "Trong advice @Around, nếu quên gọi joinPoint.proceed() thì điều gì xảy ra?",
   "o": [
    "Method gốc không được thực thi",
    "Method gốc chạy hai lần",
    "Spring tự gọi proceed()",
    "Ném NoSuchMethodError"
   ],
   "a": 0,
   "e": "proceed() là thứ gọi method gốc; thiếu nó target bị bỏ qua."
  },
  {
   "q": "Kiểu tham số nào bắt buộc cho method advice @Around để gọi được method gốc?",
   "o": [
    "JoinPoint",
    "ProceedingJoinPoint",
    "Object[]",
    "Method"
   ],
   "a": 1,
   "e": "Chỉ ProceedingJoinPoint có proceed()."
  },
  {
   "q": "Code sau trả về gì?\n@Around(\"execution(* com.example.service.*.*(..))\")\npublic Object a(ProceedingJoinPoint jp) throws Throwable {\n  jp.proceed();\n  return null;\n}",
   "o": [
    "Caller nhận kết quả gốc của method",
    "Lỗi biên dịch",
    "Method gốc vẫn chạy nhưng caller luôn nhận null",
    "Method gốc không chạy"
   ],
   "a": 2,
   "e": "Advice nuốt kết quả và trả về null thay vì kết quả proceed()."
  },
  {
   "q": "Pointcut execution(* get*(..)) chọn gì?",
   "o": [
    "Chỉ method getter của một class cụ thể",
    "Mọi field bắt đầu bằng get",
    "Mọi class có tên bắt đầu bằng get",
    "Các method có tên bắt đầu bằng get, mọi kiểu trả về, mọi tham số"
   ],
   "a": 3,
   "e": "Pattern get*(..) khớp tên method, với (..) là bất kỳ tham số."
  },
  {
   "q": "Biểu thức @annotation(com.example.Loggable) chọn gì?",
   "o": [
    "Các method được gắn @Loggable",
    "Mọi class trong package com.example",
    "Mọi field có Loggable",
    "Mọi bean có tên Loggable"
   ],
   "a": 0,
   "e": "@annotation lọc join point theo annotation trên method."
  },
  {
   "q": "Cách tái sử dụng một pointcut ở nhiều advice là gì?",
   "o": [
    "Copy expression vào mọi advice",
    "Khai báo method rỗng với @Pointcut rồi tham chiếu tên method",
    "Dùng @Lazy",
    "Dùng biến static"
   ],
   "a": 1,
   "e": "@Pointcut định nghĩa tên dùng lại được."
  },
  {
   "q": "Để @annotation(Loggable) hoạt động, annotation Loggable cần có điều kiện gì?",
   "o": [
    "@Retention(RetentionPolicy.SOURCE)",
    "@Documented bắt buộc",
    "@Retention(RetentionPolicy.RUNTIME)",
    "Phải là interface thường, không phải @interface"
   ],
   "a": 2,
   "e": "Spring đọc annotation qua reflection lúc chạy nên cần RUNTIME retention."
  },
  {
   "q": "Spring AOP hoạt động bằng cơ chế nào?",
   "o": [
    "Sửa bytecode lúc compile mặc định",
    "Thay thế JVM",
    "Sửa file .class sau deploy",
    "Tạo proxy bao quanh bean đích"
   ],
   "a": 3,
   "e": "Mặc định Spring dùng proxy, không dệt bytecode."
  },
  {
   "q": "Khi gọi method của bean Spring có advice, thực tế caller gọi vào đâu?",
   "o": [
    "Proxy, sau đó proxy ủy quyền tới bean gốc",
    "Trực tiếp bean gốc, advice chạy trong thread khác",
    "Trực tiếp database",
    "Một ApplicationContext khác"
   ],
   "a": 0,
   "e": "Spring inject proxy thay vì bean gốc."
  },
  {
   "q": "@Transactional hoạt động nhờ cơ chế nào ở phía sau?",
   "o": [
    "Reflection để sửa field",
    "AOP với advice @Around bao quanh method",
    "Annotation processor lúc compile",
    "Thread pool riêng"
   ],
   "a": 1,
   "e": "Proxy với advice around mở transaction, commit/rollback."
  },
  {
   "q": "Lợi ích nào KHÔNG phải của AOP?",
   "o": [
    "Giảm trùng lặp code",
    "Tăng tính module hóa",
    "Tăng tốc độ thực thi của mọi method",
    "Tách business logic khỏi logic hệ thống"
   ],
   "a": 2,
   "e": "AOP thêm một lớp proxy nên không làm method chạy nhanh hơn."
  },
  {
   "q": "Phát biểu nào về proxy-based AOP của Spring là ĐÚNG?",
   "o": [
    "Intercept được cả constructor và field access",
    "Intercept được gọi nội bộ trong cùng instance",
    "Cần compile-time weaving",
    "Không intercept được constructor và field access"
   ],
   "a": 3,
   "e": "Proxy chỉ chặn lời gọi method qua proxy."
  },
  {
   "q": "Điều nào đúng về AspectJ weaving?",
   "o": [
    "Dệt advice vào bytecode, bắt được constructor, field và gọi nội bộ",
    "Chỉ tạo proxy runtime",
    "Không cần cấu hình gì",
    "Chỉ intercept method public"
   ],
   "a": 0,
   "e": "AspectJ chỉnh bytecode nên bắt được nhiều join point hơn."
  },
  {
   "q": "Cấu hình load-time weaving cơ bản cần gì?",
   "o": [
    "@EnableAspectJAutoProxy",
    "spring-instrument agent và @EnableLoadTimeWeaving",
    "@EnableCaching",
    "Chỉ cần @Aspect"
   ],
   "a": 1,
   "e": "LTW dùng agent instrument và annotation @EnableLoadTimeWeaving."
  },
  {
   "q": "Vì sao this.txMethod() trong cùng class không kích hoạt @Transactional?",
   "o": [
    "Vì method txMethod luôn private",
    "Vì Spring cấm @Transactional lồng nhau",
    "Lời gọi đi thẳng vào đối tượng thật, không qua proxy",
    "Vì JVM inline method"
   ],
   "a": 2,
   "e": "Advice được áp dụng ở proxy, self-invocation bỏ qua proxy."
  },
  {
   "q": "Cách nào KHÔNG giúp khắc phục self-invocation?",
   "o": [
    "Tách method sang bean khác rồi inject",
    "Dùng AopContext.currentProxy()",
    "Dùng AspectJ weaving",
    "Thêm @Order(1) cho class"
   ],
   "a": 3,
   "e": "@Order chỉ sắp thứ tự aspect, không thay đổi việc gọi có qua proxy hay không."
  },
  {
   "q": "Để dùng AopContext.currentProxy() cần bật gì?",
   "o": [
    "exposeProxy=true",
    "proxyTargetClass=false",
    "@Lazy",
    "@Primary"
   ],
   "a": 0,
   "e": "Phải expose proxy hiện tại vào ThreadLocal để lấy được."
  },
  {
   "q": "Class có method final bị CGLIB proxy sẽ gặp vấn đề gì?",
   "o": [
    "CGLIB tự gỡ final",
    "CGLIB không override được final nên advice không áp dụng",
    "Advice áp dụng bình thường",
    "Spring ném lỗi biên dịch"
   ],
   "a": 1,
   "e": "CGLIB dùng subclass nên không thể override final class/method."
  },
  {
   "q": "Advice có áp dụng được cho private method trong Spring AOP không?",
   "o": [
    "Có, nhờ reflection",
    "Có, nếu dùng @Around",
    "Không, vì proxy không truy cập được private method",
    "Có, nếu class là final"
   ],
   "a": 2,
   "e": "Proxy chỉ intercept public/protected method."
  },
  {
   "q": "Khi bean không có interface nhưng muốn ép dùng CGLIB, cấu hình nào đúng?",
   "o": [
    "exposeProxy=true",
    "@Lazy(false)",
    "@Primary",
    "proxyTargetClass=true"
   ],
   "a": 3,
   "e": "proxyTargetClass=true ép proxy theo class bằng CGLIB."
  },
  {
   "q": "Trong @Around, vì sao nên dùng try/finally quanh proceed()?",
   "o": [
    "Để cleanup/logging vẫn chạy nếu proceed() ném exception",
    "Để tăng tốc proceed()",
    "Để proceed() chạy hai lần",
    "Để bỏ qua exception"
   ],
   "a": 0,
   "e": "Exception phá luồng nên finally đảm bảo bước dọn dẹp luôn chạy."
  },
  {
   "q": "Pointcut quá rộng có thể gây ra điều gì?",
   "o": [
    "Lỗi biên dịch",
    "Ảnh hưởng hiệu năng vì advice áp dụng cho quá nhiều method",
    "Bean bị xóa",
    "Tắt proxy"
   ],
   "a": 1,
   "e": "Pointcut quá tổng quát làm nhiều lời gọi đi qua advice không cần thiết."
  },
  {
   "q": "Với @Order, Aspect nào chạy trước?",
   "o": [
    "Aspect có số lớn hơn",
    "Aspect tên theo alphabet",
    "Aspect có số nhỏ hơn",
    "Aspect khai báo cuối"
   ],
   "a": 2,
   "e": "Giá trị @Order nhỏ có ưu tiên cao hơn."
  },
  {
   "q": "Thứ tự khuyến nghị giữa các Aspect là?",
   "o": [
    "Logging/metrics, validation, transaction/security",
    "Validation, logging/metrics, transaction/security",
    "Logging/metrics, transaction/security, validation",
    "Transaction/security, validation, logging/metrics"
   ],
   "a": 3,
   "e": "Tài liệu khuyến nghị transaction/security trước, rồi validation, cuối cùng logging/metrics."
  },
  {
   "q": "Hai aspect @Order(1) TransactionAspect và @Order(2) LoggingAspect cùng áp dụng vào một method. Aspect nào bao ngoài cùng?",
   "o": [
    "TransactionAspect",
    "LoggingAspect",
    "Không xác định",
    "Cả hai chạy song song"
   ],
   "a": 0,
   "e": "Order nhỏ hơn có ưu tiên cao nhất, nằm ngoài cùng."
  },
  {
   "q": "Trong Spring AOP, annotation nào đánh dấu class là Aspect?",
   "o": [
    "@Advice",
    "@Aspect",
    "@Pointcut",
    "@JoinPoint"
   ],
   "a": 1,
   "e": "@Aspect đánh dấu class chứa advice/pointcut; thường kèm @Component để thành bean."
  },
  {
   "q": "Vì sao Aspect thường gắn thêm @Component?",
   "o": [
    "Để nó trở thành prototype",
    "Để tắt proxy",
    "Để Spring đăng ký nó thành bean và áp dụng",
    "Để thành interface"
   ],
   "a": 2,
   "e": "@Aspect không tự đăng ký bean; cần @Component hoặc khai báo @Bean."
  },
  {
   "q": "Ví dụ nào là lợi ích của việc dùng @Around cho logging thời gian?",
   "o": [
    "Phải sửa từng method",
    "Không thể lấy kết quả",
    "Không thể log tham số",
    "Một chỗ duy nhất đo thời gian của mọi method service"
   ],
   "a": 3,
   "e": "Aspect gom việc đo thời gian, không cần chèn code vào từng method."
  },
  {
   "q": "JoinPoint.getArgs() trả về gì?",
   "o": [
    "Mảng các tham số của method đang được gọi",
    "Giá trị trả về của method",
    "Tên class",
    "Exception ném ra"
   ],
   "a": 0,
   "e": "getArgs() trả mảng Object của đối số của method."
  },
  {
   "q": "Điều nào sau đây đúng về self-invocation và AspectJ?",
   "o": [
    "AspectJ không thể intercept self-invocation",
    "AspectJ weaving có thể intercept self-invocation",
    "AspectJ cần tạo proxy giống Spring AOP",
    "AspectJ chỉ chạy lúc test"
   ],
   "a": 1,
   "e": "Vì advice được dệt vào bytecode nên không phụ thuộc vào proxy."
  },
  {
   "q": "Advice nào phù hợp nhất để đo thời gian thực thi của một method?",
   "o": [
    "@Before",
    "@AfterReturning",
    "@Around",
    "@AfterThrowing"
   ],
   "a": 2,
   "e": "Cần mốc thời gian trước và sau proceed() nên dùng @Around."
  }
 ]
};
