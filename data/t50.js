window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t50"] = {
 "essays": [
  {
   "q": "SOLID là gì? Liệt kê 5 nguyên tắc.",
   "a": "SOLID là bộ 5 nguyên tắc thiết kế hướng đối tượng giúp code dễ bảo trì, mở rộng, dễ hiểu: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
   "kw": [
    [
     "solid"
    ],
    [
     "single responsibility",
     "srp"
    ],
    [
     "open/closed",
     "open closed",
     "ocp"
    ],
    [
     "liskov",
     "lsp"
    ],
    [
     "interface segregation",
     "isp"
    ],
    [
     "dependency inversion",
     "dip"
    ]
   ]
  },
  {
   "q": "Single Responsibility Principle (SRP) là gì? Cho ví dụ vi phạm.",
   "a": "Một lớp chỉ nên có một lý do duy nhất để thay đổi, tức chỉ chịu trách nhiệm một chức năng cụ thể. Vi phạm: UserService vừa saveUser vừa sendWelcomeEmail. Cách sửa: tách thành UserService (dùng UserRepository để lưu) và EmailService (gửi email).",
   "kw": [
    [
     "một lý do",
     "một trách nhiệm",
     "single reason",
     "one reason"
    ],
    [
     "thay đổi",
     "change"
    ],
    [
     "userservice"
    ],
    [
     "emailservice",
     "tách"
    ]
   ]
  },
  {
   "q": "Open/Closed Principle (OCP) là gì?",
   "a": "Các thực thể phần mềm (lớp, module, hàm) nên mở cho mở rộng nhưng đóng cho sửa đổi: thêm hành vi mới bằng cách thêm code mới thay vì sửa code đã có, nhờ abstraction như interface.",
   "kw": [
    [
     "mở",
     "open"
    ],
    [
     "mở rộng",
     "extension",
     "extend"
    ],
    [
     "đóng",
     "closed"
    ],
    [
     "sửa đổi",
     "modification"
    ],
    [
     "interface",
     "abstraction"
    ]
   ]
  },
  {
   "q": "Ví dụ vi phạm OCP với PaymentProcessor và cách sửa?",
   "a": "Vi phạm: method process dùng chuỗi if/else-if theo payment.getType() (CreditCard, PayPal), thêm loại mới phải sửa method. Cách sửa: định nghĩa interface PaymentMethod với process(Payment); mỗi loại là một class implements (CreditCardProcessor, PayPalProcessor, MomoProcessor) nên thêm Momo không cần sửa code cũ.",
   "kw": [
    [
     "if",
     "else"
    ],
    [
     "interface",
     "paymentmethod"
    ],
    [
     "implements",
     "class riêng",
     "từng class"
    ],
    [
     "momo",
     "thêm mới",
     "không cần sửa"
    ]
   ]
  },
  {
   "q": "Liskov Substitution Principle (LSP) là gì?",
   "a": "Đối tượng của lớp con phải thay thế được đối tượng lớp cha mà không làm thay đổi tính đúng đắn của chương trình. Lớp con không được phá vỡ hợp đồng (behavior) mà lớp cha cam kết.",
   "kw": [
    [
     "lớp con",
     "subclass",
     "subtype"
    ],
    [
     "lớp cha",
     "superclass",
     "base"
    ],
    [
     "thay thế",
     "substitut"
    ],
    [
     "đúng đắn",
     "correct",
     "hợp đồng",
     "contract"
    ]
   ]
  },
  {
   "q": "Vì sao Square extends Rectangle vi phạm LSP? Giải pháp?",
   "a": "Square override setWidth/setHeight để giữ width = height. Test với Rectangle r: setWidth(5), setHeight(4) mong đợi area = 20 nhưng với Square area = 16 nên fail. Giải pháp: không cho Square kế thừa Rectangle, thay vào đó tạo interface Shape chung cho cả hai.",
   "kw": [
    [
     "square",
     "rectangle"
    ],
    [
     "width",
     "height",
     "setwidth",
     "setheight"
    ],
    [
     "20",
     "area",
     "fail"
    ],
    [
     "shape",
     "interface"
    ]
   ]
  },
  {
   "q": "Interface Segregation Principle (ISP) là gì?",
   "a": "Client không nên bị buộc phụ thuộc vào các interface mà nó không dùng. Nên có nhiều interface nhỏ, cụ thể thay vì một interface lớn, tổng quát.",
   "kw": [
    [
     "client"
    ],
    [
     "không dùng",
     "không sử dụng",
     "unused"
    ],
    [
     "interface nhỏ",
     "nhỏ",
     "segregat"
    ],
    [
     "interface lớn",
     "tổng quát",
     "fat"
    ]
   ]
  },
  {
   "q": "Ví dụ vi phạm ISP với Worker/Robot và cách sửa?",
   "a": "Interface Worker có work(), eat(), sleep() buộc Robot phải implement eat/sleep không phù hợp. Sửa: tách Workable, Eatable, Sleepable; Human implements cả ba, Robot chỉ implements Workable.",
   "kw": [
    [
     "worker",
     "robot"
    ],
    [
     "eat",
     "sleep"
    ],
    [
     "workable",
     "eatable",
     "sleepable",
     "tách"
    ],
    [
     "human",
     "implements"
    ]
   ]
  },
  {
   "q": "Dependency Inversion Principle (DIP) là gì?",
   "a": "Module cấp cao không nên phụ thuộc module cấp thấp; cả hai nên phụ thuộc vào abstraction (interface). Abstraction không phụ thuộc chi tiết, chi tiết phụ thuộc abstraction.",
   "kw": [
    [
     "cấp cao",
     "high-level",
     "high level"
    ],
    [
     "cấp thấp",
     "low-level",
     "low level"
    ],
    [
     "abstraction",
     "interface"
    ],
    [
     "chi tiết",
     "detail"
    ]
   ]
  },
  {
   "q": "Ví dụ vi phạm DIP với OrderService và cách sửa bằng DI?",
   "a": "Vi phạm: OrderService tự new CreditCardProcessor() nên gắn chặt vào implementation cụ thể. Sửa: tạo interface PaymentProcessor, CreditCardProcessor implements nó, OrderService nhận PaymentProcessor qua constructor (Dependency Injection) và gọi paymentProcessor.process(order).",
   "kw": [
    [
     "new",
     "trực tiếp",
     "phụ thuộc cụ thể"
    ],
    [
     "interface",
     "paymentprocessor"
    ],
    [
     "constructor",
     "inject"
    ],
    [
     "dependency injection",
     "di"
    ]
   ]
  },
  {
   "q": "Phân biệt Dependency Inversion (DIP) và Dependency Injection (DI).",
   "a": "DIP là nguyên tắc thiết kế: phụ thuộc vào abstraction thay vì implementation. DI là kỹ thuật/cơ chế cung cấp (inject) dependency từ bên ngoài, ví dụ qua constructor, giúp hiện thực hóa DIP.",
   "kw": [
    [
     "dip",
     "nguyên tắc",
     "principle"
    ],
    [
     "di",
     "injection",
     "kỹ thuật"
    ],
    [
     "constructor",
     "bên ngoài",
     "inject"
    ],
    [
     "abstraction"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "SOLID là gì?",
   "o": [
    "Bộ 5 nguyên tắc thiết kế hướng đối tượng giúp code dễ bảo trì và mở rộng",
    "Một framework Java để inject dependency",
    "Một mẫu kiến trúc microservice",
    "Một thư viện test cho Spring"
   ],
   "a": 0,
   "e": "SOLID gồm SRP, OCP, LSP, ISP, DIP."
  },
  {
   "q": "Chữ 'S' trong SOLID là viết tắt của gì?",
   "o": [
    "Segregated Service Principle",
    "Single Responsibility Principle",
    "Substitution Safety Principle",
    "Stateless Service Principle"
   ],
   "a": 1,
   "e": "SRP: một lớp chỉ có một lý do để thay đổi."
  },
  {
   "q": "SRP phát biểu điều gì?",
   "o": [
    "Một lớp chỉ nên có đúng một method",
    "Một lớp chỉ nên có một instance (singleton)",
    "Một lớp chỉ nên có một lý do duy nhất để thay đổi",
    "Một package chỉ nên có một lớp"
   ],
   "a": 2,
   "e": "Không phải một method hay một instance."
  },
  {
   "q": "Lớp UserService có saveUser() và sendWelcomeEmail() vi phạm nguyên tắc nào?",
   "o": [
    "OCP",
    "LSP",
    "DIP",
    "SRP"
   ],
   "a": 3,
   "e": "Lớp làm hai việc: quản lý user và gửi email."
  },
  {
   "q": "Cách sửa hợp lý cho UserService vi phạm SRP là gì?",
   "o": [
    "Tách EmailService riêng để gửi email, UserService chỉ quản lý user",
    "Gộp thêm các chức năng khác vào UserService",
    "Biến các method thành static",
    "Dùng if/else để chọn hành vi"
   ],
   "a": 0,
   "e": "Mỗi lớp một trách nhiệm."
  },
  {
   "q": "'O' trong SOLID nói gì?",
   "o": [
    "Mở cho sửa đổi, đóng cho mở rộng",
    "Mở cho mở rộng, đóng cho sửa đổi",
    "Mở cho mọi truy cập public",
    "Đóng cho mọi kế thừa"
   ],
   "a": 1,
   "e": "Open/Closed Principle."
  },
  {
   "q": "Đoạn code process() dùng chuỗi if/else-if theo payment.getType() vi phạm nguyên tắc nào?",
   "o": [
    "ISP",
    "LSP",
    "OCP",
    "DIP"
   ],
   "a": 2,
   "e": "Thêm loại thanh toán mới phải sửa method hiện có."
  },
  {
   "q": "Cách tuân thủ OCP cho PaymentProcessor là gì?",
   "o": [
    "Thêm else-if mỗi khi có loại mới",
    "Dùng switch với nhiều case hơn",
    "Dùng biến static để đếm loại",
    "Dùng interface PaymentMethod và mỗi loại thanh toán là một implementation"
   ],
   "a": 3,
   "e": "Thêm MomoProcessor mà không sửa code cũ."
  },
  {
   "q": "Thêm MomoProcessor implements PaymentMethod minh họa điều gì?",
   "o": [
    "Mở rộng hệ thống mà không sửa code hiện có",
    "Vi phạm OCP vì phải thêm class",
    "Cần sửa CreditCardProcessor",
    "Phải sửa tất cả caller"
   ],
   "a": 0,
   "e": "Đó là bản chất của OCP."
  },
  {
   "q": "'L' trong SOLID là gì?",
   "o": [
    "Loose Coupling Principle",
    "Liskov Substitution Principle",
    "Layered Service Principle",
    "Lazy Loading Principle"
   ],
   "a": 1,
   "e": "Bàn về khả năng thay thế lớp cha bằng lớp con."
  },
  {
   "q": "LSP yêu cầu điều gì?",
   "o": [
    "Lớp con phải có nhiều method hơn lớp cha",
    "Lớp con không được override method",
    "Đối tượng lớp con thay thế được lớp cha mà không làm sai chương trình",
    "Lớp cha phải là abstract"
   ],
   "a": 2,
   "e": "Lớp con phải giữ đúng hợp đồng hành vi."
  },
  {
   "q": "Vì sao Square extends Rectangle vi phạm LSP?",
   "o": [
    "Square không có method getArea",
    "Square là final class",
    "Rectangle là interface",
    "Square ép width = height nên test r.setWidth(5); r.setHeight(4) mong area = 20 sẽ fail"
   ],
   "a": 3,
   "e": "Square cho area 16 chứ không phải 20."
  },
  {
   "q": "Với Square (override setWidth/setHeight để giữ hai cạnh bằng nhau), sau r.setWidth(5); r.setHeight(4) thì getArea() trả về?",
   "o": [
    "16",
    "20",
    "9",
    "25"
   ],
   "a": 0,
   "e": "setHeight(4) đặt cả width và height = 4, area = 16."
  },
  {
   "q": "Giải pháp được tài liệu đề xuất cho vấn đề Square/Rectangle?",
   "o": [
    "Đặt Rectangle thành final",
    "Không kế thừa Square từ Rectangle, tạo interface Shape chung",
    "Cho Square bỏ qua setHeight",
    "Dùng reflection để thay đổi field"
   ],
   "a": 1,
   "e": "Cả hai cùng implements Shape."
  },
  {
   "q": "Phát biểu nào về LSP là SAI?",
   "o": [
    "Lớp con nên giữ nguyên tính đúng đắn khi thay lớp cha",
    "Vi phạm LSP làm client code dễ sai",
    "Lớp con có thể ném exception mới không liên quan để thay đổi hợp đồng cha",
    "Kế thừa không phải lúc nào cũng thỏa LSP"
   ],
   "a": 2,
   "e": "Phá hợp đồng chính là vi phạm LSP."
  },
  {
   "q": "'I' trong SOLID nói gì?",
   "o": [
    "Mọi class phải implement một interface",
    "Interface phải càng lớn càng tốt",
    "Interface không được có default method",
    "Client không nên bị buộc phụ thuộc vào interface mà nó không dùng"
   ],
   "a": 3,
   "e": "Nên có nhiều interface nhỏ, cụ thể."
  },
  {
   "q": "Interface Worker {work(); eat(); sleep();} với Robot implements Worker vi phạm nguyên tắc nào?",
   "o": [
    "ISP",
    "OCP",
    "Law of Demeter",
    "DIP"
   ],
   "a": 0,
   "e": "Robot bị buộc implement eat/sleep không cần thiết."
  },
  {
   "q": "Cách sửa theo ISP cho Worker/Robot là gì?",
   "o": [
    "Để Robot ném UnsupportedOperationException ở eat/sleep",
    "Tách thành Workable, Eatable, Sleepable; Robot chỉ implements Workable",
    "Gộp thêm method vào Worker",
    "Cho Robot kế thừa Human"
   ],
   "a": 1,
   "e": "Human implements cả ba, Robot chỉ Workable."
  },
  {
   "q": "Việc implement method rỗng '// Not applicable for Robot' là dấu hiệu của gì?",
   "o": [
    "Tuân thủ OCP",
    "Tuân thủ DIP",
    "Interface quá lớn, vi phạm ISP",
    "Dùng đúng LSP"
   ],
   "a": 2,
   "e": "Client bị ép phụ thuộc method không dùng."
  },
  {
   "q": "'D' trong SOLID nói gì?",
   "o": [
    "Module cấp cao phải phụ thuộc trực tiếp module cấp thấp",
    "Abstraction phải phụ thuộc vào chi tiết",
    "Mọi module phải dùng static",
    "Module cấp cao và cấp thấp đều nên phụ thuộc vào abstraction"
   ],
   "a": 3,
   "e": "Dependency Inversion Principle."
  },
  {
   "q": "OrderService có field private final CreditCardProcessor processor = new CreditCardProcessor(); vi phạm gì?",
   "o": [
    "DIP",
    "ISP",
    "LSP",
    "OCP vì dùng interface"
   ],
   "a": 0,
   "e": "Module cấp cao phụ thuộc trực tiếp implementation cụ thể."
  },
  {
   "q": "Cách sửa OrderService theo DIP là gì?",
   "o": [
    "Dùng new trong mỗi method",
    "Phụ thuộc interface PaymentProcessor và nhận qua constructor",
    "Biến CreditCardProcessor thành static",
    "Dùng if/else chọn processor"
   ],
   "a": 1,
   "e": "Dependency được inject (DI)."
  },
  {
   "q": "Trong ví dụ DIP, đâu là module cấp cao và cấp thấp?",
   "o": [
    "CreditCardProcessor là cấp cao, OrderService là cấp thấp",
    "PaymentProcessor là cấp cao",
    "OrderService là cấp cao, CreditCardProcessor là cấp thấp",
    "Cả hai đều cấp cao"
   ],
   "a": 2,
   "e": "Cấp cao chứa nghiệp vụ; cấp thấp là chi tiết triển khai."
  },
  {
   "q": "Lợi ích trực tiếp của DIP khi unit test OrderService là gì?",
   "o": [
    "Không cần viết test",
    "Tự động tăng tốc DB",
    "Loại bỏ cần interface",
    "Dễ truyền mock/fake PaymentProcessor"
   ],
   "a": 3,
   "e": "Phụ thuộc abstraction nên dễ thay thế."
  },
  {
   "q": "Mối quan hệ giữa DIP và Dependency Injection?",
   "o": [
    "DI là kỹ thuật giúp hiện thực hóa DIP",
    "DIP và DI là cùng một thứ",
    "DI vi phạm DIP",
    "DIP là annotation của Spring"
   ],
   "a": 0,
   "e": "DIP là nguyên tắc; DI là cách cung cấp dependency."
  },
  {
   "q": "Nguyên tắc nào đề cập 'mở cho mở rộng, đóng cho sửa đổi'?",
   "o": [
    "SRP",
    "OCP",
    "ISP",
    "LSP"
   ],
   "a": 1,
   "e": "Open/Closed Principle."
  },
  {
   "q": "Nguyên tắc nào khuyên tách interface lớn thành nhiều interface nhỏ?",
   "o": [
    "DIP",
    "OCP",
    "ISP",
    "Law of Demeter"
   ],
   "a": 2,
   "e": "Interface Segregation Principle."
  },
  {
   "q": "Nguyên tắc nào liên quan đến việc 'lớp con thay lớp cha không làm sai chương trình'?",
   "o": [
    "DIP",
    "SRP",
    "ISP",
    "LSP"
   ],
   "a": 3,
   "e": "Liskov Substitution Principle."
  },
  {
   "q": "Dấu hiệu nào cho thấy lớp vi phạm SRP?",
   "o": [
    "Có nhiều lý do không liên quan khiến lớp phải thay đổi",
    "Lớp có đúng một field",
    "Lớp implement một interface",
    "Lớp có constructor"
   ],
   "a": 0,
   "e": "Ví dụ lớp vừa lưu user vừa gửi email."
  },
  {
   "q": "Nếu thêm phương thức thanh toán mới buộc sửa method process() cũ, nguyên tắc nào bị vi phạm?",
   "o": [
    "LSP",
    "OCP",
    "ISP",
    "Law of Demeter"
   ],
   "a": 1,
   "e": "Code nên đóng cho sửa đổi."
  },
  {
   "q": "Trong ví dụ SRP 'tốt', UserService nhận gì qua constructor?",
   "o": [
    "EmailService",
    "PaymentProcessor",
    "UserRepository",
    "Shape"
   ],
   "a": 2,
   "e": "UserService chỉ lưu user thông qua userRepository.save(user)."
  },
  {
   "q": "Ví dụ ISP 'tốt': lớp Human implements những interface nào?",
   "o": [
    "Chỉ Workable",
    "Worker",
    "Shape",
    "Workable, Eatable, Sleepable"
   ],
   "a": 3,
   "e": "Robot chỉ implements Workable."
  },
  {
   "q": "Trong ví dụ DIP 'tốt', abstraction là thành phần nào?",
   "o": [
    "PaymentProcessor (interface)",
    "CreditCardProcessor",
    "OrderService",
    "Order"
   ],
   "a": 0,
   "e": "CreditCardProcessor là chi tiết implements abstraction."
  },
  {
   "q": "Trong test testArea(Rectangle r) với assert r.getArea() == 20, truyền Square thì kết quả?",
   "o": [
    "Pass vì area = 20",
    "Assertion fail vì area = 16",
    "Compile error",
    "Ném NullPointerException"
   ],
   "a": 1,
   "e": "Square ép hai cạnh bằng nhau."
  },
  {
   "q": "Vì sao việc tách thành nhiều interface nhỏ giúp ích cho client?",
   "o": [
    "Giảm số dòng code luôn luôn",
    "Loại bỏ nhu cầu implement",
    "Client chỉ phụ thuộc những gì nó thực sự dùng",
    "Tăng tốc runtime"
   ],
   "a": 2,
   "e": "Giảm coupling và việc implement thừa."
  },
  {
   "q": "Lý do chính của SOLID là gì?",
   "o": [
    "Giảm dung lượng file jar",
    "Tăng tốc JVM",
    "Bỏ cần unit test",
    "Code dễ bảo trì, mở rộng và dễ hiểu"
   ],
   "a": 3,
   "e": "Mục tiêu là chất lượng thiết kế."
  }
 ]
};
