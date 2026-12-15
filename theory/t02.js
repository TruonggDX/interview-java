window.THEORY = window.THEORY || {};
window.THEORY["t02"] = [
 {
  "h": "Class, object và reference",
  "md": "**Class** là bản thiết kế mô tả thuộc tính (fields) và hành vi (methods). **Object** là thực thể cụ thể (instance) tạo từ class bằng `new`, chiếm bộ nhớ trên heap. **Reference** là biến (thường nằm trên stack) trỏ tới object; nhiều reference có thể cùng trỏ một object.\n\n```java\nclass Person {\n    String name;\n    void sayHello() { System.out.println(\"Hello, I'm \" + name); }\n}\nPerson a = new Person(); // a là reference, new Person() là object\nPerson b = a;            // b và a cùng trỏ MỘT object\n```\n\n> Hay bị hỏi: \"Object và reference khác gì?\" Gán `b = a` không tạo object mới, chỉ copy reference."
 },
 {
  "h": "4 trụ cột của OOP",
  "md": "OOP tổ chức code quanh các đối tượng và tương tác giữa chúng. Bốn tính chất:\n\n- **Encapsulation (đóng gói)**: giấu state bên trong, chỉ lộ qua method (private field + getter/setter).\n- **Abstraction (trừu tượng)**: chỉ lộ \"cái gì\", giấu \"làm thế nào\" (abstract class, interface).\n- **Inheritance (kế thừa)**: lớp con tái sử dụng và mở rộng lớp cha.\n- **Polymorphism (đa hình)**: cùng một lời gọi, hành vi khác nhau tùy kiểu object thực.\n\nƯu điểm: tái sử dụng code, dễ bảo trì/mở rộng, mô hình hóa sát miền bài toán.\n\nOOAD: OOA phân tích miền vấn đề (thực thể, use case); OOD thiết kế class, quan hệ, pattern, giao diện, áp dụng SOLID."
 },
 {
  "h": "Access modifiers",
  "md": "| Modifier | Cùng class | Cùng package | Subclass khác package | Mọi nơi |\n|---|---|---|---|---|\n| private | Có | Không | Không | Không |\n| default (không ghi) | Có | Có | Không | Không |\n| protected | Có | Có | Có | Không |\n| public | Có | Có | Có | Có |\n\n```java\npublic class A {\n    public int x;     // mọi nơi\n    protected int y;  // cùng package + subclass\n    int z;            // chỉ cùng package\n    private int t;    // chỉ trong A\n}\n```\n\n> Lưu ý: chú thích trong tài liệu gốc bị lệch hàng; bảng trên là đúng. `protected` bao gồm cả quyền package-private."
 },
 {
  "h": "static: biến, method và khi nào dùng",
  "md": "Thành viên `static` thuộc về **class**, không thuộc instance.\n\n- **static variable**: chia sẻ giữa mọi instance (hằng số, counter).\n- **static method**: gọi qua tên class, không cần tạo object; không truy cập trực tiếp instance field và không có `this`.\n\n```java\nclass Counter {\n    static int total = 0;   // biến lớp\n    int id;\n    Counter() { id = ++total; }\n    static int getTotal() { return total; }\n}\nnew Counter(); new Counter();\nCounter.getTotal(); // 2\n```\n\nDùng cho: hằng số (`public static final`), factory method, utility (`Math.sqrt`). Tránh lạm dụng vì khó test/mock. Static method **có thể overload** (nhưng không override, xem mục sau)."
 },
 {
  "h": "Inheritance vs Composition",
  "md": "- **Inheritance** (is-a): tái sử dụng hành vi, hỗ trợ override, nhưng coupling cao: đổi lớp cha có thể ảnh hưởng mọi lớp con.\n- **Composition** (has-a): chứa object khác làm thành phần; linh hoạt, dễ thay thế, dễ test.\n\n```java\nclass ElectricCar extends Car { }          // inheritance\n\nclass CarService {                         // composition\n    private final Engine engine;\n    CarService(Engine engine) { this.engine = engine; }\n}\n```\n\n**Favor composition over inheritance.** Lý do ưu tiên interface/composition: một lớp chỉ extends 1 lớp nhưng implements nhiều interface; loose coupling (chỉ phụ thuộc \"hợp đồng\"); dễ mock khi unit test.\n\n> Hay bị hỏi: giải thích nguyên tắc \"composition over inheritance\" và cho ví dụ."
 },
 {
  "h": "Abstract class vs Interface",
  "md": "| Tiêu chí | Abstract class | Interface |\n|---|---|---|\n| State (field) | Có | Chỉ hằng `public static final` |\n| Constructor | Có | Không |\n| Method | Abstract và có thân | Abstract; từ Java 8 có `default`/`static`; Java 9 có `private` |\n| Kế thừa | extends tối đa 1 | implements nhiều |\n| Dùng khi | Chia sẻ code/state chung | Định nghĩa khả năng/hợp đồng |\n\n- Abstract class có thể chứa cả method abstract (không body) lẫn method cụ thể (có body).\n- Abstract class có constructor, được lớp con gọi qua `super()`; interface thì không có constructor.\n- Abstract class không thể `new` trực tiếp."
 },
 {
  "h": "Đa kế thừa và Diamond Problem",
  "md": "Java cấm đa kế thừa **class** để tránh **Diamond Problem**: D kế thừa B và C, cả hai kế thừa A và cùng override `doSomething()` thì D không biết dùng bản nào.\n\nGiải pháp của Java:\n\n1. Đơn kế thừa với class.\n2. Cho phép implements nhiều interface. Trước Java 8 interface chỉ có method abstract nên không mơ hồ.\n3. Từ Java 8, interface có `default` method; nếu hai interface trùng default method, lớp con **bắt buộc override** và có thể chọn bản cụ thể bằng `A.super.method()`.\n\n```java\ninterface A { default void hi(){ System.out.println(\"A\"); } }\ninterface B { default void hi(){ System.out.println(\"B\"); } }\nclass C implements A, B {\n    public void hi(){ A.super.hi(); }\n}\n```"
 },
 {
  "h": "Overriding vs Overloading",
  "md": "| Tiêu chí | Overriding (ghi đè) | Overloading (nạp chồng) |\n|---|---|---|\n| Quan hệ | Lớp cha - lớp con | Cùng một class |\n| Signature | Cùng tên, cùng tham số; return type cùng hoặc covariant | Cùng tên, khác danh sách tham số |\n| Binding | Runtime (dynamic) | Compile-time (static) |\n| Tính đa hình | Runtime polymorphism | Compile-time polymorphism |\n\nQuy tắc khi override: không giảm phạm vi truy cập, không ném checked exception rộng hơn, nên dùng `@Override`. Không override được: `static`, `private`, `final`, constructor.\n\n**Covariant return type**: method override được trả về kiểu con của kiểu gốc.\n\n```java\nclass AnimalFactory { Animal create() { return new Animal(); } }\nclass DogFactory extends AnimalFactory {\n    @Override Dog create() { return new Dog(); } // Dog extends Animal\n}\n```"
 },
 {
  "h": "Polymorphism và dynamic method dispatch",
  "md": "**Polymorphism**: cùng một lời gọi, hành vi tùy kiểu object **thực** tại runtime. **Dynamic method dispatch** là cơ chế JVM chọn bản override dựa trên kiểu thực.\n\n```java\nabstract class Shape { abstract double area(); }\nclass Circle extends Shape { double r; Circle(double r){this.r=r;} double area(){ return Math.PI*r*r; } }\nclass Rect extends Shape { double w,h; Rect(double w,double h){this.w=w;this.h=h;} double area(){ return w*h; } }\n\nList<Shape> shapes = List.of(new Circle(2), new Rect(3,4));\nfor (Shape s : shapes) System.out.println(s.area()); // đúng implementation\n```\n\nChỉ áp dụng cho **method instance**. Field và method static chọn theo kiểu reference (compile-time)."
 },
 {
  "h": "Method hiding, static và private",
  "md": "- **static method không override được**, chỉ bị **hiding**: lớp con khai báo static cùng signature thì bản nào được gọi phụ thuộc kiểu **reference** (compile-time).\n- **private method không override được**: không được kế thừa; method cùng signature ở lớp con chỉ là method mới, không liên quan.\n\n```java\nclass A { static void f(){ System.out.println(\"A\"); } void g(){ System.out.println(\"A\"); } }\nclass B extends A { static void f(){ System.out.println(\"B\"); } @Override void g(){ System.out.println(\"B\"); } }\nA a = new B();\na.f(); // A (hiding, theo kiểu reference)\na.g(); // B (overriding, theo object thực)\n```\n\n> Hay bị hỏi: output của đoạn code hiding như trên. Nhớ: static theo reference, instance theo object."
 },
 {
  "h": "final và super",
  "md": "**final**:\n- Class `final`: không thể kế thừa (vd `String`).\n- Method `final`: không thể override.\n- Biến `final`: chỉ gán một lần; field final còn đảm bảo visibility an toàn khi publish object.\n\n**super**:\n- `super(...)` gọi constructor lớp cha, phải là câu lệnh **đầu tiên**.\n- `super.method()` gọi implementation của lớp cha khi override.\n\n```java\nclass Base { Base(String x){} void doIt(){ System.out.println(\"base\"); } }\nclass Sub extends Base {\n    Sub(){ super(\"arg\"); }\n    @Override void doIt(){ super.doIt(); System.out.println(\"sub\"); }\n}\n```"
 },
 {
  "h": "Constructor: this(), super(), override/overload",
  "md": "- **Không dùng cả `this()` và `super()`** trong cùng một constructor: cả hai đều phải là câu lệnh đầu tiên.\n- Constructor **overload được**, **không override được** (không được kế thừa).\n- Abstract class có constructor; interface thì không.\n- Nếu không viết, compiler tự thêm `super()` ngầm; lớp cha thiếu constructor không tham số sẽ gây lỗi biên dịch.\n\n**Tránh gọi method abstract/overridable trong constructor lớp cha**: constructor cha chạy **trước** constructor con, nên method override của con chạy khi field của con chưa khởi tạo, dẫn tới `NullPointerException` hoặc giá trị mặc định sai.\n\n```java\nabstract class Base {\n    Base() { init(); }          // gọi bản của Child\n    abstract void init();\n}\nclass Child extends Base {\n    String s = \"ready\";\n    void init() { System.out.println(s); } // in null!\n}\n```"
 },
 {
  "h": "Upcasting và Downcasting",
  "md": "- **Upcasting**: subclass sang superclass. Tự động, luôn an toàn (is-a).\n- **Downcasting**: superclass sang subclass. Phải ép kiểu tường minh; nếu object thực không phải subclass đó sẽ ném `ClassCastException` lúc runtime.\n\n```java\nAnimal animal = new Dog();   // upcasting\nDog dog = (Dog) animal;      // downcasting OK\n\nif (animal instanceof Dog d) { d.bark(); } // kiểm tra trước (Java 16+)\n```\n\nLuôn dùng `instanceof` trước khi downcast."
 },
 {
  "h": "Nested classes",
  "md": "| Loại | Giữ ref tới outer? | Dùng khi |\n|---|---|---|\n| Static nested | Không | Helper, Builder gắn với outer |\n| Inner (non-static) | Có (`Outer.this`) | Cần truy cập state của outer |\n| Local class | Có thể capture biến effectively final | Khai báo trong method |\n| Anonymous class | Tương tự | Callback dùng một lần |\n\n```java\nclass Outer {\n    static class Builder { }\n    class Inner { void use(){ System.out.println(Outer.this); } }\n}\nOuter.Builder b = new Outer.Builder();\nOuter.Inner i = new Outer().new Inner();\n```\n\nInner class giữ reference ngầm tới outer nên có thể gây memory leak; ưu tiên static nested khi không cần outer."
 },
 {
  "h": "equals() và hashCode()",
  "md": "- `==` so sánh **reference**; `equals()` so sánh **bằng nhau về logic** (mặc định của `Object` cũng là `==`, nên cần override).\n- **Contract**: hai object `equals` thì `hashCode` phải bằng nhau (ngược lại không bắt buộc).\n- `equals` phải: phản xạ, đối xứng, bắc cầu, nhất quán, `x.equals(null)` là `false`.\n- Bắt buộc override cả hai khi object làm key của `HashMap`/`HashSet`.\n\n```java\nclass Point {\n    int x, y;\n    @Override public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Point p)) return false;\n        return x == p.x && y == p.y;\n    }\n    @Override public int hashCode() { return Objects.hash(x, y); }\n}\n```\n\n> Hay bị hỏi: chỉ override equals mà quên hashCode thì sao? Hai object bằng nhau có thể rơi vào bucket khác nhau, HashSet chứa trùng, HashMap.get trả null."
 },
 {
  "h": "Shallow copy, deep copy và clone",
  "md": "- **Shallow copy**: sao chép field, nhưng field tham chiếu vẫn trỏ cùng object con; nhanh nhưng chia sẻ state.\n- **Deep copy**: sao chép cả cấu trúc con; tốn kém nhưng độc lập.\n\nCách clone object:\n\n1. `Cloneable` + override `clone()`: mặc định là shallow, khó làm đúng, nên tránh.\n2. **Copy constructor / static factory** (khuyến nghị).\n3. Copy qua serialization (deep copy).\n\n```java\nclass User {\n    String name; Address addr;\n    User(User other) {\n        this.name = other.name;\n        this.addr = new Address(other.addr); // deep\n    }\n}\n```\n\nDùng shallow khi thành phần là immutable; deep khi thành phần mutable và cần độc lập."
 },
 {
  "h": "Immutable class",
  "md": "Object không đổi state sau khi tạo. Lợi ích: thread-safe tự nhiên, cache an toàn, làm key tốt (hashCode ổn định), dễ suy luận.\n\nCách thiết kế:\n\n1. Khai báo class `final` (hoặc constructor private).\n2. Mọi field `private final`.\n3. Không có setter.\n4. **Defensive copy** cho field mutable khi nhận vào constructor và khi trả ra getter.\n\n```java\npublic final class Money {\n    private final BigDecimal amount;\n    private final Currency currency;\n    private final List<String> tags;\n    public Money(BigDecimal amount, Currency currency, List<String> tags) {\n        this.amount = amount;\n        this.currency = currency;\n        this.tags = List.copyOf(tags);   // defensive copy, immutable\n    }\n    public List<String> tags() { return tags; }\n}\n```\n\nVí dụ trong JDK: `String`, wrapper classes, `BigDecimal`, `LocalDate`, record (Java 16+)."
 },
 {
  "h": "Comparable và Comparator",
  "md": "| Tiêu chí | Comparable | Comparator |\n|---|---|---|\n| Package | java.lang | java.util |\n| Method | `compareTo(T o)` | `compare(T a, T b)` |\n| Số logic sắp xếp | 1 (natural ordering, trong class) | Nhiều (bên ngoài class) |\n| Sửa class? | Phải | Không cần |\n| Dùng | `Collections.sort(list)` | `list.sort(cmp)` |\n\n```java\nclass Person implements Comparable<Person> {\n    String name; int age;\n    @Override public int compareTo(Person o) {\n        int c = name.compareTo(o.name);\n        return c != 0 ? c : Integer.compare(age, o.age);\n    }\n}\n\nComparator<Person> byAgeDesc = Comparator.comparingInt((Person p) -> p.age).reversed();\nlist.sort(byAgeDesc.thenComparing(p -> p.name));\n```\n\nNên để `compareTo` nhất quán với `equals` (`compareTo == 0` khi `equals` true), nếu không `TreeSet` và `HashSet` cho kết quả khác nhau. Không dùng phép trừ `a - b` để so sánh int (tràn số), hãy dùng `Integer.compare`."
 },
 {
  "h": "Xử lý exception trong class và constructor",
  "md": "- Method: khai báo `throws` cho checked exception hoặc `try-catch`.\n- Constructor: nếu khởi tạo thất bại, ném exception; không để object ở trạng thái nửa vời.\n- Resource: implement `AutoCloseable` và dùng try-with-resources.\n- Khi override: không được ném checked exception **rộng hơn** method cha.\n- Không nuốt exception; wrap thành unchecked khi cần ngữ cảnh và **giữ nguyên cause**.\n\n```java\nclass FileRepo implements AutoCloseable {\n    private final BufferedReader br;\n    FileRepo(String path) throws IOException {\n        this.br = new BufferedReader(new FileReader(path));\n    }\n    String readLine() throws IOException { return br.readLine(); }\n    @Override public void close() throws IOException { br.close(); }\n}\n\ntry { /* ... */ } catch (IOException e) { throw new UncheckedIOException(e); }\n```"
 },
 {
  "h": "Serialization",
  "md": "- **Java serialization**: class implements `Serializable`, ghi/đọc bằng `ObjectOutputStream`/`ObjectInputStream`.\n- Hoặc dùng JSON/XML (Jackson, Gson): linh hoạt, tương thích hệ thống khác.\n\n```java\nclass Person implements Serializable {\n    private static final long serialVersionUID = 1L;\n    String name; transient String password; // transient: không serialize\n}\ntry (var oos = new ObjectOutputStream(new FileOutputStream(\"p.ser\"))) {\n    oos.writeObject(new Person());\n}\n```\n\nLưu ý: khai báo `serialVersionUID` để kiểm soát tương thích phiên bản; field `transient` và `static` không được serialize; **không deserialize dữ liệu từ nguồn không tin cậy** (lỗ hổng bảo mật)."
 },
 {
  "h": "finalize(), reference và Garbage Collection",
  "md": "- **GC**: object bị thu gom khi không còn **reachable** từ GC root. Loại reference: **Strong** (mặc định), **Soft** (thu khi thiếu bộ nhớ, hợp cache), **Weak** (thu ở lần GC kế tiếp), **Phantom** (xử lý cleanup sau khi thu).\n- **finalize()**: từng dùng dọn tài nguyên trước khi GC thu object, nhưng **deprecated** (từ Java 9; đánh dấu for removal từ Java 18): thời điểm gọi không xác định, chậm, rủi ro bảo mật, có thể \"hồi sinh\" object.\n- Thay thế: try-with-resources / `AutoCloseable` / `Cleaner`.\n\n> Hay bị hỏi: vì sao không nên dùng finalize()? Không đảm bảo có gọi hay gọi lúc nào, và làm chậm GC."
 },
 {
  "h": "Thread safety cho object",
  "md": "Các công cụ chính khi nhiều thread cùng truy cập object:\n\n- **Synchronization**: `synchronized` block/method, `ReentrantLock`, `StampedLock`.\n- **Visibility**: `volatile`, field `final`, quan hệ happens-before.\n- **Không chia sẻ state mutable**: immutability, thread confinement, copy-on-write, thread-safe collections.\n- **Atomic**: `AtomicLong` dùng CAS, không cần lock.\n\n```java\nclass Counter {\n    private final AtomicLong value = new AtomicLong();\n    long inc() { return value.incrementAndGet(); }\n}\n```\n\nLưu ý `volatile` chỉ đảm bảo visibility, không đảm bảo atomic cho `count++`."
 },
 {
  "h": "Reflection và chủ đề nâng cao",
  "md": "**Reflection** kiểm tra/điều khiển class và object tại runtime: đọc field, gọi method, tạo instance.\n\n```java\nClass<?> clazz = Class.forName(\"com.example.User\");\nObject obj = clazz.getDeclaredConstructor().newInstance();\nMethod m = clazz.getDeclaredMethod(\"setName\", String.class);\nm.invoke(obj, \"Alice\");\n```\n\nNhược điểm: chậm hơn, phá vỡ đóng gói (`setAccessible`), mất kiểm tra lúc compile, rủi ro bảo mật. Dùng trong DI, ORM, serialization, framework.\n\nKhái niệm liên quan (chỉ cần biết tổng quan):\n- **Class loading**: parent delegation; custom ClassLoader cho plugin/hot-load.\n- **Bytecode manipulation**: ASM, ByteBuddy, Javassist để tạo proxy.\n- **AOP**: tách cross-cutting concerns (logging, security, transaction) bằng proxy/weaving."
 },
 {
  "h": "Ngăn kế thừa và override",
  "md": "- Ngăn **kế thừa class**: khai báo `final class` (hoặc constructor private, hoặc `sealed` ở Java 17).\n- Ngăn **override method**: khai báo `final` method.\n\n```java\npublic final class MyFinalClass { }\n// class Sub extends MyFinalClass { } // lỗi biên dịch\n\nclass Parent { public final void display() { } }\n// class Child extends Parent { public void display() { } } // lỗi\n```\n\nMethod `private` và `static` cũng không override được."
 }
];
