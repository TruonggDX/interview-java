window.THEORY = window.THEORY || {};
window.THEORY["t60"] = [
 {
  "h": "QA, QC và Testing",
  "md": "- **QA (Quality Assurance)**: bảo đảm chất lượng ở tầm **quy trình**, mang tính **phòng ngừa** lỗi (tiêu chuẩn, quy trình, audit, cải tiến).\n- **QC (Quality Control)**: kiểm soát chất lượng ở tầm **sản phẩm**, **phát hiện** lỗi (kiểm tra, đo lường, xác nhận).\n- **Testing**: hoạt động thực thi để tìm lỗi, đánh giá chất lượng và rủi ro; là một phần của QC.\n\n**Verification vs Validation**\n- Verification: \"Có làm **đúng đặc tả** không?\" (build the product right).\n- Validation: \"Có đáp ứng **nhu cầu người dùng** không?\" (build the right product).\n\nMục tiêu còn gồm quản trị rủi ro, tăng độ tin cậy và hỗ trợ quyết định phát hành.\n\n> Hay bị hỏi: phân biệt QA và QC bằng một câu: QA là quy trình để lỗi không xảy ra, QC là kiểm tra để tìm lỗi đã xảy ra."
 },
 {
  "h": "7 nguyên tắc kiểm thử (ISTQB)",
  "md": "1. Testing cho thấy **có lỗi**, không chứng minh **không có lỗi**.\n2. **Không thể test toàn diện**; ưu tiên theo rủi ro (risk-based).\n3. **Test sớm** (shift-left) tiết kiệm chi phí.\n4. **Defect clustering**: phần lớn lỗi tập trung ở một số ít module (quy tắc 80/20).\n5. **Pesticide paradox**: chạy mãi một bộ test thì không tìm thêm lỗi mới; phải cập nhật test case.\n6. Kiểm thử **phụ thuộc ngữ cảnh** (app ngân hàng khác game).\n7. **Absence-of-errors fallacy**: hệ thống không lỗi nhưng không đáp ứng nhu cầu vẫn vô dụng.\n\n> Mẹo: học thuộc tên tiếng Anh (pesticide paradox, defect clustering) vì nhà phỏng vấn hay hỏi."
 },
 {
  "h": "Cấp độ kiểm thử (Test Levels)",
  "md": "- **Unit**: đơn vị nhỏ nhất (hàm/class), thường do dev viết.\n- **Integration**: kiểm tra tương tác giữa các component/service.\n- **System**: kiểm tra toàn hệ thống end-to-end theo yêu cầu nghiệp vụ, với dữ liệu gần thực tế.\n- **Acceptance**: xác nhận với người dùng/khách hàng, gồm:\n- **UAT** (User Acceptance Test): người dùng nghiệp vụ xác nhận đáp ứng nhu cầu.\n- **OAT** (Operational Acceptance Test): sẵn sàng vận hành như backup/restore, monitoring, failover, DR.\n\nThứ tự từ nhỏ đến lớn: Unit, Integration, System, Acceptance.\n\n> Hay bị hỏi: system test khác UAT thế nào? System test do team QA kiểm theo đặc tả; UAT do user/business kiểm xem có dùng được trong thực tế."
 },
 {
  "h": "Các loại kiểm thử (Test Types)",
  "md": "- **Functional**: xác minh chức năng theo yêu cầu (use case, business rule).\n- **Non-functional**: hiệu năng, bảo mật, usability, tương thích, accessibility, độ tin cậy.\n- **Regression**: đảm bảo thay đổi mới không phá chức năng cũ.\n- **Smoke**: kiểm tra nhanh build có chạy cơ bản không, trước khi test sâu.\n- **Sanity**: kiểm tra hẹp, tập trung vào chỗ vừa sửa/thay đổi xem hợp lý chưa.\n- **Exploratory**: khám phá tự do dựa trên kinh nghiệm và heuristic, vừa học vừa thiết kế vừa chạy.\n- **Ad-hoc / Session-based**: không kịch bản; session-based có mục tiêu và giới hạn thời gian.\n- **Data/ETL testing**: tính toàn vẹn dữ liệu, so khớp nguồn và đích.\n\n| | Smoke | Sanity | Regression |\n|---|---|---|---|\n| Phạm vi | Rộng, nông | Hẹp, sâu vừa | Rộng |\n| Thời điểm | Build mới | Sau bản fix nhỏ | Sau mọi thay đổi |\n\n> Cạm bẫy: smoke vs sanity hay bị nhầm; giải thích bằng phạm vi và mục đích."
 },
 {
  "h": "Kỹ thuật thiết kế test",
  "md": "**Hộp đen** (dựa trên yêu cầu, không cần biết code):\n- **Equivalence Partitioning**: chia input thành các lớp tương đương, mỗi lớp test một đại diện.\n- **Boundary Value Analysis**: test tại biên (min, min-1, min+1, max, max+1), nơi lỗi hay xuất hiện.\n- **Decision Table**: tổ hợp điều kiện và hành động cho business rule phức tạp.\n- **State Transition**: đối tượng chuyển trạng thái (đơn hàng: new, paid, shipped).\n- **Pairwise/Combinatorial**: giảm số tổ hợp tham số mà vẫn phủ mọi cặp giá trị.\n- **Use case/Scenario**: theo luồng nghiệp vụ.\n\n**Hộp trắng** (dựa trên code): statement, branch, path, condition coverage.\n\nVí dụ: tuổi hợp lệ 18-60 thì lớp: <18, 18-60, >60; biên: 17, 18, 19, 59, 60, 61.\n\n> Mẹo: gắn test case với Acceptance Criteria và **RTM**; ưu tiên theo rủi ro, tần suất dùng, tác động kinh doanh."
 },
 {
  "h": "Tài liệu và quản lý kiểm thử",
  "md": "- **Test Plan**: phạm vi, mục tiêu, chiến lược, tiến độ, nguồn lực, rủi ro (thường cho một dự án/release).\n- **Test Strategy**: định hướng cấp tổ chức/chương trình, dùng lại cho nhiều dự án.\n- **Test Case**: các bước, dữ liệu, expected result; có thể viết dạng **BDD** (Given/When/Then).\n- **Test Suite**: nhóm test theo mục đích (smoke, regression, feature).\n- **RTM** (Requirements Traceability Matrix): bám vết yêu cầu, test case, defect để biết độ phủ.\n- **Risk-based Testing**: xếp hạng rủi ro để ưu tiên thiết kế và thực thi.\n- **Acceptance Criteria / Definition of Done**: tiêu chí chấp nhận.\n\n```\nGiven tài khoản có 100k\nWhen rút 30k\nThen số dư còn 70k\n```\n\n> Hay bị hỏi: Test Plan khác Test Strategy? Strategy là cấp cao, ít đổi; plan cụ thể cho từng dự án."
 },
 {
  "h": "Quản lý lỗi (Defect Management)",
  "md": "**Vòng đời lỗi**: New, Assigned, In Progress, Fixed, Retest, Closed (hoặc Reopen quay lại xử lý). Có thể có thêm Rejected/Duplicate/Deferred.\n\n**Severity vs Priority**\n- **Severity**: mức nghiêm trọng về kỹ thuật (ảnh hưởng hệ thống).\n- **Priority**: thứ tự cần sửa theo kinh doanh/thời gian.\n- Ví dụ: sai chính tả tên công ty trên trang chủ: severity thấp, priority cao. Crash ở tính năng hiếm dùng: severity cao, priority thấp.\n\n**Bug report tốt** gồm: bước tái hiện (STR), môi trường, dữ liệu, log/screenshot, expected vs actual, phạm vi ảnh hưởng.\n\n**Triage**: họp phân loại và ưu tiên, theo dõi SLA xử lý.\n\n**RCA** (Root Cause Analysis): 5 Whys, Fishbone, Pareto; kèm hành động phòng ngừa (CAPA).\n\n> Mẹo: khi được hỏi cho ví dụ severity/priority, dùng đúng hai ví dụ trái chiều ở trên."
 },
 {
  "h": "Môi trường và dữ liệu kiểm thử",
  "md": "**Môi trường**: DEV, SIT, UAT, PRE-PROD, PROD; tách biệt, kiểm soát cấu hình và version, PRE-PROD càng giống PROD càng tốt.\n\n**Test Data Management (TDM)**\n- **Mask/ẩn danh** dữ liệu thật để tuân thủ bảo mật/privacy.\n- **Synthetic data**: sinh dữ liệu theo kịch bản.\n- Làm mới/seed dữ liệu có kiểm soát; ghi chú phụ thuộc (ID, khóa ngoại, thời gian).\n\n**Service Virtualization**: mô phỏng hệ thống phụ thuộc khi chưa sẵn sàng hoặc đắt đỏ, dùng **WireMock, MockServer, Mountebank**.\n\n> Hay bị hỏi: vì sao không dùng thẳng dữ liệu production để test? Rủi ro lộ thông tin cá nhân và vi phạm tuân thủ, nên phải mask."
 },
 {
  "h": "Manual vs Automation",
  "md": "**Khi nên tự động hóa**\n- Kịch bản lặp lại (regression, smoke), ổn định, khối lượng lớn.\n- ROI dương, sản phẩm sống lâu, release thường xuyên.\n\n**Không nên** tự động: test chạy một lần, UI thay đổi liên tục, exploratory, usability.\n\n**Test Automation Pyramid**: nhiều **unit/API** (nhanh, ổn định), vừa phải integration, **ít UI/E2E** (chậm, dễ flaky).\n\n**Công cụ**\n- UI: Selenium/WebDriver, Playwright, Cypress.\n- API: Postman/Newman, RestAssured.\n- BDD: Cucumber; Robot Framework.\n\nNguyên tắc: test độc lập, **idempotent**, không phụ thuộc thời gian; quản lý dữ liệu và đồng bộ môi trường trong pipeline; retry hợp lý cho flaky do môi trường (không dùng retry để che test viết tồi).\n\n> Hay bị hỏi: \"Tự động hóa 100%?\" Không; kết hợp exploratory manual để tìm lỗi ngoài kịch bản."
 },
 {
  "h": "Kiểm thử hiệu năng",
  "md": "| Loại | Mục đích |\n|---|---|\n| Performance/Benchmark | Đo độ trễ, throughput ở tải chuẩn |\n| Load | Tăng dần tới ngưỡng mục tiêu (SLA/SLO) |\n| Stress | Vượt ngưỡng để tìm điểm gãy và xem cách suy giảm |\n| Soak/Endurance | Chạy dài để lộ rò rỉ tài nguyên (memory leak) |\n\n**Chỉ số chính**: response time (p50/p95/p99), throughput (req/s), error rate, tài nguyên (CPU/RAM/IO), concurrency.\n\n**Kịch bản**: xác định user journey, tỉ lệ phân bổ, think-time, dữ liệu đa dạng.\n\n**Công cụ**: JMeter, Gatling, k6, Locust; quan sát bằng Prometheus/Grafana, New Relic, Dynatrace.\n\n**Báo cáo**: so với baseline, chỉ ra bottleneck (DB, cache, network) và đề xuất tối ưu.\n\n> Mẹo: dùng percentile (p95/p99) thay vì trung bình vì trung bình che mất đuôi chậm. Spike test là biến thể tăng tải đột ngột."
 },
 {
  "h": "Kiểm thử bảo mật",
  "md": "Mục tiêu: tìm lỗ hổng, đánh giá rủi ro, đảm bảo tuân thủ.\n\nCách tiếp cận:\n- **SAST**: phân tích mã tĩnh (SonarQube, Semgrep).\n- **DAST**: quét ứng dụng đang chạy (OWASP ZAP, Burp Suite).\n- **SCA**: kiểm tra thư viện phụ thuộc (OWASP Dependency-Check, Snyk).\n- **Penetration Testing**: xâm nhập có kịch bản, chuyên sâu.\n\n**OWASP Top 10 (tóm tắt)**: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable and Outdated Components, Identification and Authentication Failures, Software and Data Integrity Failures, Logging and Monitoring Failures, SSRF.\n\n**Checklist cơ bản**: authN/authZ, quản lý session, rate limit, input validation, chống CSRF/XSS/SQL injection, file upload, secrets/config, logging.\n\n> Hay bị hỏi: SAST khác DAST? SAST đọc code (white-box, sớm), DAST tấn công app đang chạy (black-box)."
 },
 {
  "h": "Usability, Accessibility, Compatibility, i18n",
  "md": "- **Usability/UX**: heuristic của Nielsen, nhất quán, phản hồi rõ ràng, thông báo lỗi dễ hiểu và có thể khôi phục, giảm số bước.\n- **Accessibility (a11y)**: theo **WCAG 2.x**; điều hướng bằng bàn phím, `aria-label`, độ tương phản màu, screen reader.\n- **Compatibility**: cross-browser (Chrome, Firefox, Safari, Edge), cross-device (mobile/tablet/desktop), phiên bản OS, responsive.\n- **Internationalization/Localization (i18n/l10n)**: định dạng số/ngày, ngôn ngữ RTL, chữ bị cắt khi dịch, bản dịch đúng.\n\n> Phân biệt: i18n là thiết kế để hỗ trợ nhiều ngôn ngữ; l10n là điều chỉnh cho một locale cụ thể."
 },
 {
  "h": "Testing trong Agile/DevOps",
  "md": "- **Shift-left**: QA tham gia sớm từ yêu cầu/thiết kế; xác định Acceptance Criteria, tính testable.\n- **Shift-right**: giám sát sau phát hành: monitoring, canary, chaos engineering, synthetic test.\n- **CI/CD quality gates**: static scan, unit pass, smoke; chạy test song song, báo cáo nhanh.\n- **Feature flag, canary, blue-green**: giảm rủi ro release, thử với nhóm nhỏ trước.\n- **Definition of Ready / Done**: làm rõ tiêu chí trước khi bắt đầu và khi bàn giao.\n\nVai trò QA trong Agile là cộng tác trong team suốt sprint chứ không chỉ test cuối chu kỳ.\n\n> Hay bị hỏi: canary khác blue-green? Canary chuyển dần một phần traffic sang bản mới; blue-green chuyển toàn bộ sang môi trường mới sau khi đã chuẩn bị, rollback bằng cách chuyển lại."
 },
 {
  "h": "Công cụ quản trị kiểm thử",
  "md": "- **Test management**: TestRail, Zephyr, Xray, qTest (case, suite, run, report).\n- **Issue tracking**: Jira, Azure DevOps, YouTrack.\n- **API testing**: Postman/Newman, Insomnia.\n- **Contract testing**: **Pact**, giảm đứt gãy API giữa các team (consumer-driven contract).\n- **Service virtualization**: WireMock, MockServer, Mountebank.\n- **Performance**: JMeter, Gatling, k6.\n- **Security**: ZAP, Burp.\n- **Monitoring/APM**: Prometheus/Grafana, ELK, New Relic.\n\n> Mẹo: không cần thuộc hết, hãy nêu công cụ đã dùng và lý do chọn."
 },
 {
  "h": "Chỉ số và báo cáo kiểm thử",
  "md": "**Coverage**: functional coverage, requirement coverage (qua RTM), risk coverage; code coverage chỉ là một chỉ báo, không đồng nghĩa chất lượng.\n\n**Defect**\n- Defect density (lỗi trên kích thước/module).\n- **Defect leakage** (escaped defects): lỗi lọt sang production.\n- Reopen rate.\n- **MTTD** (Mean Time To Detect), **MTTR** (Mean Time To Repair).\n\n**Execution**: tỉ lệ Pass/Fail/Blocked, cycle time, **flaky rate**.\n\n**Báo cáo**: xu hướng theo sprint/release; kèm **insight và khuyến nghị hành động**, không chỉ là con số.\n\n> Hay bị hỏi: chỉ số nào cho biết chất lượng QA? Defect leakage thường là thước đo thực tế nhất."
 },
 {
  "h": "Best practices và anti-patterns",
  "md": "**Best practices**\n- Xây chiến lược theo rủi ro, ưu tiên test giá trị cao.\n- Test độc lập, dễ bảo trì, đặt tên rõ mục tiêu.\n- Tự động hóa hợp lý theo test pyramid.\n- Kết hợp exploratory testing để tìm vấn đề ngoài kịch bản.\n- Gắn kiểm thử vào vòng đời DevOps, feedback nhanh.\n\n**Anti-patterns**\n- Viết test cho đủ số lượng, không gắn yêu cầu hay rủi ro.\n- Phụ thuộc môi trường/dữ liệu khó kiểm soát dẫn đến flaky test.\n- Lạm dụng UI E2E: chậm, khó bảo trì (ice-cream cone thay vì pyramid).\n- Báo cáo chỉ có con số, thiếu phân tích nguyên nhân và khuyến nghị.\n\n> Mẹo: khi trả lời tình huống, luôn nêu theo thứ tự: rủi ro, ưu tiên, tự động hóa ở tầng nào, đo lường bằng chỉ số gì."
 }
];
