window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t02"] = {
 "essays": [
  {
   "q": "Phân biệt class và object trong Java.",
   "a": "Class là bản thiết kế mô tả thuộc tính (fields) và hành vi (methods). Object là thực thể cụ thể được tạo ra từ class (instance) bằng new và chiếm dụng bộ nhớ trên heap. Một class có thể tạo ra nhiều object, mỗi object có state riêng.",
   "kw": [
    [
     "class",
     "lớp"
    ],
    [
     "object",
     "đối tượng",
     "instance"
    ],
    [
     "thuộc tính",
     "field"
    ],
    [
     "method",
     "hành vi",
     "phương thức"
    ],
    [
     "bộ nhớ",
     "heap",
     "memory"
    ]
   ]
  },
  {
   "q": "Static variable và static method là gì? Dùng khi nào?",
   "a": "static variable thuộc về class và được chia sẻ cho mọi instance; static method gọi qua tên class và không truy cập trực tiếp instance fields (không có this). Dùng cho hằng số (public static final), factory method, utility (Math.sqrt), counter. Tránh lạm dụng vì gây khó test/mocking.\nVí dụ: static int total; Counter.getTotal().",
   "kw": [
    [
     "static"
    ],
    [
     "class",
     "lớp"
    ],
    [
     "chia sẻ",
     "shared",
     "mọi instance"
    ],
    [
     "hằng số",
     "constant",
     "utility",
     "factory"
    ],
    [
     "instance"
    ]
   ]
  },
  {
   "q": "Polymorphism là gì? Cho ví dụ.",
   "a": "Polymorphism (đa hình) cho phép cùng một lời gọi phương thức nhưng hành vi khác nhau tùy kiểu object thực sự tại runtime. Ví dụ: List<Shape> chứa Circle và Rect, gọi s.area() sẽ chạy đúng implementation của từng lớp con. Có compile-time (overloading) và runtime (overriding).",
   "kw": [
    [
     "đa hình",
     "polymorphism"
    ],
    [
     "runtime",
     "thực sự",
     "kiểu thực"
    ],
    [
     "override",
     "ghi đè"
    ],
    [
     "lớp con",
     "subclass",
     "shape"
    ]
   ]
  },
  {
   "q": "Liệt kê các access modifier trong Java và phạm vi truy cập của chúng.",
   "a": "public: truy cập từ mọi nơi. protected: cùng package hoặc lớp con (kể cả khác package). default (package-private, không ghi gì): chỉ trong cùng package. private: chỉ trong chính class đó.",
   "kw": [
    [
     "public"
    ],
    [
     "protected"
    ],
    [
     "default",
     "package-private",
     "package"
    ],
    [
     "private"
    ]
   ]
  },
  {
   "q": "Inheritance khác composition như thế nào? Nên ưu tiên cái nào?",
   "a": "Inheritance là quan hệ \"is-a\", tái sử dụng hành vi và hỗ trợ override nhưng làm tăng coupling giữa cha và con. Composition là quan hệ \"has-a\", linh hoạt, thay thế thành phần dễ dàng. Best practice: favor composition over inheritance.",
   "kw": [
    [
     "is-a",
     "là một"
    ],
    [
     "has-a",
     "có một"
    ],
    [
     "coupling",
     "phụ thuộc"
    ],
    [
     "composition",
     "thành phần"
    ],
    [
     "favor composition",
     "ưu tiên composition"
    ]
   ]
  },
  {
   "q": "Abstract class khác interface như thế nào và khi nào dùng mỗi loại?",
   "a": "Abstract class có thể có state (fields), constructor, phương thức có/không có thân; một lớp chỉ extends 1 abstract class. Interface đặc tả hợp đồng; từ Java 8 có default/static method, Java 9 có private method; một lớp implement nhiều interface. Dùng abstract class khi chia sẻ code/state chung, interface khi định nghĩa khả năng/hợp đồng.",
   "kw": [
    [
     "abstract class",
     "lớp trừu tượng"
    ],
    [
     "interface"
    ],
    [
     "state",
     "field",
     "constructor"
    ],
    [
     "default",
     "java 8"
    ],
    [
     "nhiều interface",
     "multiple",
     "implement nhiều"
    ],
    [
     "một lớp",
     "single",
     "extends 1",
     "đơn"
    ]
   ]
  },
  {
   "q": "Nested class gồm những loại nào và dùng để làm gì?",
   "a": "Static nested class không giữ tham chiếu ngầm tới outer, dùng như helper/Builder. Inner class (non-static) giữ tham chiếu tới outer (Outer.this), dùng khi cần truy cập state của outer. Local/Anonymous class khai báo trong method, tiện cho callback.",
   "kw": [
    [
     "static nested",
     "static"
    ],
    [
     "inner class",
     "non-static",
     "inner"
    ],
    [
     "outer",
     "tham chiếu"
    ],
    [
     "anonymous",
     "local"
    ],
    [
     "builder",
     "helper",
     "callback"
    ]
   ]
  },
  {
   "q": "Dynamic method dispatch là gì?",
   "a": "Là cơ chế chọn phiên bản phương thức override dựa trên kiểu thực tại runtime của object chứ không phải kiểu của biến tham chiếu. Ví dụ: Parent p = new Child(); p.speak(); sẽ in \"child\". Đây là nền tảng của runtime polymorphism.",
   "kw": [
    [
     "dynamic",
     "runtime"
    ],
    [
     "override",
     "ghi đè"
    ],
    [
     "kiểu thực",
     "object thực",
     "thực tế"
    ],
    [
     "tham chiếu",
     "reference"
    ],
    [
     "polymorphism",
     "đa hình"
    ]
   ]
  },
  {
   "q": "Bốn trụ cột của OOP là gì và ưu điểm của OOP?",
   "a": "Bốn trụ cột: Encapsulation (đóng gói), Abstraction (trừu tượng), Inheritance (kế thừa), Polymorphism (đa hình). Ưu điểm: tái sử dụng code, dễ bảo trì/mở rộng, mô hình hóa sát miền bài toán.",
   "kw": [
    [
     "encapsulation",
     "đóng gói"
    ],
    [
     "abstraction",
     "trừu tượng"
    ],
    [
     "inheritance",
     "kế thừa"
    ],
    [
     "polymorphism",
     "đa hình"
    ],
    [
     "tái sử dụng",
     "reuse",
     "bảo trì"
    ]
   ]
  },
  {
   "q": "So sánh == và equals(). Contract của equals() và hashCode() là gì?",
   "a": "== so sánh tham chiếu (cùng object hay không); equals() so sánh bằng nhau về logic và nên được override. Contract: equals phải phản xạ, đối xứng, bắc cầu, nhất quán, null-safe; nếu a.equals(b) thì hashCode() phải bằng nhau. Bắt buộc override cả hai khi dùng làm key HashMap/HashSet.",
   "kw": [
    [
     "==",
     "tham chiếu",
     "reference"
    ],
    [
     "equals"
    ],
    [
     "hashcode"
    ],
    [
     "đối xứng",
     "symmetric",
     "bắc cầu",
     "transitive",
     "phản xạ",
     "reflexive"
    ],
    [
     "hashmap",
     "hashset",
     "key"
    ]
   ]
  },
  {
   "q": "Có những cách nào để clone một object trong Java?",
   "a": "Ba cách: implement Cloneable + override clone() (khó an toàn); copy constructor hoặc static factory (khuyến nghị); copy dựa trên serialization. Với object chứa field mutable cần deep copy (tạo bản sao các object con).",
   "kw": [
    [
     "cloneable",
     "clone()",
     "clone"
    ],
    [
     "copy constructor",
     "constructor"
    ],
    [
     "serialization"
    ],
    [
     "deep copy",
     "deep"
    ]
   ]
  },
  {
   "q": "Immutable object là gì và vì sao quan trọng?",
   "a": "Immutable object là đối tượng không thay đổi trạng thái sau khi tạo (vd String, Integer). Nó thread-safe tự nhiên, cache an toàn, làm key HashMap tốt và dễ reasoning.",
   "kw": [
    [
     "immutable",
     "bất biến",
     "không thay đổi"
    ],
    [
     "thread-safe",
     "luồng"
    ],
    [
     "cache"
    ],
    [
     "key",
     "hashmap"
    ]
   ]
  },
  {
   "q": "Thiết kế một immutable class cần tuân theo những nguyên tắc nào?",
   "a": "Khai báo class là final (không cho kế thừa), mọi field là private final, không có setter, và dùng defensive copy cho field mutable trong constructor/getter. Ví dụ lớp Money có BigDecimal amount và Currency currency đều final.",
   "kw": [
    [
     "final class",
     "class final",
     "final"
    ],
    [
     "private"
    ],
    [
     "setter",
     "không setter"
    ],
    [
     "defensive copy",
     "copy phòng thủ",
     "bản sao"
    ]
   ]
  },
  {
   "q": "Serialization và deserialization trong Java được thực hiện thế nào? Cần lưu ý gì?",
   "a": "Class implements Serializable, dùng ObjectOutputStream.writeObject để ghi và ObjectInputStream.readObject để đọc. Hoặc dùng JSON/XML (Jackson, Gson) linh hoạt và tương thích hệ thống khác. Lưu ý khai báo serialVersionUID và không deserialize dữ liệu từ nguồn không tin cậy (bảo mật).",
   "kw": [
    [
     "serializable"
    ],
    [
     "objectoutputstream",
     "objectinputstream",
     "writeobject"
    ],
    [
     "json",
     "jackson",
     "gson"
    ],
    [
     "serialversionuid"
    ],
    [
     "bảo mật",
     "không tin cậy",
     "security"
    ]
   ]
  },
  {
   "q": "finalize() dùng để làm gì và tại sao nên tránh?",
   "a": "finalize() được GC gọi trước khi thu hồi object để dọn tài nguyên không phải của Java (file handle, native connection). Nó đã deprecated từ Java 9 vì không xác định thời điểm gọi, không đáng tin cậy, gây vấn đề hiệu năng/bảo mật. Thay bằng try-with-resources, AutoCloseable hoặc Cleaner.",
   "kw": [
    [
     "finalize"
    ],
    [
     "deprecated",
     "tránh"
    ],
    [
     "gc",
     "garbage"
    ],
    [
     "try-with-resources",
     "autocloseable",
     "cleaner"
    ]
   ]
  },
  {
   "q": "Có những loại reference nào trong Java và GC dùng chúng ra sao?",
   "a": "Tham chiếu quyết định vòng đời object: khi object không còn reachable thì GC có thể thu gom. Có bốn loại: Strong (mặc định), Soft, Weak, Phantom; dùng để quản lý cache, tránh memory leak và xử lý cleanup sau GC.",
   "kw": [
    [
     "strong"
    ],
    [
     "soft"
    ],
    [
     "weak"
    ],
    [
     "phantom"
    ],
    [
     "reachable",
     "gc",
     "garbage"
    ]
   ]
  },
  {
   "q": "Shallow copy khác deep copy thế nào? Khi nào dùng mỗi loại?",
   "a": "Shallow copy sao chép tham chiếu con: nhanh nhưng chia sẻ state giữa bản gốc và bản sao. Deep copy sao chép cả cấu trúc con: tốn kém hơn nhưng độc lập hoàn toàn. Dùng shallow cho component immutable; deep cho component mutable hoặc khi ownership rõ ràng.",
   "kw": [
    [
     "shallow"
    ],
    [
     "deep"
    ],
    [
     "tham chiếu",
     "reference",
     "chia sẻ",
     "shared"
    ],
    [
     "độc lập",
     "independent"
    ],
    [
     "immutable",
     "mutable"
    ]
   ]
  },
  {
   "q": "Comparable và Comparator khác nhau thế nào?",
   "a": "Comparable (java.lang) định nghĩa natural ordering ngay trong class qua compareTo(T), chỉ một logic và phải sửa class. Comparator (java.util) định nghĩa thứ tự bên ngoài qua compare(T,T), có thể có nhiều tiêu chí và dùng cho class không sửa được. Ví dụ: list.sort(Comparator.comparingInt(...).reversed().thenComparing(...)).",
   "kw": [
    [
     "comparable",
     "compareto"
    ],
    [
     "comparator",
     "compare"
    ],
    [
     "natural",
     "tự nhiên"
    ],
    [
     "nhiều",
     "multiple",
     "tiêu chí"
    ],
    [
     "java.lang",
     "java.util",
     "bên trong",
     "bên ngoài"
    ]
   ]
  },
  {
   "q": "Làm thế nào để đảm bảo thread safety cho object trong môi trường đa luồng?",
   "a": "Dùng synchronization (synchronized, ReentrantLock, StampedLock), đảm bảo visibility bằng volatile, final fields và happens-before. Ngoài ra dùng immutability, thread confinement, copy-on-write, thread-safe collections hoặc Atomic (AtomicLong.incrementAndGet).",
   "kw": [
    [
     "synchronized",
     "lock",
     "reentrantlock"
    ],
    [
     "volatile",
     "visibility"
    ],
    [
     "immutab",
     "bất biến"
    ],
    [
     "atomic"
    ],
    [
     "thread-safe",
     "concurrent",
     "copy-on-write"
    ]
   ]
  },
  {
   "q": "Vai trò của từ khóa final với class, method và variable?",
   "a": "final class không cho kế thừa; final method không cho override; final variable chỉ được gán một lần và final field đảm bảo visibility khi publish object.",
   "kw": [
    [
     "final class",
     "kế thừa",
     "extend"
    ],
    [
     "final method",
     "override",
     "ghi đè"
    ],
    [
     "final variable",
     "gán một lần",
     "một lần"
    ]
   ]
  },
  {
   "q": "Reflection là gì? Ưu nhược điểm?",
   "a": "Reflection cho phép kiểm tra/điều khiển class và object tại runtime: đọc fields, gọi methods, tạo instance (Class.forName, getDeclaredMethod, invoke). Nhược điểm: chậm hơn, phá vỡ đóng gói, rủi ro bảo mật; chỉ dùng hạn chế như DI, ORM, serialization.",
   "kw": [
    [
     "reflection"
    ],
    [
     "runtime"
    ],
    [
     "invoke",
     "method",
     "class.forname",
     "newinstance"
    ],
    [
     "chậm",
     "đóng gói",
     "bảo mật"
    ],
    [
     "di",
     "orm",
     "framework"
    ]
   ]
  },
  {
   "q": "Method hiding là gì và khác overriding ra sao?",
   "a": "Hiding xảy ra khi subclass định nghĩa static method cùng signature với static method của cha; method được chọn theo kiểu tham chiếu (compile-time). Overriding áp dụng cho instance method và được chọn theo object thực (runtime). Ví dụ A a = new B(); a.f() (static) in A, a.g() (instance) in B.",
   "kw": [
    [
     "hiding",
     "hidden",
     "che khuất"
    ],
    [
     "static"
    ],
    [
     "compile-time",
     "kiểu tham chiếu",
     "reference type"
    ],
    [
     "overriding",
     "runtime"
    ]
   ]
  },
  {
   "q": "Phân biệt object và reference.",
   "a": "Object là dữ liệu thực nằm trên heap. Reference là biến (thường trên stack) trỏ tới object. Nhiều reference có thể cùng trỏ đến một object, ví dụ Person p2 = p1.",
   "kw": [
    [
     "object",
     "đối tượng"
    ],
    [
     "reference",
     "tham chiếu"
    ],
    [
     "heap"
    ],
    [
     "stack"
    ],
    [
     "nhiều",
     "cùng trỏ",
     "cùng một object"
    ]
   ]
  },
  {
   "q": "Tại sao Java không hỗ trợ đa kế thừa class nhưng cho phép qua interface?",
   "a": "Để tránh Diamond Problem: D kế thừa B và C, cả hai override doSomething() của A thì compiler không biết chọn bản nào. Java chỉ cho đơn kế thừa class nhưng cho implement nhiều interface vì trước Java 8 interface không có thân phương thức. Từ Java 8 có default method, nếu trùng lặp thì lớp con bắt buộc override để giải quyết xung đột.",
   "kw": [
    [
     "diamond"
    ],
    [
     "đơn kế thừa",
     "single inheritance",
     "một lớp cha"
    ],
    [
     "interface"
    ],
    [
     "mơ hồ",
     "ambiguity",
     "xung đột",
     "conflict"
    ],
    [
     "default"
    ]
   ]
  },
  {
   "q": "Tại sao nên tránh gọi phương thức abstract trong constructor của abstract class?",
   "a": "Constructor lớp cha chạy trước constructor lớp con. Nếu nó gọi phương thức abstract, bản override của lớp con sẽ được gọi khi các field của lớp con chưa được khởi tạo. Điều này có thể gây NullPointerException hoặc hành vi không mong muốn.",
   "kw": [
    [
     "thứ tự khởi tạo",
     "initialization",
     "trước"
    ],
    [
     "constructor"
    ],
    [
     "override",
     "lớp con"
    ],
    [
     "chưa được khởi tạo",
     "chưa khởi tạo",
     "null"
    ],
    [
     "nullpointerexception",
     "npe"
    ]
   ]
  },
  {
   "q": "So sánh overriding và overloading.",
   "a": "Overriding: lớp con cung cấp triển khai mới cho method của lớp cha, cùng signature (kiểu trả về cùng hoặc covariant), là runtime polymorphism (dynamic binding). Overloading: nhiều method cùng tên trong một lớp nhưng khác danh sách tham số, là compile-time polymorphism (static binding).",
   "kw": [
    [
     "overriding",
     "ghi đè"
    ],
    [
     "overloading",
     "nạp chồng"
    ],
    [
     "runtime",
     "dynamic"
    ],
    [
     "compile-time",
     "static binding",
     "compile time"
    ],
    [
     "tham số",
     "signature",
     "parameter"
    ]
   ]
  },
  {
   "q": "Static method có thể bị override hoặc overload không? Private method thì sao?",
   "a": "Static method không override được mà chỉ bị hidden (chọn theo kiểu tham chiếu, static binding), nhưng có thể overload bằng cách đổi danh sách tham số. Private method không được kế thừa nên không override được; method trùng signature ở lớp con chỉ là method mới không liên quan.",
   "kw": [
    [
     "static",
     "hidden",
     "hiding"
    ],
    [
     "không",
     "không thể override"
    ],
    [
     "overload"
    ],
    [
     "private",
     "không được kế thừa"
    ]
   ]
  },
  {
   "q": "Có thể dùng this() và super() trong cùng một constructor không? Vì sao?",
   "a": "Không. Cả this() (gọi constructor khác cùng lớp) và super() (gọi constructor lớp cha) đều phải là câu lệnh đầu tiên của constructor; chỉ có một vị trí đầu tiên nên không thể có cả hai.",
   "kw": [
    [
     "this()"
    ],
    [
     "super()"
    ],
    [
     "đầu tiên",
     "first"
    ],
    [
     "không"
    ]
   ]
  },
  {
   "q": "Covariant return type là gì?",
   "a": "Là tính năng cho phép method override ở lớp con trả về kiểu con (sub-type) của kiểu trả về ở method lớp cha. Ví dụ DogFactory.createAnimal() trả về Dog trong khi AnimalFactory.createAnimal() trả về Animal.",
   "kw": [
    [
     "covariant"
    ],
    [
     "kiểu trả về",
     "return type"
    ],
    [
     "sub-type",
     "kiểu con",
     "lớp con",
     "subclass"
    ],
    [
     "override"
    ]
   ]
  },
  {
   "q": "Upcasting và downcasting khác nhau thế nào?",
   "a": "Upcasting chuyển subclass sang superclass: tự động (implicit), luôn an toàn. Downcasting chuyển superclass sang subclass: phải ép kiểu tường minh và có thể ném ClassCastException tại runtime nếu object thực tế không phải instance của subclass (nên kiểm tra instanceof).",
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
     "implicit",
     "tự động",
     "tường minh",
     "explicit"
    ],
    [
     "classcastexception"
    ],
    [
     "instanceof",
     "runtime"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Phát biểu nào đúng về quan hệ giữa class và object?",
   "o": [
    "Class là bản thiết kế, object là thực thể được tạo từ class và chiếm bộ nhớ",
    "Object là bản thiết kế, class là thực thể chiếm bộ nhớ",
    "Class và object là hai tên gọi của cùng một khái niệm",
    "Mỗi class chỉ có thể tạo ra đúng một object duy nhất"
   ],
   "a": 0,
   "e": "Class mô tả fields/methods; object (instance) tạo bằng new và nằm trên heap."
  },
  {
   "q": "Đoạn code in ra gì?\nclass Counter {\n  static int total = 0;\n  int id;\n  Counter() { id = ++total; }\n}\nnew Counter(); new Counter();\nSystem.out.println(Counter.total);",
   "o": [
    "0",
    "1",
    "Lỗi biên dịch",
    "2"
   ],
   "a": 3,
   "e": "total là biến static dùng chung nên mỗi lần new đều tăng, kết quả 2."
  },
  {
   "q": "Static method KHÔNG thể làm gì sau đây?",
   "o": [
    "Được gọi bằng tên class",
    "Truy cập static field của class",
    "Truy cập trực tiếp instance field mà không qua tham chiếu object",
    "Được overload bằng danh sách tham số khác"
   ],
   "a": 2,
   "e": "Static method không có this nên không truy cập trực tiếp instance field."
  },
  {
   "q": "Khi nào nên dùng static theo best practice?",
   "o": [
    "Mọi field cần lưu state riêng của từng object",
    "Hằng số public static final, factory method, utility method",
    "Mọi method cần được override ở lớp con",
    "Mọi method cần mock dễ dàng khi test"
   ],
   "a": 1,
   "e": "Static phù hợp cho hằng số/tiện ích; lạm dụng gây khó test và mocking."
  },
  {
   "q": "Đa hình (polymorphism) tại runtime đạt được nhờ cơ chế nào?",
   "o": [
    "Method overloading",
    "Method overriding kết hợp dynamic dispatch",
    "Từ khóa static",
    "Từ khóa final"
   ],
   "a": 1,
   "e": "Method override được chọn theo kiểu object thực tại runtime; overloading được chọn lúc compile."
  },
  {
   "q": "Thành viên khai báo protected có thể truy cập từ đâu?",
   "o": [
    "Cùng package hoặc lớp con (kể cả khác package)",
    "Chỉ trong cùng class",
    "Chỉ trong cùng package",
    "Từ mọi nơi"
   ],
   "a": 0,
   "e": "protected = package-private + subclass ở package khác."
  },
  {
   "q": "Thành viên không ghi access modifier (default) có phạm vi nào?",
   "o": [
    "Chỉ trong chính class đó",
    "Mọi class và mọi package",
    "Cùng package và mọi lớp con ở package khác",
    "Chỉ các class trong cùng package"
   ],
   "a": 3,
   "e": "default (package-private) giới hạn trong package, khác với protected."
  },
  {
   "q": "Mối quan hệ \"has-a\" thường được mô hình hóa bằng gì?",
   "o": [
    "Inheritance",
    "Method overloading",
    "Composition",
    "Static nested class"
   ],
   "a": 2,
   "e": "Inheritance là \"is-a\", composition là \"has-a\"."
  },
  {
   "q": "Vì sao nguyên tắc \"favor composition over inheritance\" được khuyến nghị?",
   "o": [
    "Composition luôn chạy nhanh hơn inheritance",
    "Inheritance không thể override method",
    "Composition giảm coupling và dễ thay thế thành phần hơn",
    "Composition cho phép đa kế thừa class"
   ],
   "a": 2,
   "e": "Inheritance gắn chặt cha-con, thay đổi cha ảnh hưởng toàn bộ con."
  },
  {
   "q": "Điểm khác biệt đúng giữa abstract class và interface?",
   "o": [
    "Interface có thể có constructor còn abstract class thì không",
    "Abstract class có thể có constructor và instance field, interface thì không có constructor",
    "Một class có thể extends nhiều abstract class",
    "Abstract class không thể có method có thân"
   ],
   "a": 1,
   "e": "Một class extends 1 abstract class nhưng implement nhiều interface."
  },
  {
   "q": "Từ phiên bản Java nào interface có thể chứa private method?",
   "o": [
    "Java 9",
    "Java 5",
    "Java 7",
    "Java 8"
   ],
   "a": 0,
   "e": "Java 8 thêm default/static method, Java 9 thêm private method."
  },
  {
   "q": "Phương án nào mô tả đúng nhất khi nào dùng abstract class thay vì interface?",
   "o": [
    "Khi cần một class implement nhiều kiểu hợp đồng",
    "Khi chỉ muốn định nghĩa khả năng mà không có state",
    "Khi cần đa kế thừa",
    "Khi các lớp con cần chia sẻ code hoặc state chung"
   ],
   "a": 3,
   "e": "Interface cho capability/contract; abstract class cho code/state chung."
  },
  {
   "q": "Constructor ném exception vì không khởi tạo được. Cách tốt nhất là?",
   "o": [
    "Nuốt exception và trả về object chưa đầy đủ",
    "Gán mọi field là null rồi tiếp tục",
    "Gọi System.exit trong constructor",
    "Ném exception thích hợp để tránh object ở trạng thái nửa vời"
   ],
   "a": 3,
   "e": "Object phải ở trạng thái hợp lệ hoặc không được tạo ra."
  },
  {
   "q": "Inner class (non-static) khác static nested class ở điểm nào?",
   "o": [
    "Inner class không thể truy cập field của outer",
    "Static nested class luôn giữ tham chiếu tới outer",
    "Inner class giữ tham chiếu ngầm tới instance của outer class",
    "Inner class phải khai báo static"
   ],
   "a": 2,
   "e": "Inner dùng Outer.this; static nested thường dùng như Builder/helper."
  },
  {
   "q": "Đoạn code in ra gì?\nclass Parent { void speak(){ System.out.println(\"parent\"); } }\nclass Child extends Parent { @Override void speak(){ System.out.println(\"child\"); } }\nParent p = new Child();\np.speak();",
   "o": [
    "parent",
    "child",
    "Lỗi biên dịch",
    "parent child"
   ],
   "a": 1,
   "e": "Dynamic method dispatch chọn theo kiểu thực của object."
  },
  {
   "q": "Đâu KHÔNG phải là một trong bốn trụ cột chính của OOP?",
   "o": [
    "Compilation (biên dịch)",
    "Encapsulation",
    "Abstraction",
    "Polymorphism"
   ],
   "a": 0,
   "e": "Bốn trụ cột: đóng gói, trừu tượng, kế thừa, đa hình."
  },
  {
   "q": "Toán tử == khi so sánh hai object trả về true khi nào?",
   "o": [
    "Khi hai biến cùng tham chiếu tới một object",
    "Khi hai object có cùng giá trị các field",
    "Khi hashCode của hai object bằng nhau",
    "Khi hai object cùng class"
   ],
   "a": 0,
   "e": "== so sánh tham chiếu; equals() so sánh logic."
  },
  {
   "q": "Quy tắc đúng giữa equals() và hashCode() là gì?",
   "o": [
    "Nếu hashCode bằng nhau thì equals phải true",
    "Chỉ cần override equals, không cần hashCode",
    "Hai object khác nhau luôn phải có hashCode khác nhau",
    "Nếu a.equals(b) là true thì a.hashCode() == b.hashCode()"
   ],
   "a": 3,
   "e": "Chiều ngược lại không bắt buộc (hash collision vẫn có thể xảy ra)."
  },
  {
   "q": "Cách clone object được khuyến nghị hơn Cloneable là gì?",
   "o": [
    "Gọi finalize() trên object",
    "Dùng instanceof",
    "Copy constructor hoặc static factory method",
    "Gán trực tiếp reference sang biến mới"
   ],
   "a": 2,
   "e": "Cloneable/clone() khó dùng an toàn; copy constructor rõ ràng hơn."
  },
  {
   "q": "Phát biểu nào về immutable object là SAI?",
   "o": [
    "Immutable object thread-safe tự nhiên",
    "Immutable object phải đồng bộ bằng synchronized mới thread-safe",
    "Immutable object làm key HashMap tốt",
    "Immutable object cache an toàn"
   ],
   "a": 1,
   "e": "Không thể thay đổi state nên không cần đồng bộ."
  },
  {
   "q": "Nguyên tắc nào KHÔNG thuộc thiết kế immutable class?",
   "o": [
    "Khai báo class final",
    "Cung cấp setter cho mọi field",
    "Field private final",
    "Defensive copy cho field mutable"
   ],
   "a": 1,
   "e": "Immutable class không có setter."
  },
  {
   "q": "Khi implement Serializable, điều nào nên thực hiện/lưu ý?",
   "o": [
    "Khai báo serialVersionUID và không deserialize từ nguồn không tin cậy",
    "Luôn deserialize dữ liệu mạng mà không cần kiểm tra",
    "Dùng FileReader để ghi object",
    "Không bao giờ dùng ObjectInputStream"
   ],
   "a": 0,
   "e": "Deserialization không an toàn là lỗ hổng bảo mật phổ biến."
  },
  {
   "q": "Stream class nào dùng để ghi object trong Java serialization gốc?",
   "o": [
    "BufferedReader",
    "PrintWriter",
    "DataInputStream",
    "ObjectOutputStream"
   ],
   "a": 3,
   "e": "ObjectOutputStream.writeObject / ObjectInputStream.readObject."
  },
  {
   "q": "Phát biểu đúng về finalize()?",
   "o": [
    "Được gọi ngay lập tức khi object hết reachable",
    "Là cách khuyến nghị để đóng file",
    "Đã deprecated từ Java 9, không xác định thời điểm gọi nên nên tránh",
    "Được đảm bảo gọi đúng một lần trước khi JVM thoát"
   ],
   "a": 2,
   "e": "Thay bằng try-with-resources/AutoCloseable/Cleaner."
  },
  {
   "q": "Loại tham chiếu nào KHÔNG tồn tại trong Java?",
   "o": [
    "Strong",
    "Weak",
    "Hard-null reference",
    "Phantom"
   ],
   "a": 2,
   "e": "Java có Strong, Soft, Weak, Phantom."
  },
  {
   "q": "Shallow copy có đặc điểm nào?",
   "o": [
    "Sao chép toàn bộ cấu trúc con thành object mới",
    "Sao chép tham chiếu con nên bản sao và bản gốc chia sẻ state con",
    "Luôn chậm hơn deep copy",
    "Không thể dùng với object nào"
   ],
   "a": 1,
   "e": "Shallow nhanh nhưng chia sẻ; deep độc lập nhưng tốn kém."
  },
  {
   "q": "Khi nào nên dùng deep copy?",
   "o": [
    "Khi các thành phần là mutable và cần độc lập với bản gốc",
    "Khi mọi thành phần đều immutable",
    "Khi cần tốc độ tối đa mà không quan tâm state",
    "Khi class là final"
   ],
   "a": 0,
   "e": "Với immutable component, shallow là đủ."
  },
  {
   "q": "Collections.sort(list) (không truyền Comparator) sắp xếp dựa vào gì?",
   "o": [
    "equals() của các phần tử",
    "hashCode() của các phần tử",
    "Thứ tự chèn ban đầu",
    "compareTo() của các phần tử (Comparable)"
   ],
   "a": 3,
   "e": "Natural ordering được định nghĩa qua Comparable.compareTo."
  },
  {
   "q": "Comparator phù hợp hơn Comparable khi nào?",
   "o": [
    "Cần định nghĩa natural ordering duy nhất trong class",
    "Chỉ sắp xếp mảng int",
    "Khi class là final",
    "Cần nhiều tiêu chí sắp xếp hoặc không sửa được source class"
   ],
   "a": 3,
   "e": "Comparator định nghĩa bên ngoài class, có thể có nhiều cái."
  },
  {
   "q": "Đoạn code sort này cho thứ tự nào?\nComparator<Person> c = Comparator.comparingInt((Person p) -> p.age).reversed();\nlist.sort(c.thenComparing(p -> p.name));",
   "o": [
    "Tuổi tăng dần, cùng tuổi thì tên tăng dần",
    "Tên tăng dần rồi mới đến tuổi",
    "Tuổi giảm dần, cùng tuổi thì tên tăng dần",
    "Tuổi giảm dần, cùng tuổi thì tên giảm dần"
   ],
   "a": 2,
   "e": "reversed() áp dụng cho tuổi; thenComparing là tiêu chí phụ tăng dần."
  },
  {
   "q": "OOD (Object-Oriented Design) tập trung vào việc gì?",
   "o": [
    "Phân tích miền vấn đề và use cases",
    "Thiết kế class, quan hệ, pattern và giao diện",
    "Tối ưu JVM",
    "Viết unit test"
   ],
   "a": 1,
   "e": "OOA phân tích miền; OOD thiết kế giải pháp."
  },
  {
   "q": "Công cụ nào sau đây đảm bảo thread safety cho bộ đếm?",
   "o": [
    "AtomicLong.incrementAndGet()",
    "long value++ không đồng bộ",
    "static int không có volatile",
    "Gán bằng nhau giữa các thread không có lock"
   ],
   "a": 0,
   "e": "Atomic dùng CAS, thread-safe và lock-free."
  },
  {
   "q": "Từ khóa final khi gắn vào class có tác dụng gì?",
   "o": [
    "Không cho phép lớp khác kế thừa class đó",
    "Không cho phép tạo instance",
    "Không cho phép overload method",
    "Biến mọi field thành hằng số"
   ],
   "a": 0,
   "e": "final class như String không thể extends."
  },
  {
   "q": "Trong constructor của lớp con, super(...) phải đặt ở đâu?",
   "o": [
    "Là câu lệnh cuối cùng",
    "Ở bất kỳ vị trí nào",
    "Phải đặt ngoài constructor",
    "Là câu lệnh đầu tiên"
   ],
   "a": 3,
   "e": "Nếu không ghi, compiler tự chèn super() ở đầu."
  },
  {
   "q": "Khi override method, quy tắc về checked exception là gì?",
   "o": [
    "Có thể ném bất kỳ checked exception nào",
    "Bắt buộc ném cùng exception",
    "Không được ném checked exception rộng hơn method cha",
    "Không được ném bất kỳ exception nào kể cả unchecked"
   ],
   "a": 2,
   "e": "Có thể ném hẹp hơn hoặc unchecked."
  },
  {
   "q": "Nhược điểm nào KHÔNG phải của reflection?",
   "o": [
    "Chậm hơn gọi trực tiếp",
    "Làm tăng tính type-safety lúc compile",
    "Phá vỡ đóng gói",
    "Có rủi ro bảo mật"
   ],
   "a": 1,
   "e": "Reflection bỏ qua kiểm tra kiểu tại compile time."
  },
  {
   "q": "Đoạn code in ra gì?\nclass A { static void f(){ System.out.println(\"A\"); } void g(){ System.out.println(\"A\"); } }\nclass B extends A { static void f(){ System.out.println(\"B\"); } @Override void g(){ System.out.println(\"B\"); } }\nA a = new B();\na.f(); a.g();",
   "o": [
    "B rồi B",
    "A rồi B",
    "A rồi A",
    "B rồi A"
   ],
   "a": 1,
   "e": "f() static bị hiding chọn theo kiểu tham chiếu A; g() override chọn theo object thực B."
  },
  {
   "q": "Biến tham chiếu (reference) và object khác nhau thế nào?",
   "o": [
    "Reference trỏ tới object trên heap; nhiều reference có thể cùng trỏ một object",
    "Reference là bản sao hoàn chỉnh của object",
    "Mỗi object chỉ có đúng một reference",
    "Object nằm trên stack, reference nằm trên heap"
   ],
   "a": 0,
   "e": "Person p2 = p1 chỉ copy tham chiếu, không copy object."
  },
  {
   "q": "Diamond Problem xảy ra khi nào?",
   "o": [
    "Khi một class implement nhiều interface không có default method",
    "Khi dùng static nested class",
    "Khi override method final",
    "Lớp D kế thừa B và C, cả hai cùng override một method của A"
   ],
   "a": 3,
   "e": "Vì vậy Java không cho đa kế thừa class."
  },
  {
   "q": "Vì sao nên tránh gọi method abstract trong constructor của abstract class?",
   "o": [
    "Compiler luôn báo lỗi",
    "Abstract method không thể gọi được",
    "Bản override ở lớp con có thể chạy khi field lớp con chưa được khởi tạo",
    "Constructor lớp cha chạy sau constructor lớp con"
   ],
   "a": 2,
   "e": "Constructor cha chạy trước nên field con còn giá trị mặc định/null."
  },
  {
   "q": "Khác biệt đúng giữa overriding và overloading?",
   "o": [
    "Overriding xảy ra trong cùng class, overloading giữa cha và con",
    "Overloading yêu cầu cùng danh sách tham số",
    "Overriding là dynamic binding (runtime), overloading là static binding (compile-time)",
    "Overriding thay đổi được tên method"
   ],
   "a": 2,
   "e": "Overloading chọn theo kiểu tham chiếu tại compile time."
  },
  {
   "q": "Ghi đè (override) một static method sẽ xảy ra điều gì?",
   "o": [
    "Được override bình thường như instance method",
    "Không phải override mà là method hiding, chọn theo kiểu tham chiếu",
    "Lỗi biên dịch bắt buộc",
    "Chọn theo kiểu object thực tại runtime"
   ],
   "a": 1,
   "e": "Static binding ở compile time."
  },
  {
   "q": "Một lớp con khai báo method trùng signature với private method của lớp cha. Điều gì đúng?",
   "o": [
    "Đó là method mới không liên quan, không phải override",
    "Đó là override hợp lệ",
    "Gây lỗi biên dịch",
    "Method cha tự động chuyển thành protected"
   ],
   "a": 0,
   "e": "Private không được kế thừa nên không thể override."
  },
  {
   "q": "Làm thế nào ngăn một method bị override?",
   "o": [
    "Khai báo method là static abstract",
    "Khai báo method là private abstract",
    "Đặt method trong interface",
    "Khai báo method với final"
   ],
   "a": 3,
   "e": "Override final method gây lỗi biên dịch."
  },
  {
   "q": "Đoạn code sau có hợp lệ không?\nclass X { X(){ this(1); super(); } X(int a){} }",
   "o": [
    "Có, vì chúng khác tham số",
    "Có, nếu super() đặt trước this()",
    "Có, nếu cả hai nằm trong try",
    "Không, this() và super() đều phải là lệnh đầu tiên"
   ],
   "a": 3,
   "e": "Chỉ một lệnh được là câu đầu tiên."
  },
  {
   "q": "Covariant return type cho phép điều gì?",
   "o": [
    "Method override trả về kiểu hoàn toàn khác",
    "Đổi kiểu tham số khi override",
    "Method override trả về kiểu con của kiểu trả về ở lớp cha",
    "Method override trả về kiểu cha của kiểu trả về gốc"
   ],
   "a": 2,
   "e": "Ví dụ Dog createAnimal() override Animal createAnimal()."
  },
  {
   "q": "Điều gì xảy ra?\nAnimal animal = new Animal();\nDog dog = (Dog) animal;",
   "o": [
    "Lỗi biên dịch",
    "ClassCastException tại runtime",
    "dog nhận null",
    "Chạy bình thường"
   ],
   "a": 1,
   "e": "Downcast qua compile nhưng object thực không phải Dog."
  },
  {
   "q": "Phát biểu nào đúng về constructor?",
   "o": [
    "Constructor có thể overload nhưng không thể override",
    "Constructor có thể override ở lớp con",
    "Interface có constructor mặc định",
    "Constructor được kế thừa bởi lớp con"
   ],
   "a": 0,
   "e": "Constructor không được kế thừa."
  },
  {
   "q": "Abstract class có thể chứa gì?",
   "o": [
    "Cả abstract method (không thân) và concrete method (có thân)",
    "Chỉ abstract method",
    "Chỉ concrete method",
    "Không được có field"
   ],
   "a": 0,
   "e": "Abstract class có thể có constructor, state và cả hai loại method."
  }
 ]
};
