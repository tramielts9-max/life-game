export interface GlossaryEntry {
  id: string;
  term: string;
  shortExplain: string;
  howItWorks: string;
  wikiSlug: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  open_to_goal: {
    id: 'open_to_goal',
    term: 'Open To Goal (100 điểm/ngày)',
    shortExplain:
      'Khung giờ vàng 90 phút mỗi sáng (09:00–10:30, T2–T7) dành riêng cho việc kéo học sinh mới — chưa làm xong 100 điểm thì chưa mở việc phụ.',
    howItWorks:
      'Gồm 4 khối: Warm/Follow-up (20đ) + Cold Sniper (30đ) + Content/Video (30đ) + CSKH/Đối tác (20đ). Đủ 100đ tự tô xanh 1 ô Xúc Xắc và nuôi no các Module.',
    wikiSlug: 'open-to-goal',
  },
  dice_100: {
    id: 'dice_100',
    term: '100 Ô Xúc Xắc',
    shortExplain:
      'Bảng theo dõi kỷ luật 100 ngày liên tiếp để đưa Trạm IELTS từ 20 triệu lên 60 triệu/tháng.',
    howItWorks:
      'Mỗi ngày hoàn thành 100đ Open To Goal tô xanh 1 ô. Luật thép: Không bao giờ để trống 2 ngày liên tiếp.',
    wikiSlug: 'open-to-goal',
  },
  day_theme: {
    id: 'day_theme',
    term: 'Lệ Ngày (Day Theme)',
    shortExplain:
      'Mỗi thứ trong tuần có 1 trọng tâm ưu tiên để bạn không bị dàn trải và được thưởng thêm +25% XP.',
    howItWorks:
      'T2 Soi bệnh & Test · T3 Cold Group · T4 Content & Proof · T5 Warm/Tin nhắn 9 chữ · T6 Meet & Upsell · T7 Affiliates & Sửa Hộ cụ · CN Nghỉ sáng + Quay Video + Báo cáo PH.',
    wikiSlug: 'open-to-goal',
  },
  tai_khieu: {
    id: 'tai_khieu',
    term: 'Tải Khiếu (Trần ca dạy ≤ 4 ca/ngày)',
    shortExplain:
      'Giới hạn số ca dạy tối ưu mỗi ngày để bảo vệ sức khỏe, giọng nói và chừa năng lượng xây hệ thống.',
    howItWorks:
      'Vượt quá 4 ca/ngày (8 tiếng dạy) hệ thống sẽ bật cảnh báo Đỏ chống kiệt sức (burnout). Muốn tăng tiền khi kín ca thì chuyển sang Nhóm 2–4 bạn hoặc tăng giá.',
    wikiSlug: 'tai-khieu-be-quan',
  },
  be_quan: {
    id: 'be_quan',
    term: 'Chế Độ Bế Quan (Tạm Nghỉ An Toàn)',
    shortExplain:
      'Nút tạm đóng băng hệ thống khi bạn nghỉ sáng Chủ nhật, bận thi Đại học hoặc bị ốm.',
    howItWorks:
      'Khi bật Bế Quan, đồng hồ Suy Hao (đói) của toàn bộ Module sẽ đứng yên hoàn toàn — bạn nghỉ ngơi thoải mái mà không bị tụt chỉ số oan.',
    wikiSlug: 'tai-khieu-be-quan',
  },
  tier_ascension: {
    id: 'tier_ascension',
    term: '5 Tier (5 Trạm) & Đột Phá',
    shortExplain:
      '5 giai đoạn phát triển từ giáo viên tự dạy (20tr/th) lên hệ thống tự vận hành (150tr+/th). Mỗi Tier chia 4 tiểu giai (Sơ → Trung → Cao → Đỉnh).',
    howItWorks:
      'Lên Tier mới bắt buộc hoàn thành Nguyên liệu Đột phá + Thử thách kỹ năng thật. Tính năng nâng cao (như Ads, Tuyển người) bị khóa ở Tier thấp để chống ôm đồm.',
    wikiSlug: 'five-tiers',
  },
  breakthrough_mat: {
    id: 'breakthrough_mat',
    term: 'Nguyên Liệu Đột Phá',
    shortExplain:
      'Danh sách các đầu việc bắt buộc phải làm xong ở thực tế (Landing page, 6 ảnh Proof, 3 HV mới độc lập...) mới đủ điều kiện lên Tier tiếp theo.',
    howItWorks:
      'Bạn có thể tự thêm, xóa hoặc sửa bất kỳ nguyên liệu nào cho khớp với kế hoạch thực tế của mình.',
    wikiSlug: 'five-tiers',
  },
  potential_attrs: {
    id: 'potential_attrs',
    term: '4 Chỉ Số Tiềm Năng',
    shortExplain:
      '4 năng lực nền của người xây hệ thống: Vitality (Sức bền), Execution (Thực thi), Focus (Tập trung), Agility (Linh hoạt).',
    howItWorks:
      'Áp dụng quy luật giảm dần (1–35 điểm: +1.5%/đ · 36–75: +1.0% · 76+: +0.6%) để khuyến khích phát triển cân bằng, tránh lệch 1 mảng.',
    wikiSlug: 'potential-attributes',
  },
  loadout_4_roles: {
    id: 'loadout_4_roles',
    term: 'Loadout 4 Vai (Nuôi Cổ)',
    shortExplain:
      'Các động cơ vận hành kinh doanh của bạn được chia làm 4 vai: Công (Kéo khách/Chốt), Thủ (Lịch/Tiền), Trinh sát (Đo số/Đối tác), Trị (Thể chất).',
    howItWorks:
      'Mỗi vai chỉ chiếm tối đa 50% ô hoạt động để giữ cân bằng. Module nào làm đều sẽ lên Sao (★) và tăng uy lực cho các chiến dịch lớn.',
    wikiSlug: 'loadout-decay',
  },
  core_pillar: {
    id: 'core_pillar',
    term: 'Bản Mệnh Cổ (Core Pillar)',
    shortExplain:
      'Trụ cột sống còn số 1 của Trạm IELTS: Chất lượng dạy trên Web Step-Lock LMS và Báo cáo Chủ nhật cho phụ huynh.',
    howItWorks:
      'Nếu Bản Mệnh Cổ tụt dưới 20% (bỏ bê học viên) sẽ dính "Khiếu Trọng Thương" (-30% toàn bộ XP và khóa nút Đột phá) cho tới khi cứu lại.',
    wikiSlug: 'loadout-decay',
  },
  module_decay: {
    id: 'module_decay',
    term: 'Suy Hao (Độ No / Đói / Tự Phong)',
    shortExplain:
      'Cơ chế mô phỏng thực tế: thói quen hay kênh marketing nào bỏ bê quá chu kỳ sẽ tụt % Độ No và yếu dần.',
    howItWorks:
      '≥60% No (100% lực) · 20–59% Đói (70% lực) · 1–19% Kiệt sức (30% lực) · 0% Tự phong (tạm khóa, bấm Cứu Module để hồi sinh — không mất vĩnh viễn).',
    wikiSlug: 'loadout-decay',
  },
  gear_4_slots: {
    id: 'gear_4_slots',
    term: 'Hộ Cụ 4 Ô (Hạ Tầng)',
    shortExplain:
      '4 bộ công cụ cốt lõi giúp bạn làm việc nhanh gấp nhiều lần: Web LMS, Góc quay & CapCut, Lịch 3 Màu & Zalo, Landing Page & Proof.',
    howItWorks:
      'Mỗi món có Độ bền 0–100%. Nếu độ bền <50% (ví dụ web cũ bị lỗi uy tín) sẽ bị trừ 30% hiệu lực. Bấm Sửa khi bạn đã bảo trì/cập nhật ngoài đời.',
    wikiSlug: 'gear-four-symbols',
  },
  four_symbols: {
    id: 'four_symbols',
    term: 'Đá Tứ Tượng Tề Tụ',
    shortExplain:
      '4 loại lõi nâng cấp gắn vào 4 Ô Hộ Cụ: Thanh Long (Sức chứa), Bạch Hổ (Sản lượng), Huyền Vũ (Phòng thủ), Chu Tước (Chuyển đổi).',
    howItWorks:
      'Khi cả 4 ô Hộ Cụ đều có Đá ≥ Lv.3 và Độ bền ≥ 50%, kích hoạt thưởng ẩn Tứ Tượng Tề Tụ (+2% Sức chứa, +1% Tổng sản lượng).',
    wikiSlug: 'gear-four-symbols',
  },
  traffic_light_report: {
    id: 'traffic_light_report',
    term: 'Báo Cáo Đèn Giao Thông (Xanh / Vàng / Đỏ)',
    shortExplain:
      'Hệ thống phân loại tiến độ học viên gửi Zalo phụ huynh đúng 20h00 tối Chủ nhật (tốn 2 phút/bạn).',
    howItWorks:
      '🟢 Xanh (≥85% bài LMS — dịp vàng xin giới thiệu) · 🟡 Vàng (50–80% — giảm tải nhẹ & nhắc phụ huynh) · 🔴 Đỏ (<50% — gọi 5 phút can thiệp gấp).',
    wikiSlug: 'playbooks-content',
  },
  asset_garden: {
    id: 'asset_garden',
    term: 'Gia Viên (Tài Sản Cộng Dồn)',
    shortExplain:
      'Nơi đếm những tài sản "làm 1 lần, mang khách về mãi mãi": Video đã đăng, Case Study sạch, Đối tác Affiliates.',
    howItWorks:
      'Khi tỷ lệ khách Giới thiệu (Referral) vượt tỷ lệ nghỉ ngang (Bad Churn < 5%), Gia Viên đạt trạng thái Tự Sinh Trưởng Vĩnh Cửu.',
    wikiSlug: 'finance-3-wallets',
  },
  signature_combos: {
    id: 'signature_combos',
    term: '8 Sát Chiêu & Luật Uy Lực (Weakest-Link)',
    shortExplain:
      '8 quy trình chiến dịch lớn (48 Giờ Vàng, Chốt Meet 30p, Follow-up 7 ngày...) ghép từ 2 Module đang chạy.',
    howItWorks:
      'Uy lực của một Sát Chiêu phụ thuộc vào Module đói nhất trong cặp thành phần (cộng thêm +2% cho mỗi Sao ★). Một khâu bị bỏ bê sẽ kéo cả chiến dịch yếu đi.',
    wikiSlug: 'playbooks-content',
  },
  content_40: {
    id: 'content_40',
    term: 'Ma Trận 40 Ý Tưởng Content',
    shortExplain:
      'Kho 40 đề tài bài viết & video đã soạn sẵn cho 3 tháng, chia đúng 4 trụ cột nhắm thẳng Phụ huynh Cấp 2–3 và Sinh viên.',
    howItWorks:
      'Bấm vào nút trạng thái để chuyển vòng đời: Chưa làm → Đang viết → Đã quay → Đã đăng ✓ (tự cộng 60 Season XP và nuôi no Content Engine).',
    wikiSlug: 'playbooks-content',
  },
  pricing_money_model: {
    id: 'pricing_money_model',
    term: 'Bảng Giá & Money Model (300k / 250k / 1,19tr)',
    shortExplain:
      'Cấu trúc giá 4 tầng giúp chốt đơn cao mà không phá giá: Anchor VIP 600k → Core 1-1 300k → Nhóm 250k → Hybrid LMS 1,19tr.',
    howItWorks:
      'Thu theo Chu kỳ 4 tuần (8/12 buổi) thay vì tháng dương lịch giúp tăng +8,3% doanh thu/năm miễn phí. Đóng chặng 12 tuần (6,8tr / 5,6tr) bơm dòng tiền mặt nhanh.',
    wikiSlug: 'finance-3-wallets',
  },
  earned_vs_cash: {
    id: 'earned_vs_cash',
    term: '3 Ví Tài Chính (Earned / Cash / Unearned Vault)',
    shortExplain:
      'Quy tắc sống còn của Hormozi: KHÔNG BAO GIỜ tiêu nhầm tiền học phí phụ huynh đóng trước cho tháng sau.',
    howItWorks:
      'Cash = Tổng tiền chảy vào tài khoản. Earned = Tiền của đúng số buổi ĐÃ DẠY XONG (chỉ khoản này được tiêu & tính Rank). Unearned Vault = Cash - Earned (cất riêng vào ví dự trữ).',
    wikiSlug: 'finance-3-wallets',
  },
  ltgp_cac: {
    id: 'ltgp_cac',
    term: 'Tỷ Lệ LTGP : CAC',
    shortExplain:
      'So sánh tổng lợi nhuận 1 học viên mang lại trọn lộ trình (LTGP ~15,6tr) với chi phí để tìm ra họ (CAC).',
    howItWorks:
      'Chuẩn an toàn của Hormozi là ≥ 3:1. Kênh 0 đồng của Trạm IELTS đạt 10:1 đến vô cực, cực kỳ khỏe để sau này tự tin bật Paid Ads ở Tier 4.',
    wikiSlug: 'finance-3-wallets',
  },
  constraint_6: {
    id: 'constraint_6',
    term: 'Cây Chẩn Đoán 6 Điểm Nghẽn (Sáng Thứ Hai)',
    shortExplain:
      'Công cụ tự đọc 6 con số phễu tuần của bạn để chỉ ra ĐÚNG 1 mắt xích đang bị tắc nhất kèm đơn thuốc sửa.',
    howItWorks:
      'Mỗi sáng Thứ Hai chỉ tốn 15 phút nhập số. Áp dụng luật More–Better–New: mỗi tuần CHỈ sửa đúng 1 biến số tại điểm nghẽn đỏ nhất.',
    wikiSlug: 'diagnostics-6-constraints',
  },
  arena_score: {
    id: 'arena_score',
    term: 'Ascend Power Score & Hạng Thị Trường VN',
    shortExplain:
      'Điểm xếp hạng tổng hợp công bằng để đọ vị thế thực tế của bạn với 6 mốc thị trường Việt Nam (từ 8,5tr lên 120tr/tháng).',
    howItWorks:
      'Công thức: 40% Doanh thu thực dạy (Earned) + 30% Đòn bẩy (VNĐ/giờ trực tiếp) + 30% Kỷ luật hệ thống (OTG + Cờ Xanh LMS + Chuỗi ngày). Chống cày ảo bán sức!',
    wikiSlug: 'arena-leaderboard',
  },
  shadow_arena: {
    id: 'shadow_arena',
    term: 'Lôi Đài Bóng (Shadow Arena)',
    shortExplain:
      'Trận đấu 1v1 mỗi tuần giữa bạn tuần này với "cái bóng" của chính bạn tuần trước.',
    howItWorks:
      'So trực tiếp 4 chỉ số: Điểm OTG, Engaged Leads, HV chốt mới và % Cờ Xanh LMS. Thua không bị phạt, thắng 4 tuần liên tiếp mở danh hiệu Phá Ảnh Khách.',
    wikiSlug: 'arena-leaderboard',
  },
  competitor_radar: {
    id: 'competitor_radar',
    term: 'Sổ Đối Thủ MXH (Competitor Radar)',
    shortExplain:
      'Cách dùng Facebook / TikTok / Threads đúng hướng: đo tần suất đăng bài thật của đối thủ để đua kỷ luật, không so thu nhập flex ảo.',
    howItWorks:
      'Ghi lại 3–5 kênh IELTS cùng phân khúc cùng số video/tuần của họ để đặt mục tiêu cày vượt sản lượng nội dung.',
    wikiSlug: 'arena-leaderboard',
  },
};
