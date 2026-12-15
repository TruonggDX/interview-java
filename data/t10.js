window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t10"] = {
 "essays": [
  {
   "q": "Garbage Collection là gì và có lợi ích gì?",
   "a": "GC là quá trình tự động quản lý bộ nhớ trong Java: tìm và giải phóng bộ nhớ của các đối tượng không còn được chương trình sử dụng (rác). Lập trình viên không phải giải phóng thủ công nên tránh được nhiều lỗi như memory leak.",
   "kw": [
    [
     "tự động",
     "automatic"
    ],
    [
     "giải phóng",
     "thu hồi",
     "free"
    ],
    [
     "không còn được sử dụng",
     "rác",
     "unreachable",
     "garbage"
    ],
    [
     "memory leak",
     "rò rỉ"
    ]
   ]
  },
  {
   "q": "Thuật toán Mark and Sweep hoạt động như thế nào?",
   "a": "Gồm hai giai đoạn. Mark: bắt đầu từ GC Roots, duyệt đồ thị đối tượng và đánh dấu mọi đối tượng truy cập được là live. Sweep: quét heap, đối tượng không được đánh dấu là rác và vùng nhớ của chúng được thu hồi để tái sử dụng.",
   "kw": [
    [
     "mark",
     "đánh dấu"
    ],
    [
     "sweep",
     "dọn dẹp",
     "quét"
    ],
    [
     "gc root"
    ],
    [
     "heap"
    ],
    [
     "thu hồi",
     "tái sử dụng",
     "reclaim"
    ]
   ]
  },
  {
   "q": "GC Roots là gì? Cho ví dụ.",
   "a": "GC Roots là tập các đối tượng gốc luôn có thể truy cập được bởi chương trình, là điểm bắt đầu của giai đoạn mark. Ví dụ: biến cục bộ trong các thread đang chạy, biến static. Đối tượng không truy cập được từ GC Root nào sẽ bị coi là rác.",
   "kw": [
    [
     "gc root",
     "đối tượng gốc"
    ],
    [
     "biến cục bộ",
     "local variable"
    ],
    [
     "static"
    ],
    [
     "truy cập được",
     "reachable"
    ]
   ]
  },
  {
   "q": "Generational Garbage Collection là gì?",
   "a": "Kỹ thuật chia heap thành các thế hệ (Young Generation, Old Generation) để tối ưu thu gom, dựa trên quan sát rằng hầu hết đối tượng có vòng đời rất ngắn nên có thể thu gom thường xuyên và rẻ ở Young.",
   "kw": [
    [
     "young"
    ],
    [
     "old"
    ],
    [
     "thế hệ",
     "generation"
    ],
    [
     "vòng đời ngắn",
     "short-lived",
     "ngắn"
    ]
   ]
  },
  {
   "q": "Phân biệt Shallow Copy và Deep Copy.",
   "a": "Shallow copy tạo object mới và sao chép giá trị các field; với field kiểu tham chiếu chỉ copy tham chiếu nên bản gốc và bản sao dùng chung đối tượng phụ thuộc, thay đổi qua bản sao ảnh hưởng bản gốc. Deep copy sao chép đệ quy cả các đối tượng được tham chiếu nên hai bản hoàn toàn độc lập.",
   "kw": [
    [
     "shallow",
     "nông"
    ],
    [
     "deep",
     "sâu"
    ],
    [
     "tham chiếu",
     "reference"
    ],
    [
     "đệ quy",
     "recursive",
     "độc lập",
     "independent"
    ]
   ]
  },
  {
   "q": "Phương thức clone() mặc định của Object thực hiện loại copy nào và làm sao để deep copy?",
   "a": "clone() mặc định của Object là shallow copy. Để deep copy thường phải tự viết logic sao chép (copy constructor, clone đệ quy) hoặc dùng serialization (ví dụ chuyển sang JSON rồi chuyển ngược lại).",
   "kw": [
    [
     "clone"
    ],
    [
     "shallow",
     "nông"
    ],
    [
     "tự viết",
     "copy constructor",
     "logic"
    ],
    [
     "serializ",
     "json"
    ]
   ]
  },
  {
   "q": "Cho ví dụ minh họa lỗi của shallow copy.",
   "a": "Với User chứa Address, new User(name, original.address) dùng chung cùng một Address. Khi đặt shallowCopyUser.address.city = \"Danang\" thì originalUser.address.city cũng thành \"Danang\". Deep copy tạo new Address(city) riêng nên không ảnh hưởng bản gốc.",
   "kw": [
    [
     "address",
     "tham chiếu",
     "reference"
    ],
    [
     "chung",
     "cùng một",
     "shared"
    ],
    [
     "ảnh hưởng",
     "thay đổi"
    ],
    [
     "new address",
     "deep copy"
    ]
   ]
  },
  {
   "q": "Ứng dụng bị Full GC pause thường xuyên gây latency spike, bước đầu tiên để xử lý là gì?",
   "a": "Bật GC logging và heap dump: ví dụ -Xlog:gc*:file=gc.log:time,uptime,level,tags, -XX:+HeapDumpOnOutOfMemoryError và -XX:HeapDumpPath. Có dữ liệu mới phân tích được nguyên nhân.",
   "kw": [
    [
     "gc log",
     "xlog",
     "logging"
    ],
    [
     "heapdump",
     "heap dump"
    ],
    [
     "-xx"
    ],
    [
     "phân tích",
     "analy"
    ]
   ]
  },
  {
   "q": "Làm thế nào phân tích hành vi GC khi có Full GC thường xuyên?",
   "a": "Dùng công cụ như GCViewer hoặc GCeasy.io phân tích log. Kiểm tra tần suất Young GC so với Full GC (Full GC thường xuyên là dấu hiệu vấn đề), theo dõi mẫu hình heap occupancy và xác định nghi ngờ memory leak.",
   "kw": [
    [
     "gcviewer",
     "gceasy"
    ],
    [
     "young gc",
     "full gc"
    ],
    [
     "heap occupancy",
     "sử dụng heap",
     "heap"
    ],
    [
     "memory leak",
     "rò rỉ"
    ]
   ]
  },
  {
   "q": "Tối ưu kích thước heap và cấu hình G1GC như thế nào?",
   "a": "Ví dụ hệ 16GB: -Xms8g -Xmx8g (heap cố định tránh resize), -XX:+UseG1GC (latency thấp), -XX:MaxGCPauseMillis=200 (mục tiêu pause tối đa), -XX:G1ReservePercent=10 (dành heap cho to-space), -XX:InitiatingHeapOccupancyPercent=45 (bắt đầu concurrent marking sớm hơn).",
   "kw": [
    [
     "xms",
     "xmx",
     "heap cố định"
    ],
    [
     "g1",
     "useg1gc"
    ],
    [
     "maxgcpausemillis",
     "pause"
    ],
    [
     "initiatingheapoccupancypercent",
     "concurrent marking"
    ]
   ]
  },
  {
   "q": "Nêu các nguyên nhân ở tầng ứng dụng gây memory leak và áp lực GC, cùng cách khắc phục.",
   "a": "Static collection phát triển không giới hạn (ví dụ static HashMap sessions) gây memory leak: nên dùng cache có eviction policy (hoặc cấu trúc weak reference). Tạo quá nhiều object tạm (nối String bằng + trong vòng lặp) gây áp lực Young Generation: nên dùng StringBuilder.",
   "kw": [
    [
     "static"
    ],
    [
     "eviction",
     "cache"
    ],
    [
     "stringbuilder"
    ],
    [
     "young generation",
     "object tạm",
     "tạm thời"
    ]
   ]
  },
  {
   "q": "Khi nào chọn G1, ZGC, Shenandoah và vì sao tránh CMS?",
   "a": "G1GC cân bằng tốt throughput và latency cho đa số ứng dụng. ZGC dành cho yêu cầu latency cực thấp (pause dưới ~10ms). Shenandoah là lựa chọn low-pause khác. CMS đã bị loại bỏ nên dùng G1 thay thế.",
   "kw": [
    [
     "g1"
    ],
    [
     "zgc"
    ],
    [
     "shenandoah"
    ],
    [
     "cms"
    ],
    [
     "latency",
     "pause"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Mục tiêu chính của Garbage Collection là gì?",
   "o": [
    "Tăng kích thước heap tối đa",
    "Biên dịch bytecode thành mã máy",
    "Đồng bộ các thread",
    "Tự động giải phóng bộ nhớ của đối tượng không còn được dùng"
   ],
   "a": 3,
   "e": "GC thu hồi bộ nhớ của đối tượng không còn tham chiếu."
  },
  {
   "q": "GC giúp tránh lỗi phổ biến nào?",
   "o": [
    "Rò rỉ bộ nhớ do quên giải phóng thủ công",
    "Lỗi cú pháp",
    "Lỗi chia cho 0",
    "Lỗi sai kiểu dữ liệu"
   ],
   "a": 0,
   "e": "Lập trình viên không phải tự free bộ nhớ."
  },
  {
   "q": "Thuật toán nền tảng của hầu hết GC hiện đại theo tài liệu là gì?",
   "o": [
    "Bubble Sort",
    "Mark and Sweep",
    "Dijkstra",
    "Quick Sort"
   ],
   "a": 1,
   "e": "Đánh dấu và dọn dẹp."
  },
  {
   "q": "Trong Mark Phase, GC bắt đầu duyệt từ đâu?",
   "o": [
    "Phần tử đầu tiên của Young Generation",
    "Địa chỉ bộ nhớ thấp nhất",
    "GC Roots",
    "Các đối tượng lớn nhất"
   ],
   "a": 2,
   "e": "Từ GC Roots duyệt đồ thị đối tượng."
  },
  {
   "q": "Đâu KHÔNG phải ví dụ về GC Root?",
   "o": [
    "Biến cục bộ của thread đang chạy",
    "Biến static",
    "Tham chiếu từ stack của thread đang chạy",
    "Một object chỉ được tham chiếu bởi object rác khác"
   ],
   "a": 3,
   "e": "Object chỉ trỏ từ rác thì không reachable từ root."
  },
  {
   "q": "Trong Sweep Phase, đối tượng nào bị thu hồi?",
   "o": [
    "Đối tượng không được đánh dấu (không truy cập được)",
    "Đối tượng được đánh dấu là live",
    "Mọi đối tượng trong Young Generation",
    "Mọi đối tượng có kích thước lớn"
   ],
   "a": 0,
   "e": "Chưa được mark nghĩa là rác."
  },
  {
   "q": "Một đối tượng được coi là 'live' khi nào?",
   "o": [
    "Được tạo gần đây nhất",
    "Có thể truy cập từ GC Root",
    "Nằm trong Old Generation",
    "Có kích thước nhỏ"
   ],
   "a": 1,
   "e": "Live = reachable từ GC Root."
  },
  {
   "q": "Vì sao Generational GC chia heap thành Young và Old?",
   "o": [
    "Hầu hết đối tượng sống mãi mãi",
    "Để giảm số lượng thread",
    "Hầu hết đối tượng có vòng đời rất ngắn",
    "Để mã hóa bộ nhớ"
   ],
   "a": 2,
   "e": "Quan sát này cho phép thu gom Young thường xuyên và rẻ."
  },
  {
   "q": "Shallow copy có đặc điểm gì?",
   "o": [
    "Sao chép đệ quy toàn bộ đồ thị đối tượng",
    "Luôn tạo bản sao độc lập hoàn toàn",
    "Chỉ sao chép các field kiểu primitive",
    "Với field tham chiếu chỉ sao chép tham chiếu, không sao chép đối tượng"
   ],
   "a": 3,
   "e": "Bản gốc và bản sao dùng chung đối tượng phụ thuộc."
  },
  {
   "q": "Deep copy khác shallow copy ở điểm nào?",
   "o": [
    "Sao chép đệ quy cả các đối tượng được tham chiếu",
    "Chỉ copy tham chiếu",
    "Chỉ copy field kiểu String",
    "Không tạo object mới"
   ],
   "a": 0,
   "e": "Deep copy tạo bản độc lập hoàn toàn."
  },
  {
   "q": "clone() mặc định của Object thực hiện loại copy nào?",
   "o": [
    "Deep copy",
    "Shallow copy",
    "Không copy gì",
    "Copy qua serialization"
   ],
   "a": 1,
   "e": "Tài liệu nêu rõ clone() mặc định là shallow copy."
  },
  {
   "q": "Cách nào thường dùng để thực hiện deep copy?",
   "o": [
    "Gọi clone() mặc định của Object",
    "Gán a = b",
    "Tự viết logic sao chép hoặc dùng serialization (ví dụ qua JSON)",
    "Dùng từ khóa final"
   ],
   "a": 2,
   "e": "Cần sao chép đệ quy đối tượng con."
  },
  {
   "q": "Đoạn code:\nAddress a = new Address(\"Hanoi\");\nUser u = new User(\"Alex\", a);\nUser c = new User(u.name, u.address);\nc.address.city = \"Danang\";\nu.address.city có giá trị gì?",
   "o": [
    "Hanoi",
    "null",
    "Lỗi biên dịch",
    "Danang"
   ],
   "a": 3,
   "e": "c và u dùng chung cùng đối tượng Address (shallow copy)."
  },
  {
   "q": "Đoạn code:\nUser d = new User(u.name, new Address(u.address.city));\nd.address.city = \"HCMC\";\nGiá trị u.address.city sau đó?",
   "o": [
    "Không đổi",
    "HCMC",
    "null",
    "Ném NullPointerException"
   ],
   "a": 0,
   "e": "Deep copy tạo Address mới nên bản gốc không bị ảnh hưởng."
  },
  {
   "q": "Dấu hiệu nào cho thấy ứng dụng có vấn đề về GC?",
   "o": [
    "Young GC xảy ra thỉnh thoảng",
    "Full GC xảy ra thường xuyên gây latency spike",
    "Heap lúc nào cũng trống",
    "Không có GC nào xảy ra"
   ],
   "a": 1,
   "e": "Full GC thường xuyên là dấu hiệu vấn đề."
  },
  {
   "q": "Flag nào dùng để bật GC logging (Java 9+ unified logging)?",
   "o": [
    "-XX:+UseG1GC",
    "-Xms8g",
    "-Xlog:gc*:file=gc.log:time,uptime,level,tags",
    "-XX:MaxGCPauseMillis=200"
   ],
   "a": 2,
   "e": "-Xlog là cú pháp ghi log GC trong tài liệu."
  },
  {
   "q": "Flag nào dùng để tạo heap dump khi xảy ra OutOfMemoryError?",
   "o": [
    "-XX:+UseZGC",
    "-XX:G1ReservePercent=10",
    "-Xmx8g",
    "-XX:+HeapDumpOnOutOfMemoryError"
   ],
   "a": 3,
   "e": "Kết hợp với -XX:HeapDumpPath để chọn nơi lưu."
  },
  {
   "q": "Công cụ nào được gợi ý để phân tích GC log?",
   "o": [
    "GCViewer hoặc GCeasy.io",
    "Postman",
    "Maven",
    "Swagger"
   ],
   "a": 0,
   "e": "Hai công cụ này phân tích file GC log."
  },
  {
   "q": "Mục đích của -Xms8g -Xmx8g đặt bằng nhau là gì?",
   "o": [
    "Tăng số thread",
    "Heap cố định, tránh resize",
    "Tắt GC",
    "Giảm dung lượng ổ đĩa"
   ],
   "a": 1,
   "e": "Khi Xms = Xmx, heap không phải mở rộng/thu hẹp."
  },
  {
   "q": "-XX:MaxGCPauseMillis=200 có ý nghĩa gì?",
   "o": [
    "Giới hạn heap 200MB",
    "Giới hạn 200 thread GC",
    "Đặt mục tiêu thời gian pause tối đa cho G1",
    "Chạy GC đúng mỗi 200ms"
   ],
   "a": 2,
   "e": "Đây là mục tiêu pause, không phải đảm bảo cứng."
  },
  {
   "q": "-XX:InitiatingHeapOccupancyPercent=45 có tác dụng gì?",
   "o": [
    "Đặt heap 45GB",
    "Tắt Full GC",
    "Tăng Young Generation lên 45%",
    "Bắt đầu concurrent marking sớm hơn"
   ],
   "a": 3,
   "e": "Ngưỡng occupancy để G1 bắt đầu chu kỳ concurrent marking."
  },
  {
   "q": "-XX:G1ReservePercent=10 dùng để làm gì?",
   "o": [
    "Dành một phần heap làm vùng dự phòng cho to-space",
    "Cấp 10% CPU cho GC",
    "Giới hạn 10 luồng GC",
    "Xóa 10% object cũ"
   ],
   "a": 0,
   "e": "Dự phòng giúp tránh evacuation failure."
  },
  {
   "q": "Nguyên nhân memory leak phổ biến ở tầng ứng dụng theo tài liệu là gì?",
   "o": [
    "Dùng quá ít biến cục bộ",
    "Static collection phát triển không giới hạn",
    "Dùng final cho biến",
    "Đặt tên biến quá dài"
   ],
   "a": 1,
   "e": "static Map giữ reference mãi nên object không bị GC."
  },
  {
   "q": "Giải pháp tốt nhất cho cache session không giới hạn là gì?",
   "o": [
    "static HashMap không giới hạn",
    "Tăng -Xmx liên tục",
    "Cache chuyên dụng có eviction policy",
    "Tắt GC"
   ],
   "a": 2,
   "e": "Eviction giới hạn kích thước và tránh leak."
  },
  {
   "q": "Vòng lặp result = result + part + \",\" gây vấn đề gì?",
   "o": [
    "Gây deadlock",
    "Làm tràn Metaspace ngay lập tức",
    "Làm hỏng String pool",
    "Tạo nhiều String tạm, gây áp lực lên Young Generation"
   ],
   "a": 3,
   "e": "Mỗi lần nối tạo String mới; nên dùng StringBuilder."
  },
  {
   "q": "Cách khắc phục việc nối String trong vòng lặp là gì?",
   "o": [
    "Dùng StringBuilder (có thể đặt capacity ban đầu)",
    "Dùng thêm biến static",
    "Dùng StringBuffer cho mọi trường hợp bắt buộc",
    "Gọi System.gc() trong mỗi vòng lặp"
   ],
   "a": 0,
   "e": "StringBuilder append không tạo object String tạm cho mỗi lần."
  },
  {
   "q": "ZGC phù hợp với trường hợp nào?",
   "o": [
    "Ứng dụng nhỏ có heap vài MB",
    "Yêu cầu latency cực thấp (pause dưới ~10ms)",
    "Chạy trên Java 6",
    "Cần throughput cao nhất bất chấp pause"
   ],
   "a": 1,
   "e": "Tài liệu nêu ZGC dành cho low-latency."
  },
  {
   "q": "G1GC được mô tả như thế nào trong tài liệu?",
   "o": [
    "Chỉ dành cho ứng dụng đơn luồng",
    "Đã bị loại bỏ",
    "Lựa chọn mặc định cho hầu hết ứng dụng, cân bằng throughput và latency",
    "Chỉ dùng cho heap nhỏ hơn 1GB"
   ],
   "a": 2,
   "e": "G1 là lựa chọn cân bằng."
  },
  {
   "q": "Collector nào đã bị loại bỏ và nên tránh?",
   "o": [
    "G1",
    "ZGC",
    "Shenandoah",
    "CMS"
   ],
   "a": 3,
   "e": "Nên dùng G1 thay cho CMS."
  },
  {
   "q": "Shenandoah là gì?",
   "o": [
    "Một low-pause collector thay thế",
    "Một công cụ phân tích log",
    "Một thuật toán nén dữ liệu",
    "Một framework web"
   ],
   "a": 0,
   "e": "Là lựa chọn khác cho yêu cầu pause thấp."
  }
 ]
};
