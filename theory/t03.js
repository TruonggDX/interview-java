window.THEORY = window.THEORY || {};
window.THEORY["t03"] = [
 {
  "h": "Bức tranh Collections Framework",
  "md": "Hierarchy chính:\n- `Collection` gồm `List` (có thứ tự, cho trùng), `Set` (không trùng), `Queue`/`Deque`.\n- `Map` (cặp key-value) **không** kế thừa `Collection` nhưng vẫn thuộc framework.\n\nGọi là **framework** (không chỉ là library) vì nó cung cấp kiến trúc thống nhất: **interfaces** (hợp đồng), **implementations** (`ArrayList`, `HashMap`...), **algorithms** đa hình (`Collections.sort`, `binarySearch`), và có tính mở rộng: bạn tự viết một `List` và nó chạy được với thuật toán có sẵn. Các lớp skeletal như `AbstractList`, `AbstractSet`, `AbstractMap` giúp tạo collection mới mà chỉ cần cài vài method lõi (vd `AbstractList` chỉ cần `get(int)` và `size()`).\n\n**Map không extends Collection** vì cấu trúc và chữ ký khác nhau (`add(e)` vs `put(k,v)`), mục đích khác (tra cứu ánh xạ). Map cung cấp các view: `keySet()`, `values()`, `entrySet()`."
 },
 {
  "h": "ArrayList vs LinkedList vs Vector",
  "md": "| Tiêu chí | ArrayList | LinkedList | Vector |\n|---|---|---|---|\n| Cấu trúc | Mảng động | Danh sách liên kết đôi | Mảng động |\n| get(i) | O(1) | O(n) | O(1) |\n| Thêm/xóa đầu/giữa | O(n) (dịch phần tử) | O(1) nếu đã có node/iterator; O(n) để tìm vị trí | O(n) |\n| Thêm cuối | O(1) amortized | O(1) | O(1) amortized |\n| Thread-safe | Không | Không | Có (synchronized, chậm) |\n\nKết luận:\n- Mặc định dùng **ArrayList**.\n- **LinkedList** hợp khi thêm/xóa thường xuyên ở đầu/cuối (nó còn là `Deque`); thực tế ArrayList thường vẫn nhanh hơn do cache locality.\n- **Tránh Vector** (legacy). Cần thread-safe: `Collections.synchronizedList(...)` hoặc `CopyOnWriteArrayList`."
 },
 {
  "h": "Set hoạt động thế nào",
  "md": "`Set` là tập phần tử duy nhất. `HashSet` dùng `HashMap` bên dưới: phần tử là **key**, value là object giả `PRESENT`.\n\nKiểm tra trùng khi `add(e)`:\n1. Tính `hashCode()` để xác định bucket.\n2. Nếu bucket đã có phần tử, so sánh bằng `equals()` với từng phần tử.\n3. `equals` true thì coi là trùng, không thêm.\n\n**Hai instance cùng thuộc tính có vào được Set không?** Nếu **không** override `equals/hashCode` thì dùng bản của `Object` (so sánh reference) nên cả hai đều được thêm. Nếu đã override đúng, cái thứ hai bị từ chối.\n\n```java\npublic class Student {\n    Integer id; String name;\n    @Override public boolean equals(Object o) {\n        if (this == o) return true;\n        if (o == null || getClass() != o.getClass()) return false;\n        Student s = (Student) o;\n        return id.equals(s.id) && name.equals(s.name);\n    }\n    @Override public int hashCode() { return Objects.hash(id, name); }\n}\n```"
 },
 {
  "h": "HashSet vs LinkedHashSet vs TreeSet",
  "md": "| Tiêu chí | HashSet | TreeSet |\n|---|---|---|\n| Thứ tự | Không đảm bảo | Sắp xếp (natural/Comparator) |\n| Cấu trúc | HashMap | TreeMap (Red-Black Tree) |\n| add/remove/contains | O(1) | O(log n) |\n| null | Cho 1 null | Không (trừ comparator đặc biệt) |\n| So sánh | hashCode + equals | compareTo / Comparator |\n| Thao tác thêm | Không | `first()`, `last()`, `headSet()`, `tailSet()`, `subSet()` |\n\n`LinkedHashSet` giữ thứ tự chèn, hiệu năng nằm giữa hai loại.\n\n```java\nSet<String> h = new HashSet<>(List.of(\"banana\",\"apple\",\"cherry\")); // thứ tự không xác định\nSet<String> t = new TreeSet<>(List.of(\"banana\",\"apple\",\"cherry\")); // [apple, banana, cherry]\n```\n\nLưu ý: `TreeSet` coi hai phần tử là trùng khi `compareTo == 0`, không dùng `equals`."
 },
 {
  "h": "Map và Hash Collision",
  "md": "**Map** lưu cặp key-value, key duy nhất. **Hash collision**: nhiều key khác nhau rơi vào cùng bucket.\n\nCách `HashMap` xử lý (separate chaining):\n1. Bảng băm là mảng các bucket.\n2. Key trùng bucket được nối trong cùng bucket.\n3. Trước Java 8: bucket là **linked list**, tìm kiếm O(n).\n4. Từ Java 8: khi một bucket có hơn **8** phần tử (và bảng đủ lớn, từ 64 bucket), list chuyển thành **Red-Black Tree**, tìm kiếm O(log n); khi co lại (còn khoảng 6) thì chuyển ngược về list.\n\nKhi vượt load factor (mặc định 0.75), bảng **resize** gấp đôi và rehash.\n\n> Hay bị hỏi: HashMap hoạt động bên trong thế nào? get() = hashCode, tìm bucket, so sánh equals; hashCode kém làm mọi thứ dồn về một bucket."
 },
 {
  "h": "HashMap vs LinkedHashMap vs TreeMap",
  "md": "| Tiêu chí | HashMap | LinkedHashMap | TreeMap |\n|---|---|---|---|\n| Thứ tự duyệt | Không đảm bảo | Thứ tự chèn (hoặc access-order) | Sắp xếp theo key |\n| Cấu trúc | Hash table | Hash table + doubly-linked list | Red-Black Tree |\n| get/put | O(1) | O(1) (chậm hơn chút) | O(log n) |\n| Key null | 1 key null | 1 key null | Không (với natural ordering) |\n\nKhi dùng:\n- **HashMap**: không cần thứ tự, cần tốc độ.\n- **LinkedHashMap**: cần giữ thứ tự chèn (hoặc làm LRU cache với access-order và `removeEldestEntry`).\n- **TreeMap**: cần key sắp xếp hoặc truy vấn khoảng (`firstKey`, `headMap`, `subMap`).\n\nThread-safe: `Hashtable` (legacy, synchronized, không cho null) và `ConcurrentHashMap` (hiện đại, không cho null key/value)."
 },
 {
  "h": "Tạo List không trùng phần tử",
  "md": "Cách thông dụng: dùng `Set` làm trung gian. Dùng `LinkedHashSet` để giữ nguyên thứ tự.\n\n```java\nList<Student> students = new ArrayList<>(List.of(\n    new Student(1, \"alex\"), new Student(2, \"brian\"), new Student(1, \"alex\")));\n\nList<Student> unique = new ArrayList<>(new LinkedHashSet<>(students)); // 2 phần tử\n// Hoặc: students.stream().distinct().toList();\n```\n\nĐiều kiện: class phần tử phải override đúng `equals()` và `hashCode()`, nếu không các bản sao vẫn bị coi là khác nhau."
 },
 {
  "h": "Iterator vs ListIterator",
  "md": "| Tiêu chí | Iterator | ListIterator |\n|---|---|---|\n| Phạm vi | Mọi Collection | Chỉ List |\n| Chiều duyệt | Chỉ tiến | Tiến và lùi (`hasPrevious`/`previous`) |\n| Thao tác | `remove()` | `remove()`, `add()`, `set()` |\n| Chỉ số | Không | `nextIndex()`, `previousIndex()` |\n| Vị trí con trỏ | Trước phần tử `next()` trả về | Giữa hai phần tử |\n\nDùng Iterator để duyệt và xóa an toàn trên mọi collection; ListIterator khi cần duyệt hai chiều hoặc sửa/thêm trên List.\n\n```java\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n    if (it.next().isEmpty()) it.remove(); // xóa an toàn khi duyệt\n}\n```"
 },
 {
  "h": "fail-fast vs fail-safe iterator",
  "md": "Hai cơ chế xử lý khi collection bị sửa cấu trúc trong lúc đang duyệt.\n\n**fail-fast** (`ArrayList`, `HashMap`, `HashSet`):\n- Ném `ConcurrentModificationException` khi phát hiện thay đổi không qua iterator.\n- Cơ chế: so sánh `modCount` của collection với giá trị iterator lưu lúc tạo.\n- Chỉ là **best-effort**, không đảm bảo trong môi trường đa luồng.\n\n**fail-safe** (`CopyOnWriteArrayList`, `ConcurrentHashMap`):\n- Không ném exception. Duyệt trên snapshot (CopyOnWrite) hoặc view weakly consistent (ConcurrentHashMap).\n- Nhược điểm: dữ liệu có thể cũ; tốn bộ nhớ khi copy.\n\n```java\nfor (String s : list) {\n    if (s.equals(\"x\")) list.remove(s); // ConcurrentModificationException\n}\nlist.removeIf(s -> s.equals(\"x\"));      // cách đúng\n```\n\n> Hay bị hỏi: cách xóa phần tử khi đang duyệt? Dùng Iterator.remove() hoặc removeIf()."
 },
 {
  "h": "Comparable và Comparator trong Collections",
  "md": "Hai interface định nghĩa thứ tự sắp xếp, được dùng bởi `Collections.sort`, `TreeSet`, `TreeMap`, `PriorityQueue`.\n\n- **Comparable** (`java.lang`, `compareTo(T)`): thứ tự tự nhiên nằm trong class (`String`, `Integer` đều có). Chỉ một cách sắp xếp, phải sửa class.\n- **Comparator** (`java.util`, `compare(a,b)`): thứ tự tùy chỉnh bên ngoài; nhiều Comparator cho cùng một class; dùng khi không sửa được class (thư viện bên thứ ba).\n\n```java\nCollections.sort(students);                                  // Comparable\nstudents.sort(Comparator.comparing(Student::getName));      // Comparator\nstudents.sort(Comparator.comparingInt(Student::getScore).reversed()\n                        .thenComparing(Student::getName));\n```\n\nXem thêm chủ đề OOP về cách cài đặt chi tiết."
 },
 {
  "h": "Unmodifiable vs Immutable collection",
  "md": "| Cách | Immutable thực sự? | Cho null? | Từ Java |\n|---|---|---|---|\n| `Collections.unmodifiableXXX()` | Không (chỉ là view) | Có | 1.2 |\n| `List.of()`, `Set.of()`, `Map.of()` | Có | Không | 9 |\n| `List.copyOf()`, `Set.copyOf()` | Có (bản sao) | Không | 10 |\n| Guava `ImmutableXXX` | Có | Không | Thư viện ngoài |\n\n```java\nList<String> list = new ArrayList<>(List.of(\"A\",\"B\",\"C\"));\nList<String> view = Collections.unmodifiableList(list);\nlist.add(\"D\");\nSystem.out.println(view);        // [A, B, C, D] - view phản ánh thay đổi gốc\n\nList<String> copy = List.copyOf(list); // bản sao độc lập\n// copy.add(\"E\");        // UnsupportedOperationException\n// List.of(\"A\", null);   // NullPointerException\n```\n\n> Hay bị hỏi: unmodifiable khác immutable thế nào? Unmodifiable chỉ chặn sửa qua view đó; collection gốc vẫn đổi được."
 },
 {
  "h": "CopyOnWriteArrayList",
  "md": "List thread-safe theo chiến lược **copy-on-write**:\n\n- **Đọc** (`get`, iterator): rất nhanh, không lock.\n- **Ghi** (`add`, `set`, `remove`): lock, **sao chép toàn bộ mảng**, sửa bản sao rồi thay mảng cũ.\n- Iterator là **fail-safe**: chạy trên snapshot lúc tạo, không ném `ConcurrentModificationException`, không thấy thay đổi sau đó.\n\nKhi nào dùng: **đọc nhiều, ghi rất ít**, ví dụ danh sách listener/observer: đăng ký một lần, duyệt rất thường xuyên.\n\nNhược điểm: ghi đắt (copy O(n)), tốn bộ nhớ, dữ liệu đọc có thể cũ. Không hợp với collection lớn bị sửa thường xuyên."
 },
 {
  "h": "BlockingQueue và Producer-Consumer",
  "md": "`BlockingQueue` (`java.util.concurrent`) là Queue có thao tác **chặn** khi đầy hoặc rỗng.\n\n| Thao tác | Ném exception | Giá trị đặc biệt | Block | Timeout |\n|---|---|---|---|---|\n| Thêm | `add(e)` | `offer(e)` | `put(e)` | `offer(e,t,u)` |\n| Xóa | `remove()` | `poll()` | `take()` | `poll(t,u)` |\n| Xem | `element()` | `peek()` | không | không |\n\nTriển khai: `ArrayBlockingQueue` (bounded, mảng), `LinkedBlockingQueue` (tùy chọn bounded), `PriorityBlockingQueue`, `DelayQueue`, `SynchronousQueue` (không chứa phần tử, put chờ take).\n\n```java\nBlockingQueue<String> queue = new ArrayBlockingQueue<>(10);\n// Producer: queue.put(\"Task 1\");     // block nếu đầy\n// Consumer: String t = queue.take(); // block nếu rỗng\n```\n\nDùng cho mô hình **Producer-Consumer**: tự đồng bộ, không cần viết `synchronized` hay `wait/notify`, và điều tiết tốc độ giữa hai bên (back-pressure khi queue bounded)."
 },
 {
  "h": "poll() vs remove() và các cặp method của Queue",
  "md": "| Thao tác | Ném exception | Trả giá trị đặc biệt |\n|---|---|---|\n| Thêm | `add(e)`: `IllegalStateException` nếu đầy | `offer(e)`: `false` nếu đầy |\n| Xóa đầu | `remove()`: `NoSuchElementException` nếu rỗng | `poll()`: `null` nếu rỗng |\n| Xem đầu | `element()`: `NoSuchElementException` | `peek()`: `null` |\n\n```java\nQueue<String> q = new LinkedList<>();\nString a = q.poll();   // null, không lỗi\n// q.remove();         // NoSuchElementException\n```\n\nKhuyến nghị: dùng `offer/poll/peek` để code an toàn; dùng `add/remove/element` khi muốn ngoại lệ là một phần luồng xử lý lỗi."
 },
 {
  "h": "PriorityQueue",
  "md": "Queue sắp xếp theo **độ ưu tiên** thay vì FIFO. Cài bằng **min-heap**: phần tử nhỏ nhất (theo natural ordering hoặc Comparator) ở đầu.\n\n- `offer`, `poll`, `remove()` (lấy đầu): O(log n); `peek`: O(1); `contains` và `remove(Object)`: O(n).\n- Không cho `null`; không thread-safe (dùng `PriorityBlockingQueue`).\n- Iterator **không** duyệt theo thứ tự ưu tiên; muốn thứ tự phải gọi `poll()` liên tục.\n\n```java\nPriorityQueue<Integer> pq = new PriorityQueue<>();\npq.offer(5); pq.offer(1); pq.offer(3);\npq.poll(); // 1\n\nPriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());\nPriorityQueue<String> byLen = new PriorityQueue<>(Comparator.comparingInt(String::length));\n```\n\nỨng dụng: task scheduling, Dijkstra, Huffman coding, mô phỏng sự kiện, tìm Top-K."
 },
 {
  "h": "IdentityHashMap",
  "md": "Map so sánh key bằng **reference** (`==`) và `System.identityHashCode()`, thay vì `equals/hashCode` như `HashMap`. Dùng linear probing thay vì chaining.\n\n```java\nString k1 = new String(\"hello\"), k2 = new String(\"hello\");\nMap<String,Integer> hm = new HashMap<>();\nhm.put(k1, 1); hm.put(k2, 2);          // size = 1 (equals true)\nMap<String,Integer> im = new IdentityHashMap<>();\nim.put(k1, 1); im.put(k2, 2);          // size = 2 (khác reference)\n```\n\nDùng cho trường hợp đặc biệt: theo dõi object đã xử lý khi serialization, deep copy (xử lý tham chiếu vòng), object tracking. Không phải map đa dụng."
 },
 {
  "h": "WeakHashMap",
  "md": "Map có **key là weak reference**. Khi key không còn strong reference nào ở nơi khác, GC có thể thu hồi và entry tự động bị xóa khỏi map.\n\n```java\nWeakHashMap<User,String> cache = new WeakHashMap<>();\nUser u = new User(\"Alice\");\ncache.put(u, \"data\");\nu = null;       // hết strong reference\nSystem.gc();    // gợi ý GC; sau đó cache.size() có thể về 0\n```\n\nDùng cho: cache dữ liệu tính lại được, metadata gắn với object, canonicalization map, listener registry.\n\n| Tiêu chí | HashMap | WeakHashMap |\n|---|---|---|\n| Key | Strong reference | Weak reference |\n| Key không dùng nữa | Entry vẫn tồn tại (có thể leak) | Entry bị xóa tự động |\n\n> Cạm bẫy: chỉ **key** là weak. Nếu value tham chiếu ngược lại key thì key không bao giờ bị thu hồi (memory leak)."
 }
];
