window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t32"] = {
 "essays": [
  {
   "q": "Index trong CSDL là gì? Lợi ích và nhược điểm?",
   "a": "Index là cấu trúc dữ liệu đặc biệt giúp tăng tốc truy xuất, về cơ bản là bản sao có thứ tự của một hay nhiều cột kèm con trỏ tới hàng dữ liệu, giống mục lục sách. Lợi ích: tăng tốc SELECT có WHERE/JOIN, ORDER BY, GROUP BY. Nhược điểm: làm chậm INSERT/UPDATE/DELETE vì index cũng phải cập nhật và tốn thêm dung lượng.",
   "kw": [
    [
     "index",
     "chỉ mục"
    ],
    [
     "con trỏ",
     "pointer",
     "mục lục"
    ],
    [
     "where",
     "join",
     "order by"
    ],
    [
     "chậm",
     "ghi",
     "write"
    ],
    [
     "dung lượng",
     "storage",
     "không gian"
    ]
   ]
  },
  {
   "q": "Phân biệt single-column index và composite index; thứ tự cột quan trọng thế nào?",
   "a": "Single-column index tạo trên một cột, thường cho khóa chính hoặc cột hay có trong WHERE. Composite index tạo trên nhiều cột và thứ tự cột rất quan trọng: hiệu quả nhất khi WHERE dùng các cột đầu của index. Ví dụ INDEX(last_name, first_name) tốt cho WHERE last_name và cả hai cột, nhưng không hiệu quả khi chỉ lọc theo first_name.",
   "kw": [
    [
     "single",
     "một cột"
    ],
    [
     "composite",
     "compound",
     "kết hợp"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "cột đầu",
     "leftmost",
     "tiền tố",
     "đầu tiên"
    ]
   ]
  },
  {
   "q": "Clustered index khác non-clustered index thế nào?",
   "a": "Clustered index xác định thứ tự vật lý của dữ liệu trong bảng nên mỗi bảng chỉ có một, khóa chính thường tự động là clustered index. Non-clustered index là cấu trúc riêng chứa giá trị cột được index và con trỏ tới hàng dữ liệu; một bảng có thể có nhiều non-clustered index.",
   "kw": [
    [
     "clustered"
    ],
    [
     "non-clustered",
     "nonclustered"
    ],
    [
     "thứ tự vật lý",
     "physical"
    ],
    [
     "một",
     "only one",
     "duy nhất"
    ],
    [
     "con trỏ",
     "pointer"
    ],
    [
     "khóa chính",
     "primary key"
    ]
   ]
  },
  {
   "q": "Unique index là gì? Khóa chính và UNIQUE liên quan gì đến nó?",
   "a": "Unique index đảm bảo mọi giá trị trong cột được index là duy nhất. Khóa chính và ràng buộc UNIQUE thường tự động tạo ra unique index để thực thi tính duy nhất.",
   "kw": [
    [
     "unique"
    ],
    [
     "duy nhất",
     "không trùng"
    ],
    [
     "khóa chính",
     "primary key"
    ],
    [
     "tự động",
     "automatic"
    ]
   ]
  },
  {
   "q": "So sánh các loại index: B-Tree, Hash, Bitmap, Covering, Partial, Full-Text.",
   "a": "B-Tree (mặc định) tốt cho =, >, <, BETWEEN, LIKE 'prefix%', cân bằng nhưng không tối ưu cho full-text. Hash cực nhanh cho so sánh bằng nhưng không hỗ trợ range. Bitmap hợp cột cardinality thấp, nhanh cho AND/OR nhưng không tốt cho cardinality cao. Covering chứa mọi cột query cần nên không cần table lookup nhưng tốn dung lượng. Partial chỉ index một tập con theo điều kiện. Full-Text phục vụ tìm kiếm văn bản.",
   "kw": [
    [
     "b-tree",
     "btree"
    ],
    [
     "hash"
    ],
    [
     "bitmap",
     "cardinality thấp"
    ],
    [
     "covering"
    ],
    [
     "partial"
    ],
    [
     "full-text",
     "fulltext"
    ]
   ]
  },
  {
   "q": "Covering index là gì và lợi ích?",
   "a": "Covering index chứa tất cả các cột mà query cần (SELECT, WHERE, ORDER BY) nên DB trả kết quả chỉ từ index mà không cần đọc lại bảng (table lookup/bookmark lookup). Rất nhanh nhưng tốn nhiều dung lượng lưu trữ.",
   "kw": [
    [
     "covering"
    ],
    [
     "tất cả các cột",
     "mọi cột",
     "all columns"
    ],
    [
     "table lookup",
     "bookmark",
     "đọc lại bảng",
     "không cần đọc bảng"
    ],
    [
     "dung lượng",
     "storage",
     "không gian"
    ]
   ]
  },
  {
   "q": "Query Optimization là gì và query optimizer hoạt động như thế nào?",
   "a": "Query Optimization là quá trình query optimizer tìm execution plan hiệu quả nhất cho câu SQL (dùng index nào, thứ tự join ra sao...). Optimizer sinh nhiều kế hoạch khả thi, dùng thống kê dữ liệu (kích thước bảng, phân bố giá trị) để ước tính chi phí (I/O, CPU) và chọn kế hoạch chi phí thấp nhất theo mô hình cost-based.",
   "kw": [
    [
     "optimizer"
    ],
    [
     "execution plan",
     "kế hoạch thực thi"
    ],
    [
     "thống kê",
     "statistics"
    ],
    [
     "cost",
     "chi phí"
    ],
    [
     "index"
    ]
   ]
  },
  {
   "q": "Kể các kỹ thuật tối ưu SQL từ phía lập trình viên.",
   "a": "Dùng index hợp lý trên cột WHERE/JOIN/ORDER BY; viết điều kiện SARGable, tránh hàm trên cột đã index; chỉ SELECT cột cần thiết (tránh SELECT *); dùng JOIN thay subquery khi phù hợp; dùng EXPLAIN để xem plan; lọc dữ liệu sớm; chọn kiểu dữ liệu phù hợp; dùng EXISTS thay IN khi subquery trả tập lớn; gộp nhiều INSERT/UPDATE vào một transaction (batch).",
   "kw": [
    [
     "index"
    ],
    [
     "sargable",
     "hàm trên cột"
    ],
    [
     "select *"
    ],
    [
     "explain"
    ],
    [
     "exists"
    ],
    [
     "batch",
     "transaction"
    ]
   ]
  },
  {
   "q": "Vì sao WHERE YEAR(registration_date) = 2023 chậm và nên viết lại thế nào?",
   "a": "Hàm YEAR phải được tính cho mọi hàng nên DB không dùng được index trên registration_date và phải quét toàn bảng. Nên viết dạng range: WHERE registration_date >= '2023-01-01' AND registration_date < '2024-01-01' để tận dụng index (SARGable).",
   "kw": [
    [
     "hàm",
     "function",
     "year"
    ],
    [
     "mọi hàng",
     "từng hàng",
     "every row"
    ],
    [
     "index"
    ],
    [
     "range",
     "khoảng",
     "sargable"
    ],
    [
     "full table scan",
     "quét toàn bảng"
    ]
   ]
  },
  {
   "q": "Làm thế nào để xác định và sửa slow query?",
   "a": "Dùng EXPLAIN/EXPLAIN ANALYZE xem plan, thời gian thực tế và loại join; bật slow query log; dùng công cụ profiling (pgAdmin, MySQL Workbench, New Relic, DataDog); cập nhật thống kê bằng ANALYZE; tìm full table scan và missing index trên cột WHERE/JOIN/ORDER BY, từ đó thêm index hoặc viết lại truy vấn.",
   "kw": [
    [
     "explain"
    ],
    [
     "slow query log",
     "slow log"
    ],
    [
     "profil",
     "apm",
     "monitor"
    ],
    [
     "analyze",
     "thống kê",
     "statistics"
    ],
    [
     "full table scan",
     "table scan"
    ],
    [
     "missing index",
     "thiếu index",
     "thêm index"
    ]
   ]
  },
  {
   "q": "Có những chiến lược nào để tối ưu truy vấn trên large dataset?",
   "a": "Phân trang (LIMIT/OFFSET hoặc keyset để tốt hơn); partitioning chia bảng lớn theo key (ngày, khu vực); xử lý theo lô nhỏ (batch); materialized view cho truy vấn phức tạp; caching kết quả thường dùng; archive dữ liệu cũ; dùng covering/composite index phù hợp.",
   "kw": [
    [
     "pagination",
     "phân trang",
     "keyset"
    ],
    [
     "partition"
    ],
    [
     "batch",
     "lô"
    ],
    [
     "materialized view"
    ],
    [
     "cache"
    ],
    [
     "archive"
    ]
   ]
  },
  {
   "q": "ORDER BY ảnh hưởng thế nào đến hiệu năng và cách tối ưu?",
   "a": "ORDER BY tốn kém với dữ liệu lớn vì DB phải sắp xếp toàn bộ kết quả trước khi trả về. Tối ưu: tạo index trên cột sắp xếp để lấy dữ liệu đã có thứ tự; kết hợp LIMIT; dùng covering index chứa cả cột SELECT và ORDER BY; lọc dữ liệu trước khi sort để sắp xếp tập nhỏ hơn.",
   "kw": [
    [
     "sắp xếp",
     "sort"
    ],
    [
     "index"
    ],
    [
     "limit"
    ],
    [
     "covering"
    ],
    [
     "lọc",
     "filter",
     "where"
    ]
   ]
  },
  {
   "q": "Kể các cách tối ưu JOIN.",
   "a": "Đánh index trên các cột join (foreign key); giảm số bảng cần join; cân nhắc denormalization cho read-heavy; dùng EXISTS hoặc IN hợp lý (EXISTS thường tốt khi subquery trả tập lớn); lưu ý thứ tự join (optimizer thường tự lo, đôi khi cần hint); chọn đúng loại join (INNER thường nhẹ hơn OUTER); lọc sớm bằng WHERE trước khi join.",
   "kw": [
    [
     "index",
     "foreign key"
    ],
    [
     "giảm",
     "số bảng"
    ],
    [
     "denormaliz"
    ],
    [
     "exists",
     "in"
    ],
    [
     "inner",
     "outer"
    ],
    [
     "lọc sớm",
     "filter early",
     "where"
    ]
   ]
  },
  {
   "q": "So sánh INNER JOIN và LEFT JOIN.",
   "a": "INNER JOIN chỉ trả về các hàng có khớp ở cả hai bảng, thường nhẹ hơn (optimizer tự do sắp lại thứ tự join), dùng khi chỉ cần dữ liệu có liên kết. LEFT JOIN trả về tất cả hàng bảng trái và hàng khớp bảng phải, không khớp thì cột bên phải là NULL; thường ít linh hoạt hơn nhưng chênh lệch phụ thuộc plan, nên chọn theo ngữ nghĩa, dùng khi cần mọi dữ liệu bảng chính kể cả không có liên kết (ví dụ users chưa có order).",
   "kw": [
    [
     "inner join",
     "inner"
    ],
    [
     "left join",
     "left"
    ],
    [
     "khớp",
     "match"
    ],
    [
     "null"
    ],
    [
     "bảng trái",
     "left table",
     "bảng chính"
    ]
   ]
  },
  {
   "q": "Vì sao cần Rebuild Index và khi nào nên làm?",
   "a": "Theo thời gian INSERT/UPDATE/DELETE làm index bị phân mảnh (fragmented): thứ tự logic của pages không khớp thứ tự vật lý, giảm hiệu suất quét. Rebuild xây lại index, loại bỏ phân mảnh, thu hồi không gian trống, cập nhật statistics. Nên làm khi fragmentation > 30%, sau nhiều thao tác ghi, hoặc định kỳ trong maintenance window.",
   "kw": [
    [
     "phân mảnh",
     "fragment"
    ],
    [
     "rebuild",
     "xây dựng lại"
    ],
    [
     "statistics",
     "thống kê"
    ],
    [
     "30%"
    ],
    [
     "maintenance",
     "low-traffic",
     "bảo trì"
    ]
   ]
  },
  {
   "q": "Các lệnh rebuild index trong PostgreSQL, SQL Server, MySQL là gì? Cần lưu ý gì?",
   "a": "PostgreSQL: REINDEX INDEX/TABLE/DATABASE. SQL Server: ALTER INDEX ... REBUILD (có thể WITH ONLINE = ON để không khóa bảng). MySQL: OPTIMIZE TABLE hoặc drop rồi tạo lại index. Rebuild tốn CPU và I/O, có thể khóa bảng nếu không dùng ONLINE, nên làm lúc bảo trì hoặc ít tải.",
   "kw": [
    [
     "reindex"
    ],
    [
     "alter index",
     "rebuild"
    ],
    [
     "optimize table"
    ],
    [
     "online"
    ],
    [
     "khóa",
     "lock"
    ],
    [
     "cpu",
     "i/o"
    ]
   ]
  },
  {
   "q": "Page trong database là gì? Đặc điểm và các loại fragmentation?",
   "a": "Page là đơn vị lưu trữ và I/O cơ bản; mọi bảng và index đều lưu trong pages kích thước cố định (8KB ở SQL Server/PostgreSQL, 16KB ở MySQL InnoDB). Một page chứa nhiều hàng nhỏ hoặc một phần hàng lớn. Internal fragmentation là page còn nhiều chỗ trống; external fragmentation là thứ tự logic của pages không khớp thứ tự vật lý. Giảm bằng rebuild/reorganize, fill factor và theo dõi page splits.",
   "kw": [
    [
     "page",
     "trang"
    ],
    [
     "8kb",
     "16kb",
     "kích thước cố định"
    ],
    [
     "internal"
    ],
    [
     "external"
    ],
    [
     "fill factor"
    ],
    [
     "page split"
    ]
   ]
  },
  {
   "q": "Một API endpoint mất hơn 5 giây, bạn tiếp cận xác định bottleneck thế nào?",
   "a": "Làm có hệ thống: (1) Profiling/monitoring bằng APM, log theo request ID, Spring Boot Actuator; (2) Phân tích DB: bật SQL logging, EXPLAIN, kiểm tra N+1 query và index thiếu; (3) Tầng application: profiler, lời gọi đồng bộ ra ngoài, thread pool saturation, blocking I/O; (4) Network/infra: connection pool, độ trễ mạng, load balancer/reverse proxy.",
   "kw": [
    [
     "apm",
     "profil",
     "monitor"
    ],
    [
     "explain",
     "sql logging",
     "truy vấn"
    ],
    [
     "n+1"
    ],
    [
     "thread pool",
     "blocking",
     "đồng bộ"
    ],
    [
     "connection pool",
     "network",
     "latency"
    ]
   ]
  },
  {
   "q": "N+1 query là gì và cách khắc phục với JPA/Hibernate?",
   "a": "N+1 xảy ra khi một truy vấn lấy N đối tượng rồi mỗi đối tượng lại gây thêm một truy vấn để lấy quan hệ (ví dụ orders.forEach(o -> o.getCustomer().getName()) với quan hệ lazy trong JPA/Hibernate gây N truy vấn con). Khắc phục bằng JOIN FETCH, ví dụ @Query(\"SELECT o FROM Order o JOIN FETCH o.customer\"), để lấy tất cả trong một truy vấn.",
   "kw": [
    [
     "n+1"
    ],
    [
     "lazy",
     "truy vấn con",
     "thêm truy vấn"
    ],
    [
     "join fetch"
    ],
    [
     "jpa",
     "hibernate"
    ],
    [
     "một truy vấn",
     "single query",
     "1 truy vấn"
    ]
   ]
  },
  {
   "q": "Bạn tối ưu truy vấn full table scan trên bảng 50 triệu bản ghi như thế nào?",
   "a": "Bước 1: tạo index phù hợp (composite, covering) theo WHERE/JOIN/ORDER BY. Bước 2: viết lại truy vấn cho SARGable (dùng range ngày thay vì YEAR()). Bước 3: partitioning theo ngày/khoảng, archive dữ liệu cũ, tận dụng partition pruning. Bước 4: ở application dùng cursor-based pagination, cache (Redis), materialized view cho aggregate. Bước 5: tính năng riêng của DB như partial index (PostgreSQL), bitmap index (Oracle), columnar storage cho analytics.",
   "kw": [
    [
     "index",
     "covering",
     "composite"
    ],
    [
     "sargable",
     "range",
     "viết lại"
    ],
    [
     "partition"
    ],
    [
     "pagination",
     "cache",
     "materialized"
    ],
    [
     "partial",
     "bitmap",
     "columnar"
    ]
   ]
  },
  {
   "q": "Index selectivity là gì và vì sao quan trọng?",
   "a": "Selectivity = số giá trị duy nhất / tổng số hàng, đo mức độ 'duy nhất' của cột. Selectivity cao (gần 1.0, như user_id, email) giúp index thu hẹp kết quả còn rất ít hàng nên hiệu quả. Selectivity thấp (gần 0, như gender, is_active) khiến index kém hiệu quả vì optimizer có thể thấy full table scan còn nhanh hơn. Optimizer dựa vào selectivity để quyết định có dùng index không.",
   "kw": [
    [
     "selectivity",
     "độ chọn lọc"
    ],
    [
     "distinct",
     "giá trị duy nhất",
     "unique"
    ],
    [
     "tổng số hàng",
     "total rows"
    ],
    [
     "cao",
     "thấp",
     "high",
     "low"
    ],
    [
     "optimizer"
    ],
    [
     "full table scan",
     "quét toàn bảng"
    ]
   ]
  },
  {
   "q": "Query optimizer quyết định dùng index nào dựa trên yếu tố gì?",
   "a": "Optimizer dùng mô hình cost-based: dựa vào thống kê dữ liệu (histogram, số giá trị duy nhất, giá trị phổ biến; cập nhật bằng ANALYZE/UPDATE STATISTICS), độ chọn lọc của index, chi phí ước tính (index scan cost, table lookup cost, full table scan cost) và cấu trúc query (toán tử, ORDER BY/GROUP BY, loại JOIN). Nó sinh nhiều plan, ước tính chi phí rồi chọn plan thấp nhất; có thể xem bằng EXPLAIN.",
   "kw": [
    [
     "cost-based",
     "chi phí",
     "cost"
    ],
    [
     "thống kê",
     "statistics",
     "histogram"
    ],
    [
     "selectivity",
     "độ chọn lọc"
    ],
    [
     "table lookup",
     "bookmark",
     "full table scan"
    ],
    [
     "explain",
     "analyze"
    ]
   ]
  },
  {
   "q": "Nhược điểm của việc có quá nhiều index là gì? Quy tắc chung khi tạo index?",
   "a": "Làm chậm ghi (mỗi INSERT/UPDATE/DELETE phải cập nhật mọi index liên quan), tốn dung lượng (đôi khi lớn hơn cả dữ liệu), tăng thời gian bảo trì (rebuild, update statistics) và có thể làm optimizer mất thời gian hoặc chọn sai index. Quy tắc: chỉ index các cột thực sự hay dùng ở WHERE/JOIN/ORDER BY của query quan trọng; ưu tiên composite index thay vì nhiều single-column index khi các cột thường truy vấn cùng nhau.",
   "kw": [
    [
     "chậm",
     "ghi",
     "write"
    ],
    [
     "dung lượng",
     "storage",
     "không gian"
    ],
    [
     "bảo trì",
     "maintenance",
     "rebuild"
    ],
    [
     "optimizer",
     "chọn sai"
    ],
    [
     "composite"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Ví von nào mô tả đúng nhất về index trong CSDL?",
   "o": [
    "Mục lục ở cuối một cuốn sách",
    "Bìa của một cuốn sách",
    "Số trang của một cuốn sách",
    "Lời nói đầu của cuốn sách"
   ],
   "a": 0,
   "e": "Index giúp tra cứu để đến thẳng dữ liệu cần tìm thay vì duyệt từng trang."
  },
  {
   "q": "Nhược điểm chính của index là gì?",
   "o": [
    "Làm chậm mọi câu SELECT",
    "Làm chậm INSERT/UPDATE/DELETE và tốn dung lượng",
    "Không thể dùng với khóa chính",
    "Chỉ dùng được cho cột kiểu số"
   ],
   "a": 1,
   "e": "Mỗi thay đổi dữ liệu đều phải cập nhật các index liên quan."
  },
  {
   "q": "Với INDEX(last_name, first_name), truy vấn nào KHÔNG tận dụng hiệu quả index này?",
   "o": [
    "WHERE last_name = 'A'",
    "WHERE last_name = 'A' AND first_name = 'B'",
    "WHERE first_name = 'B'",
    "WHERE last_name = 'A' ORDER BY first_name"
   ],
   "a": 2,
   "e": "Composite index hiệu quả khi dùng các cột đầu; chỉ lọc cột sau thì không hiệu quả."
  },
  {
   "q": "Mỗi bảng có thể có tối đa bao nhiêu clustered index?",
   "o": [
    "Hai",
    "Không giới hạn",
    "Bằng số cột của bảng",
    "Một"
   ],
   "a": 3,
   "e": "Clustered index quyết định thứ tự vật lý của dữ liệu nên chỉ có một."
  },
  {
   "q": "Non-clustered index chứa gì?",
   "o": [
    "Giá trị cột được index và con trỏ tới hàng dữ liệu",
    "Toàn bộ dữ liệu của bảng theo thứ tự vật lý",
    "Chỉ danh sách tên các bảng",
    "Chỉ thống kê về số hàng"
   ],
   "a": 0,
   "e": "Nó là cấu trúc riêng, trỏ tới hàng dữ liệu; một bảng có thể có nhiều cái."
  },
  {
   "q": "Điều gì thường tự động tạo ra unique index?",
   "o": [
    "Ràng buộc DEFAULT",
    "Khóa chính và ràng buộc UNIQUE",
    "Mệnh đề ORDER BY",
    "Lệnh EXPLAIN"
   ],
   "a": 1,
   "e": "Để thực thi tính duy nhất, DB tạo unique index cho PRIMARY KEY và UNIQUE."
  },
  {
   "q": "Loại index nào mặc định ở hầu hết RDBMS và tốt cho =, >, <, BETWEEN, LIKE 'prefix%'?",
   "o": [
    "Hash",
    "Bitmap",
    "B-Tree",
    "Full-Text"
   ],
   "a": 2,
   "e": "B-Tree cân bằng, phục vụ cả equality lẫn range."
  },
  {
   "q": "Hash index phù hợp nhất với kiểu truy vấn nào?",
   "o": [
    "Range query (BETWEEN)",
    "LIKE '%abc'",
    "ORDER BY",
    "So sánh bằng (=)"
   ],
   "a": 3,
   "e": "Hash cực nhanh cho equality nhưng không hỗ trợ range query."
  },
  {
   "q": "Bitmap index phù hợp nhất với cột nào?",
   "o": [
    "Cột cardinality thấp như giới tính hoặc trạng thái",
    "Cột email duy nhất",
    "Cột id tự tăng",
    "Cột timestamp chi tiết đến mili-giây"
   ],
   "a": 0,
   "e": "Bitmap tiết kiệm không gian cho ít giá trị phân biệt; không tốt cho cardinality cao."
  },
  {
   "q": "Covering index có ưu điểm và nhược điểm gì?",
   "o": [
    "Tiết kiệm dung lượng nhưng luôn phải đọc bảng",
    "Không cần table lookup nhưng tốn nhiều dung lượng",
    "Chỉ index một phần hàng của bảng",
    "Chỉ dùng cho tìm kiếm văn bản"
   ],
   "a": 1,
   "e": "Index chứa mọi cột query cần nên trả kết quả trực tiếp từ index."
  },
  {
   "q": "Partial index dùng để làm gì?",
   "o": [
    "Index nhiều cột cùng lúc",
    "Tạo thứ tự vật lý của bảng",
    "Chỉ index một phần của bảng theo điều kiện",
    "Index văn bản toàn phần"
   ],
   "a": 2,
   "e": "Tiết kiệm không gian, nhanh hơn nhưng chỉ áp dụng cho tập con dữ liệu."
  },
  {
   "q": "Loại index nào phục vụ tìm kiếm văn bản (text search)?",
   "o": [
    "Hash index",
    "Bitmap index",
    "Unique index",
    "Full-Text index"
   ],
   "a": 3,
   "e": "Full-Text tối ưu cho tìm kiếm văn bản nhưng tốn nhiều tài nguyên."
  },
  {
   "q": "Query Optimizer chọn execution plan dựa trên tiêu chí nào?",
   "o": [
    "Chi phí ước tính thấp nhất dựa trên thống kê dữ liệu",
    "Plan do lập trình viên viết đầu tiên",
    "Plan dùng nhiều index nhất",
    "Plan có ít bảng nhất"
   ],
   "a": 0,
   "e": "Optimizer cost-based so sánh các plan bằng thống kê và chọn chi phí thấp nhất."
  },
  {
   "q": "Điều kiện nào sau đây là SARGable?",
   "o": [
    "WHERE YEAR(registration_date) = 2023",
    "WHERE registration_date >= '2023-01-01'",
    "WHERE MONTH(registration_date) = 1",
    "WHERE DATE_FORMAT(registration_date,'%Y') = '2023'"
   ],
   "a": 1,
   "e": "Dùng so sánh trực tiếp trên cột cho phép dùng index; hàm bọc cột thì không."
  },
  {
   "q": "Vì sao YEAR(registration_date) = 2023 không dùng được index trên registration_date?",
   "o": [
    "Vì YEAR là từ khóa bị cấm trong WHERE",
    "Vì cột kiểu DATE không thể có index",
    "Hàm phải được tính cho mọi hàng trước khi so sánh",
    "Vì kết quả của hàm luôn là NULL"
   ],
   "a": 2,
   "e": "Index sắp xếp theo giá trị gốc, không phải giá trị sau khi áp hàm."
  },
  {
   "q": "Phát biểu nào về SELECT * là đúng khi tối ưu?",
   "o": [
    "Luôn nhanh hơn vì không cần liệt kê cột",
    "Giúp index covering hoạt động tốt hơn",
    "Bắt buộc khi dùng JOIN",
    "Nên tránh, chỉ chọn cột cần thiết để giảm dữ liệu truyền tải"
   ],
   "a": 3,
   "e": "Chọn thừa cột tăng I/O và có thể làm mất cơ hội dùng covering index."
  },
  {
   "q": "Công cụ cốt lõi để xem DB có dùng index hay full table scan không là gì?",
   "o": [
    "EXPLAIN (EXPLAIN PLAN)",
    "SELECT COUNT(*)",
    "TRUNCATE",
    "GRANT"
   ],
   "a": 0,
   "e": "EXPLAIN hiển thị execution plan mà DB đã chọn."
  },
  {
   "q": "Theo tài liệu, khi subquery trả về tập lớn thì nên ưu tiên gì?",
   "o": [
    "IN thay vì EXISTS",
    "EXISTS thay vì IN",
    "Luôn dùng UNION",
    "Luôn dùng SELECT *"
   ],
   "a": 1,
   "e": "EXISTS thường hiệu quả hơn khi subquery trả về tập lớn vì dừng sớm; optimizer hiện đại nhiều khi cho plan tương đương."
  },
  {
   "q": "Batch operations trong tối ưu SQL nghĩa là gì?",
   "o": [
    "Chia một INSERT thành nhiều bảng",
    "Chạy mỗi lệnh trong một kết nối riêng",
    "Nhóm nhiều INSERT/UPDATE vào một transaction",
    "Tắt mọi index trước khi ghi"
   ],
   "a": 2,
   "e": "Gom nhiều thao tác ghi vào một transaction giảm overhead mỗi lệnh."
  },
  {
   "q": "Chức năng của EXPLAIN ANALYZE là gì?",
   "o": [
    "Chỉ hiển thị plan ước tính mà không chạy",
    "Tự động tạo index còn thiếu",
    "Xóa cache của truy vấn",
    "Thực thi truy vấn và hiển thị plan cùng thời gian thực tế"
   ],
   "a": 3,
   "e": "ANALYZE chạy thật câu lệnh để cung cấp số đo thực tế."
  },
  {
   "q": "Lệnh ANALYZE (PostgreSQL) hoặc ANALYZE TABLE (MySQL) làm gì?",
   "o": [
    "Cập nhật thống kê dữ liệu cho optimizer",
    "Xóa các index không dùng",
    "Sắp xếp lại dữ liệu vật lý trong bảng",
    "Sao lưu bảng"
   ],
   "a": 0,
   "e": "Thống kê mới giúp optimizer ước tính chi phí chính xác hơn."
  },
  {
   "q": "Dấu hiệu nào cho thấy cần thêm index?",
   "o": [
    "Bảng chỉ có vài hàng",
    "Full table scan trên cột thường dùng trong WHERE/JOIN/ORDER BY",
    "Truy vấn chỉ có SELECT 1",
    "Bảng không có khóa ngoại"
   ],
   "a": 1,
   "e": "Table scan trên cột lọc/join thường là dấu hiệu thiếu index."
  },
  {
   "q": "Slow query log dùng để làm gì?",
   "o": [
    "Tự động sửa các truy vấn chậm",
    "Chặn các truy vấn chạy quá 1 giây",
    "Ghi lại các truy vấn chạy chậm để phân tích",
    "Tăng tốc ghi log của ứng dụng"
   ],
   "a": 2,
   "e": "Bật log giúp xác định query nào cần tối ưu."
  },
  {
   "q": "Partitioning trong tối ưu large dataset là gì?",
   "o": [
    "Gộp nhiều bảng nhỏ thành một bảng",
    "Sao chép bảng sang server khác",
    "Tạo index trên mọi cột",
    "Chia bảng lớn thành các phần nhỏ hơn theo một key"
   ],
   "a": 3,
   "e": "Ví dụ chia theo ngày hoặc khu vực; truy vấn có thể chỉ quét partition liên quan."
  },
  {
   "q": "Materialized view khác view thường ở điểm nào (theo mục đích dùng trong tài liệu)?",
   "o": [
    "Là view tính trước kết quả cho truy vấn phức tạp, tốn kém",
    "Không bao giờ chứa dữ liệu",
    "Luôn tự động cập nhật theo thời gian thực mà không tốn chi phí",
    "Chỉ dùng để phân quyền"
   ],
   "a": 0,
   "e": "Kết quả được tính trước nên truy vấn aggregate nặng chạy nhanh hơn."
  },
  {
   "q": "Ảnh hưởng chính của ORDER BY trên tập dữ liệu lớn là gì?",
   "o": [
    "Không ảnh hưởng đến hiệu năng",
    "DB phải sắp xếp toàn bộ kết quả nên rất tốn kém",
    "Luôn được tối ưu tự động bằng cách bỏ qua",
    "Chỉ ảnh hưởng đến bộ nhớ của client"
   ],
   "a": 1,
   "e": "Sort lớn tốn CPU/bộ nhớ; index trên cột sắp xếp giúp dữ liệu có sẵn thứ tự."
  },
  {
   "q": "Cách nào giúp ORDER BY nhanh hơn?",
   "o": [
    "Thêm DISTINCT vào mọi truy vấn",
    "Sắp xếp dữ liệu ở ứng dụng thay vì DB trên mọi trường hợp",
    "Tạo index trên cột sắp xếp và kết hợp LIMIT",
    "Tăng OFFSET lên cao"
   ],
   "a": 2,
   "e": "Index cho sẵn thứ tự; LIMIT cắt bớt kết quả cần sắp xếp."
  },
  {
   "q": "Nên đánh index cho những cột nào để tối ưu JOIN?",
   "o": [
    "Chỉ các cột kiểu TEXT",
    "Chỉ các cột không dùng trong truy vấn",
    "Chỉ cột có giá trị NULL",
    "Các cột join, thường là foreign key"
   ],
   "a": 3,
   "e": "Index trên cột join giúp tìm hàng khớp nhanh."
  },
  {
   "q": "INNER JOIN khác LEFT JOIN ở điểm nào?",
   "o": [
    "INNER JOIN chỉ trả hàng khớp ở cả hai bảng, LEFT JOIN giữ mọi hàng bảng trái",
    "INNER JOIN trả mọi hàng của cả hai bảng",
    "LEFT JOIN chỉ trả hàng khớp",
    "LEFT JOIN không bao giờ trả NULL"
   ],
   "a": 0,
   "e": "Khi không khớp, cột bảng phải của LEFT JOIN là NULL."
  },
  {
   "q": "Truy vấn nào lấy tất cả users, kể cả người chưa có order?",
   "o": [
    "SELECT u.name, o.order_id FROM users u INNER JOIN orders o ON u.id = o.user_id",
    "SELECT u.name, o.order_id FROM users u LEFT JOIN orders o ON u.id = o.user_id",
    "SELECT u.name FROM orders o INNER JOIN users u ON u.id = o.user_id",
    "SELECT u.name, o.order_id FROM users u CROSS JOIN orders o"
   ],
   "a": 1,
   "e": "LEFT JOIN từ users giữ cả người chưa có order (order_id NULL)."
  },
  {
   "q": "Vì sao index bị phân mảnh theo thời gian?",
   "o": [
    "Do SELECT làm thay đổi cấu trúc index",
    "Do kiểu dữ liệu của cột bị đổi tự động",
    "Do các thao tác INSERT/UPDATE/DELETE làm thứ tự logic và vật lý của pages không còn khớp",
    "Do DB tự xóa index không dùng"
   ],
   "a": 2,
   "e": "Ghi dữ liệu nhiều gây page split và pages bị xáo trộn."
  },
  {
   "q": "Tài liệu đề xuất rebuild index khi fragmentation vượt ngưỡng nào?",
   "o": [
    "Trên 1%",
    "Trên 5%",
    "Trên 90%",
    "Trên 30%"
   ],
   "a": 3,
   "e": "Có thể kiểm tra bằng sys.dm_db_index_physical_stats trong SQL Server."
  },
  {
   "q": "Lệnh nào rebuild index trong PostgreSQL?",
   "o": [
    "REINDEX INDEX my_index;",
    "ALTER INDEX my_index ON my_table REBUILD;",
    "OPTIMIZE TABLE my_table;",
    "ANALYZE my_index;"
   ],
   "a": 0,
   "e": "ALTER INDEX ... REBUILD là của SQL Server, OPTIMIZE TABLE của MySQL."
  },
  {
   "q": "Tùy chọn nào của SQL Server giúp rebuild index mà không khóa bảng?",
   "o": [
    "WITH (FILLFACTOR = 0)",
    "WITH (ONLINE = ON)",
    "WITH (NOLOCK)",
    "WITH (REINDEX)"
   ],
   "a": 1,
   "e": "ONLINE = ON cho phép rebuild trong khi bảng vẫn truy cập được (tùy edition)."
  },
  {
   "q": "Page là gì trong database?",
   "o": [
    "Một hàng dữ liệu đơn lẻ",
    "Một bảng hoàn chỉnh",
    "Đơn vị lưu trữ và I/O cơ bản có kích thước cố định",
    "Một transaction"
   ],
   "a": 2,
   "e": "DB đọc/ghi theo đơn vị page, không theo từng row riêng lẻ."
  },
  {
   "q": "Kích thước page mặc định của MySQL InnoDB là bao nhiêu?",
   "o": [
    "8KB",
    "4KB",
    "64KB",
    "16KB"
   ],
   "a": 3,
   "e": "SQL Server và PostgreSQL dùng 8KB; InnoDB dùng 16KB."
  },
  {
   "q": "External fragmentation là gì?",
   "o": [
    "Thứ tự logic của các pages không khớp thứ tự vật lý trên đĩa",
    "Page không được lấp đầy, có nhiều khoảng trống",
    "Bảng có quá nhiều cột",
    "Index có quá nhiều giá trị NULL"
   ],
   "a": 0,
   "e": "Còn internal fragmentation là page nhiều chỗ trống."
  },
  {
   "q": "Fill factor dùng để làm gì?",
   "o": [
    "Giới hạn số hàng của bảng",
    "Dự trữ không gian trống trong page cho các insert sau này",
    "Tăng độ chọn lọc của index",
    "Chọn kiểu dữ liệu cho cột"
   ],
   "a": 1,
   "e": "Giúp giảm page split khi chèn thêm dữ liệu."
  },
  {
   "q": "Page split xảy ra khi nào?",
   "o": [
    "Khi bảng bị xóa",
    "Khi tạo khóa ngoại",
    "Khi một page đầy và phải tách thành 2 pages",
    "Khi chạy EXPLAIN"
   ],
   "a": 2,
   "e": "Page split gây phân mảnh nên cần theo dõi."
  },
  {
   "q": "Công thức tính index selectivity là gì?",
   "o": [
    "Tổng số hàng chia số giá trị duy nhất",
    "Số hàng NULL chia số cột",
    "Số index chia số bảng",
    "Số giá trị duy nhất chia tổng số hàng"
   ],
   "a": 3,
   "e": "Selectivity gần 1 nghĩa là cột gần như duy nhất."
  },
  {
   "q": "Bảng users 1.000.000 hàng, cột gender có 2 giá trị. Selectivity xấp xỉ bao nhiêu và index hiệu quả không?",
   "o": [
    "0,000002, index thường không hiệu quả",
    "1,0, index rất hiệu quả",
    "0,5, index rất hiệu quả",
    "2, index rất hiệu quả"
   ],
   "a": 0,
   "e": "Selectivity = 2/1.000.000, quá thấp nên optimizer có thể chọn full table scan."
  },
  {
   "q": "Cột nào có selectivity cao nhất và phù hợp tạo index đơn?",
   "o": [
    "gender",
    "email (mỗi người một giá trị)",
    "is_active",
    "country_code của hệ thống chỉ có vài nước"
   ],
   "a": 1,
   "e": "Selectivity cao nghĩa là nhiều giá trị duy nhất, thu hẹp kết quả còn rất ít hàng."
  },
  {
   "q": "Yếu tố nào KHÔNG nằm trong cách optimizer chọn index theo tài liệu?",
   "o": [
    "Thống kê dữ liệu",
    "Độ chọn lọc của index",
    "Tên của index theo thứ tự bảng chữ cái",
    "Chi phí ước tính"
   ],
   "a": 2,
   "e": "Optimizer dựa vào thống kê, selectivity, chi phí và cấu trúc query, không phải tên."
  },
  {
   "q": "Table lookup (bookmark lookup) là gì?",
   "o": [
    "Tra cứu tên bảng trong catalog",
    "Tìm kiếm văn bản trong bảng",
    "Khóa bảng để ghi",
    "Đọc thêm bảng để lấy các cột không có trong index"
   ],
   "a": 3,
   "e": "Sau khi tìm thấy con trỏ trong index, DB có thể phải đọc bảng; covering index tránh được bước này."
  },
  {
   "q": "Hệ quả nào là nhược điểm của việc có quá nhiều index?",
   "o": [
    "Optimizer có thể mất nhiều thời gian hơn hoặc chọn sai index",
    "Truy vấn SELECT luôn chậm hơn",
    "Không thể tạo thêm khóa chính",
    "Dữ liệu bị mất khi COMMIT"
   ],
   "a": 0,
   "e": "Nhiều index tương tự có thể làm optimizer bối rối, cộng với ghi chậm và tốn dung lượng."
  },
  {
   "q": "Khi các cột thường được truy vấn cùng nhau, nên ưu tiên gì?",
   "o": [
    "Nhiều single-column index trên từng cột",
    "Một composite index thay vì nhiều single-column index riêng lẻ",
    "Một hash index trên mỗi cột",
    "Không tạo index"
   ],
   "a": 1,
   "e": "Composite index phục vụ truy vấn đa điều kiện và ít chi phí ghi hơn nhiều index đơn."
  },
  {
   "q": "Phương pháp phân trang nào được khuyến nghị cho hiệu suất tốt hơn trên dữ liệu lớn?",
   "o": [
    "OFFSET rất lớn",
    "Tải toàn bộ dữ liệu rồi cắt ở ứng dụng",
    "Keyset (cursor-based) pagination",
    "ORDER BY RANDOM()"
   ],
   "a": 2,
   "e": "OFFSET lớn phải bỏ qua nhiều hàng; keyset dựa vào điều kiện trên khóa."
  },
  {
   "q": "Một API mất hơn 5 giây, bước đầu tiên theo phương pháp có hệ thống là gì?",
   "o": [
    "Thêm index vào mọi cột",
    "Tăng kích thước thread pool lên tối đa",
    "Viết lại toàn bộ API",
    "Profiling và monitoring (APM, log theo request ID, Actuator)"
   ],
   "a": 3,
   "e": "Phải đo trước để xác định đúng bottleneck rồi mới tối ưu."
  },
  {
   "q": "Cách khắc phục N+1 query với JPA/Hibernate là gì?",
   "o": [
    "Dùng JOIN FETCH để lấy dữ liệu liên quan trong một truy vấn",
    "Gọi findAll() nhiều lần",
    "Thêm Thread.sleep giữa các truy vấn",
    "Xóa quan hệ giữa các entity"
   ],
   "a": 0,
   "e": "JOIN FETCH nạp quan hệ cùng truy vấn chính, tránh N truy vấn con."
  }
 ]
};
