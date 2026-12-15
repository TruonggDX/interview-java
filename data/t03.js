window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t03"] = {
 "essays": [
  {
   "q": "So sánh ArrayList, LinkedList và Vector.",
   "a": "ArrayList là mảng động: get O(1), thêm/xóa ở giữa/đầu O(n) do dịch chuyển, thêm cuối O(1) amortized, không đồng bộ. LinkedList là danh sách liên kết đôi: get O(n), thêm/xóa ở đầu/cuối O(1), không đồng bộ. Vector là mảng động đồng bộ (synchronized) nên thread-safe nhưng chậm, được coi là legacy. Dùng ArrayList cho hầu hết trường hợp; cần thread-safe thì Collections.synchronizedList hoặc CopyOnWriteArrayList.",
   "kw": [
    [
     "arraylist"
    ],
    [
     "linkedlist",
     "danh sách liên kết"
    ],
    [
     "vector"
    ],
    [
     "o(1)",
     "o(n)"
    ],
    [
     "synchronized",
     "đồng bộ",
     "thread-safe"
    ],
    [
     "legacy"
    ]
   ]
  },
  {
   "q": "Set hoạt động như thế nào và đảm bảo tính duy nhất ra sao?",
   "a": "Set là tập hợp phần tử không trùng lặp. HashSet dùng HashMap bên dưới: phần tử là key, value là một dummy object (PRESENT). Khi add, tính hashCode() để chọn bucket, nếu bucket có phần tử thì dùng equals() so sánh; nếu equals trả về true thì coi là trùng và không thêm.",
   "kw": [
    [
     "hashmap",
     "map"
    ],
    [
     "key"
    ],
    [
     "dummy",
     "present",
     "giả"
    ],
    [
     "hashcode"
    ],
    [
     "equals"
    ],
    [
     "bucket"
    ]
   ]
  },
  {
   "q": "Có thể thêm hai instance mới có cùng thuộc tính vào Set không?",
   "a": "Tùy việc có override equals() và hashCode() hay không. Mặc định (Object) equals so sánh địa chỉ (==) nên hai object new Student(1,\"alex\") khác nhau và Set thêm cả hai. Nếu override equals (so sánh id, name) và hashCode (Objects.hash(id,name)) nhất quán thì phần tử thứ hai bị coi là trùng và không thêm.",
   "kw": [
    [
     "override"
    ],
    [
     "equals"
    ],
    [
     "hashcode"
    ],
    [
     "mặc định",
     "==",
     "địa chỉ",
     "tham chiếu"
    ],
    [
     "objects.hash",
     "nhất quán"
    ]
   ]
  },
  {
   "q": "Map là gì? Hash collision là gì và HashMap xử lý thế nào?",
   "a": "Map lưu cặp key-value, key duy nhất. Hash collision xảy ra khi nhiều key khác nhau cho cùng bucket. HashMap dùng separate chaining: bucket chứa linked list; từ Java 8, khi số phần tử trong một bucket vượt ngưỡng (mặc định 8, và bảng có ít nhất 64 bucket) thì linked list chuyển thành cây đỏ-đen (Red-Black Tree), tìm kiếm O(log n) thay vì O(n).",
   "kw": [
    [
     "key-value",
     "key",
     "cặp"
    ],
    [
     "collision",
     "xung đột"
    ],
    [
     "bucket"
    ],
    [
     "linked list",
     "danh sách liên kết",
     "chaining"
    ],
    [
     "red-black",
     "đỏ-đen",
     "cây"
    ],
    [
     "8",
     "java 8"
    ]
   ]
  },
  {
   "q": "Tại sao Map không kế thừa Collection?",
   "a": "Vì cấu trúc và mục đích khác nhau: Collection quản lý nhóm phần tử riêng lẻ với add(e), còn Map quản lý cặp key-value với put(k,v) nên signature không tương thích. Tuy vậy Map vẫn thuộc Collections Framework và cho xem dữ liệu dưới dạng Collection qua keySet() (Set), values() (Collection), entrySet() (Set).",
   "kw": [
    [
     "add",
     "put"
    ],
    [
     "key-value",
     "cặp"
    ],
    [
     "signature",
     "không tương thích"
    ],
    [
     "keyset",
     "values",
     "entryset"
    ]
   ]
  },
  {
   "q": "Làm thế nào để loại bỏ phần tử trùng lặp trong một List?",
   "a": "Dùng Set làm trung gian: tạo LinkedHashSet từ List (giữ thứ tự chèn, tự loại trùng), rồi tạo List mới từ Set đó: new ArrayList<>(new LinkedHashSet<>(list)). Các phần tử phải override equals/hashCode đúng. Dùng HashSet nếu không cần giữ thứ tự.",
   "kw": [
    [
     "set",
     "linkedhashset"
    ],
    [
     "thứ tự",
     "order"
    ],
    [
     "equals",
     "hashcode"
    ],
    [
     "new arraylist",
     "list mới",
     "tạo list"
    ]
   ]
  },
  {
   "q": "Tại sao gọi là Collections Framework mà không phải library?",
   "a": "Library là tập hàm/lớp do bạn gọi và bạn kiểm soát luồng chính; framework cung cấp kiến trúc/khung sườn và gọi code của bạn (Inversion of Control). JCF được gọi là framework vì cung cấp kiến trúc thống nhất (interfaces, implementations, algorithms), có tính mở rộng (tự viết List chạy với Collections.sort) và hành vi mặc định (AbstractList, AbstractSet).",
   "kw": [
    [
     "library",
     "thư viện"
    ],
    [
     "framework"
    ],
    [
     "inversion of control",
     "ioc"
    ],
    [
     "interface"
    ],
    [
     "algorithm",
     "thuật toán"
    ],
    [
     "mở rộng",
     "extensib"
    ]
   ]
  },
  {
   "q": "Mục đích của AbstractList, AbstractSet và các lớp abstract tương tự?",
   "a": "Chúng là skeletal implementation cho các interface collection (AbstractCollection, AbstractList, AbstractSet, AbstractMap), giúp giảm công sức khi tạo collection mới. Lớp con chỉ cần implement phương thức cốt lõi, ví dụ list truy cập ngẫu nhiên chỉ cần get(int) và size(); các phương thức còn lại có triển khai mặc định. Giúp tuân thủ DRY.",
   "kw": [
    [
     "skeletal",
     "khung sườn"
    ],
    [
     "abstractlist",
     "abstractcollection",
     "abstractset"
    ],
    [
     "get",
     "size"
    ],
    [
     "mặc định",
     "default"
    ],
    [
     "dry"
    ]
   ]
  },
  {
   "q": "So sánh Iterator và ListIterator.",
   "a": "Iterator duyệt mọi Collection, chỉ đi tới và chỉ remove(). ListIterator chỉ dành cho List, duyệt hai chiều (hasPrevious/previous), có add(), set(), remove(), và nextIndex()/previousIndex(). Con trỏ của ListIterator nằm giữa hai phần tử.",
   "kw": [
    [
     "iterator"
    ],
    [
     "listiterator"
    ],
    [
     "hai chiều",
     "previous",
     "bidirectional",
     "đi lùi"
    ],
    [
     "add",
     "set"
    ],
    [
     "nextindex",
     "previousindex",
     "chỉ số"
    ]
   ]
  },
  {
   "q": "fail-fast và fail-safe iterator là gì?",
   "a": "fail-fast ném ConcurrentModificationException khi collection bị sửa cấu trúc trong lúc duyệt (không qua iterator), dựa trên modCount, chỉ là best-effort; ví dụ ArrayList, HashMap, HashSet. fail-safe không ném exception vì duyệt trên snapshot/bản sao nên có thể thấy dữ liệu cũ và tốn bộ nhớ; ví dụ CopyOnWriteArrayList (ConcurrentHashMap thì weakly consistent).",
   "kw": [
    [
     "fail-fast"
    ],
    [
     "fail-safe"
    ],
    [
     "concurrentmodificationexception"
    ],
    [
     "modcount"
    ],
    [
     "snapshot",
     "bản sao",
     "copy"
    ],
    [
     "copyonwritearraylist",
     "concurrenthashmap"
    ]
   ]
  },
  {
   "q": "So sánh HashMap, LinkedHashMap và TreeMap.",
   "a": "HashMap: bảng băm, không đảm bảo thứ tự, O(1), cho một key null. LinkedHashMap: bảng băm + danh sách liên kết đôi, giữ thứ tự chèn, hơi chậm hơn HashMap, cho một key null. TreeMap: cây đỏ-đen, key được sắp xếp (natural/Comparator), O(log n), không cho key null (trừ khi comparator xử lý), hỗ trợ range queries.",
   "kw": [
    [
     "hashmap",
     "bảng băm"
    ],
    [
     "linkedhashmap",
     "thứ tự chèn",
     "insertion"
    ],
    [
     "treemap",
     "red-black",
     "đỏ-đen"
    ],
    [
     "o(1)",
     "o(log n)"
    ],
    [
     "null"
    ],
    [
     "sắp xếp",
     "sorted"
    ]
   ]
  },
  {
   "q": "Comparable và Comparator khác nhau thế nào?",
   "a": "Comparable (java.lang) có compareTo(T), định nghĩa natural ordering trong chính class, chỉ một logic và phải sửa class; dùng Collections.sort(list). Comparator (java.util) có compare(T,T), định nghĩa bên ngoài class, có thể nhiều logic và không cần sửa class; dùng Collections.sort(list, comparator) hoặc lambda.",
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
     "java.lang",
     "java.util"
    ],
    [
     "nhiều",
     "sửa đổi",
     "không cần sửa"
    ]
   ]
  },
  {
   "q": "CopyOnWriteArrayList là gì và khi nào nên dùng?",
   "a": "Là List thread-safe theo chiến lược copy-on-write: đọc (get, iterator) không cần lock trên mảng bất biến; mỗi thao tác ghi tạo bản sao mới của mảng, sửa trên bản sao rồi thay thế (trong khối synchronized). Iterator là snapshot (fail-safe), không ném ConcurrentModificationException. Phù hợp khi đọc nhiều hơn ghi rất nhiều (ví dụ danh sách listener); nhược điểm: ghi tốn kém, dữ liệu đọc có thể cũ.",
   "kw": [
    [
     "copy-on-write",
     "sao chép khi ghi",
     "copy on write"
    ],
    [
     "thread-safe",
     "luồng"
    ],
    [
     "snapshot",
     "fail-safe"
    ],
    [
     "đọc nhiều",
     "read",
     "listener"
    ],
    [
     "ghi tốn",
     "write",
     "tốn kém",
     "bản sao"
    ]
   ]
  },
  {
   "q": "BlockingQueue là gì và khi nào dùng?",
   "a": "BlockingQueue (java.util.concurrent, kế thừa Queue) hỗ trợ thao tác chặn: put(e) đợi khi queue đầy, take() đợi khi queue rỗng; ngoài ra có offer/poll có timeout. Các cài đặt: ArrayBlockingQueue (bounded), LinkedBlockingQueue, PriorityBlockingQueue, DelayQueue, SynchronousQueue. Phù hợp mô hình Producer-Consumer, tự đồng bộ và điều tiết tốc độ (flow control).",
   "kw": [
    [
     "blockingqueue"
    ],
    [
     "put",
     "take"
    ],
    [
     "producer",
     "consumer"
    ],
    [
     "arrayblockingqueue",
     "linkedblockingqueue"
    ],
    [
     "block",
     "chặn"
    ],
    [
     "bounded",
     "flow control",
     "đồng bộ"
    ]
   ]
  },
  {
   "q": "So sánh HashSet và TreeSet.",
   "a": "HashSet dùng HashMap, không có thứ tự, O(1) cho add/remove/contains, cho một phần tử null, so sánh bằng hashCode()/equals(). TreeSet dùng TreeMap (cây đỏ-đen), sắp xếp tăng dần, O(log n), không cho null, so sánh bằng compareTo()/Comparator, có first(), last(), headSet(), tailSet(), subSet().",
   "kw": [
    [
     "hashset"
    ],
    [
     "treeset"
    ],
    [
     "o(1)",
     "o(log n)"
    ],
    [
     "sắp xếp",
     "sorted",
     "thứ tự"
    ],
    [
     "null"
    ],
    [
     "hashcode",
     "compareto",
     "comparator"
    ]
   ]
  },
  {
   "q": "Có những cách nào tạo collection không thể thay đổi (unmodifiable/immutable)?",
   "a": "Collections.unmodifiableXXX() tạo view chỉ đọc nên nếu collection gốc đổi thì view đổi theo, cho phép null. List.of/Set.of/Map.of (Java 9+) tạo immutable thật, không cho null. List.copyOf/Set.copyOf/Map.copyOf (Java 10+) tạo bản sao immutable. Ngoài ra có Guava ImmutableList/Set/Map. Sửa đổi sẽ ném UnsupportedOperationException.",
   "kw": [
    [
     "unmodifiable",
     "collections.unmodifiable"
    ],
    [
     "view"
    ],
    [
     "list.of",
     "java 9",
     "immutable"
    ],
    [
     "copyof",
     "java 10"
    ],
    [
     "unsupportedoperationexception"
    ],
    [
     "null"
    ]
   ]
  },
  {
   "q": "IdentityHashMap là gì và khác HashMap thế nào?",
   "a": "IdentityHashMap so sánh key bằng == (tham chiếu) và hash bằng System.identityHashCode(), thay vì equals()/hashCode() như HashMap. Nó dùng linear probing thay vì separate chaining. Ví dụ hai String new String(\"hello\") khác object sẽ là 2 entry. Dùng cho serialization/deep copy (theo dõi object đã xử lý, tham chiếu vòng) và object tracking; không phải general-purpose Map.",
   "kw": [
    [
     "==",
     "tham chiếu",
     "identity"
    ],
    [
     "identityhashcode"
    ],
    [
     "equals",
     "hashcode"
    ],
    [
     "linear probing"
    ],
    [
     "deep copy",
     "serialization",
     "tracking"
    ]
   ]
  },
  {
   "q": "WeakHashMap là gì và khi nào dùng?",
   "a": "WeakHashMap lưu key dưới dạng weak reference: khi key không còn strong reference nào khác thì GC thu hồi và entry tự bị xóa khỏi map. Phù hợp cho cache, metadata, canonicalization map, listener. Lưu ý chỉ key là weak, value vẫn là strong; nếu value tham chiếu ngược key thì key không bao giờ bị thu hồi (memory leak).",
   "kw": [
    [
     "weak reference",
     "weak"
    ],
    [
     "key"
    ],
    [
     "gc",
     "garbage"
    ],
    [
     "cache"
    ],
    [
     "value",
     "strong",
     "memory leak"
    ]
   ]
  },
  {
   "q": "Khác nhau giữa poll() và remove() trong Queue?",
   "a": "Cả hai lấy và xóa phần tử đầu queue. Khi queue rỗng, remove() ném NoSuchElementException còn poll() trả về null. Tương tự add() ném IllegalStateException khi đầy còn offer() trả về false; element() ném NoSuchElementException còn peek() trả về null. Nên dùng nhóm poll/offer/peek để code an toàn hơn.",
   "kw": [
    [
     "poll"
    ],
    [
     "remove"
    ],
    [
     "nosuchelementexception"
    ],
    [
     "null"
    ],
    [
     "offer",
     "peek",
     "add",
     "element"
    ]
   ]
  },
  {
   "q": "PriorityQueue là gì và hoạt động ra sao?",
   "a": "PriorityQueue là Queue sắp xếp theo độ ưu tiên (không phải FIFO), cài bằng min-heap: phần tử nhỏ nhất theo natural ordering/Comparator ở đầu. offer/poll/remove() (lấy đầu) O(log n), peek/element O(1), contains và remove(Object) O(n). Không cho null, không thread-safe (dùng PriorityBlockingQueue). Iterator không đảm bảo thứ tự ưu tiên; muốn đúng thứ tự phải poll liên tục.",
   "kw": [
    [
     "heap",
     "min-heap"
    ],
    [
     "ưu tiên",
     "priority"
    ],
    [
     "o(log n)"
    ],
    [
     "comparator",
     "natural"
    ],
    [
     "null"
    ],
    [
     "thread-safe",
     "priorityblockingqueue"
    ]
   ]
  },
  {
   "q": "Làm sao tạo max-heap bằng PriorityQueue? Ứng dụng của PriorityQueue?",
   "a": "Truyền Comparator đảo ngược: new PriorityQueue<>(Collections.reverseOrder()). Ứng dụng: task scheduling, thuật toán Dijkstra, Huffman coding, mô phỏng sự kiện theo thời gian, tìm Top K phần tử.",
   "kw": [
    [
     "reverseorder",
     "comparator"
    ],
    [
     "dijkstra"
    ],
    [
     "huffman"
    ],
    [
     "top k",
     "scheduling",
     "task"
    ]
   ]
  },
  {
   "q": "Vì sao nên override equals() và hashCode() cho phần tử của HashSet/HashMap key?",
   "a": "HashSet/HashMap dùng hashCode() để chọn bucket và equals() để so sánh trong bucket. Nếu không override, mặc định so sánh theo tham chiếu nên hai object có cùng dữ liệu vẫn bị coi là khác nhau và có thể bị lưu trùng; nếu chỉ override một trong hai thì contract bị vi phạm và tìm kiếm có thể sai.",
   "kw": [
    [
     "hashcode"
    ],
    [
     "equals"
    ],
    [
     "bucket"
    ],
    [
     "tham chiếu",
     "mặc định",
     "object"
    ],
    [
     "trùng",
     "contract"
    ]
   ]
  },
  {
   "q": "Khi nào nên chọn LinkedList thay vì ArrayList, và tại sao Vector bị xem là legacy?",
   "a": "LinkedList phù hợp khi thêm/xóa thường xuyên ở đầu/cuối (O(1)) và ít truy cập ngẫu nhiên; ArrayList tốt cho truy cập ngẫu nhiên O(1). Vector đồng bộ mọi method nên chậm hơn và đã lỗi thời; thay bằng ArrayList kết hợp Collections.synchronizedList hoặc CopyOnWriteArrayList khi cần thread-safe.",
   "kw": [
    [
     "linkedlist"
    ],
    [
     "arraylist",
     "truy cập ngẫu nhiên",
     "random"
    ],
    [
     "đầu",
     "cuối"
    ],
    [
     "vector",
     "legacy"
    ],
    [
     "synchronizedlist",
     "copyonwritearraylist",
     "thread-safe"
    ]
   ]
  },
  {
   "q": "Cho biết cơ chế modCount trong fail-fast iterator.",
   "a": "Collection có biến đếm sửa đổi modCount tăng mỗi khi thay đổi cấu trúc (add/remove). Iterator lưu giá trị expectedModCount lúc tạo; mỗi lần next()/remove() so sánh với modCount của collection, nếu khác thì ném ConcurrentModificationException. Chỉ là best-effort, không đảm bảo luôn phát hiện. Xóa an toàn khi duyệt là dùng iterator.remove().",
   "kw": [
    [
     "modcount"
    ],
    [
     "expectedmodcount",
     "so sánh",
     "giá trị"
    ],
    [
     "concurrentmodificationexception"
    ],
    [
     "best-effort",
     "best effort"
    ],
    [
     "iterator.remove",
     "remove"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Truy cập phần tử theo chỉ số get(i) có độ phức tạp thế nào ở ArrayList và LinkedList?",
   "o": [
    "ArrayList O(1), LinkedList O(n)",
    "ArrayList O(n), LinkedList O(1)",
    "Cả hai đều O(1)",
    "Cả hai đều O(log n)"
   ],
   "a": 0,
   "e": "ArrayList là mảng nên truy cập trực tiếp, LinkedList phải duyệt từ đầu hoặc cuối."
  },
  {
   "q": "Điểm khác chính giữa ArrayList và Vector là gì?",
   "o": [
    "Vector dùng danh sách liên kết còn ArrayList dùng mảng",
    "ArrayList thread-safe còn Vector thì không",
    "Vector không hỗ trợ truy cập theo chỉ số",
    "Vector đồng bộ (synchronized) còn ArrayList thì không"
   ],
   "a": 3,
   "e": "Cả hai đều là mảng động; Vector bị coi là legacy do chi phí đồng bộ."
  },
  {
   "q": "HashSet bên trong sử dụng cấu trúc nào?",
   "o": [
    "TreeMap với value là null",
    "Một mảng sắp xếp",
    "HashMap, với phần tử là key và value là object giả (PRESENT)",
    "LinkedList"
   ],
   "a": 2,
   "e": "Mọi phần tử HashSet thực chất là key trong HashMap nội bộ."
  },
  {
   "q": "Khi add một phần tử vào HashSet, thứ tự kiểm tra trùng lặp là gì?",
   "o": [
    "Chỉ dùng equals trên toàn bộ phần tử",
    "Tính hashCode để chọn bucket, sau đó dùng equals so sánh với các phần tử trong bucket",
    "Chỉ dùng hashCode, không cần equals",
    "Dùng compareTo để so sánh"
   ],
   "a": 1,
   "e": "hashCode xác định bucket, equals xác nhận trùng thật sự."
  },
  {
   "q": "Student không override equals/hashCode. Kết quả set.size() là bao nhiêu?\nSet<Student> set = new HashSet<>();\nset.add(new Student(1,\"alex\"));\nset.add(new Student(1,\"alex\"));",
   "o": [
    "1",
    "2",
    "0",
    "Ném exception"
   ],
   "a": 1,
   "e": "equals mặc định so sánh tham chiếu nên hai object khác nhau."
  },
  {
   "q": "Nếu override equals() (so sánh id, name) nhưng KHÔNG override hashCode(), điều gì thường xảy ra khi thêm hai object bằng nhau vào HashSet?",
   "o": [
    "Có thể cả hai đều được thêm vì hashCode khác nhau nên rơi vào bucket khác",
    "Luôn bị loại trùng",
    "Ném ClassCastException",
    "Chương trình không biên dịch"
   ],
   "a": 0,
   "e": "Vi phạm contract hashCode nên HashSet không so sánh equals với nhau."
  },
  {
   "q": "Hash collision trong HashMap là gì?",
   "o": [
    "Hai value giống nhau",
    "Một key bị null",
    "Map vượt quá dung lượng",
    "Hai hay nhiều key khác nhau ánh xạ vào cùng một bucket"
   ],
   "a": 3,
   "e": "Cách xử lý là separate chaining (list/tree trong bucket)."
  },
  {
   "q": "Từ Java 8, khi một bucket HashMap vượt ngưỡng mặc định thì xảy ra gì?",
   "o": [
    "Bucket bị xóa",
    "Linked list chuyển thành mảng",
    "Linked list chuyển thành Red-Black Tree khi vượt 8 phần tử",
    "Map ném exception"
   ],
   "a": 2,
   "e": "Tìm kiếm trong cây là O(log n) thay vì O(n)."
  },
  {
   "q": "Trước Java 8, HashMap xử lý collision bằng gì?",
   "o": [
    "Cây đỏ-đen",
    "Linear probing",
    "Danh sách liên kết (linked list) trong mỗi bucket",
    "Double hashing"
   ],
   "a": 2,
   "e": "Cây đỏ-đen chỉ được thêm từ Java 8."
  },
  {
   "q": "Lý do chính Map không kế thừa Collection là gì?",
   "o": [
    "Map không thuộc Collections Framework",
    "Signature không tương thích: Collection dùng add(e) còn Map dùng put(key, value)",
    "Map không cho phép duplicate value",
    "Map không thể duyệt"
   ],
   "a": 1,
   "e": "Map vẫn thuộc framework và cung cấp keySet(), values(), entrySet()."
  },
  {
   "q": "entrySet() của Map trả về kiểu gì?",
   "o": [
    "Set các cặp key-value (Map.Entry)",
    "List các key",
    "Collection các value",
    "Map mới"
   ],
   "a": 0,
   "e": "keySet() trả Set, values() trả Collection, entrySet() trả Set."
  },
  {
   "q": "Cách đơn giản để loại trùng khỏi List mà vẫn giữ thứ tự chèn?",
   "o": [
    "new ArrayList<>(new TreeSet<>(list)) luôn giữ thứ tự chèn",
    "new ArrayList<>(new HashSet<>(list)) luôn giữ thứ tự chèn",
    "Collections.shuffle(list)",
    "new ArrayList<>(new LinkedHashSet<>(list))"
   ],
   "a": 3,
   "e": "LinkedHashSet giữ thứ tự chèn; HashSet không đảm bảo, TreeSet sắp xếp."
  },
  {
   "q": "Điểm khác nhau cốt lõi giữa library và framework là gì?",
   "o": [
    "Library luôn lớn hơn framework",
    "Framework không thể mở rộng",
    "Library chứa interface, framework thì không",
    "Framework gọi code của bạn (Inversion of Control), library thì bạn gọi"
   ],
   "a": 3,
   "e": "Spring gọi controller của bạn; Math.sqrt do bạn gọi."
  },
  {
   "q": "Để tạo custom List truy cập ngẫu nhiên bằng AbstractList, tối thiểu phải implement gì?",
   "o": [
    "iterator() và listIterator()",
    "add() và remove()",
    "get(int index) và size()",
    "equals() và hashCode()"
   ],
   "a": 2,
   "e": "Các method còn lại đã có default implementation."
  },
  {
   "q": "Chỉ ListIterator (không phải Iterator) có thể làm gì?",
   "o": [
    "Duyệt mọi Collection kể cả Set",
    "Duyệt ngược bằng hasPrevious()/previous() và add/set phần tử",
    "Xóa phần tử bằng remove()",
    "Duyệt tới bằng next()"
   ],
   "a": 1,
   "e": "ListIterator chỉ dành cho List, hai chiều."
  },
  {
   "q": "Con trỏ của ListIterator nằm ở đâu?",
   "o": [
    "Giữa hai phần tử",
    "Trên phần tử hiện tại",
    "Luôn ở đầu List",
    "Luôn ở cuối List"
   ],
   "a": 0,
   "e": "next() đi qua phải, previous() đi qua trái."
  },
  {
   "q": "Cách xóa an toàn phần tử khi đang duyệt collection là gì?",
   "o": [
    "Dùng iterator.remove()",
    "Dùng list.remove() trong for-each",
    "Dùng list.clear() trong vòng lặp",
    "Dùng Thread.sleep"
   ],
   "a": 0,
   "e": "iterator.remove() cập nhật lại expectedModCount."
  },
  {
   "q": "Iterator nào là fail-safe?",
   "o": [
    "Iterator của ArrayList",
    "Iterator của HashMap",
    "Iterator của HashSet",
    "Iterator của CopyOnWriteArrayList"
   ],
   "a": 3,
   "e": "CopyOnWriteArrayList duyệt trên snapshot nên không ném CME."
  },
  {
   "q": "Nhược điểm của fail-safe iterator là gì?",
   "o": [
    "Luôn ném exception",
    "Không thể duyệt từng phần tử",
    "Có thể duyệt dữ liệu cũ và tốn thêm bộ nhớ do bản sao",
    "Chỉ hoạt động với Map"
   ],
   "a": 2,
   "e": "Snapshot không phản ánh thay đổi mới nhất."
  },
  {
   "q": "Map nào sắp xếp key và hỗ trợ range query?",
   "o": [
    "HashMap",
    "TreeMap",
    "LinkedHashMap",
    "IdentityHashMap"
   ],
   "a": 1,
   "e": "TreeMap là cây đỏ-đen có thứ tự."
  },
  {
   "q": "LinkedHashMap duy trì thứ tự duyệt nào (mặc định)?",
   "o": [
    "Thứ tự tăng dần theo key",
    "Thứ tự chèn (insertion order)",
    "Thứ tự ngẫu nhiên",
    "Thứ tự giảm dần theo value"
   ],
   "a": 1,
   "e": "Dùng bảng băm + danh sách liên kết đôi."
  },
  {
   "q": "Phát biểu nào về null key là ĐÚNG?",
   "o": [
    "HashMap cho phép một key null, TreeMap (natural ordering) không cho key null",
    "TreeMap cho phép nhiều key null",
    "HashMap không cho phép key null",
    "LinkedHashMap không cho key null"
   ],
   "a": 0,
   "e": "TreeMap so sánh key bằng compareTo nên null gây NPE."
  },
  {
   "q": "Phương thức của Comparable là gì?",
   "o": [
    "compare(T o1, T o2)",
    "equals(Object o)",
    "sort(List l)",
    "compareTo(T o)"
   ],
   "a": 3,
   "e": "compare(T,T) là của Comparator."
  },
  {
   "q": "Trường hợp nào bắt buộc dùng Comparator thay vì Comparable?",
   "o": [
    "Class của bạn chỉ cần một thứ tự tự nhiên",
    "Sắp xếp String theo alphabet",
    "Sắp xếp object của class thư viện bên thứ ba mà không sửa được",
    "Sắp xếp Integer tăng dần"
   ],
   "a": 2,
   "e": "Comparator định nghĩa bên ngoài class."
  },
  {
   "q": "CopyOnWriteArrayList phù hợp nhất khi nào?",
   "o": [
    "Ghi liên tục, đọc ít",
    "Danh sách rất lớn bị sửa liên tục",
    "Đọc/duyệt rất nhiều, ghi hiếm (ví dụ danh sách listener)",
    "Cần luôn đọc dữ liệu mới nhất"
   ],
   "a": 2,
   "e": "Mỗi lần ghi phải sao chép toàn bộ mảng."
  },
  {
   "q": "Thao tác ghi ở CopyOnWriteArrayList hoạt động thế nào?",
   "o": [
    "Sửa trực tiếp mảng gốc không khóa",
    "Tạo bản sao mới của mảng, sửa trên bản sao rồi thay thế mảng cũ",
    "Chỉ ghi vào log",
    "Chèn phần tử vào linked list nội bộ"
   ],
   "a": 1,
   "e": "Đọc không cần lock vì mảng cũ bất biến."
  },
  {
   "q": "Phương thức nào của BlockingQueue chặn khi queue đầy?",
   "o": [
    "put(e)",
    "offer(e)",
    "add(e)",
    "peek()"
   ],
   "a": 0,
   "e": "offer trả false, add ném exception, put chặn."
  },
  {
   "q": "Phương thức nào của BlockingQueue chặn khi queue rỗng?",
   "o": [
    "poll()",
    "peek()",
    "remove()",
    "take()"
   ],
   "a": 3,
   "e": "poll() trả null; remove() ném NoSuchElementException."
  },
  {
   "q": "Loại BlockingQueue không có dung lượng lưu trữ, mỗi put phải chờ take tương ứng?",
   "o": [
    "ArrayBlockingQueue",
    "DelayQueue",
    "PriorityBlockingQueue",
    "SynchronousQueue"
   ],
   "a": 3,
   "e": "SynchronousQueue chuyển giao trực tiếp giữa producer và consumer."
  },
  {
   "q": "BlockingQueue đặc biệt phù hợp với mô hình nào?",
   "o": [
    "Singleton",
    "Builder",
    "Producer-Consumer",
    "Observer chỉ trong một luồng"
   ],
   "a": 2,
   "e": "Tự đồng bộ và điều tiết tốc độ giữa hai bên."
  },
  {
   "q": "TreeSet sử dụng cấu trúc nào bên trong?",
   "o": [
    "HashMap",
    "TreeMap (cây đỏ-đen)",
    "LinkedList",
    "Mảng động"
   ],
   "a": 1,
   "e": "HashSet dùng HashMap, TreeSet dùng TreeMap."
  },
  {
   "q": "Độ phức tạp của add/contains ở HashSet và TreeSet lần lượt là gì?",
   "o": [
    "O(1) và O(log n)",
    "O(log n) và O(1)",
    "Cả hai O(1)",
    "O(n) và O(n)"
   ],
   "a": 0,
   "e": "Bảng băm so với cây cân bằng."
  },
  {
   "q": "Đoạn code in ra gì?\nSet<String> s = new TreeSet<>();\ns.add(\"banana\"); s.add(\"apple\"); s.add(\"cherry\");\nSystem.out.println(s);",
   "o": [
    "[apple, banana, cherry]",
    "[banana, apple, cherry]",
    "[cherry, banana, apple]",
    "Thứ tự không xác định"
   ],
   "a": 0,
   "e": "TreeSet sắp xếp tăng dần theo natural ordering."
  },
  {
   "q": "Đối tượng trả về từ Collections.unmodifiableList(list) có đặc điểm nào?",
   "o": [
    "Là bản sao độc lập hoàn toàn",
    "Không cho phép đọc",
    "Tự động ném exception khi list gốc đổi",
    "Là view chỉ đọc; thay đổi list gốc vẫn phản ánh trong view"
   ],
   "a": 3,
   "e": "Khác với List.copyOf tạo bản sao immutable."
  },
  {
   "q": "List.of(\"A\", null) sẽ ra sao?",
   "o": [
    "Tạo list có phần tử null",
    "Bỏ qua null",
    "Ném NullPointerException",
    "Lỗi biên dịch"
   ],
   "a": 2,
   "e": "List.of/Set.of/Map.of không cho phép null."
  },
  {
   "q": "List.copyOf(original) từ Java phiên bản nào?",
   "o": [
    "Java 8",
    "Java 10",
    "Java 9",
    "Java 11 mới có"
   ],
   "a": 1,
   "e": "List.of/Set.of/Map.of là Java 9; copyOf là Java 10."
  },
  {
   "q": "Gọi add() trên List.of(\"A\",\"B\") sẽ gây ra gì?",
   "o": [
    "Thêm bình thường",
    "UnsupportedOperationException",
    "IllegalStateException",
    "NoSuchElementException"
   ],
   "a": 1,
   "e": "Collection immutable không hỗ trợ thao tác sửa đổi."
  },
  {
   "q": "IdentityHashMap so sánh key bằng cách nào?",
   "o": [
    "Toán tử == (tham chiếu)",
    "equals()",
    "compareTo()",
    "hashCode() và equals()"
   ],
   "a": 0,
   "e": "Dùng System.identityHashCode()."
  },
  {
   "q": "Đoạn code cho size() bằng bao nhiêu với IdentityHashMap?\nString k1 = new String(\"hello\");\nString k2 = new String(\"hello\");\nMap<String,Integer> m = new IdentityHashMap<>();\nm.put(k1,1); m.put(k2,2);",
   "o": [
    "1",
    "0",
    "Ném exception",
    "2"
   ],
   "a": 3,
   "e": "k1 != k2 theo ==, nên là hai entry (HashMap cho kết quả 1)."
  },
  {
   "q": "IdentityHashMap xử lý collision bằng gì?",
   "o": [
    "Separate chaining với linked list",
    "Cây đỏ-đen",
    "Linear probing",
    "Double hashing"
   ],
   "a": 2,
   "e": "HashMap dùng separate chaining."
  },
  {
   "q": "WeakHashMap xóa entry khi nào?",
   "o": [
    "Khi value bằng null",
    "Sau mỗi lần gọi get",
    "Khi key không còn strong reference nào khác và bị GC thu hồi",
    "Khi map đầy"
   ],
   "a": 2,
   "e": "Chỉ key là weak reference."
  },
  {
   "q": "Tình huống nào khiến entry trong WeakHashMap không bao giờ bị thu hồi?",
   "o": [
    "Key là String",
    "Value giữ strong reference ngược trở lại key",
    "Map có hơn 100 entry",
    "Dùng Thread.sleep"
   ],
   "a": 1,
   "e": "Value strong có thể giữ key sống."
  },
  {
   "q": "Khi queue rỗng, phương thức nào trả về null?",
   "o": [
    "poll()",
    "remove()",
    "element()",
    "add()"
   ],
   "a": 0,
   "e": "remove/element ném NoSuchElementException."
  },
  {
   "q": "Khi queue bị giới hạn dung lượng và đầy, add(e) sẽ làm gì?",
   "o": [
    "Trả về false",
    "Chặn luồng",
    "Trả về null",
    "Ném IllegalStateException"
   ],
   "a": 3,
   "e": "offer(e) trả về false."
  },
  {
   "q": "PriorityQueue<Integer> pq; offer 5,1,3,2 rồi poll lần đầu trả về?",
   "o": [
    "5",
    "2",
    "3",
    "1"
   ],
   "a": 3,
   "e": "Min-heap cho phần tử nhỏ nhất."
  },
  {
   "q": "Cách tạo max-heap với PriorityQueue là gì?",
   "o": [
    "new PriorityQueue<>(Collections.sort())",
    "new PriorityQueue<>(Integer.MAX_VALUE) chỉ định thứ tự",
    "new PriorityQueue<>(Collections.reverseOrder())",
    "Không thể tạo max-heap"
   ],
   "a": 2,
   "e": "Truyền Comparator đảo ngược."
  },
  {
   "q": "Phát biểu nào về PriorityQueue là SAI?",
   "o": [
    "offer() và poll() là O(log n)",
    "Duyệt bằng iterator luôn theo đúng thứ tự ưu tiên",
    "Không cho phép null",
    "Không thread-safe"
   ],
   "a": 1,
   "e": "Iterator không đảm bảo thứ tự; phải poll liên tục."
  },
  {
   "q": "Độ phức tạp của peek() và contains() ở PriorityQueue lần lượt?",
   "o": [
    "O(1) và O(n)",
    "O(log n) và O(1)",
    "O(1) và O(1)",
    "O(n) và O(log n)"
   ],
   "a": 0,
   "e": "peek chỉ xem đỉnh heap; contains duyệt toàn mảng."
  },
  {
   "q": "Ứng dụng nào KHÔNG điển hình của PriorityQueue?",
   "o": [
    "Duy trì thứ tự chèn của phần tử như LinkedHashMap",
    "Dijkstra",
    "Huffman coding",
    "Tìm Top K phần tử"
   ],
   "a": 0,
   "e": "PriorityQueue sắp theo ưu tiên, không theo thứ tự chèn."
  }
 ]
};
