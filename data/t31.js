window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t31"] = {
 "essays": [
  {
   "q": "Chuẩn hóa cơ sở dữ liệu (normalization) là gì và mục tiêu chính?",
   "a": "Chuẩn hóa là quá trình tổ chức cột và bảng trong CSDL quan hệ để giảm dư thừa dữ liệu (redundancy) và cải thiện tính toàn vẹn (integrity). Mục tiêu là mỗi mẩu dữ liệu chỉ lưu ở một nơi duy nhất, nên khi cập nhật chỉ cần sửa một chỗ và tránh được các dị thường (anomalies) khi thêm, sửa, xóa.",
   "kw": [
    [
     "chuẩn hóa",
     "normalization"
    ],
    [
     "dư thừa",
     "redundancy"
    ],
    [
     "toàn vẹn",
     "integrity"
    ],
    [
     "dị thường",
     "anomal"
    ],
    [
     "một nơi",
     "một chỗ",
     "duy nhất"
    ]
   ]
  },
  {
   "q": "Dạng chuẩn 1 (1NF) yêu cầu gì? Cho ví dụ vi phạm.",
   "a": "1NF yêu cầu mỗi ô chứa một giá trị đơn (atomic) và mỗi bản ghi là duy nhất, loại bỏ nhóm lặp (repeating groups). Ví dụ vi phạm: lưu 'Java, Python' trong một cột Skills; cách sửa là tách thành các bản ghi riêng (thường là bảng riêng employee_skills).",
   "kw": [
    [
     "atomic",
     "đơn",
     "nguyên tử"
    ],
    [
     "lặp",
     "repeating"
    ],
    [
     "duy nhất",
     "unique"
    ],
    [
     "tách",
     "skills",
     "java, python"
    ]
   ]
  },
  {
   "q": "Dạng chuẩn 2 (2NF) yêu cầu gì? Phụ thuộc một phần là gì?",
   "a": "2NF yêu cầu bảng ở 1NF và mọi thuộc tính không khóa phải phụ thuộc hoàn toàn vào toàn bộ khóa chính. Phụ thuộc một phần (partial dependency) xảy ra khi bảng có khóa chính kết hợp (composite) và một thuộc tính chỉ phụ thuộc một phần của khóa đó. Cách xử lý là tách thuộc tính đó ra bảng riêng.",
   "kw": [
    [
     "1nf"
    ],
    [
     "non-key",
     "không khóa",
     "không phải khóa"
    ],
    [
     "partial",
     "một phần"
    ],
    [
     "composite",
     "kết hợp"
    ],
    [
     "tách",
     "bảng riêng"
    ]
   ]
  },
  {
   "q": "Dạng chuẩn 3 (3NF) yêu cầu gì? Phụ thuộc bắc cầu là gì? Cho ví dụ.",
   "a": "3NF yêu cầu bảng ở 2NF và không có phụ thuộc bắc cầu (transitive dependency): thuộc tính không khóa không được phụ thuộc vào thuộc tính không khóa khác. Ví dụ employee_id xác định zip_code, zip_code xác định city nên city phụ thuộc bắc cầu; cần tách zip_code và city ra bảng riêng.",
   "kw": [
    [
     "2nf"
    ],
    [
     "transitive",
     "bắc cầu"
    ],
    [
     "không khóa",
     "non-key"
    ],
    [
     "zip_code",
     "city"
    ],
    [
     "tách",
     "bảng riêng"
    ]
   ]
  },
  {
   "q": "Lợi ích và nhược điểm của chuẩn hóa là gì?",
   "a": "Lợi ích: giảm dư thừa và tiết kiệm không gian, đảm bảo toàn vẹn dữ liệu, tránh dị thường khi thêm/sửa/xóa, CSDL linh hoạt và dễ bảo trì. Nhược điểm: tăng số bảng nên cần nhiều JOIN hơn khi truy vấn, có thể ảnh hưởng hiệu suất đọc.",
   "kw": [
    [
     "dư thừa",
     "redundancy"
    ],
    [
     "toàn vẹn",
     "integrity"
    ],
    [
     "dị thường",
     "anomal"
    ],
    [
     "join"
    ],
    [
     "hiệu suất",
     "performance"
    ]
   ]
  },
  {
   "q": "Denormalization là gì? Khi nào nên áp dụng?",
   "a": "Denormalization (phi chuẩn hóa) là cố tình thêm dữ liệu dư thừa để cải thiện hiệu suất đọc bằng cách giảm số JOIN. Nên dùng khi hiệu suất đọc là ưu tiên, JOIN phức tạp làm chậm query, dữ liệu ít thay đổi, hoặc trong hệ thống read-heavy/OLAP. Đổi lại là phải quản lý tính nhất quán của dữ liệu trùng lặp.",
   "kw": [
    [
     "denormaliz",
     "phi chuẩn hóa"
    ],
    [
     "dư thừa",
     "redundan"
    ],
    [
     "đọc",
     "read"
    ],
    [
     "join"
    ],
    [
     "olap",
     "read-heavy"
    ]
   ]
  },
  {
   "q": "Phân biệt normalization và denormalization.",
   "a": "Normalization tổ chức dữ liệu (1NF, 2NF, 3NF, BCNF) để giảm dư thừa và tăng toàn vẹn, phù hợp hệ thống ghi nhiều (OLTP). Denormalization chủ động thêm dư thừa để tăng tốc đọc, giảm JOIN, phù hợp read-heavy/OLAP. Đây là sự đánh đổi giữa toàn vẹn/dễ bảo trì và hiệu suất đọc.",
   "kw": [
    [
     "normalization",
     "chuẩn hóa"
    ],
    [
     "denormalization",
     "phi chuẩn hóa"
    ],
    [
     "dư thừa",
     "redundan"
    ],
    [
     "hiệu suất",
     "performance",
     "đọc"
    ],
    [
     "đánh đổi",
     "trade-off",
     "tradeoff"
    ]
   ]
  },
  {
   "q": "Các cơ chế đảm bảo data integrity trong CSDL gồm những gì?",
   "a": "Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL); transaction tuân thủ ACID; chọn isolation level phù hợp để tránh vấn đề concurrency; validation ở tầng application trước khi lưu; sao lưu và kiểm tra dữ liệu định kỳ; referential integrity bằng foreign key để đảm bảo quan hệ giữa các bảng.",
   "kw": [
    [
     "constraint",
     "ràng buộc"
    ],
    [
     "transaction",
     "acid"
    ],
    [
     "isolation"
    ],
    [
     "validation",
     "kiểm tra"
    ],
    [
     "backup",
     "sao lưu"
    ],
    [
     "foreign key",
     "referential",
     "khóa ngoại"
    ]
   ]
  },
  {
   "q": "Vì sao vẫn cần validation ở tầng application dù đã có constraint ở DB?",
   "a": "Validation ở application giúp phát hiện sớm dữ liệu sai, trả thông báo lỗi thân thiện cho người dùng và giảm tải cho DB. Constraint ở DB là lớp bảo vệ cuối cùng, đảm bảo toàn vẹn kể cả khi nhiều ứng dụng hoặc script cùng truy cập. Hai lớp bổ sung cho nhau.",
   "kw": [
    [
     "validation",
     "kiểm tra"
    ],
    [
     "application",
     "ứng dụng"
    ],
    [
     "constraint",
     "ràng buộc"
    ],
    [
     "toàn vẹn",
     "integrity"
    ]
   ]
  },
  {
   "q": "Referential integrity là gì và foreign key đảm bảo điều đó như thế nào?",
   "a": "Referential integrity (toàn vẹn tham chiếu) đảm bảo giá trị cột tham chiếu luôn trỏ tới bản ghi tồn tại ở bảng được tham chiếu. FOREIGN KEY ngăn chèn bản ghi con mồ côi (orphan) và quy định hành vi khi xóa/cập nhật bản ghi cha (CASCADE, SET NULL, RESTRICT).",
   "kw": [
    [
     "referential",
     "tham chiếu"
    ],
    [
     "foreign key",
     "khóa ngoại"
    ],
    [
     "tồn tại",
     "orphan",
     "mồ côi"
    ],
    [
     "cascade",
     "set null",
     "restrict"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Mục tiêu chính của chuẩn hóa CSDL là gì?",
   "o": [
    "Giảm dư thừa dữ liệu và cải thiện tính toàn vẹn",
    "Tăng số lượng bản sao dữ liệu để đọc nhanh hơn",
    "Giảm số bảng xuống còn một bảng duy nhất",
    "Loại bỏ hoàn toàn nhu cầu dùng JOIN"
   ],
   "a": 0,
   "e": "Chuẩn hóa giúp mỗi dữ liệu chỉ lưu một nơi, tránh dị thường khi cập nhật."
  },
  {
   "q": "Dị thường (anomaly) dữ liệu thường là hệ quả của điều gì?",
   "o": [
    "Dùng quá nhiều ràng buộc NOT NULL",
    "Dữ liệu dư thừa lặp lại ở nhiều nơi",
    "Dùng khóa chính tự tăng",
    "Có nhiều index trên bảng"
   ],
   "a": 1,
   "e": "Khi dữ liệu lặp, sửa một chỗ mà quên chỗ khác gây mâu thuẫn (update/insert/delete anomaly)."
  },
  {
   "q": "Bảng nào vi phạm 1NF?",
   "o": [
    "Bảng có khóa chính kết hợp hai cột",
    "Bảng có cột email cho phép NULL",
    "Bảng có cột Skills chứa giá trị 'Java, Python'",
    "Bảng có khóa ngoại tham chiếu bảng khác"
   ],
   "a": 2,
   "e": "1NF yêu cầu giá trị đơn (atomic) trong mỗi ô; danh sách phân tách bằng dấu phẩy vi phạm."
  },
  {
   "q": "Cách sửa chuẩn để đưa cột Skills 'Java, Python' về 1NF là gì?",
   "o": [
    "Chuyển cột thành kiểu TEXT dài hơn",
    "Thêm index vào cột Skills",
    "Thêm ràng buộc UNIQUE lên cột Skills",
    "Tách thành các bản ghi riêng, mỗi bản ghi một kỹ năng"
   ],
   "a": 3,
   "e": "1NF loại bỏ nhóm lặp bằng cách mỗi giá trị nằm trong một hàng riêng."
  },
  {
   "q": "1NF yêu cầu điều nào sau đây?",
   "o": [
    "Mỗi ô chứa một giá trị đơn và mỗi bản ghi là duy nhất",
    "Mọi thuộc tính phụ thuộc hoàn toàn vào khóa chính",
    "Không có phụ thuộc bắc cầu",
    "Mọi bảng đều phải có khóa ngoại"
   ],
   "a": 0,
   "e": "Đây là quy tắc của 1NF; hai ý kế tiếp là 2NF và 3NF."
  },
  {
   "q": "Phụ thuộc một phần (partial dependency) chỉ có thể xảy ra khi nào?",
   "o": [
    "Bảng chỉ có khóa chính một cột",
    "Bảng có khóa chính kết hợp (composite primary key)",
    "Bảng không có khóa chính",
    "Bảng có cột kiểu JSON"
   ],
   "a": 1,
   "e": "Partial dependency là thuộc tính phụ thuộc một phần của khóa composite."
  },
  {
   "q": "Bảng order_items(order_id, product_id, qty, product_name) có khóa chính (order_id, product_id). Vấn đề của product_name là gì?",
   "o": [
    "Phụ thuộc bắc cầu, vi phạm 3NF",
    "Không phải giá trị đơn, vi phạm 1NF",
    "Phụ thuộc một phần vào product_id, vi phạm 2NF",
    "Không có vấn đề gì về chuẩn hóa"
   ],
   "a": 2,
   "e": "product_name chỉ phụ thuộc product_id (một phần khóa) nên cần tách ra bảng products."
  },
  {
   "q": "2NF yêu cầu điều kiện tiên quyết nào?",
   "o": [
    "Bảng phải đạt 3NF",
    "Bảng phải đạt BCNF",
    "Bảng phải được denormalize",
    "Bảng phải đạt 1NF"
   ],
   "a": 3,
   "e": "Mỗi dạng chuẩn xây dựng trên dạng trước: 2NF yêu cầu đã ở 1NF."
  },
  {
   "q": "Phụ thuộc bắc cầu (transitive dependency) là gì?",
   "o": [
    "Thuộc tính không khóa phụ thuộc vào một thuộc tính không khóa khác",
    "Thuộc tính phụ thuộc vào một phần của khóa chính kết hợp",
    "Một ô chứa nhiều giá trị",
    "Hai bảng cùng tham chiếu một khóa ngoại"
   ],
   "a": 0,
   "e": "Ví dụ khóa -> zip_code -> city: city phụ thuộc vào zip_code là thuộc tính không khóa."
  },
  {
   "q": "Bảng employees(employee_id, name, zip_code, city) với city xác định bởi zip_code. Cách chuẩn hóa lên 3NF là gì?",
   "o": [
    "Gộp name và city thành một cột",
    "Tách zip_code và city ra một bảng riêng",
    "Xóa cột zip_code",
    "Thêm khóa chính kết hợp (employee_id, city)"
   ],
   "a": 1,
   "e": "Tách bảng locations(zip_code, city) để loại bỏ phụ thuộc bắc cầu."
  },
  {
   "q": "Dạng chuẩn nào loại bỏ phụ thuộc bắc cầu?",
   "o": [
    "1NF",
    "2NF",
    "3NF",
    "Denormalization"
   ],
   "a": 2,
   "e": "3NF yêu cầu không có phụ thuộc bắc cầu giữa các thuộc tính không khóa."
  },
  {
   "q": "Dạng chuẩn nào loại bỏ nhóm lặp trong một cột?",
   "o": [
    "2NF",
    "3NF",
    "BCNF",
    "1NF"
   ],
   "a": 3,
   "e": "1NF yêu cầu giá trị đơn và loại bỏ repeating groups."
  },
  {
   "q": "Lợi ích nào sau đây KHÔNG phải của chuẩn hóa?",
   "o": [
    "Giảm số lượng JOIN cần thiết khi truy vấn",
    "Giảm dư thừa dữ liệu",
    "Tránh dị thường khi cập nhật",
    "Dễ bảo trì hơn"
   ],
   "a": 0,
   "e": "Chuẩn hóa thường tăng số bảng nên cần nhiều JOIN hơn, đó là nhược điểm."
  },
  {
   "q": "Nhược điểm chính của chuẩn hóa là gì?",
   "o": [
    "Tăng dư thừa dữ liệu",
    "Cần nhiều JOIN hơn nên có thể ảnh hưởng hiệu suất đọc",
    "Làm giảm tính toàn vẹn dữ liệu",
    "Gây ra nhiều dị thường khi cập nhật"
   ],
   "a": 1,
   "e": "Chia dữ liệu ra nhiều bảng khiến truy vấn phải JOIN nhiều hơn."
  },
  {
   "q": "Denormalization là gì?",
   "o": [
    "Chia bảng thành nhiều bảng nhỏ hơn để giảm dư thừa",
    "Xóa bỏ khóa ngoại khỏi lược đồ",
    "Cố ý thêm dữ liệu dư thừa để tăng hiệu suất đọc",
    "Chuyển dữ liệu sang NoSQL"
   ],
   "a": 2,
   "e": "Phi chuẩn hóa đánh đổi dư thừa lấy tốc độ đọc nhờ giảm JOIN."
  },
  {
   "q": "Trường hợp nào phù hợp nhất để denormalize?",
   "o": [
    "Hệ thống ghi nhiều, dữ liệu thay đổi liên tục",
    "Bảng nhỏ chỉ có vài hàng",
    "Khi cần đảm bảo không dư thừa tuyệt đối",
    "Hệ thống read-heavy hoặc OLAP, dữ liệu ít thay đổi"
   ],
   "a": 3,
   "e": "Dữ liệu ít đổi nên rủi ro không nhất quán thấp, còn đọc được lợi từ ít JOIN."
  },
  {
   "q": "Hệ thống OLAP thường ưu tiên điều gì?",
   "o": [
    "Hiệu suất đọc/phân tích nên hay dùng schema phi chuẩn hóa",
    "Chuẩn hóa tối đa để tối ưu ghi từng giao dịch nhỏ",
    "Chỉ lưu một bảng duy nhất không có khóa",
    "Không dùng index"
   ],
   "a": 0,
   "e": "OLAP phục vụ truy vấn phân tích, thường denormalize để giảm JOIN."
  },
  {
   "q": "Rủi ro chính khi denormalize là gì?",
   "o": [
    "Không thể dùng SELECT",
    "Dữ liệu trùng lặp có thể mất đồng bộ nếu không cập nhật đồng thời",
    "Không thể tạo khóa chính",
    "Mất hoàn toàn khả năng dùng index"
   ],
   "a": 1,
   "e": "Dữ liệu lưu ở nhiều nơi nên phải cập nhật tất cả để giữ nhất quán."
  },
  {
   "q": "Thành phần nào KHÔNG thuộc các biện pháp đảm bảo data integrity?",
   "o": [
    "Constraints như PRIMARY KEY, FOREIGN KEY, CHECK",
    "Transaction tuân thủ ACID",
    "Thêm càng nhiều index càng tốt trên mọi cột",
    "Validation dữ liệu ở tầng application"
   ],
   "a": 2,
   "e": "Index phục vụ hiệu năng, không phải cơ chế đảm bảo toàn vẹn dữ liệu."
  },
  {
   "q": "Ràng buộc nào giúp đảm bảo referential integrity?",
   "o": [
    "CHECK",
    "DEFAULT",
    "NOT NULL",
    "FOREIGN KEY"
   ],
   "a": 3,
   "e": "FOREIGN KEY buộc giá trị phải tồn tại ở bảng được tham chiếu."
  },
  {
   "q": "Ràng buộc nào dùng để đảm bảo giá trị cột thỏa một điều kiện như salary >= 0?",
   "o": [
    "CHECK",
    "UNIQUE",
    "PRIMARY KEY",
    "FOREIGN KEY"
   ],
   "a": 0,
   "e": "CHECK đặt điều kiện hợp lệ cho giá trị cột ở mức CSDL."
  },
  {
   "q": "Vai trò của transaction ACID với data integrity là gì?",
   "o": [
    "Tự động tạo index cho các cột liên quan",
    "Đảm bảo nhóm thao tác thành công toàn bộ hoặc hoàn tác hoàn toàn",
    "Loại bỏ nhu cầu dùng khóa ngoại",
    "Chuẩn hóa bảng lên 3NF"
   ],
   "a": 1,
   "e": "Atomicity/Consistency của transaction tránh dữ liệu ở trạng thái dở dang."
  },
  {
   "q": "Vì sao cần chọn isolation level phù hợp?",
   "o": [
    "Để giảm kích thước của bảng",
    "Để tự động chuẩn hóa dữ liệu",
    "Để tránh các vấn đề concurrency như đọc dữ liệu chưa commit",
    "Để tăng số lượng khóa ngoại cho phép"
   ],
   "a": 2,
   "e": "Isolation level quy định mức các transaction đồng thời ảnh hưởng lẫn nhau."
  },
  {
   "q": "Validation ở tầng application có vai trò gì?",
   "o": [
    "Thay thế hoàn toàn mọi constraint ở DB",
    "Chỉ dùng để tăng tốc truy vấn",
    "Tự động sao lưu dữ liệu",
    "Kiểm tra dữ liệu trước khi lưu vào DB, bổ sung cho constraint"
   ],
   "a": 3,
   "e": "Hai lớp kiểm tra cùng tồn tại: app báo lỗi sớm, DB là lớp bảo vệ cuối."
  },
  {
   "q": "Mục đích của sao lưu và kiểm tra dữ liệu định kỳ là gì?",
   "o": [
    "Phát hiện sai lệch và khôi phục dữ liệu khi có sự cố",
    "Giảm số lượng JOIN",
    "Tăng độ chọn lọc của index",
    "Chuyển bảng về 1NF"
   ],
   "a": 0,
   "e": "Backup và validation giúp bảo vệ tính toàn vẹn và khả năng phục hồi."
  },
  {
   "q": "Mỗi mẩu dữ liệu (như tên khách hàng) nên được lưu ở đâu trong CSDL đã chuẩn hóa?",
   "o": [
    "Ở mọi bảng có liên quan để đọc nhanh",
    "Ở một nơi duy nhất",
    "Trong một cột dạng danh sách phân tách bằng dấu phẩy",
    "Trong cả bảng chính lẫn bảng log"
   ],
   "a": 1,
   "e": "Lưu một nơi giúp khi cập nhật chỉ cần sửa một chỗ."
  },
  {
   "q": "Dạng chuẩn BCNF được nhắc đến trong tài liệu thuộc nhóm nào?",
   "o": [
    "Một kiểu index",
    "Một mức isolation",
    "Một dạng của chuẩn hóa (cùng 1NF, 2NF, 3NF)",
    "Một loại JOIN"
   ],
   "a": 2,
   "e": "BCNF là dạng chuẩn chặt hơn 3NF, thuộc quá trình normalization."
  },
  {
   "q": "Khi một thuộc tính chỉ phụ thuộc vào một phần khóa chính kết hợp, nên làm gì?",
   "o": [
    "Thêm index vào thuộc tính đó",
    "Chuyển thuộc tính sang kiểu TEXT",
    "Xóa khóa chính kết hợp",
    "Tách thuộc tính đó ra bảng riêng"
   ],
   "a": 3,
   "e": "Đây là cách đạt 2NF: loại bỏ phụ thuộc một phần bằng cách tách bảng."
  },
  {
   "q": "Tình huống nào cho thấy cần cân nhắc denormalize thay vì tiếp tục chuẩn hóa?",
   "o": [
    "Các JOIN phức tạp làm truy vấn đọc quá chậm",
    "Dữ liệu bị lặp ở nhiều bảng và hay bị sửa",
    "Cần thêm nhiều ràng buộc UNIQUE",
    "Bảng có khóa chính kết hợp"
   ],
   "a": 0,
   "e": "Khi JOIN là điểm nghẽn và ưu tiên đọc, phi chuẩn hóa là một lựa chọn hợp lý."
  }
 ]
};
