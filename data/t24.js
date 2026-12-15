window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t24"] = {
 "essays": [
  {
   "q": "@DataJpaTest dùng để làm gì?",
   "a": "@DataJpaTest test tầng persistence (JPA): chỉ scan @Entity và Spring Data JPA repository, không load toàn bộ application context nên chạy nhanh. Mặc định cấu hình H2 in-memory thay DB thật, bật log SQL (spring.jpa.show-sql=true) và mỗi test chạy trong transaction được rollback sau khi xong.",
   "kw": [
    [
     "persistence",
     "jpa"
    ],
    [
     "@entity",
     "repository"
    ],
    [
     "in-memory",
     "h2"
    ],
    [
     "rollback"
    ],
    [
     "transaction",
     "transactional"
    ]
   ]
  },
  {
   "q": "TestEntityManager trong @DataJpaTest có vai trò gì?",
   "a": "TestEntityManager được inject tự động, dùng để persist/flush dữ liệu chuẩn bị (given) cho test mà không phụ thuộc repository đang test. Ví dụ persist user rồi flush trước khi gọi repository.findByUsername.",
   "kw": [
    [
     "testentitymanager"
    ],
    [
     "persist"
    ],
    [
     "flush"
    ],
    [
     "given",
     "chuẩn bị"
    ]
   ]
  },
  {
   "q": "Phân biệt @Mock và @MockBean.",
   "a": "@Mock là của Mockito, tạo mock thuần cho unit test, vòng đời tự quản lý (MockitoExtension hoặc openMocks), không liên quan Spring context. @MockBean là của Spring Boot Test, tạo mock rồi thêm/thay thế bean cùng kiểu trong ApplicationContext để cô lập một phần khi dùng @SpringBootTest, @WebMvcTest, @DataJpaTest. Từ Spring Boot 3.4 (Spring Framework 6.2) @MockBean bị deprecated, thay bằng @MockitoBean.",
   "kw": [
    [
     "@mock",
     "mockito"
    ],
    [
     "@mockbean",
     "mockbean"
    ],
    [
     "spring context",
     "applicationcontext",
     "application context"
    ],
    [
     "unit test"
    ],
    [
     "thay thế",
     "replace",
     "bean"
    ]
   ]
  },
  {
   "q": "Khi nào dùng @Mock với @InjectMocks?",
   "a": "Trong unit test thuần không cần Spring context: dùng @ExtendWith(MockitoExtension.class), @Mock cho dependency, @InjectMocks cho class cần test, stub bằng when(...).thenReturn(...) và kiểm tra bằng verify(...).",
   "kw": [
    [
     "@extendwith",
     "mockitoextension"
    ],
    [
     "@injectmocks",
     "injectmocks"
    ],
    [
     "when",
     "thenreturn"
    ],
    [
     "verify"
    ]
   ]
  },
  {
   "q": "Khi nào dùng @MockBean? Ví dụ.",
   "a": "Khi integration test cần load một phần hoặc toàn bộ Spring context nhưng muốn thay một bean (vd service) bằng mock để cô lập, ví dụ @WebMvcTest/@SpringBootTest + MockMvc, @MockBean MyService rồi when(myService.doSomething(1L)).thenReturn(\"Mocked result\") và perform(get(...)).",
   "kw": [
    [
     "@mockbean",
     "mockbean"
    ],
    [
     "mockmvc"
    ],
    [
     "integration"
    ],
    [
     "context"
    ],
    [
     "cô lập",
     "isolate"
    ]
   ]
  },
  {
   "q": "@WebMvcTest khác @SpringBootTest như thế nào?",
   "a": "@WebMvcTest là slice test chỉ load tầng web (controller, MockMvc, converter...) nên nhanh và cần mock các service bằng @MockBean. @SpringBootTest load toàn bộ application context để integration test đầy đủ nên chậm hơn.",
   "kw": [
    [
     "@webmvctest",
     "webmvctest"
    ],
    [
     "@springboottest",
     "springboottest"
    ],
    [
     "slice"
    ],
    [
     "controller",
     "web"
    ],
    [
     "toàn bộ",
     "full",
     "đầy đủ"
    ]
   ]
  },
  {
   "q": "MockMvc khác WebTestClient thế nào?",
   "a": "MockMvc test controller Spring MVC (servlet) mà không cần chạy server thật, gọi qua perform(...). WebTestClient là client phản ứng (reactive) dùng được cho WebFlux và cũng có thể test server thật qua HTTP; API fluent để assert response.",
   "kw": [
    [
     "mockmvc"
    ],
    [
     "webtestclient"
    ],
    [
     "servlet",
     "mvc"
    ],
    [
     "reactive",
     "webflux"
    ],
    [
     "server"
    ]
   ]
  },
  {
   "q": "Testcontainers dùng để làm gì trong integration test?",
   "a": "Testcontainers khởi chạy dịch vụ thật (PostgreSQL, Kafka, Redis...) trong Docker container cho integration test, giúp môi trường test giống production hơn H2 in-memory và tránh sai khác hành vi DB.",
   "kw": [
    [
     "testcontainers"
    ],
    [
     "docker",
     "container"
    ],
    [
     "database",
     "postgresql",
     "db thật"
    ],
    [
     "integration"
    ]
   ]
  },
  {
   "q": "Làm sao test validation error với MockMvc?",
   "a": "Gửi request với dữ liệu không hợp lệ bằng mockMvc.perform(post(...).contentType(JSON).content(...)) và assert status().isBadRequest() cùng nội dung lỗi (jsonPath). Tham số @RequestBody cần @Valid để kích hoạt validation.",
   "kw": [
    [
     "mockmvc"
    ],
    [
     "status().isbadrequest",
     "400",
     "badrequest"
    ],
    [
     "jsonpath",
     "content"
    ],
    [
     "@valid"
    ]
   ]
  },
  {
   "q": "Một số best practices để tăng tốc và ổn định test?",
   "a": "Ưu tiên unit test và slice test (@WebMvcTest, @DataJpaTest) thay vì @SpringBootTest đầy đủ, tránh làm bẩn context để Spring cache context giữa các test, dùng profile test riêng, mock dịch vụ bên ngoài (WireMock) và không phụ thuộc thứ tự test.",
   "kw": [
    [
     "slice"
    ],
    [
     "unit test"
    ],
    [
     "context cache",
     "cache",
     "context"
    ],
    [
     "profile"
    ],
    [
     "wiremock",
     "mock"
    ]
   ]
  },
  {
   "q": "@Sql và test profile dùng để làm gì?",
   "a": "@Sql chạy script SQL chuẩn bị/dọn dữ liệu trước hoặc sau test. Test profile (@ActiveProfiles(\"test\"), application-test.properties) tách cấu hình môi trường test khỏi môi trường thật.",
   "kw": [
    [
     "@sql",
     "sql script"
    ],
    [
     "@activeprofiles",
     "profile"
    ],
    [
     "application-test",
     "cấu hình"
    ],
    [
     "dữ liệu",
     "data"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "@DataJpaTest chủ yếu test tầng nào?",
   "o": [
    "Persistence (JPA repository)",
    "Controller",
    "Security filter",
    "Message queue"
   ],
   "a": 0,
   "e": "Slice test cho JPA."
  },
  {
   "q": "@DataJpaTest scan những thành phần nào?",
   "o": [
    "Mọi @Component",
    "Chỉ @Controller",
    "Chỉ @Service",
    "@Entity và Spring Data JPA repository"
   ],
   "a": 3,
   "e": "Không load toàn bộ context."
  },
  {
   "q": "Database mặc định của @DataJpaTest?",
   "o": [
    "DB thật của ứng dụng",
    "MongoDB",
    "Embedded in-memory như H2",
    "Oracle"
   ],
   "a": 2,
   "e": "Thay thế DataSource bằng in-memory."
  },
  {
   "q": "Mặc định mỗi test method trong @DataJpaTest thế nào?",
   "o": [
    "Commit sau mỗi test",
    "Chạy trong transaction, rollback sau test",
    "Không dùng transaction",
    "Chạy song song nhau"
   ],
   "a": 1,
   "e": "Giúp test độc lập."
  },
  {
   "q": "@DataJpaTest tự bật điều gì liên quan SQL?",
   "o": [
    "spring.jpa.hibernate.ddl-auto=drop",
    "spring.jpa.show-sql=true",
    "logging.level=OFF",
    "spring.sql.init=never"
   ],
   "a": 1,
   "e": "Log câu SQL."
  },
  {
   "q": "TestEntityManager dùng để làm gì?",
   "o": [
    "Persist/flush dữ liệu chuẩn bị cho test",
    "Mock service",
    "Gửi HTTP request",
    "Quản lý Docker"
   ],
   "a": 0,
   "e": "Được inject tự động."
  },
  {
   "q": "@Mock thuộc thư viện nào?",
   "o": [
    "Spring Boot Test",
    "JUnit 5",
    "AssertJ",
    "Mockito"
   ],
   "a": 3,
   "e": "@MockBean thuộc Spring Boot Test."
  },
  {
   "q": "Từ Spring Boot 3.4, annotation nào thay thế @MockBean (đã deprecated)?",
   "o": [
    "@MockitoBean",
    "@SpyMock",
    "@InjectBean",
    "@MockitoMock"
   ],
   "a": 0,
   "e": "@MockitoBean thuộc Spring Framework 6.2; @SpyBean được thay bằng @MockitoSpyBean."
  },
  {
   "q": "@Mock phù hợp khi nào?",
   "o": [
    "Cần thay bean trong context",
    "Test controller với MockMvc full context",
    "Unit test thuần không cần Spring context",
    "Test với DB thật"
   ],
   "a": 2,
   "e": "Test class cô lập."
  },
  {
   "q": "@MockBean làm gì với bean cùng kiểu trong context?",
   "o": [
    "Xóa vĩnh viễn",
    "Thêm hoặc thay thế bằng mock",
    "Không ảnh hưởng",
    "Nhân đôi bean"
   ],
   "a": 1,
   "e": "Spring inject mock vào các bean cần."
  },
  {
   "q": "Annotation nào dùng với @Mock để inject mock vào class test?",
   "o": [
    "@InjectMocks",
    "@Autowired",
    "@Spy",
    "@MockBean"
   ],
   "a": 0,
   "e": "Dùng trong unit test Mockito."
  },
  {
   "q": "Extension nào kích hoạt @Mock trong JUnit 5?",
   "o": [
    "SpringExtension",
    "MockMvcExtension",
    "DataJpaExtension",
    "MockitoExtension"
   ],
   "a": 3,
   "e": "@ExtendWith(MockitoExtension.class)."
  },
  {
   "q": "Cách xác minh method của mock đã được gọi?",
   "o": [
    "assertThat(mock).called()",
    "mock.check()",
    "when(...).verify()",
    "verify(userRepository).findById(1L)"
   ],
   "a": 3,
   "e": "verify của Mockito."
  },
  {
   "q": "Cách stub trả về giá trị cho mock?",
   "o": [
    "mock.returns(value)",
    "given(mock).value()",
    "when(mock.method()).thenReturn(value)",
    "stub(mock)=value"
   ],
   "a": 2,
   "e": "Cú pháp Mockito."
  },
  {
   "q": "@WebMvcTest chủ yếu load gì?",
   "o": [
    "Toàn bộ application context",
    "Tầng web (controller, MockMvc)",
    "Chỉ repository",
    "Chỉ DataSource"
   ],
   "a": 1,
   "e": "Slice test cho web layer."
  },
  {
   "q": "Với @WebMvcTest, bean service nên xử lý thế nào?",
   "o": [
    "Mock bằng @MockBean",
    "Tự động inject service thật",
    "Bỏ qua controller",
    "Dùng H2"
   ],
   "a": 0,
   "e": "Service không nằm trong slice."
  },
  {
   "q": "@SpringBootTest khác biệt chính là?",
   "o": [
    "Load toàn bộ application context",
    "Chỉ load controller",
    "Không cần JUnit",
    "Chỉ chạy được với H2"
   ],
   "a": 0,
   "e": "Chậm hơn slice test."
  },
  {
   "q": "MockMvc dùng để?",
   "o": [
    "Test WebFlux reactive duy nhất",
    "Mock database",
    "Giả lập Docker",
    "Test controller MVC không cần server thật"
   ],
   "a": 3,
   "e": "perform(get(...)).andExpect(...)."
  },
  {
   "q": "Assertion nào kiểm tra HTTP 200 trong MockMvc?",
   "o": [
    "content().ok()",
    "response().is200()",
    "status().isOk()",
    "header().ok()"
   ],
   "a": 2,
   "e": "andExpect(status().isOk())."
  },
  {
   "q": "Kiểm tra nội dung body dạng chuỗi trong MockMvc?",
   "o": [
    "body().text(...)",
    "content().string(\"Mocked result\")",
    "view().name(...)",
    "status().body(...)"
   ],
   "a": 1,
   "e": "andExpect(content().string(...))."
  },
  {
   "q": "WebTestClient phù hợp nhất với?",
   "o": [
    "Chỉ JDBC",
    "Ứng dụng reactive WebFlux",
    "Chỉ Servlet JSP",
    "Chỉ test mapper"
   ],
   "a": 1,
   "e": "Cũng test được server thật."
  },
  {
   "q": "Testcontainers cung cấp gì?",
   "o": [
    "Dịch vụ thật chạy trong Docker cho test",
    "Mock cho HTTP",
    "Trình sinh dữ liệu",
    "Plugin Maven build"
   ],
   "a": 0,
   "e": "Ví dụ PostgreSQL, Kafka."
  },
  {
   "q": "Ưu điểm của Testcontainers so với H2?",
   "o": [
    "Nhanh hơn H2 luôn",
    "Không cần Docker",
    "Không cần cấu hình",
    "Môi trường giống production hơn"
   ],
   "a": 3,
   "e": "Tránh khác biệt hành vi."
  },
  {
   "q": "@Sql dùng để?",
   "o": [
    "Sinh entity",
    "Mock DB",
    "Chạy script SQL trước/sau test",
    "Tạo Docker container"
   ],
   "a": 2,
   "e": "Chuẩn bị dữ liệu test."
  },
  {
   "q": "Test profile thường kích hoạt bằng?",
   "o": [
    "@TestProfile",
    "@UseProfile",
    "@ActiveProfiles(\"test\")",
    "@Env(\"test\")"
   ],
   "a": 2,
   "e": "Dùng application-test.properties."
  },
  {
   "q": "WireMock dùng để?",
   "o": [
    "Mock JPA repository",
    "Mock external HTTP service",
    "Chạy DB",
    "Sinh JSON"
   ],
   "a": 1,
   "e": "Test client gọi RestTemplate/WebClient."
  },
  {
   "q": "Cách test validation error cho @Valid @RequestBody với MockMvc mong đợi status?",
   "o": [
    "400 Bad Request",
    "200 OK",
    "404 Not Found",
    "201 Created"
   ],
   "a": 0,
   "e": "MethodArgumentNotValidException thành 400."
  },
  {
   "q": "Pitfall nào hay gặp khi test Spring?",
   "o": [
    "Dùng unit test quá nhiều",
    "Dùng quá ít annotation",
    "Mock quá ít",
    "Dùng @SpringBootTest cho mọi test làm test chậm"
   ],
   "a": 3,
   "e": "Nên ưu tiên slice/unit test."
  },
  {
   "q": "Slice test là gì?",
   "o": [
    "Test toàn bộ hệ thống",
    "Test chỉ bằng tay",
    "Test trên production",
    "Test chỉ một lát cắt của ứng dụng với context nhỏ"
   ],
   "a": 3,
   "e": "Ví dụ @WebMvcTest, @DataJpaTest."
  },
  {
   "q": "Spring TestContext làm gì giúp test nhanh hơn?",
   "o": [
    "Tắt GC",
    "Bỏ qua assert",
    "Cache application context giữa các test có cấu hình giống nhau",
    "Chạy test song song bắt buộc"
   ],
   "a": 2,
   "e": "Tránh khởi tạo lại context."
  },
  {
   "q": "Điều gì làm context cache bị vô hiệu thường xuyên?",
   "o": [
    "Dùng chung cấu hình",
    "Mỗi test dùng cấu hình/@MockBean khác nhau",
    "Dùng Mockito thuần",
    "Dùng JUnit 5"
   ],
   "a": 1,
   "e": "Mỗi tổ hợp tạo context mới."
  },
  {
   "q": "@SpringBootTest mặc định (webEnvironment = MOCK) có mở cổng HTTP thật không?",
   "o": [
    "Có, cổng 8080",
    "Không, dùng môi trường servlet mô phỏng",
    "Có, cổng ngẫu nhiên",
    "Chỉ khi có H2"
   ],
   "a": 1,
   "e": "Muốn server thật phải dùng RANDOM_PORT hoặc DEFINED_PORT."
  },
  {
   "q": "@ServiceConnection (Spring Boot 3.1+) kết hợp Testcontainers dùng để?",
   "o": [
    "Tự cấu hình kết nối tới container, thay @DynamicPropertySource",
    "Tự tạo bảng trong DB",
    "Tắt Docker khi test",
    "Sinh dữ liệu test ngẫu nhiên"
   ],
   "a": 0,
   "e": "Boot tự gán datasource url/username/password từ container."
  },
  {
   "q": "@TestConfiguration dùng để làm gì?",
   "o": [
    "Chạy test song song",
    "Tắt auto-configuration",
    "Đánh dấu class là test case",
    "Định nghĩa bean chỉ dành cho test"
   ],
   "a": 3,
   "e": "Bean bổ sung/ghi đè riêng cho test, không bị component scan của app nạp."
  },
  {
   "q": "Muốn @DataJpaTest chạy trên PostgreSQL thật (Testcontainers) thay vì H2 thì cần?",
   "o": [
    "Không thể, luôn dùng H2",
    "Thêm @Transactional",
    "@AutoConfigureTestDatabase(replace = Replace.NONE)",
    "Dùng @MockBean DataSource"
   ],
   "a": 2,
   "e": "Mặc định @DataJpaTest thay DataSource bằng DB embedded; Replace.NONE giữ DataSource cấu hình."
  }
 ]
};
