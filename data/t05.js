window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t05"] = {
 "essays": [
  {
   "q": "Functional interface là gì? Kể tên các functional interface phổ biến.",
   "a": "Functional interface là interface có đúng một phương thức trừu tượng, là nền tảng của lập trình hàm Java 8, cho phép dùng lambda và method reference. Phổ biến: Predicate<T> (boolean test(T)), Consumer<T> (void accept(T)), Function<T,R> (R apply(T)), Supplier<T> (T get()).",
   "kw": [
    [
     "một phương thức",
     "single abstract",
     "sam",
     "1 abstract"
    ],
    [
     "lambda",
     "method reference"
    ],
    [
     "predicate"
    ],
    [
     "consumer"
    ],
    [
     "function"
    ],
    [
     "supplier"
    ]
   ]
  },
  {
   "q": "Cho ví dụ dùng lambda và method reference với các functional interface.",
   "a": "Predicate<String> isLong = s -> s.length() > 10; Function<String,Integer> getLength = String::length; Consumer<String> print = System.out::println; Supplier<LocalDate> today = LocalDate::now. Method reference là cú pháp rút gọn của lambda.",
   "kw": [
    [
     "predicate",
     "s ->",
     "lambda"
    ],
    [
     "function",
     "string::length"
    ],
    [
     "consumer",
     "system.out::println"
    ],
    [
     "supplier",
     "localdate::now"
    ],
    [
     "method reference",
     "::"
    ]
   ]
  },
  {
   "q": "Stream API là gì? Đặc điểm chính?",
   "a": "Stream API là cách xử lý tập dữ liệu theo kiểu hàm, khai báo (declarative) và dễ đọc (filter, map, reduce). Đặc điểm: không thay đổi nguồn dữ liệu (non-modifying), lazy evaluation (intermediate chỉ chạy khi có terminal operation), và có thể chạy song song (parallelizable).",
   "kw": [
    [
     "declarative",
     "khai báo",
     "hàm",
     "functional"
    ],
    [
     "non-modifying",
     "không thay đổi",
     "nguồn"
    ],
    [
     "lazy"
    ],
    [
     "terminal"
    ],
    [
     "parallel",
     "song song"
    ]
   ]
  },
  {
   "q": "Phân biệt intermediate và terminal operations.",
   "a": "Intermediate (filter, map, sorted, distinct, limit): trả về Stream mới và lazy, không chạy ngay. Terminal (forEach, collect, count, reduce, findFirst, anyMatch): kích hoạt xử lý toàn bộ stream và trả về kết quả cuối (không phải Stream) hoặc void.",
   "kw": [
    [
     "intermediate",
     "trung gian"
    ],
    [
     "terminal",
     "kết thúc"
    ],
    [
     "lazy"
    ],
    [
     "stream mới",
     "trả về stream"
    ],
    [
     "filter",
     "map",
     "collect",
     "foreach"
    ]
   ]
  },
  {
   "q": "Tại sao stream không thể tái sử dụng?",
   "a": "Sau khi một terminal operation được gọi, stream bị consumed; dùng lại sẽ ném IllegalStateException (stream has already been operated upon or closed). Thiết kế này cho phép tối ưu: stream không lưu tất cả phần tử mà xử lý tuần tự/song song rồi loại bỏ.",
   "kw": [
    [
     "terminal"
    ],
    [
     "illegalstateexception"
    ],
    [
     "consumed",
     "tiêu thụ",
     "closed"
    ],
    [
     "không lưu",
     "xử lý",
     "tối ưu"
    ]
   ]
  },
  {
   "q": "Lazy evaluation của stream nghĩa là gì?",
   "a": "Các intermediate operations không thực thi ngay mà chỉ chạy khi có terminal operation. Nhờ đó stream có thể tối ưu (ví dụ short-circuit với limit/findFirst) và xử lý từng phần tử qua toàn bộ pipeline.",
   "kw": [
    [
     "lazy"
    ],
    [
     "intermediate"
    ],
    [
     "terminal"
    ],
    [
     "pipeline",
     "short-circuit",
     "tối ưu"
    ]
   ]
  },
  {
   "q": "Viết lại vòng for tính lương trung bình nhân viên IT lương > 50000 bằng Stream.",
   "a": "double avg = employees.stream().filter(e -> \"IT\".equals(e.getDepartment())).filter(e -> e.getSalary() > 50000).mapToDouble(Employee::getSalary).average().orElse(0.0); mapToDouble tạo primitive stream tránh boxing; average() trả OptionalDouble nên dùng orElse xử lý rỗng. Không cần biến đếm và tổng thủ công.",
   "kw": [
    [
     "filter"
    ],
    [
     "mapToDouble",
     "maptodouble"
    ],
    [
     "average"
    ],
    [
     "orelse",
     "optionaldouble"
    ],
    [
     "declarative",
     "khai báo",
     "stream"
    ]
   ]
  },
  {
   "q": "findFirst() và findAny() khác nhau thế nào?",
   "a": "findFirst() trả về phần tử đầu tiên thỏa điều kiện và đảm bảo thứ tự (encounter order). findAny() trả về bất kỳ phần tử nào, không đảm bảo thứ tự và hiệu quả hơn với stream song song; kết quả có thể khác nhau mỗi lần chạy. Ở stream tuần tự thường giống nhau.",
   "kw": [
    [
     "findfirst",
     "đầu tiên"
    ],
    [
     "findany",
     "bất kỳ"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "song song",
     "parallel"
    ]
   ]
  },
  {
   "q": "Parallel stream có ưu điểm gì và khi nào nên dùng?",
   "a": "Ưu điểm: tận dụng nhiều lõi CPU để xử lý đồng thời, có thể tăng tốc đáng kể. Nên dùng khi: dữ liệu lớn, phép toán CPU-intensive, các phần tử độc lập, nguồn dễ chia nhỏ (ArrayList). Overhead quản lý song song chỉ đáng khi dữ liệu đủ lớn.",
   "kw": [
    [
     "cpu",
     "lõi",
     "core"
    ],
    [
     "dữ liệu lớn",
     "tập dữ liệu lớn",
     "large"
    ],
    [
     "độc lập",
     "independent"
    ],
    [
     "splittable",
     "chia",
     "arraylist"
    ],
    [
     "overhead"
    ]
   ]
  },
  {
   "q": "Khi nào KHÔNG nên dùng parallel stream?",
   "a": "Không nên khi: tập dữ liệu nhỏ (overhead lớn hơn lợi ích), phép toán phụ thuộc thứ tự (findFirst, limit), tác vụ I/O-bound (luồng chỉ ngồi chờ), hoặc code có side-effects/thay đổi trạng thái chia sẻ vì gây race condition.",
   "kw": [
    [
     "nhỏ",
     "small",
     "overhead"
    ],
    [
     "thứ tự",
     "order",
     "findfirst",
     "limit"
    ],
    [
     "i/o",
     "io"
    ],
    [
     "side-effect",
     "race condition",
     "trạng thái chia sẻ"
    ]
   ]
  },
  {
   "q": "Lợi ích của Stream so với vòng lặp imperative là gì?",
   "a": "Code ngắn gọn, khai báo, dễ đọc hơn (nói \"làm gì\" thay vì \"làm thế nào\"), tránh biến trạng thái tạm, dễ chuyển sang parallel và dùng chuỗi filter/map/collect. Primitive stream (mapToDouble...) giúp tránh boxing.",
   "kw": [
    [
     "declarative",
     "khai báo",
     "imperative"
    ],
    [
     "ngắn gọn",
     "dễ đọc",
     "readable"
    ],
    [
     "chuyển",
     "parallel",
     "song song"
    ],
    [
     "mapto",
     "primitive",
     "boxing"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Functional interface là gì?",
   "o": [
    "Interface có đúng một phương thức trừu tượng",
    "Interface không có phương thức nào",
    "Interface chỉ chứa static method",
    "Interface có hai phương thức trừu tượng trở lên"
   ],
   "a": 0,
   "e": "Có thể có thêm default/static method; được dùng với lambda."
  },
  {
   "q": "Phương thức của Predicate<T> là gì?",
   "o": [
    "void accept(T t)",
    "R apply(T t)",
    "T get()",
    "boolean test(T t)"
   ],
   "a": 3,
   "e": "Predicate kiểm tra điều kiện."
  },
  {
   "q": "Consumer<T> có phương thức nào?",
   "o": [
    "boolean test(T t)",
    "R apply(T t)",
    "void accept(T t)",
    "T get()"
   ],
   "a": 2,
   "e": "Thực hiện hành động và không trả về gì."
  },
  {
   "q": "Function<T,R> có phương thức nào?",
   "o": [
    "void accept(T t)",
    "R apply(T t)",
    "boolean test(T t)",
    "T get()"
   ],
   "a": 1,
   "e": "Chuyển đổi kiểu T sang R."
  },
  {
   "q": "Supplier<T> có phương thức nào?",
   "o": [
    "R apply(T t)",
    "T get()",
    "void accept(T t)",
    "boolean test(T t)"
   ],
   "a": 1,
   "e": "Không nhận tham số và cung cấp giá trị."
  },
  {
   "q": "Functional interface nào phù hợp cho lambda s -> s.length() > 10?",
   "o": [
    "Predicate<String>",
    "Consumer<String>",
    "Supplier<String>",
    "Function<String,String>"
   ],
   "a": 0,
   "e": "Lambda trả boolean từ một tham số."
  },
  {
   "q": "Functional interface nào phù hợp cho System.out::println khi in String?",
   "o": [
    "Predicate<String>",
    "Supplier<String>",
    "Function<String,Integer>",
    "Consumer<String>"
   ],
   "a": 3,
   "e": "Nhận giá trị và không trả về."
  },
  {
   "q": "String::length là method reference tương ứng với functional interface nào?",
   "o": [
    "Supplier<String>",
    "Consumer<String>",
    "Function<String,Integer>",
    "Predicate<String>"
   ],
   "a": 2,
   "e": "Nhận String, trả về int (Integer)."
  },
  {
   "q": "LocalDate::now phù hợp với functional interface nào?",
   "o": [
    "Function<LocalDate,LocalDate>",
    "Consumer<LocalDate>",
    "Supplier<LocalDate>",
    "Predicate<LocalDate>"
   ],
   "a": 2,
   "e": "Không tham số, trả về giá trị."
  },
  {
   "q": "Đặc điểm nào KHÔNG đúng với Stream?",
   "o": [
    "Stream không thay đổi nguồn dữ liệu",
    "Stream làm thay đổi collection gốc khi filter",
    "Stream có lazy evaluation",
    "Stream có thể chạy song song"
   ],
   "a": 1,
   "e": "Stream là non-modifying."
  },
  {
   "q": "Lazy evaluation ở Stream có nghĩa gì?",
   "o": [
    "Intermediate operations chỉ chạy khi có terminal operation",
    "Terminal operations chạy trước intermediate",
    "Stream luôn chạy trên thread khác",
    "Stream lưu mọi phần tử vào bộ nhớ"
   ],
   "a": 0,
   "e": "Không có terminal thì không xử lý gì."
  },
  {
   "q": "Đoạn code sau in ra gì?\nStream.of(1,2,3).filter(x -> { System.out.println(x); return true; });",
   "o": [
    "1 2 3",
    "3 2 1",
    "Ném exception",
    "Không in gì"
   ],
   "a": 3,
   "e": "Không có terminal operation nên pipeline không chạy."
  },
  {
   "q": "Phương thức nào là intermediate operation?",
   "o": [
    "collect()",
    "count()",
    "forEach()",
    "map()"
   ],
   "a": 3,
   "e": "map trả về Stream mới."
  },
  {
   "q": "Phương thức nào là terminal operation?",
   "o": [
    "filter()",
    "sorted()",
    "reduce()",
    "distinct()"
   ],
   "a": 2,
   "e": "reduce kích hoạt xử lý và trả kết quả."
  },
  {
   "q": "Intermediate operation trả về gì?",
   "o": [
    "Một Collection",
    "Một Stream mới",
    "void",
    "Optional"
   ],
   "a": 1,
   "e": "Cho phép nối chuỗi pipeline."
  },
  {
   "q": "Terminal operation có đặc điểm nào?",
   "o": [
    "Kích hoạt xử lý toàn bộ stream và trả kết quả không phải Stream hoặc void",
    "Luôn trả về Stream",
    "Là lazy",
    "Không thể kết thúc pipeline"
   ],
   "a": 0,
   "e": "Ví dụ forEach, collect, count."
  },
  {
   "q": "anyMatch() thuộc loại nào?",
   "o": [
    "Terminal operation",
    "Intermediate operation",
    "Source operation",
    "Không phải operation"
   ],
   "a": 0,
   "e": "Tài liệu liệt kê anyMatch trong terminal."
  },
  {
   "q": "Đoạn code gây ra điều gì?\nStream<Integer> s = Stream.of(1,2,3);\nlong c = s.count();\ns.max(Integer::compareTo);",
   "o": [
    "Trả về Optional(3)",
    "NullPointerException",
    "Lỗi biên dịch",
    "IllegalStateException"
   ],
   "a": 3,
   "e": "Stream đã bị consume bởi terminal count()."
  },
  {
   "q": "Thông báo lỗi khi dùng lại stream là gì?",
   "o": [
    "stream is empty",
    "stream is null",
    "stream has already been operated upon or closed",
    "concurrent modification"
   ],
   "a": 2,
   "e": "Là IllegalStateException."
  },
  {
   "q": "Lý do thiết kế stream không tái sử dụng là gì?",
   "o": [
    "Vì stream luôn immutable",
    "Stream không lưu phần tử, chỉ xử lý rồi loại bỏ để tối ưu hiệu năng",
    "Vì tránh deadlock",
    "Vì Java không hỗ trợ"
   ],
   "a": 1,
   "e": "Muốn dùng lại phải tạo stream mới từ nguồn."
  },
  {
   "q": "Trong cách tối ưu code stream, mapToDouble(Employee::getSalary).average() trả về kiểu gì?",
   "o": [
    "double",
    "OptionalDouble",
    "Optional<Double>",
    "Double"
   ],
   "a": 1,
   "e": "Có thể rỗng nên dùng orElse."
  },
  {
   "q": "Khi stream rỗng, average().orElse(0.0) trả về gì?",
   "o": [
    "0.0",
    "null",
    "NaN",
    "Ném NoSuchElementException"
   ],
   "a": 0,
   "e": "orElse cung cấp giá trị mặc định."
  },
  {
   "q": "Khi tính lương trung bình, vì sao dùng mapToDouble(Employee::getSalary).average() thay vì map(Employee::getSalary)?",
   "o": [
    "map không hỗ trợ lambda",
    "Stream<Double> không có average() và phải boxing; mapToDouble tạo DoubleStream có sẵn average()",
    "map luôn là terminal operation",
    "mapToDouble chạy song song mặc định"
   ],
   "a": 1,
   "e": "mapToDouble trả DoubleStream (primitive, tránh boxing) với average() trả OptionalDouble; Stream<Double> từ map không có average()."
  },
  {
   "q": "Ưu điểm của cách viết stream so với vòng for là gì?",
   "o": [
    "Luôn nhanh hơn for trong mọi trường hợp",
    "Có thể thay đổi collection gốc dễ hơn",
    "Khai báo (declarative), ngắn gọn, dễ đọc, không cần biến tạm",
    "Không cần lambda"
   ],
   "a": 2,
   "e": "Declarative vs imperative."
  },
  {
   "q": "findFirst() khác findAny() ở điểm nào?",
   "o": [
    "findAny luôn trả phần tử cuối",
    "findFirst chỉ dùng cho parallel",
    "findFirst đảm bảo trả phần tử đầu tiên theo thứ tự, findAny thì không",
    "Hai method giống hệt nhau"
   ],
   "a": 2,
   "e": "findAny hiệu quả hơn ở parallel."
  },
  {
   "q": "Trong stream song song, findAny() có thể làm gì?",
   "o": [
    "Luôn trả phần tử đầu",
    "Trả phần tử khác nhau giữa các lần chạy",
    "Luôn ném exception",
    "Chỉ chạy tuần tự"
   ],
   "a": 1,
   "e": "Không đảm bảo thứ tự."
  },
  {
   "q": "Parallel stream phù hợp nhất cho trường hợp nào?",
   "o": [
    "Dữ liệu lớn, phép toán CPU-intensive, các phần tử độc lập",
    "Danh sách 5 phần tử",
    "Gọi REST API tuần tự",
    "Đọc file từng dòng"
   ],
   "a": 0,
   "e": "Overhead chỉ đáng khi dữ liệu lớn và CPU-bound."
  },
  {
   "q": "Vì sao tập dữ liệu nhỏ không nên dùng parallel?",
   "o": [
    "Parallel không chạy với tập nhỏ",
    "Gây lỗi biên dịch",
    "Parallel chỉ hỗ trợ Set",
    "Overhead quản lý song song lớn hơn lợi ích"
   ],
   "a": 3,
   "e": "Có thể chậm hơn tuần tự."
  },
  {
   "q": "Parallel stream không phù hợp với phép toán I/O-bound vì sao?",
   "o": [
    "Vì I/O không thể dùng lambda",
    "Vì I/O không có Stream",
    "Vì parallel dùng GPU",
    "Các luồng chỉ ngồi chờ I/O nên không tăng tốc"
   ],
   "a": 3,
   "e": "Parallel tận dụng CPU, không tăng tốc I/O."
  },
  {
   "q": "Rủi ro khi parallel stream thay đổi biến chia sẻ là gì?",
   "o": [
    "Deadlock luôn xảy ra",
    "Lỗi biên dịch",
    "Race condition",
    "Stack overflow"
   ],
   "a": 2,
   "e": "Side-effect trên trạng thái chia sẻ không an toàn."
  },
  {
   "q": "Nguồn dữ liệu nào chia nhỏ hiệu quả cho parallel?",
   "o": [
    "LinkedList",
    "ArrayList",
    "Stream.iterate thuần",
    "Iterator tuần tự"
   ],
   "a": 1,
   "e": "Splittable: ArrayList chia dễ dàng."
  },
  {
   "q": "Cách chuyển một collection sang xử lý song song là gì?",
   "o": [
    "Gọi collection.parallelStream()",
    "Gọi collection.parallel() thuộc Collection",
    "Dùng new Thread",
    "Thêm annotation @Parallel"
   ],
   "a": 0,
   "e": "employees.parallelStream() hoặc stream().parallel()."
  },
  {
   "q": "Phép toán nào phụ thuộc thứ tự nên không phù hợp parallel theo tài liệu?",
   "o": [
    "findFirst(), limit()",
    "map(), filter() độc lập",
    "count()",
    "anyMatch()"
   ],
   "a": 0,
   "e": "Parallel mất lợi thế khi cần đảm bảo thứ tự."
  },
  {
   "q": "Đặc điểm \"non-modifying\" của stream nghĩa là gì?",
   "o": [
    "Stream không thể thay đổi phần tử bằng map",
    "Stream chỉ đọc từ file",
    "Stream không dùng lambda",
    "Thao tác trên stream không làm thay đổi collection nguồn"
   ],
   "a": 3,
   "e": "map/filter tạo kết quả mới."
  },
  {
   "q": "Method reference System.out::println thay cho lambda nào?",
   "o": [
    "() -> System.out",
    "x -> x.println",
    "x -> System.out.println(x)",
    "(x,y) -> System.out.println(x,y)"
   ],
   "a": 2,
   "e": "Rút gọn lambda gọi một method."
  },
  {
   "q": "flatMap() khác map() ở điểm nào?",
   "o": [
    "flatMap là terminal operation",
    "flatMap biến mỗi phần tử thành một Stream rồi làm phẳng thành một stream duy nhất",
    "flatMap luôn trả về Optional",
    "flatMap chỉ dùng cho parallel stream"
   ],
   "a": 1,
   "e": "map ánh xạ 1-1; flatMap ánh xạ 1-n rồi gộp (flatten) các stream con, vd List<List<T>> thành Stream<T>."
  },
  {
   "q": "Đoạn code sau trả về gì?\nStream.iterate(1, x -> x + 1).limit(3).map(x -> x * 2).toList();",
   "o": [
    "[2, 4, 6]",
    "[1, 2, 3]",
    "Chạy vô hạn, treo chương trình",
    "Lỗi biên dịch"
   ],
   "a": 0,
   "e": "limit(3) là short-circuit nên stream vô hạn dừng sau 3 phần tử: 1,2,3 nhân đôi thành [2, 4, 6]."
  }
 ]
};
