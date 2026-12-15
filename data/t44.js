window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t44"] = {
 "essays": [
  {
   "q": "Behavioral Patterns là gì?",
   "a": "Behavioral Patterns liên quan đến các thuật toán, việc gán trách nhiệm và các mẫu giao tiếp giữa các đối tượng. Chúng giúp tăng tính linh hoạt trong giao tiếp và thực thi. Ví dụ: Strategy, Observer, Command, Chain of Responsibility, Template Method, State, Mediator, Iterator.",
   "kw": [
    [
     "thuật toán",
     "thuat toan",
     "algorithm"
    ],
    [
     "trách nhiệm",
     "trach nhiem",
     "responsibility"
    ],
    [
     "giao tiếp",
     "giao tiep",
     "communication"
    ],
    [
     "strategy",
     "observer"
    ]
   ]
  },
  {
   "q": "Strategy Pattern là gì? Cấu trúc ra sao?",
   "a": "Strategy định nghĩa một họ thuật toán, đóng gói từng thuật toán và làm cho chúng hoán đổi được cho nhau, độc lập với client. Context giữ tham chiếu tới Strategy (quan hệ has-a, composition) và ủy quyền công việc cho nó; client có thể đổi Strategy tại runtime. Ví dụ: ShoppingCart đổi giữa CreditCardPayment và PaypalPayment qua setPaymentStrategy.",
   "kw": [
    [
     "thuật toán",
     "thuat toan",
     "algorithm"
    ],
    [
     "context"
    ],
    [
     "hoán đổi",
     "hoan doi",
     "swap",
     "interchangeable"
    ],
    [
     "composition",
     "has-a"
    ],
    [
     "runtime"
    ]
   ]
  },
  {
   "q": "Observer Pattern là gì? Cấu trúc ra sao?",
   "a": "Observer định nghĩa quan hệ một-nhiều: khi Subject thay đổi trạng thái, tất cả Observer đã đăng ký được thông báo và cập nhật tự động. Subject giữ danh sách Observer, cung cấp attach/detach (add/remove) và gọi update() của từng observer khi thay đổi. Subject không biết cụ thể Observer là ai, chỉ biết họ implement interface chung nên giảm coupling.",
   "kw": [
    [
     "subject"
    ],
    [
     "observer"
    ],
    [
     "một-nhiều",
     "mot-nhieu",
     "one-to-many",
     "1-n"
    ],
    [
     "update",
     "notify",
     "thông báo",
     "thong bao"
    ],
    [
     "đăng ký",
     "dang ky",
     "attach",
     "register"
    ]
   ]
  },
  {
   "q": "So sánh Strategy và Observer.",
   "a": "Strategy cho phép thay đổi thuật toán của một đối tượng tại runtime; Context và Strategy là quan hệ has-a (composition), Context ủy quyền cho Strategy. Observer cho phép các đối tượng nhận thông báo về thay đổi trạng thái của đối tượng khác; quan hệ một-nhiều và Subject không biết rõ Observer. Strategy: client chọn thuật toán; Observer: Subject phát thông báo một chiều đến mọi Observer đã đăng ký.",
   "kw": [
    [
     "strategy"
    ],
    [
     "observer"
    ],
    [
     "thuật toán",
     "thuat toan",
     "algorithm"
    ],
    [
     "thông báo",
     "thong bao",
     "notify",
     "notification"
    ],
    [
     "một-nhiều",
     "one-to-many",
     "has-a",
     "composition"
    ]
   ]
  },
  {
   "q": "Command Pattern là gì? Các thành phần gồm những gì?",
   "a": "Command đóng gói một yêu cầu thành object để có thể xếp hàng, log, undo/redo hoặc làm macro. Thành phần: Command (interface có execute(), có thể có undo()), Receiver (nơi thực hiện công việc thật), Invoker (giữ/lên lịch command và gọi execute()), Client (tạo command, cấu hình receiver và đưa cho invoker). Ví dụ: LightOnCmd gọi light.on().",
   "kw": [
    [
     "command"
    ],
    [
     "receiver"
    ],
    [
     "invoker"
    ],
    [
     "execute"
    ],
    [
     "undo",
     "redo",
     "queue",
     "hàng đợi",
     "hang doi"
    ]
   ]
  },
  {
   "q": "Chain of Responsibility là gì? Khi nào dùng?",
   "a": "Yêu cầu được truyền dọc theo chuỗi handler cho đến khi có handler xử lý được. Client không biết ai xử lý, chỉ gửi vào đầu chuỗi nên giảm coupling. Dùng cho middleware pipeline, validation chain, approval workflow. Mỗi handler giữ tham chiếu next và quyết định tự xử lý hay chuyển tiếp.",
   "kw": [
    [
     "chuỗi",
     "chuoi",
     "chain"
    ],
    [
     "handler"
    ],
    [
     "next",
     "chuyển tiếp",
     "chuyen tiep",
     "pass"
    ],
    [
     "middleware",
     "pipeline",
     "validation",
     "approval"
    ]
   ]
  },
  {
   "q": "Template Method khác Strategy thế nào?",
   "a": "Template Method định nghĩa skeleton thuật toán trong lớp cha (thường final), các bước có thể được lớp con override (hook); dùng kế thừa. Strategy hoán đổi toàn bộ thuật toán qua composition tại runtime. Cần cố định khung và tùy biến vài bước thì dùng Template Method; cần thay thế thuật toán trọn vẹn, runtime, tránh kế thừa cứng thì dùng Strategy.",
   "kw": [
    [
     "template method"
    ],
    [
     "skeleton",
     "khung"
    ],
    [
     "kế thừa",
     "ke thua",
     "inheritance"
    ],
    [
     "strategy"
    ],
    [
     "composition"
    ],
    [
     "runtime"
    ]
   ]
  },
  {
   "q": "State Pattern khác Strategy thế nào?",
   "a": "Cả hai dùng composition và interface có các hành vi. State tập trung vào chuyển đổi trạng thái nội bộ của Context và hành vi thay đổi theo trạng thái (các state thường tự chuyển trạng thái, vd NoCoin chuyển sang HasCoin khi insertCoin). Strategy nhấn mạnh thay đổi thuật toán do client chọn.",
   "kw": [
    [
     "state"
    ],
    [
     "trạng thái",
     "trang thai"
    ],
    [
     "context"
    ],
    [
     "strategy"
    ],
    [
     "client chọn",
     "client chon",
     "chuyển",
     "chuyen",
     "transition"
    ]
   ]
  },
  {
   "q": "Mediator Pattern là gì và lợi ích?",
   "a": "Mediator điều phối tương tác giữa các đối tượng (colleague) để chúng không tham chiếu trực tiếp lẫn nhau. Logic giao tiếp được tập trung tại một chỗ nên dễ thay đổi và giảm phụ thuộc chéo (spaghetti calls). Ví dụ UI Dialog làm mediator cho Button và TextBox: component gọi mediator.notify(this, event).",
   "kw": [
    [
     "mediator"
    ],
    [
     "colleague",
     "component"
    ],
    [
     "tập trung",
     "tap trung",
     "centraliz"
    ],
    [
     "coupling",
     "phụ thuộc",
     "phu thuoc"
    ],
    [
     "notify"
    ]
   ]
  },
  {
   "q": "Iterator Pattern: external và internal iterator khác nhau thế nào?",
   "a": "External iterator: client điều khiển vòng lặp qua hasNext()/next(). Internal iterator: collection tự áp dụng hàm lên từng phần tử (ví dụ forEach). Iterator cung cấp cách duyệt thống nhất mà không lộ cấu trúc nội bộ và hỗ trợ nhiều chế độ duyệt (reverse, filter) bằng các iterator khác nhau.",
   "kw": [
    [
     "external",
     "bên ngoài",
     "ben ngoai"
    ],
    [
     "internal",
     "nội tại",
     "noi tai"
    ],
    [
     "hasnext",
     "next"
    ],
    [
     "foreach"
    ],
    [
     "cấu trúc nội bộ",
     "cau truc noi bo",
     "lộ",
     "encapsulat"
    ]
   ]
  },
  {
   "q": "Khi nào dùng Command Pattern? Cho ví dụ.",
   "a": "Dùng khi cần undo/redo, xếp hàng job, log thao tác, macro hoặc menu action. Vì request là object nên có thể lưu, truyền, lên lịch và đảo ngược. Ví dụ Remote (Invoker) giữ Command slot và press() gọi slot.execute() để LightOnCmd bật Light (Receiver).",
   "kw": [
    [
     "undo",
     "redo"
    ],
    [
     "queue",
     "hàng đợi",
     "hang doi",
     "xếp hàng",
     "xep hang"
    ],
    [
     "macro",
     "log"
    ],
    [
     "menu",
     "job"
    ]
   ]
  },
  {
   "q": "Template Method: vì sao export() nên là final và cách dùng hook?",
   "a": "Phương thức template (export) khai báo final để lớp con không thay đổi trình tự các bước (read, transform, write). Các bước abstract (read, write) bắt buộc lớp con triển khai; bước có cài đặt mặc định rỗng (transform) là hook, lớp con có thể override nếu cần. Nhờ đó khung thuật toán cố định, chi tiết được tùy biến.",
   "kw": [
    [
     "final"
    ],
    [
     "hook"
    ],
    [
     "abstract"
    ],
    [
     "override"
    ],
    [
     "khung",
     "skeleton",
     "trình tự",
     "trinh tu",
     "thứ tự",
     "thu tu"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Behavioral Patterns tập trung vào điều gì?",
   "o": [
    "Thuật toán, gán trách nhiệm và giao tiếp giữa các đối tượng",
    "Cách tạo đối tượng",
    "Cách lắp ráp lớp thành cấu trúc lớn",
    "Cách tối ưu bộ nhớ"
   ],
   "a": 0,
   "e": "Behavioral nói về hành vi và tương tác; tạo đối tượng là Creational, cấu trúc là Structural."
  },
  {
   "q": "Mục đích của Strategy Pattern là gì?",
   "o": [
    "Thông báo thay đổi trạng thái cho nhiều đối tượng",
    "Đóng gói họ thuật toán và cho phép hoán đổi chúng độc lập với client",
    "Đóng gói yêu cầu thành object",
    "Truyền yêu cầu dọc theo chuỗi handler"
   ],
   "a": 1,
   "e": "Strategy tạo họ thuật toán có thể hoán đổi."
  },
  {
   "q": "Trong Strategy, Context liên hệ với Strategy qua quan hệ nào?",
   "o": [
    "is-a (Context kế thừa Strategy)",
    "Một-nhiều với Observer",
    "has-a (composition), Context ủy quyền cho Strategy",
    "Quan hệ singleton"
   ],
   "a": 2,
   "e": "Context giữ tham chiếu đến Strategy và ủy quyền công việc."
  },
  {
   "q": "Trong ví dụ ShoppingCart, cart.setPaymentStrategy(new PaypalPayment(...)) rồi checkout(50) in ra gì?",
   "o": [
    "50 paid with credit card",
    "100 paid using Paypal",
    "Không in gì vì thiếu Strategy",
    "50 paid using Paypal account <email>"
   ],
   "a": 3,
   "e": "checkout ủy quyền cho Strategy hiện tại là PaypalPayment."
  },
  {
   "q": "Ví dụ ShoppingCart: lần checkout(100) đầu tiên dùng phương thức nào?",
   "o": [
    "PayPal",
    "Credit card của chuỗi 1234-5678-9876-5432",
    "Tiền mặt",
    "Không có phương thức nào"
   ],
   "a": 1,
   "e": "Strategy ban đầu được set là CreditCardPayment."
  },
  {
   "q": "Tình huống nào phù hợp nhất với Strategy?",
   "o": [
    "Cần undo/redo thao tác",
    "Cần thông báo thay đổi cho nhiều đối tượng",
    "Có nhiều thuật toán cho một tác vụ và client chọn thuật toán linh hoạt",
    "Cần duyệt collection không lộ cấu trúc"
   ],
   "a": 2,
   "e": "Strategy giúp chọn thuật toán linh hoạt."
  },
  {
   "q": "Mục đích của Observer Pattern là gì?",
   "o": [
    "Hoán đổi thuật toán tại runtime",
    "Chia sẻ trạng thái nội tại",
    "Che giấu subsystem",
    "Định nghĩa phụ thuộc một-nhiều để Observer được tự động cập nhật khi Subject thay đổi"
   ],
   "a": 3,
   "e": "Subject thông báo cho tất cả Observer đã đăng ký."
  },
  {
   "q": "Subject trong Observer duy trì gì?",
   "o": [
    "Danh sách các Observer đã đăng ký",
    "Danh sách Strategy",
    "Chuỗi Handler",
    "Hàng đợi Command"
   ],
   "a": 0,
   "e": "Subject giữ danh sách và cung cấp attach/detach."
  },
  {
   "q": "Khi NewsAgency.setNews(...) được gọi, điều gì xảy ra?",
   "o": [
    "Chỉ observer đầu tiên nhận",
    "Subject bị hủy",
    "notifyObservers() gọi update() trên từng NewsChannel đã đăng ký",
    "Mỗi observer tự polling"
   ],
   "a": 2,
   "e": "Subject duyệt danh sách và gọi update."
  },
  {
   "q": "Ví dụ NewsAgency với BBC và CNN đã đăng ký. Một channel nữa không đăng ký có nhận tin không?",
   "o": [
    "Có, mọi NewsChannel đều tự nhận",
    "Có, nhưng nhận muộn",
    "Chỉ nhận nếu tin quan trọng",
    "Không, chỉ các observer đã addObserver mới được thông báo"
   ],
   "a": 3,
   "e": "Chỉ observer trong danh sách channels được thông báo."
  },
  {
   "q": "Subject trong Observer biết gì về Observer?",
   "o": [
    "Chỉ biết họ implement interface Observer chung",
    "Biết toàn bộ lớp cụ thể và nội bộ của họ",
    "Không biết gì, kể cả interface",
    "Biết cả thuật toán của họ"
   ],
   "a": 0,
   "e": "Giúp coupling lỏng lẻo."
  },
  {
   "q": "Điểm khác chính giữa Strategy và Observer là gì?",
   "o": [
    "Strategy là một-nhiều, Observer là has-a",
    "Strategy thay đổi thuật toán của đối tượng; Observer thông báo thay đổi trạng thái cho nhiều đối tượng",
    "Strategy dùng cho giao tiếp, Observer dùng cho thuật toán",
    "Hai mẫu hoàn toàn giống nhau"
   ],
   "a": 1,
   "e": "Hai mẫu giải quyết vấn đề khác nhau."
  },
  {
   "q": "Command Pattern đóng gói điều gì thành object?",
   "o": [
    "Một thuật toán sắp xếp",
    "Một trạng thái của Context",
    "Một collection",
    "Một yêu cầu (request/hành động)"
   ],
   "a": 3,
   "e": "Điều này cho phép queue, log, undo/redo."
  },
  {
   "q": "Trong Command Pattern, ai thực hiện công việc thực sự?",
   "o": [
    "Receiver",
    "Invoker",
    "Client",
    "Command interface"
   ],
   "a": 0,
   "e": "Command ủy quyền cho Receiver (vd Light)."
  },
  {
   "q": "Trong ví dụ Light, lớp Remote đóng vai trò gì?",
   "o": [
    "Receiver",
    "Invoker",
    "Client",
    "Concrete Command"
   ],
   "a": 1,
   "e": "Remote giữ Command và gọi execute() khi press()."
  },
  {
   "q": "Trong ví dụ Light, Light đóng vai trò gì?",
   "o": [
    "Invoker",
    "Command",
    "Receiver",
    "Mediator"
   ],
   "a": 2,
   "e": "Light thực hiện on()/off()."
  },
  {
   "q": "Thành phần nào tạo command và cấu hình với receiver?",
   "o": [
    "Client",
    "Invoker",
    "Receiver",
    "Handler"
   ],
   "a": 0,
   "e": "Client tạo command, gắn receiver rồi đưa cho invoker."
  },
  {
   "q": "Command Pattern hỗ trợ undo/redo như thế nào?",
   "o": [
    "Bằng cách dùng nhiều Observer",
    "Command có thêm phương thức undo() để đảo ngược thao tác",
    "Bằng cách dùng Iterator ngược",
    "Không thể hỗ trợ"
   ],
   "a": 1,
   "e": "Interface Command có thể có undo()."
  },
  {
   "q": "Ứng dụng nào KHÔNG điển hình cho Command?",
   "o": [
    "Menu actions",
    "Hàng đợi job",
    "Duyệt collection không lộ cấu trúc nội bộ",
    "Macro"
   ],
   "a": 2,
   "e": "Duyệt collection là Iterator."
  },
  {
   "q": "Chain of Responsibility hoạt động ra sao?",
   "o": [
    "Yêu cầu được gửi cho mọi handler đồng thời",
    "Yêu cầu luôn do handler đầu tiên xử lý",
    "Client chọn handler cụ thể",
    "Yêu cầu đi dọc chuỗi handler cho đến khi có handler xử lý"
   ],
   "a": 3,
   "e": "Mỗi handler xử lý hoặc chuyển tiếp cho next."
  },
  {
   "q": "Lợi ích chính của Chain of Responsibility?",
   "o": [
    "Đảm bảo mọi handler đều xử lý",
    "Client không cần biết ai xử lý, giảm coupling",
    "Giảm số lượng handler",
    "Tăng tốc độ nhờ song song"
   ],
   "a": 1,
   "e": "Client chỉ gửi vào chuỗi."
  },
  {
   "q": "Đoạn: Handler h = new LogHandler(); h.link(new AuthHandler()); h.handle(\"AUTH:/api\"); Kết quả?",
   "o": [
    "AuthHandler xử lý, LogHandler không chạy",
    "Không in gì",
    "LogHandler in 'LOG AUTH:/api' trả về false rồi AuthHandler xử lý (true)",
    "Ném StackOverflowError"
   ],
   "a": 2,
   "e": "LogHandler.doHandle trả false nên chuyển tiếp next; AuthHandler trả true và dừng."
  },
  {
   "q": "Trong Handler.handle, khi doHandle trả true thì sao?",
   "o": [
    "Luôn chuyển tiếp cho next",
    "Ném exception",
    "Quay lại handler đầu",
    "Không chuyển tiếp cho next"
   ],
   "a": 3,
   "e": "Điều kiện !doHandle(req) && next!=null chỉ chuyển tiếp khi chưa xử lý."
  },
  {
   "q": "Ứng dụng điển hình của Chain of Responsibility?",
   "o": [
    "Middleware pipeline, validation chain, approval workflow",
    "Undo/redo",
    "Duyệt danh sách",
    "Thông báo sự kiện một-nhiều"
   ],
   "a": 0,
   "e": "Các luồng xử lý lần lượt qua nhiều handler."
  },
  {
   "q": "Template Method dùng cơ chế nào để tái sử dụng?",
   "o": [
    "Composition và hoán đổi runtime",
    "Ủy quyền cho Observer",
    "Kế thừa (lớp cha định nghĩa khung, lớp con override bước)",
    "Tạo bản clone"
   ],
   "a": 2,
   "e": "Template Method dùng inheritance."
  },
  {
   "q": "Trong DataExporter, vì sao export() là final?",
   "o": [
    "Để chạy nhanh hơn",
    "Để cho phép override tự do",
    "Để làm cho nó static",
    "Để lớp con không thay đổi trình tự các bước"
   ],
   "a": 3,
   "e": "final bảo vệ skeleton thuật toán."
  },
  {
   "q": "Trong DataExporter, transform() với thân rỗng là gì?",
   "o": [
    "Hook method có thể override tùy chọn",
    "Phương thức abstract bắt buộc",
    "Phương thức static",
    "Constructor"
   ],
   "a": 0,
   "e": "Hook có cài đặt mặc định, lớp con có thể override."
  },
  {
   "q": "Cần thay thế thuật toán trọn vẹn tại runtime, tránh kế thừa cứng. Chọn mẫu nào?",
   "o": [
    "Template Method",
    "Strategy",
    "Chain of Responsibility",
    "Mediator"
   ],
   "a": 1,
   "e": "Strategy dùng composition và đổi lúc runtime."
  },
  {
   "q": "Cần cố định khung thuật toán nhưng tùy biến vài bước. Chọn mẫu nào?",
   "o": [
    "Strategy",
    "Observer",
    "Iterator",
    "Template Method"
   ],
   "a": 3,
   "e": "Template Method cố định skeleton, override bước."
  },
  {
   "q": "Điểm giống nhau giữa State và Strategy?",
   "o": [
    "Đều dùng composition và interface chứa các hành vi",
    "Đều dùng kế thừa từ lớp cha duy nhất",
    "Đều thông báo cho nhiều Observer",
    "Đều dựa trên chuỗi handler"
   ],
   "a": 0,
   "e": "Cấu trúc tương tự nhưng ý đồ khác."
  },
  {
   "q": "State Pattern nhấn mạnh điều gì?",
   "o": [
    "Client chọn thuật toán bên ngoài",
    "Hành vi thay đổi theo trạng thái nội bộ của Context và chuyển đổi trạng thái",
    "Đóng gói yêu cầu để undo",
    "Duyệt collection"
   ],
   "a": 1,
   "e": "State tập trung vào chuyển trạng thái."
  },
  {
   "q": "Trong ví dụ vending machine, ở trạng thái NoCoin gọi select() thì sao?",
   "o": [
    "In 'Dispense' và chuyển sang NoCoin",
    "Chuyển sang HasCoin",
    "In 'Insert coin first'",
    "Ném exception"
   ],
   "a": 2,
   "e": "NoCoin.select() yêu cầu bỏ tiền trước."
  },
  {
   "q": "Trong vending machine, ở NoCoin gọi insertCoin() thì state chuyển sang?",
   "o": [
    "HasCoin",
    "NoCoin",
    "Dispense",
    "Một Strategy mới do client chọn"
   ],
   "a": 0,
   "e": "NoCoin.insertCoin() gọi m.setState(m.hasCoin)."
  },
  {
   "q": "Trong vending machine, ở HasCoin gọi select() thì xảy ra gì?",
   "o": [
    "In 'Already have coin'",
    "In 'Dispense' rồi quay về NoCoin",
    "Ở lại HasCoin",
    "Ném exception"
   ],
   "a": 1,
   "e": "HasCoin.select() phân phát và setState(noCoin)."
  },
  {
   "q": "Ở HasCoin gọi insertCoin() lần nữa thì sao?",
   "o": [
    "Chuyển sang NoCoin",
    "Dispense",
    "In 'Already have coin'",
    "Cộng dồn xu"
   ],
   "a": 2,
   "e": "HasCoin.insertCoin() chỉ in thông báo."
  },
  {
   "q": "Mediator Pattern giúp điều gì?",
   "o": [
    "Tạo họ đối tượng liên quan",
    "Tách abstraction khỏi implementation",
    "Chia sẻ trạng thái intrinsic",
    "Các đối tượng không tham chiếu trực tiếp nhau, giao tiếp qua mediator"
   ],
   "a": 3,
   "e": "Giảm phụ thuộc chéo giữa colleague."
  },
  {
   "q": "Trong ví dụ UI Dialog, Dialog đóng vai trò gì?",
   "o": [
    "Colleague",
    "Concrete Mediator",
    "Command",
    "Observer"
   ],
   "a": 1,
   "e": "Dialog implement Mediator và xử lý notify từ Button/TextBox."
  },
  {
   "q": "Button và TextBox trong ví dụ Mediator là gì?",
   "o": [
    "Mediator",
    "Handler",
    "Colleague (Component) gọi mediator.notify khi có sự kiện",
    "Receiver"
   ],
   "a": 2,
   "e": "Họ kế thừa Component và giữ tham chiếu Mediator."
  },
  {
   "q": "Nhược điểm tiềm tàng của Mediator?",
   "o": [
    "Các colleague phụ thuộc trực tiếp nhau hơn",
    "Không thể thay đổi logic giao tiếp",
    "Không dùng được cho UI",
    "Logic dồn về mediator có thể trở nên phình to"
   ],
   "a": 3,
   "e": "Mediator tập trung logic nên có thể thành 'god object' nếu không cẩn thận."
  },
  {
   "q": "External iterator là gì?",
   "o": [
    "Client điều khiển vòng lặp qua hasNext()/next()",
    "Collection tự áp dụng hàm lên từng phần tử",
    "Iterator chạy trên thread riêng",
    "Iterator chỉ duyệt ngược"
   ],
   "a": 0,
   "e": "Client chủ động điều khiển việc duyệt."
  },
  {
   "q": "Internal iterator là gì?",
   "o": [
    "Client gọi hasNext() và next()",
    "Iterator private của lớp",
    "Collection tự áp dụng hàm lên từng phần tử, ví dụ forEach",
    "Iterator của database"
   ],
   "a": 2,
   "e": "Internal: collection điều khiển duyệt."
  },
  {
   "q": "Lợi ích của Iterator Pattern?",
   "o": [
    "Giảm số lượng phần tử",
    "Tự động sắp xếp collection",
    "Tăng tốc mọi truy vấn",
    "Duyệt thống nhất mà không lộ cấu trúc nội bộ, hỗ trợ nhiều chế độ duyệt"
   ],
   "a": 3,
   "e": "Có thể có nhiều iterator (reverse, filter)."
  },
  {
   "q": "Đoạn Iterator<Item> it = items.iterator(); while(it.hasNext()){...} là loại iterator nào?",
   "o": [
    "External iterator",
    "Internal iterator",
    "Mediator",
    "Observer"
   ],
   "a": 0,
   "e": "Client điều khiển vòng lặp."
  },
  {
   "q": "Mẫu nào có Invoker, Command, Receiver?",
   "o": [
    "Strategy",
    "Command",
    "Observer",
    "Mediator"
   ],
   "a": 1,
   "e": "Đây là thành phần của Command Pattern."
  },
  {
   "q": "Mẫu nào là Behavioral Pattern?",
   "o": [
    "Adapter",
    "Builder",
    "Flyweight",
    "Mediator"
   ],
   "a": 3,
   "e": "Mediator thuộc Behavioral; Adapter, Flyweight là Structural; Builder là Creational."
  },
  {
   "q": "Muốn nhiều thành phần UI giao tiếp mà không biết nhau, nên dùng mẫu nào?",
   "o": [
    "Mediator",
    "Singleton",
    "Decorator",
    "Prototype"
   ],
   "a": 0,
   "e": "Mediator điều phối tương tác tập trung."
  },
  {
   "q": "Quan hệ giữa Subject và Observer trong giao tiếp là gì?",
   "o": [
    "Hai chiều đồng bộ",
    "Một chiều từ Subject đến Observer",
    "Observer điều khiển Subject",
    "Không có giao tiếp"
   ],
   "a": 1,
   "e": "Subject phát thông báo đến Observer."
  }
 ]
};
