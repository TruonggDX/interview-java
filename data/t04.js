window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t04"] = {
 "essays": [
  {
   "q": "Generics là gì?",
   "a": "Generics là tính năng tham số hóa kiểu dữ liệu (parameterized types): định nghĩa class, interface, method với một kiểu giữ chỗ (placeholder, ví dụ T) được thay bằng kiểu cụ thể khi sử dụng. Ví dụ List<T> là generic interface; List<String> chỉ định T là String.",
   "kw": [
    [
     "generics",
     "generic"
    ],
    [
     "tham số hóa",
     "parameterized"
    ],
    [
     "placeholder",
     "kiểu giữ chỗ"
    ],
    [
     "list<string>",
     "kiểu cụ thể"
    ]
   ]
  },
  {
   "q": "Vì sao nên dùng Generics? (lợi ích về type safety)",
   "a": "Generics cho phép compiler kiểm tra kiểu tại compile time: List<String> chỉ nhận String, thêm Integer sẽ báo lỗi biên dịch thay vì ClassCastException lúc chạy như raw type pre-Java 5.",
   "kw": [
    [
     "compile",
     "biên dịch"
    ],
    [
     "type safe",
     "an toàn kiểu",
     "kiểm tra kiểu"
    ],
    [
     "classcastexception",
     "runtime"
    ],
    [
     "raw",
     "pre-java 5",
     "list<string>"
    ]
   ]
  },
  {
   "q": "Generics giúp loại bỏ ép kiểu như thế nào?",
   "a": "Vì compiler đã đảm bảo kiểu, khi lấy phần tử từ List<String> ta không cần ép kiểu tường minh (String s = list.get(0)), giúp code sạch và dễ đọc hơn.",
   "kw": [
    [
     "ép kiểu",
     "cast"
    ],
    [
     "compiler",
     "trình biên dịch"
    ],
    [
     "sạch",
     "dễ đọc",
     "list.get"
    ]
   ]
  },
  {
   "q": "Generic algorithms là gì? Cho ví dụ.",
   "a": "Là thuật toán viết một lần dùng cho nhiều kiểu dữ liệu mà không lặp logic. Ví dụ phương thức sắp xếp cho List<T> dùng được với List<Integer>, List<String>, List<Student>, miễn là T có thể so sánh được (T extends Comparable<T>).",
   "kw": [
    [
     "thuật toán",
     "algorithm"
    ],
    [
     "nhiều kiểu",
     "list<t>",
     "tổng quát"
    ],
    [
     "comparable",
     "so sánh"
    ],
    [
     "lặp",
     "viết một lần"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng Generics?",
   "a": "Bất cứ khi nào class hoặc method cần hoạt động trên nhiều kiểu dữ liệu, đặc biệt trong cấu trúc dữ liệu (collections), factory class, và các utility.",
   "kw": [
    [
     "nhiều kiểu",
     "nhiều loại"
    ],
    [
     "collection",
     "cấu trúc dữ liệu"
    ],
    [
     "factory",
     "utility",
     "tiện ích"
    ]
   ]
  },
  {
   "q": "Type Erasure là gì và vì sao Java dùng nó?",
   "a": "Type Erasure là cơ chế compiler xóa bỏ thông tin kiểu generic trong quá trình biên dịch để đảm bảo backward compatibility với Java cũ hơn (trước Java 5). Tham số kiểu bị thay bằng Object hoặc upper bound của nó.",
   "kw": [
    [
     "type erasure",
     "erasure",
     "xóa"
    ],
    [
     "backward",
     "tương thích"
    ],
    [
     "object",
     "upper bound",
     "giới hạn"
    ],
    [
     "compile",
     "biên dịch"
    ]
   ]
  },
  {
   "q": "Compiler xử lý code generic như thế nào sau khi erasure?",
   "a": "Ba bước: (1) thay type parameter bằng Object hoặc upper bound (T thành Object; T extends Number thành Number); (2) chèn cast cần thiết (list.get(0) trên List<String> được chèn cast sang String); (3) tạo bridge methods để duy trì đa hình giữa code generic và non-generic.",
   "kw": [
    [
     "object",
     "upper bound",
     "number"
    ],
    [
     "cast",
     "ép kiểu"
    ],
    [
     "bridge method",
     "phương thức cầu",
     "bridge"
    ],
    [
     "đa hình",
     "polymorphism"
    ]
   ]
  },
  {
   "q": "Hệ quả của Type Erasure là gì?",
   "a": "Không lấy được thông tin kiểu generic lúc runtime (không thể dùng instanceof List<String>); không thể tạo instance của type parameter (new T() không hợp lệ); không thể tạo mảng generic (new T[10] không hợp lệ).",
   "kw": [
    [
     "instanceof",
     "runtime"
    ],
    [
     "new t()",
     "instance"
    ],
    [
     "new t[",
     "mảng",
     "array"
    ],
    [
     "không hợp lệ",
     "không thể"
    ]
   ]
  },
  {
   "q": "Code Node<T> sau Type Erasure tương đương với gì?",
   "a": "Class Node<T> với field private T data sẽ trở thành class Node với private Object data trong bytecode (nếu không có bound). Với T extends Number thì thành Number.",
   "kw": [
    [
     "object"
    ],
    [
     "number",
     "upper bound",
     "bound"
    ],
    [
     "bytecode",
     "erasure",
     "xóa"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Generics trong Java là gì?",
   "o": [
    "Tính năng tham số hóa kiểu dữ liệu bằng kiểu giữ chỗ được thay bằng kiểu cụ thể khi sử dụng",
    "Tính năng cho phép tạo class tại runtime",
    "Cơ chế tự động giải phóng bộ nhớ",
    "Cơ chế đa luồng"
   ],
   "a": 0,
   "e": "List<T> là generic interface, List<String> chỉ định T là String."
  },
  {
   "q": "Trong List<String> list = new ArrayList<>(); ở mức source code/compile time, T được gán kiểu nào?",
   "o": [
    "Object",
    "ArrayList",
    "Không thay bằng gì",
    "String"
   ],
   "a": 3,
   "e": "Compile time T = String; sau erasure thành Object + cast."
  },
  {
   "q": "Lợi ích lớn nhất của Generics ở compile time là gì?",
   "o": [
    "Tăng tốc độ chạy chương trình",
    "Giảm kích thước bytecode đáng kể",
    "Phát hiện lỗi kiểu ngay khi biên dịch thay vì runtime",
    "Cho phép đa kế thừa class"
   ],
   "a": 2,
   "e": "Stronger type checks at compile time."
  },
  {
   "q": "Đoạn code nào gây lỗi biên dịch?",
   "o": [
    "List l = new ArrayList(); l.add(123);",
    "List<String> l = new ArrayList<>(); l.add(123);",
    "List<Integer> l = new ArrayList<>(); l.add(1);",
    "List<Object> l = new ArrayList<>(); l.add(\"a\");"
   ],
   "a": 1,
   "e": "Raw type vẫn cho phép (có cảnh báo); generic thì compiler chặn."
  },
  {
   "q": "Với raw List chứa \"hello\" và 123, đoạn String s = (String) list.get(1) sẽ ra sao?",
   "o": [
    "Lỗi biên dịch",
    "Ném ClassCastException lúc chạy",
    "s nhận \"123\"",
    "s nhận null"
   ],
   "a": 1,
   "e": "Phần tử index 1 là Integer, không phải String."
  },
  {
   "q": "Generics giúp loại bỏ điều gì khi lấy phần tử từ collection?",
   "o": [
    "Việc ép kiểu tường minh",
    "Việc khai báo biến",
    "Việc import package",
    "Việc dùng new"
   ],
   "a": 0,
   "e": "Compiler tự chèn cast an toàn."
  },
  {
   "q": "Ví dụ nào là generic algorithm?",
   "o": [
    "Phương thức sort(int[]) chỉ cho mảng int",
    "Phương thức in chuỗi cố định",
    "Hàm main",
    "Phương thức sort(List<T>) hoạt động được với List<Integer>, List<String>..."
   ],
   "a": 3,
   "e": "Viết một lần dùng cho nhiều kiểu."
  },
  {
   "q": "Ràng buộc nào cho T để sort generic hoạt động?",
   "o": [
    "T phải là Integer",
    "T phải là final",
    "T phải so sánh được (Comparable hoặc dùng Comparator)",
    "T phải là abstract"
   ],
   "a": 2,
   "e": "Cần định nghĩa thứ tự để sắp xếp."
  },
  {
   "q": "Khi nào nên dùng generics theo tài liệu?",
   "o": [
    "Chỉ khi viết main",
    "Chỉ khi dùng đa luồng",
    "Khi class/method cần hoạt động với nhiều kiểu dữ liệu, nhất là collections, factory, utility",
    "Không bao giờ nên dùng trong collection"
   ],
   "a": 2,
   "e": "Generics tối ưu cho code tái sử dụng với nhiều kiểu."
  },
  {
   "q": "Type Erasure được áp dụng chủ yếu để đạt mục đích gì?",
   "o": [
    "Tăng hiệu năng runtime",
    "Tương thích ngược với các phiên bản Java trước Java 5",
    "Cho phép reified generics",
    "Giảm số lượng class"
   ],
   "a": 1,
   "e": "Thông tin generic bị xóa lúc biên dịch."
  },
  {
   "q": "T extends Number sau Type Erasure trở thành kiểu nào?",
   "o": [
    "Number",
    "Object",
    "Integer",
    "T"
   ],
   "a": 0,
   "e": "Unbounded T thành Object; bounded thành upper bound."
  },
  {
   "q": "Unbounded T sau erasure trở thành kiểu nào?",
   "o": [
    "Number",
    "Comparable",
    "Void",
    "Object"
   ],
   "a": 3,
   "e": "Không có bound thì dùng Object."
  },
  {
   "q": "class Node<T> { private T data; } sau erasure tương đương với?",
   "o": [
    "class Node { private T data; }",
    "class Node { private String data; }",
    "class Node<Object> { }",
    "class Node { private Object data; }"
   ],
   "a": 3,
   "e": "T bị thay bằng Object."
  },
  {
   "q": "Vì sao list.get(0) trên List<String> không cần cast tường minh trong source?",
   "o": [
    "Vì get trả về String sẵn ở bytecode",
    "Vì JVM kiểm tra kiểu generic lúc chạy",
    "Compiler tự chèn cast sang String trong bytecode",
    "Vì String là final"
   ],
   "a": 2,
   "e": "Sau erasure get trả Object; cast được chèn tự động."
  },
  {
   "q": "Bridge method là gì?",
   "o": [
    "Method nối hai thread",
    "Method tổng hợp do compiler tạo để duy trì đa hình giữa code generic và non-generic",
    "Method static của Object",
    "Method private của Class"
   ],
   "a": 1,
   "e": "Tạo ra sau Type Erasure."
  },
  {
   "q": "Đoạn nào KHÔNG hợp lệ do Type Erasure?",
   "o": [
    "if (myList instanceof List<String>)",
    "if (myList instanceof List<?>)",
    "if (myList instanceof List)",
    "List<String> l = new ArrayList<>();"
   ],
   "a": 0,
   "e": "Không có thông tin generic lúc runtime."
  },
  {
   "q": "Câu lệnh nào KHÔNG hợp lệ trong class Box<T>?",
   "o": [
    "T t = new T();",
    "T t = null;",
    "private T value;",
    "List<T> list = new ArrayList<>();"
   ],
   "a": 0,
   "e": "Không tạo instance của type parameter."
  },
  {
   "q": "Câu lệnh nào KHÔNG hợp lệ trong class Box<T>?",
   "o": [
    "List<T> l = new ArrayList<T>();",
    "Object[] arr = new Object[10];",
    "T t = (T) obj;",
    "T[] arr = new T[10];"
   ],
   "a": 3,
   "e": "Không tạo được mảng generic."
  },
  {
   "q": "Vì sao new T[10] không hợp lệ?",
   "o": [
    "Vì mảng không hỗ trợ generics ở mọi ngôn ngữ",
    "Vì T là final",
    "Vì T bị erasure nên runtime không biết kiểu thật của mảng",
    "Vì T luôn là Object nên hợp lệ nhưng cảnh báo"
   ],
   "a": 2,
   "e": "Kiểu của T không còn tại runtime."
  },
  {
   "q": "Hệ quả đúng của Type Erasure là gì?",
   "o": [
    "Có thể dùng new T()",
    "Không thể lấy thông tin kiểu generic lúc chạy",
    "Có thể dùng instanceof List<String>",
    "Có thể tạo new T[10]"
   ],
   "a": 1,
   "e": "Thông tin kiểu đã bị xóa."
  },
  {
   "q": "Đoạn code in ra gì?\nList<String> a = new ArrayList<>();\nList<Integer> b = new ArrayList<>();\nSystem.out.println(a.getClass() == b.getClass());",
   "o": [
    "false",
    "true",
    "Lỗi biên dịch",
    "Ném exception"
   ],
   "a": 1,
   "e": "Sau erasure cả hai đều là ArrayList."
  },
  {
   "q": "Generics hoạt động ở giai đoạn nào?",
   "o": [
    "Chủ yếu ở compile time",
    "Chủ yếu ở runtime",
    "Chỉ ở class loading",
    "Chỉ khi GC chạy"
   ],
   "a": 0,
   "e": "Sau compile thông tin đã bị xóa."
  },
  {
   "q": "Điều nào đúng về generics và primitive?",
   "o": [
    "List<int> hợp lệ",
    "Có thể dùng long làm type argument",
    "Primitive được tự động erasure thành Object",
    "Type argument phải là reference type nên dùng wrapper như Integer"
   ],
   "a": 3,
   "e": "Do erasure thành Object nên không dùng primitive."
  },
  {
   "q": "Trước Java 5, collection thường lưu phần tử dưới dạng nào?",
   "o": [
    "Kiểu generic",
    "String",
    "Object và phải cast khi lấy ra",
    "Interface Comparable"
   ],
   "a": 2,
   "e": "Dẫn đến ClassCastException lúc chạy."
  },
  {
   "q": "Generics làm tăng khả năng nào của code?",
   "o": [
    "Giảm số lớp ở Java API xuống 1",
    "Tăng kích thước heap",
    "Tái sử dụng logic cho nhiều kiểu mà không lặp code",
    "Tăng mức đa luồng"
   ],
   "a": 2,
   "e": "Một thuật toán cho List<Integer>, List<String>..."
  },
  {
   "q": "Phát biểu nào về Generics là SAI?",
   "o": [
    "Giúp phát hiện lỗi kiểu ở compile time",
    "Thông tin kiểu generic luôn có đầy đủ trong bytecode lúc runtime",
    "Giúp loại bỏ cast tường minh",
    "Dựa trên Type Erasure"
   ],
   "a": 1,
   "e": "Erasure xóa thông tin generic."
  },
  {
   "q": "Compiler thực hiện bước nào sau để bảo đảm type safety khi erasure?",
   "o": [
    "Chèn cast tự động",
    "Thêm annotation",
    "Sinh class mới cho mỗi kiểu",
    "Chuyển T thành int"
   ],
   "a": 0,
   "e": "Generics của Java dùng erasure, không sinh class mới cho mỗi kiểu."
  },
  {
   "q": "Phát biểu nào đúng khi so sánh generics Java với template C++?",
   "o": [
    "Java sinh class mới cho mỗi kiểu như C++",
    "Java giữ kiểu đầy đủ lúc runtime",
    "Java không có generics",
    "Java dùng erasure, một bản bytecode chung cho mọi kiểu"
   ],
   "a": 3,
   "e": "Một Node.class cho mọi Node<T>."
  },
  {
   "q": "Mục tiêu của tham số hóa kiểu (parameterized types) là gì?",
   "o": [
    "Cho phép thay đổi kiểu object lúc runtime",
    "Loại bỏ kiểu static",
    "Chạy code nhanh hơn C",
    "Cho phép class/method tái sử dụng với các kiểu khác nhau trong khi vẫn type-safe"
   ],
   "a": 3,
   "e": "An toàn kiểu + tái sử dụng."
  },
  {
   "q": "Cách khai báo Map đúng với generics là gì?",
   "o": [
    "Map<int, String> m = new HashMap<>();",
    "Map<String> m = new HashMap<>();",
    "Map<String, Integer> m = new HashMap<>();",
    "Map m<String,Integer> = new HashMap<>();"
   ],
   "a": 2,
   "e": "Hai type parameter K, V; không dùng primitive."
  },
  {
   "q": "Quy tắc PECS trong wildcard generics là gì?",
   "o": [
    "Producer Super, Consumer Extends",
    "Producer Extends, Consumer Super",
    "Primitive Extends, Class Super",
    "Public Extends, Class Static"
   ],
   "a": 1,
   "e": "Collection đóng vai trò producer (chỉ đọc) dùng ? extends T; consumer (ghi vào) dùng ? super T."
  },
  {
   "q": "Đoạn code nào gây lỗi biên dịch do generics là invariant?",
   "o": [
    "List<? extends Number> l = new ArrayList<Integer>();",
    "List<Number> l = new ArrayList<Integer>();",
    "List<?> l = new ArrayList<String>();",
    "List<? super Integer> l = new ArrayList<Number>();"
   ],
   "a": 1,
   "e": "List<Integer> không phải subtype của List<Number>; muốn linh hoạt phải dùng wildcard."
  },
  {
   "q": "Với List<? extends Number> nums, thao tác nào hợp lệ?",
   "o": [
    "nums.add(Integer.valueOf(1));",
    "nums.add(Double.valueOf(1.0));",
    "Number n = nums.get(0);",
    "nums.add(new Object());"
   ],
   "a": 2,
   "e": "Với ? extends chỉ đọc an toàn (lấy ra là Number); không thể add (trừ null) vì không biết kiểu thật."
  }
 ]
};
