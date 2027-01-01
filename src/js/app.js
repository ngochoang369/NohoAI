const $ = (sel) => document.querySelector(sel);

const heroChips = [
  { label: "Báo cáo chiến dịch", color: "#d97757", icon: "chart" },
  { label: "Chuẩn bị cuộc gọi", color: "#629987", icon: "phone" },
  { label: "Tài liệu QBR", color: "#827dbd", icon: "deck" },
  { label: "Đóng sổ cuối tháng", color: "#6a9bcc", icon: "calc" },
  { label: "Soát xét hợp đồng", color: "#c6613f", icon: "doc" },
  { label: "Bảng điều khiển chỉ số", color: "#5e8a5e", icon: "gauge" },
  { label: "Báo cáo khảo sát", color: "#827dbd", icon: "poll" },
  { label: "Dự báo lại ngân sách", color: "#d97757", icon: "calc" },
];

const icons = {
  chart: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10m6 10V4m6 16v-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  deck: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="2"/><path d="M12 16v4m-4 0h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  calc: '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v13H7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 18a8 8 0 1 1 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 18 16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  poll: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="12" width="4" height="8" rx="1" stroke="currentColor" stroke-width="2"/><rect x="10" y="6" width="4" height="14" rx="1" stroke="currentColor" stroke-width="2"/><rect x="16" y="9" width="4" height="11" rx="1" stroke="currentColor" stroke-width="2"/></svg>',
};

const states = [
  { text: "Running", bg: "#ebc9b7", fg: "#8a4b2f" },
  { text: "Ready for review", bg: "#bcd1ca", fg: "#2c5248" },
  { text: "Scheduled", bg: "#cbcadb", fg: "#3d3f66" },
];

const departments = [
  {
    id: "everyone",
    label: "Mọi người",
    time: "8:00 Sáng",
    title: "Theo sát các cuộc họp cả ngày",
    desc: "Noho đọc từng bản ghi âm, tổng hợp các công việc cần làm và người phụ trách thành một danh sách, đăng lên cho nhóm trên Slack và theo dõi các mục chưa hoàn thành trước cuộc họp tiếp theo.",
    messages: [
      { who: "user", text: "Sau mỗi cuộc họp của tôi tuần này, hãy đọc bản ghi và trích xuất các công việc cần làm cùng người phụ trách. Đăng danh sách liên tục lên kênh nhóm của tôi và nhắc nhở người phụ trách hai ngày trước cuộc họp tiếp theo nếu mục của họ chưa xong." },
      { who: "bot", text: "Đã rõ — tôi sẽ theo dõi lịch của bạn, đọc từng bản ghi khi có và duy trì một danh sách chung. Người phụ trách sẽ nhận được nhắc nhở trước 2 ngày nếu mục của họ vẫn mở." },
    ],
    result: ["Đã đọc 14 bản ghi · đã trích xuất công việc", "Đã đăng danh sách lên #team-updates", "Đã lên lịch 3 lời nhắc cho Thứ Năm"],
    tools: [
      { name: "Google Calendar", dot: "#6a9bcc" },
      { name: "Slack", dot: "#827dbd" },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    time: "12:00 Trưa",
    title: "Tổ chức phản hồi của khách hàng thành bản tổng hợp",
    desc: "Noho thu thập phản hồi từ Slack, Gmail và các công cụ hỗ trợ, nhóm chúng theo chủ đề, liên kết với lộ trình sản phẩm và cung cấp bản tổng hợp hàng tuần để mọi người xem xét.",
    messages: [
      { who: "user", text: "Lấy phản hồi của khách hàng từ Slack, email và hỗ trợ trong tuần qua. Nhóm thành các chủ đề kèm số lượng, liên kết từng mục với lộ trình và đăng bản tổng hợp lên kênh nhóm của tôi." },
      { who: "bot", text: "Xong. Tôi tìm thấy 4 chủ đề lặp lại qua 213 lượt đề cập — sự ma sát khi bắt đầu tăng 12% so với tuần trước và liên kết với hai mục trên lộ trình. Bản thảo tổng hợp đã sẵn sàng để bạn xem lại." },
    ],
    result: ["213 lượt đề cập được nhóm thành 4 chủ đề", "Mỗi chủ đề liên kết với một mục trên lộ trình", "Bản thảo tổng hợp trong Word để xem lại"],
    tools: [
      { name: "Slack", dot: "#827dbd" },
      { name: "Gmail", dot: "#d97757" },
      { name: "Microsoft Word", dot: "#6a9bcc" },
    ],
  },
  {
    id: "sales",
    label: "Kinh doanh",
    time: "1:45 Chiều",
    title: "Chuẩn bị kỹ càng cho mọi cuộc gọi",
    desc: "Noho đọc lịch sử tài khoản trong CRM của bạn, kiểm tra những gì đã thay đổi kể từ cuộc gọi cuối cùng và giao cho bạn một trang tóm tắt trước khi gọi.",
    messages: [
      { who: "user", text: "Tôi có cuộc gọi với Meridian lúc 2 giờ và chưa biết gì về họ." },
      { who: "bot", text: "Có ba khách hàng tên Meridian trong CRM — bên y tế có cuộc họp trên lịch của bạn hôm nay. Bạn muốn toàn bộ lịch sử tài khoản, hay chỉ những gì thay đổi từ cuộc gọi trước?" },
      { who: "user", text: "Bên đó. Đủ để tôi trông không bị thiếu chuẩn bị." },
      { who: "bot", text: "Đã sẵn sàng bản tóm tắt: kết quả cuộc gọi cuối, ba phiếu hỗ trợ đang mở và rủi ro gia hạn. Nó nằm trong phần bản nháp của bạn." },
    ],
    result: ["Đã tóm tắt lịch sử tài khoản từ cuộc gọi trước", "Đã đánh dấu rủi ro gia hạn kèm ghi chú hỗ trợ", "Đã lưu trang tóm tắt vào bản nháp"],
    tools: [
      { name: "Salesforce", dot: "#6a9bcc" },
      { name: "Gong", dot: "#827dbd" },
      { name: "Google Calendar", dot: "#d97757" },
    ],
  },
  {
    id: "finance",
    label: "Tài chính",
    time: "4:00 Chiều",
    title: "Cập nhật ngân sách H2 cho buổi họp lãnh đạo",
    desc: "Giữ ngân sách của bạn luôn cập nhật. Làm việc với Noho để chuyển tiếp số liệu H2 với kế hoạch nhân sự mới, và hệ thống sẽ đánh dấu mọi ô thay đổi kèm ghi chú.",
    messages: [
      { who: "user", text: "Chuyển số ngân sách H2 với kế hoạch nhân sự mới." },
      { who: "bot", text: "Có hai kế hoạch nhân sự trong thư mục — v3 mới hơn, nhưng v2 vẫn chứa các dòng nhà thầu. Đâu là kế hoạch chính thức?" },
      { who: "user", text: "v3. Nhà thầu đã chuyển sang ngân sách vận hành." },
      { who: "bot", text: "Đã cập nhật. 42 ô đã thay đổi — mỗi ô đều được đánh dấu kèm ghi chú giải thích những gì đã di chuyển và lý do." },
    ],
    result: ["Đã cập nhật ngân sách H2 với kế hoạch nhân sự v3", "42 ô thay đổi được đánh dấu kèm ghi chú", "Đã thêm trang tóm tắt cho lãnh đạo"],
    tools: [
      { name: "Google Drive", dot: "#5e8a5e" },
      { name: "Microsoft Excel", dot: "#5e8a5e" },
    ],
  },
  {
    id: "hr",
    label: "Nhân sự",
    time: "10:00 Sáng",
    title: "Biến khảo sát thành báo cáo điều hành",
    desc: "Noho biến dữ liệu xuất khảo sát mức độ gắn kết thành báo cáo điều hành theo cùng định dạng như đợt trước, nêu bật các thay đổi quan trọng.",
    messages: [
      { who: "user", text: "Biến dữ liệu xuất khảo sát gắn kết thành báo cáo điều hành, cùng định dạng như đợt trước." },
      { who: "bot", text: "Xong — cấu trúc giống như Q2. Tỷ lệ tham gia tăng 6 điểm; thay đổi lớn nhất là sự phát triển sự nghiệp, đã chuyển từ trung lập sang tích cực ở ba nhóm." },
    ],
    result: ["Báo cáo định dạng khớp với đợt trước", "Đã làm nổi bật tỷ lệ tham gia và các thay đổi", "Đã đính kèm phân tích theo cấp nhóm"],
    tools: [
      { name: "Google Drive", dot: "#5e8a5e" },
      { name: "Microsoft PowerPoint", dot: "#c6613f" },
    ],
  },
  {
    id: "legal",
    label: "Pháp lý",
    time: "3:00 Chiều",
    title: "Kiểm tra MSA đối chiếu với quy tắc của bạn",
    desc: "Noho đọc bản chỉnh sửa của đối tác đối chiếu với quy tắc của bạn, đánh dấu tài liệu và giải thích mọi thay đổi trước khi bạn gửi lại.",
    messages: [
      { who: "user", text: "Thỏa thuận MSA của Northfield đã gửi lại. Hãy kiểm tra đối chiếu với quy tắc của chúng ta và đánh dấu lại." },
      { who: "bot", text: "Đã xem xét. Ba điều khoản khác với quy tắc — giới hạn trách nhiệm pháp lý, phạm vi bồi thường và điều khoản thanh toán. Mỗi mục được đánh dấu với vị trí quy tắc và chỉnh sửa đề xuất." },
    ],
    result: ["Đã đánh dấu 3 điều khoản ngoài quy tắc", "Các chỉnh sửa đề xuất được theo dõi trong tài liệu", "Đã trích dẫn lý do cho mỗi thay đổi"],
    tools: [
      { name: "Google Drive", dot: "#5e8a5e" },
      { name: "Microsoft Word", dot: "#6a9bcc" },
    ],
  },
  {
    id: "product",
    label: "Sản phẩm",
    time: "5:00 Chiều",
    title: "Xây dựng bảng điều khiển chỉ số",
    desc: "Noho kết nối với dữ liệu phân tích của bạn và xây dựng bảng điều khiển chỉ số sản phẩm: DAU/WAU, tỷ lệ giữ chân hàng tuần, chuyển đổi phễu và mức độ áp dụng tính năng.",
    messages: [
      { who: "user", text: "Kết nối với dữ liệu phân tích của tôi và xây dựng bảng điều khiển chỉ số sản phẩm: DAU/WAU, tỷ lệ giữ chân hàng tuần, chuyển đổi phễu và áp dụng tính năng. Giải thích mọi xu hướng tôi cần chú ý tuần này." },
      { who: "bot", text: "Bảng điều khiển đã hoạt động. Một xu hướng cần chú ý: tỷ lệ giữ chân hàng tuần trong số người đăng ký mới giảm 4% sau bản phát hành cuối — mức giảm tập trung ở một bước giới thiệu." },
    ],
    result: ["Bảng điều khiển được xây dựng từ dữ liệu trực tiếp", "Đã chú thích các xu hướng theo tuần", "Đã truy vết mức giảm giữ chân về bước giới thiệu"],
    tools: [
      { name: "Google BigQuery", dot: "#6a9bcc" },
      { name: "Google Sheets", dot: "#5e8a5e" },
    ],
  },
];

const features = [
  { num: "01", title: "Bạn không cần từ ngữ hoàn hảo", desc: "Nói những gì bạn cần, giống như cách bạn nói với đồng nghiệp. Noho sẽ xử lý các bước, thông báo khi cần bạn chú ý và gửi lại tệp hoàn chỉnh." },
  { num: "02", title: "Bạn có quyền kiểm soát và quyết định cuối cùng", desc: "Trong Word và Excel, các thay đổi hiển thị dưới dạng chỉnh sửa được theo dõi hoặc ô được đánh dấu để bạn xem lại. Noho trích dẫn nguồn và hỏi trước khi hành động nếu bạn muốn." },
  { num: "03", title: "Bạn không cần phải bắt đầu lại từ đầu", desc: "Noho giữ ngữ cảnh, dự án và sở thích, lặp lại một kỹ năng đã lưu theo cách của bạn và chạy tác vụ theo lịch mà không cần nhắc." },
  { num: "04", title: "Hoàn thành công việc", desc: "Từ bản nháp đầu tiên đến sản phẩm hoàn thiện, Noho thực hiện công việc từ đầu đến cuối và trả lại cho bạn thứ có thể sử dụng ngay." },
  { num: "05", title: "Truy cập các công cụ", desc: "Kết nối các ứng dụng bạn đang sử dụng. Noho hoạt động trên Gmail, Slack, Salesforce và nhiều hơn thế để lấy ngữ cảnh và hành động." },
  { num: "06", title: "Làm nó thành của riêng bạn", desc: "Đặt hướng dẫn một lần. Noho ghi nhớ sở thích, dự án và cách bạn muốn mọi việc được thực hiện." },
];

const roles = [
  {
    name: "Marketing",
    task: "Báo cáo chiến dịch",
    img: "https://images.pexels.com/photos/8837261/pexels-photo-8837261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Nhóm marketing cùng nhau xem xét hiệu suất chiến dịch",
    cards: [
      { tag: "Báo cáo chiến dịch", color: "#ebc9b7", fg: "#8a4b2f" },
      { tag: "Thông tin khán giả", color: "#cbcadb", fg: "#3d3f66" },
    ],
  },
  {
    name: "Kinh doanh",
    task: "Chuẩn bị cuộc gọi",
    img: "https://images.pexels.com/photos/7691691/pexels-photo-7691691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Chuyên viên kinh doanh chuẩn bị cho cuộc gọi khách hàng",
    cards: [
      { tag: "Chuẩn bị cuộc gọi", color: "#bcd1ca", fg: "#2c5248" },
      { tag: "Vệ sinh CRM", color: "#ebc9b7", fg: "#8a4b2f" },
    ],
  },
  {
    name: "Tài chính",
    task: "Đóng sổ cuối tháng",
    img: "https://images.pexels.com/photos/7793675/pexels-photo-7793675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Chuyên gia tài chính phân tích biểu đồ và bảng tính",
    cards: [
      { tag: "Đóng sổ cuối tháng", color: "#cbcadb", fg: "#3d3f66" },
      { tag: "Dự báo lại ngân sách", color: "#bcd1ca", fg: "#2c5248" },
    ],
  },
  {
    name: "Nhân sự",
    task: "Báo cáo khảo sát",
    img: "https://images.pexels.com/photos/936082/pexels-photo-936082.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Chuyên viên nhân sự làm việc với báo cáo khảo sát mức độ gắn kết",
    cards: [
      { tag: "Báo cáo khảo sát", color: "#ebc9b7", fg: "#8a4b2f" },
      { tag: "Phân tích đãi ngộ", color: "#cbcadb", fg: "#3d3f66" },
    ],
  },
  {
    name: "Pháp lý",
    task: "Soát xét hợp đồng",
    img: "https://images.pexels.com/photos/16282318/pexels-photo-16282318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Chuyên viên pháp lý xem xét hợp đồng",
    cards: [
      { tag: "Soát xét hợp đồng", color: "#bcd1ca", fg: "#2c5248" },
      { tag: "Chuẩn bị lấy lời khai", color: "#ebc9b7", fg: "#8a4b2f" },
    ],
  },
  {
    name: "Sản phẩm",
    task: "Bảng điều khiển chỉ số",
    img: "https://images.pexels.com/photos/7793173/pexels-photo-7793173.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Quản lý sản phẩm xem xét các chỉ số sản phẩm",
    cards: [
      { tag: "Bảng điều khiển chỉ số", color: "#cbcadb", fg: "#3d3f66" },
      { tag: "Tổng hợp phản hồi", color: "#bcd1ca", fg: "#2c5248" },
    ],
  },
];

const stories = [
  { quote: "“Tôi đã đưa cho Noho một bản ghi cuộc gọi, một vài bài viết cơ sở tri thức và kết quả đầu ra đầu tiên thật đáng kinh ngạc. Nó thực sự mang lại cảm giác giống như giọng nói của chính tôi. Tôi cảm thấy mình đang làm việc với một đối tác chiến lược.”", name: "Sarah Caruthers", role: "Quản lý Cấp cao Thành công Khách hàng, HubSpot" },
  { quote: "“Noho giúp các nhóm thực hiện công việc ở quy mô mà trước đây khó có thể làm được. Vai trò của con người trở thành xác thực, tinh chỉnh và ra quyết định. Không phải làm lại lặp đi lặp lại.”", name: "Joel Hron", role: "CTO, Thomson Reuters" },
  { quote: "“Nhận dữ liệu với tư cách là một quản lý sản phẩm là một điểm khó khăn. Bạn không cần phải biết cách viết SQL. Tôi có thể kiểm tra ý tưởng sản phẩm của mình trước khi đưa bất kỳ ai khác vào — điều này cực kỳ trao quyền.”", name: "Lisa Crofoot", role: "Quản lý Sản phẩm, NgocHoang" },
  { quote: "“Noho cung cấp cho chúng ta khả năng lên lịch và chạy các tác vụ ngay cả khi mọi người ngoại tuyến, giảm bớt công việc bận rộn để họ có thể tập trung thực sự làm marketer.”", name: "Chloe Tambe", role: "Giám đốc Chuyển đổi AI, HubSpot" },
];

const faqs = [
  { q: "Noho là gì?", a: "Noho không chỉ là một trợ lý AI: đó là một cộng tác viên hữu ích, trực quan và mạnh mẽ mà bạn có thể giao phó các tác vụ thực tế, không chỉ là trả lời câu hỏi. Trỏ nó đến các tệp và công cụ bạn muốn nó truy cập, đưa ra mục tiêu hoặc kết quả bạn muốn bằng ngôn ngữ thông thường và nó sẽ bắt đầu làm việc. Nó có thể tạo ra các tệp thực tế như tài liệu, bảng tính và trang trình bày để bạn xem xét, chỉnh sửa và phê duyệt." },
  { q: "Tôi có thể giao những loại công việc nào?", a: "Noho có thể đảm nhận nhiều loại công việc: công việc thường ngày như cập nhật chỉ số, tổng hợp phản hồi hoặc dữ liệu để nổi bật những gì thực sự cần ý kiến của bạn, hoặc các dự án lớn như kiểm toán. Các trường hợp sử dụng phổ biến khác bao gồm bản nháp và chỉnh sửa đầu tiên, tạo bản tóm tắt từ ghi chú cuộc họp hoặc hồ sơ tài khoản, hòa giải dữ liệu từ các nguồn khác nhau thành bảng tính hoặc bảng điều khiển, và đưa thông tin vào các trang trình bày và thuyết trình." },
  { q: "Noho hoạt động với các ứng dụng nào?", a: "Noho kết nối với nhiều công cụ, cơ sở dữ liệu và ứng dụng để thực hiện công việc phù hợp hơn thông qua các trình kết nối — bao gồm Gmail, Google Calendar và Drive, Microsoft 365, Slack và Salesforce. Nó cũng hoạt động trực tiếp trong các ứng dụng khác như Slack và trên web thông qua Noho trong Chrome." },
  { q: "Tôi có cần ứng dụng máy tính để bàn không?", a: "Không. Noho chạy trên web và di động (iOS và Android). Ứng dụng máy tính để bàn có sẵn cho macOS và Windows, bổ sung những gì web và di động không thể tiếp cận: các thư mục và ứng dụng trên máy tính của chính bạn. Nếu đó là nơi công việc của bạn diễn ra, hãy bắt đầu từ đó." },
  { q: "Tôi có thể giao nhiệm vụ từ điện thoại của mình không?", a: "Có. Bắt đầu một tác vụ từ điện thoại của bạn và Noho tiếp tục làm việc trên đám mây ngay cả khi máy tính xách tay của bạn đã đóng. Kiểm tra, chuyển hướng hoặc xem lại kết quả từ bất cứ đâu. Có sẵn tự động trong các gói Pro, Max, Ultra và Team; gói Doanh nghiệp (Enterprise) có thể chọn tham gia." },
  { q: "Noho có giá bao nhiêu?", a: "Các gói Noho có sẵn cho cá nhân, nhóm và doanh nghiệp, và tất cả đều cung cấp mức sử dụng và chi phí khác nhau. Truy cập trang giá để chọn gói phù hợp với bạn." },
];

const footerCols = [
  {
    title: "Sản phẩm",
    links: [
      "Noho",
      "Tải xuống",
      "Bảo mật Noho",
      "Giá cả",
      "Đăng nhập",
    ],
  },
  {
    title: "Tính năng",
    links: [
      "Kỹ năng",
      "Plugin",
      "Artifacts",
      "Model Context Protocol",
    ],
  },
  {
    title: "Tiện ích",
    links: [
      "Noho cho Chrome",
      "Noho cho Excel",
      "Noho cho Workspace",
    ],
  },
  {
    title: "Mô hình",
    links: [
      "Atlas",
      "Forge",
      "Pulse",
      "Spark"],
  },
  {
    title: "Tài nguyên",
    links: ["Tài liệu", "Nền tảng API"],
  },
  {
    title: "Công ty",
    links: ["Tuyển dụng", "Tin tức", "Trung tâm tin cậy"],
  },
  {
    title: "Chính sách • Điều khoản",
    links: [],
  },
];

const header = $("#siteHeader");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const toast = $("#newsToast");
$("#newsClose").addEventListener("click", () => toast.classList.add("hidden"));
setTimeout(() => toast.classList.add("hidden"), 12000);

const ring = $("#heroRing");
const stage = $("#heroStage");
const chipEls = heroChips.map((chip, i) => {
  const el = document.createElement("div");
  el.className = "orbit-chip";
  const state = states[i % states.length];
  el.innerHTML = `
    <span class="chip-ico" style="background:${chip.color}">${icons[chip.icon]}</span>
    <span>${chip.label}</span>
    <span class="chip-state" style="background:${state.bg};color:${state.fg}">${state.text}</span>
  `;
  ring.appendChild(el);
  return el;
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let ringW = 0;
let ringH = 0;

function sizeRing() {
  const rect = stage.getBoundingClientRect();
  ringW = rect.width;
  ringH = rect.height;
}

sizeRing();
window.addEventListener("resize", sizeRing);

function layoutOrbit(t) {
  chipEls.forEach((el, i) => {
    const share = i / chipEls.length;
    const angle = share * Math.PI * 2 + t * 0.00008;
    const wobble = Math.sin(t * 0.0004 + i) * 8;
    const rx = ringW / 2 - 90;
    const ry = ringH / 2 - 60;
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry + wobble;
    const depth = Math.sin(angle + Math.PI / 2); // -1..1
    const scale = 0.86 + depth * 0.14;
    const opacity = 0.55 + depth * 0.35;
    el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
    el.style.opacity = String(opacity);
    el.style.zIndex = depth > 0 ? "2" : "1";
  });
  requestAnimationFrame(layoutOrbit);
}

if (reduceMotion) {
  layoutOrbitStatic();
} else {
  requestAnimationFrame(layoutOrbit);
}

function layoutOrbitStatic() {
  chipEls.forEach((el, i) => {
    const share = i / chipEls.length;
    const angle = share * Math.PI * 2;
    const rx = stage.clientWidth / 2 - 90;
    const ry = stage.clientHeight / 2 - 60;
    const depth = Math.sin(angle + Math.PI / 2);
    el.style.transform = `translate(-50%, -50%) translate(${Math.cos(angle) * rx}px, ${Math.sin(angle) * ry}px) scale(${0.86 + depth * 0.14})`;
    el.style.opacity = String(0.55 + depth * 0.35);
    el.style.zIndex = depth > 0 ? "2" : "1";
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, i) => {
        entry.target.style.transitionDelay = `${i * 120}ms`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
  },
  { rootMargin: "0px 0px -10% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const deptTabs = $("#deptTabs");
const ptwMessages = $("#ptwMessages");
const ptwResult = $("#ptwResult");
const ptwTime = $("#ptwTime");
const ptwTitle = $("#ptwTitle");
const ptwDesc = $("#ptwDesc");
const ptwTools = $("#ptwTools");
let activeDept = 0;
let msgTimers = [];

departments.forEach((dept, i) => {
  const b = document.createElement("button");
  b.className = "dept-tab" + (i === 0 ? " active" : "");
  b.setAttribute("role", "tab");
  b.setAttribute("aria-selected", String(i === 0));
  b.textContent = dept.label;
  b.addEventListener("click", () => selectDept(i));
  deptTabs.appendChild(b);
});

function clearMsgTimers() {
  msgTimers.forEach(clearTimeout);
  msgTimers = [];
}

function renderDept(i) {
  const dept = departments[i];
  ptwTime.textContent = dept.time;
  ptwTitle.textContent = dept.title;
  ptwDesc.textContent = dept.desc;
  ptwMessages.innerHTML = dept.messages
  .map((m) => `<p class="msg ${m.who}">${m.text}</p>`)
  .join("");
  ptwResult.innerHTML = dept.result
  .map((r) => `<div class="result-row"><span class="result-check"><svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${r}</div>`)
  .join("");
  ptwTools.innerHTML = dept.tools
  .map((t) => `<span class="tool-pill"><span class="tool-dot" style="background:${t.dot}"></span>${t.name}</span>`)
  .join("");
  const msgs = ptwMessages.querySelectorAll(".msg");
  const rows = ptwResult.querySelectorAll(".result-row");
  const stagger = 550;
  msgs.forEach((m, mi) => msgTimers.push(setTimeout(() => m.classList.add("show"), 200 + mi * stagger)));
  rows.forEach((r, ri) => msgTimers.push(setTimeout(() => r.classList.add("show"), 200 + (msgs.length + ri) * stagger)));
}

function selectDept(i) {
  if (i === activeDept) return;
  activeDept = i;
  [...deptTabs.children].forEach((tab, ti) => {
    tab.classList.toggle("active", ti === i);
    tab.setAttribute("aria-selected", String(ti === i));
  });
  clearMsgTimers();
  ptwMessages.querySelectorAll(".msg").forEach((m) => m.classList.remove("show"));
  ptwResult.querySelectorAll(".result-row").forEach((r) => r.classList.remove("show"));
  setTimeout(() => renderDept(i), 220);
}
renderDept(0);

const connectorNames = ["Gmail", "Google Calendar", "Google Drive", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Word", "Slack", "Salesforce", "Amplitude", "Google BigQuery", "Google Sheets", "Gong", "Everlaw", "CourtListener", "Chrome", "Noho"];
const connectorColors = ["#d97757", "#6a9bcc", "#5e8a5e", "#5e8a5e", "#c6613f", "#6a9bcc", "#827dbd", "#6a9bcc", "#629987", "#6a9bcc", "#5e8a5e", "#827dbd", "#d97757", "#629987", "#c6613f", "#d97757"];
const connectorTrack = $("#connectorTrack");
const chipHtml = connectorNames
.map((name, i) => `<span class="connector-chip"><span class="tool-dot" style="background:${connectorColors[i]}"></span>${name}</span>`)
.join("");
connectorTrack.innerHTML = chipHtml + chipHtml;

const featureGrid = $("#featureGrid");
features.forEach((f) => {
  const el = document.createElement("article");
  el.className = "change-item reveal";
  el.innerHTML = `<span class="pillar-num">${f.num}</span><h3>${f.title}</h3><p>${f.desc}</p>`;
  featureGrid.appendChild(el);
  revealObserver.observe(el);
});

const roleRotor = $("#roleRotor");
const roleTask = $("#roleTask");
const roleTabs = $("#roleTabs");
const roleCards = $("#roleCards");
let activeRole = 0;

roles.forEach((r, i) => {
  const b = document.createElement("button");
  b.className = "role-tab" + (i === 0 ? " active" : "");
  b.setAttribute("role", "tab");
  b.setAttribute("aria-selected", String(i === 0));
  b.textContent = r.name;
  b.addEventListener("click", () => selectRole(i));
  roleTabs.appendChild(b);
});

function renderRoleCards(r) {
  roleCards.innerHTML = r.cards
  .map((c, ci) => {
    const last = ci === r.cards.length - 1;
    return last
    ? `<div class="role-card"><img src="${r.img}" alt="${r.alt}" loading="lazy" /><div class="role-card-body"><h4>${c.tag}</h4><span class="role-card-tag" style="background:${c.color};color:${c.fg}">View use case</span></div></div>`
    : `<div class="role-card"><div class="role-card-body" style="padding:26px 22px"><h4 style="font-size:1.25rem">${c.tag}</h4><span class="role-card-tag" style="background:${c.color};color:${c.fg}">Use case</span></div></div>`;
  }).join("");
}

function selectRole(i) {
  activeRole = i;
  const r = roles[i];
  [...roleTabs.children].forEach((tab, ti) => {
    tab.classList.toggle("active", ti === i);
    tab.setAttribute("aria-selected", String(ti === i));
  });
  roleRotor.classList.add("swapping");
  setTimeout(() => {
    roleRotor.textContent = r.name;
    roleTask.textContent = r.task;
    roleRotor.classList.remove("swapping");
  }, 250);
  renderRoleCards(r);
}

renderRoleCards(roles[0]);
roleRotor.addEventListener("click", () => selectRole((activeRole + 1) % roles.length));

const storyQuote = $("#storyQuote");
const storyAuthor = $("#storyAuthor");
const storyDots = $("#storyDots");
const storySide = $("#storySide");
let storyIndex = 0;
let storyTimer = null;

stories.forEach((s, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Story ${i + 1}`);
  dot.addEventListener("click", () => showStory(i, true));
  storyDots.appendChild(dot);

  const side = document.createElement("div");
  side.className = "side-card";
  side.innerHTML = `<p>“${s.quote.replace(/^“|”$/g, "").slice(0, 90)}…”</p><p class="side-name">${s.name}</p>`;
  side.addEventListener("click", () => showStory(i, true));
  storySide.appendChild(side);
});

function showStory(i, manual = false) {
  storyIndex = (i + stories.length) % stories.length;
  storyQuote.style.opacity = "0";
  setTimeout(() => {
    const s = stories[storyIndex];
    storyQuote.textContent = s.quote;
    storyAuthor.innerHTML = `${s.name}<span>${s.role}</span>`;
    storyQuote.style.opacity = "1";
  }, 220);

  [...storyDots.children].forEach((d, di) => d.classList.toggle("active", di === storyIndex));
  [...storySide.children].forEach((c, ci) => c.classList.toggle("active", ci === storyIndex));

  if (manual) {
    clearInterval(storyTimer);
    startStoryTimer();
  }
}

function startStoryTimer() {
  storyTimer = setInterval(() => showStory(storyIndex + 1), 7000);
}

showStory(0);
startStoryTimer();

$("#storyPrev").addEventListener("click", () => showStory(storyIndex - 1, true));
$("#storyNext").addEventListener("click", () => showStory(storyIndex + 1, true));

/* ============ FAQ ============ */

const faqList = $("#faqList");
faqs.forEach((f) => {
  const item = document.createElement("div");
  item.className = "faq-item";
  item.innerHTML = `
    <button class="faq-q" aria-expanded="false">
      ${f.q}
      <span class="faq-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
    </button>
    <div class="faq-a"><p>${f.a}</p></div>
  `;
  faqList.appendChild(item);
});

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-q");
  if (!btn) return;
  const item = btn.parentElement;
  const answer = item.querySelector(".faq-a");
  const isOpen = item.classList.contains("open");

  faqList.querySelectorAll(".faq-item.open").forEach((openItem) => {
    openItem.classList.remove("open");
    openItem.querySelector(".faq-a").style.maxHeight = "0px";
    openItem.querySelector(".faq-q").setAttribute("aria-expanded", "false");
  });

  if (!isOpen) {
    item.classList.add("open");
    answer.style.maxHeight = answer.scrollHeight + "px";
    btn.setAttribute("aria-expanded", "true");
  }
});

const linkMap = {
  // "About us": "/about.html",
  // "Docs": "/docs.html",
  // "Pricing": "/pricing.html",
};

const toHref = (name) =>
  linkMap[name] || `/${name.toLowerCase().replace(/\s+/g, "-")}.html`;

const footerNav = $("#footerNav");
footerCols.forEach((col) => {
  const div = document.createElement("div");
  div.className = "footer-col";
  div.innerHTML = `<h4>${col.title}</h4><ul>${col.links
    .map((l) => `<li><a href="${toHref(l)}">${l}</a></li>`)
    .join("")}</ul>`;
  footerNav.appendChild(div);
});