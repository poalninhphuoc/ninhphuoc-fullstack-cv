import type { CvData } from './types';

export const cv: CvData = {
  lang: 'vi',
  name: 'Ninh Phước',
  title: 'Full-stack · R&D & Tự động hóa',
  summary:
    'Hơn 4 năm xây dựng phần mềm quản trị cho doanh nghiệp, từ ERP viễn thông, bản đồ GIS, ứng dụng hiện trường đến nền tảng định giá bất động sản bằng AI. Ngoài phát triển sản phẩm, tôi còn nghiên cứu và đưa công nghệ mới vào tính năng thực tế (R&D). Quen làm trọn vòng đời sản phẩm: khảo sát nghiệp vụ, thiết kế CSDL, lập trình web/mobile, triển khai và vận hành.',
  contact: { email: 'ninhphuoc203@gmail.com', phone: '0326 132 124', address: 'Quận 12, TP. Hồ Chí Minh' },
  products: [
    { label: 'Sản phẩm demo', host: 'pntechdev.cv' },
  ],
  socials: [
    { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/phuocninh203' },
    { network: 'x', label: 'X · PhuocNinh203', href: 'https://x.com/PhuocNinh203' },
    { network: 'github', label: 'GitHub · poalninhphuoc', href: 'https://github.com/poalninhphuoc' },
  ],
  ui: {
    experience: 'Kinh nghiệm làm việc', skills: 'Kỹ năng chuyên môn', projects: 'Dự án tiêu biểu', contact: 'Liên hệ', others: 'Một số dự án khác',
    downloadCv: 'Tải CV (PDF)', print: 'In', switchLang: 'English', langHref: '/en/',
    chip: 'Full-stack · R&D', contactCta: 'Liên hệ',
    stats: [{ value: '4+', label: 'Năm kinh nghiệm' }, { label: 'Dự án tiêu biểu' }, { value: '2', label: 'Nền tảng: Google Play & App Store' }],
    tiles: { featured: 'Dự án nổi bật', featuredSub: 'ERP viễn thông, GIS, AI, RPA.', exp: 'Kinh nghiệm', skills: 'Kỹ năng', others: 'Dự án khác' },
    lanes: { erp: 'ERP & Full-stack', low: 'Low-code & Chatbot', rpa: 'RPA' },
    metaDescription: 'CV trực tuyến của Ninh Phước — Full-stack · R&D & Tự động hóa: kinh nghiệm, kỹ năng và dự án.',
  },
  experience: [
    { role: 'Full-stack Developer & R&D', company: 'Công ty TNHH Thương mại và Dịch vụ NZ', period: '07/2025 – Nay', points: [
      'Thiết kế và phát triển trọn bộ hệ thống NZ ERP và NZ OPS (API, web quản trị, app hiện trường) cho 50 – 300 nhân sự. Các app mobile đã phát hành trên Google Play và App Store.',
      'Nghiên cứu, phát triển tính năng mới (R&D): thử nghiệm công nghệ, đánh giá và đưa vào sản phẩm.',
      'Đồng thời thực hiện nền tảng DatNgop.com cho Thẩm định giá AV Việt Nam.' ] },
    { role: 'R&D Tech Lead | Full-stack Developer', company: 'Công ty Cổ phần Tập đoàn WOWS', period: '12/2023 – 06/2025', points: [
      'Dẫn dắt đội R&D nghiên cứu công nghệ mới, thiết kế kiến trúc và lập trình hệ thống cho tập đoàn và đối tác B2B.',
      'Xây dựng hệ thống nhân sự, tài chính, trung tâm anh ngữ, giao việc liên phòng ban và báo cáo.' ] },
    { role: 'Nhân viên Chuyển đổi số doanh nghiệp', company: 'Công ty Cổ phần Thương mại Dịch vụ ATZ (nay là NZ, vẫn hỗ trợ part-time)', period: '02/2022 – 01/2024', points: [
      'Khảo sát vận hành, xây giải pháp Low-code, RPA, Scripting để số hóa quy trình thủ công.',
      'Triển khai cho 100 – 300 nhân sự thi công hiện trường, giảm 70% thời gian xử lý thủ tục hành chính.' ] },
  ],
  skills: [
    { group: 'Full-stack Web & Mobile', items: ['Next.js', 'React 19', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'MongoDB', 'Tailwind · Shadcn UI', 'TanStack Query', 'React Native · Expo'] },
    { group: 'Desktop', items: ['Tauri', 'Rust'] },
    { group: 'Bản đồ & GIS', items: ['MapLibre GL', 'GeoJSON / KML', 'React Flow'] },
    { group: 'Nghiên cứu & AI (R&D)', items: ['MCP Server', 'Claude API', 'Chatbot Zalo', 'Thử nghiệm công nghệ mới'] },
    { group: 'Tự động hóa & RPA', items: ['UiPath', 'Google Apps Script', 'Telegram / Zalo Bot'] },
    { group: 'Dữ liệu & Low-code', items: ['Looker Studio', 'Recharts', 'AppSheet', 'Google Workspace'] },
  ],
  projects: [
    { name: 'NZ OPS · Quản lý vận hành viễn thông', lane: 'erp', org: 'Công ty TNHH Thương mại và Dịch vụ NZ · 50 – 300 nhân sự sử dụng', period: '08/2026 – Nay',
      tech: 'NestJS · Prisma · PostgreSQL · Next.js 16 · MapLibre GL · React Flow · Expo SDK 58', points: [
      'Thiết kế và phát triển trọn bộ API, web quản trị, app hiện trường và bản desktop (Tauri); có cổng MCP cho AI.',
      'Quản lý hạ tầng cáp quang trên bản đồ số; sơ đồ core hàn nối trực quan; quản lý kho vật tư (nhập – xuất – tồn).',
      'Phân quyền theo vai trò, ghi nhật ký toàn bộ thao tác thay đổi dữ liệu.',
      'App hiện trường đã phát hành trên Google Play và App Store.' ] },
    { name: 'NZ ERP · Hệ thống ERP viễn thông (Web + Mobile)', lane: 'erp', org: 'Công ty TNHH Thương mại và Dịch vụ NZ · 50 – 300 nhân sự sử dụng', period: '07/2025 – Nay',
      tech: 'Next.js 16 · React 19 · TypeScript · PostgreSQL · Prisma · MapLibre GL · React Flow · Expo SDK 58 · TanStack Query', points: [
      'Quản lý dự án thi công cáp quang, kho vật tư, tài sản, thu chi; AuditLog toàn bộ API.',
      'Số hóa tuyến cáp trên bản đồ GIS (GeoJSON/KML); tự động vẽ sơ đồ hàn nối bằng React Flow.',
      'Chấm công bằng khuôn mặt + GPS, nghỉ phép; tự tính lương sản phẩm, phụ cấp, phạt theo khối lượng nghiệm thu.',
      'App hiện trường làm việc offline và tự đồng bộ khi có mạng; đã phát hành trên Google Play và App Store.' ] },
    { name: 'DatNgop.com · Định giá và tìm bất động sản ngộp bằng AI', lane: 'erp', org: 'Thực hiện cho Công ty TNHH Dịch vụ Thẩm định giá AV Việt Nam · hơn 1.000 người dùng và khách hàng', period: '2026 – Nay',
      tech: '3.079+ hồ sơ định giá · 14 nghìn+ tuyến đường giá đất Nhà nước · 55 nghìn+ vị trí giá đất · 63 tỉnh cũ và 34 tỉnh mới', points: [
      'Nền tảng NestJS + Next.js: định giá tài sản tự động bằng AI; tra cứu bảng giá đất Nhà nước; bản đồ đơn giá/m²; tìm nhà đất ngộp theo vị trí thực.',
      'Xây MCP server cho Claude: tra giá Nhà nước, kiểm tra tài sản so sánh, nhập tin vào hàng chờ duyệt. Khóa API giới hạn quyền, có hạn dùng, ghi nhật ký mọi lần gọi.',
      'Nhân viên AI tư vấn, khảo sát khách qua Zalo, Telegram: báo phí tạm tính, hỏi nốt thông tin còn thiếu, ghi hồ sơ cho nhân viên.' ] },
    { name: 'GB · Hệ thống quản trị doanh nghiệp', lane: 'erp', org: 'Sản phẩm tự phát triển', period: '10/2026 – Nay',
      tech: 'NestJS 12 · Prisma 7 · PostgreSQL · Next.js 16 · PWA', points: [
      'Quản lý nhân sự, chấm công, đơn hàng, thu chi, kho, thầu, hợp đồng và tài sản trên một hệ thống.',
      'Hơn 120 màn hình web, cài được như ứng dụng (PWA).' ] },
    { name: 'Hệ thống quản trị tập đoàn WOWS', lane: 'erp', org: 'Công ty Cổ phần Tập đoàn WOWS · R&D Tech Lead', period: '12/2023 – 06/2025', points: [
      'Quản lý Hành chính Nhân sự: tuyển dụng, hợp đồng lao động điện tử, theo dõi phép năm, cấu hình BHXH, tự tính thuế TNCN.',
      'Quản trị Tài chính & Doanh thu (đối tác Sóng Thần): ghi nhận doanh thu, kiểm soát chi phí, báo cáo tài chính.',
      'Quản lý Trung tâm Anh ngữ LEA: học viên, xếp lớp, giáo viên, học phí trực tuyến.',
      'Giao việc & Phối hợp liên phòng ban với KPIs tự động; trung tâm báo cáo CRM, báo giá, dòng tiền, nhân sự.' ] },
    { name: 'Giải pháp Chuyển đổi số & Quản lý thi công', lane: 'low', org: 'Công ty Cổ phần Thương mại Dịch vụ ATZ · Solo Developer (từ khảo sát đến bàn giao)', period: '02/2022 – 01/2024',
      tech: 'AppSheet · Google Apps Script · Google Sheets · Zalo/Telegram Webhook', points: [
      'Quản lý thi công tập trung, báo cáo hằng ngày, cảnh báo thời gian thực qua Chatbot.',
      'Payroll Engine: tính lương động theo năng suất, thâm niên và bậc kỹ thuật, loại bỏ sai sót thủ công.',
      'Chấm công di động, nghỉ phép, tạm ứng và kiểm soát dòng tiền nội bộ.',
      'Triển khai cho 100 – 300 nhân sự thi công hiện trường, giảm 70% thời gian xử lý thủ tục hành chính.' ] },
    { name: 'Tự động hóa quy trình doanh nghiệp (RPA Bot)', lane: 'rpa', org: 'Công ty Cổ phần Thương mại Dịch vụ ATZ · Solo Developer', period: '01/2023 – 01/2024',
      tech: 'UiPath Studio · UI Automation · AutoCAD API · Excel Automation · Regex', points: [
      'Tự động hóa hồ sơ hoàn công: truy xuất dữ liệu, tổng hợp và xuất bộ hồ sơ PDF hoàn chỉnh.',
      'Tích hợp FPT Mobimap: tự thu thập thông tin nghiệm thu và đẩy dữ liệu lên hệ thống.',
      'Đọc bản vẽ AutoCAD, bóc tách metadata và thông số kỹ thuật ra bảng Excel.',
      'Chạy ổn định 24/7, tiết kiệm hàng nghìn giờ làm việc thủ công, rút ngắn thời gian nghiệm thu.' ] },
    { name: 'Quản lý dự án Thẩm định giá & Kiểm soát', lane: 'low', org: 'Công ty TNHH Dịch vụ Thẩm định giá AV Việt Nam · Solo Developer', period: '03/2024 – 06/2024',
      tech: 'AppSheet · Google Apps Script · Google Drive API · Looker Studio · Telegram Bot API', points: [
      'Số hóa dữ liệu từ Excel cá nhân lên CSDL đám mây tập trung, theo dõi tiến độ tức thời.',
      'Bộ kiểm tra tuân thủ tự động lọc lỗi vi phạm, lỗi tính toán trước khi lưu.',
      'Tự sinh hợp đồng PDF/Word khi duyệt dự án; báo cáo doanh thu tuần/tháng qua Telegram; dashboard Looker Studio.' ] },
    { name: 'Quản lý Nội thất', lane: 'low', org: 'Công ty TNHH NANA VN · Solo Developer', period: '08/2024 – 12/2024',
      tech: 'ReactJS · Next.js · AppSheet · Google Apps Script · Telegram Bot · Looker Studio', points: [
      'Số hóa chuỗi hợp đồng thi công, tiến độ sản xuất đồ gỗ, thu chi từng hạng mục.',
      'Bộ lọc phát hiện sai lệch đơn giá trong dự toán Excel trước khi báo giá khách hàng.',
      'Tự xuất hợp đồng, gửi báo cáo định kỳ qua Telegram; BI phân tích biên lợi nhuận.' ] },
    { name: 'Enterprise ERP & CRM/HRM System (demo)', lane: 'erp', org: 'Dự án cá nhân · pntechdev.cv', period: '01/2025 – Nay',
      tech: 'Next.js 16 · TypeScript · MongoDB · TanStack Query/Table · JWT · PWA · Cloudinary · Recharts', points: [
      'Hệ thống nội bộ gồm CRM, HRM (chấm công GPS), kho, tài chính; sơ đồ tổ chức động bằng React Flow + Dagre.',
      'Phân quyền ma trận (RBAC) từ giao diện đến API Middleware; bảng dữ liệu lớn có lọc, phân trang, xuất/nhập Excel.' ] },
  ],
  otherProjects: [
    'SeedMint (10/2026): công cụ mã nguồn mở tạo dữ liệu mẫu từ schema Prisma/SQL/Zod; seedmint.vercel.app.',
    'LiteDB Studio (11/2026): ứng dụng macOS quản trị SQLite (Rust, Tauri, React), đang phát triển giai đoạn đầu.',
    'NZ MAP (10/2026): PWA vẽ bản đồ và sơ đồ đấu nối, không cần máy chủ.',
    'DinhgiaAV (09–12/2026): làm lại website tin đăng, giữ nguyên URL đã được Google index.',
    'App báo giá phần mềm (07/2026): quản lý khách hàng, báo giá, đơn hàng, xuất PDF.',
    'AP ERP, quản lý lệnh sản xuất, app quản lý xe nâng, cổng việc làm Job Qualified World.',
    'Hệ thống quản lý kho và kiểm kê cho chuỗi Mỳ cay Yagami, triển khai tại các chi nhánh Rạch Sỏi, Mỹ Phước, Ô Môn, Cao Lãnh, Cái Tắc.',
    'CRM chăm sóc khách hàng cho Công ty TNHH Thương mại Tân Loan, đại lý ủy nhiệm chính thức thứ 16 của Honda Việt Nam (thương hiệu Honda Ôtô Đắk Lắk – Buôn Ma Thuột).',
    'Quản lý sản xuất cho Công ty HGPT Steel (hgptsteel.com).',
    'Quản lý tài liệu, hồ sơ kiểm toán cho Công ty TNHH Kiểm toán IVC (Hà Nội).',
    'Dự án Bình Minh (Hải Phòng): quản lý kho, xe nâng và các nghiệp vụ liên quan.',
    'Phân tích dữ liệu cho In Đức Thành (inducthanh.vn), Hà Nội.',
  ],
  note: 'Ngoài các dự án trên, tôi còn tham gia một số dự án cho khách hàng Viettel và FPT. Do tính chất bảo mật, các dự án này không được đưa vào CV; tôi sẵn sàng trao đổi trong phạm vi cho phép khi phỏng vấn.',
  pdf: '/cv-ninh-phuoc-vi.pdf',
};
