window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t12"] = {
 "essays": [
  {
   "q": "Phân biệt String, StringBuilder và StringBuffer.",
   "a": "String là immutable, mỗi thao tác thay đổi tạo String mới nên chậm khi nối nhiều. StringBuilder là mutable, không thread-safe, nhanh nhất, dùng trong môi trường đơn luồng. StringBuffer là mutable và thread-safe nhờ các phương thức synchronized nhưng chậm hơn StringBuilder do overhead đồng bộ.",
   "kw": [
    [
     "immutable",
     "bất biến"
    ],
    [
     "mutable"
    ],
    [
     "thread-safe",
     "thread safe",
     "an toàn luồng"
    ],
    [
     "synchronized",
     "đồng bộ"
    ],
    [
     "nhanh",
     "performance",
     "hiệu suất"
    ]
   ]
  },
  {
   "q": "So sánh thread safety của String, StringBuilder, StringBuffer.",
   "a": "String thread-safe vì immutable, chia sẻ giữa các thread không cần đồng bộ. StringBuilder không được đồng bộ nên nhiều thread append cùng lúc có thể gây race condition, kết quả không đoán trước. StringBuffer thread-safe vì mọi phương thức public đều synchronized, đổi lại có overhead.",
   "kw": [
    [
     "immutable",
     "bất biến"
    ],
    [
     "race condition"
    ],
    [
     "synchronized",
     "đồng bộ"
    ],
    [
     "overhead"
    ]
   ]
  },
  {
   "q": "Giải thích tính bất biến (immutability) của String.",
   "a": "Khi một String được tạo, nội dung không thể thay đổi. String là final class, mảng ký tự bên trong private final, không có setter; các thao tác như toUpperCase(), + đều trả về String mới còn bản gốc giữ nguyên.",
   "kw": [
    [
     "không thể thay đổi",
     "bất biến",
     "immutable"
    ],
    [
     "final"
    ],
    [
     "string mới",
     "new string",
     "object mới"
    ],
    [
     "private"
    ]
   ]
  },
  {
   "q": "Vì sao String được thiết kế là immutable?",
   "a": "Thread-safety (không cần synchronization), security (mật khẩu, URL, tên file không bị sửa), caching an toàn (và String pool), và dùng làm key của HashMap vì hashCode không đổi (hash được cache).",
   "kw": [
    [
     "thread-safe",
     "thread safe",
     "thread"
    ],
    [
     "security",
     "bảo mật",
     "an toàn"
    ],
    [
     "cache",
     "caching",
     "pool"
    ],
    [
     "hashmap",
     "hashcode",
     "key"
    ]
   ]
  },
  {
   "q": "Làm thế nào để so sánh hai chuỗi có bằng nhau?",
   "a": "Dùng equals() so sánh nội dung (phân biệt hoa/thường), equalsIgnoreCase() so sánh không phân biệt hoa/thường. Toán tử == chỉ so sánh tham chiếu nên không dùng để so sánh nội dung, trừ khi muốn kiểm tra cùng một object.",
   "kw": [
    [
     "equals"
    ],
    [
     "equalsignorecase",
     "không phân biệt hoa thường",
     "ignore case"
    ],
    [
     "==",
     "tham chiếu",
     "reference"
    ],
    [
     "nội dung",
     "content"
    ]
   ]
  },
  {
   "q": "Dự đoán kết quả và giải thích: new String(\"Hello\") == new String(\"Hello\") và .equals().",
   "a": "== trả về false vì hai object khác nhau trong heap, còn equals() trả về true vì cùng nội dung. Đây là lý do luôn dùng equals() để so sánh nội dung.",
   "kw": [
    [
     "false"
    ],
    [
     "true"
    ],
    [
     "object",
     "tham chiếu",
     "reference"
    ],
    [
     "equals",
     "nội dung"
    ]
   ]
  },
  {
   "q": "String Pool là gì và hoạt động ra sao?",
   "a": "String Pool là vùng nhớ đặc biệt trong heap lưu các String literal. Khi tạo literal, Java kiểm tra pool: nếu đã có thì trả về reference tới String đó, nếu chưa thì tạo mới và thêm vào pool. Nhờ đó \"Hello\" == \"Hello\" là true, còn new String(\"Hello\") tạo object riêng trong heap.",
   "kw": [
    [
     "pool"
    ],
    [
     "literal"
    ],
    [
     "heap"
    ],
    [
     "reference",
     "tham chiếu"
    ],
    [
     "new string",
     "new"
    ]
   ]
  },
  {
   "q": "Lợi ích của String Pool?",
   "a": "Tiết kiệm bộ nhớ vì các String trùng lặp chia sẻ cùng một object, và hiệu suất so sánh bằng == nhanh hơn equals() cho các literal.",
   "kw": [
    [
     "tiết kiệm bộ nhớ",
     "memory",
     "bộ nhớ"
    ],
    [
     "trùng lặp",
     "duplicate",
     "chia sẻ",
     "share"
    ],
    [
     "hiệu suất",
     "performance",
     "nhanh"
    ]
   ]
  },
  {
   "q": "Phương thức intern() làm gì?",
   "a": "intern() thêm String vào pool nếu chưa có hoặc trả về String đã có trong pool. Ví dụ new String(\"Hello\").intern() == \"Hello\" là true. String literal tự động được intern.",
   "kw": [
    [
     "intern"
    ],
    [
     "pool"
    ],
    [
     "literal"
    ],
    [
     "==",
     "cùng object",
     "same"
    ]
   ]
  },
  {
   "q": "Interned String ảnh hưởng thế nào đến bộ nhớ? Khi nào nên tránh?",
   "a": "Ưu: tiết kiệm bộ nhớ khi nhiều String trùng lặp, so sánh nhanh. Nhược: pool có kích thước giới hạn; intern quá nhiều (đặc biệt String sinh động trong vòng lặp) có thể gây OutOfMemoryError và làm chậm chương trình. Chỉ intern khi thật cần, ưu tiên literal.",
   "kw": [
    [
     "tiết kiệm",
     "memory",
     "bộ nhớ"
    ],
    [
     "giới hạn",
     "limited"
    ],
    [
     "outofmemory",
     "oom"
    ],
    [
     "chậm",
     "slow"
    ],
    [
     "động",
     "dynamic",
     "vòng lặp"
    ]
   ]
  },
  {
   "q": "Có những cách nào để chuyển String sang số nguyên?",
   "a": "Integer.parseInt(str) trả về int; Integer.valueOf(str) trả về Integer object (rồi unboxing); Integer.decode(str) hỗ trợ hex/octal như \"0xFF\" -> 255. Cần bắt NumberFormatException khi chuỗi không hợp lệ. Kiểu khác: Double.parseDouble, Float.parseFloat, Long.parseLong.",
   "kw": [
    [
     "parseint"
    ],
    [
     "valueof"
    ],
    [
     "decode"
    ],
    [
     "numberformatexception"
    ]
   ]
  },
  {
   "q": "Hãy nêu các best practice khi xử lý chuỗi.",
   "a": "Dùng StringBuilder thay vì nối chuỗi bằng + trong vòng lặp; dùng literal khi có thể; dùng equals() chứ không ==; kiểm tra null trước (hoặc Optional); dùng String.join/StringJoiner để nối; compile Pattern regex một lần thay vì gọi matches() nhiều lần.",
   "kw": [
    [
     "stringbuilder"
    ],
    [
     "literal"
    ],
    [
     "equals"
    ],
    [
     "null"
    ],
    [
     "join",
     "stringjoiner"
    ],
    [
     "pattern",
     "regex"
    ]
   ]
  },
  {
   "q": "Viết cách đảo ngược một chuỗi trong Java.",
   "a": "Cách đơn giản: new StringBuilder(str).reverse().toString(). Ngoài ra có thể toCharArray() rồi dùng hai con trỏ left/right hoán đổi cho tới khi gặp nhau, hoặc đệ quy reverse(str.substring(1)) + str.charAt(0), hoặc Stream reduce.",
   "kw": [
    [
     "stringbuilder",
     "reverse"
    ],
    [
     "tochararray",
     "vòng lặp",
     "hai con trỏ",
     "left",
     "right"
    ],
    [
     "đệ quy",
     "recursion"
    ]
   ]
  },
  {
   "q": "Đếm số lần một ký tự xuất hiện trong chuỗi bằng những cách nào?",
   "a": "Vòng lặp charAt() với biến đếm; str.length() - str.replace(String.valueOf(ch), \"\").length(); stream: (int) str.chars().filter(c -> c == ch).count(); hoặc regex replaceAll(\"[^ch]\", \"\").length().",
   "kw": [
    [
     "vòng lặp",
     "charat",
     "loop"
    ],
    [
     "replace"
    ],
    [
     "chars",
     "stream"
    ],
    [
     "regex",
     "replaceall"
    ]
   ]
  },
  {
   "q": "Immutable Class là gì và cách tạo?",
   "a": "Là class mà đối tượng không thể thay đổi trạng thái sau khi tạo (String, Integer, LocalDate, BigDecimal). Cách tạo: khai báo class final; mọi field private final; không có setter; khởi tạo field qua constructor; với field mutable (Date, List) thì deep copy trong constructor và getter.",
   "kw": [
    [
     "final"
    ],
    [
     "private"
    ],
    [
     "setter",
     "không có setter"
    ],
    [
     "constructor"
    ],
    [
     "deep copy",
     "copy"
    ]
   ]
  },
  {
   "q": "Vì sao cần dùng Immutable Class?",
   "a": "Thread-safe không cần synchronization, dễ cache, phù hợp làm key HashMap/HashSet vì hashCode không đổi, tránh side effects khi truyền object vào method.",
   "kw": [
    [
     "thread-safe",
     "thread safe"
    ],
    [
     "cache"
    ],
    [
     "hashmap",
     "key",
     "hashset"
    ],
    [
     "side effect",
     "tác dụng phụ"
    ]
   ]
  },
  {
   "q": "Vì sao ImmutablePerson phải copy list trong constructor và getter?",
   "a": "Nếu lưu trực tiếp List được truyền vào hoặc trả về trực tiếp field, bên ngoài vẫn có thể sửa list và phá vỡ tính bất biến. Copy (new ArrayList<>(hobbies)) ở constructor và getter ngăn việc thay đổi từ bên ngoài.",
   "kw": [
    [
     "copy",
     "bản sao"
    ],
    [
     "mutable",
     "sửa",
     "thay đổi"
    ],
    [
     "constructor"
    ],
    [
     "getter"
    ]
   ]
  },
  {
   "q": "So sánh String với StringBuffer, và StringBuilder với StringBuffer.",
   "a": "String immutable, chậm khi nối nhiều; StringBuffer mutable, nhanh hơn String cho nối nhiều và thread-safe, dùng khi đa luồng. StringBuffer thread-safe nhưng chậm hơn StringBuilder do synchronization; StringBuilder nhanh hơn, không thread-safe. Khuyến nghị: dùng StringBuilder trừ khi thực sự cần thread-safety.",
   "kw": [
    [
     "immutable",
     "mutable"
    ],
    [
     "thread-safe",
     "thread safe"
    ],
    [
     "synchroniz",
     "đồng bộ"
    ],
    [
     "stringbuilder nhanh",
     "nhanh hơn",
     "faster"
    ],
    [
     "khuyến nghị",
     "stringbuilder"
    ]
   ]
  },
  {
   "q": "Vì sao nối chuỗi bằng += trong vòng lặp là không tốt và cách khắc phục?",
   "a": "Mỗi lần += tạo một String mới (vì immutable) nên với vòng lặp lớn tạo rất nhiều object tạm, chậm và tốn bộ nhớ. Dùng StringBuilder.append rồi toString() ở cuối để chỉ thao tác trên một object.",
   "kw": [
    [
     "+=",
     "nối",
     "concat"
    ],
    [
     "string mới",
     "object mới",
     "nhiều object"
    ],
    [
     "stringbuilder"
    ],
    [
     "append"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "String khác StringBuilder ở điểm cơ bản nào?",
   "o": [
    "String immutable, StringBuilder mutable",
    "String mutable, StringBuilder immutable",
    "Cả hai đều immutable",
    "Cả hai đều synchronized"
   ],
   "a": 0,
   "e": "Mỗi thao tác 'thay đổi' của String tạo object mới."
  },
  {
   "q": "Lớp nào trong ba lớp String/StringBuilder/StringBuffer KHÔNG thread-safe?",
   "o": [
    "String",
    "StringBuilder",
    "StringBuffer",
    "Cả String và StringBuffer"
   ],
   "a": 1,
   "e": "StringBuilder không đồng bộ."
  },
  {
   "q": "StringBuffer thread-safe nhờ cơ chế nào?",
   "o": [
    "Bất biến (immutable)",
    "Dùng ThreadLocal",
    "Các phương thức public được synchronized",
    "Chạy trên một thread riêng"
   ],
   "a": 2,
   "e": "Đồng bộ hóa kéo theo overhead hiệu năng."
  },
  {
   "q": "Vì sao String thread-safe?",
   "o": [
    "Vì các method đều synchronized",
    "Vì nằm trong stack",
    "Vì luôn nằm trong String pool",
    "Vì immutable nên không có xung đột dữ liệu"
   ],
   "a": 3,
   "e": "Không thể thay đổi nên chia sẻ an toàn."
  },
  {
   "q": "Đoạn code sau cho kết quả thế nào?\nStringBuilder sb = new StringBuilder();\nfor (int i=0;i<1000;i++) new Thread(() -> sb.append(\"x\")).start();\n(sau khi các thread chạy xong, sb.length() là bao nhiêu?)",
   "o": [
    "Độ dài có thể không đúng 1000 do race condition",
    "Chắc chắn đúng 1000 ký tự",
    "Lỗi biên dịch",
    "Luôn ném exception"
   ],
   "a": 0,
   "e": "StringBuilder không thread-safe."
  },
  {
   "q": "Nếu thay StringBuilder bằng StringBuffer trong ví dụ trên (và đợi các thread xong), kết quả?",
   "o": [
    "Có thể thiếu ký tự",
    "1000 ký tự 'x'",
    "Lỗi biên dịch",
    "Luôn ném exception"
   ],
   "a": 1,
   "e": "append của StringBuffer được synchronized."
  },
  {
   "q": "Cách nối chuỗi nhanh nhất trong môi trường đơn luồng với nhiều thao tác là gì?",
   "o": [
    "String với toán tử +",
    "StringBuffer",
    "StringBuilder",
    "String.concat() lặp nhiều lần"
   ],
   "a": 2,
   "e": "StringBuilder không có overhead đồng bộ."
  },
  {
   "q": "Điều nào đúng về hiệu năng của StringBuffer?",
   "o": [
    "Nhanh hơn StringBuilder",
    "Chậm hơn String",
    "Không nối được chuỗi",
    "Chậm hơn StringBuilder do synchronization"
   ],
   "a": 3,
   "e": "Đổi lại có thread-safety."
  },
  {
   "q": "Bạn nên dùng lớp nào khi xây chuỗi trong một method cục bộ (một thread)?",
   "o": [
    "StringBuilder",
    "StringBuffer",
    "String với +=",
    "char[] cố định bắt buộc"
   ],
   "a": 0,
   "e": "Khuyến nghị dùng StringBuilder trừ khi cần thread-safety."
  },
  {
   "q": "Sau đoạn code: String s1 = \"Hello\"; String s2 = s1.toUpperCase(); s1 là gì?",
   "o": [
    "\"HELLO\"",
    "\"Hello\"",
    "null",
    "Lỗi biên dịch"
   ],
   "a": 1,
   "e": "String immutable, toUpperCase trả về String mới."
  },
  {
   "q": "Nhận định nào KHÔNG phải lý do String immutable?",
   "o": [
    "Thread-safety",
    "Security (mật khẩu, URL, tên file)",
    "Giúp tăng dung lượng bộ nhớ của heap",
    "Dùng làm key HashMap với hashcode ổn định"
   ],
   "a": 2,
   "e": "Immutable không làm tăng dung lượng heap."
  },
  {
   "q": "Vì sao String an toàn khi làm key của HashMap?",
   "o": [
    "Vì String luôn nằm trong stack",
    "Vì String luôn có hash = 0",
    "Vì HashMap sao chép String mỗi lần",
    "hashCode không thay đổi vì nội dung không đổi"
   ],
   "a": 3,
   "e": "Hash code được cache và ổn định."
  },
  {
   "q": "Trong implementation cổ điển của String, mảng giá trị được khai báo thế nào?",
   "o": [
    "private final (và class là final)",
    "public static",
    "protected volatile",
    "public final có setter"
   ],
   "a": 0,
   "e": "Không có setter, class final để chống kế thừa."
  },
  {
   "q": "Kết quả của:\nString s1 = \"Hello\"; String s2 = \"Hello\";\ns1 == s2",
   "o": [
    "false",
    "true",
    "Lỗi biên dịch",
    "Phụ thuộc JVM nhưng thường false"
   ],
   "a": 1,
   "e": "Cả hai cùng trỏ object trong String pool."
  },
  {
   "q": "Kết quả của:\nString a = new String(\"Hello\"); String b = new String(\"Hello\");\na == b và a.equals(b)",
   "o": [
    "true và true",
    "true và false",
    "false và true",
    "false và false"
   ],
   "a": 2,
   "e": "== so sánh tham chiếu, equals so sánh nội dung."
  },
  {
   "q": "equals() khác equalsIgnoreCase() ở điểm nào?",
   "o": [
    "equals so sánh tham chiếu, equalsIgnoreCase so sánh nội dung",
    "equals chỉ dùng cho số",
    "Hai phương thức hoàn toàn giống nhau",
    "equals phân biệt hoa/thường, equalsIgnoreCase thì không"
   ],
   "a": 3,
   "e": "\"Hello\".equals(\"hello\") là false; equalsIgnoreCase là true."
  },
  {
   "q": "Khi nào dùng == với String là hợp lý theo tài liệu?",
   "o": [
    "Khi muốn kiểm tra hai biến có trỏ cùng một object không",
    "Khi so sánh nội dung hai chuỗi",
    "Khi so sánh không phân biệt hoa thường",
    "Khi so sánh với null mới được"
   ],
   "a": 0,
   "e": "== so sánh địa chỉ/tham chiếu."
  },
  {
   "q": "String Pool nằm ở đâu theo tài liệu?",
   "o": [
    "Trong stack của mỗi thread",
    "Một vùng đặc biệt trong Java heap",
    "Trong file hệ thống",
    "Trong CPU cache"
   ],
   "a": 1,
   "e": "Pool lưu các String literal trong heap."
  },
  {
   "q": "Đoạn code:\nString s1=\"Hello\"; String s3=new String(\"Hello\");\ns1 == s3 là gì?",
   "o": [
    "true",
    "Ném exception",
    "false",
    "Lỗi biên dịch"
   ],
   "a": 2,
   "e": "new String tạo object riêng trong heap, không phải object trong pool."
  },
  {
   "q": "Khi tạo literal \"Hello\" lần thứ hai, JVM làm gì?",
   "o": [
    "Tạo một object String mới trong pool",
    "Ném exception vì trùng",
    "Tạo object trong stack",
    "Trả về reference tới String đã có trong pool"
   ],
   "a": 3,
   "e": "Pool tái sử dụng String trùng lặp."
  },
  {
   "q": "Kết quả của:\nString s1=new String(\"Hello\"); String s2=s1.intern(); String s3=\"Hello\"; s2 == s3",
   "o": [
    "true",
    "false",
    "Ném exception",
    "Lỗi biên dịch"
   ],
   "a": 0,
   "e": "intern() trả về object trong pool, cùng object với literal."
  },
  {
   "q": "Phương thức intern() làm gì?",
   "o": [
    "Tạo một bản sao String độc lập",
    "Đưa String vào pool hoặc trả về String tương ứng đã có trong pool",
    "Chuyển String thành chữ hoa",
    "Xóa String khỏi pool"
   ],
   "a": 1,
   "e": "Nhờ intern các chuỗi trùng chia sẻ cùng object."
  },
  {
   "q": "Rủi ro khi intern quá nhiều String động trong vòng lặp là gì?",
   "o": [
    "Làm String trở nên mutable",
    "Gây deadlock",
    "Có thể gây OutOfMemoryError và chậm chương trình",
    "Gây lỗi cú pháp"
   ],
   "a": 2,
   "e": "Pool có kích thước giới hạn."
  },
  {
   "q": "Best practice về intern() là gì?",
   "o": [
    "Luôn intern mọi String",
    "Intern mọi dữ liệu người dùng nhập",
    "Dùng intern để so sánh số",
    "Chỉ intern khi thực sự cần, tránh intern String tạo động"
   ],
   "a": 3,
   "e": "Ưu tiên string literal."
  },
  {
   "q": "Integer.parseInt(\"123\") trả về kiểu gì?",
   "o": [
    "int",
    "Integer",
    "String",
    "long"
   ],
   "a": 0,
   "e": "parseInt trả về primitive int; valueOf trả về Integer."
  },
  {
   "q": "Integer.valueOf(\"123\") khác parseInt ở điểm nào?",
   "o": [
    "Trả về double",
    "Trả về Integer object thay vì int",
    "Không ném NumberFormatException",
    "Chỉ chấp nhận số âm"
   ],
   "a": 1,
   "e": "Sau đó có thể unboxing thành int."
  },
  {
   "q": "Integer.decode(\"0xFF\") trả về?",
   "o": [
    "15",
    "0",
    "255",
    "Ném NumberFormatException"
   ],
   "a": 2,
   "e": "decode hỗ trợ hex/octal."
  },
  {
   "q": "Integer.parseInt(\"abc\") sẽ xảy ra gì?",
   "o": [
    "Trả về 0",
    "Trả về null",
    "Trả về -1",
    "Ném NumberFormatException"
   ],
   "a": 3,
   "e": "Cần bắt NumberFormatException."
  },
  {
   "q": "Lệnh nào chuyển chuỗi thành số thực double?",
   "o": [
    "Double.parseDouble(\"123.45\")",
    "Integer.parseInt(\"123.45\")",
    "Long.parseLong(\"123.45\")",
    "Integer.decode(\"123.45\")"
   ],
   "a": 0,
   "e": "parseInt/parseLong không nhận số thập phân."
  },
  {
   "q": "Cách nào tốt nhất để nối 1000 chuỗi trong vòng lặp?",
   "o": [
    "result += \"x\" mỗi vòng",
    "StringBuilder.append rồi toString()",
    "new String(result + \"x\")",
    "result.concat không gán lại"
   ],
   "a": 1,
   "e": "+= tạo String mới mỗi vòng."
  },
  {
   "q": "Cách nào nối chuỗi với dấu phân cách trong Java 8+?",
   "o": [
    "String.merge()",
    "String.glue()",
    "String.join(\", \", \"a\", \"b\", \"c\")",
    "Arrays.concat()"
   ],
   "a": 2,
   "e": "String.join hoặc StringJoiner cho kết quả a, b, c."
  },
  {
   "q": "Về regex, best practice là gì?",
   "o": [
    "Gọi str.matches() trong mỗi vòng lặp",
    "Không bao giờ dùng regex",
    "Luôn tạo Pattern mới mỗi lần",
    "Compile Pattern một lần rồi tái sử dụng"
   ],
   "a": 3,
   "e": "matches() compile lại pattern mỗi lần gọi."
  },
  {
   "q": "Cách kiểm tra null an toàn trước khi dùng String?",
   "o": [
    "str != null && !str.isEmpty()",
    "str.isEmpty() && str != null",
    "str == \"\"",
    "str.length() > 0 trước khi kiểm tra null"
   ],
   "a": 0,
   "e": "Kiểm tra null trước để tránh NullPointerException."
  },
  {
   "q": "Đoạn code nào đảo chuỗi đúng?",
   "o": [
    "str.reverse()",
    "new StringBuilder(str).reverse().toString()",
    "Arrays.reverse(str)",
    "str.toReverse()"
   ],
   "a": 1,
   "e": "String không có phương thức reverse; dùng StringBuilder."
  },
  {
   "q": "Đảo ngược String bằng đệ quy thì công thức nào đúng?",
   "o": [
    "reverse(str.substring(1)) + str.charAt(1)",
    "str.charAt(0) + reverse(str.substring(1))",
    "reverse(str.substring(1)) + str.charAt(0)",
    "reverse(str) + str.charAt(0)"
   ],
   "a": 2,
   "e": "Đặt ký tự đầu ra cuối của kết quả đảo phần còn lại."
  },
  {
   "q": "Cách đảo chuỗi bằng vòng lặp (toCharArray) hoạt động ra sao?",
   "o": [
    "Duyệt một chiều và nối vào String",
    "Dùng sort() trên mảng",
    "Dùng hash để đảo",
    "Dùng hai con trỏ left và right hoán đổi cho đến khi gặp nhau"
   ],
   "a": 3,
   "e": "Hoán đổi chars[left] với chars[right] và tiến hai con trỏ."
  },
  {
   "q": "countChar(\"hello world\", 'l') trả về?",
   "o": [
    "3",
    "2",
    "1",
    "4"
   ],
   "a": 0,
   "e": "Có 3 ký tự 'l': he-ll-o wor-l-d."
  },
  {
   "q": "Công thức str.length() - str.replace(String.valueOf(ch), \"\").length() tính gì?",
   "o": [
    "Vị trí xuất hiện đầu tiên",
    "Số lần xuất hiện của ký tự ch",
    "Độ dài chuỗi sau khi đảo",
    "Số ký tự khác ch"
   ],
   "a": 1,
   "e": "Phần độ dài giảm đi chính là số ký tự bị xóa."
  },
  {
   "q": "Cách nào dùng stream để đếm ký tự?",
   "o": [
    "str.stream().count(ch)",
    "Stream.of(str).count(ch)",
    "(int) str.chars().filter(c -> c == ch).count()",
    "str.chars().sum(ch)"
   ],
   "a": 2,
   "e": "chars() trả IntStream, filter rồi count."
  },
  {
   "q": "Yêu cầu nào KHÔNG thuộc cách tạo Immutable Class?",
   "o": [
    "Khai báo class là final",
    "Field private final",
    "Khởi tạo field qua constructor",
    "Cung cấp setter cho mọi field"
   ],
   "a": 3,
   "e": "Immutable class không có setter."
  },
  {
   "q": "Vì sao khai báo Immutable Class là final?",
   "o": [
    "Ngăn việc kế thừa làm thay đổi tính bất biến",
    "Để class chạy nhanh hơn",
    "Để có thể serialize",
    "Để dùng được generic"
   ],
   "a": 0,
   "e": "Subclass có thể thêm trạng thái mutable."
  },
  {
   "q": "Đâu KHÔNG phải ví dụ về class immutable trong Java?",
   "o": [
    "String",
    "StringBuilder",
    "Integer",
    "BigDecimal"
   ],
   "a": 1,
   "e": "StringBuilder là mutable."
  },
  {
   "q": "Với field mutable (List), class immutable xử lý ra sao?",
   "o": [
    "Gán trực tiếp tham chiếu",
    "Khai báo public",
    "Copy trong constructor và getter",
    "Không dùng field mutable bằng cách cấm tuyệt đối"
   ],
   "a": 2,
   "e": "Tránh để bên ngoài sửa trạng thái qua tham chiếu."
  },
  {
   "q": "Lợi ích nào là của Immutable Class?",
   "o": [
    "Luôn nhanh hơn mutable",
    "Tiết kiệm bộ nhớ trong mọi trường hợp",
    "Có thể sửa state qua setter",
    "Thread-safe, dễ cache, dùng làm key HashMap"
   ],
   "a": 3,
   "e": "Giá trị không đổi nên các lợi ích này đạt được."
  },
  {
   "q": "String và StringBuffer khác nhau thế nào?",
   "o": [
    "String immutable, StringBuffer mutable và thread-safe",
    "String mutable, StringBuffer immutable",
    "Cả hai immutable",
    "Cả hai không thread-safe"
   ],
   "a": 0,
   "e": "StringBuffer thay đổi nội dung trên cùng một object."
  },
  {
   "q": "Khuyến nghị chung giữa StringBuilder và StringBuffer?",
   "o": [
    "Luôn dùng StringBuffer",
    "Dùng StringBuilder, chỉ dùng StringBuffer khi thực sự cần thread-safety",
    "Luôn dùng String",
    "Không dùng cả hai"
   ],
   "a": 1,
   "e": "Trong một method thường không cần đồng bộ."
  }
 ]
};
