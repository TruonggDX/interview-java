window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t43"] = {
 "essays": [
  {
   "q": "Structural Patterns là gì?",
   "a": "Structural Patterns giải thích cách lắp ráp các đối tượng và lớp thành những cấu trúc lớn hơn nhưng vẫn giữ cấu trúc linh hoạt và hiệu quả. Các mẫu tiêu biểu: Adapter, Decorator, Composite, Proxy, Facade, Flyweight, Bridge.",
   "kw": [
    [
     "lắp ráp",
     "lap rap",
     "compose",
     "assemble",
     "cấu trúc",
     "cau truc"
    ],
    [
     "adapter",
     "decorator"
    ],
    [
     "proxy",
     "facade"
    ],
    [
     "linh hoạt",
     "linh hoat",
     "flexible"
    ]
   ]
  },
  {
   "q": "Adapter Pattern là gì? Cấu trúc và khi nào dùng?",
   "a": "Adapter chuyển đổi interface của một lớp (Adaptee) thành interface mà client mong đợi (Target), giúp các lớp có interface không tương thích làm việc cùng nhau. Adapter bọc (wrap) Adaptee, implement Target và dịch lời gọi từ client sang Adaptee. Dùng khi muốn tái sử dụng một lớp có sẵn nhưng interface không khớp yêu cầu. Adapter không thay đổi hành vi, chỉ dịch interface.",
   "kw": [
    [
     "interface"
    ],
    [
     "không tương thích",
     "khong tuong thich",
     "incompatible"
    ],
    [
     "adaptee",
     "target"
    ],
    [
     "wrap",
     "bọc",
     "boc"
    ]
   ]
  },
  {
   "q": "Decorator Pattern là gì? Cấu trúc hoạt động ra sao?",
   "a": "Decorator gắn thêm trách nhiệm/chức năng mới cho đối tượng một cách linh hoạt tại runtime mà không sửa code của nó; là lựa chọn thay thế cho kế thừa để mở rộng chức năng. Decorator bọc (wrap) đối tượng gốc và có cùng interface với nó, nhận đối tượng gốc qua constructor, ủy quyền lời gọi và thêm hành vi trước/sau. Ví dụ: new WithSugar(new WithMilk(new SimpleCoffee())) cộng dồn cost và description.",
   "kw": [
    [
     "cùng interface",
     "cung interface",
     "same interface"
    ],
    [
     "wrap",
     "bọc",
     "boc"
    ],
    [
     "runtime"
    ],
    [
     "kế thừa",
     "ke thua",
     "inheritance",
     "subclass"
    ],
    [
     "ủy quyền",
     "uy quyen",
     "delegate"
    ]
   ]
  },
  {
   "q": "So sánh Adapter và Decorator.",
   "a": "Cả hai đều dùng kỹ thuật wrapping nhưng mục đích khác nhau. Adapter thay đổi interface của đối tượng (interface có thể khác với đối tượng được bọc) và không đổi hành vi, chỉ dịch. Decorator giữ nguyên interface với đối tượng gốc và mở rộng/thay đổi hành vi bằng cách thêm chức năng. Dùng Adapter khi đối tượng hoạt động tốt nhưng interface không phù hợp; dùng Decorator khi thêm hành vi tại runtime không cần subclass.",
   "kw": [
    [
     "adapter"
    ],
    [
     "decorator"
    ],
    [
     "interface"
    ],
    [
     "hành vi",
     "hanh vi",
     "behavior",
     "chức năng",
     "chuc nang"
    ],
    [
     "wrap",
     "bọc",
     "boc"
    ]
   ]
  },
  {
   "q": "Composite khác Decorator ở đâu?",
   "a": "Composite tổ chức cấu trúc cây whole-part: Composite và Leaf cùng interface nên client xử lý thống nhất, Composite chứa các con. Decorator bọc một đối tượng để thêm trách nhiệm/hành vi, không thay đổi cấu trúc cây. Cần mô hình hóa cây thành phần thì dùng Composite; cần thêm tính năng linh hoạt lúc runtime thì dùng Decorator.",
   "kw": [
    [
     "composite"
    ],
    [
     "cây",
     "cay",
     "tree"
    ],
    [
     "leaf"
    ],
    [
     "decorator"
    ],
    [
     "trách nhiệm",
     "trach nhiem",
     "hành vi",
     "hanh vi",
     "responsibility"
    ]
   ]
  },
  {
   "q": "Kể tên các biến thể của Proxy Pattern.",
   "a": "Virtual Proxy: trì hoãn khởi tạo đối tượng nặng đến khi thật sự cần (lazy load). Protection Proxy: kiểm soát truy cập dựa trên quyền. Remote Proxy: đại diện cho đối tượng ở process/máy khác (RMI/HTTP). Caching Proxy: lưu kết quả để giảm chi phí các lần gọi lặp.",
   "kw": [
    [
     "virtual",
     "lazy"
    ],
    [
     "protection",
     "quyền",
     "quyen",
     "access"
    ],
    [
     "remote"
    ],
    [
     "caching",
     "cache"
    ]
   ]
  },
  {
   "q": "Caching Proxy hoạt động như thế nào? Cho ví dụ.",
   "a": "Caching Proxy implement cùng interface với dịch vụ thật, giữ một cache (vd ConcurrentHashMap) và chỉ gọi dịch vụ thật khi key chưa có. Ví dụ: CachingProxy.getData(key) dùng cache.computeIfAbsent(key, target::getData), nên lần gọi đầu chậm (slowIO) còn các lần sau lấy từ cache. Dùng ConcurrentHashMap để an toàn khi truy cập đồng thời.",
   "kw": [
    [
     "cache"
    ],
    [
     "cùng interface",
     "cung interface",
     "same interface",
     "implement"
    ],
    [
     "computeifabsent",
     "computeIfAbsent"
    ],
    [
     "target",
     "dịch vụ thật",
     "real"
    ]
   ]
  },
  {
   "q": "Facade Pattern là gì? Khi nào dùng?",
   "a": "Facade cung cấp một API đơn giản che giấu độ phức tạp của một subsystem. Nó giúp ổn định giao diện công khai, cô lập thay đổi nội bộ và giảm coupling. Ví dụ OrderFacade.placeOrder() gọi tuần tự Inventory.reserve, Payment.charge, Shipping.ship nên client chỉ gọi một phương thức.",
   "kw": [
    [
     "subsystem",
     "hệ thống con",
     "he thong con"
    ],
    [
     "đơn giản",
     "don gian",
     "simple",
     "simplif"
    ],
    [
     "coupling"
    ],
    [
     "facade"
    ]
   ]
  },
  {
   "q": "Flyweight Pattern là gì? Intrinsic và extrinsic state khác nhau thế nào?",
   "a": "Flyweight chia sẻ phần trạng thái bất biến giữa nhiều đối tượng để tiết kiệm bộ nhớ, dùng khi có số lượng đối tượng rất lớn (glyph, particle, tree, map tile). Intrinsic state là trạng thái nội tại, bất biến, được chia sẻ (vd char + font); extrinsic state là trạng thái thay đổi, truyền từ bên ngoài (vd vị trí x, y). Dùng một factory/pool để tái sử dụng; cần quản lý extrinsic rõ ràng và cân nhắc thread-safety của pool.",
   "kw": [
    [
     "intrinsic",
     "nội tại",
     "noi tai"
    ],
    [
     "extrinsic",
     "bên ngoài",
     "ben ngoai"
    ],
    [
     "chia sẻ",
     "chia se",
     "share"
    ],
    [
     "tiết kiệm",
     "tiet kiem",
     "memory",
     "bộ nhớ",
     "bo nho"
    ],
    [
     "factory",
     "pool"
    ]
   ]
  },
  {
   "q": "Bridge Pattern là gì?",
   "a": "Bridge tách Abstraction và Implementation thành hai phân cấp riêng để chúng thay đổi độc lập (thường là thiết kế hướng trước). Ví dụ: Remote (abstraction) giữ tham chiếu tới Device (implementation) như TV hoặc Radio; có thể thêm AdvancedRemote hay Device mới mà không bùng nổ số lớp. Hai phân cấp song song cho phép dễ kết hợp mở rộng.",
   "kw": [
    [
     "abstraction"
    ],
    [
     "implementation"
    ],
    [
     "độc lập",
     "doc lap",
     "independent"
    ],
    [
     "phân cấp",
     "phan cap",
     "hierarchy",
     "hierarchies"
    ]
   ]
  },
  {
   "q": "Phân biệt Bridge và Adapter.",
   "a": "Adapter làm cho hai interface không tương thích làm việc được với nhau, thường áp dụng cho code có sẵn (sửa sau), một chiều và không mở rộng phân cấp. Bridge tách Abstraction và Implementation để chúng thay đổi độc lập, là quyết định thiết kế từ đầu, với hai phân cấp song song dễ mở rộng tổ hợp.",
   "kw": [
    [
     "adapter"
    ],
    [
     "bridge"
    ],
    [
     "không tương thích",
     "khong tuong thich",
     "incompatible"
    ],
    [
     "code có sẵn",
     "code co san",
     "existing",
     "legacy",
     "sẵn có",
     "san co"
    ],
    [
     "thiết kế",
     "thiet ke",
     "upfront",
     "trước",
     "design"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Structural Patterns tập trung vào vấn đề nào?",
   "o": [
    "Cách lắp ráp đối tượng và lớp thành cấu trúc lớn hơn linh hoạt, hiệu quả",
    "Cách tạo đối tượng linh hoạt",
    "Cách phân công trách nhiệm giữa các thuật toán",
    "Cách quản lý vòng đời giao dịch"
   ],
   "a": 0,
   "e": "Structural nói về composition của lớp/đối tượng; tạo đối tượng là Creational, giao tiếp là Behavioral."
  },
  {
   "q": "Mục đích của Adapter Pattern là gì?",
   "o": [
    "Thêm chức năng mới cho đối tượng tại runtime",
    "Chuyển đổi interface của một lớp thành interface mà client mong muốn",
    "Che giấu độ phức tạp của subsystem",
    "Chia sẻ trạng thái giữa nhiều đối tượng"
   ],
   "a": 1,
   "e": "Adapter giúp các lớp có interface không tương thích làm việc cùng nhau."
  },
  {
   "q": "Trong ví dụ MediaPlayer, thành phần nào là Adaptee?",
   "o": [
    "MediaPlayer",
    "MediaAdapter",
    "AdvancedMediaPlayer (VlcPlayer)",
    "AudioPlayer"
   ],
   "a": 2,
   "e": "Adaptee là lớp có sẵn với interface không tương thích; MediaPlayer là Target, MediaAdapter là Adapter."
  },
  {
   "q": "Trong ví dụ MediaPlayer, thành phần nào là Target?",
   "o": [
    "VlcPlayer",
    "AdvancedMediaPlayer",
    "MediaAdapter",
    "MediaPlayer"
   ],
   "a": 3,
   "e": "Target là interface mà client mong đợi."
  },
  {
   "q": "MediaAdapter trong ví dụ làm gì?",
   "o": [
    "Mở rộng hành vi của VlcPlayer bằng log",
    "Implement MediaPlayer và dịch play() thành lời gọi playVlc() của AdvancedMediaPlayer",
    "Tạo nhiều họ player liên quan",
    "Cache kết quả phát nhạc"
   ],
   "a": 1,
   "e": "Adapter dịch lời gọi từ client sang Adaptee."
  },
  {
   "q": "Mục đích của Decorator Pattern là gì?",
   "o": [
    "Chuyển interface sang dạng khác",
    "Tạo một họ đối tượng liên quan",
    "Gắn thêm chức năng cho đối tượng một cách linh hoạt mà không sửa code của nó",
    "Đảm bảo chỉ có một instance"
   ],
   "a": 2,
   "e": "Decorator là giải pháp thay thế linh hoạt cho kế thừa."
  },
  {
   "q": "Decorator phải có quan hệ interface thế nào với đối tượng nó bọc?",
   "o": [
    "Có interface khác hoàn toàn",
    "Không cần interface",
    "Chỉ là lớp con private",
    "Có cùng interface với đối tượng được bọc"
   ],
   "a": 3,
   "e": "Cùng interface giúp client không phân biệt đối tượng gốc hay đã được decorate."
  },
  {
   "q": "Đoạn: coffee = new WithSugar(new WithMilk(new SimpleCoffee())); getCost()? (SimpleCoffee 1.0, milk +0.5, sugar +0.2)",
   "o": [
    "1.7",
    "1.5",
    "1.2",
    "0.7"
   ],
   "a": 0,
   "e": "1.0 + 0.5 + 0.2 = 1.7."
  },
  {
   "q": "Description của coffee sau khi bọc WithMilk rồi WithSugar là gì?",
   "o": [
    "Simple coffee, with sugar, with milk",
    "with milk, with sugar",
    "Simple coffee, with milk, with sugar",
    "Simple coffee"
   ],
   "a": 2,
   "e": "Mỗi decorator nối chuỗi mô tả sau khi gọi super, theo thứ tự bọc."
  },
  {
   "q": "Phát biểu nào đúng về Adapter so với Decorator?",
   "o": [
    "Adapter luôn thêm chức năng, Decorator đổi interface",
    "Cả hai đều chỉ dùng kế thừa, không dùng wrap",
    "Decorator bắt buộc có interface khác đối tượng bọc",
    "Adapter không thay đổi hành vi mà chỉ dịch interface; Decorator mở rộng hành vi"
   ],
   "a": 3,
   "e": "Mục đích: Adapter đổi interface, Decorator thêm chức năng giữ nguyên interface."
  },
  {
   "q": "Đối tượng hoạt động tốt nhưng interface không khớp yêu cầu. Nên dùng mẫu nào?",
   "o": [
    "Adapter",
    "Decorator",
    "Flyweight",
    "Composite"
   ],
   "a": 0,
   "e": "Adapter dùng khi cần tái sử dụng lớp có sẵn với interface khác."
  },
  {
   "q": "Muốn thêm hành vi cho đối tượng lúc runtime mà không tạo subclass. Nên dùng mẫu nào?",
   "o": [
    "Adapter",
    "Decorator",
    "Facade",
    "Bridge"
   ],
   "a": 1,
   "e": "Decorator bọc và thêm hành vi linh hoạt tại runtime."
  },
  {
   "q": "Điểm giống nhau của Adapter và Decorator là gì?",
   "o": [
    "Đều tạo ra họ đối tượng liên quan",
    "Đều chia sẻ trạng thái intrinsic",
    "Đều đảm bảo chỉ có một instance",
    "Đều dùng kỹ thuật wrapping một đối tượng khác"
   ],
   "a": 3,
   "e": "Cả hai bọc đối tượng nhưng mục đích khác nhau."
  },
  {
   "q": "Composite Pattern dùng để làm gì?",
   "o": [
    "Tổ chức cấu trúc cây whole–part, client xử lý thống nhất Composite và Leaf",
    "Thêm trách nhiệm cho một đối tượng đơn lẻ",
    "Che giấu subsystem",
    "Trì hoãn khởi tạo đối tượng nặng"
   ],
   "a": 0,
   "e": "Composite và Leaf cùng interface, Composite chứa các con."
  },
  {
   "q": "Trong ví dụ Menu/MenuItem, lớp Menu có vai trò gì?",
   "o": [
    "Leaf",
    "Composite chứa danh sách MenuComponent con và render từng con",
    "Decorator",
    "Proxy"
   ],
   "a": 1,
   "e": "Menu chứa children (List<MenuComponent>) nên là Composite; MenuItem là Leaf."
  },
  {
   "q": "BorderDecorator trong ví dụ làm gì?",
   "o": [
    "Thêm con vào cây menu",
    "Chuyển MenuItem thành Menu",
    "Bọc một MenuComponent và in '---' trước/sau khi render",
    "Cache kết quả render"
   ],
   "a": 2,
   "e": "Decorator thêm hành vi (viền) quanh lời gọi ủy quyền, không đổi cấu trúc cây."
  },
  {
   "q": "Điểm khác biệt chính giữa Composite và Decorator?",
   "o": [
    "Composite thay đổi/mô hình cấu trúc cây, Decorator thêm hành vi cho một đối tượng",
    "Composite thêm hành vi, Decorator tạo cây",
    "Cả hai chỉ khác tên gọi",
    "Decorator chứa nhiều con, Composite chỉ có một"
   ],
   "a": 0,
   "e": "Composite mô hình hóa cây; Decorator bọc để thêm trách nhiệm."
  },
  {
   "q": "Virtual Proxy dùng để làm gì?",
   "o": [
    "Kiểm soát truy cập theo quyền",
    "Trì hoãn khởi tạo đối tượng nặng đến khi thật sự cần",
    "Đại diện đối tượng ở máy khác",
    "Lưu kết quả của lời gọi lặp"
   ],
   "a": 1,
   "e": "Virtual Proxy = lazy load."
  },
  {
   "q": "Protection Proxy dùng để làm gì?",
   "o": [
    "Trì hoãn khởi tạo đối tượng",
    "Lưu kết quả gọi lặp",
    "Kiểm soát truy cập dựa trên quyền",
    "Đại diện đối tượng ở process khác"
   ],
   "a": 2,
   "e": "Protection Proxy kiểm tra quyền trước khi chuyển lời gọi."
  },
  {
   "q": "Remote Proxy dùng để làm gì?",
   "o": [
    "Kiểm tra quyền người dùng",
    "Lazy load đối tượng nặng",
    "Cache kết quả",
    "Đại diện cho đối tượng ở process hoặc máy khác (RMI/HTTP)"
   ],
   "a": 3,
   "e": "Remote Proxy che giấu việc gọi từ xa."
  },
  {
   "q": "Caching Proxy có lợi ích gì?",
   "o": [
    "Giúp đối tượng bất biến",
    "Giảm chi phí cho các lần gọi lặp bằng cách lưu kết quả",
    "Giảm số lớp trong hệ thống",
    "Đảm bảo thread-safe cho mọi dịch vụ"
   ],
   "a": 1,
   "e": "Kết quả được cache nên không phải gọi IO chậm nhiều lần."
  },
  {
   "q": "Trong CachingProxy, cache.computeIfAbsent(key, target::getData) làm gì?",
   "o": [
    "Luôn gọi target.getData mỗi lần",
    "Xóa key khỏi cache",
    "Chỉ gọi target.getData khi key chưa có trong cache và lưu kết quả",
    "Ném exception nếu key tồn tại"
   ],
   "a": 2,
   "e": "computeIfAbsent tính giá trị chỉ khi thiếu."
  },
  {
   "q": "Vì sao CachingProxy dùng ConcurrentHashMap?",
   "o": [
    "Để sắp xếp key theo thứ tự",
    "Để cho phép key null",
    "Để tăng độ dài key",
    "Để truy cập cache an toàn khi nhiều thread"
   ],
   "a": 3,
   "e": "ConcurrentHashMap thread-safe cho truy cập đồng thời."
  },
  {
   "q": "CachingProxy và RealDataService quan hệ thế nào về interface?",
   "o": [
    "Cùng implement DataService",
    "CachingProxy kế thừa RealDataService",
    "CachingProxy không implement interface nào",
    "RealDataService bọc CachingProxy"
   ],
   "a": 0,
   "e": "Proxy cùng interface với đối tượng thật để client dùng thay thế được."
  },
  {
   "q": "Mục đích chính của Facade Pattern là gì?",
   "o": [
    "Thêm chức năng cho đối tượng tại runtime",
    "Chia sẻ trạng thái nội tại",
    "Cung cấp API đơn giản che giấu độ phức tạp của subsystem",
    "Tách abstraction và implementation"
   ],
   "a": 2,
   "e": "Facade giảm coupling giữa client và subsystem."
  },
  {
   "q": "OrderFacade.placeOrder() trong ví dụ gọi những gì?",
   "o": [
    "Chỉ Payment.charge",
    "Decorator của Inventory",
    "Builder của Order",
    "Inventory.reserve, Payment.charge, Shipping.ship"
   ],
   "a": 3,
   "e": "Facade điều phối các subsystem sau một lời gọi đơn giản."
  },
  {
   "q": "Nếu inv.reserve(sku, qty) trả về false trong placeOrder, kết quả là gì?",
   "o": [
    "Trả về false và không gọi charge/ship",
    "Vẫn thanh toán rồi trả về true",
    "Ném exception",
    "Gọi ship với qty = 0"
   ],
   "a": 0,
   "e": "Code return false ngay tại điều kiện đầu tiên."
  },
  {
   "q": "Lợi ích của Facade KHÔNG bao gồm điều nào?",
   "o": [
    "Ổn định giao diện công khai",
    "Cho phép thay đổi hành vi từng subsystem tại runtime bằng cách bọc",
    "Cô lập thay đổi nội bộ",
    "Giảm coupling với subsystem"
   ],
   "a": 1,
   "e": "Thêm hành vi runtime là nhiệm vụ của Decorator, không phải Facade."
  },
  {
   "q": "Flyweight Pattern giúp đạt điều gì?",
   "o": [
    "Tăng tốc độ gọi từ xa",
    "Thêm quyền truy cập",
    "Tạo cây thành phần",
    "Tiết kiệm bộ nhớ bằng cách chia sẻ trạng thái bất biến giữa nhiều đối tượng"
   ],
   "a": 3,
   "e": "Dùng khi số lượng đối tượng rất lớn như glyph, particle."
  },
  {
   "q": "Trong Glyph flyweight, intrinsic state gồm gì?",
   "o": [
    "Ký tự (char) và font",
    "Vị trí x, y",
    "Màu nền của cửa sổ",
    "Số lần gọi draw()"
   ],
   "a": 0,
   "e": "Intrinsic là phần bất biến chia sẻ (char + font); x,y là extrinsic."
  },
  {
   "q": "Trong Glyph flyweight, extrinsic state là gì?",
   "o": [
    "Ký tự và font",
    "Vị trí x, y truyền vào draw()",
    "Pool các Glyph",
    "Khóa trong GlyphFactory"
   ],
   "a": 1,
   "e": "Extrinsic thay đổi theo ngữ cảnh nên truyền từ ngoài vào."
  },
  {
   "q": "GlyphFactory.get(c, f) dùng computeIfAbsent để làm gì?",
   "o": [
    "Tạo luôn Glyph mới mỗi lần",
    "Hủy Glyph cũ",
    "Tái sử dụng Glyph đã tạo cho cùng char+font",
    "Sao chép Glyph sang pool khác"
   ],
   "a": 2,
   "e": "Pool đảm bảo chia sẻ flyweight."
  },
  {
   "q": "Điều cần cẩn trọng khi dùng Flyweight là gì?",
   "o": [
    "Quản lý extrinsic state rõ ràng và thread-safety của pool",
    "Không được dùng factory",
    "Không được chia sẻ bất kỳ state nào",
    "Luôn phải clone object"
   ],
   "a": 0,
   "e": "Pool dùng chung nên cần an toàn thread và phân tách intrinsic/extrinsic."
  },
  {
   "q": "Bridge Pattern làm gì?",
   "o": [
    "Chuyển interface lớp có sẵn",
    "Tách Abstraction và Implementation để chúng thay đổi độc lập",
    "Bọc đối tượng để thêm hành vi",
    "Che giấu subsystem"
   ],
   "a": 1,
   "e": "Bridge có hai phân cấp song song."
  },
  {
   "q": "Trong ví dụ Bridge, thành phần nào là Abstraction?",
   "o": [
    "TV",
    "Radio",
    "Remote (và AdvancedRemote)",
    "Device"
   ],
   "a": 2,
   "e": "Remote giữ tham chiếu tới Device (implementation)."
  },
  {
   "q": "Trong ví dụ Bridge, TV và Radio là gì?",
   "o": [
    "Các Decorator của Remote",
    "Các Adapter",
    "Các Facade",
    "Các Concrete Implementation của Device"
   ],
   "a": 3,
   "e": "Device là interface implementation; TV, Radio là cài đặt cụ thể."
  },
  {
   "q": "AdvancedRemote.mute() gọi d.setVolume(0). Điều này minh họa gì?",
   "o": [
    "Kế thừa trực tiếp từ TV",
    "Abstraction mở rộng ủy quyền cho Implementation qua composition",
    "Dùng reflection",
    "Dùng singleton Device"
   ],
   "a": 1,
   "e": "Remote giữ Device (composition) và ủy quyền."
  },
  {
   "q": "Adapter khác Bridge ở điểm nào?",
   "o": [
    "Bridge luôn dùng cho code legacy; Adapter chỉ thiết kế mới",
    "Adapter có hai phân cấp song song; Bridge thì không",
    "Adapter thường áp dụng cho code có sẵn; Bridge là thiết kế hướng trước",
    "Không có sự khác biệt"
   ],
   "a": 2,
   "e": "Adapter vá tương thích sau; Bridge chủ động tách hai chiều biến thiên."
  },
  {
   "q": "Mẫu nào có hai phân cấp song song Abstraction/Implementation?",
   "o": [
    "Adapter",
    "Facade",
    "Flyweight",
    "Bridge"
   ],
   "a": 3,
   "e": "Đặc điểm nhận diện của Bridge."
  },
  {
   "q": "Với 3 loại Remote và 4 loại Device, Bridge giúp tránh điều gì?",
   "o": [
    "Bùng nổ số lớp (3x4 lớp kết hợp)",
    "Việc dùng interface",
    "Việc dùng composition",
    "Việc tái sử dụng code"
   ],
   "a": 0,
   "e": "Bridge cho 3 + 4 lớp thay vì 12 lớp kết hợp."
  },
  {
   "q": "Mẫu nào dưới đây là Structural Pattern?",
   "o": [
    "Strategy",
    "Singleton",
    "Proxy",
    "Observer"
   ],
   "a": 2,
   "e": "Proxy thuộc Structural; Strategy, Observer là Behavioral; Singleton là Creational."
  },
  {
   "q": "Proxy và Decorator giống nhau ở điểm nào?",
   "o": [
    "Đều chia sẻ intrinsic state",
    "Đều dùng để tạo cây whole-part",
    "Đều chuyển đổi interface",
    "Cùng interface với đối tượng và bọc/ủy quyền cho đối tượng thật"
   ],
   "a": 3,
   "e": "Cả hai wrap đối tượng cùng interface, khác mục đích: Proxy kiểm soát truy cập, Decorator thêm hành vi."
  },
  {
   "q": "Để thêm khả năng kiểm tra quyền trước khi truy cập đối tượng, nên dùng gì?",
   "o": [
    "Protection Proxy",
    "Virtual Proxy",
    "Flyweight",
    "Composite"
   ],
   "a": 0,
   "e": "Protection Proxy kiểm soát truy cập theo quyền."
  },
  {
   "q": "Lớp nào ở ví dụ Decorator đóng vai trò Component interface?",
   "o": [
    "SimpleCoffee",
    "Coffee",
    "WithMilk",
    "CoffeeShop"
   ],
   "a": 1,
   "e": "Coffee là interface chung; SimpleCoffee là Concrete Component."
  },
  {
   "q": "Trong CoffeeDecorator, field decoratedCoffee dùng để làm gì?",
   "o": [
    "Lưu cache giá",
    "Đếm số lần gọi",
    "Lưu danh sách con",
    "Giữ đối tượng được bọc để ủy quyền lời gọi"
   ],
   "a": 3,
   "e": "Decorator nhận đối tượng gốc qua constructor và ủy quyền."
  },
  {
   "q": "Điều nào đúng về Adapter trong ví dụ MediaPlayer?",
   "o": [
    "AudioPlayer tạo MediaAdapter khi gặp định dạng vlc hoặc mp4",
    "AudioPlayer phát vlc trực tiếp không qua adapter",
    "MediaAdapter luôn xử lý mp3",
    "VlcPlayer implement MediaPlayer"
   ],
   "a": 0,
   "e": "AudioPlayer tự phát mp3, còn vlc/mp4 ủy quyền cho MediaAdapter."
  }
 ]
};
