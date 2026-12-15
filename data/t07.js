window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t07"] = {
 "essays": [
  {
   "q": "Kể tên các tính năng mới nổi bật của Java 8.",
   "a": "Java 8 đưa nhiều khái niệm lập trình hàm vào Java: Lambda Expressions, Stream API, Functional Interfaces (@FunctionalInterface, java.util.function), Default Methods trong interface, lớp Optional và New Date and Time API (java.time). Ngoài ra còn có method reference (::), cú pháp rút gọn của lambda.",
   "kw": [
    [
     "lambda"
    ],
    [
     "stream"
    ],
    [
     "functional interface"
    ],
    [
     "default method"
    ],
    [
     "optional"
    ],
    [
     "java.time",
     "date and time",
     "date time"
    ]
   ]
  },
  {
   "q": "Lambda Expression là gì và có lợi ích gì?",
   "a": "Lambda là hàm ẩn danh (anonymous function) viết ngắn gọn, giúp code dễ đọc hơn, đặc biệt khi làm việc với collections. Lambda dùng kiểu đích là một functional interface, compiler tự chuyển lambda thành instance của interface đó.\nVí dụ: Function<String,Integer> f = s -> s.length();",
   "kw": [
    [
     "ẩn danh",
     "anonymous"
    ],
    [
     "ngắn gọn",
     "gọn",
     "concise"
    ],
    [
     "functional interface"
    ],
    [
     "collection"
    ]
   ]
  },
  {
   "q": "Stream API là gì? Phân biệt intermediate và terminal operation.",
   "a": "Stream API là cách xử lý tập dữ liệu theo kiểu khai báo (declarative). Intermediate operations (filter, map, sorted) trả về stream mới và chỉ được thực thi khi có terminal operation. Terminal operations (forEach, collect, reduce) kích hoạt xử lý và kết thúc pipeline.",
   "kw": [
    [
     "declarative",
     "khai báo"
    ],
    [
     "intermediate",
     "trung gian"
    ],
    [
     "terminal",
     "kết thúc"
    ],
    [
     "filter",
     "map"
    ],
    [
     "collect",
     "reduce",
     "foreach"
    ]
   ]
  },
  {
   "q": "So sánh Stream và for loop.",
   "a": "for loop là imperative: tự viết chi tiết cách lặp, trộn lẫn lọc/biến đổi trong một khối nên dễ phức tạp, khó chuyển sang song song an toàn, và thực thi ngay. Stream là declarative: chỉ mô tả cái cần làm, mỗi thao tác (filter, map, reduce) một nhiệm vụ, dễ đọc, dễ chuyển song song bằng parallel(), và có lazy evaluation cho phép tối ưu.",
   "kw": [
    [
     "imperative",
     "mệnh lệnh"
    ],
    [
     "declarative",
     "khai báo"
    ],
    [
     "lazy"
    ],
    [
     "song song",
     "parallel"
    ],
    [
     "dễ đọc",
     "readable",
     "ngắn gọn"
    ]
   ]
  },
  {
   "q": "Lazy evaluation trong Stream nghĩa là gì?",
   "a": "Các intermediate operation không chạy ngay khi gọi mà chỉ được thực hiện khi một terminal operation được gọi. Nhờ đó Stream có thể tối ưu hiệu suất (ví dụ gộp thao tác, dừng sớm). for loop thì mọi thứ thực thi ngay lập tức.",
   "kw": [
    [
     "lazy",
     "trì hoãn"
    ],
    [
     "intermediate",
     "trung gian"
    ],
    [
     "terminal",
     "kết thúc"
    ],
    [
     "tối ưu",
     "optimiz"
    ]
   ]
  },
  {
   "q": "So sánh Stream và ParallelStream.",
   "a": "Stream xử lý tuần tự trên một luồng và đảm bảo thứ tự xử lý. ParallelStream chia collection thành nhiều phần, mỗi phần xử lý trên một luồng riêng trong ForkJoinPool chung rồi kết hợp kết quả. Thích hợp khi dữ liệu rất lớn, thao tác tốn thời gian và độc lập, CPU đa lõi.",
   "kw": [
    [
     "tuần tự",
     "sequential"
    ],
    [
     "song song",
     "parallel"
    ],
    [
     "forkjoinpool",
     "fork join",
     "fork/join"
    ],
    [
     "đa lõi",
     "multi-core",
     "multicore"
    ]
   ]
  },
  {
   "q": "Khi nào nên và không nên dùng ParallelStream?",
   "a": "Nên dùng khi tập dữ liệu rất lớn, thao tác trên mỗi phần tử tốn thời gian và độc lập (không chia sẻ trạng thái), và có CPU đa lõi. Với dữ liệu nhỏ hoặc thao tác đơn giản, overhead quản lý luồng, chia tách và kết hợp có thể làm chậm hơn Stream tuần tự.",
   "kw": [
    [
     "dữ liệu lớn",
     "tập dữ liệu rất lớn",
     "large"
    ],
    [
     "độc lập",
     "không có trạng thái chia sẻ",
     "stateless",
     "shared state"
    ],
    [
     "overhead"
    ],
    [
     "đa lõi",
     "multi-core",
     "multicore"
    ]
   ]
  },
  {
   "q": "So sánh lập trình hướng đối tượng (OOP) và lập trình hàm (FP).",
   "a": "OOP lấy đối tượng (dữ liệu + hành vi) làm cốt lõi, dựa vào mutable state, concurrency khó hơn vì cần locking. FP lấy hàm làm first-class citizen, tránh side effects, ưu tiên immutability, luồng dữ liệu rõ ràng và dùng pure functions nên an toàn khi chạy song song. Java là OOP nhưng từ Java 8 tích hợp nhiều khái niệm FP.",
   "kw": [
    [
     "object",
     "đối tượng"
    ],
    [
     "first-class",
     "công dân hạng nhất"
    ],
    [
     "mutable",
     "khả biến"
    ],
    [
     "immutab",
     "bất biến"
    ],
    [
     "side effect",
     "tác dụng phụ"
    ],
    [
     "pure function",
     "hàm thuần túy"
    ]
   ]
  },
  {
   "q": "Tại sao cần default method trong interface?",
   "a": "Để giải quyết vấn đề tiến hóa API (API evolution). Trước Java 8, thêm phương thức mới vào interface đã phát hành (như List, Map) sẽ phá vỡ mọi lớp đã implement. Default method có sẵn triển khai mặc định nên các lớp cũ tự kế thừa và vẫn có thể override. Ví dụ: forEach của Iterable, stream() của Collection.",
   "kw": [
    [
     "api evolution",
     "tiến hóa api",
     "backward",
     "tương thích"
    ],
    [
     "phá vỡ",
     "break"
    ],
    [
     "triển khai mặc định",
     "implementation mặc định",
     "default implementation"
    ],
    [
     "override"
    ],
    [
     "foreach",
     "stream"
    ]
   ]
  },
  {
   "q": "Functional Interface là gì?",
   "a": "Là interface chỉ có đúng một phương thức trừu tượng (SAM - single abstract method), có thể có thêm nhiều default hoặc static method. Nó là kiểu đích cho lambda và method reference. Ví dụ: Predicate, Function, Consumer, Supplier.",
   "kw": [
    [
     "một phương thức trừu tượng",
     "single abstract method",
     "sam",
     "duy nhất"
    ],
    [
     "lambda"
    ],
    [
     "default",
     "static"
    ],
    [
     "predicate",
     "function",
     "consumer",
     "supplier"
    ]
   ]
  },
  {
   "q": "Annotation @FunctionalInterface có bắt buộc không? Tác dụng của nó?",
   "a": "Không bắt buộc. Nó dùng để đánh dấu ý định, giúp compiler kiểm tra và báo lỗi biên dịch nếu vô tình thêm phương thức trừu tượng thứ hai vào interface.",
   "kw": [
    [
     "không bắt buộc",
     "optional",
     "không cần"
    ],
    [
     "compiler",
     "trình biên dịch"
    ],
    [
     "báo lỗi",
     "error",
     "lỗi"
    ],
    [
     "phương thức trừu tượng thứ hai",
     "abstract method"
    ]
   ]
  },
  {
   "q": "Optional và java.time (Date and Time API) giải quyết vấn đề gì?",
   "a": "Optional là container có thể chứa hoặc không chứa giá trị non-null, giúp xử lý null tường minh và tránh NullPointerException. API java.time là API ngày giờ hoàn toàn mới, khắc phục nhược điểm của java.util.Date và Calendar.",
   "kw": [
    [
     "optional"
    ],
    [
     "null",
     "nullpointerexception",
     "npe"
    ],
    [
     "java.time",
     "date and time"
    ],
    [
     "date",
     "calendar"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Tính năng nào KHÔNG thuộc nhóm tính năng nổi bật của Java 8?",
   "o": [
    "Module system (Project Jigsaw) với module-info.java",
    "Stream API xử lý collection kiểu khai báo",
    "Default method trong interface",
    "New Date and Time API (java.time)"
   ],
   "a": 0,
   "e": "Module system xuất hiện từ Java 9. Các lựa chọn còn lại đều là tính năng của Java 8."
  },
  {
   "q": "Lambda expression trong Java thực chất là gì?",
   "o": [
    "Một class mới kế thừa Object tự sinh ở runtime bắt buộc",
    "Hàm ẩn danh dùng functional interface làm kiểu đích",
    "Một annotation đánh dấu method",
    "Một kiểu dữ liệu nguyên thủy mới"
   ],
   "a": 1,
   "e": "Lambda là anonymous function, compiler chuyển nó thành instance của functional interface tương ứng."
  },
  {
   "q": "Đoạn nào là functional interface hợp lệ?",
   "o": [
    "interface A { void run(); void stop(); }",
    "interface A { default void x(){} }",
    "interface A { void run(); default void x(){} static void y(){} }",
    "interface A { }"
   ],
   "a": 2,
   "e": "Chỉ có đúng 1 abstract method; default và static không tính. Hai abstract method hoặc không có abstract method thì không phải."
  },
  {
   "q": "Annotation @FunctionalInterface có tác dụng gì?",
   "o": [
    "Bắt buộc interface đó phải có default method",
    "Cho phép interface được khởi tạo bằng new",
    "Tự động sinh implementation cho phương thức",
    "Giúp compiler báo lỗi nếu interface có hơn một abstract method"
   ],
   "a": 3,
   "e": "Nó không bắt buộc, chỉ để compiler kiểm tra ràng buộc SAM."
  },
  {
   "q": "Interface nào thuộc java.util.function?",
   "o": [
    "Predicate<T>",
    "Comparable<T>",
    "Runnable",
    "Iterator<T>"
   ],
   "a": 0,
   "e": "Predicate, Function, Consumer, Supplier nằm trong java.util.function. Comparable thuộc java.lang, Iterator thuộc java.util."
  },
  {
   "q": "Lý do chính Java 8 giới thiệu default method là gì?",
   "o": [
    "Để cho phép interface có constructor",
    "Để thêm phương thức vào interface mà không phá vỡ các lớp đã implement",
    "Để thay thế hoàn toàn abstract class",
    "Để interface có thể chứa field thay đổi được"
   ],
   "a": 1,
   "e": "Mục đích là API evolution, ví dụ thêm forEach, stream() vào Iterable/Collection."
  },
  {
   "q": "Phương thức forEach được thêm vào Iterable ở Java 8 bằng cơ chế nào?",
   "o": [
    "Abstract method bắt buộc mọi lớp implement",
    "Static final method",
    "Default method",
    "Native method"
   ],
   "a": 2,
   "e": "Default method có triển khai sẵn nên các lớp cũ không phải sửa."
  },
  {
   "q": "Một lớp implement interface có default method muốn thay đổi hành vi thì làm gì?",
   "o": [
    "Không thể thay đổi, bắt buộc dùng bản mặc định",
    "Xóa default method khỏi interface",
    "Khai báo lớp là final",
    "Override lại default method đó"
   ],
   "a": 3,
   "e": "Default method có thể bị override như phương thức thông thường."
  },
  {
   "q": "Optional được thiết kế để làm gì?",
   "o": [
    "Biểu diễn tường minh giá trị có thể vắng mặt và tránh NullPointerException",
    "Thay thế hoàn toàn mọi kiểu primitive",
    "Tăng tốc độ truy cập collection",
    "Đồng bộ hóa truy cập giữa các thread"
   ],
   "a": 0,
   "e": "Optional là container chứa hoặc không chứa giá trị non-null."
  },
  {
   "q": "Vì sao java.time ra đời?",
   "o": [
    "Để thay thế String",
    "Khắc phục nhược điểm của java.util.Date và Calendar",
    "Để thay thế Stream API",
    "Để hỗ trợ lập trình song song"
   ],
   "a": 1,
   "e": "Date/Calendar có nhiều hạn chế nên Java 8 cung cấp API ngày giờ mới."
  },
  {
   "q": "Phát biểu nào về Stream API là ĐÚNG?",
   "o": [
    "Mỗi lời gọi filter lập tức duyệt toàn bộ dữ liệu",
    "collect là intermediate operation",
    "Intermediate operation như filter chỉ thực thi khi có terminal operation",
    "Stream luôn chạy song song theo mặc định"
   ],
   "a": 2,
   "e": "Stream là lazy: pipeline chỉ chạy khi gặp terminal operation."
  },
  {
   "q": "Thao tác nào sau đây là terminal operation?",
   "o": [
    "filter",
    "map",
    "sorted",
    "reduce"
   ],
   "a": 3,
   "e": "filter, map, sorted là intermediate; reduce, collect, forEach là terminal."
  },
  {
   "q": "Thao tác nào sau đây là intermediate operation?",
   "o": [
    "map",
    "forEach",
    "collect",
    "reduce"
   ],
   "a": 0,
   "e": "map trả về stream mới và là lazy."
  },
  {
   "q": "Đoạn code sau in ra gì?\nStream.of(1,2,3).filter(x -> { System.out.print(x); return true; });",
   "o": [
    "123",
    "Không in gì cả",
    "Lỗi biên dịch",
    "Ném exception ở runtime"
   ],
   "a": 1,
   "e": "Không có terminal operation nên pipeline không bao giờ chạy (lazy evaluation)."
  },
  {
   "q": "Điểm nào là đặc trưng của for loop so với Stream?",
   "o": [
    "Declarative: chỉ mô tả cái cần làm",
    "Lazy evaluation mặc định",
    "Imperative: tự viết chi tiết cách lặp",
    "Chuyển sang song song chỉ bằng gọi parallel()"
   ],
   "a": 2,
   "e": "for loop là phong cách mệnh lệnh, thực thi ngay; Stream mới là declarative."
  },
  {
   "q": "Điều nào đúng về Stream so với for loop?",
   "o": [
    "Stream luôn nhanh hơn for loop trong mọi tình huống",
    "Stream không thể thay thế for loop để lọc dữ liệu",
    "Stream bắt buộc phải dùng nhiều luồng",
    "Stream tách bạch các thao tác như filter, map, reduce, mỗi thao tác một nhiệm vụ"
   ],
   "a": 3,
   "e": "Stream cho code ngắn gọn và rõ ý định nhưng không phải lúc nào cũng nhanh hơn."
  },
  {
   "q": "Cách chuyển một Stream sang xử lý song song là gì?",
   "o": [
    "Gọi parallelStream() hoặc .parallel()",
    "Gọi .async()",
    "Gọi .multithread()",
    "Thêm annotation @Parallel"
   ],
   "a": 0,
   "e": "Collection có parallelStream(), Stream có parallel()."
  },
  {
   "q": "ParallelStream chạy các phần việc trên pool nào theo mặc định?",
   "o": [
    "ThreadPoolExecutor riêng cho mỗi stream",
    "ForkJoinPool chung (common pool)",
    "Một luồng main duy nhất",
    "ScheduledExecutorService"
   ],
   "a": 1,
   "e": "Tài liệu mô tả mỗi phần xử lý trên luồng trong ForkJoinPool chung."
  },
  {
   "q": "Stream tuần tự (sequential) có đặc điểm gì?",
   "o": [
    "Chia dữ liệu thành nhiều phần cho nhiều luồng",
    "Luôn nhanh hơn parallel stream",
    "Xử lý trên một luồng và đảm bảo thứ tự xử lý",
    "Không hỗ trợ filter"
   ],
   "a": 2,
   "e": "Stream tuần tự giữ thứ tự và chạy trên một luồng."
  },
  {
   "q": "Trường hợp nào KHÔNG nên dùng ParallelStream?",
   "o": [
    "Tập dữ liệu rất lớn với thao tác độc lập tốn CPU",
    "Máy có CPU đa lõi và thao tác không chia sẻ trạng thái",
    "Mỗi phần tử cần tính toán nặng và độc lập",
    "Tập dữ liệu nhỏ với thao tác đơn giản"
   ],
   "a": 3,
   "e": "Overhead chia tách/kết hợp có thể lớn hơn lợi ích với dữ liệu nhỏ."
  },
  {
   "q": "Điều kiện nào KHÔNG phải điều kiện nên dùng ParallelStream?",
   "o": [
    "Các thao tác phụ thuộc và cùng ghi vào một biến chia sẻ",
    "Dữ liệu rất lớn",
    "Thao tác trên mỗi phần tử tốn thời gian",
    "CPU đa lõi"
   ],
   "a": 0,
   "e": "Parallel cần thao tác độc lập, không có shared state."
  },
  {
   "q": "Cảnh báo chính khi dùng ParallelStream sai cách là gì?",
   "o": [
    "Gây lỗi biên dịch",
    "Có thể giảm hiệu suất do overhead quản lý luồng, chia tách và kết hợp",
    "Làm thay đổi kết quả của mọi phép map",
    "Luôn ném ConcurrentModificationException"
   ],
   "a": 1,
   "e": "Dùng sai có thể chậm hơn tuần tự."
  },
  {
   "q": "Trong FP, 'first-class citizen' nghĩa là gì?",
   "o": [
    "Class có độ ưu tiên cao nhất khi biên dịch",
    "Biến luôn được cấp phát trên stack",
    "Hàm có thể truyền như tham số và trả về từ hàm khác",
    "Đối tượng không thể bị GC"
   ],
   "a": 2,
   "e": "Hàm là công dân hạng nhất: dùng như một giá trị."
  },
  {
   "q": "Đặc điểm nào là của lập trình hàm (FP) chứ không phải OOP điển hình?",
   "o": [
    "Dựa vào mutable state của đối tượng",
    "Cần locking phức tạp khi concurrency",
    "Đối tượng kết hợp dữ liệu và hành vi",
    "Tránh side effects, ưu tiên bất biến"
   ],
   "a": 3,
   "e": "FP ưu tiên immutability và pure function."
  },
  {
   "q": "Vì sao FP thuận lợi cho concurrency hơn?",
   "o": [
    "Không có trạng thái chia sẻ, hàm thuần túy an toàn khi chạy song song",
    "Vì FP luôn dùng ít bộ nhớ hơn",
    "Vì FP không bao giờ tạo thread",
    "Vì FP tự động dùng synchronized"
   ],
   "a": 0,
   "e": "Không shared mutable state nên không cần lock."
  },
  {
   "q": "Phát biểu nào về Java và FP là ĐÚNG?",
   "o": [
    "Java 8 chuyển Java thành ngôn ngữ thuần FP",
    "Java là ngôn ngữ OOP nhưng từ Java 8 tích hợp nhiều khái niệm FP",
    "Java không hỗ trợ FP dù ở phiên bản nào",
    "FP trong Java chỉ có ở Java 17 trở lên"
   ],
   "a": 1,
   "e": "Java 8 cho phép kết hợp cả hai phong cách."
  },
  {
   "q": "Kết quả của đoạn code sau?\n@FunctionalInterface\ninterface F<T,R>{ R apply(T t); }\nF<String,Integer> f = s -> s.length();\nSystem.out.println(f.apply(\"Hello\"));",
   "o": [
    "Hello",
    "Lỗi biên dịch",
    "5",
    "0"
   ],
   "a": 2,
   "e": "Lambda trả về độ dài chuỗi \"Hello\" là 5."
  },
  {
   "q": "Điều gì xảy ra nếu thêm phương thức abstract thứ hai vào interface đang có @FunctionalInterface?",
   "o": [
    "Chạy bình thường",
    "Lỗi chỉ xuất hiện lúc runtime",
    "Phương thức thứ hai tự thành default",
    "Lỗi biên dịch"
   ],
   "a": 3,
   "e": "Annotation khiến compiler kiểm tra và báo lỗi."
  },
  {
   "q": "Lợi ích của việc dùng lambda với collection là gì?",
   "o": [
    "Code ngắn gọn, dễ đọc hơn",
    "Tự động tăng dung lượng collection",
    "Loại bỏ nhu cầu dùng generic",
    "Biến collection thành immutable"
   ],
   "a": 0,
   "e": "Lambda giúp code dễ đọc hơn khi làm việc với collections."
  },
  {
   "q": "Tại sao thêm stream() vào Collection là bài toán khó trước Java 8?",
   "o": [
    "Vì Collection là một class final",
    "Thêm abstract method vào interface sẽ phá vỡ mọi lớp implement",
    "Vì stream() cần từ khóa static",
    "Vì Java chưa có generic"
   ],
   "a": 1,
   "e": "Default method giải quyết bài toán này mà không buộc lớp cũ sửa code."
  },
  {
   "q": "Một functional interface có thể chứa gì thêm ngoài một abstract method?",
   "o": [
    "Chỉ constructor",
    "Thêm một abstract method khác",
    "Nhiều default method hoặc static method",
    "Biến instance"
   ],
   "a": 2,
   "e": "Default/static method không tính vào ràng buộc SAM."
  },
  {
   "q": "Hệ quả của lazy evaluation trong Stream là gì?",
   "o": [
    "Mọi phần tử được xử lý trước khi pipeline khai báo xong",
    "Stream không thể dùng với filter",
    "Kết quả không thể dự đoán",
    "Cho phép tối ưu hiệu suất vì thao tác chỉ chạy khi cần"
   ],
   "a": 3,
   "e": "Trì hoãn đến terminal operation cho phép tối ưu."
  },
  {
   "q": "Optional.ofNullable(str).filter(s -> !s.isEmpty()).ifPresent(System.out::println) khi str = \"\" sẽ làm gì?",
   "o": [
    "Không in gì",
    "In ra chuỗi rỗng",
    "Ném NullPointerException",
    "Lỗi biên dịch"
   ],
   "a": 0,
   "e": "filter loại chuỗi rỗng nên Optional rỗng và ifPresent không chạy."
  },
  {
   "q": "Class C implement hai interface A và B, cả hai đều có default method hello() cùng signature. Điều gì đúng?",
   "o": [
    "Compiler tự chọn interface khai báo trước",
    "Lỗi biên dịch trừ khi C override hello() (có thể gọi A.super.hello())",
    "Chạy bình thường và gọi hello() của B",
    "Lỗi chỉ xuất hiện lúc runtime"
   ],
   "a": 1,
   "e": "Xung đột default method buộc class phải override tường minh; có thể chọn bản cài đặt bằng A.super.hello()."
  },
  {
   "q": "Method reference String::toUpperCase tương đương lambda nào (Function<String,String>)?",
   "o": [
    "s -> s.toUpperCase()",
    "() -> String.toUpperCase()",
    "(s, t) -> s.toUpperCase(t)",
    "s -> String.toUpperCase"
   ],
   "a": 0,
   "e": "Method reference dạng Type::instanceMethod nhận đối tượng đầu tiên làm receiver: s.toUpperCase()."
  }
 ]
};
