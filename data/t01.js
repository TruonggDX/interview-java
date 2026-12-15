window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t01"] = {
 "essays": [
  {
   "q": "Java có những kiểu dữ liệu nguyên thủy nào, và giá trị mặc định/kích thước của chúng?",
   "a": "Java có 8 kiểu nguyên thủy: byte (1 byte), short (2), int (4), long (8), float (4), double (8), boolean và char (2 bytes, '\\u0000'–'\\uffff'). Giá trị mặc định là 0 cho các kiểu số (0L, 0.0f, 0.0d), false cho boolean, '\\u0000' cho char. Số nguyên mặc định là int, số thực mặc định là double nên long cần hậu tố L, float cần hậu tố f. Kiểu nguyên thủy lưu trực tiếp giá trị, còn reference types (String, Array, Object) lưu tham chiếu.",
   "kw": [
    [
     "8",
     "tám"
    ],
    [
     "byte"
    ],
    [
     "int"
    ],
    [
     "double"
    ],
    [
     "boolean"
    ],
    [
     "mặc định",
     "mac dinh",
     "default"
    ]
   ]
  },
  {
   "q": "Phân biệt widening và narrowing casting trong Java. Cho ví dụ mất dữ liệu.",
   "a": "Widening là chuyển từ kiểu nhỏ sang kiểu lớn (byte → short → int → long → float → double), tự động và không mất dữ liệu. Narrowing là chuyển từ kiểu lớn sang nhỏ, phải ép kiểu thủ công và có thể mất dữ liệu. Ví dụ: int i = 300; byte b = (byte) i; cho ra 44 vì 300 vượt phạm vi byte (-128 đến 127).",
   "kw": [
    [
     "widening",
     "mở rộng",
     "mo rong"
    ],
    [
     "narrowing",
     "thu hẹp",
     "thu hep"
    ],
    [
     "tự động",
     "tu dong",
     "automatic"
    ],
    [
     "thủ công",
     "thu cong",
     "ép kiểu",
     "explicit",
     "manual"
    ],
    [
     "mất dữ liệu",
     "mat du lieu",
     "data loss"
    ]
   ]
  },
  {
   "q": "Upcasting và downcasting với reference types khác nhau thế nào?",
   "a": "Upcasting chuyển từ subclass lên superclass (Animal a = new Dog();), thực hiện tự động và an toàn. Downcasting chuyển từ superclass xuống subclass (Dog d = (Dog) animal;), phải ép kiểu thủ công và có thể ném ClassCastException nếu đối tượng thực tế không phải kiểu đó.",
   "kw": [
    [
     "upcasting",
     "upcast"
    ],
    [
     "downcasting",
     "downcast"
    ],
    [
     "classcastexception",
     "class cast"
    ],
    [
     "tự động",
     "tu dong",
     "automatic"
    ],
    [
     "thủ công",
     "thu cong",
     "ép kiểu",
     "explicit"
    ]
   ]
  },
  {
   "q": "Wrapper class là gì và tại sao cần chúng?",
   "a": "Wrapper class là các lớp đối tượng bọc kiểu nguyên thủy (Integer cho int, Double cho double, Boolean, Character...). Cần chúng vì Collections và Generics chỉ làm việc với kiểu đối tượng (không có List<int>), cung cấp các phương thức tiện ích (parseInt, toString, MAX_VALUE) và cho phép giá trị null (Integer y = null hợp lệ, int x = null lỗi biên dịch).",
   "kw": [
    [
     "wrapper"
    ],
    [
     "collections",
     "collection",
     "generics",
     "generic"
    ],
    [
     "đối tượng",
     "doi tuong",
     "object"
    ],
    [
     "null"
    ],
    [
     "integer"
    ]
   ]
  },
  {
   "q": "Autoboxing và unboxing là gì? Chi phí của chúng?",
   "a": "Autoboxing là tự động chuyển kiểu nguyên thủy sang wrapper (Integer i = 10;), unboxing là tự động chuyển wrapper về nguyên thủy (int v = i;), có từ Java 5. Cả hai có chi phí về hiệu suất và bộ nhớ vì phải tạo/đọc object wrapper; ví dụ Integer sum = 0; sum += i trong vòng lặp lớn sẽ unbox + box mỗi lần, chậm hơn nhiều so với int sum.",
   "kw": [
    [
     "autoboxing",
     "boxing"
    ],
    [
     "unboxing"
    ],
    [
     "java 5",
     "java5",
     "1.5"
    ],
    [
     "hiệu suất",
     "hieu suat",
     "performance",
     "chi phí",
     "chậm",
     "cham"
    ],
    [
     "wrapper"
    ]
   ]
  },
  {
   "q": "So sánh biến cục bộ, biến instance và biến lớp (static).",
   "a": "Biến cục bộ khai báo trong method/constructor/block, nằm trên stack, không có giá trị mặc định (phải khởi tạo trước khi dùng), mỗi lần gọi tạo bản mới. Biến instance khai báo trong class ngoài method, nằm trên heap cùng object, có giá trị mặc định, mỗi object có bản riêng. Biến lớp khai báo với static, lưu ở Method Area, có giá trị mặc định, chỉ một bản chung cho mọi object và truy cập qua ClassName.variable.",
   "kw": [
    [
     "local",
     "cục bộ",
     "cuc bo"
    ],
    [
     "instance"
    ],
    [
     "static",
     "lớp",
     "class variable"
    ],
    [
     "stack"
    ],
    [
     "heap"
    ],
    [
     "mặc định",
     "mac dinh",
     "default"
    ]
   ]
  },
  {
   "q": "Variable scope trong Java gồm những loại nào?",
   "a": "Có ba loại: class scope (biến instance/static truy cập được từ mọi method trong lớp), method scope (biến cục bộ chỉ dùng được trong method khai báo nó) và block scope (biến khai báo trong if, for, while... chỉ tồn tại trong block đó). Dùng biến ngoài scope gây lỗi biên dịch.",
   "kw": [
    [
     "class scope",
     "phạm vi lớp",
     "pham vi lop"
    ],
    [
     "method scope",
     "phạm vi method",
     "pham vi method"
    ],
    [
     "block scope",
     "phạm vi block",
     "pham vi block",
     "block"
    ],
    [
     "lỗi biên dịch",
     "compile error",
     "loi bien dich",
     "compile"
    ]
   ]
  },
  {
   "q": "Variable shadowing là gì? Làm sao tránh và truy cập biến bị che?",
   "a": "Variable shadowing xảy ra khi biến ở phạm vi hẹp hơn có cùng tên với biến ở phạm vi rộng hơn, che khuất biến ngoài (ví dụ biến cục bộ x che biến instance x). Truy cập biến instance bị che bằng this.x. Lưu ý Java không cho phép biến cục bộ trùng tên với biến cục bộ/tham số khác trong cùng method (lỗi biên dịch). Nên tránh vì gây nhầm lẫn, bug tiềm ẩn, khó bảo trì: dùng tên khác nhau, dùng this và bật cảnh báo của IDE.",
   "kw": [
    [
     "shadowing",
     "che khuất",
     "che khuat"
    ],
    [
     "this"
    ],
    [
     "cùng tên",
     "cung ten",
     "same name"
    ],
    [
     "phạm vi",
     "pham vi",
     "scope"
    ],
    [
     "nhầm lẫn",
     "nham lan",
     "bug",
     "confus"
    ]
   ]
  },
  {
   "q": "So sánh stack và heap memory liên quan đến biến.",
   "a": "Stack lưu biến cục bộ và references, nhỏ, nhanh, quản lý tự động theo LIFO, mỗi thread có stack riêng, lỗi là StackOverflowError. Heap lưu objects và instance variables, lớn và cấu hình được, chậm hơn, do Garbage Collector quản lý, chia sẻ giữa mọi thread, lỗi là OutOfMemoryError. Khi method kết thúc biến cục bộ bị xóa, object trên heap tồn tại đến khi GC thu gom.",
   "kw": [
    [
     "stack"
    ],
    [
     "heap"
    ],
    [
     "lifo"
    ],
    [
     "garbage collector",
     "gc",
     "thu gom"
    ],
    [
     "stackoverflowerror",
     "stack overflow"
    ],
    [
     "outofmemoryerror",
     "out of memory",
     "outofmemory"
    ]
   ]
  },
  {
   "q": "Phân biệt final, finally và finalize.",
   "a": "final là keyword: biến final không đổi giá trị sau khi khởi tạo, method final không bị override, class final không bị kế thừa. finally là khối trong try-catch-finally luôn được thực thi dù có ngoại lệ hay không, thường để giải phóng tài nguyên. finalize() là phương thức của Object được GC gọi trước khi thu gom đối tượng; không khuyến khích dùng vì không đảm bảo khi nào hoặc có được gọi hay không.",
   "kw": [
    [
     "final"
    ],
    [
     "finally"
    ],
    [
     "finalize"
    ],
    [
     "override",
     "ghi đè",
     "ghi de"
    ],
    [
     "garbage collector",
     "gc",
     "thu gom"
    ],
    [
     "tài nguyên",
     "tai nguyen",
     "resource",
     "try"
    ]
   ]
  },
  {
   "q": "Khác biệt giữa == và equals()? Trường hợp đặc biệt với enum?",
   "a": "Với primitive, == so sánh giá trị; với reference, == so sánh địa chỉ ô nhớ (cùng một object hay không). equals() của Object mặc định giống ==, nhưng String, Integer, Double... override để so sánh nội dung; lớp tự viết nên override cả equals() và hashCode(). Với enum có thể dùng == an toàn vì JVM đảm bảo mỗi hằng số enum chỉ có một instance duy nhất.",
   "kw": [
    [
     "==",
     "toán tử",
     "so sánh địa chỉ",
     "dia chi",
     "address"
    ],
    [
     "equals"
    ],
    [
     "hashcode"
    ],
    [
     "override",
     "ghi đè",
     "ghi de"
    ],
    [
     "enum"
    ]
   ]
  },
  {
   "q": "Varargs là gì và cú pháp sử dụng?",
   "a": "Varargs (variable arguments) cho phép method nhận 0 hoặc nhiều đối số, khai báo bằng dấu ... sau kiểu của tham số cuối cùng, ví dụ void printMessages(String... messages). Bên trong method, varargs được xử lý như một mảng nên có thể duyệt bằng for-each hoặc truy cập theo chỉ số.",
   "kw": [
    [
     "varargs",
     "variable arguments",
     "..."
    ],
    [
     "mảng",
     "mang",
     "array"
    ],
    [
     "tham số cuối",
     "tham so cuoi",
     "cuối cùng",
     "last"
    ],
    [
     "0",
     "không",
     "khong",
     "zero"
    ]
   ]
  },
  {
   "q": "Có cần kiểm tra null trước khi dùng instanceof không?",
   "a": "Không cần. instanceof với tham chiếu null luôn trả về false và không ném NullPointerException, nên code gọn hơn. Ví dụ String text = null; text instanceof String cho kết quả false.",
   "kw": [
    [
     "instanceof"
    ],
    [
     "null"
    ],
    [
     "false"
    ],
    [
     "nullpointerexception",
     "npe"
    ]
   ]
  },
  {
   "q": "Khác biệt giữa break và continue?",
   "a": "break thoát hoàn toàn khỏi vòng lặp gần nhất chứa nó, chương trình chạy tiếp từ câu lệnh sau vòng lặp. continue bỏ qua phần còn lại của lần lặp hiện tại và chuyển sang lần lặp kế tiếp.",
   "kw": [
    [
     "break"
    ],
    [
     "continue"
    ],
    [
     "thoát",
     "thoat",
     "exit",
     "kết thúc",
     "ket thuc"
    ],
    [
     "lần lặp",
     "lan lap",
     "iteration",
     "bỏ qua",
     "bo qua",
     "skip"
    ]
   ]
  },
  {
   "q": "So sánh Array và ArrayList.",
   "a": "Array có kích thước cố định, chứa được cả primitive và object, truy cập nhanh trực tiếp qua chỉ số, API ít (thuộc tính length), không hỗ trợ Generics. ArrayList có kích thước động, chỉ chứa object (primitive phải dùng wrapper), chậm hơn một chút do quản lý mảng nội bộ, có nhiều phương thức (add, remove, size, contains...) và hỗ trợ Generics để an toàn kiểu lúc biên dịch.",
   "kw": [
    [
     "cố định",
     "co dinh",
     "fixed"
    ],
    [
     "động",
     "dong",
     "dynamic"
    ],
    [
     "primitive",
     "nguyên thủy",
     "nguyen thuy"
    ],
    [
     "wrapper"
    ],
    [
     "generics",
     "generic"
    ],
    [
     "length",
     "size"
    ]
   ]
  },
  {
   "q": "Blank final variable là gì? Phải khởi tạo ở đâu?",
   "a": "Blank final variable là biến final không được khởi tạo ngay lúc khai báo. Nếu là biến instance (non-static) phải được gán trong constructor; nếu là biến static phải được gán trong static block.",
   "kw": [
    [
     "blank final"
    ],
    [
     "constructor"
    ],
    [
     "static block",
     "khối static",
     "khoi static"
    ],
    [
     "final"
    ]
   ]
  },
  {
   "q": "Có thể thay đổi giá trị biến final không?",
   "a": "Bình thường là không, đó là mục đích của final. Tuy nhiên có thể dùng Reflection: gọi field.setAccessible(true) rồi field.set() để gán giá trị mới. Đây là kỹ thuật nguy hiểm, đi ngược nguyên tắc thiết kế, chỉ dùng trong trường hợp đặc biệt như framework hay thư viện serialization.",
   "kw": [
    [
     "reflection"
    ],
    [
     "setaccessible"
    ],
    [
     "nguy hiểm",
     "nguy hiem",
     "không khuyến khích",
     "khong khuyen khich",
     "dangerous"
    ],
    [
     "final"
    ]
   ]
  },
  {
   "q": "Java là pass-by-value hay pass-by-reference? Giải thích với object.",
   "a": "Java strictly pass-by-value: luôn truyền bản sao của giá trị. Với primitive, bản sao giá trị nên thay đổi trong method không ảnh hưởng biến gốc. Với object, bản sao của tham chiếu (địa chỉ) được truyền: có thể thay đổi trạng thái object qua tham chiếu đó và ảnh hưởng object gốc, nhưng gán tham chiếu sang object mới (p = new Person()) chỉ đổi bản sao, không ảnh hưởng tham chiếu gốc.",
   "kw": [
    [
     "pass-by-value",
     "pass by value",
     "truyền theo giá trị",
     "truyen theo gia tri"
    ],
    [
     "bản sao",
     "ban sao",
     "copy"
    ],
    [
     "tham chiếu",
     "tham chieu",
     "reference"
    ],
    [
     "trạng thái",
     "trang thai",
     "state",
     "thuộc tính"
    ],
    [
     "primitive",
     "nguyên thủy",
     "nguyen thuy"
    ]
   ]
  },
  {
   "q": "Phân biệt Checked và Unchecked Exception.",
   "a": "Checked Exception kế thừa Exception (không phải RuntimeException), được compiler kiểm tra: bắt buộc catch hoặc khai báo throws; đại diện lỗi dự đoán và phục hồi được (IOException, SQLException, FileNotFoundException). Unchecked Exception kế thừa RuntimeException hoặc Error, không bắt buộc xử lý; thường là lỗi lập trình hoặc lỗi không phục hồi (NullPointerException, ArrayIndexOutOfBoundsException, IllegalArgumentException).",
   "kw": [
    [
     "checked"
    ],
    [
     "unchecked"
    ],
    [
     "runtimeexception",
     "runtime exception"
    ],
    [
     "throws",
     "catch"
    ],
    [
     "compile",
     "biên dịch",
     "bien dich"
    ]
   ]
  },
  {
   "q": "Java Memory Model gồm những thành phần nào và có vai trò gì?",
   "a": "JMM định nghĩa cách các thread tương tác với bộ nhớ và cách thay đổi của một thread được thread khác nhìn thấy. Thành phần: Heap (objects, chia sẻ giữa threads), Stack (riêng mỗi thread, chứa method calls, local variables, references), Method Area (class metadata, static variables, constant pool), PC Register (instruction hiện tại), Native Method Stack (cho native C/C++). JMM quản lý synchronization, visibility và đảm bảo happens-before, xử lý volatile và synchronized.",
   "kw": [
    [
     "heap"
    ],
    [
     "stack"
    ],
    [
     "method area"
    ],
    [
     "pc register",
     "program counter"
    ],
    [
     "native"
    ],
    [
     "happens-before",
     "happens before",
     "visibility",
     "volatile"
    ]
   ]
  },
  {
   "q": "Khi nào xảy ra StackOverflowError và OutOfMemoryError (heap)?",
   "a": "StackOverflowError xảy ra khi stack của thread đầy: đệ quy vô hạn, recursive không có điều kiện dừng đúng, chuỗi method call quá sâu. OutOfMemoryError (heap) xảy ra khi không đủ heap để cấp phát object mới: memory leak, quá nhiều object lớn, caching quá mức, hoặc ứng dụng thiếu bộ nhớ.",
   "kw": [
    [
     "stackoverflowerror",
     "stack overflow"
    ],
    [
     "outofmemoryerror",
     "out of memory",
     "outofmemory"
    ],
    [
     "đệ quy",
     "de quy",
     "recursion",
     "recursive"
    ],
    [
     "memory leak",
     "rò rỉ",
     "ro ri"
    ],
    [
     "heap"
    ]
   ]
  },
  {
   "q": "ArrayList hoạt động bên trong thế nào khi vượt capacity? Cách tối ưu?",
   "a": "ArrayList dùng mảng nội bộ; capacity là kích thước mảng, size là số phần tử thực. Khi add làm size vượt capacity, nó tạo mảng mới lớn hơn (thường 1.5 lần), copy phần tử cũ sang, thêm phần tử mới rồi trỏ tham chiếu sang mảng mới. Tối ưu: khởi tạo với initialCapacity phù hợp, dùng ensureCapacity() trước khi thêm nhiều, và trimToSize() khi đã xong để tiết kiệm bộ nhớ.",
   "kw": [
    [
     "capacity"
    ],
    [
     "1.5",
     "1,5",
     "một rưỡi",
     "mot ruoi"
    ],
    [
     "mảng mới",
     "mang moi",
     "new array",
     "copy",
     "sao chép",
     "sao chep"
    ],
    [
     "ensurecapacity",
     "initialcapacity",
     "initial capacity"
    ],
    [
     "trimtosize"
    ]
   ]
  },
  {
   "q": "Chuyển đổi giữa Array và ArrayList như thế nào? Arrays.asList() khác new ArrayList<>(Arrays.asList()) ra sao?",
   "a": "ArrayList sang Array dùng toArray(new String[0]). Array sang list có thể dùng Arrays.asList(), new ArrayList<>(Arrays.asList(arr)), Collections.addAll() hoặc Stream. Arrays.asList() trả về list fixed-size, backed by mảng gốc: set() hoạt động và ghi ngược vào mảng, nhưng add/remove ném UnsupportedOperationException. new ArrayList<>(Arrays.asList()) tạo ArrayList mới độc lập, thêm/xóa/sửa tự do và không ảnh hưởng mảng gốc.",
   "kw": [
    [
     "toarray"
    ],
    [
     "arrays.aslist",
     "aslist"
    ],
    [
     "fixed-size",
     "fixed size",
     "kích thước cố định",
     "kich thuoc co dinh"
    ],
    [
     "unsupportedoperationexception",
     "unsupported"
    ],
    [
     "backed",
     "mảng gốc",
     "mang goc",
     "độc lập",
     "doc lap"
    ]
   ]
  },
  {
   "q": "Tại sao ArrayList không thể chứa kiểu nguyên thủy? Có giải pháp nào?",
   "a": "Vì Generics chỉ hoạt động với reference types (qua Type Erasure thay type parameter bằng Object/upper bound, mà primitive không phải Object). Java dùng wrapper classes và autoboxing để thêm giá trị primitive, nhưng tốn bộ nhớ và hiệu năng. Giải pháp: dùng mảng int[] hoặc thư viện như Eclipse Collections, Trove, FastUtil (IntArrayList); Project Valhalla trong tương lai có thể hỗ trợ nhưng chưa phát hành.",
   "kw": [
    [
     "generics",
     "generic"
    ],
    [
     "type erasure",
     "erasure"
    ],
    [
     "wrapper"
    ],
    [
     "autoboxing",
     "boxing"
    ],
    [
     "eclipse collections",
     "trove",
     "fastutil",
     "int[]",
     "mảng",
     "mang"
    ]
   ]
  },
  {
   "q": "ArrayList có thread-safe không? Làm sao đồng bộ hóa?",
   "a": "Không, ArrayList không thread-safe; truy cập đồng thời không đồng bộ có thể gây kết quả sai hoặc ConcurrentModificationException. Giải pháp: Collections.synchronizedList() (khi duyệt vẫn phải synchronized thủ công), CopyOnWriteArrayList (mỗi thao tác ghi tạo bản sao mảng, phù hợp đọc nhiều ghi ít) hoặc các cấu trúc trong java.util.concurrent.",
   "kw": [
    [
     "thread-safe",
     "thread safe",
     "đồng bộ",
     "dong bo"
    ],
    [
     "synchronizedlist",
     "synchronized"
    ],
    [
     "copyonwritearraylist",
     "copyonwrite",
     "copy on write"
    ],
    [
     "concurrentmodificationexception"
    ],
    [
     "java.util.concurrent",
     "concurrent"
    ]
   ]
  },
  {
   "q": "Khi nào dùng LinkedList thay vì ArrayList, và tại sao nên khai báo biến kiểu List?",
   "a": "ArrayList dựa trên mảng động: get/set O(1), chèn/xóa giữa O(n). LinkedList dựa trên danh sách liên kết đôi: thêm/xóa đầu/cuối O(1), truy cập theo chỉ số O(n); dùng khi thêm/xóa thường xuyên ở đầu hoặc dùng như Queue/Deque, nhưng đa số trường hợp ArrayList tốt hơn. Nên khai báo List<String> thay vì ArrayList<String> theo nguyên tắc program to an interface: dễ đổi implementation, method nhận/trả interface dễ test và mở rộng, tương thích API.",
   "kw": [
    [
     "linkedlist",
     "danh sách liên kết",
     "doubly-linked",
     "doubly linked"
    ],
    [
     "arraylist"
    ],
    [
     "o(1)",
     "o(n)"
    ],
    [
     "interface"
    ],
    [
     "queue",
     "deque"
    ]
   ]
  },
  {
   "q": "Cách tạo list/array bất biến (immutable) trong Java?",
   "a": "Mảng không thể thực sự bất biến: dùng final cho tham chiếu, không cung cấp setter, clone khi nhận vào và trả ra. Với list: Collections.unmodifiableList() chỉ là read-only view (list gốc đổi thì view đổi theo); List.of() (Java 9+) tạo immutable list thật, không cho phép null; List.copyOf() (Java 10+) tạo bản sao bất biến độc lập với list gốc.",
   "kw": [
    [
     "unmodifiablelist",
     "unmodifiable"
    ],
    [
     "list.of"
    ],
    [
     "list.copyof",
     "copyof"
    ],
    [
     "view",
     "read-only",
     "chỉ đọc",
     "chi doc"
    ],
    [
     "clone",
     "final"
    ]
   ]
  },
  {
   "q": "Khi nào Array nhanh hơn ArrayList đáng kể?",
   "a": "Array nhanh hơn khi truy cập phần tử trong vòng lặp rất lớn (không có overhead method call, nhanh hơn khoảng 10-20%), khi làm việc với primitive (int[] 4 bytes/phần tử so với Integer ~16 bytes cộng overhead autoboxing, tiết kiệm 3-4 lần), và trong các thuật toán hiệu suất cao như sorting, searching, matrix. Ngoài ra Array còn tự nhiên hơn cho mảng đa chiều.",
   "kw": [
    [
     "primitive",
     "nguyên thủy",
     "nguyen thuy"
    ],
    [
     "autoboxing",
     "boxing"
    ],
    [
     "bộ nhớ",
     "bo nho",
     "memory"
    ],
    [
     "truy cập",
     "truy cap",
     "access"
    ],
    [
     "method call",
     "overhead"
    ]
   ]
  },
  {
   "q": "Làm sao xóa phần tử khi duyệt ArrayList an toàn? Và sắp xếp Array/ArrayList thế nào?",
   "a": "Xóa trong for thông thường có thể gây lỗi hoặc bỏ sót phần tử; dùng Iterator.remove() hoặc removeIf() (Java 8+). Sắp xếp Array dùng Arrays.sort() (có thể kèm Comparator), ArrayList dùng Collections.sort() hoặc list.sort(Comparator); độ phức tạp O(n log n).",
   "kw": [
    [
     "iterator"
    ],
    [
     "removeif"
    ],
    [
     "arrays.sort"
    ],
    [
     "collections.sort",
     "list.sort",
     "sort"
    ],
    [
     "comparator"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Kích thước của kiểu nguyên thủy char trong Java là bao nhiêu?",
   "o": [
    "2 bytes",
    "1 byte",
    "4 bytes",
    "8 bytes"
   ],
   "a": 0,
   "e": "char dùng 2 bytes (Unicode '\\u0000' đến '\\uffff', tức 0 đến 65535)."
  },
  {
   "q": "Giá trị mặc định của kiểu long là gì?",
   "o": [
    "0.0d",
    "0L",
    "null",
    "false"
   ],
   "a": 1,
   "e": "long có giá trị mặc định 0L; 0.0d là của double; null chỉ dành cho reference."
  },
  {
   "q": "Dòng nào sau đây biên dịch được?",
   "o": [
    "float f = 3.14;",
    "long l = 10000000000;",
    "float f = 3.14f;",
    "int x = 3.5;"
   ],
   "a": 2,
   "e": "Số thực mặc định là double nên float cần hậu tố f; số 10000000000 vượt int nên long cần hậu tố L."
  },
  {
   "q": "Kiểu nào KHÔNG nằm trong 8 kiểu nguyên thủy của Java?",
   "o": [
    "char",
    "boolean",
    "short",
    "String"
   ],
   "a": 3,
   "e": "String là reference type (class), không phải kiểu nguyên thủy."
  },
  {
   "q": "Thứ tự widening casting đúng là gì?",
   "o": [
    "byte → short → int → long → float → double",
    "byte → int → short → long → double → float",
    "double → float → long → int → short → byte",
    "byte → short → long → int → float → double"
   ],
   "a": 0,
   "e": "Chuyển từ kiểu nhỏ sang lớn tự động theo thứ tự byte → short → int → long → float → double."
  },
  {
   "q": "Kết quả của đoạn code:\nint i = 300;\nbyte b = (byte) i;\nSystem.out.println(b);",
   "o": [
    "300",
    "44",
    "127",
    "Lỗi biên dịch"
   ],
   "a": 1,
   "e": "300 vượt phạm vi byte (-128..127), narrowing làm mất dữ liệu: 300 - 256 = 44."
  },
  {
   "q": "Downcasting từ Animal sang Dog khi đối tượng thực tế không phải Dog sẽ gây ra gì?",
   "o": [
    "NullPointerException",
    "Lỗi biên dịch",
    "ClassCastException",
    "Tự động trả về null"
   ],
   "a": 2,
   "e": "Downcasting thủ công qua ép kiểu, nếu sai kiểu runtime sẽ ném ClassCastException."
  },
  {
   "q": "Tại sao không thể khai báo List<int>?",
   "o": [
    "Vì int là kiểu deprecated",
    "Vì List chỉ nhận String",
    "Vì int có kích thước quá nhỏ",
    "Generics chỉ hoạt động với reference types, không với primitive"
   ],
   "a": 3,
   "e": "Phải dùng wrapper Integer; primitive không phải subclass của Object nên không dùng làm type parameter."
  },
  {
   "q": "Đoạn code nào gây lỗi biên dịch?",
   "o": [
    "int x = null;",
    "Integer y = null;",
    "String s = null;",
    "Object o = null;"
   ],
   "a": 0,
   "e": "Kiểu nguyên thủy không thể là null, còn wrapper và reference thì được."
  },
  {
   "q": "Autoboxing được giới thiệu từ phiên bản Java nào?",
   "o": [
    "Java 1.0",
    "Java 5",
    "Java 8",
    "Java 11"
   ],
   "a": 1,
   "e": "Autoboxing/unboxing xuất hiện từ Java 5."
  },
  {
   "q": "Đoạn code sau có vấn đề gì về hiệu suất?\nInteger sum = 0;\nfor (int i = 0; i < 1000000; i++) {\n    sum += i;\n}",
   "o": [
    "Vòng lặp chạy vô hạn",
    "Gây StackOverflowError",
    "Unboxing và autoboxing xảy ra mỗi lần lặp",
    "Không có vấn đề gì"
   ],
   "a": 2,
   "e": "sum là Integer nên mỗi lần += phải unbox, cộng rồi box lại; nên dùng int sum."
  },
  {
   "q": "Biến cục bộ (local variable) được lưu ở đâu và có giá trị mặc định không?",
   "o": [
    "Heap, có giá trị mặc định",
    "Method Area, có giá trị mặc định",
    "Stack, mặc định là 0",
    "Stack, không có giá trị mặc định"
   ],
   "a": 3,
   "e": "Biến cục bộ nằm trên stack và phải được khởi tạo trước khi sử dụng."
  },
  {
   "q": "Biến static (class variable) được lưu ở đâu và có bao nhiêu bản sao?",
   "o": [
    "Method Area, một bản sao duy nhất cho mọi object",
    "Heap, mỗi object một bản",
    "Stack, mỗi thread một bản",
    "Method Area, mỗi object một bản"
   ],
   "a": 0,
   "e": "Biến lớp dùng chung, tồn tại suốt vòng đời chương trình và truy cập qua ClassName.variable."
  },
  {
   "q": "Biến instance khác biến cục bộ ở điểm nào?",
   "o": [
    "Không có giá trị mặc định",
    "Có giá trị mặc định và mỗi object có bản sao riêng",
    "Chỉ có một bản sao cho cả lớp",
    "Chỉ tồn tại trong một method"
   ],
   "a": 1,
   "e": "Biến instance thuộc object trên heap, được gán giá trị mặc định (0, null, false)."
  },
  {
   "q": "Đoạn code sau in ra gì?\npublic int x = 10;\nvoid m() {\n    int x = 20;\n    System.out.println(x + \" \" + this.x);\n}",
   "o": [
    "10 20",
    "20 20",
    "20 10",
    "10 10"
   ],
   "a": 2,
   "e": "Biến cục bộ x che biến instance; this.x truy cập biến instance."
  },
  {
   "q": "Đoạn code nào gây lỗi biên dịch?",
   "o": [
    "int x = 10;\nSystem.out.println(x);",
    "for (int i = 0; i < 3; i++) { int y = i; }",
    "public int x = 10;\nvoid m() { System.out.println(x); }",
    "if (true) { int x = 10; }\nSystem.out.println(x);"
   ],
   "a": 3,
   "e": "x khai báo trong block if nên ngoài block không còn tồn tại (block scope)."
  },
  {
   "q": "Trường hợp shadowing nào sau đây hợp lệ trong Java?",
   "o": [
    "Biến cục bộ trong method trùng tên với biến instance",
    "Khai báo hai biến cục bộ cùng tên trong cùng một method scope",
    "Khai báo biến cục bộ trùng tên với tham số của method",
    "Khai báo biến trong block lồng nhau trùng tên biến cục bộ ngoài block"
   ],
   "a": 0,
   "e": "Java cho phép biến cục bộ che biến instance; nhưng khai báo lại biến cục bộ cùng tên trong cùng scope, trùng tham số hay trong block lồng nhau đều là lỗi biên dịch."
  },
  {
   "q": "Phát biểu nào về stack và heap là ĐÚNG?",
   "o": [
    "Heap có mỗi thread một vùng riêng",
    "Mỗi thread có stack riêng, còn heap chia sẻ giữa các thread",
    "Stack được quản lý bởi Garbage Collector",
    "Stack lớn hơn heap và chậm hơn"
   ],
   "a": 1,
   "e": "Stack thread-private, LIFO, nhanh; heap chung do GC quản lý."
  },
  {
   "q": "Với String name = \"Alice\"; trong method, phát biểu nào đúng?",
   "o": [
    "Cả biến và đối tượng đều nằm trên stack",
    "Cả biến và đối tượng đều nằm trên heap",
    "Biến name (reference) nằm trên stack, đối tượng String nằm trên heap",
    "Biến nằm trên heap, đối tượng nằm trên stack"
   ],
   "a": 2,
   "e": "Reference là biến cục bộ trên stack, object String trên heap."
  },
  {
   "q": "Từ khóa final khi áp dụng cho class có nghĩa gì?",
   "o": [
    "Class không thể được khởi tạo",
    "Class không có method nào",
    "Class chỉ có biến static",
    "Class không thể được kế thừa"
   ],
   "a": 3,
   "e": "final class không cho phép subclass; final method không cho override; final variable không đổi giá trị."
  },
  {
   "q": "Khối finally trong try-catch-finally được dùng để làm gì?",
   "o": [
    "Luôn chạy để giải phóng tài nguyên dù có ngoại lệ hay không",
    "Chỉ chạy khi có ngoại lệ xảy ra trong khối try",
    "Chỉ chạy khi khối try kết thúc mà không có ngoại lệ",
    "Thay thế hoàn toàn khối catch khi xử lý lỗi"
   ],
   "a": 0,
   "e": "finally luôn thực thi sau try (và catch nếu có), thường dùng đóng file, kết nối database."
  },
  {
   "q": "Phát biểu nào về finalize() là ĐÚNG?",
   "o": [
    "Đảm bảo luôn được gọi ngay khi object hết tham chiếu",
    "Được GC gọi trước khi thu gom object nhưng không đảm bảo khi nào hay có được gọi",
    "Là một từ khóa của Java",
    "Là khối dùng trong xử lý ngoại lệ"
   ],
   "a": 1,
   "e": "finalize() là method của Object, không được khuyến khích dùng vì không có đảm bảo."
  },
  {
   "q": "Với Integer a = Integer.valueOf(1000), b = Integer.valueOf(1000); biểu thức a == b cho kết quả gì?",
   "o": [
    "true",
    "Lỗi biên dịch",
    "false",
    "Ném NullPointerException"
   ],
   "a": 2,
   "e": "1000 nằm ngoài Integer cache (-128..127) nên valueOf tạo hai object khác nhau; == so sánh địa chỉ nên false, trong khi a.equals(b) là true."
  },
  {
   "q": "equals() mặc định trong lớp Object hoạt động như thế nào?",
   "o": [
    "So sánh nội dung các trường",
    "So sánh hashCode của hai đối tượng",
    "Luôn trả về true",
    "Giống toán tử ==, so sánh địa chỉ ô nhớ"
   ],
   "a": 3,
   "e": "Lớp tự viết cần override equals() (và hashCode()) để so sánh theo logic riêng."
  },
  {
   "q": "Tại sao có thể dùng == để so sánh hằng số enum an toàn?",
   "o": [
    "JVM đảm bảo mỗi hằng số enum chỉ có một instance duy nhất",
    "Vì enum là kiểu nguyên thủy",
    "Vì enum override equals() so sánh nội dung",
    "Vì == luôn so sánh giá trị"
   ],
   "a": 0,
   "e": "Mỗi enum constant là singleton nên so sánh địa chỉ cũng chính là so sánh giá trị logic."
  },
  {
   "q": "Cú pháp varargs nào đúng?",
   "o": [
    "public void print(int numbers...)",
    "public void print(int... numbers)",
    "public void print(...int numbers)",
    "public void print(int[]... numbers...)"
   ],
   "a": 1,
   "e": "Dấu ... đứng sau kiểu của tham số cuối cùng; bên trong là mảng."
  },
  {
   "q": "Lời gọi printMessages() (không có đối số) với void printMessages(String... messages) sẽ ra sao?",
   "o": [
    "Lỗi biên dịch",
    "Ném NullPointerException",
    "Hợp lệ, messages là mảng rỗng",
    "messages là null"
   ],
   "a": 2,
   "e": "Varargs chấp nhận 0 hoặc nhiều đối số; mảng được tạo rỗng."
  },
  {
   "q": "Đoạn code sau in ra gì?\nString text = null;\nSystem.out.println(text instanceof String);",
   "o": [
    "true",
    "Ném NullPointerException",
    "Lỗi biên dịch",
    "false"
   ],
   "a": 3,
   "e": "instanceof với null luôn trả về false, không cần kiểm tra null trước."
  },
  {
   "q": "Câu lệnh continue trong vòng lặp có tác dụng gì?",
   "o": [
    "Bỏ qua phần còn lại của lần lặp hiện tại và sang lần lặp tiếp theo",
    "Thoát hoàn toàn khỏi vòng lặp",
    "Dừng chương trình",
    "Chạy lại lần lặp hiện tại từ đầu"
   ],
   "a": 0,
   "e": "break mới là thoát hoàn toàn vòng lặp gần nhất."
  },
  {
   "q": "Điểm khác biệt nào giữa Array và ArrayList là ĐÚNG?",
   "o": [
    "ArrayList có kích thước cố định, Array có kích thước động",
    "Array có thể chứa primitive, ArrayList chỉ chứa object",
    "Array hỗ trợ Generics, ArrayList thì không",
    "ArrayList nhanh hơn Array khi truy cập phần tử"
   ],
   "a": 1,
   "e": "Array cố định kích thước, chứa được primitive, không Generics; ArrayList động và chỉ chứa object."
  },
  {
   "q": "Biến final instance chưa khởi tạo lúc khai báo (blank final) phải được gán ở đâu?",
   "o": [
    "Trong bất kỳ method nào",
    "Trong khối static",
    "Trong constructor",
    "Không cần gán"
   ],
   "a": 2,
   "e": "Blank final non-static phải gán trong constructor; static blank final gán trong static block."
  },
  {
   "q": "Biến static final chưa khởi tạo lúc khai báo phải được gán ở đâu?",
   "o": [
    "Trong constructor",
    "Trong method main",
    "Trong khối finally",
    "Trong static block"
   ],
   "a": 3,
   "e": "Biến static không thuộc object nên không thể gán trong constructor."
  },
  {
   "q": "Cách nào có thể thay đổi giá trị biến final bằng kỹ thuật không khuyến khích?",
   "o": [
    "Reflection: setAccessible(true) rồi field.set()",
    "Dùng toán tử gán lại bình thường",
    "Dùng từ khóa unfinal",
    "Dùng instanceof"
   ],
   "a": 0,
   "e": "Reflection API cho phép bỏ qua kiểm tra truy cập, chỉ nên dùng trong framework hay serialization."
  },
  {
   "q": "Đoạn code sau in ra gì?\nvoid change(int x) { x = 10; }\nint v = 5;\nchange(v);\nSystem.out.println(v);",
   "o": [
    "10",
    "5",
    "0",
    "Lỗi biên dịch"
   ],
   "a": 1,
   "e": "Java pass-by-value: method chỉ thay đổi bản sao của v."
  },
  {
   "q": "Với:\nvoid changePerson(Person p) {\n    p.name = \"Jane\";\n    p = new Person(\"John\");\n}\nPerson person = new Person(\"Alice\");\nchangePerson(person);\nthì person.name là gì?",
   "o": [
    "Alice",
    "John",
    "Jane",
    "null"
   ],
   "a": 2,
   "e": "Thay đổi trạng thái qua bản sao reference ảnh hưởng object gốc, còn gán p = new ... chỉ đổi bản sao reference."
  },
  {
   "q": "Exception nào là checked exception?",
   "o": [
    "NullPointerException",
    "IllegalArgumentException",
    "ArrayIndexOutOfBoundsException",
    "IOException"
   ],
   "a": 3,
   "e": "IOException, SQLException, FileNotFoundException là checked; các exception còn lại kế thừa RuntimeException (unchecked)."
  },
  {
   "q": "Unchecked exception kế thừa từ lớp nào?",
   "o": [
    "RuntimeException hoặc Error",
    "Exception nhưng không phải RuntimeException",
    "SQLException",
    "IOException"
   ],
   "a": 0,
   "e": "Checked exception kế thừa Exception (trừ RuntimeException); unchecked là RuntimeException và Error."
  },
  {
   "q": "Vùng nhớ nào trong JMM lưu class metadata, static variables và constant pool?",
   "o": [
    "Native Method Stack",
    "Method Area",
    "PC Register",
    "Stack"
   ],
   "a": 1,
   "e": "Method Area lưu class metadata, static variables, constant pool; Heap lưu objects."
  },
  {
   "q": "Program Counter (PC) Register lưu thông tin gì?",
   "o": [
    "Danh sách các object trên heap",
    "Các biến static của lớp",
    "Địa chỉ instruction hiện tại của thread",
    "Dữ liệu của native methods"
   ],
   "a": 2,
   "e": "Mỗi thread có PC Register riêng theo dõi instruction đang thực thi."
  },
  {
   "q": "Nguyên nhân nào thường gây StackOverflowError?",
   "o": [
    "Tạo quá nhiều object lớn trên heap",
    "Memory leak do cache",
    "Thiếu dung lượng đĩa",
    "Đệ quy vô hạn không có điều kiện dừng"
   ],
   "a": 3,
   "e": "Gọi đệ quy sâu làm đầy stack của thread; các nguyên nhân kia gây OutOfMemoryError."
  },
  {
   "q": "Đoạn code sau sẽ gây lỗi gì?\nList<byte[]> list = new ArrayList<>();\nwhile (true) {\n    list.add(new byte[1024 * 1024]);\n}",
   "o": [
    "OutOfMemoryError",
    "StackOverflowError",
    "ClassCastException",
    "Không lỗi, chạy mãi mãi"
   ],
   "a": 0,
   "e": "Liên tục cấp phát 1MB và giữ tham chiếu khiến heap cạn kiệt."
  },
  {
   "q": "Khi ArrayList đầy capacity, nó tăng kích thước mảng nội bộ thế nào?",
   "o": [
    "Tăng thêm đúng 1 phần tử",
    "Tạo mảng mới lớn hơn khoảng 1.5 lần rồi copy phần tử sang",
    "Mở rộng mảng tại chỗ gấp đôi",
    "Chuyển sang cấu trúc danh sách liên kết"
   ],
   "a": 1,
   "e": "Quá trình tạo mảng mới và copy tốn kém, nên đặt initialCapacity nếu biết trước số phần tử."
  },
  {
   "q": "Độ phức tạp của thao tác add() cuối ArrayList là gì?",
   "o": [
    "Luôn O(n)",
    "Luôn O(log n)",
    "O(1) amortized, O(n) trường hợp xấu nhất khi resize",
    "Luôn O(1) kể cả khi resize"
   ],
   "a": 2,
   "e": "Phần lớn lần add là O(1); khi phải resize cần copy nên O(n)."
  },
  {
   "q": "Phương thức nào của ArrayList giảm capacity xuống bằng size để tiết kiệm bộ nhớ?",
   "o": [
    "ensureCapacity()",
    "clear()",
    "shrink()",
    "trimToSize()"
   ],
   "a": 3,
   "e": "ensureCapacity dùng để tăng trước capacity; trimToSize() cắt phần thừa."
  },
  {
   "q": "Cách nào xóa an toàn các phần tử thỏa điều kiện khi duyệt ArrayList?",
   "o": [
    "Dùng Iterator.remove() hoặc removeIf()",
    "Dùng list.remove() trong vòng for thông thường",
    "Dùng for-each rồi list.remove()",
    "Dùng Arrays.asList()"
   ],
   "a": 0,
   "e": "Xóa trong for thông thường có thể bỏ sót phần tử hoặc gây lỗi."
  },
  {
   "q": "Với String[] arr = {\"A\",\"B\"}; List<String> l = Arrays.asList(arr); l.add(\"C\"); thì điều gì xảy ra?",
   "o": [
    "Thêm thành công, l có 3 phần tử",
    "Ném UnsupportedOperationException",
    "Lỗi biên dịch",
    "Mảng arr tự động mở rộng"
   ],
   "a": 1,
   "e": "Arrays.asList() trả về list fixed-size; add/remove không được hỗ trợ."
  },
  {
   "q": "Với String[] arr = {\"A\",\"B\"}; List<String> l = Arrays.asList(arr); l.set(0,\"Z\"); thì arr[0] là gì?",
   "o": [
    "A",
    "null",
    "Z",
    "Ném exception"
   ],
   "a": 2,
   "e": "List được backed by mảng gốc nên set() ghi ngược vào mảng."
  },
  {
   "q": "Với new ArrayList<>(Arrays.asList(arr)), phát biểu nào đúng?",
   "o": [
    "Vẫn là fixed-size list",
    "Thay đổi phần tử sẽ ghi ngược vào mảng gốc",
    "Không cho phép thêm phần tử",
    "Tạo ArrayList độc lập, thay đổi không ảnh hưởng mảng gốc"
   ],
   "a": 3,
   "e": "Constructor copy phần tử sang ArrayList mới hoàn toàn độc lập."
  },
  {
   "q": "Collections.synchronizedList() có lưu ý gì khi duyệt list?",
   "o": [
    "Vẫn cần synchronized thủ công trên list khi duyệt",
    "Không bao giờ cần đồng bộ thêm",
    "Chỉ dùng được với LinkedList",
    "Tự động chặn mọi ConcurrentModificationException"
   ],
   "a": 0,
   "e": "Các thao tác đơn lẻ được đồng bộ nhưng việc duyệt nhiều bước cần khóa thủ công."
  },
  {
   "q": "CopyOnWriteArrayList phù hợp nhất với trường hợp nào?",
   "o": [
    "Ghi rất nhiều, đọc ít",
    "Đọc nhiều, ghi ít",
    "Cần truy cập primitive",
    "Cần sắp xếp liên tục"
   ],
   "a": 1,
   "e": "Mỗi thao tác ghi tạo bản sao mảng nội bộ nên ghi tốn kém."
  }
 ]
};
