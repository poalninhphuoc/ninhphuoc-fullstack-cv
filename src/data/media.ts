// Ảnh và video demo trong public/du-an/. Chỉ đưa vào ảnh chụp từ dữ liệu thử.
type Text = { vi: string; en: string };
export interface Slide { src: string; poster: string; title: string; tab: string; text?: string; badge?: string; href?: string }
export interface MediaGroup {
  id?: string; // neo trên trang demo
  tab?: string; // tên ngắn trên thanh chọn video
  summary?: Text; // một câu dưới video giới thiệu
  title: Text;
  note?: Text;
  featured?: boolean;
  chat?: { ai: boolean; text: Text; step?: Text }[]; // hội thoại mẫu, dữ liệu giả
  intro?: string;
  guides?: { id: string; title: Text }[]; // video hướng dẫn: /video/hd-<id>.mp4 và -mobile.mp4 // tên video hoạt hình trong public/video/
  solution?: Text[];
  videos?: { src: string; poster?: string; label: Text }[];
  web?: { src: string; label: Text }[];
  mobile?: { src: string; label: Text }[];
}

const t = (vi: string, en: string): Text => ({ vi, en });
const ops = '/du-an/nz-ops', erp = '/du-an/nz-erp', seed = '/du-an/seedmint';

export const media: MediaGroup[] = [
  {
    title: t('Nhân viên AI cho doanh nghiệp', 'AI employee for businesses'),
    featured: true,
    note: t('Đang chạy trên DatNgop: tư vấn và khảo sát khách qua Zalo, Telegram; Facebook có thể tích hợp thêm. Ảnh chat đã che thông tin riêng.', 'Live on DatNgop: advises and surveys customers on Zalo and Telegram; Facebook can be added. Private details in the screenshot are hidden.'),
    intro: 'ai',
    id: 'ai',
    tab: 'Nhân viên AI',
    summary: t('Tư vấn, báo phí tạm tính và ghi hồ sơ khách ngay trong khung chat Zalo, Telegram.', 'Advises, quotes and records customer files right inside Zalo and Telegram chats.'),
    solution: [t('Tư vấn, báo phí tạm tính ngay trong khung chat', 'Advises and quotes an estimated fee in chat'), t('Hỏi khảo sát từng ý, xin phép rồi mới lưu hồ sơ', 'Surveys step by step and asks consent before saving'), t('Nhân viên nhận hồ sơ đã ghi sẵn để làm tiếp', 'Staff continue from the recorded file')],
    chat: [
      { ai: false, text: t('Alo, thẩm định căn nhà hết bao nhiêu em?', 'Hi, how much to appraise a house?'), step: t('Hỏi giá', 'Question') },
      { ai: true, text: t('Dạ chào anh. Anh thẩm định để vay ngân hàng hay mua bán ạ?', 'Hello. Is it for a bank loan or a sale?'), step: t('Tư vấn và khảo sát', 'Advise and survey') },
      { ai: false, text: t('Vay ngân hàng.', 'Bank loan.') },
      { ai: true, text: t('Dạ, giá trị căn nhà dự kiến khoảng bao nhiêu ạ?', 'Roughly what is the house worth?'), step: t('Hỏi từng ý', 'One question at a time') },
      { ai: false, text: t('Chừng 5 tỷ.', 'About 5 billion VND.') },
      { ai: true, text: t('Dạ em gửi phí tạm tính (số minh hoạ): 6.000.000 đồng, chưa gồm VAT.', 'Estimated fee (illustrative): 6,000,000 VND before VAT.'), step: t('Báo phí tạm tính', 'Estimated fee') },
      { ai: true, text: t('Em lưu tên và số điện thoại để theo dõi hồ sơ cho anh nha?', 'May I save your name and phone number to follow up?'), step: t('Xin phép lưu', 'Ask consent') },
      { ai: false, text: t('Ok em. Anh tên Minh, 09xx xxx 000.', 'Sure. Minh, 09xx xxx 000.') },
      { ai: true, text: t('Anh cho em xin thêm địa chỉ hoặc định vị và diện tích nha.', 'Please also send the address or a location pin, and the area.'), step: t('Hỏi nốt phần thiếu', 'Missing details') },
      { ai: false, text: t('Khu mẫu A, 60 m².', 'Sample area A, 60 m².') },
      { ai: true, text: t('Dạ em đã ghi đủ. Nhân viên sẽ nhận hồ sơ và làm tiếp cho anh ạ.', 'All recorded. A colleague will take the file from here.'), step: t('Chuyển hồ sơ', 'Hand-off') },
    ],
    web: [{ src: '/san-pham/nhan-vien-ai/chat-zalo.webp', label: t('Hội thoại trên Zalo', 'Conversation on Zalo') }],
  },
  {
    title: t('GB · Quản trị doanh nghiệp', 'GB · Business management system'),
    intro: 'gb',
    id: 'gb',
    tab: 'GB',
    summary: t('Một hệ thống cho nhân sự, kho và thu chi, dùng được trên điện thoại.', 'One system for HR, stock and cash that also works on phones.'),
    guides: [
      { id: 'nhap-kho', title: t('Hướng dẫn nhập kho', 'How to receive stock') },
      { id: 'xuat-kho', title: t('Hướng dẫn xuất kho', 'How to issue stock') },
      { id: 'cham-cong', title: t('Hướng dẫn chấm công', 'How to clock in') },
    ],
    solution: [t('Một hệ thống cho nhân sự, kho và thu chi', 'One system for HR, stock and cash'), t('Đơn hàng duyệt theo quy trình', 'Orders follow an approval flow'), t('Dùng được trên điện thoại', 'Works on phones')],
    note: t('Bản demo dùng hoàn toàn dữ liệu mẫu, giới thiệu cho khách hàng trải nghiệm.', 'Demo build with sample data only, for customers to explore.'),
    videos: [{ src: '/san-pham/gb/demo.mp4', poster: '/san-pham/gb/demo-poster.webp', label: t('Quay màn hình bản demo', 'Screen recording of the demo') }],
    web: [
      { src: '/san-pham/gb/01-tong-quan.webp', label: t('Tổng quan', 'Dashboard') },
      { src: '/san-pham/gb/02-don-hang-quy-trinh-duyet.webp', label: t('Đơn hàng và quy trình duyệt', 'Sales order and approval flow') },
      { src: '/san-pham/gb/03-danh-muc-vat-tu.webp', label: t('Danh mục vật tư', 'Materials') },
      { src: '/san-pham/gb/05-nhap-xuat-kho.webp', label: t('Nhập xuất kho', 'Stock movements') },
      { src: '/san-pham/gb/06-thu-chi.webp', label: t('Thu chi', 'Cash book') },
      { src: '/san-pham/gb/10-cau-hinh-quy-trinh.webp', label: t('Cấu hình quy trình duyệt', 'Approval flow settings') },
    ],
    mobile: [
      { src: '/san-pham/gb/mobile-01-tong-quan.webp', label: t('Tổng quan', 'Dashboard') },
      { src: '/san-pham/gb/mobile-02-vat-tu.webp', label: t('Vật tư', 'Materials') },
      { src: '/san-pham/gb/mobile-03-cham-cong.webp', label: t('Chấm công', 'Attendance') },
    ],
  },
  {
    title: t('NZ OPS · Vận hành mạng cáp quang', 'NZ OPS · Fiber network operations'),
    intro: 'nz-ops',
    id: 'nz-ops',
    tab: 'NZ OPS',
    summary: t('Tuyến cáp trên bản đồ số, sơ đồ hàn nối từng sợi, kho vật tư và phân quyền.', 'Cable routes on a digital map, core-by-core splice diagrams, stock and permissions.'),
    solution: [t('Tuyến cáp trên bản đồ số', 'Cable routes on a digital map'), t('Sơ đồ hàn nối từng sợi', 'Core-by-core splice diagrams'), t('Kho vật tư, phân quyền và nhật ký thao tác', 'Stock, permissions and audit log')],
    note: t('Minh hoạ sơ bộ bằng dữ liệu mẫu, đã che thông tin khách hàng.', 'Sample illustration only; customer information is hidden.'),
    web: [
      { src: `${ops}/web-ban-do.webp`, label: t('Bản đồ mạng cáp', 'Network map') },
      { src: `${ops}/web-so-do.webp`, label: t('Sơ đồ đấu nối', 'Connection diagram') },
    ],
    mobile: [
      { src: `${ops}/mobile-tong-quan.webp`, label: t('Tổng quan', 'Home') },
      { src: `${ops}/mobile-ban-do.webp`, label: t('Bản đồ', 'Map') },
      { src: `${ops}/mobile-so-do-dau-noi.webp`, label: t('Sơ đồ ODF', 'ODF splicing') },
    ],
  },
  {
    title: t('NZ ERP · ERP viễn thông', 'NZ ERP · Telecom ERP'),
    intro: 'nz-erp',
    id: 'nz-erp',
    tab: 'NZ ERP',
    summary: t('Chấm công khuôn mặt, làm việc khi mất sóng, lương theo khối lượng nghiệm thu.', 'Face attendance, offline work and piece-rate pay from accepted work.'),
    solution: [t('Chấm công bằng khuôn mặt và định vị', 'Face and GPS attendance'), t('Làm việc khi mất sóng, có mạng tự gửi', 'Works offline and syncs later'), t('Lương sản phẩm theo khối lượng nghiệm thu', 'Piece-rate pay from accepted work')],
    note: t('Minh hoạ sơ bộ bằng dữ liệu mẫu, đã che thông tin khách hàng.', 'Sample illustration only; customer information is hidden.'),
    web: [
      { src: `${erp}/web-ban-do-camera.webp`, label: t('Bản đồ điểm camera', 'Camera site map') },
      { src: `${erp}/web-thu-vien-anh.webp`, label: t('Thư viện ảnh theo tháng', 'Monthly photo library') },
    ],
  },
  {
    title: t('DatNgop · Định giá và tìm bất động sản', 'DatNgop · Property valuation and search'),
    note: t('Chỉ giới thiệu bằng hình minh hoạ để giữ kín dữ liệu khách hàng.', 'Illustration only, to keep customer data private.'),
    intro: 'datngop',
    id: 'datngop',
    tab: 'DatNgop',
    summary: t('Bản đồ đơn giá, bảng giá đất Nhà nước và ước giá tài sản tự động.', 'Price map, state land prices and automatic property valuation.'),
    solution: [t('Bản đồ đơn giá và bảng giá đất Nhà nước', 'Price map and state land-price lookup'), t('Ước giá tài sản tự động bằng AI', 'Automatic AI valuation'), t('Chatbot Zalo hỗ trợ hỏi nhanh', 'Zalo chatbot for quick questions')],
  },
  {
    title: t('seedmint · Công cụ mã nguồn mở tạo dữ liệu mẫu', 'seedmint · Open-source mock data generator'),
    web: [
      { src: `${seed}/studio.webp`, label: t('Sinh dữ liệu từ schema', 'Data from a schema') },
      { src: `${seed}/so-do-csdl.webp`, label: t('Sơ đồ quan hệ CSDL', 'ER diagram') },
    ],
  },
  {
    title: t('NZ MAP · Vẽ tuyến cáp và sơ đồ đấu nối', 'NZ MAP · Cable routes and connection diagrams'),
    web: [
      { src: '/san-pham/nz-map/01-ban-do.webp', label: t('Bản đồ tuyến cáp', 'Cable route map') },
      { src: '/san-pham/nz-map/02-trang-chu.webp', label: t('Trang chủ', 'Home page') },
    ],
  },
];

// video giới thiệu (16:9) của các dự án, theo đúng thứ tự trong `media`
export const introSlides = (lang: 'vi' | 'en', demoPage: string): Slide[] => media.filter((g) => g.intro).map((g) => {
  const file = `/video/${g.intro}${lang === 'en' ? '-en' : ''}`;
  return {
    src: `${file}.mp4`, poster: `${file}.webp`, title: g.title[lang], text: g.summary?.[lang],
    tab: g.featured && lang === 'en' ? 'AI employee' : g.tab!,
    badge: g.featured ? (lang === 'vi' ? 'Demo nổi bật' : 'Featured demo') : undefined,
    href: `${demoPage}#${g.id}`,
  };
});
