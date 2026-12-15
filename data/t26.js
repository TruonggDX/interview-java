window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t26"] = {
 "essays": [
  {
   "q": "Database migration là gì và vì sao cần?",
   "a": "Là quá trình phát triển cấu trúc database theo thời gian bằng các thay đổi tăng dần (incremental changes) như tạo bảng, sửa bảng, thêm constraint. Nó giữ schema luôn đồng bộ với yêu cầu của ứng dụng, có version và lặp lại được trên mọi môi trường. Công cụ phổ biến: Flyway, Liquibase.",
   "kw": [
    [
     "incremental",
     "tăng dần"
    ],
    [
     "schema"
    ],
    [
     "đồng bộ",
     "sync"
    ],
    [
     "flyway"
    ],
    [
     "liquibase"
    ]
   ]
  },
  {
   "q": "Các bước dùng Flyway trong Spring Boot?",
   "a": "Thêm dependency flyway-core; tạo migration scripts SQL trong src/main/resources/db/migration; cấu hình (spring.flyway.enabled, baseline-on-migrate, locations) trong application.properties; chạy ứng dụng, Flyway tự áp dụng các script chưa chạy; xem trạng thái qua bảng flyway_schema_history; thêm script mới với version tăng dần.",
   "kw": [
    [
     "flyway-core",
     "dependency"
    ],
    [
     "db/migration"
    ],
    [
     "flyway_schema_history"
    ],
    [
     "version"
    ],
    [
     "application.properties",
     "cấu hình"
    ]
   ]
  },
  {
   "q": "Quy tắc đặt tên migration script của Flyway?",
   "a": "Versioned migration: `V<VERSION>__<DESCRIPTION>.sql` (vd V1__Create_user_table.sql, hai dấu gạch dưới sau version). Repeatable migration: `R__<DESCRIPTION>.sql` (vd R__Create_view.sql). Yêu cầu quy ước đặt tên nghiêm ngặt.",
   "kw": [
    [
     "v<version>",
     "v1",
     "versioned"
    ],
    [
     "__",
     "hai gạch dưới",
     "double underscore"
    ],
    [
     "r__",
     "repeatable"
    ]
   ]
  },
  {
   "q": "Khi ứng dụng khởi động, Flyway làm những việc gì?",
   "a": "Kiểm tra bảng metadata flyway_schema_history có tồn tại không (không có thì tạo, với schema rỗng; schema không rỗng cần baseline); quét thư mục db/migration tìm script; so sánh với bảng metadata để xác định script chưa áp dụng; thực thi các script chưa áp dụng theo thứ tự version.",
   "kw": [
    [
     "flyway_schema_history",
     "metadata"
    ],
    [
     "quét",
     "scan"
    ],
    [
     "chưa áp dụng",
     "pending",
     "chưa được áp dụng"
    ],
    [
     "thứ tự",
     "order"
    ]
   ]
  },
  {
   "q": "Thư mục mặc định chứa script Flyway và cách cấu hình lại?",
   "a": "Mặc định là `src/main/resources/db/migration` (classpath:db/migration). Có thể đổi bằng `spring.flyway.locations`.",
   "kw": [
    [
     "db/migration"
    ],
    [
     "spring.flyway.locations",
     "locations"
    ],
    [
     "classpath"
    ]
   ]
  },
  {
   "q": "Flyway và Liquibase giống nhau ở điểm nào?",
   "a": "Đều open-source (ở một mức độ), quản lý/theo dõi/deploy thay đổi schema theo versioned migration, dựa trên Java và tích hợp tốt Spring Boot, tích hợp Maven/Gradle, chạy được độc lập từ command line và hỗ trợ nhiều loại database.",
   "kw": [
    [
     "open-source",
     "open source"
    ],
    [
     "versioned",
     "version"
    ],
    [
     "spring boot"
    ],
    [
     "maven",
     "gradle"
    ],
    [
     "command line",
     "cli"
    ]
   ]
  },
  {
   "q": "Khác biệt về định dạng định nghĩa thay đổi giữa Flyway và Liquibase?",
   "a": "Flyway chỉ dùng SQL (cùng Java-based migration). Liquibase hỗ trợ nhiều format: SQL, XML, YAML, JSON, linh hoạt hơn và có thể database-agnostic.",
   "kw": [
    [
     "sql"
    ],
    [
     "xml",
     "yaml",
     "json"
    ],
    [
     "database-agnostic",
     "agnostic"
    ],
    [
     "linh hoạt",
     "flexible"
    ]
   ]
  },
  {
   "q": "Khác biệt về cách đặt tên và thứ tự thực thi giữa Flyway và Liquibase?",
   "a": "Flyway yêu cầu quy ước tên file nghiêm ngặt và thứ tự phụ thuộc version number/loại migration trong tên file, khó quản lý khi phát triển song song. Liquibase không yêu cầu quy ước tên; các changes được quản lý trong master changelog và deploy theo thứ tự định nghĩa trong file đó, dễ quản lý hơn.",
   "kw": [
    [
     "quy ước",
     "naming"
    ],
    [
     "version"
    ],
    [
     "master changelog",
     "changelog"
    ],
    [
     "thứ tự",
     "order"
    ]
   ]
  },
  {
   "q": "Flyway và Liquibase lưu lịch sử thay đổi ở đâu?",
   "a": "Flyway lưu trong bảng `flyway_schema_history`; Liquibase lưu trong bảng `databasechangelog`.",
   "kw": [
    [
     "flyway_schema_history"
    ],
    [
     "databasechangelog"
    ]
   ]
  },
  {
   "q": "So sánh khả năng rollback của Flyway và Liquibase?",
   "a": "Flyway bản miễn phí (Community) không hỗ trợ undo migration; file undo bắt đầu bằng U (vd U01__Undo_Add_Column.sql) chỉ có ở bản trả phí, và thực tế thường xử lý bằng cách tạo migration mới. Liquibase bản miễn phí hỗ trợ rollback cơ bản (theo tag/count/date), bản trả phí hỗ trợ rollback nâng cao như undo các migration cụ thể.",
   "kw": [
    [
     "rollback",
     "undo"
    ],
    [
     "miễn phí",
     "free",
     "community"
    ],
    [
     "trả phí",
     "paid"
    ],
    [
     "u01",
     "tiền tố u",
     "bắt đầu bằng u"
    ]
   ]
  },
  {
   "q": "Liquibase có những tính năng nâng cao nào mà Flyway không có?",
   "a": "Selective deployment dễ dàng bằng labels/contexts; snapshots và so sánh database (comparing databases); conditional deployment qua preconditions (changeset chỉ chạy nếu pass preconditions). Flyway không hỗ trợ snapshot, và conditional chỉ làm gián tiếp qua SQL procedures.",
   "kw": [
    [
     "labels",
     "contexts"
    ],
    [
     "snapshot"
    ],
    [
     "precondition"
    ],
    [
     "so sánh",
     "compar"
    ]
   ]
  },
  {
   "q": "Khi nào chọn Flyway, khi nào chọn Liquibase?",
   "a": "Chọn Flyway khi cần giải pháp đơn giản, dễ học, dự án chủ yếu dùng SQL, nhỏ và vừa, không cần precondition/snapshot. Chọn Liquibase khi cần linh hoạt (nhiều format), selective deployment với labels/contexts, tính năng nâng cao (snapshots, preconditions, database comparison) và hỗ trợ nhiều loại database (database-agnostic), dự án lớn phức tạp.",
   "kw": [
    [
     "flyway"
    ],
    [
     "liquibase"
    ],
    [
     "đơn giản",
     "simple"
    ],
    [
     "nâng cao",
     "advanced",
     "phức tạp"
    ],
    [
     "sql"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Database migration là gì?",
   "o": [
    "Áp dụng thay đổi schema tăng dần theo version",
    "Sao chép toàn bộ dữ liệu sang server khác mỗi ngày",
    "Chuyển ứng dụng từ database này sang ngôn ngữ khác",
    "Nén dữ liệu để giảm dung lượng"
   ],
   "a": 0,
   "e": "Migration quản lý sự tiến hóa của schema bằng các bước tăng dần."
  },
  {
   "q": "Dependency nào cần thêm để dùng Flyway trong Spring Boot?",
   "o": [
    "org.flywaydb:flyway-spring",
    "org.flywaydb:flyway-core",
    "org.liquibase:liquibase-core",
    "org.springframework:spring-migration"
   ],
   "a": 1,
   "e": "flyway-core là artifact chính."
  },
  {
   "q": "Thư mục mặc định chứa migration scripts của Flyway là gì?",
   "o": [
    "src/main/resources/migration/sql",
    "src/main/db/flyway",
    "src/main/resources/db/migration",
    "src/main/resources/sql"
   ],
   "a": 2,
   "e": "Mặc định classpath:db/migration."
  },
  {
   "q": "Tên file nào là versioned migration hợp lệ của Flyway?",
   "o": [
    "V2_Add_email_column.sql",
    "2__Add_email_column.sql",
    "version2-add-email.sql",
    "V2__Add_email_column.sql"
   ],
   "a": 3,
   "e": "Cú pháp V<VERSION>__<DESCRIPTION>.sql với hai dấu gạch dưới."
  },
  {
   "q": "Repeatable migration của Flyway có tiền tố gì?",
   "o": [
    "R__",
    "V__",
    "U__",
    "RM__"
   ],
   "a": 0,
   "e": "Ví dụ R__Create_view.sql; U dùng cho undo."
  },
  {
   "q": "Repeatable migration (R__) thường phù hợp với việc gì?",
   "o": [
    "Tạo bảng ban đầu một lần duy nhất",
    "Các đối tượng có thể tạo lại như view",
    "Xóa toàn bộ dữ liệu",
    "Đổi tên database"
   ],
   "a": 1,
   "e": "Tài liệu ví dụ R__Create_view.sql."
  },
  {
   "q": "Flyway ghi nhận trạng thái các migration đã áp dụng ở đâu?",
   "o": [
    "Bảng databasechangelog",
    "File flyway.log trên đĩa",
    "Bảng flyway_schema_history",
    "Bộ nhớ của ứng dụng"
   ],
   "a": 2,
   "e": "databasechangelog là của Liquibase."
  },
  {
   "q": "Khi khởi động trên schema rỗng, nếu bảng metadata chưa tồn tại thì Flyway làm gì?",
   "o": [
    "Báo lỗi và dừng ứng dụng",
    "Bỏ qua và không chạy migration",
    "Xóa mọi bảng hiện có",
    "Tạo bảng này"
   ],
   "a": 3,
   "e": "Đây là bước đầu tiên Flyway thực hiện."
  },
  {
   "q": "Flyway thực thi các script chưa áp dụng theo thứ tự nào?",
   "o": [
    "Theo thứ tự version",
    "Theo thứ tự bảng chữ cái của mô tả",
    "Ngẫu nhiên",
    "Theo thời gian sửa file"
   ],
   "a": 0,
   "e": "Version number quyết định thứ tự."
  },
  {
   "q": "Thuộc tính cấu hình nào chỉ định vị trí migration scripts?",
   "o": [
    "spring.flyway.path",
    "spring.flyway.locations",
    "spring.flyway.scripts",
    "spring.datasource.migration"
   ],
   "a": 1,
   "e": "Mặc định classpath:db/migration."
  },
  {
   "q": "Nếu muốn thêm index lên cột username sau V2, tên script hợp lý là gì?",
   "o": [
    "V1__Add_index_on_username.sql",
    "V2__Add_index_on_username.sql (trùng version)",
    "V3__Add_index_on_username.sql",
    "R3__Add_index_on_username.sql"
   ],
   "a": 2,
   "e": "Version phải tăng dần, không dùng lại version đã áp dụng."
  },
  {
   "q": "Flyway có ưu điểm gì so với Liquibase?",
   "o": [
    "Hỗ trợ XML, YAML, JSON",
    "Có snapshot và so sánh database",
    "Có preconditions",
    "Đơn giản, dễ học, phù hợp dự án nhỏ và vừa"
   ],
   "a": 3,
   "e": "Các tính năng còn lại thuộc về Liquibase."
  },
  {
   "q": "Công cụ nào hỗ trợ định nghĩa thay đổi bằng XML, YAML, JSON ngoài SQL?",
   "o": [
    "Liquibase",
    "Flyway",
    "Cả hai chỉ hỗ trợ SQL",
    "Hibernate hbm2ddl"
   ],
   "a": 0,
   "e": "Flyway chủ yếu dùng SQL (và Java migration)."
  },
  {
   "q": "Công cụ nào chỉ định nghĩa thay đổi chủ yếu bằng SQL?",
   "o": [
    "Liquibase",
    "Flyway",
    "Cả hai hỗ trợ đầy đủ XML",
    "Không công cụ nào"
   ],
   "a": 1,
   "e": "Flyway: SQL (kèm Java-based migration)."
  },
  {
   "q": "Bảng lưu thay đổi của Liquibase có tên gì?",
   "o": [
    "flyway_schema_history",
    "liquibase_log_history",
    "databasechangelog",
    "schema_version_table"
   ],
   "a": 2,
   "e": "Liquibase dùng DATABASECHANGELOG."
  },
  {
   "q": "Liquibase quản lý thứ tự thay đổi bằng cách nào?",
   "o": [
    "Số version trong tên file",
    "Thứ tự bảng chữ cái của file",
    "Thời gian tạo file",
    "Master changelog định nghĩa thứ tự deploy"
   ],
   "a": 3,
   "e": "Flyway dựa vào version trong tên file."
  },
  {
   "q": "Flyway có đặc điểm nào về đặt tên file?",
   "o": [
    "Yêu cầu quy ước đặt tên nghiêm ngặt",
    "Không yêu cầu quy ước",
    "Chỉ dùng được tên tiếng Anh viết hoa",
    "Đặt tên tuỳ ý, thứ tự theo changelog"
   ],
   "a": 0,
   "e": "Liquibase không yêu cầu quy ước tên file."
  },
  {
   "q": "Undo migration của Flyway (file bắt đầu bằng U) có ở bản nào?",
   "o": [
    "Chỉ bản trả phí",
    "Mọi bản, kể cả Community",
    "Chỉ khi dùng XML",
    "Không có công cụ undo nào"
   ],
   "a": 0,
   "e": "Flyway Community không hỗ trợ undo; thường sửa lỗi bằng migration mới."
  },
  {
   "q": "Selective deployment (chỉ deploy ở một số môi trường) dễ làm hơn trong công cụ nào?",
   "o": [
    "Flyway với tiền tố R__",
    "Flyway với file U__",
    "Liquibase với labels và contexts",
    "Cả hai đều hoàn toàn như nhau"
   ],
   "a": 2,
   "e": "Flyway cần file cấu hình riêng cho từng môi trường."
  },
  {
   "q": "Preconditions trong Liquibase dùng để làm gì?",
   "o": [
    "Mã hóa mật khẩu trong changelog",
    "Tự động tạo index",
    "Rollback toàn bộ lịch sử",
    "Chỉ chạy changeset khi điều kiện trạng thái DB thỏa mãn"
   ],
   "a": 3,
   "e": "Đây là conditional deployment của Liquibase."
  },
  {
   "q": "Tính năng snapshot và comparing databases có ở công cụ nào?",
   "o": [
    "Liquibase",
    "Flyway",
    "Cả hai như nhau",
    "Chỉ ở Spring Data JPA"
   ],
   "a": 0,
   "e": "Hữu ích cho failover và replication theo tài liệu."
  },
  {
   "q": "Flyway có hỗ trợ Java-based migration không?",
   "o": [
    "Không, chỉ SQL",
    "Có, định nghĩa migration trong file Java",
    "Chỉ bản trả phí",
    "Chỉ qua XML"
   ],
   "a": 1,
   "e": "Cả Flyway và Liquibase đều hỗ trợ Java-based migration."
  },
  {
   "q": "Khi nào nên chọn Liquibase?",
   "o": [
    "Dự án nhỏ, chỉ SQL, muốn đơn giản",
    "Không muốn học thêm công cụ nào",
    "Cần database-agnostic, nhiều format, labels/contexts, preconditions",
    "Chỉ cần chạy một script duy nhất"
   ],
   "a": 2,
   "e": "Liquibase phức tạp hơn, phù hợp dự án lớn."
  },
  {
   "q": "Khi nào nên chọn Flyway?",
   "o": [
    "Cần so sánh hai database với snapshot",
    "Cần preconditions phức tạp",
    "Cần định nghĩa thay đổi bằng YAML",
    "Dự án chủ yếu dùng SQL và cần giải pháp đơn giản"
   ],
   "a": 3,
   "e": "Flyway đơn giản, dễ học."
  },
  {
   "q": "Phát biểu nào về điểm GIỐNG nhau giữa Flyway và Liquibase là ĐÚNG?",
   "o": [
    "Đều tích hợp Maven/Gradle và chạy được từ command line",
    "Đều chỉ dùng SQL",
    "Đều dùng bảng databasechangelog",
    "Đều không hỗ trợ Spring Boot"
   ],
   "a": 0,
   "e": "Các lựa chọn khác là điểm khác biệt hoặc sai."
  },
  {
   "q": "`spring.flyway.baseline-on-migrate=true` hữu ích khi nào?",
   "o": [
    "Khi muốn xóa sạch database",
    "Khi áp dụng Flyway lên database đã có sẵn schema",
    "Khi muốn tắt Flyway",
    "Khi muốn đổi tên bảng history"
   ],
   "a": 1,
   "e": "Flyway tạo baseline version để bắt đầu quản lý database có sẵn."
  },
  {
   "q": "Câu lệnh SQL nào xem trạng thái các migration đã áp dụng trong Flyway?",
   "o": [
    "SELECT * FROM databasechangelog;",
    "SHOW MIGRATIONS;",
    "SELECT * FROM flyway_schema_history;",
    "DESCRIBE flyway_status;"
   ],
   "a": 2,
   "e": "Bảng metadata của Flyway là flyway_schema_history."
  },
  {
   "q": "Vì sao Flyway có thể khó quản lý khi phát triển song song nhiều nhánh?",
   "o": [
    "Vì chỉ chạy được một người dùng",
    "Vì không lưu lịch sử",
    "Vì không hỗ trợ SQL",
    "Thứ tự phụ thuộc số version trong tên file nên dễ xung đột version"
   ],
   "a": 3,
   "e": "Liquibase dùng master changelog nên dễ quản lý hơn."
  },
  {
   "q": "Bản miễn phí của Liquibase hỗ trợ rollback ở mức nào?",
   "o": [
    "Rollback cơ bản",
    "Rollback mọi thứ và undo migration cụ thể",
    "Không hỗ trợ rollback",
    "Chỉ rollback bằng file U__"
   ],
   "a": 0,
   "e": "Bản trả phí mới hỗ trợ rollback mọi thứ/undo cụ thể."
  },
  {
   "q": "Thao tác nào Flyway sẽ KHÔNG làm tự động khi ứng dụng Spring Boot khởi động?",
   "o": [
    "Quét thư mục db/migration",
    "Tự sinh script SQL từ thay đổi entity",
    "So sánh với bảng metadata",
    "Thực thi script chưa áp dụng"
   ],
   "a": 1,
   "e": "Flyway chỉ chạy các script bạn viết, không tự sinh script từ entity."
  },
  {
   "q": "Migration ứng dụng đã được áp dụng (V1) nên xử lý thế nào nếu cần đổi cấu trúc?",
   "o": [
    "Sửa trực tiếp file V1 đã chạy",
    "Xóa bảng flyway_schema_history",
    "Tạo migration mới với version cao hơn thay vì sửa V1",
    "Đổi tên V1 thành V0"
   ],
   "a": 2,
   "e": "Sửa script đã áp dụng làm lệch checksum; hãy thêm migration mới."
  },
  {
   "q": "Với baseline-on-migrate=true trên database đã có dữ liệu (baseline version mặc định 1), migration nào bị bỏ qua?",
   "o": [
    "Các script version ≤ 1 (vd V1)",
    "Mọi script V",
    "Chỉ script R__",
    "Không script nào bị bỏ qua"
   ],
   "a": 0,
   "e": "Baseline coi schema hiện có ở version 1 nên chỉ áp dụng các version lớn hơn."
  },
  {
   "q": "Repeatable migration (R__) được chạy lại khi nào?",
   "o": [
    "Mỗi lần khởi động ứng dụng",
    "Chỉ đúng một lần như versioned",
    "Khi checksum của file thay đổi",
    "Khi xóa bảng flyway_schema_history"
   ],
   "a": 2,
   "e": "Chạy sau các versioned migration, mỗi khi nội dung file đổi."
  },
  {
   "q": "Vì sao không nên dùng spring.jpa.hibernate.ddl-auto=update trên production thay cho Flyway/Liquibase?",
   "o": [
    "Vì Hibernate không hỗ trợ DDL",
    "Vì chạy quá chậm",
    "Vì chỉ chạy được với H2",
    "Không kiểm soát được thay đổi và không có lịch sử version"
   ],
   "a": 3,
   "e": "Migration tool cho script có version, review được và tái lập được."
  }
 ]
};
