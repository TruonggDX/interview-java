window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t09"] = {
 "essays": [
  {
   "q": "Try-with-resources là gì?",
   "a": "Là cơ chế xử lý ngoại lệ từ Java 7, tự động đóng tài nguyên sau khi dùng. Tài nguyên được khai báo trong dấu () ngay sau từ khóa try và lớp của nó phải implement AutoCloseable (hoặc Closeable).",
   "kw": [
    [
     "java 7"
    ],
    [
     "tự động",
     "automatic"
    ],
    [
     "close"
    ],
    [
     "autocloseable",
     "closeable"
    ],
    [
     "try"
    ]
   ]
  },
  {
   "q": "Try-with-resources hoạt động như thế nào?",
   "a": "Tài nguyên được khai báo và khởi tạo trong cặp ngoặc đơn sau try. Khi khối try kết thúc, dù bình thường hay do exception, phương thức close() của tài nguyên được tự động gọi.",
   "kw": [
    [
     "ngoặc",
     "()",
     "parenthes"
    ],
    [
     "close"
    ],
    [
     "kết thúc",
     "exception",
     "bình thường"
    ],
    [
     "tự động",
     "automatic"
    ]
   ]
  },
  {
   "q": "Try-with-resources có lợi ích gì so với dùng finally?",
   "a": "Code sạch và an toàn hơn: loại bỏ khối finally chỉ để đóng tài nguyên, tránh quên đóng hoặc xử lý sai exception phát sinh ngay trong finally (phải lồng thêm try-catch khi close()).",
   "kw": [
    [
     "sạch",
     "gọn",
     "clean"
    ],
    [
     "finally"
    ],
    [
     "quên",
     "forget",
     "leak"
    ],
    [
     "an toàn",
     "safe"
    ]
   ]
  },
  {
   "q": "Viết ví dụ đọc file bằng try-with-resources.",
   "a": "try (BufferedReader br = new BufferedReader(new FileReader(\"path/to/file\"))) {\n  System.out.println(br.readLine());\n} catch (IOException e) { e.printStackTrace(); }\nbr.close() được gọi tự động khi thoát khối try.",
   "kw": [
    [
     "try ("
    ],
    [
     "bufferedreader",
     "filereader"
    ],
    [
     "ioexception",
     "catch"
    ],
    [
     "close"
    ]
   ]
  },
  {
   "q": "Phương thức sau trả về gì? try { return true; } finally { return false; }",
   "a": "Trả về false. Khối finally luôn chạy trước khi method thực sự thoát, kể cả khi đã gặp return trong try. Return trong finally ghi đè giá trị return đã chuẩn bị ở try.",
   "kw": [
    [
     "false"
    ],
    [
     "finally"
    ],
    [
     "ghi đè",
     "override",
     "overwrite"
    ],
    [
     "return"
    ]
   ]
  },
  {
   "q": "Giải thích luồng thực thi khi finally có return.",
   "a": "Vào try, gặp return true và chuẩn bị giá trị trả về. Trước khi thoát, JVM chạy finally. Gặp return false trong finally nên ghi đè giá trị trước đó, method kết thúc và trả về false.",
   "kw": [
    [
     "try"
    ],
    [
     "finally"
    ],
    [
     "return true",
     "true"
    ],
    [
     "ghi đè",
     "override",
     "overwrite"
    ],
    [
     "false"
    ]
   ]
  },
  {
   "q": "Vì sao đặt return trong finally là bad practice?",
   "a": "Vì nó có thể che giấu (nuốt) các exception và ghi đè giá trị trả về, làm luồng điều khiển của chương trình khó hiểu và khó debug. Vì vậy nên tránh đặt return trong finally (bad practice).",
   "kw": [
    [
     "che giấu",
     "nuốt",
     "swallow",
     "hide"
    ],
    [
     "exception",
     "ngoại lệ"
    ],
    [
     "khó hiểu",
     "khó debug",
     "confusing"
    ],
    [
     "bad practice",
     "không tốt",
     "tránh"
    ]
   ]
  },
  {
   "q": "Khối finally có luôn được thực thi không và dùng để làm gì?",
   "a": "finally luôn thực thi trước khi method kết thúc, kể cả khi try/catch đã return. Thường dùng để dọn dẹp tài nguyên, nhưng với tài nguyên AutoCloseable nên ưu tiên try-with-resources.",
   "kw": [
    [
     "finally"
    ],
    [
     "luôn",
     "always"
    ],
    [
     "dọn dẹp",
     "cleanup",
     "đóng",
     "giải phóng"
    ],
    [
     "try-with-resources"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Try-with-resources được giới thiệu từ phiên bản Java nào?",
   "o": [
    "Java 5",
    "Java 8",
    "Java 7",
    "Java 11"
   ],
   "a": 2,
   "e": "Try-with-resources xuất hiện từ Java 7."
  },
  {
   "q": "Một đối tượng dùng được trong try-with-resources khi nào?",
   "o": [
    "Lớp của nó implement Serializable",
    "Lớp của nó kế thừa Thread",
    "Lớp của nó là final",
    "Lớp của nó implement AutoCloseable (hoặc Closeable)"
   ],
   "a": 3,
   "e": "Yêu cầu là AutoCloseable hoặc Closeable."
  },
  {
   "q": "Tài nguyên được khai báo ở đâu trong try-with-resources?",
   "o": [
    "Trong cặp ngoặc đơn () ngay sau từ khóa try",
    "Trong khối finally",
    "Trong mệnh đề catch",
    "Trong khai báo method"
   ],
   "a": 0,
   "e": "Cú pháp try (Resource r = ...) { }."
  },
  {
   "q": "Khi nào close() của tài nguyên được gọi?",
   "o": [
    "Chỉ khi có exception",
    "Khi khối try kết thúc, dù bình thường hay có exception",
    "Chỉ khi không có exception",
    "Chỉ khi gọi tay trong finally"
   ],
   "a": 1,
   "e": "Cơ chế đảm bảo đóng trong cả hai trường hợp."
  },
  {
   "q": "Lợi ích chính của try-with-resources là gì?",
   "o": [
    "Làm chương trình chạy không có exception",
    "Tự động bắt mọi loại exception",
    "Không cần finally chỉ để đóng tài nguyên, tránh quên đóng",
    "Tăng dung lượng heap"
   ],
   "a": 2,
   "e": "Giảm code lặp và lỗi khi đóng tài nguyên."
  },
  {
   "q": "Với cách dùng finally truyền thống, vì sao code đóng tài nguyên phức tạp?",
   "o": [
    "Vì finally không thể chứa lệnh close",
    "Vì finally chỉ chạy khi có lỗi",
    "Vì phải dùng thread riêng",
    "Vì close() cũng có thể ném exception nên phải lồng thêm try-catch"
   ],
   "a": 3,
   "e": "Ví dụ trong tài liệu phải lồng try-catch quanh br.close()."
  },
  {
   "q": "Đoạn code nào đúng cú pháp try-with-resources?",
   "o": [
    "try (BufferedReader br = new BufferedReader(new FileReader(f))) { ... }",
    "try { BufferedReader br = ...; } with (br) { ... }",
    "try BufferedReader br = new BufferedReader(...) { ... }",
    "using (BufferedReader br = ...) { ... }"
   ],
   "a": 0,
   "e": "Tài nguyên nằm trong cặp ngoặc đơn sau try."
  },
  {
   "q": "Phương thức sau trả về gì?\nboolean f(){ try { return true; } finally { return false; } }",
   "o": [
    "true",
    "false",
    "Lỗi biên dịch",
    "Ném exception"
   ],
   "a": 1,
   "e": "return trong finally ghi đè giá trị đã chuẩn bị ở try."
  },
  {
   "q": "Khối finally chạy vào lúc nào so với return trong try?",
   "o": [
    "Sau khi method đã trả về cho caller",
    "Không bao giờ chạy",
    "Trước khi method thực sự thoát",
    "Chỉ chạy nếu có exception"
   ],
   "a": 2,
   "e": "Finally luôn thực thi trước khi method kết thúc."
  },
  {
   "q": "Return trong finally ảnh hưởng thế nào đến giá trị trả về từ try?",
   "o": [
    "Bị bỏ qua hoàn toàn",
    "Gây lỗi biên dịch",
    "Trả về cả hai giá trị",
    "Ghi đè giá trị đã chuẩn bị"
   ],
   "a": 3,
   "e": "Giá trị return của finally thay thế giá trị return trước đó."
  },
  {
   "q": "Vì sao đặt return trong finally bị coi là bad practice?",
   "o": [
    "Có thể che giấu exception và làm luồng điều khiển khó hiểu",
    "Vì làm chương trình chậm đi nhiều",
    "Vì gây tràn stack",
    "Vì không biên dịch được"
   ],
   "a": 0,
   "e": "Nó nuốt exception và ghi đè kết quả."
  },
  {
   "q": "Phương thức sau trả về gì?\nint f(){ try { throw new RuntimeException(); } finally { return 1; } }",
   "o": [
    "Ném RuntimeException",
    "1 và exception bị nuốt",
    "0",
    "Lỗi biên dịch"
   ],
   "a": 1,
   "e": "return trong finally che giấu exception đang được ném."
  },
  {
   "q": "Thứ tự bước nào đúng với try { return true; } finally { return false; }?",
   "o": [
    "Chạy finally trước rồi mới vào try",
    "Chỉ chạy try rồi trả true",
    "Gặp return true, chạy finally, gặp return false rồi trả false",
    "Bỏ qua try, chỉ chạy finally"
   ],
   "a": 2,
   "e": "Giá trị true được chuẩn bị rồi bị finally ghi đè."
  },
  {
   "q": "Closeable và AutoCloseable liên hệ thế nào trong tài liệu?",
   "o": [
    "Chỉ Closeable hợp lệ",
    "Chỉ AutoCloseable hợp lệ nhưng Closeable thì không",
    "Cả hai đều không dùng được",
    "Cả hai đều hợp lệ cho try-with-resources"
   ],
   "a": 3,
   "e": "Tài liệu nêu java.lang.AutoCloseable hoặc java.io.Closeable."
  },
  {
   "q": "Trong ví dụ try-with-resources, br.close() ở đâu?",
   "o": [
    "Được tự động gọi sau khi khối try kết thúc",
    "Phải gọi trong catch",
    "Phải gọi trong finally",
    "Không bao giờ được gọi"
   ],
   "a": 0,
   "e": "Trình biên dịch tự sinh lời gọi close()."
  },
  {
   "q": "Tại sao try-with-resources 'an toàn hơn' try-finally thủ công?",
   "o": [
    "Vì nó bỏ qua mọi exception",
    "Giảm lỗi quên đóng hoặc xử lý sai exception trong finally",
    "Vì nó chạy trên thread riêng",
    "Vì nó cache tài nguyên"
   ],
   "a": 1,
   "e": "Cơ chế chuẩn hóa việc đóng tài nguyên."
  },
  {
   "q": "Phát biểu nào về finally là ĐÚNG?",
   "o": [
    "Chỉ chạy khi có exception",
    "Không chạy nếu try có return",
    "Luôn được thực thi trước khi method kết thúc, kể cả khi try đã return",
    "Bắt buộc phải có cùng catch"
   ],
   "a": 2,
   "e": "Finally chạy trong cả hai tình huống bình thường và lỗi."
  },
  {
   "q": "Dùng try-with-resources cho một lớp không implement AutoCloseable thì sao?",
   "o": [
    "Chạy bình thường nhưng không đóng",
    "Tự động đóng bằng reflection",
    "Ném NullPointerException lúc chạy",
    "Lỗi biên dịch"
   ],
   "a": 3,
   "e": "Tài nguyên phải implement AutoCloseable."
  },
  {
   "q": "Ngoại lệ trong khối try của try-with-resources xảy ra, tài nguyên có được đóng không?",
   "o": [
    "Có, close() vẫn được gọi tự động",
    "Không, phải đóng thủ công",
    "Chỉ đóng nếu có catch",
    "Chỉ đóng nếu dùng finally"
   ],
   "a": 0,
   "e": "Tài nguyên được đóng dù kết thúc bình thường hay do exception."
  },
  {
   "q": "Cách nào KHÔNG phải là lợi ích của try-with-resources?",
   "o": [
    "Code ngắn gọn hơn",
    "Tự động sửa lỗi logic trong khối try",
    "Giảm nguy cơ rò rỉ tài nguyên",
    "Không cần khối finally chỉ để close"
   ],
   "a": 1,
   "e": "Cơ chế chỉ lo việc đóng tài nguyên, không sửa lỗi logic."
  },
  {
   "q": "Đoạn code sau trả về gì?\nstatic int f() {\n    int x = 1;\n    try { return x; }\n    finally { x = 2; }\n}",
   "o": [
    "2",
    "1",
    "Lỗi biên dịch",
    "Ném exception"
   ],
   "a": 1,
   "e": "Giá trị x=1 đã được lưu làm giá trị trả về trước khi chạy finally; gán x = 2 trong finally không đổi kết quả (khác với return trong finally)."
  },
  {
   "q": "Với try (A a = new A(); B b = new B()) { ... }, thứ tự gọi close() là gì?",
   "o": [
    "a.close() rồi b.close()",
    "b.close() rồi a.close() (ngược thứ tự khai báo)",
    "Thứ tự ngẫu nhiên",
    "Chỉ close() resource cuối cùng"
   ],
   "a": 1,
   "e": "Resource được đóng theo thứ tự ngược với thứ tự khai báo."
  },
  {
   "q": "Trong try-with-resources, nếu thân try ném exception E1 và close() cũng ném E2 thì điều gì xảy ra?",
   "o": [
    "E1 bị mất, chỉ ném E2",
    "E2 bị mất hoàn toàn",
    "E1 được ném ra, E2 được gắn vào E1 dưới dạng suppressed exception",
    "Cả hai bị nuốt và không ném gì"
   ],
   "a": 2,
   "e": "Exception gốc E1 được giữ; E2 truy xuất bằng E1.getSuppressed()."
  },
  {
   "q": "Trường hợp nào khối finally KHÔNG được thực thi?",
   "o": [
    "Khi try có return",
    "Khi catch ném exception mới",
    "Khi gọi System.exit() trong try",
    "Khi try ném RuntimeException"
   ],
   "a": 2,
   "e": "System.exit() (hoặc JVM crash, kill thread) dừng JVM trước khi finally chạy."
  },
  {
   "q": "Phát biểu nào về checked và unchecked exception là ĐÚNG?",
   "o": [
    "RuntimeException là checked exception",
    "Checked exception bắt buộc phải catch hoặc khai báo throws",
    "Error là checked exception",
    "Unchecked exception không thể bị catch"
   ],
   "a": 1,
   "e": "Checked (kế thừa Exception, trừ RuntimeException) bị compiler bắt buộc xử lý; RuntimeException và Error là unchecked."
  }
 ]
};
