export interface GlossaryEntry {
  id: string;
  term: string;
  shortExplain: string;
  howItWorks: string;
  wikiSlug: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  power_loop: {
    id: 'power_loop',
    term: 'Vòng Lặp 4 Bánh Răng & Bảng Mạnh Lên',
    shortExplain:
      'Mượn cơ chế "Bảng Mạnh Lên (Xanh/Vàng/Đỏ)" của Cổ Tiên Lộ: cho thấy 4 mảng cốt lõi đang nối nhau thế nào và mảng nào đang yếu nhất cần bù ngay.',
    howItWorks:
      '1. Web LMS & Báo cáo Phụ huynh tốt → 2. Học viên tiến bộ, phụ huynh yên tâm tự giới thiệu → 3. Lấy kết quả thật quay Video bằng AutoEdit kéo khách tự nhắn Zalo → 4. Tăng doanh thu thực & thời gian quay lại nâng cấp Web.',
    wikiSlug: 'vong-lap-ket-noi',
  },
  open_to_goal: {
    id: 'open_to_goal',
    term: 'Mục Tiêu 100 Điểm/Ngày (Khung Sáng 90 Phút)',
    shortExplain:
      'Khung giờ vàng 09:00–10:30 (T2–T7) dành riêng để xây hệ thống, chia đều cho 4 việc thật: Nâng Web (30đ), Video AutoEdit (30đ), Chăm HV/Phụ huynh/Zalo (25đ), Hỗ trợ cộng đồng không spam (15đ).',
    howItWorks:
      'Mỗi khi bấm xong 1 việc, hệ thống tự cộng XP lên Cấp, tự nuôi no Động cơ tương ứng (chống suy hao) và tự tô xanh 1 ngày trong Chuỗi 100 Ngày khi đủ 100đ.',
    wikiSlug: 'nhip-hang-ngay',
  },
  dice_100: {
    id: 'dice_100',
    term: 'Chuỗi 100 Ngày Xây Hệ Thống',
    shortExplain:
      'Bảng đếm 100 ngày kỷ luật để đưa Trạm IELTS từ 20tr lên 60tr/tháng dựa trên Sản phẩm tốt + Truyền miệng + Video đều đặn.',
    howItWorks:
      'Đủ 100 điểm/ngày tự tô xanh 1 ô. Nguyên tắc đơn giản: Không bao giờ để 2 ngày liên tiếp trống hoàn toàn (trừ khi bật Chế độ Tạm nghỉ).',
    wikiSlug: 'nhip-hang-ngay',
  },
  day_theme: {
    id: 'day_theme',
    term: 'Trọng Tâm Theo Thứ Trong Tuần',
    shortExplain:
      'Mỗi ngày trong tuần tập trung sâu hơn vào 1 mảng (T2 Soi số · T3 Nâng Web · T4 Case Study · T5 Zalo & Cộng đồng · T6 Tư vấn · T7 AutoEdit · CN Nghỉ sáng & Báo cáo PH) để không bị dàn trải.',
    howItWorks:
      'Mượn cơ chế Lệ Ngày từ game: làm đúng trọng tâm ngày giúp đầu óc đỡ loạn và nhận thêm +25% XP (Chủ Nhật +30%).',
    wikiSlug: 'nhip-hang-ngay',
  },
  tai_khieu: {
    id: 'tai_khieu',
    term: 'Giới Hạn Ca Dạy (≤ 4 Ca/Ngày)',
    shortExplain:
      'Mức trần số ca dạy trực tiếp mỗi ngày (mặc định 4 ca = 8 tiếng) để bảo vệ sức khỏe và giữ thời gian nâng cấp Web LMS + học Đại học.',
    howItWorks:
      'Mượn cơ chế "Tải khiếu" chống cày quá sức: vượt 4 ca/ngày hệ thống báo đỏ. Muốn tăng thu nhập khi kín ca thì chuyển dần sang nhóm 2–4 bạn hoặc gói tự học Hybrid LMS.',
    wikiSlug: 'gioi-han-va-tam-nghi',
  },
  be_quan: {
    id: 'be_quan',
    term: 'Chế Độ Tạm Nghỉ (Đóng Băng Suy Hao)',
    shortExplain:
      'Nút tạm dừng an toàn khi bạn nghỉ sáng Chủ nhật, bận thi Đại học hoặc cần hồi sức.',
    howItWorks:
      'Mượn cơ chế "Bế quan" trong game: khi bật, đồng hồ tụt nhịp của toàn bộ 6+ Động cơ sẽ đứng yên hoàn toàn — nghỉ xong quay lại không bị phạt oan.',
    wikiSlug: 'gioi-han-va-tam-nghi',
  },
  tier_ascension: {
    id: 'tier_ascension',
    term: 'Lộ Trình 5 Cấp & Điều Kiện Lên Cấp',
    shortExplain:
      '5 giai đoạn phát triển từ chuẩn hóa Web LMS & Báo cáo Phụ huynh (Cấp 1) → Phễu Video & Test tự động (Cấp 2) → Truyền miệng 60tr (Cấp 3) → Đội ngũ nhỏ (Cấp 4) → Nền tảng EdTech (Cấp 5).',
    howItWorks:
      'Mượn cơ chế Đột Phá có điều kiện: muốn lên Cấp phải hoàn thành các hạng mục thật (sản phẩm + kết quả học viên) chứ không chỉ bấm cho vui; các việc nặng như Ads hay Tuyển người được khóa ở Cấp thấp để tránh ôm đồm.',
    wikiSlug: 'lo-trinh-5-cap',
  },
  breakthrough_mat: {
    id: 'breakthrough_mat',
    term: 'Hạng Mục Bắt Buộc Để Lên Cấp',
    shortExplain:
      'Danh sách việc cụ thể ngoài đời (nâng cấp parent-report.html, xuất bản 5 video AutoEdit, hoàn thiện Test Chẩn Đoán...) cần làm xong trước khi sang giai đoạn mới.',
    howItWorks:
      'Bạn có thể tự thêm, sửa hoặc xóa bất kỳ đầu việc nào để bám sát thực tế triển khai của riêng mình.',
    wikiSlug: 'lo-trinh-5-cap',
  },
  potential_attrs: {
    id: 'potential_attrs',
    term: '4 Năng Lực Nền (Phát Triển Cân Bằng)',
    shortExplain:
      '4 năng lực cốt lõi: Sức bền · Xây Hệ thống · Nội dung & Truyền đạt · Vận hành & Chốt.',
    howItWorks:
      'Áp dụng quy luật giảm dần hiệu suất (1–35đ: +1.5%/đ · 36–75đ: +1.0% · 76+: +0.6%) để nhắc bạn phát triển đều cả Sản phẩm lẫn Phân phối, tránh chỉ code mà quên làm video hoặc ngược lại.',
    wikiSlug: 'lo-trinh-5-cap',
  },
  loadout_4_roles: {
    id: 'loadout_4_roles',
    term: 'Động Cơ Hệ Thống & Cơ Chế Giữ Nhịp',
    shortExplain:
      'Mọi đầu việc lặp lại của Trạm IELTS được gom thành các Động cơ (Lõi · Xây dựng · Kéo khách · Vận hành · Đo lường · Thể lực).',
    howItWorks:
      'Cơ chế mượn từ game: động cơ nào làm đều thì tăng Sao (★) và hoạt động 100% hiệu suất; động cơ nào bỏ bê quá chu kỳ sẽ giảm % nhịp và báo Vàng/Đỏ để nhắc bạn làm lại.',
    wikiSlug: 'dong-co-va-suy-hao',
  },
  core_pillar: {
    id: 'core_pillar',
    term: 'Động Cơ Lõi (Chất Lượng Dạy & Báo Cáo Phụ Huynh)',
    shortExplain:
      'Trụ cột số 1 không được phép hỏng: Học viên tiến bộ thật trên Web LMS và Phụ huynh thấy rõ tiến độ qua Báo cáo Lộ trình.',
    howItWorks:
      'Nếu Động cơ Lõi tụt quá thấp (bỏ bê học viên/phụ huynh), toàn bộ hệ thống bị cảnh báo đỏ và ưu tiên cứu trước khi tìm học viên mới — vì sản phẩm kém mà kéo khách chỉ tự làm hỏng uy tín.',
    wikiSlug: 'dong-co-va-suy-hao',
  },
  module_decay: {
    id: 'module_decay',
    term: 'Cơ Chế Suy Hao (Ổn Định / Cần Chú Ý / Tạm Khóa)',
    shortExplain:
      'Mô phỏng thực tế kinh doanh: kênh Video, chăm sóc phụ huynh hay bảo trì Web nếu bỏ quên lâu sẽ nguội dần.',
    howItWorks:
      '≥60% Ổn định (100% lực) · 20–59% Đang nguội (70% lực) · 1–19% Sắp đứt nhịp (30% lực) · 0% Tạm khóa (bấm Khôi phục và làm 1 phiên thật để bật lại, không mất tiến độ cũ).',
    wikiSlug: 'dong-co-va-suy-hao',
  },
  gear_4_slots: {
    id: 'gear_4_slots',
    term: '4 Hạ Tầng Tự Động Hóa (Lộ Trình Nâng Cấp Thật)',
    shortExplain:
      '4 tài sản kỹ thuật giúp bạn giảm tối đa việc tay chân: (1) Web LMS & Báo cáo Phụ huynh · (2) TramIELTS_AutoEdit · (3) Công cụ Zalo & Lịch · (4) Kênh Tin Cậy & Bằng Chứng.',
    howItWorks:
      'Mỗi hạ tầng có danh sách mốc nâng cấp thật. Tích xong 1 mốc trong này sẽ tự tăng cấp hạ tầng, hồi độ bền, cộng XP lên Cấp và nuôi no Động cơ Xây Web/AutoEdit.',
    wikiSlug: 'ha-tang-san-pham',
  },
  four_symbols: {
    id: 'four_symbols',
    term: 'Cộng Hưởng 4 Hạ Tầng Đồng Bộ',
    shortExplain:
      'Thưởng khi cả 4 hạ tầng (Web LMS · AutoEdit · Zalo · Kênh Tin Cậy) đều được nâng cấp cân đối (mỗi lõi ≥ Lv.3 và độ bền ≥ 50%).',
    howItWorks:
      'Nhắc bạn tránh tình trạng Web thì rất xịn nhưng Kênh tin cậy/Video lại bỏ trống (độ bền thấp) khiến không ai biết tới sản phẩm tốt của bạn.',
    wikiSlug: 'ha-tang-san-pham',
  },
  traffic_light_report: {
    id: 'traffic_light_report',
    term: 'Báo Cáo Phụ Huynh Đèn Giao Thông (Xanh / Vàng / Đỏ)',
    shortExplain:
      'Cách phân loại tiến độ học viên để gửi kèm link parent-report.html cho phụ huynh mỗi tối Chủ Nhật (tốn 2 phút/em).',
    howItWorks:
      '🟢 Xanh (≥85% bài LMS — phụ huynh rất yên tâm, dịp tốt xin giới thiệu tự nhiên) · 🟡 Vàng (50–80% — điều chỉnh nhẹ tải bài & nhắn phụ huynh phối hợp) · 🔴 Đỏ (<50% — liên hệ xử lý ngay trước khi học viên nản bỏ học).',
    wikiSlug: 'quy-trinh-va-noi-dung',
  },
  asset_garden: {
    id: 'asset_garden',
    term: 'Kho Tài Sản Tích Lũy (Làm 1 Lần, Dùng Mãi Mãi)',
    shortExplain:
      'Đếm những tài sản thật còn ở lại mãi với Trạm IELTS: Video đã đăng từ AutoEdit, Case Study điểm thật và Đối tác giới thiệu.',
    howItWorks:
      'Khác với việc nhắn tin lạnh (dừng nhắn là hết khách), Video tốt + Web tốt + Truyền miệng tích lũy càng lâu càng kéo khách tự tìm tới.',
    wikiSlug: 'tai-chinh-va-chan-doan',
  },
  signature_combos: {
    id: 'signature_combos',
    term: 'Quy Trình Thực Chiến & Luật Mắt Xích Yếu Nhất',
    shortExplain:
      'Bộ quy trình từng bước (Onboarding 48h, Báo cáo Chủ Nhật, Tư vấn Google Meet 30p, Quay Video Batch, Hỗ trợ cộng đồng...).',
    howItWorks:
      'Hiệu quả của một quy trình bị kéo xuống bởi khâu yếu nhất trong 2 Động cơ tạo nên nó. Ví dụ: Kịch bản tư vấn hay đến mấy mà Chất lượng dạy/Web LMS đang yếu thì vẫn khó chốt và dễ rụng học viên.',
    wikiSlug: 'quy-trinh-va-noi-dung',
  },
  content_40: {
    id: 'content_40',
    term: 'Kho 40 Chủ Đề Video & Bài Viết (4 Trụ Cột)',
    shortExplain:
      '40 đề tài thực tế đánh trúng phụ huynh cấp 2–3 và học sinh/sinh viên (bóc lỗi học IELTS tốn tiền oan, Case Study thật, phương pháp Đọc Trọn Mạch, hậu trường Web LMS).',
    howItWorks:
      'Bấm đổi trạng thái: Chưa làm → Đang viết → Đã quay → Đã đăng ✓. Khi chuyển sang "Đã đăng ✓", hệ thống tự +1 Video trong Kho Tài Sản, cộng XP và nuôi no Động cơ Video AutoEdit.',
    wikiSlug: 'quy-trinh-va-noi-dung',
  },
  pricing_money_model: {
    id: 'pricing_money_model',
    term: 'Cấu Trúc Học Phí Minh Bạch (300k / 250k / 1,19tr)',
    shortExplain:
      '4 tầng học phí rõ ràng để phụ huynh dễ chọn đúng ngân sách mà không phải phá giá: VIP trực tiếp 600k · 1-1 Online 300k · Nhóm 2–4 bạn 250k · Tự học Hybrid LMS 1,19tr/4 tuần.',
    howItWorks:
      'Thu theo chu kỳ 4 tuần (8/12 buổi) hoặc chặng 12 tuần rõ ràng. Minh bạch học phí đi kèm demo Web LMS + Báo cáo phụ huynh giúp tránh cảm giác "bán hàng chèo kéo".',
    wikiSlug: 'tai-chinh-va-chan-doan',
  },
  earned_vs_cash: {
    id: 'earned_vs_cash',
    term: '3 Quỹ Tiền Rõ Ràng (Đã Dạy / Đã Thu / Chưa Dạy)',
    shortExplain:
      'Nguyên tắc an toàn tài chính bắt buộc: không tiêu nhầm học phí phụ huynh đóng trước cho các buổi chưa dạy.',
    howItWorks:
      'Tiền Đã Thu = tổng tiền vào tài khoản. Tiền Đã Dạy Xong = phần thực sự kiếm được (được phép chi tiêu & tính thứ hạng). Quỹ Chưa Dạy = phần chênh lệch khóa riêng để giữ an toàn.',
    wikiSlug: 'tai-chinh-va-chan-doan',
  },
  ltgp_cac: {
    id: 'ltgp_cac',
    term: 'Tỷ Lệ Lợi Nhuận Học Viên / Chi Phí Tìm Khách',
    shortExplain:
      'So sánh tổng lợi nhuận 1 học viên mang lại suốt lộ trình (~15,6tr) với số tiền bỏ ra để tìm ra họ.',
    howItWorks:
      'Khi khách đến từ Truyền miệng và Video tự nhiên (chi phí quảng cáo 0đ), tỷ lệ này cực kỳ khỏe — tạo dư địa an toàn trước khi nghĩ tới quảng cáo ở Cấp 4.',
    wikiSlug: 'tai-chinh-va-chan-doan',
  },
  constraint_6: {
    id: 'constraint_6',
    term: 'Chẩn Đoán 6 Điểm Nghẽn Sáng Thứ Hai',
    shortExplain:
      'Công cụ tự đọc 6 con số của tuần vừa rồi để chỉ ra ĐÚNG 1 mắt xích đang nghẽn nhất (Sản phẩm → Nhịp làm → Lượt quan tâm → Lọc tệp → Hoàn thành Test → Vào tư vấn → Chốt lớp).',
    howItWorks:
      'Mỗi tuần chỉ tốn 15 phút nhập số và CHỈ sửa đúng 1 điểm đỏ nhất thay vì sửa lung tung cùng lúc.',
    wikiSlug: 'tai-chinh-va-chan-doan',
  },
  arena_score: {
    id: 'arena_score',
    term: 'Điểm Hệ Thống & Bảng Đối Chiếu Thị Trường VN',
    shortExplain:
      'Thước đo tổng hợp vị thế thực tế của bạn theo 3 yếu tố công bằng: 40% Doanh thu thực dạy + 30% Giá trị mỗi giờ dạy + 30% Sức khỏe hệ thống (Kỷ luật + % Học viên Xanh).',
    howItWorks:
      'Ngăn bẫy "cày 8 ca/ngày kiếm nhiều nhưng kiệt sức": muốn điểm cao phải tăng chất lượng sản phẩm, tăng đòn bẩy giờ dạy và giữ học viên ổn định.',
    wikiSlug: 'dau-hang-va-thi-truong',
  },
  shadow_arena: {
    id: 'shadow_arena',
    term: 'So Kè Với Chính Mình Tuần Trước',
    shortExplain:
      'Đặt 4 chỉ số tuần này cạnh tuần trước (Điểm nhịp ngày, Khách tự tìm tới, Học viên mới, % Học viên Xanh LMS) để thấy mình đang tiến hay chững.',
    howItWorks:
      'Thua tuần trước không bị phạt; chỉ để nhìn thẳng vào con số và chỉnh lại ngay tuần sau.',
    wikiSlug: 'dau-hang-va-thi-truong',
  },
  competitor_radar: {
    id: 'competitor_radar',
    term: 'Sổ Theo Dõi Kênh Cùng Ngách',
    shortExplain:
      'Theo dõi tần suất ra video & cách truyền đạt của 3–5 kênh IELTS uy tín để học góc nội dung hay và giữ nhịp sản xuất, không so sánh ảo.',
    howItWorks:
      'Ghi lại kênh nào đang làm tốt trên TikTok/Facebook/YouTube, họ ra bao nhiêu video/tuần và lợi thế thật của Trạm IELTS so với họ là gì.',
    wikiSlug: 'dau-hang-va-thi-truong',
  },
};
