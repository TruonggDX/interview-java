window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t29"] = {
 "essays": [
  {
   "q": "Annotation hoạt động như thế nào 'under the hood' trong Spring?",
   "a": "Spring dùng Java Reflection để đọc metadata annotation lúc runtime. Quy trình: quét classpath tìm class có @Component/@Service, tạo Bean Definition (blueprint cách tạo bean), khởi tạo container để tạo và quản lý bean, xử lý @Autowired/@Value để inject, và với @Aspect/@Transactional thì tạo proxy áp dụng cross-cutting concerns.",
   "kw": [
    [
     "reflection"
    ],
    [
     "scan",
     "quét"
    ],
    [
     "bean definition"
    ],
    [
     "proxy",
     "aop"
    ],
    [
     "autowired",
     "inject"
    ]
   ]
  },
  {
   "q": "Ví dụ @Transactional hoạt động ra sao theo cơ chế annotation/proxy?",
   "a": "Spring tạo proxy cho bean có @Transactional; proxy intercept lời gọi method, bắt đầu transaction trước khi method chạy, sau đó commit khi thành công hoặc rollback khi lỗi.",
   "kw": [
    [
     "proxy"
    ],
    [
     "intercept"
    ],
    [
     "begin",
     "bắt đầu"
    ],
    [
     "commit"
    ],
    [
     "rollback"
    ]
   ]
  },
  {
   "q": "@Conditional là gì và dùng thế nào?",
   "a": "@Conditional cho phép component/bean chỉ được đăng ký khi các điều kiện thỏa mãn; dùng ở cấp class (@Component, @Configuration) hoặc method (@Bean). Truyền một class implement `Condition` với `matches(ConditionContext, AnnotatedTypeMetadata)` trả true/false.",
   "kw": [
    [
     "conditional"
    ],
    [
     "condition"
    ],
    [
     "matches"
    ],
    [
     "bean"
    ]
   ]
  },
  {
   "q": "@ConditionalOnBean và @ConditionalOnMissingBean khác nhau thế nào?",
   "a": "Đều là specialization của @Conditional kiểm tra sự tồn tại bean. @ConditionalOnBean: chỉ tạo bean nếu đã có bean kiểu chỉ định trong context. @ConditionalOnMissingBean: chỉ tạo nếu chưa có bean kiểu đó, hữu ích để cung cấp default bean mà người dùng có thể ghi đè.",
   "kw": [
    [
     "conditionalonbean"
    ],
    [
     "conditionalonmissingbean"
    ],
    [
     "tồn tại",
     "exist"
    ],
    [
     "default",
     "mặc định"
    ]
   ]
  },
  {
   "q": "Ví dụ ứng dụng của @ConditionalOnMissingBean trong auto-configuration?",
   "a": "Auto-config khai báo `@Bean @ConditionalOnMissingBean defaultMyService()`. Nếu user tự định nghĩa bean MyService (customMyService) thì defaultMyService không được tạo; ngược lại default được dùng. Đây là cách auto-config cho phép user override.",
   "kw": [
    [
     "conditionalonmissingbean"
    ],
    [
     "default"
    ],
    [
     "override",
     "ghi đè",
     "custom"
    ],
    [
     "auto-config",
     "autoconfiguration"
    ]
   ]
  },
  {
   "q": "@RefreshScope là gì và hoạt động ra sao?",
   "a": "Annotation của Spring Cloud đánh dấu bean sẽ được refresh khi cấu hình thay đổi mà không cần restart. Ứng dụng lấy config từ Config Server qua Config Client; khi config đổi, refresh event được trigger (thường qua /actuator/refresh), Spring destroy và tạo lại các bean @RefreshScope với giá trị mới.",
   "kw": [
    [
     "spring cloud"
    ],
    [
     "refresh"
    ],
    [
     "config server"
    ],
    [
     "/actuator/refresh",
     "actuator"
    ],
    [
     "tạo lại",
     "recreate",
     "destroy"
    ]
   ]
  },
  {
   "q": "Các bước tạo custom auto-configuration trong Spring Boot?",
   "a": "1) Tạo class @Configuration (kèm @ConditionalOnClass, @EnableConfigurationProperties, @Bean @ConditionalOnMissingBean). 2) Tạo class @ConfigurationProperties(prefix=...) quản lý thuộc tính. 3) Đăng ký: META-INF/spring.factories (Boot < 2.7, key EnableAutoConfiguration) hoặc META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports (Boot 2.7+).",
   "kw": [
    [
     "@configuration",
     "configuration"
    ],
    [
     "configurationproperties"
    ],
    [
     "conditionalonclass",
     "conditional"
    ],
    [
     "spring.factories"
    ],
    [
     "autoconfiguration.imports",
     "imports"
    ]
   ]
  },
  {
   "q": "Khác biệt giữa BeanFactoryPostProcessor và BeanDefinitionRegistryPostProcessor?",
   "a": "Cả hai là hook sửa application context trước khi bean được khởi tạo. BeanFactoryPostProcessor sửa đổi bean definitions hiện có (trên ConfigurableListableBeanFactory). BeanDefinitionRegistryPostProcessor mở rộng nó, cho phép đăng ký thêm bean definitions mới (trên BeanDefinitionRegistry) và chạy trước.",
   "kw": [
    [
     "beanfactorypostprocessor"
    ],
    [
     "beandefinitionregistrypostprocessor"
    ],
    [
     "sửa",
     "modify"
    ],
    [
     "đăng ký",
     "register"
    ],
    [
     "beandefinitionregistry",
     "registry"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Spring khám phá annotation lúc runtime chủ yếu bằng cách nào?",
   "o": [
    "Java Reflection",
    "Preprocessor C",
    "Dịch ngược bytecode thủ công",
    "Annotation Processor chạy mỗi request"
   ],
   "a": 0,
   "e": "Reflection đọc metadata class/method/field."
  },
  {
   "q": "Bean Definition là gì?",
   "o": [
    "Instance bean đã khởi tạo",
    "Blueprint định nghĩa cách một bean được tạo và cấu hình trong container",
    "File XML bắt buộc",
    "Một loại annotation"
   ],
   "a": 1,
   "e": "Bean definition là metadata, chưa phải đối tượng."
  },
  {
   "q": "Bước nào xảy ra TRƯỚC khi container tạo bean instance?",
   "o": [
    "Gọi method @PostConstruct",
    "Xử lý request đầu tiên",
    "Quét classpath và tạo Bean Definition",
    "Commit transaction"
   ],
   "a": 2,
   "e": "Scan → definition → khởi tạo container."
  },
  {
   "q": "@Autowired và @Value được xử lý để làm gì?",
   "o": [
    "Tạo proxy transaction",
    "Quét classpath",
    "Sinh bytecode AOT",
    "Dependency injection và value injection"
   ],
   "a": 3,
   "e": "Đó là annotation-based configuration."
  },
  {
   "q": "Với @Transactional, proxy làm gì sau khi method hoàn thành?",
   "o": [
    "Commit hoặc rollback transaction",
    "Luôn commit bất kể exception",
    "Xóa bean",
    "Đóng ApplicationContext"
   ],
   "a": 0,
   "e": "Proxy quản lý vòng đời transaction."
  },
  {
   "q": "Điều kiện của @Conditional được định nghĩa bằng gì?",
   "o": [
    "Interface BeanPostProcessor",
    "Class implement Condition với phương thức matches()",
    "File properties",
    "Annotation @Profile bắt buộc"
   ],
   "a": 1,
   "e": "matches trả về true thì bean được đăng ký."
  },
  {
   "q": "@Conditional có thể áp dụng ở đâu?",
   "o": [
    "Chỉ cấp class",
    "Chỉ cấp field",
    "Cấp class và cấp method (@Bean)",
    "Chỉ trên interface"
   ],
   "a": 2,
   "e": "Dùng được cho @Component, @Configuration và @Bean."
  },
  {
   "q": "Trong ví dụ MyCondition kiểm tra os.name chứa Windows, kết quả khi chạy trên Linux là gì?",
   "o": [
    "Bean vẫn được tạo",
    "Ném exception khi khởi động",
    "Bean tạo với giá trị null",
    "Bean myService không được tạo"
   ],
   "a": 3,
   "e": "matches trả false."
  },
  {
   "q": "@ConditionalOnBean(Foo.class) tạo bean khi nào?",
   "o": [
    "Khi đã tồn tại bean kiểu Foo trong context",
    "Khi không có bean Foo",
    "Luôn luôn",
    "Khi Foo là abstract class"
   ],
   "a": 0,
   "e": "Ngược với ConditionalOnMissingBean."
  },
  {
   "q": "@ConditionalOnMissingBean hữu ích nhất cho việc gì?",
   "o": [
    "Ép bắt buộc dùng bean mặc định",
    "Cung cấp default bean mà người dùng có thể ghi đè",
    "Xóa bean khác",
    "Tắt auto-configuration"
   ],
   "a": 1,
   "e": "Nếu user định nghĩa bean cùng kiểu thì default bị bỏ qua."
  },
  {
   "q": "Trong ví dụ có defaultMyService (@ConditionalOnMissingBean) và customMyService của user, bean nào được tạo?",
   "o": [
    "Chỉ defaultMyService",
    "Cả hai",
    "Chỉ customMyService",
    "Không bean nào"
   ],
   "a": 2,
   "e": "Default không tạo vì đã có bean MyService."
  },
  {
   "q": "@RefreshScope thuộc thư viện nào?",
   "o": [
    "Spring Data",
    "Spring Security",
    "Hibernate",
    "Spring Cloud"
   ],
   "a": 3,
   "e": "Dùng với Spring Cloud Config."
  },
  {
   "q": "@RefreshScope giúp làm gì?",
   "o": [
    "Cập nhật bean khi cấu hình thay đổi mà không restart ứng dụng",
    "Tăng tốc khởi động",
    "Tự động scale",
    "Mã hóa cấu hình"
   ],
   "a": 0,
   "e": "Bean được destroy và tạo lại."
  },
  {
   "q": "Endpoint nào thường dùng để trigger refresh?",
   "o": [
    "/actuator/restart",
    "/actuator/refresh",
    "/actuator/reload-beans",
    "/refresh-config/all"
   ],
   "a": 1,
   "e": "Gửi POST tới endpoint này."
  },
  {
   "q": "Khi refresh event xảy ra, bean @RefreshScope bị gì?",
   "o": [
    "Bị sửa trực tiếp field",
    "Không thay đổi",
    "Bị hủy và tạo lại với giá trị cấu hình mới",
    "Bị giữ nguyên và chỉ cache"
   ],
   "a": 2,
   "e": "Giá trị mới được inject vào bean mới."
  },
  {
   "q": "Bean @RefreshScope lấy cấu hình tập trung từ đâu?",
   "o": [
    "Từ database ứng dụng",
    "Từ file jar",
    "Từ Redis mặc định",
    "Config Server qua Spring Cloud Config Client"
   ],
   "a": 3,
   "e": "Config Server là nguồn tập trung."
  },
  {
   "q": "Annotation nào kiểm soát auto-config chỉ chạy khi một class có trên classpath?",
   "o": [
    "@ConditionalOnClass",
    "@ConditionalOnProperty",
    "@ConditionalOnBean",
    "@ConditionalOnWebApplication"
   ],
   "a": 0,
   "e": "Ví dụ @ConditionalOnClass(MyLibrary.class)."
  },
  {
   "q": "@EnableConfigurationProperties(MyLibraryProperties.class) dùng để làm gì?",
   "o": [
    "Bật caching",
    "Kích hoạt class @ConfigurationProperties thành bean",
    "Tạo database schema",
    "Đăng ký servlet"
   ],
   "a": 1,
   "e": "Cho phép bind prefix mylibrary.* vào class."
  },
  {
   "q": "@ConfigurationProperties(prefix = \"mylibrary\") làm gì?",
   "o": [
    "Tạo bean MyLibrary",
    "Chạy migration",
    "Bind các thuộc tính mylibrary.* vào các field của class",
    "Đọc từ biến môi trường duy nhất"
   ],
   "a": 2,
   "e": "Ví dụ mylibrary.url → field url."
  },
  {
   "q": "Với Spring Boot 2.7+, tệp đăng ký auto-configuration là gì?",
   "o": [
    "META-INF/spring.factories bắt buộc",
    "application.yml",
    "META-INF/MANIFEST.MF",
    "META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports"
   ],
   "a": 3,
   "e": "spring.factories dùng cho Boot < 2.7."
  },
  {
   "q": "Với Spring Boot < 2.7, đăng ký auto-config ở đâu?",
   "o": [
    "META-INF/spring.factories với key EnableAutoConfiguration",
    "META-INF/spring/...AutoConfiguration.imports",
    "web.xml",
    "application.properties"
   ],
   "a": 0,
   "e": "Key: org.springframework.boot.autoconfigure.EnableAutoConfiguration."
  },
  {
   "q": "Nội dung tệp AutoConfiguration.imports là gì?",
   "o": [
    "Cấu hình JSON",
    "Danh sách tên đầy đủ các auto-configuration class, mỗi dòng một class",
    "Thuộc tính key=value",
    "Mã SQL"
   ],
   "a": 1,
   "e": "Ví dụ com.example.MyLibraryAutoConfiguration."
  },
  {
   "q": "BeanFactoryPostProcessor hoạt động trên đối tượng nào?",
   "o": [
    "BeanDefinitionRegistry",
    "ApplicationEventPublisher",
    "ConfigurableListableBeanFactory",
    "ServletContext"
   ],
   "a": 2,
   "e": "Registry là của BeanDefinitionRegistryPostProcessor."
  },
  {
   "q": "BeanDefinitionRegistryPostProcessor cho phép làm gì thêm so với BeanFactoryPostProcessor?",
   "o": [
    "Chỉ đọc bean definitions",
    "Sửa bean instance sau khởi tạo",
    "Tạo proxy AOP",
    "Đăng ký thêm bean definitions mới"
   ],
   "a": 3,
   "e": "Nó là extension của BeanFactoryPostProcessor."
  },
  {
   "q": "Mối quan hệ giữa hai interface post processor?",
   "o": [
    "BeanDefinitionRegistryPostProcessor là extension của BeanFactoryPostProcessor",
    "Hai interface độc lập",
    "BeanFactoryPostProcessor kế thừa Registry",
    "Cả hai là cùng interface"
   ],
   "a": 0,
   "e": "Registry post-processor chạy trước."
  },
  {
   "q": "Hai post processor này can thiệp vào thời điểm nào?",
   "o": [
    "Sau khi mọi bean khởi tạo",
    "Trước khi các bean được khởi tạo",
    "Mỗi lần request",
    "Khi application shutdown"
   ],
   "a": 1,
   "e": "Chúng sửa metadata/definition."
  },
  {
   "q": "Annotation @Aspect, @Before, @After được Spring dùng để làm gì?",
   "o": [
    "Cấu hình connection pool",
    "Tạo REST endpoint",
    "Định nghĩa aspect, Spring tạo proxy áp dụng cross-cutting concerns",
    "Quản lý profile"
   ],
   "a": 2,
   "e": "Logging, security, transaction là cross-cutting concerns."
  },
  {
   "q": "Custom annotation trong Spring có thể dùng làm gì?",
   "o": [
    "Thay đổi JVM",
    "Tự động tạo database",
    "Chỉ để tài liệu hóa",
    "Đóng gói metadata hoặc cấu hình riêng của ứng dụng"
   ],
   "a": 3,
   "e": "Spring cho phép tạo custom annotation (meta-annotation)."
  },
  {
   "q": "Phát biểu nào về auto-configuration tùy chỉnh là ĐÚNG?",
   "o": [
    "Nên kết hợp @ConditionalOnMissingBean để user có thể override",
    "Phải luôn ghi đè bean của user",
    "Không thể dùng @Conditional",
    "Chỉ hoạt động với XML"
   ],
   "a": 0,
   "e": "Đây là mẫu thiết kế chuẩn của Spring Boot."
  }
 ]
};
