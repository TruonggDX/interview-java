window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t41"] = {
 "essays": [
  {
   "q": "Bloom Filter là gì? Các đặc điểm chính?",
   "a": "Bloom Filter là cấu trúc dữ liệu xác suất dùng để kiểm tra một phần tử có THỂ có trong tập hợp hay không. Rất tiết kiệm bộ nhớ, lookup O(k) với k là số hàm băm. Có thể trả về false positive (nói 'có thể có' dù thực tế không có) nhưng KHÔNG bao giờ false negative; và không thể xóa phần tử (trừ biến thể Counting Bloom Filter).",
   "kw": [
    [
     "xác suất",
     "probabilistic"
    ],
    [
     "false positive",
     "dương tính giả"
    ],
    [
     "false negative",
     "không bao giờ"
    ],
    [
     "tiết kiệm",
     "space",
     "bộ nhớ"
    ],
    [
     "không thể xóa",
     "xóa"
    ]
   ]
  },
  {
   "q": "Mô tả cách Bloom Filter thêm và kiểm tra một phần tử.",
   "a": "Khởi tạo bit array kích thước m toàn 0 và k hàm băm. Thêm phần tử: áp k hàm băm, set các bit tại k index đó thành 1. Kiểm tra: áp k hàm băm; nếu mọi bit tương ứng đều là 1 thì 'có thể có', nếu có ít nhất một bit là 0 thì 'chắc chắn không có'.",
   "kw": [
    [
     "bit array",
     "mảng bit"
    ],
    [
     "k hash",
     "k hàm",
     "hash function"
    ],
    [
     "set",
     "bit = 1",
     "thành 1"
    ],
    [
     "chắc chắn không",
     "có thể có"
    ]
   ]
  },
  {
   "q": "Vì sao Bloom Filter có false positive nhưng không có false negative?",
   "a": "Các phần tử khác nhau có thể cùng set các bit trùng nhau, nên với phần tử chưa thêm, tất cả k bit đều có thể đã bị phần tử khác bật thành 1 (false positive, như ví dụ 'grape'). Nhưng một phần tử đã thêm luôn có k bit của nó bằng 1 và bit không bao giờ bị tắt, nên kiểm tra luôn thấy toàn 1 (không có false negative).",
   "kw": [
    [
     "trùng",
     "va chạm",
     "chồng",
     "bit",
     "collision"
    ],
    [
     "false positive",
     "grape"
    ],
    [
     "không bao giờ",
     "bit bật",
     "không bị tắt",
     "luôn bằng 1",
     "luôn là 1"
    ],
    [
     "đã thêm",
     "đã add"
    ]
   ]
  },
  {
   "q": "Use case điển hình: kiểm tra username đã tồn tại trong hệ thống 100 triệu - 1 tỷ users bằng Bloom Filter?",
   "a": "Khi user đăng ký thì thêm username vào Bloom Filter (memory hoặc Redis). Khi có đăng ký mới: nếu Bloom Filter nói 'chắc chắn không có' thì username khả dụng, không cần query DB; nếu 'có thể có' thì query DB xác nhận vì có thể là false positive. Với false positive rate 1%, chỉ khoảng 1% request vô ích cần xuống DB nên giảm mạnh tải DB.",
   "kw": [
    [
     "chắc chắn không",
     "không có"
    ],
    [
     "có thể có",
     "query db",
     "truy vấn"
    ],
    [
     "false positive"
    ],
    [
     "giảm",
     "tải",
     "db"
    ]
   ]
  },
  {
   "q": "Công thức tính kích thước Bloom Filter (m, k)? Ví dụ với 100 triệu phần tử, p = 1%?",
   "a": "m = -(n * ln p) / (ln 2)^2 bit và k = (m/n) * ln 2, với n là số phần tử dự kiến, p là tỉ lệ false positive mong muốn. Với n = 100 triệu, p = 0.01: m ≈ 958,5 triệu bit (khoảng 115 MB) và k ≈ 7 hàm băm.",
   "kw": [
    [
     "m",
     "bit"
    ],
    [
     "ln",
     "ln(2)",
     "ln 2"
    ],
    [
     "k",
     "hash"
    ],
    [
     "115",
     "958"
    ],
    [
     "false positive",
     "p"
    ]
   ]
  },
  {
   "q": "Ưu điểm, nhược điểm của Bloom Filter và các biến thể (Counting, Scalable, Cuckoo)?",
   "a": "Ưu: cực kỳ tiết kiệm bộ nhớ, lookup O(k) nhanh, không có false negative. Nhược: có false positive, không xóa được, không liệt kê được phần tử. Biến thể: Counting Bloom Filter dùng counter thay bit để hỗ trợ xóa (tốn bộ nhớ hơn); Scalable Bloom Filter tự mở rộng khi vượt số phần tử dự kiến; Cuckoo Filter hỗ trợ xóa và thường false positive thấp hơn.",
   "kw": [
    [
     "counting"
    ],
    [
     "scalable"
    ],
    [
     "cuckoo"
    ],
    [
     "xóa"
    ],
    [
     "false positive"
    ]
   ]
  },
  {
   "q": "Kể các use case khác của Bloom Filter ngoài kiểm tra user tồn tại.",
   "a": "Web crawler (URL đã crawl chưa), CDN/cache (kiểm tra nhanh tài nguyên có trong cache trước khi query), tối ưu truy vấn DB (tránh đọc các row không tồn tại), lọc spam (email có trong blacklist), hệ thống phân tán (key có tồn tại trên node không trước khi gửi request).",
   "kw": [
    [
     "crawler",
     "url"
    ],
    [
     "cache",
     "cdn"
    ],
    [
     "spam",
     "blacklist"
    ],
    [
     "database",
     "db",
     "row"
    ]
   ]
  },
  {
   "q": "Trie (Prefix Tree) là gì và dùng để làm gì?",
   "a": "Trie là cây lưu trữ tập chuỗi, trong đó mỗi node đại diện một ký tự, đường đi từ root đến một node tạo thành một prefix, và các node được đánh dấu (isEndOfWord) là từ hoàn chỉnh. Phù hợp cho thao tác theo prefix: autocomplete, spell checker, IP routing (longest prefix match), T9 predictive text.",
   "kw": [
    [
     "ký tự",
     "character",
     "node"
    ],
    [
     "prefix",
     "tiền tố"
    ],
    [
     "isendofword",
     "đánh dấu",
     "từ hoàn chỉnh"
    ],
    [
     "autocomplete",
     "spell",
     "ip routing",
     "t9"
    ]
   ]
  },
  {
   "q": "Trình bày các thao tác insert, search, startsWith của Trie và độ phức tạp.",
   "a": "insert: đi từ root, với mỗi ký tự dùng computeIfAbsent để tạo node con nếu chưa có, cuối từ đặt isEndOfWord = true. search: đi theo ký tự, trả về true chỉ khi node cuối tồn tại và isEndOfWord = true. startsWith: chỉ cần đi hết prefix mà không null. Insert/Search O(m) với m là độ dài từ; space O(ALPHABET_SIZE × N × M).",
   "kw": [
    [
     "insert"
    ],
    [
     "search",
     "startswith"
    ],
    [
     "isendofword"
    ],
    [
     "o(m)"
    ],
    [
     "space",
     "alphabet"
    ]
   ]
  },
  {
   "q": "Skip List là gì? Ưu điểm và ứng dụng?",
   "a": "Skip List là cấu trúc dữ liệu xác suất dạng linked list nhiều tầng: tầng dưới cùng chứa mọi phần tử đã sắp xếp, các tầng trên là 'express lanes' chứa tập con để nhảy nhanh. Search, insert, delete đều O(log n) (kỳ vọng), đơn giản hơn các cây cân bằng AVL/Red-Black. Redis dùng Skip List cho Sorted Set; phù hợp với dữ liệu sắp xếp cần truy cập đồng thời (vd ConcurrentSkipListMap).",
   "kw": [
    [
     "nhiều tầng",
     "multi-level",
     "level",
     "express"
    ],
    [
     "o(log n)"
    ],
    [
     "redis",
     "sorted set"
    ],
    [
     "cây",
     "tree",
     "avl",
     "red-black"
    ],
    [
     "xác suất",
     "ngẫu nhiên",
     "probabilistic"
    ]
   ]
  },
  {
   "q": "So sánh Trie với HashSet khi lưu tập từ điển, và so sánh Skip List với cây cân bằng.",
   "a": "HashSet tra từ chính xác O(độ dài từ) trung bình nhưng không hỗ trợ tìm theo prefix hiệu quả; Trie hỗ trợ prefix, autocomplete, đồng thời chia sẻ tiền tố chung nhưng tốn nhiều bộ nhớ cho node/con trỏ. Skip List và cây cân bằng đều O(log n) cho search/insert/delete; Skip List đơn giản hơn để cài đặt và dễ làm đồng thời, nhưng dựa vào xác suất nên O(log n) là kỳ vọng và tốn thêm con trỏ nhiều tầng.",
   "kw": [
    [
     "prefix"
    ],
    [
     "hashset"
    ],
    [
     "trie"
    ],
    [
     "skip list"
    ],
    [
     "o(log n)"
    ],
    [
     "đơn giản",
     "simpler",
     "dễ"
    ]
   ]
  },
  {
   "q": "Counting Bloom Filter giải quyết hạn chế nào của Bloom Filter và đánh đổi là gì?",
   "a": "Bloom Filter thường không xóa được vì một bit có thể do nhiều phần tử chung nhau, tắt bit sẽ gây false negative. Counting Bloom Filter thay mỗi bit bằng một counter: thêm thì tăng counter, xóa thì giảm counter, bit coi như bật khi counter > 0. Đánh đổi là tốn nhiều bộ nhớ hơn (mỗi ô vài bit thay vì 1 bit).",
   "kw": [
    [
     "counter",
     "bộ đếm"
    ],
    [
     "xóa",
     "delete"
    ],
    [
     "bit",
     "chung"
    ],
    [
     "tốn",
     "bộ nhớ",
     "nhiều hơn"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Bloom Filter trả lời 'chắc chắn không có' nghĩa là?",
   "o": [
    "Có thể là false negative",
    "Phần tử đó chắc chắn chưa được thêm",
    "Phần tử có nhưng bị xóa",
    "Xác suất 99% là không có"
   ],
   "a": 1,
   "e": "Chỉ cần một bit bằng 0 thì phần tử chắc chắn chưa được add; Bloom Filter không có false negative."
  },
  {
   "q": "Bloom Filter trả lời 'có thể có' nghĩa là?",
   "o": [
    "Chắc chắn đã được thêm",
    "Chắc chắn chưa được thêm",
    "Bloom Filter bị đầy",
    "Có thể đã thêm, hoặc là false positive"
   ],
   "a": 3,
   "e": "Các bit có thể do các phần tử khác set trùng."
  },
  {
   "q": "Bloom Filter KHÔNG hỗ trợ điều gì sau đây?",
   "o": [
    "Xóa một phần tử đã thêm",
    "Thêm phần tử",
    "Kiểm tra sự tồn tại",
    "Lookup trong O(k)"
   ],
   "a": 0,
   "e": "Tắt các bit có thể ảnh hưởng phần tử khác; cần Counting Bloom Filter nếu muốn xóa."
  },
  {
   "q": "Độ phức tạp thời gian lookup của Bloom Filter với k hàm băm là?",
   "o": [
    "O(n)",
    "O(log n)",
    "O(k) (coi như hằng số)",
    "O(m)"
   ],
   "a": 2,
   "e": "Chỉ cần tính k hash và kiểm tra k bit."
  },
  {
   "q": "Đọc ví dụ: bit array m=10, thêm apple (bit 2,5,8) và banana (bit 3,5,7). Kiểm tra \"grape\" có hash (2,5,7). Kết quả?",
   "o": [
    "Chắc chắn có",
    "Chắc chắn không có",
    "'Có thể có' nhưng thực tế không có - false positive",
    "Lỗi vì bit 5 bị dùng chung"
   ],
   "a": 2,
   "e": "Cả ba bit 2,5,7 đều đã bị apple/banana set nên trả lời sai."
  },
  {
   "q": "Với cùng ví dụ, kiểm tra \"orange\" có h1 = 1 và bit[1] = 0. Kết quả?",
   "o": [
    "Chắc chắn không có",
    "Có thể có",
    "False positive",
    "Chưa xác định cần kiểm tra thêm"
   ],
   "a": 0,
   "e": "Bất kỳ bit nào là 0 thì phần tử chắc chắn chưa được thêm."
  },
  {
   "q": "Sau khi thêm apple (2,5,8) và banana (3,5,7) vào bit array m=10, mảng bit là gì?",
   "o": [
    "[0,0,1,0,0,1,0,0,1,0]",
    "[0,0,1,1,0,2,0,1,1,0]",
    "[0,1,1,1,0,1,0,1,1,1]",
    "[0,0,1,1,0,1,0,1,1,0]"
   ],
   "a": 3,
   "e": "Bit 5 được set hai lần nhưng vẫn là 1 (không đếm)."
  },
  {
   "q": "Trong thiết kế kiểm tra username đã tồn tại bằng Bloom Filter, khi filter nói 'có thể có' thì làm gì?",
   "o": [
    "Từ chối đăng ký ngay",
    "Query database để xác nhận",
    "Cho phép đăng ký ngay",
    "Thêm username vào filter lần nữa"
   ],
   "a": 1,
   "e": "Có thể là false positive nên cần DB xác nhận."
  },
  {
   "q": "Lợi ích chính của Bloom Filter trong bài toán kiểm tra user tồn tại là?",
   "o": [
    "Đảm bảo chính xác 100% mà không cần DB",
    "Giảm mạnh số query DB (chỉ query với kết quả 'có thể có')",
    "Cho phép xóa user nhanh",
    "Sắp xếp user theo tên"
   ],
   "a": 1,
   "e": "Với p = 1% chỉ ~1% các request chưa tồn tại phải xuống DB."
  },
  {
   "q": "Với n = 100 triệu phần tử, p = 1%, Bloom Filter cần khoảng bao nhiêu bit và hàm băm?",
   "o": [
    "Khoảng 100 triệu bit và k = 1",
    "Khoảng 10 tỉ bit và k = 20",
    "Khoảng 1 triệu bit và k = 3",
    "Khoảng 958 triệu bit (~115 MB) và k ≈ 7"
   ],
   "a": 3,
   "e": "m = -n ln p / (ln2)^2 ≈ 9,585 n bit; k = (m/n) ln 2 ≈ 6,6 -> 7."
  },
  {
   "q": "Công thức số hàm băm tối ưu k của Bloom Filter là?",
   "o": [
    "k = (m/n) × ln 2",
    "k = m × n",
    "k = -n × ln p",
    "k = ln 2 / m"
   ],
   "a": 0,
   "e": "Với m/n bit mỗi phần tử, k tối ưu ≈ 0,693 × (m/n)."
  },
  {
   "q": "Nếu số phần tử thực tế thêm vào vượt xa n dự kiến thì điều gì xảy ra?",
   "o": [
    "Tỉ lệ false negative tăng",
    "Filter tự xóa phần tử cũ",
    "Tỉ lệ false positive tăng lên vì nhiều bit bị bật",
    "Ném ngoại lệ"
   ],
   "a": 2,
   "e": "Scalable Bloom Filter ra đời để giải quyết việc này."
  },
  {
   "q": "Đọc code Guava: BloomFilter.create(Funnels.stringFunnel(Charset.defaultCharset()), 100_000_000, 0.01). Hai tham số cuối cùng là gì?",
   "o": [
    "Số bit và số hàm băm",
    "Kích thước bộ nhớ và số thread",
    "Số phần tử dự kiến và tỉ lệ false positive mong muốn",
    "Số phần tử tối đa và số lần retry"
   ],
   "a": 2,
   "e": "Guava tự tính m và k từ expectedInsertions và fpp."
  },
  {
   "q": "Sau checker.addUser(\"john_doe\"), kết quả mightExist(\"john_doe\") luôn là?",
   "o": [
    "true (không có false negative)",
    "false",
    "true hoặc false ngẫu nhiên",
    "Phụ thuộc kích thước filter"
   ],
   "a": 0,
   "e": "Phần tử đã thêm luôn có các bit bằng 1."
  },
  {
   "q": "Counting Bloom Filter khác Bloom Filter thường ở điểm nào?",
   "o": [
    "Không có false positive",
    "Dùng ít bộ nhớ hơn",
    "Chỉ lưu số",
    "Dùng mảng counter thay bit, cho phép xóa nhưng tốn bộ nhớ hơn"
   ],
   "a": 3,
   "e": "Mỗi ô là counter nên tăng/giảm khi thêm/xóa."
  },
  {
   "q": "Scalable Bloom Filter giải quyết vấn đề gì?",
   "o": [
    "Hỗ trợ xóa phần tử",
    "Tự động mở rộng khi số phần tử vượt dự kiến để giữ tỉ lệ false positive",
    "Loại bỏ hoàn toàn false positive",
    "Sắp xếp phần tử"
   ],
   "a": 1,
   "e": "Nó thêm các filter con khi filter hiện tại đầy."
  },
  {
   "q": "Cuckoo Filter có ưu điểm gì so với Bloom Filter thường?",
   "o": [
    "Không bao giờ có false positive",
    "Hỗ trợ xóa và (thường) false positive thấp hơn",
    "Liệt kê được các phần tử",
    "Luôn dùng ít bit hơn"
   ],
   "a": 1,
   "e": "Theo tài liệu: giải quyết vấn đề không xóa được, false positive thấp hơn."
  },
  {
   "q": "Cấu trúc dữ liệu nào phù hợp nhất cho autocomplete?",
   "o": [
    "Bloom Filter",
    "Skip List",
    "Stack",
    "Trie"
   ],
   "a": 3,
   "e": "Trie truy vấn nhanh theo prefix."
  },
  {
   "q": "Trong Trie của tài liệu, mỗi node có cấu trúc gì?",
   "o": [
    "Map<Character, TrieNode> children và cờ isEndOfWord",
    "Một mảng 26 phần tử int",
    "Chỉ giá trị char",
    "Một List<String>"
   ],
   "a": 0,
   "e": "children lưu các node con theo ký tự, isEndOfWord đánh dấu từ hoàn chỉnh."
  },
  {
   "q": "Sau khi insert(\"apple\"), search(\"app\") và startsWith(\"app\") lần lượt trả về?",
   "o": [
    "true và true",
    "true và false",
    "false và true",
    "false và false"
   ],
   "a": 2,
   "e": "\"app\" chỉ là prefix, node cuối chưa isEndOfWord; nhưng đi hết prefix được nên startsWith true."
  },
  {
   "q": "Sau insert(\"app\") và insert(\"apple\"), search(\"app\") trả về?",
   "o": [
    "false",
    "null",
    "true",
    "Ném ngoại lệ"
   ],
   "a": 2,
   "e": "Node 'p' thứ hai của \"app\" có isEndOfWord = true."
  },
  {
   "q": "search(\"apt\") trên Trie chỉ chứa \"apple\" trả về?",
   "o": [
    "false",
    "true",
    "Ném NullPointerException",
    "null"
   ],
   "a": 0,
   "e": "searchNode trả về null ở ký tự t vì không có child nên search trả false."
  },
  {
   "q": "Độ phức tạp của insert và search trong Trie với từ dài m là?",
   "o": [
    "O(1)",
    "O(N) với N là số từ",
    "O(m²)",
    "O(m)"
   ],
   "a": 3,
   "e": "Thao tác chỉ đi theo m ký tự, không phụ thuộc số từ trong trie."
  },
  {
   "q": "Điều gì đúng với space complexity của Trie?",
   "o": [
    "Luôn O(1)",
    "Có thể lớn: O(ALPHABET_SIZE × N × M) với N từ và độ dài trung bình M",
    "Luôn O(N)",
    "Luôn nhỏ hơn HashSet"
   ],
   "a": 1,
   "e": "Mỗi ký tự cần node và con trỏ; chia sẻ prefix giúp tiết kiệm nhưng vẫn có thể tốn nhiều."
  },
  {
   "q": "Tại sao code dùng computeIfAbsent(ch, c -> new TrieNode()) trong insert?",
   "o": [
    "Để xóa node cũ",
    "Tạo node con nếu chưa có và trả về node con (đã có hoặc mới tạo) để tiếp tục đi xuống",
    "Để đếm số node",
    "Để sắp xếp ký tự"
   ],
   "a": 1,
   "e": "Một lệnh vừa kiểm tra vừa tạo nên code ngắn gọn."
  },
  {
   "q": "Ứng dụng nào sau đây KHÔNG phải use case điển hình của Trie?",
   "o": [
    "Spell checker",
    "IP routing (longest prefix match)",
    "T9 predictive text",
    "Kiểm tra email trong blacklist"
   ],
   "a": 3,
   "e": "Bloom Filter phù hợp hơn cho blacklist bộ nhớ nhỏ; Trie dùng cho các bài toán prefix."
  },
  {
   "q": "Skip List là gì?",
   "o": [
    "Linked list nhiều tầng, tầng dưới chứa mọi phần tử, tầng trên là 'express lane' chứa tập con",
    "Cây nhị phân cân bằng",
    "Bảng băm với chaining",
    "Mảng động đã sắp xếp"
   ],
   "a": 0,
   "e": "Các tầng trên giúp bỏ qua nhiều phần tử."
  },
  {
   "q": "Độ phức tạp search/insert/delete của Skip List (kỳ vọng) là?",
   "o": [
    "O(1)",
    "O(n)",
    "O(log n)",
    "O(n log n)"
   ],
   "a": 2,
   "e": "Tương đương cây cân bằng nhưng dựa trên xác suất."
  },
  {
   "q": "Hệ thống nào dùng Skip List để cài đặt Sorted Set?",
   "o": [
    "MySQL InnoDB",
    "Kafka",
    "Redis",
    "Elasticsearch"
   ],
   "a": 2,
   "e": "Redis ZSET dùng skip list kết hợp hash table."
  },
  {
   "q": "Ưu điểm của Skip List so với Balanced Trees (AVL, Red-Black)?",
   "o": [
    "Đơn giản hơn để cài đặt, hiệu suất tương đương",
    "Luôn nhanh hơn O(1)",
    "Không cần sắp xếp",
    "Dùng ít bộ nhớ hơn mọi trường hợp"
   ],
   "a": 0,
   "e": "Tài liệu nêu rõ: đơn giản, hiệu suất tương đương, dễ implement."
  },
  {
   "q": "Tại sao Skip List thường được dùng cho các hệ thống sắp xếp cần truy cập đồng thời?",
   "o": [
    "Vì nó là thread-safe mặc định",
    "Vì không cần sắp xếp dữ liệu",
    "Vì dùng ít bộ nhớ nhất",
    "Chèn/xóa chỉ sửa vài con trỏ, ít khóa hơn"
   ],
   "a": 3,
   "e": "Cây cân bằng cần xoay ảnh hưởng nhiều node; Skip List chỉ sửa vài con trỏ (vd ConcurrentSkipListMap)."
  },
  {
   "q": "Nếu cần cấu trúc kiểm tra membership với bộ nhớ cực thấp, chấp nhận false positive, thì chọn?",
   "o": [
    "Trie",
    "Bloom Filter",
    "Skip List",
    "TreeSet"
   ],
   "a": 1,
   "e": "Bloom Filter dùng bit array nhỏ gọn hơn nhiều so với lưu cả tập."
  },
  {
   "q": "Nếu cần tìm tất cả từ có chung prefix với một chuỗi, cấu trúc nào hiệu quả nhất trong ba cấu trúc của chủ đề?",
   "o": [
    "Bloom Filter",
    "Trie",
    "Skip List theo hash",
    "Bloom Filter nhiều tầng"
   ],
   "a": 1,
   "e": "Trie đi theo prefix rồi duyệt cây con; Bloom Filter không liệt kê được phần tử."
  },
  {
   "q": "Bloom Filter có thể liệt kê (list) các phần tử đã thêm không?",
   "o": [
    "Có, theo thứ tự thêm",
    "Có, nhưng chậm",
    "Chỉ khi k = 1",
    "Không, vì chỉ lưu các bit đã băm"
   ],
   "a": 3,
   "e": "Phần tử gốc không được lưu nên không thể liệt kê."
  },
  {
   "q": "Điểm khác chính giữa Bloom Filter và HashSet là?",
   "o": [
    "Bloom Filter tiết kiệm bộ nhớ hơn nhiều nhưng cho phép false positive và không xóa/liệt kê được",
    "Bloom Filter chính xác tuyệt đối còn HashSet thì không",
    "HashSet không hỗ trợ lookup O(1)",
    "Bloom Filter hỗ trợ sắp xếp"
   ],
   "a": 0,
   "e": "HashSet lưu thực sự các phần tử nên chính xác nhưng tốn bộ nhớ."
  },
  {
   "q": "Trong ví dụ use case username, tại sao có thể lưu Bloom Filter trong Redis?",
   "o": [
    "Vì Redis tự xóa false positive",
    "Vì Redis không cần bộ nhớ",
    "Để nhiều instance ứng dụng chia sẻ chung một filter",
    "Vì Bloom Filter chỉ chạy trên Redis"
   ],
   "a": 2,
   "e": "Tài liệu: lưu filter trong memory hoặc Redis."
  },
  {
   "q": "Bloom Filter dùng m = 10 bit và k = 3 hàm băm. Nếu mọi bit đều bằng 1 thì kết quả kiểm tra bất kỳ phần tử nào là?",
   "o": [
    "\"Chắc chắn không có\"",
    "Ném ngoại lệ",
    "\"Có thể có\" (false positive nếu phần tử chưa thêm)",
    "Luôn chính xác"
   ],
   "a": 2,
   "e": "Filter đã bão hòa nên mọi truy vấn đều dương tính."
  },
  {
   "q": "Phát biểu nào SAI về Bloom Filter?",
   "o": [
    "Nó có thể có false negative khi số phần tử lớn",
    "Có thể có false positive",
    "Lookup O(k)",
    "Tiết kiệm bộ nhớ"
   ],
   "a": 0,
   "e": "Bloom Filter không bao giờ có false negative (nếu không xóa bit)."
  },
  {
   "q": "Insert \"cat\", \"car\", \"dog\" vào Trie. Số node (không tính root) tối thiểu là?",
   "o": [
    "9 node",
    "3 node",
    "5 node",
    "7 node (c,a,t,r,d,o,g)"
   ],
   "a": 3,
   "e": "cat và car chia sẻ prefix \"ca\" nên chỉ 4 node (c,a,t,r); dog thêm 3 node."
  },
  {
   "q": "startsWith(\"ca\") trên Trie chứa \"cat\", \"car\" trả về?",
   "o": [
    "false",
    "true",
    "null",
    "Ném ngoại lệ"
   ],
   "a": 1,
   "e": "searchNode(\"ca\") khác null nên có từ bắt đầu bằng prefix này."
  },
  {
   "q": "Skip List có tầng dưới cùng chứa gì?",
   "o": [
    "Chỉ phần tử lớn nhất",
    "Tất cả các phần tử (đã sắp xếp)",
    "Chỉ các phần tử ngẫu nhiên",
    "Các con trỏ rỗng"
   ],
   "a": 1,
   "e": "Các tầng trên chỉ chứa tập con làm đường nhanh."
  }
 ]
};
