window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t13"] = {
 "essays": [
  {
   "q": "Spring MVC khác Spring Boot như thế nào?",
   "a": "Spring MVC là framework web theo mô hình Model-View-Controller nằm trong Spring Framework, cần cấu hình thủ công (DispatcherServlet, ViewResolver, DataSource...). Spring Boot là phần mở rộng giúp đơn giản hóa việc tạo và chạy ứng dụng Spring theo nguyên tắc Convention over Configuration (quy ước hơn cấu hình): auto-configuration, starters, embedded server (chạy bằng java -jar). Boot không thay thế MVC; khi dùng spring-boot-starter-web thì bên dưới vẫn là Spring MVC.",
   "kw": [
    [
     "mvc"
    ],
    [
     "auto-config",
     "tự động cấu hình",
     "auto config"
    ],
    [
     "starter"
    ],
    [
     "embedded",
     "tích hợp sẵn",
     "tomcat"
    ],
    [
     "convention over configuration",
     "quy ước"
    ]
   ]
  },
  {
   "q": "Singleton scope trong Spring là gì? Singleton pattern truyền thống có thể bị phá vỡ bằng cách nào?",
   "a": "Trong Spring, scope mặc định là singleton: mỗi IoC container chỉ tạo đúng một instance của bean và trả về cùng instance đó cho mọi lần inject. Singleton pattern truyền thống (không do Spring quản lý) có thể bị phá bằng Reflection (gọi private constructor), Serialization/Deserialization (tạo instance mới, chặn bằng readResolve()) và Cloning (nếu implement Cloneable).",
   "kw": [
    [
     "singleton"
    ],
    [
     "reflection"
    ],
    [
     "serializ",
     "deserializ"
    ],
    [
     "readresolve"
    ],
    [
     "clone",
     "cloneable"
    ]
   ]
  },
  {
   "q": "Liệt kê các scope của bean trong Spring.",
   "a": "singleton (mặc định, một instance mỗi container), prototype (instance mới mỗi lần được yêu cầu), request (mỗi HTTP request), session (mỗi HTTP session), application (một instance mỗi ServletContext) và websocket (mỗi WebSocket session). Bốn scope sau chỉ dùng trong ứng dụng web.",
   "kw": [
    [
     "singleton"
    ],
    [
     "prototype"
    ],
    [
     "request"
    ],
    [
     "session"
    ],
    [
     "application"
    ],
    [
     "websocket"
    ]
   ]
  },
  {
   "q": "Khi nào dùng singleton, khi nào dùng prototype?",
   "a": "Singleton dùng cho bean stateless như service, repository, controller, config class; tiết kiệm bộ nhớ và chia sẻ chung toàn ứng dụng. Prototype dùng cho bean stateful, khi mỗi luồng hoặc mỗi lần dùng cần một trạng thái riêng, ví dụ bean builder cần trạng thái khởi đầu mới mỗi lần.",
   "kw": [
    [
     "singleton"
    ],
    [
     "prototype"
    ],
    [
     "stateless",
     "không có trạng thái"
    ],
    [
     "stateful",
     "có trạng thái"
    ]
   ]
  },
  {
   "q": "Tại sao scope mặc định của bean là singleton?",
   "a": "Vì hiệu quả tài nguyên (ít bộ nhớ, ít chi phí khởi tạo), hiệu suất cao nhờ tái sử dụng bean đã tạo, tiện chia sẻ trạng thái/cấu hình toàn ứng dụng, và phù hợp use case phổ biến: hầu hết service, repository, controller đều stateless và thread-safe.",
   "kw": [
    [
     "tài nguyên",
     "resource",
     "bộ nhớ",
     "memory"
    ],
    [
     "hiệu suất",
     "performance",
     "tái sử dụng"
    ],
    [
     "stateless"
    ],
    [
     "chia sẻ",
     "share"
    ]
   ]
  },
  {
   "q": "BeanFactory và ApplicationContext khác nhau thế nào?",
   "a": "BeanFactory là interface IoC container cơ bản nhất: quản lý vòng đời bean và DI, dùng lazy loading (bean chỉ tạo khi gọi getBean()). ApplicationContext kế thừa BeanFactory và bổ sung tính năng doanh nghiệp: eager loading singleton khi khởi động (phát hiện lỗi cấu hình sớm), i18n/message, event propagation, tích hợp AOP và web. Hầu hết ứng dụng hiện đại nên dùng ApplicationContext.",
   "kw": [
    [
     "beanfactory"
    ],
    [
     "applicationcontext"
    ],
    [
     "lazy"
    ],
    [
     "eager"
    ],
    [
     "event"
    ],
    [
     "i18n",
     "internationalization"
    ]
   ]
  },
  {
   "q": "Dependency Injection là gì và Spring hỗ trợ những kiểu DI nào?",
   "a": "DI là design pattern trong đó đối tượng không tự tạo dependency mà được Spring IoC container tiêm từ bên ngoài. Spring có 3 cách: constructor injection (khuyến khích), setter injection và field injection (không khuyến khích).",
   "kw": [
    [
     "dependency injection",
     "di"
    ],
    [
     "ioc",
     "container"
    ],
    [
     "constructor"
    ],
    [
     "setter"
    ],
    [
     "field"
    ]
   ]
  },
  {
   "q": "Ưu điểm của Constructor Injection so với Setter và Field Injection?",
   "a": "Constructor injection đảm bảo đối tượng ở trạng thái hợp lệ sau khi tạo (dependency bắt buộc đã đủ), cho phép khai báo final (bất biến), dễ unit test và phát hiện thiếu dependency sớm. Setter phù hợp dependency optional hoặc cần đổi lúc runtime. Field injection khó test (phải dùng reflection để gán mock), che giấu dependency nên tránh trong code production.",
   "kw": [
    [
     "constructor"
    ],
    [
     "final",
     "bất biến",
     "immutable"
    ],
    [
     "test"
    ],
    [
     "setter",
     "optional"
    ],
    [
     "field",
     "reflection"
    ]
   ]
  },
  {
   "q": "Từ Spring 4.3, @Autowired trên constructor có bắt buộc không?",
   "a": "Không bắt buộc nếu class chỉ có đúng một constructor; Spring tự dùng constructor đó để inject dependency.",
   "kw": [
    [
     "4.3"
    ],
    [
     "một constructor",
     "1 constructor",
     "single constructor",
     "only one constructor"
    ],
    [
     "không bắt buộc",
     "optional",
     "không cần"
    ]
   ]
  },
  {
   "q": "Lazy loading và eager loading của bean khác nhau thế nào?",
   "a": "Eager là mặc định với singleton: mọi bean singleton được tạo ngay khi ApplicationContext khởi tạo, giúp phát hiện lỗi cấu hình sớm. Lazy: bean chỉ được tạo khi được yêu cầu lần đầu (bean khác phụ thuộc hoặc getBean()), bật bằng @Lazy trên định nghĩa bean.",
   "kw": [
    [
     "eager"
    ],
    [
     "lazy",
     "@lazy"
    ],
    [
     "singleton"
    ],
    [
     "lần đầu",
     "first",
     "getbean"
    ],
    [
     "lỗi cấu hình",
     "configuration error"
    ]
   ]
  },
  {
   "q": "@Qualifier dùng để làm gì?",
   "a": "Giải quyết sự mơ hồ khi có nhiều bean cùng type (ví dụ nhiều implement của một interface). Nếu không chỉ rõ, Spring ném NoUniqueBeanDefinitionException. @Qualifier(\"beanName\") chỉ định chính xác bean cần inject.",
   "kw": [
    [
     "qualifier"
    ],
    [
     "nouniquebeandefinition",
     "nhiều bean",
     "multiple bean"
    ],
    [
     "tên bean",
     "bean name",
     "beanname"
    ],
    [
     "interface"
    ]
   ]
  },
  {
   "q": "Trình bày các giai đoạn trong vòng đời của một Spring Bean.",
   "a": "Instantiation, populate properties (DI), các callback Aware (setBeanName, setBeanFactory, setApplicationContext), @PostConstruct, InitializingBean.afterPropertiesSet(), custom init-method, rồi bean sẵn sàng. Khi container đóng: @PreDestroy, DisposableBean.destroy(), custom destroy-method.",
   "kw": [
    [
     "instantiation",
     "khởi tạo"
    ],
    [
     "populate",
     "inject",
     "dependency"
    ],
    [
     "aware"
    ],
    [
     "postconstruct"
    ],
    [
     "afterpropertiesset",
     "initializingbean"
    ],
    [
     "predestroy",
     "destroy"
    ]
   ]
  },
  {
   "q": "@Component khác @Configuration, @Bean khác @Component ở điểm nào?",
   "a": "@Component đánh dấu class để component-scan tự đăng ký thành bean. @Configuration cũng là @Component nhưng dành cho lớp cấu hình, chứa các method @Bean và được CGLIB proxy để mỗi @Bean là singleton chuẩn (gọi method nội bộ trả về cùng instance). @Bean khai báo bean ở cấp method, hữu ích với class của thư viện bên thứ ba; @Component dùng khi bạn kiểm soát source class.",
   "kw": [
    [
     "@component",
     "component"
    ],
    [
     "@configuration",
     "configuration"
    ],
    [
     "@bean"
    ],
    [
     "cglib",
     "proxy"
    ],
    [
     "third-party",
     "bên thứ ba",
     "thư viện"
    ]
   ]
  },
  {
   "q": "Điều gì xảy ra nếu đặt @Bean method trong class chỉ có @Component (không phải @Configuration)?",
   "a": "Class chỉ có @Component (không phải @Configuration) chạy ở chế độ lite: lời gọi nội bộ giữa các @Bean method không bị proxy chặn nên mỗi lần gọi tạo một instance mới, có thể sinh nhiều instance ngoài ý muốn thay vì singleton.",
   "kw": [
    [
     "lite",
     "không được proxy",
     "không proxy",
     "not proxied"
    ],
    [
     "nhiều instance",
     "multiple instance",
     "new instance",
     "instance mới"
    ],
    [
     "@component"
    ],
    [
     "@configuration"
    ]
   ]
  },
  {
   "q": "@Primary và @Qualifier khác nhau thế nào? Cái nào thắng khi dùng cả hai?",
   "a": "@Primary đặt bean ưu tiên mặc định khi có nhiều bean cùng type, được chọn nếu không có @Qualifier. @Qualifier chỉ định rõ tên bean cần inject. Khi kết hợp, @Qualifier thắng và ghi đè @Primary.",
   "kw": [
    [
     "@primary",
     "primary"
    ],
    [
     "@qualifier",
     "qualifier"
    ],
    [
     "ghi đè",
     "override",
     "thắng",
     "ưu tiên hơn"
    ],
    [
     "cùng type",
     "same type",
     "nhiều bean"
    ]
   ]
  },
  {
   "q": "@ConfigurationProperties khác @Value thế nào?",
   "a": "@Value(\"${prop}\") tiêm một giá trị đơn, nhanh gọn, hợp khi chỉ đọc 1-2 property. @ConfigurationProperties(prefix=...) bind cả nhóm property vào POJO, type-safe, hỗ trợ validation (@Validated), dễ test và tái sử dụng; kích hoạt bằng @EnableConfigurationProperties hoặc đăng ký bean.",
   "kw": [
    [
     "@value"
    ],
    [
     "@configurationproperties",
     "configurationproperties",
     "prefix"
    ],
    [
     "type-safe",
     "type safe"
    ],
    [
     "validat"
    ],
    [
     "pojo",
     "nhóm",
     "group"
    ]
   ]
  },
  {
   "q": "Circular Dependency là gì và cách xử lý?",
   "a": "Xảy ra khi A phụ thuộc B và B phụ thuộc A (trực tiếp hoặc gián tiếp) gây lỗi khởi tạo. Cách xử lý: thiết kế lại để tách interface/logic và bỏ vòng lặp; dùng constructor injection để lộ vòng lặp sớm, nếu bất khả kháng chuyển một phía sang setter injection + @Lazy; hoặc dùng event/domain event thay cho gọi trực tiếp.",
   "kw": [
    [
     "circular",
     "vòng"
    ],
    [
     "thiết kế lại",
     "refactor",
     "tách"
    ],
    [
     "constructor"
    ],
    [
     "@lazy",
     "lazy"
    ],
    [
     "setter"
    ],
    [
     "event"
    ]
   ]
  },
  {
   "q": "Inject prototype bean vào singleton thế nào cho đúng?",
   "a": "Inject trực tiếp chỉ lấy một instance lúc singleton được khởi tạo nên prototype mất tác dụng. Nên inject ObjectFactory<T> hoặc Provider<T> rồi gọi getObject()/get() mỗi lần cần để nhận instance mới.",
   "kw": [
    [
     "prototype"
    ],
    [
     "singleton"
    ],
    [
     "objectfactory",
     "provider"
    ],
    [
     "getobject"
    ],
    [
     "một instance",
     "một lần",
     "only once",
     "lúc khởi tạo"
    ]
   ]
  },
  {
   "q": "Component Scan hoạt động ra sao?",
   "a": "Spring quét các package gốc (từ class @SpringBootApplication hoặc @ComponentScan) để tìm class có @Component và các dẫn xuất (@Service, @Repository, @Controller). Có thể đổi base package bằng @ComponentScan(basePackages=...) và lọc include/exclude bằng filters (annotation, assignable type, regex).",
   "kw": [
    [
     "@componentscan",
     "component scan",
     "componentscan"
    ],
    [
     "@springbootapplication",
     "springbootapplication"
    ],
    [
     "basepackage",
     "base package",
     "package"
    ],
    [
     "filter"
    ],
    [
     "@component"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Khi dùng spring-boot-starter-web, framework web nằm bên dưới thực chất là gì?",
   "o": [
    "Spring MVC, được Spring Boot tự động cấu hình",
    "Một framework web riêng của Spring Boot thay thế Spring MVC",
    "Servlet API thuần, không có Spring MVC",
    "Spring WebFlux luôn được chọn thay cho MVC"
   ],
   "a": 0,
   "e": "Spring Boot không thay thế Spring MVC; starter-web vẫn dùng Spring MVC và Boot chỉ auto-configure."
  },
  {
   "q": "Nguyên tắc nào là nền tảng của auto-configuration trong Spring Boot?",
   "o": [
    "Mọi bean phải khai báo bằng XML",
    "Convention over Configuration, cấu hình dựa trên dependency trong classpath",
    "Chỉ cấu hình qua annotation @Bean",
    "Cấu hình bắt buộc bằng file WAR"
   ],
   "a": 1,
   "e": "Boot ưu tiên quy ước và tự cấu hình theo các dependency có trong classpath."
  },
  {
   "q": "Với Spring MVC truyền thống (không Boot), cách triển khai thường gặp là?",
   "o": [
    "Chạy bằng java -jar với server nhúng",
    "Chạy trực tiếp trong IDE không cần server",
    "Đóng gói file WAR và deploy lên server ngoài như Tomcat/Jetty",
    "Deploy lên database server"
   ],
   "a": 2,
   "e": "Spring Boot mới cho phép embedded server và java -jar; MVC thuần thường deploy WAR."
  },
  {
   "q": "Phát biểu nào về Singleton scope trong Spring là ĐÚNG?",
   "o": [
    "Mỗi JVM chỉ có đúng một instance bất kể số container",
    "Mỗi lần inject tạo một instance mới",
    "Mỗi HTTP request có một instance riêng",
    "Mỗi IoC container chỉ có một instance của bean và mọi nơi inject đều nhận cùng instance"
   ],
   "a": 3,
   "e": "Singleton của Spring là một instance cho mỗi container, khác Singleton pattern theo ClassLoader/JVM."
  },
  {
   "q": "Cách nào KHÔNG phải là cách phá vỡ Singleton pattern truyền thống?",
   "o": [
    "Dùng synchronized trên getInstance()",
    "Dùng Reflection gọi private constructor",
    "Deserialize đối tượng Singleton",
    "Gọi clone() khi implement Cloneable"
   ],
   "a": 0,
   "e": "synchronized giúp thread-safe chứ không phá Singleton; ba cách còn lại có thể tạo instance mới."
  },
  {
   "q": "Để ngăn Deserialization tạo instance Singleton mới, ta làm gì?",
   "o": [
    "Đánh dấu class là final",
    "Implement phương thức readResolve() trả về instance duy nhất",
    "Dùng từ khóa transient cho mọi field",
    "Khai báo constructor là public"
   ],
   "a": 1,
   "e": "readResolve() cho phép trả về instance hiện có thay vì object vừa deserialize."
  },
  {
   "q": "Scope nào KHÔNG chỉ dùng cho ứng dụng web?",
   "o": [
    "request",
    "session",
    "prototype",
    "websocket"
   ],
   "a": 2,
   "e": "prototype và singleton dùng được ở mọi loại ứng dụng; các scope còn lại chỉ có trong web."
  },
  {
   "q": "Bean có scope prototype được tạo khi nào?",
   "o": [
    "Một lần khi container khởi động",
    "Một lần cho mỗi HTTP session",
    "Chỉ khi ứng dụng shutdown",
    "Mỗi lần có yêu cầu lấy bean đó từ container"
   ],
   "a": 3,
   "e": "Prototype tạo instance mới mỗi lần được request."
  },
  {
   "q": "Bean nào phù hợp nhất với scope singleton?",
   "o": [
    "Service stateless xử lý nghiệp vụ",
    "Bean giữ giỏ hàng riêng của từng người dùng",
    "Bean builder cần trạng thái khởi đầu mới mỗi lần",
    "Bean lưu dữ liệu tạm theo từng luồng"
   ],
   "a": 0,
   "e": "Singleton phù hợp bean stateless; bean stateful cần prototype hoặc scope hẹp hơn."
  },
  {
   "q": "Lý do nào KHÔNG phải lý do Spring chọn singleton làm mặc định?",
   "o": [
    "Giảm bộ nhớ và chi phí khởi tạo",
    "Singleton luôn thread-safe dù bean có state mutable",
    "Tái sử dụng bean đã tạo nên hiệu suất tốt hơn",
    "Hầu hết service/repository/controller là stateless"
   ],
   "a": 1,
   "e": "Singleton chỉ thread-safe khi bean stateless; bean có state mutable vẫn cần đồng bộ."
  },
  {
   "q": "BeanFactory xử lý việc tạo bean theo cách nào?",
   "o": [
    "Eager: tạo tất cả singleton lúc khởi động",
    "Tạo bean mỗi khi có HTTP request",
    "Lazy: chỉ tạo bean khi getBean() được gọi",
    "Chỉ tạo bean có @Primary"
   ],
   "a": 2,
   "e": "BeanFactory dùng lazy loading, còn ApplicationContext mặc định eager với singleton."
  },
  {
   "q": "Tính năng nào ApplicationContext có mà BeanFactory cơ bản không cung cấp?",
   "o": [
    "Quản lý vòng đời bean",
    "Dependency Injection",
    "Tra cứu bean theo tên",
    "Event propagation, i18n và tích hợp AOP"
   ],
   "a": 3,
   "e": "BeanFactory đã có DI và lifecycle; ApplicationContext bổ sung event, i18n, AOP, tích hợp web."
  },
  {
   "q": "Lợi ích của việc ApplicationContext khởi tạo eager các singleton là gì?",
   "o": [
    "Phát hiện lỗi cấu hình ngay khi khởi động",
    "Giảm thời gian khởi động ứng dụng",
    "Giảm bộ nhớ sử dụng ban đầu",
    "Cho phép đổi dependency lúc runtime"
   ],
   "a": 0,
   "e": "Eager làm lỗi cấu hình lộ ra sớm, đổi lại startup chậm hơn."
  },
  {
   "q": "Cách DI nào được Spring khuyến khích?",
   "o": [
    "Field injection bằng @Autowired",
    "Constructor injection",
    "Setter injection cho mọi dependency",
    "Tạo bean bằng từ khóa new"
   ],
   "a": 1,
   "e": "Constructor injection đảm bảo trạng thái hợp lệ, dễ test, hỗ trợ final."
  },
  {
   "q": "Nhược điểm chính của Field Injection là gì?",
   "o": [
    "Không thể inject bean singleton",
    "Không hoạt động với @Service",
    "Khó unit test (cần reflection gán mock) và che giấu dependency",
    "Luôn gây circular dependency"
   ],
   "a": 2,
   "e": "Field injection không lộ dependency qua constructor nên khó test và dễ phình to class."
  },
  {
   "q": "Setter Injection phù hợp nhất trong trường hợp nào?",
   "o": [
    "Dependency bắt buộc và cần final",
    "Tránh hoàn toàn mọi vòng phụ thuộc",
    "Bean luôn phải bất biến",
    "Dependency optional hoặc cần thay đổi lúc runtime"
   ],
   "a": 3,
   "e": "Setter cho phép dependency không bắt buộc và có thể thay đổi sau khi tạo."
  },
  {
   "q": "Với class sau, field productRepository có thể khai báo ở dạng nào?\n@Service\npublic class OrderService {\n  private ??? ProductRepository productRepository;\n  public OrderService(ProductRepository r) { this.productRepository = r; }\n}",
   "o": [
    "final, nhờ constructor injection",
    "static, nhờ setter injection",
    "volatile bắt buộc",
    "Không thể là final với Spring"
   ],
   "a": 0,
   "e": "Constructor injection cho phép khai báo dependency final, đảm bảo bất biến."
  },
  {
   "q": "Từ Spring 4.3, class chỉ có một constructor thì sao?",
   "o": [
    "Bắt buộc phải có @Autowired nếu không sẽ lỗi",
    "Không cần @Autowired, Spring vẫn dùng constructor đó để inject",
    "Spring bỏ qua constructor và dùng field injection",
    "Phải thêm @Inject thay thế"
   ],
   "a": 1,
   "e": "Từ 4.3 @Autowired là tùy chọn với single constructor."
  },
  {
   "q": "Bean singleton thường được khởi tạo khi nào, và @Lazy làm thay đổi điều gì?",
   "o": [
    "Khi lần đầu gọi; @Lazy bắt buộc tạo ngay",
    "Khi context đóng; @Lazy tạo lúc shutdown",
    "Khi context khởi động; @Lazy hoãn đến lần đầu bean được cần",
    "Mỗi request; @Lazy tạo một lần"
   ],
   "a": 2,
   "e": "Singleton mặc định eager; @Lazy hoãn khởi tạo đến lần đầu yêu cầu."
  },
  {
   "q": "Có hai bean EmailService và SmsService cùng implement MessageService, inject @Autowired MessageService mà không cấu hình thêm sẽ ra sao?",
   "o": [
    "Spring chọn bean đầu tiên theo alphabet",
    "Spring inject cả hai vào một field",
    "Spring inject null",
    "Ném NoUniqueBeanDefinitionException"
   ],
   "a": 3,
   "e": "Có nhiều ứng viên cùng type mà không có chỉ dẫn sẽ gây NoUniqueBeanDefinitionException."
  },
  {
   "q": "@Qualifier(\"emailService\") xác định bean theo tiêu chí nào?",
   "o": [
    "Tên bean (bean name/qualifier value)",
    "Thứ tự khai báo trong file",
    "Kích thước class",
    "Package của class"
   ],
   "a": 0,
   "e": "@Qualifier dùng tên bean hoặc giá trị qualifier để chọn chính xác bean."
  },
  {
   "q": "Trong vòng đời bean, thứ tự đúng giữa các callback khởi tạo là?",
   "o": [
    "afterPropertiesSet(), @PostConstruct, custom init-method",
    "@PostConstruct, afterPropertiesSet(), custom init-method",
    "custom init-method, @PostConstruct, afterPropertiesSet()",
    "@PostConstruct, custom init-method, afterPropertiesSet()"
   ],
   "a": 1,
   "e": "Theo tài liệu: @PostConstruct trước, rồi InitializingBean.afterPropertiesSet(), cuối cùng custom init-method."
  },
  {
   "q": "Dependency được inject vào bean ở giai đoạn nào so với @PostConstruct?",
   "o": [
    "Sau @PostConstruct",
    "Sau @PreDestroy",
    "Trước @PostConstruct (giai đoạn populate properties)",
    "Cùng lúc với bean bị hủy"
   ],
   "a": 2,
   "e": "Instantiation rồi populate properties, sau đó mới tới các callback init."
  },
  {
   "q": "Khi container đóng, thứ tự các callback hủy là?",
   "o": [
    "DisposableBean.destroy(), @PreDestroy, custom destroy-method",
    "custom destroy-method, @PreDestroy, destroy()",
    "destroy(), custom destroy-method, @PreDestroy",
    "@PreDestroy, DisposableBean.destroy(), custom destroy-method"
   ],
   "a": 3,
   "e": "Theo tài liệu: @PreDestroy, rồi destroy() của DisposableBean, rồi custom destroy-method."
  },
  {
   "q": "Điểm khác biệt chính giữa @Configuration và @Component trên class chứa @Bean là gì?",
   "o": [
    "@Configuration dùng CGLIB proxy để các @Bean method gọi nhau vẫn trả về singleton",
    "@Configuration không thể chứa @Bean",
    "@Component bean luôn là prototype",
    "@Configuration không được scan"
   ],
   "a": 0,
   "e": "CGLIB proxy chặn lời gọi nội bộ giữa @Bean method nên trả về cùng instance."
  },
  {
   "q": "Khi nào nên dùng @Bean thay vì @Component?",
   "o": [
    "Khi muốn Spring tự scan class của mình",
    "Khi cần tạo bean từ class thư viện bên thứ ba không sửa được source",
    "Khi muốn bean là prototype bắt buộc",
    "Khi muốn tắt DI"
   ],
   "a": 1,
   "e": "@Bean khai báo ở cấp method nên phù hợp class bên thứ ba; @Component dùng với class bạn kiểm soát."
  },
  {
   "q": "Có hai bean cùng type, một bean có @Primary và injection point dùng @Qualifier trỏ tới bean còn lại. Bean nào được inject?",
   "o": [
    "Bean có @Primary",
    "Cả hai",
    "Bean được chỉ định bởi @Qualifier",
    "Không bean nào, lỗi khởi động"
   ],
   "a": 2,
   "e": "@Qualifier ghi đè @Primary."
  },
  {
   "q": "Khi nào bean @Primary được chọn?",
   "o": [
    "Chỉ khi bean là prototype",
    "Chỉ khi có @Lazy",
    "Mọi lúc, bỏ qua @Qualifier",
    "Khi có nhiều bean cùng type và injection point không có @Qualifier"
   ],
   "a": 3,
   "e": "@Primary là lựa chọn mặc định khi không có chỉ dẫn cụ thể."
  },
  {
   "q": "Ưu điểm của @ConfigurationProperties so với @Value là gì?",
   "o": [
    "Bind cả nhóm property vào POJO, type-safe và hỗ trợ validation",
    "Chỉ đọc được một property",
    "Không cần file cấu hình",
    "Không thể test"
   ],
   "a": 0,
   "e": "@ConfigurationProperties bind theo prefix vào POJO, kết hợp @Validated để kiểm tra."
  },
  {
   "q": "Cách nào kích hoạt binding cho class @ConfigurationProperties?",
   "o": [
    "@EnableCaching",
    "@EnableConfigurationProperties(StorageProps.class) hoặc đăng ký class thành bean",
    "@ComponentScan(false)",
    "@Lazy trên class"
   ],
   "a": 1,
   "e": "Cần đăng ký class qua @EnableConfigurationProperties hoặc khai báo bean."
  },
  {
   "q": "Circular dependency A <-> B bằng constructor injection thường dẫn đến kết quả gì?",
   "o": [
    "Spring tự giải quyết im lặng hoàn toàn",
    "Chỉ cảnh báo, bean là null",
    "Lỗi khi khởi tạo vì không thể tạo A trước B và ngược lại",
    "Hai bean gộp thành một"
   ],
   "a": 2,
   "e": "Với constructor injection vòng lặp lộ ra ngay thành lỗi khởi tạo, nên nên thiết kế lại."
  },
  {
   "q": "Cách xử lý circular dependency nào được khuyến nghị đầu tiên?",
   "o": [
    "Chuyển mọi thứ sang field injection",
    "Tắt component scan",
    "Dùng static field",
    "Thiết kế lại, tách interface/logic để bỏ vòng lặp"
   ],
   "a": 3,
   "e": "Tài liệu khuyến nghị tách thiết kế; @Lazy/setter chỉ là phương án bất khả kháng."
  },
  {
   "q": "Vì sao inject trực tiếp prototype bean vào singleton là sai?",
   "o": [
    "Chỉ nhận một instance lúc singleton khởi tạo, không có instance mới mỗi lần dùng",
    "Spring cấm inject prototype",
    "Prototype biến thành request scope",
    "Gây NullPointerException luôn"
   ],
   "a": 0,
   "e": "Singleton được tạo một lần nên dependency prototype chỉ được inject một lần."
  },
  {
   "q": "Công cụ nào dùng để lấy prototype instance mới mỗi lần trong singleton?",
   "o": [
    "@Primary",
    "ObjectFactory<T> hoặc Provider<T>",
    "@Qualifier",
    "BeanFactoryPostProcessor bắt buộc"
   ],
   "a": 1,
   "e": "ObjectFactory/Provider cho phép gọi getObject()/get() mỗi lần để nhận instance mới."
  },
  {
   "q": "Component scan bắt đầu quét từ đâu trong ứng dụng Spring Boot?",
   "o": [
    "Toàn bộ classpath bao gồm JDK",
    "Chỉ package default",
    "Package của class @SpringBootApplication (hoặc @ComponentScan)",
    "Chỉ package có file XML"
   ],
   "a": 2,
   "e": "Quét bắt đầu từ package gốc của class chính hoặc @ComponentScan."
  },
  {
   "q": "Cách nào để đổi phạm vi quét và lọc class khi component scan?",
   "o": [
    "@Lazy",
    "@Primary",
    "@Value",
    "@ComponentScan(basePackages=...) với filters include/exclude"
   ],
   "a": 3,
   "e": "@ComponentScan hỗ trợ basePackages và filter theo annotation, type, regex."
  },
  {
   "q": "Annotation nào KHÔNG được component scan phát hiện như một dẫn xuất của @Component?",
   "o": [
    "@Value",
    "@Service",
    "@Repository",
    "@Controller"
   ],
   "a": 0,
   "e": "@Value dùng để inject giá trị, không đăng ký bean."
  },
  {
   "q": "Class chỉ có @Component chứa hai @Bean method a() và b(), trong đó a() gọi b() trực tiếp. Điều gì xảy ra?",
   "o": [
    "Spring ném lỗi khi khởi động vì @Bean chỉ hợp lệ trong @Configuration",
    "b() luôn trả về cùng singleton nhờ CGLIB proxy như @Configuration",
    "Chế độ lite: lời gọi b() trong a() không qua proxy nên tạo instance mới, không phải bean singleton",
    "Bean b bị chuyển thành prototype toàn cục"
   ],
   "a": 2,
   "e": "Chỉ @Configuration (full mode) được CGLIB proxy; ở lite mode lời gọi nội bộ là gọi method Java thường."
  },
  {
   "q": "Điều nào đúng về @Lazy dùng để xử lý circular dependency?",
   "o": [
    "Xóa bean khỏi context",
    "Biến bean thành prototype",
    "Spring inject proxy lazy, hoãn việc phân giải bean thật cho tới khi dùng",
    "Tắt DI cho bean đó"
   ],
   "a": 2,
   "e": "@Lazy tạo proxy phân giải trễ nên phá vòng khởi tạo."
  },
  {
   "q": "BeanNameAware.setBeanName() được gọi vào giai đoạn nào?",
   "o": [
    "Trước instantiation",
    "Sau @PreDestroy",
    "Khi bean bị GC",
    "Sau populate properties, trước @PostConstruct"
   ],
   "a": 3,
   "e": "Các callback Aware chạy sau khi inject dependency, trước init callback."
  },
  {
   "q": "Phát biểu nào về ApplicationContext và BeanFactory là SAI?",
   "o": [
    "BeanFactory kế thừa ApplicationContext",
    "ApplicationContext kế thừa BeanFactory",
    "ApplicationContext hỗ trợ event publishing",
    "Cả hai là interface của IoC container"
   ],
   "a": 0,
   "e": "Quan hệ đúng là ApplicationContext kế thừa BeanFactory, không phải ngược lại."
  },
  {
   "q": "Phát biểu nào về @Value đúng nhất?",
   "o": [
    "Bind cả nhóm property với validation",
    "Phù hợp tiêm một vài giá trị đơn lẻ bằng ${prop}",
    "Chỉ dùng trên class",
    "Chỉ hoạt động trong test"
   ],
   "a": 1,
   "e": "@Value tiêm giá trị đơn lẻ nhanh gọn."
  }
 ]
};
