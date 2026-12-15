window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t40"] = {
 "essays": [
  {
   "q": "Để dùng một custom class làm key trong HashMap cần override những phương thức nào và vì sao?",
   "a": "Cần override cả equals() và hashCode(). hashCode() xác định bucket, equals() so sánh nội dung để xác định hai key có là một hay không. Hợp đồng: nếu a.equals(b) thì a.hashCode() == b.hashCode(). Thiếu một trong hai, hai object 'giống nhau' có thể rơi vào bucket khác nhau hoặc không bị coi là cùng key nên HashMap hoạt động sai.",
   "kw": [
    [
     "equals"
    ],
    [
     "hashcode"
    ],
    [
     "bucket"
    ],
    [
     "hợp đồng",
     "contract",
     "cùng hashcode",
     "bằng nhau"
    ]
   ]
  },
  {
   "q": "Viết hashCode() và equals() chuẩn cho class Person(name, age). Output của ví dụ put hai Person bằng nhau?",
   "a": "hashCode dùng Objects.hash(name, age); equals kiểm tra this == obj, null/getClass khác thì false, rồi so sánh name.equals(other.name) && age == other.age. Với map.put(p1,\"Developer\"), map.put(p2,\"Engineer\") (p2 equals p1) thì giá trị bị ghi đè: size = 2 (cùng với p3) và map.get(p1) = \"Engineer\". Time O(1) trung bình.",
   "kw": [
    [
     "objects.hash",
     "hash(name"
    ],
    [
     "getclass",
     "instanceof",
     "null"
    ],
    [
     "ghi đè",
     "overwrite",
     "replace",
     "engineer"
    ],
    [
     "size",
     "2"
    ]
   ]
  },
  {
   "q": "Điều gì xảy ra nếu override equals() mà không override hashCode() (hoặc ngược lại) khi dùng làm key HashMap/HashSet?",
   "a": "Hai object bằng nhau theo equals nhưng có hashCode khác nhau (mặc định theo địa chỉ) thường rơi vào bucket khác nhau, nên map.get(new Person(...)) trả về null, HashSet chứa trùng. Ngược lại, nếu chỉ override hashCode thì mọi key đều coi là khác nhau vì equals mặc định so sánh tham chiếu. Nên luôn override cả hai thống nhất trên cùng tập field.",
   "kw": [
    [
     "bucket",
     "hashcode khác"
    ],
    [
     "null",
     "trùng",
     "duplicate",
     "không tìm thấy"
    ],
    [
     "equals mặc định",
     "tham chiếu",
     "reference",
     "object"
    ],
    [
     "cả hai",
     "đồng thời"
    ]
   ]
  },
  {
   "q": "Vì sao key của HashMap nên là immutable? Điều gì xảy ra nếu thay đổi field tham gia hashCode sau khi put?",
   "a": "Nếu field tham gia hashCode/equals bị đổi sau khi put, hashCode mới trỏ tới bucket khác nên get() không tìm thấy entry (entry vẫn nằm ở bucket cũ) - gây rò rỉ bộ nhớ và hành vi khó đoán. Vì vậy nên dùng key bất biến như String, Integer, hoặc class có field final.",
   "kw": [
    [
     "immutable",
     "bất biến",
     "final"
    ],
    [
     "hashcode"
    ],
    [
     "bucket"
    ],
    [
     "không tìm thấy",
     "null",
     "get",
     "memory leak",
     "rò rỉ"
    ]
   ]
  },
  {
   "q": "Sắp xếp LinkedHashMap theo value: cách làm bằng Stream và vì sao kết quả phải là LinkedHashMap?",
   "a": "Lấy entrySet().stream().sorted(Map.Entry.comparingByValue()) rồi collect(Collectors.toMap(getKey, getValue, (e1,e2)->e1, LinkedHashMap::new)). Cần LinkedHashMap vì nó duy trì thứ tự chèn, còn HashMap không bảo đảm thứ tự nên sẽ mất kết quả đã sắp xếp. Time O(n log n), space O(n). Giảm dần dùng comparingByValue().reversed() (cần type witness) hoặc Comparator.reverseOrder().",
   "kw": [
    [
     "entryset",
     "stream"
    ],
    [
     "comparingbyvalue",
     "sorted"
    ],
    [
     "linkedhashmap",
     "thứ tự chèn",
     "insertion order"
    ],
    [
     "merge",
     "tomap"
    ],
    [
     "o(n log n)"
    ]
   ]
  },
  {
   "q": "Tìm các phần tử trùng lặp trong mảng bằng HashSet: ý tưởng và độ phức tạp?",
   "a": "Dùng hai Set: seen và duplicates. Với mỗi phần tử, nếu seen.add(num) trả về false (đã tồn tại) thì thêm vào duplicates. Cuối cùng chuyển duplicates thành List. Time O(n), space O(n). Dùng Set cho duplicates để mỗi giá trị trùng chỉ xuất hiện một lần dù lặp nhiều lần.",
   "kw": [
    [
     "hashset",
     "set"
    ],
    [
     "add",
     "trả về false"
    ],
    [
     "duplicates",
     "trùng"
    ],
    [
     "o(n)"
    ]
   ]
  },
  {
   "q": "Intersection of Two Arrays: hai phiên bản (unique và có duplicates) khác nhau thế nào?",
   "a": "Phiên bản unique: đưa nums1 vào HashSet, duyệt nums2 và thêm các phần tử có trong set1 vào set kết quả (vd [1,2,2,1] ∩ [2,2] = [2]). Phiên bản có duplicates: đếm tần suất nums1 bằng HashMap, duyệt nums2, nếu count > 0 thì thêm vào kết quả và giảm count (ra [2,2]). Cả hai O(n+m) time.",
   "kw": [
    [
     "hashset",
     "set"
    ],
    [
     "hashmap",
     "đếm",
     "tần suất",
     "count",
     "frequency"
    ],
    [
     "unique",
     "duy nhất"
    ],
    [
     "duplicates",
     "trùng"
    ],
    [
     "o(n + m)",
     "o(n+m)"
    ]
   ]
  },
  {
   "q": "Group Anagrams: ý tưởng dùng HashMap và độ phức tạp? Có cách khác tạo key không?",
   "a": "Với mỗi chuỗi, sắp xếp các ký tự để tạo key (anagram có cùng key), map key -> List các chuỗi gốc, kết quả là map.values(). Time O(n * k log k) với k là độ dài chuỗi dài nhất, space O(n*k). Có thể dùng key là mảng đếm 26 ký tự để giảm xuống O(n*k).",
   "kw": [
    [
     "sort",
     "sắp xếp"
    ],
    [
     "key"
    ],
    [
     "hashmap",
     "map"
    ],
    [
     "o(n * k log k)",
     "k log k"
    ],
    [
     "đếm",
     "count"
    ]
   ]
  },
  {
   "q": "LRU Cache là gì? Vì sao cần HashMap kết hợp Doubly Linked List để get/put O(1)?",
   "a": "LRU (Least Recently Used) cache loại bỏ phần tử ít được dùng gần đây nhất khi đầy. HashMap cho phép tra cứu node theo key trong O(1); Doubly Linked List giữ thứ tự sử dụng (đầu = mới dùng, cuối = ít dùng nhất) và cho phép xóa/chèn một node đã biết trong O(1). get và put đều đưa node lên đầu; put khi vượt capacity thì xóa node ở cuối và xóa key khỏi map.",
   "kw": [
    [
     "least recently used",
     "ít được sử dụng",
     "lru"
    ],
    [
     "hashmap"
    ],
    [
     "doubly linked list",
     "danh sách liên kết đôi"
    ],
    [
     "o(1)"
    ],
    [
     "capacity",
     "loại bỏ",
     "evict",
     "xóa"
    ]
   ]
  },
  {
   "q": "Trong LRU Cache, vì sao dùng dummy head/tail và vì sao Node phải lưu cả key?",
   "a": "Dummy head và tail giúp thao tác thêm/xóa node luôn có prev/next hợp lệ, không cần kiểm tra null ở biên. Node lưu key để khi loại node cuối (LRU) có thể gọi map.remove(lru.key) và đồng bộ map với list. Space O(capacity).",
   "kw": [
    [
     "dummy"
    ],
    [
     "null",
     "biên"
    ],
    [
     "key"
    ],
    [
     "map.remove",
     "đồng bộ",
     "xóa khỏi map"
    ]
   ]
  },
  {
   "q": "Làm thế nào cài LRU Cache nhanh bằng thư viện Java có sẵn?",
   "a": "Dùng LinkedHashMap với constructor (capacity, loadFactor, accessOrder = true) và override removeEldestEntry(Map.Entry) trả về size() > capacity. accessOrder=true làm mỗi lần get/put đưa entry lên cuối (mới dùng nhất), phần tử cũ nhất bị xóa tự động. Không thread-safe nên cần đồng bộ hóa nếu dùng đa luồng.",
   "kw": [
    [
     "linkedhashmap"
    ],
    [
     "accessorder",
     "access order",
     "true"
    ],
    [
     "removeeldestentry"
    ],
    [
     "thread",
     "đồng bộ",
     "synchronized"
    ]
   ]
  },
  {
   "q": "Độ phức tạp của HashMap.get/put và những yếu tố ảnh hưởng, liên hệ với các bài toán trong chủ đề?",
   "a": "Trung bình O(1) nhờ băm key vào bucket; tệ nhất O(n) (hoặc O(log n) khi bucket treo thành cây từ Java 8) nếu nhiều key va chạm do hashCode kém. Vì vậy hashCode tốt phân phối đều là quan trọng; các bài như Find Duplicates, Intersection, LRU đều dựa vào O(1) trung bình này để đạt O(n) tổng.",
   "kw": [
    [
     "o(1)"
    ],
    [
     "hashcode",
     "va chạm",
     "collision"
    ],
    [
     "bucket"
    ],
    [
     "o(n)",
     "o(log n)",
     "tệ nhất"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Hợp đồng đúng giữa equals() và hashCode() là?",
   "o": [
    "Nếu a.hashCode() == b.hashCode() thì a.equals(b) phải true",
    "Nếu a.equals(b) thì a.hashCode() phải bằng b.hashCode()",
    "Nếu a.equals(b) thì hashCode phải khác nhau",
    "hashCode không liên quan equals"
   ],
   "a": 1,
   "e": "Chiều ngược lại không bắt buộc: hai object khác nhau có thể trùng hashCode (collision)."
  },
  {
   "q": "Đọc code Person (hashCode dùng Objects.hash(name, age), equals so sánh name và age). Chạy: map.put(p1,\"Developer\"); map.put(p2,\"Engineer\"); map.put(p3,\"Designer\"); với p1, p2 là (\"John\",25), p3 là (\"Jane\",30). map.size() và map.get(p1)?",
   "o": [
    "3 và \"Developer\"",
    "2 và \"Developer\"",
    "3 và \"Engineer\"",
    "2 và \"Engineer\""
   ],
   "a": 3,
   "e": "p2 equals p1 và cùng hashCode nên ghi đè giá trị của p1; còn lại 2 entry."
  },
  {
   "q": "Nếu class Person chỉ override equals() mà không override hashCode(), và p1, p2 bằng nhau theo equals. map.put(p1,\"A\"); map.put(p2,\"B\"); thường cho map.size() là?",
   "o": [
    "2 (thường), vì hashCode mặc định khác nhau nên rơi vào bucket khác",
    "1 chắc chắn",
    "0",
    "Ném ngoại lệ"
   ],
   "a": 0,
   "e": "HashMap băm trước rồi mới equals; hashCode khác nên (thường) không so sánh equals."
  },
  {
   "q": "Nếu class Person chỉ override hashCode() (theo field) mà dùng equals() mặc định của Object thì HashSet chứa hai Person bằng nội dung sẽ?",
   "o": [
    "Coi là một phần tử (size = 1)",
    "Ném ngoại lệ",
    "Coi chúng là hai phần tử khác nhau (size = 2)",
    "Không cho thêm"
   ],
   "a": 2,
   "e": "Cùng bucket nhưng equals mặc định so sánh tham chiếu nên khác nhau."
  },
  {
   "q": "Trong equals của Person, kiểm tra getClass() != obj.getClass() nhằm mục đích?",
   "o": [
    "Tăng tốc hashCode",
    "Tránh gọi hashCode",
    "Đảm bảo hai object cùng kiểu thực sự trước khi ép kiểu và so sánh",
    "Cho phép so sánh Person với String"
   ],
   "a": 2,
   "e": "Cũng cần kiểm tra null và this == obj để tối ưu và an toàn."
  },
  {
   "q": "Điều gì xảy ra nếu thay đổi age của một Person (age nằm trong hashCode) sau khi đã làm key trong HashMap?",
   "o": [
    "map.get(person) có thể trả về null vì hashCode đổi nên tìm sai bucket",
    "Map tự động rehash lại entry",
    "Map ném ConcurrentModificationException",
    "Giá trị trong map bị xóa"
   ],
   "a": 0,
   "e": "Entry vẫn nằm ở bucket cũ; nên dùng key immutable."
  },
  {
   "q": "Time complexity trung bình của HashMap.get/put với hashCode tốt là?",
   "o": [
    "O(log n)",
    "O(n)",
    "O(n log n)",
    "O(1)"
   ],
   "a": 3,
   "e": "Băm trực tiếp tới bucket; tệ nhất O(n) hoặc O(log n) khi nhiều va chạm."
  },
  {
   "q": "Objects.hash(name, age) có đặc điểm nào?",
   "o": [
    "Ném NullPointerException nếu name null",
    "Kết hợp hash của nhiều field, xử lý được null (coi hash của null là 0)",
    "Chỉ nhận đúng hai tham số",
    "Luôn trả về hash duy nhất"
   ],
   "a": 1,
   "e": "Nó gọi Arrays.hashCode(Object[]); lưu ý equals trong ví dụ gọi name.equals nên vẫn NPE nếu name null."
  },
  {
   "q": "Sắp xếp {apple=3, banana=1, cherry=2} (LinkedHashMap) tăng dần theo value bằng sortByValue trong tài liệu cho kết quả?",
   "o": [
    "{apple=3, cherry=2, banana=1}",
    "{banana=1, cherry=2, apple=3}",
    "{apple=3, banana=1, cherry=2}",
    "{banana=1, apple=3, cherry=2}"
   ],
   "a": 1,
   "e": "sorted(comparingByValue()) tăng dần rồi collect vào LinkedHashMap giữ thứ tự đó."
  },
  {
   "q": "Vì sao collector trong sortByValue dùng LinkedHashMap::new?",
   "o": [
    "Để tăng tốc truy cập",
    "Vì Collectors.toMap chỉ chấp nhận LinkedHashMap",
    "Để cho phép key null",
    "Để giữ thứ tự các entry theo đúng thứ tự sorted của stream"
   ],
   "a": 3,
   "e": "HashMap không bảo đảm thứ tự nên kết quả sắp xếp sẽ bị mất."
  },
  {
   "q": "Tham số (e1, e2) -> e1 trong Collectors.toMap(...) dùng để làm gì?",
   "o": [
    "Merge function xử lý khi hai entry có cùng key (giữ giá trị cũ); bắt buộc khi cần chọn map factory",
    "Comparator so sánh value",
    "Hàm filter các entry",
    "Hàm đổi tên key"
   ],
   "a": 0,
   "e": "Overload 4 tham số cần merge function để truyền supplier LinkedHashMap::new."
  },
  {
   "q": "Độ phức tạp thời gian của sortByValue là?",
   "o": [
    "O(n)",
    "O(1)",
    "O(n log n) do sắp xếp",
    "O(n²)"
   ],
   "a": 2,
   "e": "Bước sorted dominating; thu thập vào map O(n)."
  },
  {
   "q": "Để sắp xếp giảm dần theo value dùng Map.Entry.<String,Integer>comparingByValue().reversed() — vì sao cần <String,Integer>?",
   "o": [
    "Vì comparingByValue chỉ chạy với String",
    "Để tránh NullPointerException",
    "Do suy luận kiểu của Java không áp dụng được khi gọi chuỗi .reversed() trên generic method, nên cần type witness",
    "Để chuyển thành LinkedHashMap"
   ],
   "a": 2,
   "e": "Không có target typing cho biểu thức trung gian, nếu thiếu có thể lỗi biên dịch; thay thế dùng Collections.reverseOrder()."
  },
  {
   "q": "Đoạn code findDuplicates([1,2,2,3,3,3]) cho kết quả?",
   "o": [
    "[2, 3] (mỗi giá trị trùng chỉ một lần)",
    "[2, 3, 3]",
    "[1, 2, 3]",
    "[2, 2, 3, 3, 3]"
   ],
   "a": 0,
   "e": "duplicates là một HashSet nên 3 chỉ xuất hiện một lần dù trùng hai lần."
  },
  {
   "q": "Trong findDuplicates, seen.add(num) trả về giá trị nào khi num đã có trong seen?",
   "o": [
    "true",
    "null",
    "Ném ngoại lệ",
    "false"
   ],
   "a": 3,
   "e": "Set.add trả về false nếu phần tử đã tồn tại."
  },
  {
   "q": "Độ phức tạp của findDuplicates bằng HashSet là?",
   "o": [
    "Time O(n²), space O(1)",
    "Time O(n), space O(n)",
    "Time O(n log n), space O(1)",
    "Time O(n), space O(1)"
   ],
   "a": 1,
   "e": "Một lượt duyệt, hai Set lưu tối đa n phần tử."
  },
  {
   "q": "intersection([1,2,2,1],[2,2]) (phiên bản unique) trả về?",
   "o": [
    "[2, 2]",
    "[2]",
    "[1, 2]",
    "[1]"
   ],
   "a": 1,
   "e": "Set kết quả loại trùng, chỉ còn 2."
  },
  {
   "q": "intersectionWithDuplicates([1,2,2,1],[2,2]) trả về?",
   "o": [
    "[2]",
    "[1, 2, 2]",
    "[1, 1, 2, 2]",
    "[2, 2]"
   ],
   "a": 3,
   "e": "count(2) trong nums1 = 2 nên cả hai số 2 trong nums2 đều khớp và giảm count về 0."
  },
  {
   "q": "intersectionWithDuplicates([4,9,5],[9,4,9,8,4]) trả về?",
   "o": [
    "[9, 4]",
    "[9, 4, 9, 4]",
    "[4, 9]",
    "[9, 4, 8]"
   ],
   "a": 0,
   "e": "Mỗi số của nums1 chỉ có count 1: 9 khớp, 4 khớp; các lần lặp sau count đã 0."
  },
  {
   "q": "Space complexity cho phiên bản unique (HashSet cho nums1 và result) tối đa là?",
   "o": [
    "O(1)",
    "O(log n)",
    "O(n + m) trong trường hợp xấu",
    "O(n²)"
   ],
   "a": 2,
   "e": "set1 chứa tới n phần tử khác nhau; có thể tối ưu bằng cách đưa mảng ngắn hơn vào set."
  },
  {
   "q": "groupAnagrams([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]) nhóm theo key nào cho \"eat\"?",
   "o": [
    "\"eat\" nguyên gốc",
    "\"3\" (độ dài)",
    "\"aet\" (các ký tự sắp xếp)",
    "\"tea\""
   ],
   "a": 2,
   "e": "Mọi anagram của eat đều có key sắp xếp là aet."
  },
  {
   "q": "Số nhóm tạo ra khi groupAnagrams chạy với [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"] là?",
   "o": [
    "3 nhóm: [eat,tea,ate], [tan,nat], [bat]",
    "2 nhóm",
    "4 nhóm",
    "6 nhóm"
   ],
   "a": 0,
   "e": "Ba key khác nhau: aet, ant, abt."
  },
  {
   "q": "Time complexity của groupAnagrams (key là chuỗi đã sort) là?",
   "o": [
    "O(n)",
    "O(n log n)",
    "O(k)",
    "O(n * k log k)"
   ],
   "a": 3,
   "e": "Sắp xếp mỗi chuỗi dài k tốn k log k, cho n chuỗi."
  },
  {
   "q": "Cách tạo key khác giúp groupAnagrams nhanh hơn O(n*k) cho chữ thường a-z?",
   "o": [
    "Dùng hashCode của chuỗi gốc",
    "Dùng mảng đếm 26 tần suất ký tự (chuyển thành chuỗi/list) làm key",
    "Dùng độ dài chuỗi",
    "Dùng ký tự đầu tiên"
   ],
   "a": 1,
   "e": "Đếm O(k) mỗi chuỗi thay vì sort O(k log k)."
  },
  {
   "q": "Trong LRU Cache, vì sao dùng Doubly Linked List thay vì Singly Linked List?",
   "o": [
    "Để tiết kiệm bộ nhớ",
    "Để xóa một node bất kỳ trong O(1) nhờ có con trỏ prev",
    "Để sắp xếp theo key",
    "Để duyệt hai chiều khi in"
   ],
   "a": 1,
   "e": "Xóa node cần sửa next của node trước nên phải có prev."
  },
  {
   "q": "Đọc code: LRUCache(2); put(1,1); put(2,2); get(1); put(3,3); get(2). Kết quả get(1) và get(2) lần lượt?",
   "o": [
    "1 và 2",
    "-1 và 2",
    "-1 và -1",
    "1 và -1"
   ],
   "a": 3,
   "e": "get(1) làm 1 thành mới nhất; put(3,3) đầy nên loại key 2 (LRU)."
  },
  {
   "q": "Với LRUCache(2): put(1,1); put(2,2); put(1,10); put(3,3); get(1); get(2). Kết quả hai get?",
   "o": [
    "10 và -1",
    "1 và -1",
    "10 và 2",
    "-1 và 10"
   ],
   "a": 0,
   "e": "put(1,10) cập nhật và đưa 1 lên đầu; put(3,3) loại key 2."
  },
  {
   "q": "Với LRUCache(1): put(1,1); put(2,2); get(1)?",
   "o": [
    "1",
    "2",
    "-1",
    "Ném ngoại lệ"
   ],
   "a": 2,
   "e": "Dung lượng 1 nên put(2,2) loại key 1."
  },
  {
   "q": "Time complexity của get() và put() trong LRUCache của tài liệu?",
   "o": [
    "O(log n) vì dùng cây",
    "O(n) vì duyệt list",
    "O(1) cho cả hai",
    "O(capacity) vì dời phần tử"
   ],
   "a": 2,
   "e": "Map tìm node O(1), thao tác trên Doubly Linked List O(1)."
  },
  {
   "q": "Trong put() của LRUCache, khi vượt capacity code xóa node nào?",
   "o": [
    "tail.prev - node ít được dùng gần đây nhất",
    "head.next - node mới nhất",
    "Node ngẫu nhiên",
    "Node có key nhỏ nhất"
   ],
   "a": 0,
   "e": "Mô hình: đầu = mới dùng, cuối = ít dùng nhất."
  },
  {
   "q": "Vì sao khi loại LRU cần gọi map.remove(lru.key) (không chỉ removeNode)?",
   "o": [
    "Vì removeNode không hoạt động",
    "Để giảm capacity",
    "Không cần thiết",
    "Nếu không, map vẫn giữ tham chiếu tới node đã bị gỡ và còn báo là tồn tại"
   ],
   "a": 3,
   "e": "Phải giữ map và list nhất quán; Node nên lưu key để thực hiện việc này."
  },
  {
   "q": "Cách cài đặt LRU ngắn gọn trong Java dùng lớp nào?",
   "o": [
    "TreeMap với comparator",
    "LinkedHashMap với accessOrder = true và override removeEldestEntry",
    "ConcurrentHashMap",
    "PriorityQueue"
   ],
   "a": 1,
   "e": "LinkedHashMap có thể giữ thứ tự truy cập và tự loại phần tử cũ nhất."
  },
  {
   "q": "Space complexity của LRUCache có capacity C là?",
   "o": [
    "O(1)",
    "O(C)",
    "O(C²)",
    "O(log C)"
   ],
   "a": 1,
   "e": "Map và list chứa tối đa C phần tử."
  },
  {
   "q": "Vấn đề khi dùng LRUCache (HashMap + linked list tự cài) trong môi trường đa luồng?",
   "o": [
    "Luôn thread-safe vì HashMap",
    "Chỉ lỗi khi capacity lớn hơn 1000",
    "Không có vấn đề vì O(1)",
    "Không thread-safe; cần đồng bộ hóa (synchronized/lock) cho get và put"
   ],
   "a": 3,
   "e": "get cũng thay đổi cấu trúc (moveToHead) nên cả đọc cũng cần khóa."
  },
  {
   "q": "Trong Java 8+, khi nhiều key va chạm vào cùng một bucket, HashMap xử lý thế nào để giảm worst case?",
   "o": [
    "Chuyển danh sách liên kết trong bucket thành cây đỏ-đen (treeify) khi đủ lớn, cho O(log n)",
    "Tăng số bucket gấp đôi mỗi lần",
    "Từ chối thêm key",
    "Chuyển sang dùng mảng sắp xếp"
   ],
   "a": 0,
   "e": "Treeify xảy ra khi bucket có từ 8 phần tử trở lên và bảng đủ lớn (>= 64)."
  },
  {
   "q": "HashMap<Person,String> với Person KHÔNG override equals/hashCode: map.put(new Person(\"John\",25),\"A\"); System.out.println(map.get(new Person(\"John\",25))); in ra?",
   "o": [
    "A",
    "Ném NullPointerException",
    "null",
    "John"
   ],
   "a": 2,
   "e": "Hai object khác tham chiếu, hashCode/equals mặc định khác nhau nên tra cứu không thấy."
  },
  {
   "q": "Trong ví dụ Person, map.put(p3,\"Designer\") với p3 = (\"Jane\",30) có ghi đè entry của p1 không?",
   "o": [
    "Có, vì cùng class Person",
    "Có, vì cùng hashCode luôn",
    "Không, vì p3 khác name và age nên là key khác",
    "Ném ngoại lệ"
   ],
   "a": 2,
   "e": "Key được xác định bằng equals (và hashCode), p3 khác p1 nên là entry riêng."
  },
  {
   "q": "Với HashSet<Integer> seen: seen.add(5) lần thứ hai trả về?",
   "o": [
    "false",
    "true",
    "Ném IllegalStateException",
    "null"
   ],
   "a": 0,
   "e": "Set không chứa phần tử trùng; add trả false nếu đã tồn tại."
  },
  {
   "q": "Với groupAnagrams, thứ tự các nhóm trong kết quả (map.values() của HashMap) như thế nào?",
   "o": [
    "Luôn theo thứ tự chèn",
    "Luôn theo thứ tự alphabet của key",
    "Luôn theo kích thước nhóm giảm dần",
    "Không được bảo đảm, phụ thuộc bucket của key"
   ],
   "a": 3,
   "e": "HashMap không giữ thứ tự; dùng LinkedHashMap hoặc sắp xếp nếu cần thứ tự cố định."
  },
  {
   "q": "Trong groupAnagrams, câu lệnh map.putIfAbsent(key, new ArrayList<>()); map.get(key).add(str); có thể viết gọn bằng?",
   "o": [
    "map.getOrDefault(key, null).add(str)",
    "map.computeIfAbsent(key, k -> new ArrayList<>()).add(str)",
    "map.merge(key, str)",
    "map.add(key, str)"
   ],
   "a": 1,
   "e": "computeIfAbsent tạo list nếu chưa có và trả về list để add, tránh tạo ArrayList thừa."
  }
 ]
};
