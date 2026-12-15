window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t60"] = {
 "essays": [
  {
   "q": "Phân biệt QA, QC và Testing.",
   "a": "QA (Quality Assurance) bảo đảm chất lượng ở tầm quy trình, mang tính phòng ngừa lỗi (tiêu chuẩn, quy trình, audit, cải tiến). QC (Quality Control) kiểm soát chất lượng ở tầm sản phẩm, phát hiện lỗi (kiểm tra, đo lường, xác nhận). Testing là hoạt động thực thi nhằm phát hiện lỗi, đánh giá chất lượng và rủi ro.",
   "kw": [
    [
     "qa",
     "quality assurance"
    ],
    [
     "qc",
     "quality control"
    ],
    [
     "quy trình",
     "process"
    ],
    [
     "sản phẩm",
     "product"
    ],
    [
     "phòng ngừa",
     "prevent"
    ],
    [
     "phát hiện",
     "detect"
    ]
   ]
  },
  {
   "q": "Verification và Validation khác nhau thế nào?",
   "a": "Verification (xác minh) trả lời \"làm đúng đặc tả không?\", tức đúng theo yêu cầu/thiết kế. Validation (thẩm định) trả lời \"có đáp ứng nhu cầu người dùng không?\". Cả hai cùng hỗ trợ quản trị rủi ro, tăng độ tin cậy và quyết định phát hành.",
   "kw": [
    [
     "verification",
     "xác minh"
    ],
    [
     "validation",
     "thẩm định"
    ],
    [
     "đặc tả",
     "yêu cầu",
     "specification",
     "requirement"
    ],
    [
     "người dùng",
     "nhu cầu",
     "user need"
    ]
   ]
  },
  {
   "q": "Nêu các nguyên tắc kiểm thử theo ISTQB.",
   "a": "Testing cho thấy sự có mặt của lỗi chứ không chứng minh không có lỗi. Kiểm thử toàn diện là bất khả thi nên ưu tiên theo rủi ro (risk-based). Hiệu quả phụ thuộc ngữ cảnh và test càng sớm càng tốt (shift-left). Lỗi thường tập trung vào một số vùng (defect clustering) và test lặp lại mãi sẽ kém hiệu quả (pesticide paradox).",
   "kw": [
    [
     "không chứng minh",
     "presence of defect",
     "sự có mặt của lỗi"
    ],
    [
     "toàn diện",
     "exhaustive"
    ],
    [
     "rủi ro",
     "risk"
    ],
    [
     "defect clustering",
     "tập trung"
    ],
    [
     "pesticide paradox",
     "thuốc trừ sâu"
    ],
    [
     "shift-left",
     "sớm"
    ]
   ]
  },
  {
   "q": "Các cấp độ kiểm thử (Test Levels) gồm những gì?",
   "a": "Unit (đơn vị nhỏ nhất, thường do dev), Integration (tích hợp các thành phần), System (kiểm tra hệ thống end-to-end dựa trên yêu cầu nghiệp vụ, data thực tế) và Acceptance (xác nhận với người dùng/doanh nghiệp, gồm UAT và OAT).",
   "kw": [
    [
     "unit"
    ],
    [
     "integration",
     "tích hợp"
    ],
    [
     "system",
     "hệ thống"
    ],
    [
     "acceptance",
     "uat"
    ],
    [
     "oat"
    ]
   ]
  },
  {
   "q": "UAT và OAT khác nhau thế nào?",
   "a": "UAT (User Acceptance Test) do người dùng/doanh nghiệp/khách hàng xác nhận hệ thống đáp ứng nhu cầu nghiệp vụ. OAT (Operational Acceptance Test) kiểm tra khả năng vận hành: backup/restore, monitoring, failover, disaster recovery.",
   "kw": [
    [
     "uat",
     "user acceptance"
    ],
    [
     "oat",
     "operational"
    ],
    [
     "backup",
     "restore"
    ],
    [
     "failover",
     "dr",
     "disaster"
    ],
    [
     "monitoring"
    ]
   ]
  },
  {
   "q": "Phân biệt Functional và Non-Functional testing, cho ví dụ.",
   "a": "Functional xác minh chức năng theo yêu cầu (use case, business rules). Non-Functional kiểm tra các đặc tính phi chức năng như hiệu năng, bảo mật, khả dụng, tương thích, khả năng truy cập (a11y), độ tin cậy.",
   "kw": [
    [
     "functional",
     "chức năng"
    ],
    [
     "non-functional",
     "phi chức năng"
    ],
    [
     "hiệu năng",
     "performance"
    ],
    [
     "bảo mật",
     "security"
    ],
    [
     "use case",
     "business rule",
     "yêu cầu"
    ]
   ]
  },
  {
   "q": "Regression, Smoke/Sanity và Exploratory testing là gì?",
   "a": "Regression đảm bảo thay đổi không phá vỡ chức năng cũ. Smoke kiểm tra nhanh, rộng mà nông xem build có khả dụng cơ bản trước khi test sâu; Sanity kiểm tra hẹp vào chỗ vừa sửa xem có hợp lý không. Exploratory là khám phá tự do dựa trên kinh nghiệm và heuristic, thường theo phiên (session-based) có mục tiêu và giới hạn thời gian.",
   "kw": [
    [
     "regression"
    ],
    [
     "smoke",
     "sanity"
    ],
    [
     "exploratory",
     "khám phá"
    ],
    [
     "build"
    ],
    [
     "session",
     "phiên"
    ]
   ]
  },
  {
   "q": "Kể các kỹ thuật thiết kế test hộp đen.",
   "a": "Phân lớp tương đương (Equivalence Partitioning), Giá trị biên (Boundary Value Analysis), Bảng quyết định (Decision Table), Chuyển trạng thái (State Transition), Kết hợp cặp (Pairwise/Combinatorial) và theo Use Case/Scenario.",
   "kw": [
    [
     "equivalence",
     "tương đương"
    ],
    [
     "boundary",
     "biên"
    ],
    [
     "decision table",
     "bảng quyết định"
    ],
    [
     "state transition",
     "chuyển trạng thái"
    ],
    [
     "pairwise",
     "combinatorial"
    ]
   ]
  },
  {
   "q": "Test Plan, Test Strategy, Test Case, Test Suite khác nhau thế nào?",
   "a": "Test Plan: phạm vi, mục tiêu, chiến lược, tiến độ, nguồn lực, rủi ro của một dự án. Test Strategy: định hướng cấp tổ chức/chương trình, tái sử dụng cho nhiều dự án. Test Case: bước thực hiện, dữ liệu, expected result (có thể viết BDD Given/When/Then). Test Suite: nhóm test case theo mục đích (smoke, regression, feature).",
   "kw": [
    [
     "test plan"
    ],
    [
     "test strategy",
     "chiến lược"
    ],
    [
     "test case"
    ],
    [
     "test suite"
    ],
    [
     "expected result",
     "given",
     "bdd"
    ]
   ]
  },
  {
   "q": "RTM (Requirements Traceability Matrix) dùng để làm gì?",
   "a": "RTM bám vết mối liên hệ giữa yêu cầu, test case và defect, giúp đảm bảo mọi yêu cầu đều có test bao phủ (requirement coverage) và biết ảnh hưởng khi yêu cầu thay đổi.",
   "kw": [
    [
     "rtm",
     "traceability"
    ],
    [
     "yêu cầu",
     "requirement"
    ],
    [
     "test case"
    ],
    [
     "defect",
     "lỗi"
    ]
   ]
  },
  {
   "q": "Vòng đời lỗi (Defect Lifecycle) và Severity vs Priority.",
   "a": "Vòng đời: New, Assigned, In Progress, Fixed, Retest, Closed hoặc Reopen. Severity là mức nghiêm trọng về kỹ thuật, Priority là mức ưu tiên xử lý theo kinh doanh/thời gian. Hai thứ có thể khác nhau, ví dụ lỗi chính tả logo trang chủ severity thấp nhưng priority cao.",
   "kw": [
    [
     "new",
     "assigned",
     "fixed"
    ],
    [
     "retest",
     "reopen",
     "closed"
    ],
    [
     "severity",
     "nghiêm trọng"
    ],
    [
     "priority",
     "ưu tiên"
    ],
    [
     "kỹ thuật",
     "kinh doanh",
     "business"
    ]
   ]
  },
  {
   "q": "Một bug report tốt cần có những gì?",
   "a": "Bước tái hiện (STR), môi trường, dữ liệu dùng, logs/screenshot, expected vs actual result và phạm vi ảnh hưởng. Nên triage để phân loại/ưu tiên và dùng RCA (5 Whys, Fishbone, Pareto) cùng hành động phòng ngừa (CAPA).",
   "kw": [
    [
     "str",
     "bước tái hiện",
     "reproduce"
    ],
    [
     "môi trường",
     "environment"
    ],
    [
     "expected",
     "actual"
    ],
    [
     "log",
     "screenshot"
    ],
    [
     "triage",
     "rca"
    ]
   ]
  },
  {
   "q": "Test Data Management và Service Virtualization là gì?",
   "a": "TDM gồm ẩn danh/mask dữ liệu thật, sinh dữ liệu tổng hợp (synthetic) và seed/làm mới có kiểm soát. Service Virtualization mô phỏng hệ thống phụ thuộc khi chưa sẵn sàng hoặc đắt đỏ, bằng công cụ như WireMock, MockServer, Mountebank.",
   "kw": [
    [
     "mask",
     "ẩn danh"
    ],
    [
     "synthetic",
     "tổng hợp"
    ],
    [
     "seed"
    ],
    [
     "service virtualization",
     "mô phỏng"
    ],
    [
     "wiremock",
     "mockserver",
     "mountebank"
    ]
   ]
  },
  {
   "q": "Khi nào nên tự động hóa kiểm thử? Chiến lược automation?",
   "a": "Nên tự động hóa kịch bản lặp lại (regression/smoke), ổn định, khối lượng lớn, ROI dương, sản phẩm có vòng đời dài và release thường xuyên. Theo kim tự tháp test: nhiều unit/API, ít UI/E2E; ưu tiên API vì nhanh và ổn định, hạn chế UI flaky.",
   "kw": [
    [
     "lặp lại",
     "regression",
     "repeat"
    ],
    [
     "roi"
    ],
    [
     "kim tự tháp",
     "pyramid"
    ],
    [
     "api"
    ],
    [
     "ui",
     "e2e",
     "flaky"
    ]
   ]
  },
  {
   "q": "Phân biệt Performance, Load, Stress và Soak testing.",
   "a": "Performance/Benchmark đo độ trễ, thông lượng ở tải tiêu chuẩn. Load tăng dần đến ngưỡng mục tiêu (SLA/SLO). Stress vượt ngưỡng để tìm điểm gãy và quan sát suy giảm. Soak/Endurance chạy dài để lộ rò rỉ tài nguyên.",
   "kw": [
    [
     "load"
    ],
    [
     "stress",
     "điểm gãy",
     "breaking"
    ],
    [
     "soak",
     "endurance"
    ],
    [
     "rò rỉ",
     "leak"
    ],
    [
     "sla",
     "slo",
     "ngưỡng"
    ]
   ]
  },
  {
   "q": "Các chỉ số chính của performance testing là gì?",
   "a": "Response time (p50/p95/p99), throughput (req/s), error rate, resource usage (CPU/RAM/IO) và concurrency. Công cụ: JMeter, Gatling, k6, Locust; báo cáo so sánh baseline và nêu bottleneck.",
   "kw": [
    [
     "response time",
     "p95",
     "p99"
    ],
    [
     "throughput"
    ],
    [
     "error rate"
    ],
    [
     "cpu",
     "ram",
     "resource"
    ],
    [
     "jmeter",
     "gatling",
     "k6"
    ]
   ]
  },
  {
   "q": "DAST, SAST, SCA và Penetration Testing khác nhau thế nào?",
   "a": "DAST quét động ứng dụng đang chạy (OWASP ZAP, Burp). SAST phân tích mã nguồn tĩnh (SonarQube, Semgrep). SCA kiểm tra dependency có lỗ hổng (Dependency-Check, Snyk). Penetration Testing là kiểm thử xâm nhập có kịch bản chuyên sâu.",
   "kw": [
    [
     "dast",
     "dynamic"
    ],
    [
     "sast",
     "static",
     "tĩnh"
    ],
    [
     "sca",
     "dependency"
    ],
    [
     "penetration",
     "xâm nhập"
    ],
    [
     "zap",
     "sonarqube",
     "snyk"
    ]
   ]
  },
  {
   "q": "Shift-left và Shift-right testing là gì?",
   "a": "Shift-left: tham gia sớm từ giai đoạn yêu cầu/thiết kế, xác định acceptance criteria và testability. Shift-right: giám sát sau phát hành bằng monitoring, canary, chaos, synthetic tests.",
   "kw": [
    [
     "shift-left",
     "sớm"
    ],
    [
     "shift-right",
     "sau phát hành"
    ],
    [
     "monitoring",
     "canary",
     "chaos"
    ],
    [
     "acceptance criteria",
     "testability"
    ]
   ]
  },
  {
   "q": "Nêu các chỉ số và báo cáo kiểm thử quan trọng.",
   "a": "Coverage (functional, requirement, risk), defect metrics (defect density, leakage/escaped defects, reopen rate, MTTD, MTTR), test execution (pass/fail/blocked, cycle time, flaky rate). Báo cáo nên có xu hướng theo sprint/release, insight và khuyến nghị hành động, không chỉ là con số.",
   "kw": [
    [
     "coverage"
    ],
    [
     "defect density",
     "leakage",
     "escaped"
    ],
    [
     "mttd",
     "mttr"
    ],
    [
     "pass",
     "fail",
     "blocked"
    ],
    [
     "flaky"
    ],
    [
     "khuyến nghị",
     "insight",
     "recommend"
    ]
   ]
  },
  {
   "q": "Nêu một số anti-pattern trong kiểm thử.",
   "a": "Test chỉ để đạt số lượng, không gắn yêu cầu/rủi ro; phụ thuộc môi trường/dữ liệu khó kiểm soát gây flaky; lạm dụng UI E2E automation làm chạy chậm, khó bảo trì; báo cáo chỉ có con số, thiếu phân tích nguyên nhân và khuyến nghị.",
   "kw": [
    [
     "số lượng",
     "quantity"
    ],
    [
     "flaky",
     "môi trường",
     "dữ liệu"
    ],
    [
     "ui",
     "e2e"
    ],
    [
     "báo cáo",
     "report"
    ],
    [
     "nguyên nhân",
     "khuyến nghị"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "QA khác QC chủ yếu ở điểm nào?",
   "o": [
    "QA tập trung quy trình để phòng ngừa lỗi, QC kiểm tra sản phẩm để phát hiện lỗi",
    "QA phát hiện lỗi còn QC phòng ngừa lỗi",
    "QA chỉ do dev làm còn QC chỉ do khách hàng làm",
    "Hai khái niệm hoàn toàn giống nhau"
   ],
   "a": 0,
   "e": "QA là process-oriented/phòng ngừa; QC là product-oriented/phát hiện."
  },
  {
   "q": "Phát biểu nào đúng về Testing?",
   "o": [
    "Chứng minh sản phẩm không còn lỗi",
    "Là hoạt động thực thi nhằm phát hiện lỗi, đánh giá chất lượng và rủi ro",
    "Chỉ thực hiện sau khi phát hành",
    "Chỉ do khách hàng thực hiện"
   ],
   "a": 1,
   "e": "Testing không chứng minh hết lỗi."
  },
  {
   "q": "Verification trả lời câu hỏi nào?",
   "o": [
    "Sản phẩm có đáp ứng nhu cầu người dùng không?",
    "Hệ thống chịu được bao nhiêu user?",
    "Chúng ta có làm đúng đặc tả không?",
    "Có bao nhiêu defect đã đóng?"
   ],
   "a": 2,
   "e": "Validation mới trả lời về nhu cầu người dùng."
  },
  {
   "q": "Validation trả lời câu hỏi nào?",
   "o": [
    "Code có đúng chuẩn coding convention không?",
    "Tài liệu thiết kế có đúng định dạng không?",
    "Bao nhiêu test case pass?",
    "Sản phẩm có đáp ứng nhu cầu người dùng không?"
   ],
   "a": 3,
   "e": "Validation hướng tới nhu cầu thực."
  },
  {
   "q": "Nguyên tắc ISTQB nào đúng?",
   "o": [
    "Testing cho thấy sự có mặt của lỗi, không chứng minh không có lỗi",
    "Testing đầy đủ có thể chứng minh không còn lỗi",
    "Mọi dự án nên dùng cùng một cách test",
    "Lỗi phân bố đồng đều trong mọi module"
   ],
   "a": 0,
   "e": "Đây là nguyên tắc đầu tiên của ISTQB."
  },
  {
   "q": "Vì sao kiểm thử toàn diện (exhaustive) bất khả thi?",
   "o": [
    "Vì công cụ không hỗ trợ",
    "Tổ hợp input và điều kiện quá lớn nên phải ưu tiên theo rủi ro",
    "Vì dev không cho phép",
    "Vì khách hàng không muốn"
   ],
   "a": 1,
   "e": "Dẫn đến risk-based testing."
  },
  {
   "q": "Defect clustering nghĩa là gì?",
   "o": [
    "Lỗi phân bố đều",
    "Lỗi chỉ xuất hiện ở UI",
    "Phần lớn lỗi tập trung ở một số ít module",
    "Mỗi test case phát hiện đúng một lỗi"
   ],
   "a": 2,
   "e": "Nguyên lý Pareto trong lỗi."
  },
  {
   "q": "Pesticide paradox mô tả điều gì?",
   "o": [
    "Test càng nhiều thì lỗi càng tăng",
    "Test tự động luôn tìm nhiều lỗi hơn",
    "Lỗi hóa học trong môi trường test",
    "Chạy mãi cùng một bộ test sẽ dần không tìm ra lỗi mới"
   ],
   "a": 3,
   "e": "Cần cập nhật/bổ sung test case."
  },
  {
   "q": "Shift-left testing có nghĩa là gì?",
   "o": [
    "Tham gia kiểm thử sớm từ giai đoạn yêu cầu/thiết kế",
    "Chỉ test sau khi release",
    "Chỉ test trên môi trường PROD",
    "Bỏ qua test của dev"
   ],
   "a": 0,
   "e": "Càng sớm càng rẻ."
  },
  {
   "q": "Cấp độ kiểm thử nào kiểm tra hệ thống end-to-end dựa trên yêu cầu nghiệp vụ?",
   "o": [
    "Unit Testing",
    "System Testing",
    "Component Testing riêng lẻ của dev",
    "Static Review"
   ],
   "a": 1,
   "e": "System test nhìn hệ thống hoàn chỉnh."
  },
  {
   "q": "Regression testing nhằm mục đích gì?",
   "o": [
    "Kiểm tra giao diện đa ngôn ngữ",
    "Kiểm tra tải cực đại",
    "Đảm bảo thay đổi không phá vỡ chức năng cũ",
    "Kiểm tra bản cài đặt lần đầu"
   ],
   "a": 2,
   "e": "Thường được tự động hóa."
  },
  {
   "q": "Smoke testing là gì?",
   "o": [
    "Test tải kéo dài nhiều giờ",
    "Test bảo mật xâm nhập",
    "Test toàn bộ mã nguồn",
    "Kiểm tra nhanh xem build có khả dụng cơ bản trước khi test sâu"
   ],
   "a": 3,
   "e": "Smoke để quyết định có test tiếp hay trả build."
  },
  {
   "q": "Exploratory testing có đặc điểm nào?",
   "o": [
    "Khám phá tự do dựa trên kinh nghiệm và heuristic",
    "Bắt buộc theo script từng bước",
    "Chỉ chạy bằng công cụ tự động",
    "Không cần tester có hiểu biết"
   ],
   "a": 0,
   "e": "Thường theo phiên có mục tiêu và giới hạn thời gian."
  },
  {
   "q": "Data/ETL Testing tập trung vào điều gì?",
   "o": [
    "Màu sắc giao diện",
    "Tính toàn vẹn dữ liệu, so khớp nguồn-đích",
    "Tốc độ render trang",
    "Khả năng chịu tải HTTP"
   ],
   "a": 1,
   "e": "Kiểm tra dữ liệu qua pipeline."
  },
  {
   "q": "Kỹ thuật nào thuộc hộp đen?",
   "o": [
    "Statement coverage",
    "Branch coverage",
    "Boundary Value Analysis",
    "Path coverage"
   ],
   "a": 2,
   "e": "Ba loại còn lại là hộp trắng."
  },
  {
   "q": "Một trường nhập tuổi hợp lệ 18-60. Theo Boundary Value Analysis, cần test các giá trị nào?",
   "o": [
    "1, 30, 100",
    "0, 25, 50",
    "18, 30, 60 mà không cần giá trị ngoài biên",
    "17, 18, 60, 61"
   ],
   "a": 3,
   "e": "Test sát biên trong và ngoài biên."
  },
  {
   "q": "Equivalence Partitioning làm gì?",
   "o": [
    "Chia input thành các lớp tương đương và chọn đại diện từ mỗi lớp",
    "Test mọi giá trị có thể",
    "Chỉ test các giá trị biên",
    "Chỉ test giá trị ngẫu nhiên"
   ],
   "a": 0,
   "e": "Giảm số test mà vẫn bao phủ."
  },
  {
   "q": "Kỹ thuật nào phù hợp khi kết quả phụ thuộc tổ hợp nhiều điều kiện nghiệp vụ?",
   "o": [
    "Statement coverage",
    "Decision Table",
    "Soak test",
    "Smoke test"
   ],
   "a": 1,
   "e": "Bảng quyết định liệt kê tổ hợp điều kiện và hành động."
  },
  {
   "q": "Kỹ thuật nào phù hợp cho đối tượng có các trạng thái như Draft, Submitted, Approved?",
   "o": [
    "Pairwise",
    "Boundary Value Analysis",
    "State Transition",
    "Penetration Testing"
   ],
   "a": 2,
   "e": "Test chuyển trạng thái hợp lệ và không hợp lệ."
  },
  {
   "q": "Pairwise testing giúp gì?",
   "o": [
    "Test mọi tổ hợp đầy đủ",
    "Chỉ test một tham số",
    "Sinh dữ liệu giả",
    "Giảm số tổ hợp tham số bằng cách bao phủ mọi cặp giá trị"
   ],
   "a": 3,
   "e": "Kỹ thuật combinatorial."
  },
  {
   "q": "Test Strategy khác Test Plan ở điểm nào?",
   "o": [
    "Strategy ở cấp tổ chức/chương trình, tái sử dụng nhiều dự án",
    "Strategy chứa từng bước của test case",
    "Strategy chỉ dùng cho một sprint",
    "Strategy là báo cáo kết quả test"
   ],
   "a": 0,
   "e": "Plan cụ thể cho một dự án/release."
  },
  {
   "q": "Test Case theo BDD thường viết dạng nào?",
   "o": [
    "If/Else/Endif",
    "Given/When/Then",
    "Try/Catch/Finally",
    "Select/From/Where"
   ],
   "a": 1,
   "e": "Cú pháp Gherkin."
  },
  {
   "q": "RTM dùng để làm gì?",
   "o": [
    "Đo hiệu năng hệ thống",
    "Quản lý dữ liệu test",
    "Bám vết yêu cầu, test case và defect",
    "Phân tích bảo mật"
   ],
   "a": 2,
   "e": "Requirements Traceability Matrix."
  },
  {
   "q": "Defect lifecycle nào hợp lý?",
   "o": [
    "New, Closed, Assigned, Fixed",
    "Fixed, New, Retest, Assigned",
    "Retest, New, In Progress, Closed",
    "New, Assigned, In Progress, Fixed, Retest, Closed"
   ],
   "a": 3,
   "e": "Nếu retest fail thì Reopen."
  },
  {
   "q": "Thành phần nào KHÔNG cần thiết của một bug report tốt?",
   "o": [
    "Ý kiến cá nhân về dev gây ra lỗi",
    "Bước tái hiện (STR)",
    "Môi trường và dữ liệu",
    "Expected vs actual result"
   ],
   "a": 0,
   "e": "Bug report cần khách quan và đủ thông tin tái hiện."
  },
  {
   "q": "RCA bao gồm các kỹ thuật nào?",
   "o": [
    "Smoke, Sanity, Regression",
    "5 Whys, Fishbone, Pareto",
    "Selenium, Cypress, Playwright",
    "DAST, SAST, SCA"
   ],
   "a": 1,
   "e": "RCA tìm nguyên nhân gốc."
  },
  {
   "q": "Môi trường kiểm thử nào thường gần giống production nhất trước khi phát hành?",
   "o": [
    "DEV",
    "Máy local của dev",
    "PRE-PROD",
    "Sandbox cá nhân"
   ],
   "a": 2,
   "e": "Thứ tự thường DEV, SIT, UAT, PRE-PROD, PROD."
  },
  {
   "q": "Cách xử lý dữ liệu thật nhạy cảm trong môi trường test?",
   "o": [
    "Copy nguyên bản sang DEV",
    "Gửi qua email cho tester",
    "Để trong repo public",
    "Ẩn danh/mask dữ liệu"
   ],
   "a": 3,
   "e": "Bảo vệ dữ liệu cá nhân."
  },
  {
   "q": "Kim tự tháp test tự động khuyến nghị gì?",
   "o": [
    "Nhiều test unit/API, ít test UI/E2E",
    "Nhiều UI/E2E, ít unit",
    "Số lượng bằng nhau mọi tầng",
    "Chỉ có UI test"
   ],
   "a": 0,
   "e": "UI chậm và flaky."
  },
  {
   "q": "Công cụ nào dùng cho API testing?",
   "o": [
    "Selenium WebDriver",
    "Postman/Newman",
    "Cypress",
    "Gatling"
   ],
   "a": 1,
   "e": "Selenium/Cypress là UI, Gatling là performance."
  },
  {
   "q": "Loại test hiệu năng nào chạy dài để lộ rò rỉ tài nguyên?",
   "o": [
    "Smoke",
    "Stress",
    "Soak/Endurance",
    "Spike nhỏ ngắn hạn"
   ],
   "a": 2,
   "e": "Rò rỉ bộ nhớ lộ sau thời gian dài."
  },
  {
   "q": "Stress testing nhằm mục đích gì?",
   "o": [
    "Chỉ đo tải tiêu chuẩn",
    "Kiểm tra giao diện",
    "Kiểm tra ngôn ngữ",
    "Vượt ngưỡng để tìm điểm gãy và quan sát suy giảm"
   ],
   "a": 3,
   "e": "Load là đến ngưỡng mục tiêu."
  },
  {
   "q": "p95 response time nghĩa là gì?",
   "o": [
    "95% request có thời gian phản hồi không vượt quá giá trị đó",
    "Trung bình của 95 request",
    "Thời gian phản hồi nhanh nhất",
    "95% request bị lỗi"
   ],
   "a": 0,
   "e": "Phân vị 95."
  },
  {
   "q": "Công cụ nào dùng cho performance testing?",
   "o": [
    "OWASP ZAP",
    "JMeter",
    "Pact",
    "SonarQube"
   ],
   "a": 1,
   "e": "JMeter, Gatling, k6, Locust."
  },
  {
   "q": "DAST là gì?",
   "o": [
    "Phân tích mã nguồn tĩnh",
    "Kiểm tra dependency",
    "Quét động ứng dụng đang chạy",
    "Review thiết kế"
   ],
   "a": 2,
   "e": "Ví dụ OWASP ZAP, Burp Suite."
  },
  {
   "q": "SAST là gì?",
   "o": [
    "Quét ứng dụng khi chạy",
    "Test tải",
    "Phỏng vấn người dùng",
    "Phân tích mã tĩnh, ví dụ SonarQube hoặc Semgrep"
   ],
   "a": 3,
   "e": "SAST chạy trên source."
  },
  {
   "q": "SCA kiểm tra điều gì?",
   "o": [
    "Dependency/thư viện bên thứ ba có lỗ hổng",
    "Giao diện đa ngôn ngữ",
    "Tốc độ query",
    "Mã hóa mật khẩu trong DB"
   ],
   "a": 0,
   "e": "Ví dụ Snyk, OWASP Dependency-Check."
  },
  {
   "q": "Mục nào KHÔNG nằm trong OWASP Top 10 tóm tắt của tài liệu?",
   "o": [
    "Injection",
    "Memory Leak",
    "Broken Access Control",
    "SSRF"
   ],
   "a": 1,
   "e": "Memory leak là vấn đề hiệu năng/độ ổn định, không có trong danh sách."
  },
  {
   "q": "Accessibility (a11y) thường tham chiếu chuẩn nào?",
   "o": [
    "ISO 9001 là chuẩn a11y duy nhất",
    "PCI DSS",
    "WCAG 2.x",
    "GDPR"
   ],
   "a": 2,
   "e": "WCAG liên quan keyboard navigation, aria-label, contrast, screen reader."
  },
  {
   "q": "Internationalization (i18n) test gồm những gì?",
   "o": [
    "Chỉ tốc độ mạng",
    "Chỉ test SQL Injection",
    "Chỉ test trên Chrome",
    "Định dạng số/ngày, RTL, cắt chữ, dịch"
   ],
   "a": 3,
   "e": "Kiểm tra theo ngôn ngữ/vùng."
  },
  {
   "q": "Shift-right testing gồm hoạt động nào?",
   "o": [
    "Monitoring, canary, chaos, synthetic tests sau phát hành",
    "Chỉ review yêu cầu",
    "Chỉ unit test",
    "Chỉ UAT"
   ],
   "a": 0,
   "e": "Giám sát sau release."
  },
  {
   "q": "Pact là công cụ gì?",
   "o": [
    "Load testing",
    "Contract testing giảm đứt gãy API giữa các team",
    "Quản lý test case",
    "Mô phỏng dữ liệu"
   ],
   "a": 1,
   "e": "Consumer-driven contract testing."
  },
  {
   "q": "Công cụ nào là test management?",
   "o": [
    "Burp Suite",
    "Locust",
    "TestRail",
    "Playwright"
   ],
   "a": 2,
   "e": "Cùng Zephyr, Xray, qTest."
  },
  {
   "q": "Defect leakage (escaped defects) là gì?",
   "o": [
    "Lỗi đã được fix",
    "Lỗi tìm thấy trong unit test",
    "Số lượng test case",
    "Lỗi lọt ra production mà test không bắt được"
   ],
   "a": 3,
   "e": "Chỉ số đo hiệu quả test."
  },
  {
   "q": "MTTR là gì?",
   "o": [
    "Thời gian trung bình để sửa lỗi",
    "Thời gian trung bình để phát hiện lỗi",
    "Số lỗi mỗi dòng code",
    "Tỉ lệ test pass"
   ],
   "a": 0,
   "e": "MTTD mới là thời gian phát hiện."
  },
  {
   "q": "Anti-pattern nào đúng trong kiểm thử?",
   "o": [
    "Kết hợp exploratory testing",
    "Lạm dụng UI E2E automation khiến chạy chậm, khó bảo trì",
    "Thiết kế test độc lập",
    "Gắn test vào DevOps"
   ],
   "a": 1,
   "e": "Ba lựa chọn còn lại là best practice."
  }
 ]
};
