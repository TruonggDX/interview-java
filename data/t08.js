window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t08"] = {
 "essays": [
  {
   "q": "Reflection trong Java là gì?",
   "a": "Reflection là API cho phép chương trình kiểm tra và sửa đổi cấu trúc, hành vi của chính nó tại runtime. Thay vì làm việc trực tiếp với code, ta làm việc với các đối tượng metadata mô tả class, method, field...",
   "kw": [
    [
     "runtime",
     "thời điểm chạy"
    ],
    [
     "metadata"
    ],
    [
     "class",
     "lớp"
    ],
    [
     "method",
     "phương thức",
     "field",
     "trường"
    ]
   ]
  },
  {
   "q": "Reflection cho phép truy cập những thông tin nào của một chương trình?",
   "a": "Các phương thức và trường (fields) có trên một lớp, các interface mà lớp implement, và các annotation được giữ lại ở runtime (RetentionPolicy.RUNTIME) trên class, field, method.",
   "kw": [
    [
     "method",
     "phương thức"
    ],
    [
     "field",
     "trường"
    ],
    [
     "interface"
    ],
    [
     "annotation"
    ]
   ]
  },
  {
   "q": "Khi nào nên dùng Reflection?",
   "a": "Thường dùng trong framework và thư viện cần linh hoạt, làm việc với code người dùng mà không biết trước cấu trúc của nó. Do chi phí hiệu suất và code khó hiểu nên không nên lạm dụng trong code nghiệp vụ thông thường.",
   "kw": [
    [
     "framework",
     "thư viện",
     "library"
    ],
    [
     "không biết trước",
     "linh hoạt",
     "flexib"
    ],
    [
     "hiệu suất",
     "performance"
    ]
   ]
  },
  {
   "q": "Spring dùng Reflection như thế nào trong Dependency Injection?",
   "a": "Spring quét các lớp để tìm annotation như @Component, @Autowired bằng reflection. Sau đó tự khởi tạo các bean và inject chúng vào field hoặc constructor được đánh dấu @Autowired.",
   "kw": [
    [
     "quét",
     "scan"
    ],
    [
     "@component",
     "@autowired",
     "annotation"
    ],
    [
     "bean",
     "khởi tạo",
     "instance"
    ],
    [
     "inject",
     "tiêm"
    ]
   ]
  },
  {
   "q": "Jackson/Gson dùng Reflection như thế nào khi serialize/deserialize?",
   "a": "Khi chuyển object sang JSON, thư viện duyệt các field bằng reflection, đọc tên và giá trị để tạo cặp key-value. Khi chuyển JSON về object, nó tạo instance của lớp và gán giá trị vào các field tương ứng.",
   "kw": [
    [
     "field",
     "trường"
    ],
    [
     "tên",
     "key",
     "name"
    ],
    [
     "tạo instance",
     "khởi tạo",
     "instance"
    ],
    [
     "gán",
     "set",
     "assign"
    ]
   ]
  },
  {
   "q": "Spring MVC và Hibernate dùng Reflection để làm gì?",
   "a": "Spring MVC dựa vào routing rule, dùng reflection tìm controller method tương ứng với URL, kiểm tra signature rồi invoke để xử lý request. Hibernate dùng reflection để ánh xạ cột bảng với field hoặc getter/setter của Entity, đọc các annotation @Entity, @Table, @Column.",
   "kw": [
    [
     "invoke",
     "gọi"
    ],
    [
     "controller",
     "mvc"
    ],
    [
     "ánh xạ",
     "mapping",
     "map"
    ],
    [
     "@entity",
     "@column",
     "@table",
     "annotation"
    ],
    [
     "hibernate",
     "orm"
    ]
   ]
  },
  {
   "q": "JUnit dùng Reflection như thế nào?",
   "a": "JUnit dùng reflection để tìm tất cả các phương thức được đánh dấu annotation @Test rồi thực thi chúng.",
   "kw": [
    [
     "@test",
     "annotation"
    ],
    [
     "tìm",
     "scan",
     "quét"
    ],
    [
     "thực thi",
     "invoke",
     "chạy"
    ]
   ]
  },
  {
   "q": "Nêu các nhược điểm của Reflection.",
   "a": "Hiệu suất kém hơn đáng kể so với gọi trực tiếp; phá vỡ tính đóng gói (encapsulation) vì có thể truy cập cả field/method private; kém an toàn vì lỗi chỉ bị phát hiện ở runtime thay vì lúc biên dịch.",
   "kw": [
    [
     "hiệu suất",
     "performance",
     "chậm"
    ],
    [
     "đóng gói",
     "encapsulation",
     "private"
    ],
    [
     "runtime"
    ],
    [
     "biên dịch",
     "compile"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Reflection trong Java cho phép làm gì?",
   "o": [
    "Chỉ đọc code nguồn lúc biên dịch",
    "Kiểm tra và sửa đổi cấu trúc, hành vi của chương trình tại runtime",
    "Tự động tối ưu bytecode lúc build",
    "Chuyển đổi Java sang ngôn ngữ khác"
   ],
   "a": 1,
   "e": "Reflection làm việc với metadata của class/method/field ở runtime."
  },
  {
   "q": "Khi dùng Reflection, ta làm việc trực tiếp với đối tượng nào?",
   "o": [
    "Chỉ các biến primitive",
    "Chỉ file .java gốc",
    "Các đối tượng metadata mô tả class, method, field",
    "Chỉ các thread đang chạy"
   ],
   "a": 2,
   "e": "Thay vì code trực tiếp, ta thao tác trên metadata như Class, Method, Field."
  },
  {
   "q": "Thông tin nào KHÔNG được Reflection cung cấp theo tài liệu?",
   "o": [
    "Các field và method của một lớp",
    "Các interface mà lớp implement",
    "Các annotation giữ lại ở runtime",
    "Nội dung chi tiết ổ đĩa của máy chủ"
   ],
   "a": 3,
   "e": "Reflection chỉ cung cấp thông tin về cấu trúc chương trình Java."
  },
  {
   "q": "Annotation nào truy cập được qua Reflection?",
   "o": [
    "Annotation được giữ lại ở runtime",
    "Mọi annotation kể cả loại bị loại ở source",
    "Chỉ annotation của JDK",
    "Không có annotation nào"
   ],
   "a": 0,
   "e": "Chỉ annotation có retention runtime mới đọc được lúc chạy."
  },
  {
   "q": "Reflection được dùng chủ yếu ở đâu?",
   "o": [
    "Các vòng lặp tính toán hiệu năng cao",
    "Framework và thư viện cần làm việc với code chưa biết trước cấu trúc",
    "Code thao tác số học đơn giản",
    "Chỉ trong lớp main"
   ],
   "a": 1,
   "e": "Framework cần linh hoạt nên dùng reflection."
  },
  {
   "q": "Spring dùng Reflection trong DI để làm gì?",
   "o": [
    "Biên dịch lại code lúc runtime",
    "Chạy câu lệnh SQL",
    "Quét class tìm @Component/@Autowired, tạo bean và inject",
    "Mã hóa mật khẩu"
   ],
   "a": 2,
   "e": "DI container dùng reflection để khởi tạo và tiêm dependency."
  },
  {
   "q": "Annotation nào được Spring dùng để đánh dấu nơi cần tiêm dependency?",
   "o": [
    "@Test",
    "@Entity",
    "@FunctionalInterface",
    "@Autowired"
   ],
   "a": 3,
   "e": "@Autowired đánh dấu field/constructor cần inject."
  },
  {
   "q": "Jackson/Gson chuyển object sang JSON bằng cách nào?",
   "o": [
    "Duyệt các field bằng reflection, đọc tên và giá trị",
    "Gọi toString() của object",
    "Sao chép bộ nhớ thô của object",
    "Đọc file .class bằng tay"
   ],
   "a": 0,
   "e": "Reflection cho phép lấy tên và giá trị field để tạo cặp key-value."
  },
  {
   "q": "Khi chuyển JSON thành object Java, thư viện dùng reflection để làm gì?",
   "o": [
    "Chỉ kiểm tra cú pháp JSON",
    "Tạo instance của lớp và gán giá trị vào field tương ứng",
    "Xóa các field không dùng",
    "Biên dịch JSON thành bytecode"
   ],
   "a": 1,
   "e": "Deserialization cần tạo object và set field."
  },
  {
   "q": "Spring MVC dùng Reflection ở bước nào?",
   "o": [
    "Mở kết nối database",
    "Render HTML bằng trình duyệt",
    "Tìm và invoke controller method tương ứng với URL",
    "Nén tài nguyên tĩnh"
   ],
   "a": 2,
   "e": "Framework tìm method, kiểm tra signature rồi gọi invoke."
  },
  {
   "q": "Hibernate dùng Reflection để làm gì?",
   "o": [
    "Mã hóa dữ liệu trong bảng",
    "Tạo kết nối mạng",
    "Tăng tốc truy vấn bằng index",
    "Ánh xạ cột trong bảng với field/getter/setter của Entity"
   ],
   "a": 3,
   "e": "ORM dùng reflection để mapping và đọc @Entity, @Table, @Column."
  },
  {
   "q": "Annotation nào Hibernate đọc để biết cách ánh xạ?",
   "o": [
    "@Column",
    "@Test",
    "@Component",
    "@FunctionalInterface"
   ],
   "a": 0,
   "e": "@Entity, @Table, @Column dùng để mapping."
  },
  {
   "q": "JUnit tìm các test method bằng cách nào?",
   "o": [
    "Đọc tên file test trong thư mục",
    "Dùng reflection tìm method có annotation @Test",
    "Gọi tất cả method public theo thứ tự cố định",
    "Dùng regex trên mã nguồn lúc build"
   ],
   "a": 1,
   "e": "JUnit quét và thực thi các method đánh dấu @Test."
  },
  {
   "q": "Nhược điểm hiệu suất của Reflection là gì?",
   "o": [
    "Nhanh hơn gọi trực tiếp",
    "Chỉ chậm khi dùng với String",
    "Chậm hơn đáng kể so với gọi phương thức trực tiếp",
    "Không có ảnh hưởng hiệu suất"
   ],
   "a": 2,
   "e": "Reflection có overhead lớn hơn so với lời gọi trực tiếp."
  },
  {
   "q": "Reflection ảnh hưởng thế nào đến tính đóng gói (encapsulation)?",
   "o": [
    "Tăng cường tính đóng gói",
    "Không thể truy cập thành viên public",
    "Chỉ cấm truy cập static",
    "Có thể truy cập và sửa cả field/method private"
   ],
   "a": 3,
   "e": "Reflection phá vỡ encapsulation."
  },
  {
   "q": "Vì sao Reflection được coi là kém an toàn?",
   "o": [
    "Lỗi thường chỉ phát hiện ở runtime thay vì lúc biên dịch",
    "Vì luôn cần quyền root",
    "Vì bắt buộc dùng native code",
    "Vì không hỗ trợ exception"
   ],
   "a": 0,
   "e": "Gọi method qua tên chuỗi không được compiler kiểm tra."
  },
  {
   "q": "Ví dụ nào là lý do hợp lý để dùng Reflection?",
   "o": [
    "Cộng hai số nguyên trong service nghiệp vụ",
    "Viết thư viện serialization xử lý class bất kỳ do người dùng định nghĩa",
    "Gọi getter của một class đã biết trước ở nhiều chỗ",
    "Vòng lặp xử lý hàng triệu phần tử cần tối ưu"
   ],
   "a": 1,
   "e": "Thư viện chung không biết trước cấu trúc class người dùng."
  },
  {
   "q": "Phát biểu nào SAI về Reflection?",
   "o": [
    "Reflection hữu ích cho framework DI",
    "Reflection có thể đọc annotation runtime",
    "Reflection nhanh hơn và an toàn hơn gọi phương thức trực tiếp",
    "Reflection có chi phí hiệu suất"
   ],
   "a": 2,
   "e": "Reflection chậm hơn và kém an toàn kiểu hơn gọi trực tiếp."
  },
  {
   "q": "Vì sao Spring có thể tạo bean mà code người dùng không viết new?",
   "o": [
    "Vì mọi class đều tự được JVM tạo sẵn",
    "Vì Spring sửa file .java",
    "Vì bean là static",
    "Dùng reflection để khởi tạo đối tượng từ class được đánh dấu"
   ],
   "a": 3,
   "e": "Container khởi tạo instance qua reflection."
  },
  {
   "q": "Trong Spring MVC, 'kiểm tra signature' của controller method nhằm mục đích gì?",
   "o": [
    "Biết method nhận tham số gì (ví dụ HttpServletRequest) để truyền đúng khi invoke",
    "Kiểm tra chữ ký số của file jar",
    "Mã hóa tham số",
    "Đổi tên method"
   ],
   "a": 0,
   "e": "Signature cho biết kiểu tham số cần truyền vào."
  },
  {
   "q": "Cách nào KHÔNG phải là cách lấy đối tượng Class trong Java?",
   "o": [
    "Class.forName(\"com.example.User\")",
    "user.getClass()",
    "User.class",
    "User.getClassObject()"
   ],
   "a": 3,
   "e": "Có ba cách chuẩn: Class.forName(name), obj.getClass() và literal Type.class; getClassObject() không tồn tại."
  },
  {
   "q": "Để đọc/ghi một field private bằng Reflection cần làm gì?",
   "o": [
    "Gọi field.setAccessible(true) trước khi get/set",
    "Đổi field thành public trong file .class bằng tay",
    "Dùng getMethod thay cho getDeclaredField",
    "Không thể làm được trong bất kỳ trường hợp nào"
   ],
   "a": 0,
   "e": "getDeclaredField trả cả field private; setAccessible(true) bỏ qua kiểm tra truy cập (trừ khi module system chặn, vd class nội bộ JDK từ Java 17)."
  },
  {
   "q": "Cách nào giảm chi phí hiệu suất khi dùng Reflection lặp lại nhiều lần?",
   "o": [
    "Gọi Class.forName mỗi lần cho chắc chắn",
    "Cache các đối tượng Method/Field đã lookup",
    "Luôn dùng getDeclaredMethods() thay vì getMethod()",
    "Bọc mỗi lời gọi trong synchronized"
   ],
   "a": 1,
   "e": "Việc lookup (tìm Method/Field theo tên) là phần tốn kém; lookup một lần rồi tái sử dụng."
  }
 ]
};
