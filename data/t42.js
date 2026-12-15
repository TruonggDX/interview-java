window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t42"] = {
 "essays": [
  {
   "q": "Creational Patterns là gì và giải quyết vấn đề gì?",
   "a": "Creational Patterns là nhóm mẫu thiết kế cung cấp các cơ chế tạo đối tượng, tách logic khởi tạo ra khỏi code sử dụng đối tượng. Nhờ đó code linh hoạt hơn, dễ tái sử dụng và giảm coupling với các lớp cụ thể. Ví dụ: Factory Method, Abstract Factory, Builder, Singleton, Prototype.",
   "kw": [
    [
     "khởi tạo",
     "tạo đối tượng",
     "tao doi tuong",
     "creation",
     "object creation"
    ],
    [
     "tách",
     "tach",
     "decouple",
     "coupling"
    ],
    [
     "factory"
    ],
    [
     "builder",
     "singleton",
     "prototype"
    ]
   ]
  },
  {
   "q": "Factory Method Pattern là gì? Cấu trúc ra sao?",
   "a": "Factory Method định nghĩa một interface/phương thức để tạo đối tượng nhưng để các lớp con quyết định lớp cụ thể nào được khởi tạo. Cấu trúc: lớp cha (Creator) có phương thức factory (thường abstract), các lớp con (Concrete Creator) override để trả về Concrete Product. Phạm vi: tạo một loại sản phẩm.\nVí dụ: abstract class VehicleFactory { abstract Vehicle createVehicle(); } và CarFactory/BikeFactory override trả về Car/Bike.",
   "kw": [
    [
     "factory method",
     "phương thức factory",
     "phuong thuc factory"
    ],
    [
     "lớp con",
     "lop con",
     "subclass"
    ],
    [
     "override",
     "abstract"
    ],
    [
     "một loại sản phẩm",
     "1 loại",
     "một sản phẩm",
     "single product",
     "one product"
    ]
   ]
  },
  {
   "q": "Abstract Factory Pattern là gì? Khác Factory Method thế nào?",
   "a": "Abstract Factory cung cấp interface để tạo các họ đối tượng liên quan hoặc phụ thuộc nhau mà không chỉ định lớp cụ thể. Interface có nhiều phương thức factory, mỗi phương thức tạo một loại sản phẩm; các Concrete Factory tạo ra từng họ sản phẩm cụ thể (vd WindowsFactory tạo WindowsButton + WindowsCheckbox). Factory Method chỉ tạo 1 loại sản phẩm (mức trừu tượng thấp hơn), còn Abstract Factory tạo nhiều sản phẩm liên quan và đảm bảo tính nhất quán giữa chúng.",
   "kw": [
    [
     "họ",
     "ho đối tượng",
     "family",
     "families",
     "họ sản phẩm"
    ],
    [
     "liên quan",
     "lien quan",
     "related"
    ],
    [
     "nhất quán",
     "nhat quan",
     "consistent",
     "consistency"
    ],
    [
     "nhiều",
     "nhieu",
     "multiple"
    ]
   ]
  },
  {
   "q": "Khi nào nên chọn Factory Method, Abstract Factory, Builder?",
   "a": "Nhiều biến thể của cùng một sản phẩm: Factory Method. Nhiều họ sản phẩm liên quan cần đồng bộ kiểu (vd bộ UI Windows/Mac): Abstract Factory. Đối tượng phức tạp, nhiều thuộc tính tùy chọn, cần dễ đọc và validate: Builder. Nói ngắn gọn: Factory Method ủy quyền việc chọn lớp cụ thể cho lớp con, Abstract Factory tạo một họ sản phẩm, Builder tập trung vào quá trình xây dựng nhiều bước.",
   "kw": [
    [
     "factory method"
    ],
    [
     "abstract factory"
    ],
    [
     "builder"
    ],
    [
     "họ",
     "family",
     "ho san pham"
    ],
    [
     "optional",
     "tùy chọn",
     "tuy chon",
     "phức tạp",
     "phuc tap"
    ]
   ]
  },
  {
   "q": "Builder Pattern giải quyết vấn đề gì? So sánh với telescoping constructors.",
   "a": "Khi lớp có nhiều thuộc tính (đặc biệt optional), dùng nhiều constructor chồng nhau (telescoping constructors) gây khó đọc, dễ nhầm thứ tự tham số. Builder khởi tạo đối tượng theo từng bước, có tên trường rõ ràng, dễ validate và hỗ trợ tính bất biến (immutable) khi kết hợp constructor private và field final. Telescoping ngắn gọn hơn nhưng khó đọc; Builder dài hơn nhưng rõ ràng, dễ mở rộng và test.",
   "kw": [
    [
     "telescoping"
    ],
    [
     "từng bước",
     "tung buoc",
     "step",
     "step-by-step"
    ],
    [
     "immutable",
     "bất biến",
     "bat bien"
    ],
    [
     "validate",
     "kiểm tra",
     "kiem tra"
    ],
    [
     "dễ đọc",
     "de doc",
     "readable",
     "rõ ràng",
     "ro rang"
    ]
   ]
  },
  {
   "q": "Viết ví dụ Builder cho class User (username, email bắt buộc; phone, active tùy chọn).",
   "a": "Dùng static nested class Builder: constructor Builder nhận các field bắt buộc, các setter optional trả về this (fluent) và build() gọi constructor private của User.\npublic static class Builder {\n  private final String username, email;\n  private String phone; private boolean active = true;\n  public Builder(String u, String e){...}\n  public Builder phone(String p){ this.phone = p; return this; }\n  public User build(){ return new User(this); }\n}\nUser u = new User.Builder(\"john\",\"john@mail.com\").phone(\"+841234\").active(false).build();",
   "kw": [
    [
     "static",
     "nested",
     "inner"
    ],
    [
     "return this",
     "trả về this",
     "tra ve this",
     "fluent",
     "chain"
    ],
    [
     "build"
    ],
    [
     "private constructor",
     "constructor private",
     "constructor riêng"
    ],
    [
     "bắt buộc",
     "bat buoc",
     "required"
    ]
   ]
  },
  {
   "q": "Kể tên các cách cài đặt Singleton và ưu nhược điểm.",
   "a": "1) Eager initialization: đơn giản, thread-safe nhưng tạo ngay khi load class. 2) Lazy + synchronized: đơn giản nhưng lock mỗi lần gọi getInstance gây overhead. 3) Double-Checked Locking: giảm lock, cần biến instance là volatile. 4) Holder idiom (static inner class): lazy, thread-safe, đơn giản, được khuyến nghị. 5) Enum: đơn giản, an toàn trước serialization và reflection.",
   "kw": [
    [
     "eager"
    ],
    [
     "synchronized",
     "lazy"
    ],
    [
     "double-checked",
     "double checked",
     "dcl"
    ],
    [
     "holder",
     "inner class"
    ],
    [
     "enum"
    ]
   ]
  },
  {
   "q": "Vì sao Double-Checked Locking cần volatile?",
   "a": "Việc khởi tạo instance gồm nhiều bước (cấp phát bộ nhớ, gọi constructor, gán tham chiếu) có thể bị reorder. Nếu không có volatile, thread khác có thể thấy instance != null nhưng đối tượng chưa được khởi tạo đầy đủ. volatile ngăn reordering và đảm bảo visibility (happens-before), nên instance được publish an toàn. DCL kiểm tra null hai lần: ngoài và trong khối synchronized.",
   "kw": [
    [
     "volatile"
    ],
    [
     "reorder",
     "sắp xếp lại",
     "sap xep lai",
     "reordering"
    ],
    [
     "visibility",
     "hiển thị",
     "happens-before",
     "publish"
    ],
    [
     "synchronized"
    ]
   ]
  },
  {
   "q": "Những pitfalls của Singleton là gì và cách phòng tránh?",
   "a": "Reflection (gọi constructor private qua setAccessible) và Serialization (deserialize tạo instance mới) có thể phá vỡ Singleton. Enum Singleton an toàn trước cả hai; với class thường có thể dùng readResolve() cho serialization. Ngoài ra nếu singleton có trạng thái mutable thì cần đồng bộ hóa khi truy cập đồng thời (concurrent).",
   "kw": [
    [
     "reflection"
    ],
    [
     "serialization",
     "serialize"
    ],
    [
     "enum"
    ],
    [
     "readresolve"
    ],
    [
     "mutable",
     "đồng bộ",
     "dong bo",
     "thread-safe",
     "concurrent"
    ]
   ]
  },
  {
   "q": "Prototype Pattern là gì? Phân biệt shallow clone và deep clone.",
   "a": "Prototype tạo đối tượng mới bằng cách nhân bản (clone) một đối tượng mẫu, dùng khi việc tạo mới tốn kém hoặc cần sao chép trạng thái/cấu hình. Shallow clone chỉ sao chép tham chiếu của các field là object nên bản sao và bản gốc chia sẻ object con. Deep clone tạo bản sao độc lập cho cả object con (vd Person.clone() gọi addr.clone()).",
   "kw": [
    [
     "clone",
     "nhân bản",
     "nhan ban"
    ],
    [
     "shallow",
     "nông",
     "nong"
    ],
    [
     "deep",
     "sâu",
     "sau"
    ],
    [
     "tham chiếu",
     "tham chieu",
     "reference"
    ],
    [
     "tốn kém",
     "ton kem",
     "expensive"
    ]
   ]
  },
  {
   "q": "Pitfalls của Prototype/Cloneable trong Java? Có giải pháp thay thế nào?",
   "a": "Cloneable trong Java có thiết kế gây tranh cãi (clone() nằm ở Object và protected, interface Cloneable không có phương thức, hay gây shallow copy ngoài ý muốn). Đối tượng lồng nhau sâu thì deep clone phức tạp, dễ lỗi. Nên cân nhắc copy constructor hoặc Builder thay thế.",
   "kw": [
    [
     "cloneable"
    ],
    [
     "copy constructor"
    ],
    [
     "builder"
    ],
    [
     "lồng nhau",
     "long nhau",
     "nested",
     "phức tạp",
     "phuc tap"
    ],
    [
     "tranh cãi",
     "tranh cai",
     "controversial"
    ]
   ]
  },
  {
   "q": "Dependency Injection liên hệ với Creational Patterns như thế nào?",
   "a": "DI container (như Spring) là một \"super-factory\": tạo và quản lý vòng đời object (giống Factory/Abstract Factory), hỗ trợ cấu hình phức tạp (gần với Builder) và nhiều scope (singleton, prototype...). Nên ưu tiên DI thay vì để class tự new các phụ thuộc, nhờ đó tăng testability và giảm coupling.",
   "kw": [
    [
     "di",
     "dependency injection"
    ],
    [
     "container",
     "spring"
    ],
    [
     "factory",
     "super-factory"
    ],
    [
     "scope",
     "singleton",
     "prototype"
    ],
    [
     "testability",
     "coupling",
     "test"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Creational Patterns chủ yếu giải quyết vấn đề nào?",
   "o": [
    "Cơ chế tạo đối tượng, tách logic khởi tạo khỏi code sử dụng",
    "Cách tổ chức các lớp thành cấu trúc lớn hơn",
    "Cách các đối tượng giao tiếp và phân chia trách nhiệm",
    "Cách tối ưu truy vấn cơ sở dữ liệu"
   ],
   "a": 0,
   "e": "Creational Patterns cung cấp cơ chế tạo đối tượng linh hoạt, tái sử dụng; còn cấu trúc là Structural và giao tiếp là Behavioral."
  },
  {
   "q": "Mục đích của Factory Method Pattern là gì?",
   "o": [
    "Tạo một họ đối tượng liên quan mà không chỉ định lớp cụ thể",
    "Định nghĩa interface để tạo đối tượng nhưng để lớp con quyết định lớp được khởi tạo",
    "Đảm bảo chỉ có duy nhất một instance của lớp",
    "Xây dựng đối tượng phức tạp theo từng bước"
   ],
   "a": 1,
   "e": "Factory Method ủy quyền việc chọn lớp cụ thể cho lớp con; các đáp án còn lại lần lượt là Abstract Factory, Singleton, Builder."
  },
  {
   "q": "Trong Factory Method, thành phần nào thường là abstract và được lớp con override?",
   "o": [
    "Constructor của Concrete Product",
    "Phương thức drive() của Product",
    "Phương thức factory trong lớp cha (vd createVehicle())",
    "Phương thức main của client"
   ],
   "a": 2,
   "e": "Creator khai báo abstract factory method, Concrete Creator override để trả về Concrete Product."
  },
  {
   "q": "Abstract Factory Pattern dùng khi nào?",
   "o": [
    "Khi chỉ cần tạo một loại đối tượng duy nhất",
    "Khi muốn chia sẻ trạng thái nội tại giữa nhiều đối tượng",
    "Khi cần thêm hành vi cho đối tượng tại runtime",
    "Khi cần tạo các họ đối tượng liên quan và đảm bảo tính nhất quán giữa chúng"
   ],
   "a": 3,
   "e": "Abstract Factory tạo nhiều loại sản phẩm liên quan (vd Button + Checkbox cùng theme)."
  },
  {
   "q": "Interface GUIFactory có createButton() và createCheckbox(). Mẫu này là gì?",
   "o": [
    "Factory Method",
    "Abstract Factory",
    "Builder",
    "Prototype"
   ],
   "a": 1,
   "e": "Một interface với nhiều phương thức factory tạo các sản phẩm liên quan chính là Abstract Factory."
  },
  {
   "q": "Khác biệt về số lượng sản phẩm giữa Factory Method và Abstract Factory là gì?",
   "o": [
    "Factory Method tạo nhiều loại sản phẩm, Abstract Factory chỉ tạo một loại",
    "Cả hai đều chỉ tạo đúng một đối tượng duy nhất trong chương trình",
    "Factory Method tạo một loại sản phẩm, Abstract Factory tạo nhiều loại sản phẩm liên quan",
    "Factory Method tạo họ sản phẩm, Abstract Factory tạo một sản phẩm"
   ],
   "a": 2,
   "e": "Abstract Factory là mở rộng của Factory Method: từ tạo một đối tượng sang tạo một tập các đối tượng liên quan."
  },
  {
   "q": "Phát biểu nào SAI về Factory Method và Abstract Factory?",
   "o": [
    "Abstract Factory là sự mở rộng của Factory Method",
    "Factory Method tập trung vào việc tạo một loại sản phẩm",
    "Abstract Factory giúp đảm bảo tính nhất quán giữa các sản phẩm trong họ",
    "Abstract Factory có mức trừu tượng thấp hơn Factory Method"
   ],
   "a": 3,
   "e": "Abstract Factory có mức trừu tượng cao hơn vì tạo các họ đối tượng."
  },
  {
   "q": "Ứng dụng cần giao diện Windows hoặc Mac, mỗi nền tảng có Button và Checkbox riêng, phải khớp theme. Nên chọn mẫu nào?",
   "o": [
    "Abstract Factory",
    "Singleton",
    "Prototype",
    "Builder"
   ],
   "a": 0,
   "e": "Cần họ sản phẩm liên quan đồng bộ theo nền tảng nên dùng Abstract Factory."
  },
  {
   "q": "Telescoping constructors là gì?",
   "o": [
    "Một constructor private chỉ cho phép tạo một instance",
    "Một constructor sao chép từ đối tượng khác",
    "Nhiều constructor chồng nhau với số tham số tăng dần để xử lý các thuộc tính optional",
    "Một constructor gọi tới phương thức factory abstract"
   ],
   "a": 2,
   "e": "Telescoping gây khó đọc và dễ nhầm thứ tự tham số khi lớp có nhiều thuộc tính."
  },
  {
   "q": "Ưu điểm chính của Builder Pattern so với telescoping constructors là gì?",
   "o": [
    "Code luôn ngắn hơn và ít dòng hơn",
    "Đảm bảo chỉ có một instance trong JVM",
    "Tự động clone đối tượng nhanh hơn",
    "Khởi tạo theo từng bước với tên trường rõ ràng, dễ đọc và dễ validate"
   ],
   "a": 3,
   "e": "Builder dài hơn nhưng rõ ràng, mở rộng và test/validate tốt."
  },
  {
   "q": "Trong ví dụ User.Builder, vì sao constructor của User là private?",
   "o": [
    "Để buộc việc tạo User phải đi qua Builder và hỗ trợ tính bất biến",
    "Để User có thể được kế thừa tự do",
    "Để tránh phải khai báo các field là final",
    "Để User trở thành Singleton"
   ],
   "a": 0,
   "e": "Constructor private kết hợp field final giúp đối tượng bất biến và chỉ tạo qua Builder."
  },
  {
   "q": "Trong Builder, các phương thức như phone(String) thường trả về gì để hỗ trợ gọi chuỗi?",
   "o": [
    "void",
    "this (chính Builder)",
    "Đối tượng User đã build",
    "null"
   ],
   "a": 1,
   "e": "Trả về this cho phép method chaining (fluent API)."
  },
  {
   "q": "Đoạn: new User.Builder(\"john\",\"john@mail.com\").phone(\"+841234\").active(false).build(); — kết quả là gì?",
   "o": [
    "User với phone=null và active=true",
    "Lỗi biên dịch vì thiếu setter",
    "User với active=true vì giá trị mặc định ghi đè",
    "User với phone=+841234 và active=false"
   ],
   "a": 3,
   "e": "Builder có active mặc định true nhưng được gọi active(false) nên ghi đè; phone được gán."
  },
  {
   "q": "Nếu không gọi active(...) trên Builder trong ví dụ, giá trị active của User là gì?",
   "o": [
    "true",
    "false",
    "null",
    "Ném exception khi build()"
   ],
   "a": 0,
   "e": "Builder khởi tạo active = true làm mặc định."
  },
  {
   "q": "Trong Builder ví dụ, username và email được truyền ở đâu?",
   "o": [
    "Phương thức build() dưới dạng tham số",
    "Constructor của Builder vì là các trường bắt buộc",
    "Các setter optional sau khi build",
    "Biến static toàn cục"
   ],
   "a": 1,
   "e": "Các field bắt buộc nhận qua constructor của Builder, optional dùng phương thức fluent."
  },
  {
   "q": "Cách cài đặt Singleton nào là eager initialization?",
   "o": [
    "Khởi tạo trong getInstance() khi instance == null",
    "Dùng static inner class Holder",
    "private static final Config INSTANCE = new Config(); khai báo ngay tại field",
    "Dùng enum với một giá trị INSTANCE"
   ],
   "a": 2,
   "e": "Eager tạo instance ngay khi class được load, đơn giản và thread-safe."
  },
  {
   "q": "Nhược điểm của Singleton lazy + synchronized getInstance() là gì?",
   "o": [
    "Mỗi lần gọi đều bị lock nên có overhead",
    "Không thread-safe",
    "Không thể khởi tạo lazy",
    "Dễ bị phá bởi serialization hơn mọi cách khác"
   ],
   "a": 0,
   "e": "Phương thức synchronized an toàn nhưng chi phí khóa mỗi lần truy cập."
  },
  {
   "q": "Trong Double-Checked Locking, vì sao có hai lần kiểm tra instance == null?",
   "o": [
    "Lần ngoài để tạo, lần trong để hủy instance",
    "Lần ngoài tránh lock không cần thiết, lần trong đảm bảo chỉ tạo một instance trong khối synchronized",
    "Hai lần kiểm tra bù cho việc thiếu volatile",
    "Để kiểm tra kiểu của instance"
   ],
   "a": 1,
   "e": "Check ngoài giúp nhanh khi đã khởi tạo, check trong đảm bảo an toàn khi nhiều thread vượt check ngoài."
  },
  {
   "q": "Từ khóa nào bắt buộc trên biến instance của Double-Checked Locking để đúng đắn?",
   "o": [
    "transient",
    "final",
    "volatile",
    "static synchronized"
   ],
   "a": 2,
   "e": "volatile ngăn reorder và đảm bảo visibility khi publish instance."
  },
  {
   "q": "Rủi ro nếu DCL không dùng volatile là gì?",
   "o": [
    "Constructor sẽ chạy hai lần",
    "Chương trình bị deadlock chắc chắn",
    "Instance bị GC ngay lập tức",
    "Thread khác có thể thấy instance khác null nhưng chưa khởi tạo đầy đủ"
   ],
   "a": 3,
   "e": "Reordering giữa gán tham chiếu và hoàn tất constructor gây publish đối tượng dở dang."
  },
  {
   "q": "Holder idiom (static inner class Holder) có đặc điểm nào?",
   "o": [
    "Eager nhưng không thread-safe",
    "Lazy, thread-safe, đơn giản, được khuyến nghị",
    "Cần synchronized ở mọi lần gọi",
    "Cần volatile và hai lần kiểm tra null"
   ],
   "a": 1,
   "e": "Class Holder chỉ được load khi getInstance() lần đầu gọi, và class loading là thread-safe."
  },
  {
   "q": "Khi nào class Holder của Singleton được load?",
   "o": [
    "Khi class Config được load",
    "Khi JVM khởi động",
    "Lần đầu getInstance() truy cập Holder.I",
    "Mỗi lần gọi getInstance()"
   ],
   "a": 2,
   "e": "Static inner class chỉ khởi tạo khi được tham chiếu lần đầu, nên instance lazy."
  },
  {
   "q": "Vì sao Enum Singleton được coi là an toàn?",
   "o": [
    "Vì nó tạo nhiều instance khi cần",
    "Vì nó cho phép constructor public",
    "Vì nó luôn lazy và không cần JVM",
    "An toàn trước serialization và reflection"
   ],
   "a": 3,
   "e": "JVM đảm bảo enum constant duy nhất, chống deserialize tạo bản sao và reflection tạo instance."
  },
  {
   "q": "Cách nào giúp Singleton thường chống bị phá bởi serialization?",
   "o": [
    "Cài đặt phương thức readResolve() trả về instance duy nhất",
    "Đánh dấu getInstance() là synchronized",
    "Khai báo constructor là public",
    "Dùng clone() khi deserialize"
   ],
   "a": 0,
   "e": "readResolve thay thế đối tượng vừa deserialize bằng instance singleton."
  },
  {
   "q": "Singleton có trạng thái mutable cần lưu ý điều gì?",
   "o": [
    "Không cần lưu ý vì instance duy nhất",
    "Phải chuyển sang Prototype",
    "Cần đồng bộ hóa khi truy cập đồng thời",
    "Phải khai báo tất cả field là static"
   ],
   "a": 2,
   "e": "Singleton là shared state nên truy cập đồng thời cần thread-safety."
  },
  {
   "q": "Prototype Pattern phù hợp nhất khi nào?",
   "o": [
    "Khi cần đúng một instance toàn cục",
    "Khi cần che giấu subsystem phức tạp",
    "Khi cần thông báo thay đổi cho nhiều đối tượng",
    "Khi việc tạo mới đối tượng tốn kém hoặc cần nhân bản trạng thái/cấu hình"
   ],
   "a": 3,
   "e": "Prototype tạo đối tượng bằng cách clone mẫu có sẵn."
  },
  {
   "q": "Shallow clone khác deep clone ở điểm nào?",
   "o": [
    "Shallow sao chép tham chiếu của field object, deep tạo bản sao độc lập cho object con",
    "Shallow tạo bản sao độc lập hoàn toàn, deep chia sẻ tham chiếu",
    "Shallow chỉ dùng cho kiểu nguyên thủy, deep chỉ cho String",
    "Không có khác biệt về kết quả"
   ],
   "a": 0,
   "e": "Với shallow clone, bản sao và bản gốc cùng trỏ tới object con."
  },
  {
   "q": "Với shallow clone Person (name, addr), sửa addr.city của bản sao thì điều gì xảy ra với bản gốc?",
   "o": [
    "Bản gốc không đổi",
    "Bản gốc cũng bị thay đổi vì cùng trỏ tới một Address",
    "Ném CloneNotSupportedException",
    "Bản gốc bị gán null"
   ],
   "a": 1,
   "e": "Shallow clone chia sẻ tham chiếu addr nên thay đổi phản ánh ở cả hai."
  },
  {
   "q": "Trong ví dụ, Person.clone() gọi this.addr.clone(). Đó là loại clone nào?",
   "o": [
    "Shallow clone",
    "Lazy clone",
    "Không phải clone",
    "Deep clone"
   ],
   "a": 3,
   "e": "Bản sao Address độc lập được tạo cho bản clone của Person."
  },
  {
   "q": "Pitfall nào KHÔNG đúng khi nói về Cloneable trong Java?",
   "o": [
    "Interface Cloneable định nghĩa sẵn phương thức clone() public an toàn",
    "Thiết kế gây tranh cãi",
    "Deep clone cho đối tượng lồng sâu dễ lỗi",
    "Nên cân nhắc copy constructor thay thế"
   ],
   "a": 0,
   "e": "Cloneable là marker interface không có phương thức; clone() nằm ở Object và là protected."
  },
  {
   "q": "Giải pháp thay thế nào được gợi ý thay cho Cloneable?",
   "o": [
    "Dùng synchronized",
    "Copy constructor hoặc Builder",
    "Dùng Abstract Factory",
    "Dùng reflection để copy field"
   ],
   "a": 1,
   "e": "Copy constructor rõ ràng và tránh các cạm bẫy của Cloneable."
  },
  {
   "q": "Tình huống 'nhiều biến thể của cùng một sản phẩm' phù hợp mẫu nào?",
   "o": [
    "Abstract Factory",
    "Prototype",
    "Factory Method",
    "Singleton"
   ],
   "a": 2,
   "e": "Một loại sản phẩm với nhiều cài đặt khác nhau thì Factory Method là đủ."
  },
  {
   "q": "Tình huống 'đối tượng phức tạp, nhiều optional, cần readable và validatable' phù hợp mẫu nào?",
   "o": [
    "Builder",
    "Factory Method",
    "Singleton",
    "Abstract Factory"
   ],
   "a": 0,
   "e": "Builder tập trung vào quá trình xây dựng nhiều bước, tiện validate."
  },
  {
   "q": "Mẫu nào tập trung vào QUÁ TRÌNH xây dựng đối tượng phức tạp nhiều bước?",
   "o": [
    "Abstract Factory",
    "Builder",
    "Factory Method",
    "Prototype"
   ],
   "a": 1,
   "e": "Builder tách quy trình xây dựng khỏi biểu diễn cuối cùng."
  },
  {
   "q": "Factory Method 'ủy quyền việc chọn lớp cụ thể' cho thành phần nào?",
   "o": [
    "Client",
    "Singleton",
    "Lớp con (subclass)",
    "Database"
   ],
   "a": 2,
   "e": "Lớp con override factory method để quyết định lớp cụ thể."
  },
  {
   "q": "DI container như Spring được ví như gì trong bối cảnh Creational Patterns?",
   "o": [
    "Một Singleton duy nhất cho mọi class",
    "Một Decorator bọc object",
    "Một Observer của các bean",
    "Một 'super-factory' tạo và quản lý vòng đời object"
   ],
   "a": 3,
   "e": "Spring tạo, cấu hình và quản lý vòng đời bean, tương tự Factory với nhiều scope."
  },
  {
   "q": "Scope nào của Spring bean liên quan đến Singleton/Prototype pattern?",
   "o": [
    "request và response",
    "singleton và prototype",
    "static và dynamic",
    "eager và volatile"
   ],
   "a": 1,
   "e": "Spring hỗ trợ scope singleton (một instance) và prototype (instance mới mỗi lần yêu cầu)."
  },
  {
   "q": "Lợi ích chính của việc ưu tiên DI thay vì để class tự new dependency là gì?",
   "o": [
    "Giảm thời gian biên dịch",
    "Tránh dùng interface",
    "Tăng testability và giảm coupling",
    "Bắt buộc dùng Singleton"
   ],
   "a": 2,
   "e": "DI cho phép thay thế phụ thuộc (mock) và tránh gắn chặt vào lớp cụ thể."
  },
  {
   "q": "Khi nào Singleton eager initialization là lựa chọn phù hợp?",
   "o": [
    "Khi muốn khởi tạo trì hoãn tới lần dùng đầu",
    "Khi instance cần được tạo với tham số runtime thay đổi",
    "Khi cần nhiều instance",
    "Khi instance nhẹ, luôn cần dùng và muốn code đơn giản, thread-safe"
   ],
   "a": 3,
   "e": "Eager tạo ngay khi class load, thread-safe nhờ class loading nhưng không lazy."
  },
  {
   "q": "Mẫu Singleton đảm bảo điều gì?",
   "o": [
    "Lớp chỉ có một instance và cung cấp điểm truy cập toàn cục tới nó",
    "Mỗi lần gọi trả về bản clone mới",
    "Mỗi thread có một instance riêng",
    "Các instance được tạo bởi lớp con"
   ],
   "a": 0,
   "e": "Singleton giới hạn số instance còn một."
  },
  {
   "q": "Trong Factory Method ví dụ, deliverVehicle() trong VehicleFactory làm gì?",
   "o": [
    "Tạo Car cố định bằng new Car()",
    "Gọi trực tiếp new Bike()",
    "Gọi createVehicle() để lấy Vehicle rồi gọi drive()",
    "Chọn factory dựa vào if-else"
   ],
   "a": 2,
   "e": "Template trong lớp cha dùng factory method abstract để lấy sản phẩm."
  },
  {
   "q": "Trong Abstract Factory ví dụ, lớp Application nhận gì qua constructor?",
   "o": [
    "Một WindowsButton cụ thể",
    "Một Builder",
    "Một Prototype",
    "Một GUIFactory để tạo Button và Checkbox"
   ],
   "a": 3,
   "e": "Client chỉ phụ thuộc vào GUIFactory trừu tượng, đổi họ sản phẩm bằng cách truyền factory khác."
  },
  {
   "q": "Lợi ích khi Application chỉ phụ thuộc interface GUIFactory là gì?",
   "o": [
    "Đổi cả họ sản phẩm (Windows/Mac) mà không sửa code client",
    "Giảm số lớp phải viết",
    "Tự động cache các sản phẩm",
    "Cho phép dùng new trực tiếp lớp cụ thể"
   ],
   "a": 0,
   "e": "Client không biết lớp cụ thể nên dễ thay thế họ sản phẩm."
  },
  {
   "q": "Với Builder, tính bất biến đạt được bằng cách nào?",
   "o": [
    "Dùng setter public trên User",
    "Field final cùng constructor private nhận Builder",
    "Dùng synchronized trên build()",
    "Dùng Cloneable"
   ],
   "a": 1,
   "e": "User không có setter, giá trị gán một lần từ Builder."
  }
 ]
};
