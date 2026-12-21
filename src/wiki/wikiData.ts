export interface WikiSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  tip?: string;
}

export interface WikiArticle {
  slug: string;
  emoji: string;
  category: 'Cơ bản' | 'Cốt lõi Game' | 'Kinh doanh & Tiền' | 'Đấu hạng & Kỹ thuật';
  title: string;
  summary: string;
  sections: WikiSection[];
}

export const WIKI_ARTICLES: WikiArticle[] = [
  {
    slug: 'bat-dau',
    emoji: '🚀',
    category: 'Cơ bản',
    title: '1. Bắt Đầu Nhanh — Cách Vận Hành Ascend OS Mỗi Ngày',
    summary:
      'Giải thích toàn bộ 4 nút menu chính và lịch trình 3 bước mỗi ngày để bạn không bao giờ bị ngợp.',
    sections: [
      {
        heading: 'Ascend OS là gì (nói ngắn gọn dễ hiểu)?',
        paragraphs: [
          'Ascend OS là một hệ thống game hóa cuộc sống thật của bạn — kết hợp cơ chế kỷ luật & quản trị tài nguyên hữu hạn của game Cổ Tiên Lộ với trọn bộ kế hoạch 12 chương phát triển Trạm IELTS (từ 20 triệu lên 60 triệu+/tháng).',
          'Mục tiêu duy nhất của web này: giúp mỗi sáng mở mắt ra bạn biết CHÍNH XÁC việc quan trọng nhất cần làm ngay, không phải đọc lại file Google Doc dài 5.000 dòng và không bị bỏ ngang giữa chừng.',
        ],
      },
      {
        heading: '4 Khu Vực Chính (Menu bên trái)',
        table: {
          headers: ['Nút Menu', 'Dùng khi nào?', 'Bên trong có gì?'],
          rows: [
            ['🏠 Hôm nay', 'Mở mỗi sáng & cuối ngày', 'Khung "Nhiệm vụ tiếp theo" tự dẫn đường, Bản đồ 5 Trạm, 4 bước Open To Goal, Bộ đếm ca dạy & Bảng 100 Ô Xúc Xắc.'],
            ['🎯 Hệ thống', 'Khi muốn nâng cấp hoặc sửa mục tiêu', '4 ô lớn: 5 Tier & Đột phá · Loadout 4 Vai (Nuôi Cổ) · Hộ Cụ 4 Ô · Danh sách Học viên & Gia viên.'],
            ['📚 Kho chiêu', 'Khi cần gửi tin nhắn Zalo, quay video, ngồi Meet', '8 Sát Chiêu copy sạch từng mẫu · 40 Ý tưởng Content · 10 Lời Từ Chối · Bảng giá & 10 Case study · 137 Checklist 12 chương.'],
            ['📊 Hạng & Tiền', 'Mỗi sáng Thứ Hai (15 phút) & khi muốn đua hạng', 'Bảng xếp hạng Thị trường VN · Lôi Đài Bóng · Cây chẩn đoán 6 điểm nghẽn · 3 Ví tiền · Cài đặt & Sao lưu JSON.'],
          ],
        },
      },
      {
        heading: '1 Ngày Chuẩn Với Ascend OS (Chỉ 3 lần bấm)',
        bullets: [
          '09:00 – 10:30 (T2–T7): Mở tab 🏠 Hôm nay → làm theo đúng khung xanh "Nhiệm vụ tiếp theo" (đã gắn sẵn nút xem mẫu tin nhắn của bước đó) → tích xong đủ 100 điểm.',
          'Cuối ngày sau khi dạy xong: Bấm dấu + ở mục Ca dạy hôm nay (giữ tối đa ≤ 4 ca/ngày để không kiệt sức).',
          'Tối Chủ nhật (19:30) & Sáng Thứ Hai (08:45): Cập nhật Cờ Xanh/Vàng/Đỏ cho học viên, gửi Báo cáo CN, rồi sáng Thứ Hai nhập 6 con số vào tab 📊 Hạng & Tiền → Chẩn Đoán để web tự chỉ ra đúng 1 lỗi cần sửa tuần tới.',
        ],
        tip: 'Mẹo: Bất kỳ chữ nào có gạch chân chấm xanh kèm dấu (?) trong game đều có thể RÊ CHUỘT (hoặc chạm trên điện thoại) để đọc giải thích nhanh tại chỗ!',
      },
    ],
  },
  {
    slug: 'open-to-goal',
    emoji: '🔥',
    category: 'Cơ bản',
    title: '2. Open To Goal (100đ), 100 Ô Xúc Xắc & Lệ Ngày',
    summary:
      'Tại sao phải khóa cứng 90 phút sáng 09:00–10:30 và cơ chế 100 điểm hành động mỗi ngày.',
    sections: [
      {
        heading: 'Open To Goal là gì?',
        paragraphs: [
          'Open To Goal (làm tới khi xong mục tiêu ngày mới nghỉ) là quy tắc từ $100M Leads: Marketing là trò chơi khối lượng (Inputs → Outputs). Làm đúng cách nhưng làm quá ít (nhắn 5 tin, đăng 2 bài rồi bỏ) thì 100% vẫn thất bại.',
          'Khung giờ 09:00–10:30 sáng (T2–T7) được khóa cứng tuyệt đối — không xếp ca dạy vào khung này. Chưa tích đủ 100 điểm thì chưa mở việc phụ hay giải trí.',
        ],
        table: {
          headers: ['Khối việc', 'Thời lượng', 'Điểm', 'Tự động nuôi Module nào?'],
          rows: [
            ['1. Warm Outreach & Follow-Up Zalo', '25 phút', '+20đ', 'Warm Outreach & Follow-Up'],
            ['2. Cold Sniper 15 Hội Nhóm (5 cmt + 8–10 DM)', '30 phút', '+30đ', 'Cold Sniper Outreach'],
            ['3. Content / Video / Đăng bài 19h30 + Rep cmt', '30 phút', '+30đ', 'Content & Camera Engine'],
            ['4. Affiliates (3–5 đối tác) hoặc CSKH Fast Win', '15 phút', '+20đ', 'Affiliates & Competitor Intel'],
          ],
        },
      },
      {
        heading: '100 Ô Xúc Xắc là gì?',
        paragraphs: [
          'Là bảng đếm 100 ngày chiến dịch từ 20 triệu lên 60 triệu/tháng (chia 4 chặng: Ngày 1–14 Bệ phóng · 15–45 Cỗ máy 0đ · 46–75 Affiliates & Referral · 76–100 Tối ưu 60tr+).',
          'Mỗi ngày đạt đủ 100 điểm Open To Goal, 1 ô tự động tô xanh (bạn cũng có thể bấm mở popup để tích tay). Luật bất di bất dịch: Không bao giờ để trống 2 ngày liên tiếp.',
        ],
      },
      {
        heading: 'Lệ Ngày (Day Theme) hoạt động thế nào?',
        paragraphs: [
          'Lấy cảm hứng từ Lệ Ngày của Cổ Tiên Lộ — mỗi thứ trong tuần có 1 trọng tâm ưu tiên (+25% XP) để bạn làm sâu từng mảng thay vì cái gì cũng đụng nửa vời:',
        ],
        bullets: [
          'Thứ Hai: Soi bệnh 6 điểm nghẽn & chốt 1 biến số A/B Test.',
          'Thứ Ba: Bắn tỉa sâu 15 hội nhóm Phụ huynh & Sinh viên (Cold Sniper).',
          'Thứ Tư: Xuất bản Case Study thật & hậu trường Web Step-Lock LMS.',
          'Thứ Năm: Dọn đường ống bằng Tin nhắn 9 chữ & Follow-up 7 ngày.',
          'Thứ Sáu: Tập trung chốt Google Meet & Rollover lên Chặng 12 tuần.',
          'Thứ Bảy: Mời đối tác Affiliates & bảo trì/nâng cấp Hộ Cụ 4 ô.',
          'Chủ Nhật: Sáng nghỉ ngơi (bật Bế Quan) → 14h Batch Quay Video 120p → 19h30 Báo cáo Đèn Giao Thông 100% phụ huynh.',
        ],
      },
    ],
  },
  {
    slug: 'tai-khieu-be-quan',
    emoji: '🛡️',
    category: 'Cơ bản',
    title: '3. Tải Khiếu (≤ 4 Ca/Ngày) & Chế Độ Bế Quan',
    summary:
      'Hai cơ chế bảo vệ sức khỏe và chống burnout dành riêng cho người vừa học Đại học vừa dạy IELTS.',
    sections: [
      {
        heading: 'Tải Khiếu là gì?',
        paragraphs: [
          'Trong Cổ Tiên Lộ, không khiếu mỗi ngày chỉ chịu được một lượng tu vi tối ưu; ép quá thì hại thân. Trong Ascend OS, Tải Khiếu là trần số ca dạy trực tiếp tối ưu mỗi ngày (mặc định: 4 ca = 8 tiếng).',
          'Ở mức 2,5–3 ca/ngày (nhờ dạy nhóm 2–4 bạn hoặc 1-1 song song), bạn đã dễ dàng chạm 60–80 triệu/tháng mà vẫn còn dư sức quay video, tư vấn phụ huynh và học Đại học.',
          'Nếu bạn bấm log vượt quá 4 ca/ngày, web sẽ hiện cảnh báo Đỏ nhắc bạn dừng nhận thêm giờ và chuyển sang tối ưu giá/nhóm thay vì bán sức.',
        ],
      },
      {
        heading: 'Chế Độ Bế Quan (Nút tạm nghỉ an toàn)',
        paragraphs: [
          'Đời thực chắc chắn có lúc bạn nghỉ sáng Chủ nhật, bận tuần thi Đại học, về quê hoặc bị ốm. Nếu game cứ trừ điểm/cho Module chết đói những lúc đó thì cực kỳ vô lý và dễ gây nản.',
          'Khi bấm nút "Bật Bế Quan" (ở Cột phải), đồng hồ Suy Hao của TẤT CẢ Module lập tức đóng băng đứng yên. Khi bạn quay lại và tắt Bế Quan, đồng hồ bắt đầu đếm lại êm ái từ thời điểm đó.',
        ],
      },
    ],
  },
  {
    slug: 'five-tiers',
    emoji: '🗺️',
    category: 'Cốt lõi Game',
    title: '4. Hành Trình 5 Tier (5 Trạm) & Cơ Chế Đột Phá',
    summary:
      'Ý nghĩa từng Tier từ 20tr → 150tr+/tháng, bảng XP chuẩn và vì sao game khóa tính năng nâng cao.',
    sections: [
      {
        heading: 'Tại sao phải chia 5 Tier và Khóa tính năng?',
        paragraphs: [
          'Lỗi chết người của đa số người tự kinh doanh là chưa chốt xong tệp ấm đã đòi chạy Facebook Ads, chưa có quy trình chuẩn đã đòi thuê nhân sự. Ascend OS áp dụng cơ chế "Khóa theo Chuyển" của Cổ Tiên Lộ & 7 Cấp Độ Hormozi: ở Tier nào chỉ tập trung 100% hỏa lực vào đúng việc của Tier đó.',
          'Toàn bộ 5 Tier đều CHỈNH SỬA ĐƯỢC (Editable): bạn có thể tự sửa mốc doanh thu, tự thêm hoặc xóa nguyên liệu đột phá trong tab 🎯 Hệ thống → 5 Tier & Đột phá.',
        ],
        table: {
          headers: ['Tier', 'Tên Trạm', 'Mốc Earned / tháng', 'Ô Loadout (Active/Pass/Sup)', 'Trọng tâm chính'],
          rows: [
            ['Tier 1', 'Solo Operator (Bạn đang ở Đỉnh)', '0 → 20tr', '4 / 1 / 1', 'Xây bệ phóng (Landing page, 6 ảnh Proof, Test 10p), Báo cáo CN & chốt 3 HV độc lập không qua mẹ.'],
            ['Tier 2', '0đ Machine Builder', '20tr → 45tr', '5 / 2 / 2', 'Open To Goal 100đ, 10 Video đầu tiên, Video YT 10p, Cold Sniper 15 Group, Money Model Hybrid 1,19tr.'],
            ['Tier 3', 'Leverage & Referral Engine', '45tr → 65tr+', '6 / 3 / 2', '30 Đối tác Affiliates, Chiến dịch Referral 14 ngày, Bảo hành Pha 2, Waitlist 350k, chuẩn bị tuyển Trợ lý 3D.'],
            ['Tier 4', 'Paid Scale & Team', '65tr → 120tr+', '7 / 4 / 3', 'Chạy Facebook Ads từ 3 Video Organic thắng đậm + Tuyển Trợ lý & Trợ giảng bằng quy trình 3D.'],
            ['Tier 5', 'Multi-System Ecosystem', '150tr+', '8 / 5 / 3', 'Nhân bản Step-Lock LMS sang SaaS/EdTech hoặc mở ngách kinh doanh thứ 2.'],
          ],
        },
      },
      {
        heading: 'Lên Tiểu Giai vs. Đột Phá Tier Mới',
        bullets: [
          'Mỗi Tier có 4 Tiểu Giai: Sơ (1/4) → Trung (2/4) → Cao (3/4) → Đỉnh Phong (4/4). Làm việc hằng ngày cộng Execution XP sẽ tự lên Tiểu Giai và thưởng +2 Điểm Tiềm Năng.',
          'Muốn vượt từ Tier 1 lên Tier 2 (hoặc Tier cao hơn), bạn cần tick xong danh sách Nguyên Liệu Đột Phá + đạt Thử Thách Kỹ Năng thật, sau đó bấm nút "Đột Phá" (được +5 Điểm Tiềm Năng và tự động mở khóa các Module mới). Nếu bạn đã đạt ngoài thực tế sớm hơn, luôn có nút Override để mở khóa thủ công.',
        ],
      },
    ],
  },
  {
    slug: 'loadout-decay',
    emoji: '🧬',
    category: 'Cốt lõi Game',
    title: '5. Loadout 4 Vai, Bản Mệnh Cổ & Cơ Chế Suy Hao (Nuôi Cổ)',
    summary:
      'Giải thích cách tính Độ No (%), Khiếu Trọng Thương, nâng Sao (★) và cách Cứu Module khi bị Tự Phong.',
    sections: [
      {
        heading: 'Loadout 4 Vai là gì?',
        paragraphs: [
          'Công việc xây hệ thống Trạm IELTS gồm 10 động cơ (Module), chia thành 4 vai để bạn không bị lệch build (mỗi vai chiếm tối đa 50% ô hoạt động):',
        ],
        bullets: [
          '💎 Core (Bản Mệnh Cổ): Step-Lock Delivery & Retention — Chất lượng dạy & Báo cáo Chủ nhật. Đây là gốc sống còn.',
          '⚔️ Offense (Công): Warm Outreach, Content & Camera, Chốt Meet 30p, Cold Sniper — Tạo ra leads và tiền mới.',
          '🛡️ Defense (Thủ): Lịch 3 Màu (bảo vệ 09:00–10:30) & Quỹ Dự Trữ Học Phí Chưa Dạy — Chống burnout và chống vỡ dòng tiền.',
          '🔍 Intel (Trinh sát): Phiên Soi Bệnh Thứ Hai & Radar Affiliates/Đối thủ — Đo số liệu, không làm mù.',
          '💚 Recovery (Trị / Rèn thân): Thể chất, giấc ngủ, nghỉ sáng CN — Giữ pin đường dài.',
        ],
      },
      {
        heading: 'Cơ chế Suy Hao (Độ No 0%–100%) tính như thế nào?',
        paragraphs: [
          'Mỗi Module có 1 chu kỳ ăn tính theo giờ thực (ví dụ Warm Outreach là 48 giờ, Báo cáo Chủ nhật là 168 giờ = 7 ngày). Nếu bạn bỏ bê đúng 1 chu kỳ, Độ No sẽ tụt ~65%:',
        ],
        table: {
          headers: ['Mức Độ No', 'Trạng thái', 'Hiệu lực', 'Ý nghĩa thực tế'],
          rows: [
            ['60% – 100%', 'No (Thriving)', '100%', 'Hệ thống đang chạy mượt, cộng đủ XP và uy lực Sát Chiêu tối đa.'],
            ['20% – 59%', 'Đói (Hungry)', '70%', 'Cảnh báo vàng ở Cột phải nhắc bạn quay lại duy trì kênh này ngay.'],
            ['1% – 19%', 'Kiệt sức', '30%', 'Kênh đang nguội lạnh, dễ bị đứt mạch khách hàng (bẫy No dồn đói góp).'],
            ['0%', 'Tự phong (Sealed)', '0%', 'Module tạm ngưng. Không mất vĩnh viễn! Làm đúng bài tập hồi sinh rồi bấm "Cứu Module" là sống lại ở 70%.'],
          ],
        },
      },
      {
        heading: 'Luật Khiếu Trọng Thương (Bản Mệnh Cổ) & Nâng Sao ★',
        bullets: [
          'Nếu Bản Mệnh Cổ (Step-Lock Delivery & Retention) tụt xuống dưới 20% (bỏ bê học viên, không gửi báo cáo CN), toàn hệ thống dính phạt Khiếu Trọng Thương (-30% toàn bộ XP) cho tới khi bạn chăm lại học viên.',
          'Mỗi khi bạn làm chủ 1 kỹ năng tốt hơn ngoài đời (ví dụ đã vượt qua 10 video hoặc tỷ lệ chốt Meet tăng rõ), bấm nút ★+ để nâng Sao (tối đa 5★). Mỗi Sao cộng +2% uy lực cho các Sát Chiêu dùng Module đó.',
        ],
      },
    ],
  },
  {
    slug: 'gear-four-symbols',
    emoji: '⚙️',
    category: 'Cốt lõi Game',
    title: '6. Hộ Cụ 4 Ô, Độ Bền & Bộ Đá Tứ Tượng Tề Tụ',
    summary:
      'Hiểu đúng 4 bộ công cụ hạ tầng của Trạm IELTS, tại sao Landing Page cũ đang báo động 45% độ bền.',
    sections: [
      {
        heading: '4 Ô Hộ Cụ (Trang Bị Hạ Tầng) là gì?',
        paragraphs: [
          'Trong game, trang bị tốt giúp bạn đánh nhẹ nhàng mà vẫn mạnh. Ngoài đời, Hộ Cụ chính là 4 bộ công cụ giúp 1 mình bạn làm việc bằng 3 người:',
        ],
        table: {
          headers: ['Ô Hộ Cụ', 'Hạ tầng Trạm IELTS', 'Đá Tứ Tượng gắn kèm'],
          rows: [
            ['Armor (Áo)', 'Web Step-Lock LMS & AI Backend', 'Thanh Long (Capacity Core — tăng sức chứa HV)'],
            ['Gloves (Bao tay)', 'Góc quay + Mic/Đèn + CapCut Master Template', 'Bạch Hổ (Output Core — tăng tốc sản xuất video)'],
            ['Boots (Giày)', 'Google Calendar 3 Màu + Phím tắt Zalo + Tracker', 'Huyền Vũ (Shield Core — giảm quên & burnout)'],
            ['Accessory (Bội sức)', 'Landing Page 8 Block + Bức tường 10 Proof', 'Chu Tước (Conversion Core — tăng tỷ lệ điền Form)'],
          ],
        },
      },
      {
        heading: 'Độ Bền (<50%), Lên Cấp & Tứ Tượng Tề Tụ',
        bullets: [
          'Độ bền 0–100%: Lúc khởi tạo, ô Landing Page đang ở 45% (báo đỏ giảm 30% hiệu lực) vì trang Google Sites cũ làm mất uy tín với phụ huynh. Khi bạn dựng xong Landing Page 8 Block mới, bấm nút "Sửa 100%" + "Lên cấp"!',
          'Cường hóa (Lên cấp +1..+10): Không bao giờ vỡ đồ hay tụt cấp — mỗi lần hoàn thành 1 mốc nâng cấp ngoài đời (tick trong danh sách mốc của từng món), bấm "Lên cấp" để đổi Phẩm chất (Common → Uncommon → Rare → Epic → Legendary → Mythic).',
          'Tứ Tượng Tề Tụ: Khi cả 4 ô Hộ Cụ đều có Đá ≥ Lv.3 VÀ Độ bền ≥ 50%, kích hoạt thưởng ẩn toàn hệ thống (+2% Sức chứa, +1% Tổng sản lượng).',
        ],
      },
    ],
  },
  {
    slug: 'potential-attributes',
    emoji: '⚡',
    category: 'Cốt lõi Game',
    title: '7. 4 Chỉ Số Tiềm Năng & Quy Luật Giảm Dần',
    summary:
      'Cách phân bổ điểm nhận được khi lên tiểu giai/Tier theo đúng công thức Cổ Tiên Lộ.',
    sections: [
      {
        heading: 'Ý nghĩa 4 chỉ số',
        bullets: [
          'Vitality (Căn cốt — Sức bền): Khả năng cân bằng lịch học Đại học + dạy học nhiều tháng liền mà không tụt sức.',
          'Execution (Lực — Thực thi): Tốc độ làm xong việc, năng lượng lúc giảng bài và sức thuyết phục khi chốt đơn.',
          'Focus (Thần thức — Tập trung): Khả năng giữ trọn 90 phút Deep Work buổi sáng không mở tab linh tinh.',
          'Agility (Thân pháp — Linh hoạt): Tốc độ trả lời Lead mới trong <15 phút và tốc độ xoay chuyển A/B test.',
        ],
      },
      {
        heading: 'Công thức Giảm Dần (Diminishing Returns)',
        paragraphs: [
          'Trích nguyên bản từ hệ thống điểm tiềm năng của Cổ Tiên Lộ: càng dồn nhiều vào 1 chỉ số, mỗi điểm cộng thêm càng cho ít % hơn — khuyến khích bạn nâng đều cả 4 trụ:',
        ],
        table: {
          headers: ['Khoảng điểm', 'Hiệu lực mỗi điểm', 'Gợi ý phân bổ'],
          rows: [
            ['Điểm 1 → 35', '+1,5% / điểm', 'Vùng vàng: ưu tiên nâng đều cả 4 chỉ số chạm mốc 35 trước.'],
            ['Điểm 36 → 75', '+1,0% / điểm', 'Vùng chuyên sâu: dồn thêm vào Execution & Focus.'],
            ['Từ điểm 76 trở lên', '+0,6% / điểm', 'Vùng đỉnh cao (Tier 4–5).'],
          ],
        },
      },
    ],
  },
  {
    slug: 'playbooks-content',
    emoji: '📚',
    category: 'Kinh doanh & Tiền',
    title: '8. Kho Chiêu: 8 Sát Chiêu, 40 Content & 10 Lời Từ Chối',
    summary:
      'Cách đọc sạch, copy đúng từng mẫu tin nhắn Zalo, hiểu luật Uy Lực Sát Chiêu và cày Ma Trận 40 Content.',
    sections: [
      {
        heading: 'Hộp Tin Nhắn Copy Sạch (Mới)',
        paragraphs: [
          'Mọi kịch bản dài trong 📚 Kho chiêu (8 Sát Chiêu, 10 Lời Từ Chối, 12 Câu Hook) đều được tự động tách thành 2 phần rõ ràng: phần Giải thích/Chiến thuật để bạn đọc hiểu, và các Hộp Tin Nhắn Màu Xanh riêng biệt.',
          'Bấm nút "Copy đoạn này" ở góc hộp nào sẽ CHỈ copy đúng phần chữ sạch của tin nhắn đó (không dính tiêu đề hay ký tự thừa), bạn chỉ việc dán thẳng vào Zalo, điền [Tên con] rồi gửi!',
        ],
      },
      {
        heading: 'Luật Uy Lực Sát Chiêu (Weakest-Link Rule)',
        paragraphs: [
          'Mỗi Sát Chiêu (ví dụ: 48 Giờ Vàng Onboarding hay Chiến dịch Referral) cần 2 Module nền đang khỏe. Công thức uy lực:',
          'Uy lực Sát Chiêu = Hiệu lực của Module ĐÓI NHẤT × (100% + 2% × Tổng số Sao ★ của 2 Module).',
          'Ý nghĩa đời thực: Bạn có kịch bản xin giới thiệu hay tới mấy, nhưng nếu Bản Mệnh Cổ (chất lượng dạy & báo cáo CN) đang đói (30%), thì xin giới thiệu cũng sẽ thất bại!',
        ],
      },
      {
        heading: 'Cách dùng Ma Trận 40 Content & 10 Lời Từ Chối',
        bullets: [
          '40 Content Studio: Xoay vòng mỗi tuần 1 ý ở mỗi trụ cột. Bấm vào nút trạng thái bên phải để chuyển: Chưa làm → Đang viết → Đã quay → Đã đăng ✓ (khi lên Đã đăng sẽ tự cho ăn Content Engine + cộng 60 Season XP + tăng bộ đếm Video trong Gia Viên).',
          '10 Lời Từ Chối Phụ Huynh: Mở sẵn tab này trên màn hình phụ lúc ngồi Google Meet. Phụ huynh vừa nói câu nào (ví dụ "đắt", "học online sợ không tập trung", "thầy trẻ quá"), gõ 1 từ khóa vào ô tìm kiếm là hiện ngay câu trả lời word-for-word.',
        ],
      },
    ],
  },
  {
    slug: 'finance-3-wallets',
    emoji: '💰',
    category: 'Kinh doanh & Tiền',
    title: '9. 3 Ví Tài Chính, Bảng Giá 300k/250k & Gia Viên',
    summary:
      'Tại sao phải tách Cash Collected, Earned Revenue và Unearned Vault — bài học sống còn từ $100M Money Models.',
    sections: [
      {
        heading: 'Phân biệt 3 Ví Tiền (Rất quan trọng khi bán Chặng 12 tuần!)',
        table: {
          headers: ['Tên Ví', 'Định nghĩa đơn giản', 'Quy tắc sử dụng'],
          rows: [
            ['Cash Collected (Tiền mặt thu vào)', 'Tổng tiền chuyển khoản vào tài khoản tháng này (gồm cả tiền đóng cục 3 tháng 6,8tr / 5,6tr).', 'Dùng để biết sức mạnh dòng tiền 30 ngày (tái đầu tư Ads sau này). KHÔNG tiêu hết!'],
            ['Earned Revenue (Doanh thu thực dạy)', 'Chỉ tính đúng số buổi ĐÃ DẠY XONG trong tháng × đơn giá (300k / 250k / 1,19tr).', 'Đây mới là thu nhập thật bạn được phép rút tiêu & dùng để tính Rank trên Bảng Xếp Hạng.'],
            ['Unearned Vault (Quỹ Chưa Dạy)', '= Cash Collected − Earned Revenue (cộng dồn).', 'Chuyển ngay sang 1 tài khoản tiết kiệm riêng. Chỉ rút dần ra khi đã dạy xong từng tháng!'],
          ],
        },
      },
      {
        heading: 'Bảng Giá Chuẩn & Đòn Bẩy Chu Kỳ 4 Tuần',
        bullets: [
          'VIP 1-1 Trực tiếp (600k/ca · max 2 suất): Đóng vai trò Anchor (Neo giá) giúp gói 300k trở nên quá hời.',
          'Core 1-1 Online (300k/ca · 150k/giờ): Chu kỳ 4 tuần (8 buổi) = 2,4tr · Chặng 12 tuần (24 buổi) = 6,8tr (hoặc 7,2tr tặng 2 buổi).',
          'Nhóm Siêu Nhỏ 2–4 bạn (250k/ca): Chu kỳ 4 tuần = 2,0tr · Chặng 12 tuần = 5,6tr. Khi gom được 3–4 bạn/ca, thu nhập đạt 750k–1.000k/ca!',
          'Hybrid Step-Lock LMS (1,19tr/4 tuần · 2,99tr/12 tuần): Cứu sinh viên ít tiền bằng quyền truy cập Web LMS + 1 buổi Q&A chung tối CN.',
          'Bí mật Chu kỳ 4 tuần: 1 năm có 52 tuần = 13 chu kỳ (thay vì 12 tháng dương lịch) → tăng +8,33% doanh thu/năm miễn phí!',
        ],
      },
      {
        heading: 'LTGP:CAC & Gia Viên Tự Sinh Trưởng',
        bullets: [
          'LTGP (Lợi nhuận gộp trọn đời 1 HV): Trung bình 3tr/tháng × 95% biên lãi × 5,5 tháng = ~15,6 triệu/HV.',
          'CAC (Chi phí tìm 1 HV): Kênh 0 đồng = 0đ; kênh Affiliates/Ads ~1tr–1,5tr → Tỷ lệ LTGP:CAC đạt 10:1 đến 30:1 (chuẩn an toàn chỉ cần ≥ 3:1).',
          'Gia Viên Tự Sinh Trưởng: Khi Referral Rate (tỷ lệ khách mới từ giới thiệu) ≥ 15% và Bad Churn (nghỉ ngang) < 5%, hệ thống tự lớn lên mãi mãi.',
        ],
      },
    ],
  },
  {
    slug: 'diagnostics-6-constraints',
    emoji: '🩺',
    category: 'Kinh doanh & Tiền',
    title: '10. Phiên Thứ Hai 15 Phút & Cây Chẩn Đoán 6 Điểm Nghẽn',
    summary:
      'Cách nhìn 6 con số để biết chính xác tuần này đang gãy ở Marketing, ở Bài Test hay ở Kịch bản Chốt Meet.',
    sections: [
      {
        heading: 'Tại sao mỗi tuần CHỈ sửa ĐÚNG 1 điểm nghẽn?',
        paragraphs: [
          'Nếu phễu có 3 bước đạt 30% → 5% → 50%, tăng +5% ở mắt xích nghẽn nhất (5% → 10%) sẽ nhân đôi (2x) toàn bộ khách hàng. Còn sửa lung tung 5 thứ cùng lúc thì thắng hay thua bạn cũng không biết do đâu.',
          'Sáng Thứ Hai (08:45–09:00), mở tab 📊 Hạng & Tiền → Chẩn Đoán & Tiền, nhập 6 con số tuần vừa rồi. Hệ thống tự tô ĐỎ đúng 1 điểm nghẽn ưu tiên nhất kèm đơn thuốc sửa.',
        ],
        table: {
          headers: ['Tầng Phễu', 'Ngưỡng Chuẩn (Xanh)', 'Nếu Đỏ → Lỗi ở đâu?'],
          rows: [
            ['0. Bản Mệnh: Cờ Xanh LMS', '≥ 85%', 'Học viên bỏ bài tập → Cứu học viên trước khi tìm khách mới!'],
            ['1. Điểm Open To Goal', '≥ 550đ / tuần', 'Thiếu kỷ luật khối lượng → KHÔNG sửa web, ép làm đủ 100đ/ngày 14 ngày!'],
            ['2. Engaged Leads (Form/Test 10p)', '≥ 10 lượt / tuần', 'Hook nhạt hoặc tiêu đề Lead Magnet chưa trúng nỗi đau → Đổi Hook / Poll Zalo.'],
            ['3. Tỷ lệ Lọc Đèn Xanh/Vàng', '≥ 50%', 'Kéo sai tệp săn đồ free → Tăng 70% bài viết nhắm Phụ huynh Cấp 2–3.'],
            ['4. Tỷ lệ Hoàn thành Test', '≥ 70%', 'Test quá dài hoặc nhắn link chậm >2h → Rút test 25p, gửi link <15 phút.'],
            ['5. Tỷ lệ Vào Meet (Show-up)', '≥ 80%', 'Phụ huynh sợ bị ép sale hoặc quên lịch → Nhắn rõ "không ép mua" + nhắc trước 1h.'],
            ['6. Tỷ lệ Chốt Meet (Close)', '≥ 35%', 'Lỗi Sales/Offer → Tự nghe lại ghi âm 2 buổi Meet + tập Mini-Demo 5p & Downsell.'],
          ],
        },
      },
    ],
  },
  {
    slug: 'arena-leaderboard',
    emoji: '🏆',
    category: 'Đấu hạng & Kỹ thuật',
    title: '11. Đấu Trường, Công Thức Ascend Score & Lôi Đài Bóng',
    summary:
      'Giải thích minh bạch cách tính điểm Rank (vì sao bạn đang 348đ), 6 mốc Thị trường VN và cách đua công bằng.',
    sections: [
      {
        heading: 'Công thức Ascend Power Score (Chống cày ảo & bán sức)',
        paragraphs: [
          'Nếu chỉ chấm theo Doanh thu, người cày 14 tiếng/ngày kiếm 30tr sẽ xếp trên người làm 4 tiếng/ngày kiếm 25tr — điều đó sai với tư duy System Builder. Vì vậy điểm Rank của bạn được tính cân bằng từ 3 trục:',
        ],
        table: {
          headers: ['Thành phần', 'Trọng số', 'Cách quy đổi (tối đa ~1.000đ gốc)'],
          rows: [
            ['1. Doanh thu thực dạy (Earned/tháng)', '40%', '100 triệu/tháng = 1.000 điểm gốc (→ 400đ đóng góp). Hiện 20tr/th = 80đ.'],
            ['2. Đòn bẩy thời gian (VNĐ / giờ trực tiếp)', '30%', '500k/giờ = 1.000 điểm gốc (→ 300đ). Hiện ~196k/giờ ≈ 118đ.'],
            ['3. Kỷ luật & Sức khỏe Hệ thống', '30%', 'Gồm Điểm OTG tuần (600đ = 500) + Cờ Xanh LMS (100% = 350) + Chuỗi ngày (30 ngày = 150).'],
          ],
        },
        tip: 'Ví dụ thực tế lúc mới vào game: Bạn có 20tr/th (80đ) + ~196k/h (118đ) + Tuần 0 mới làm 240đ OTG & 0 ngày streak (~150đ) = Tổng 348đ (Bronze). Chỉ cần bạn chạy nghiêm túc 1 tuần đầu đạt 550đ OTG + 7 ngày streak là điểm nhảy vọt lên >440đ (vượt thẳng mốc Iron)!',
      },
      {
        heading: 'Thang Bậc Rank (5 Bậc Cổ Tiên Lộ)',
        bullets: [
          'Bronze (Thanh Đồng): Dưới 360 điểm',
          'Iron (Xích Thiết): 360 – 519 điểm',
          'Silver (Bạch Ngân): 520 – 679 điểm (Tương đương Solopreneur 40tr/tháng)',
          'Gold (Hoàng Kim): 680 – 849 điểm (Tương đương System Builder 60tr/tháng)',
          'Amethyst (Tử Tinh): Từ 850 điểm trở lên (Micro-Brand EdTech 120tr+/tháng)',
        ],
      },
      {
        heading: 'Lôi Đài Bóng & Sổ Đối Thủ MXH',
        bullets: [
          'Lôi Đài Bóng (Shadow Arena): Mỗi tuần bạn tự động đấu 1v1 với chỉ số của chính mình tuần trước. Thua không mất gì, thắng 4 tuần liên tiếp mở khóa danh hiệu Phá Ảnh Khách.',
          'Sổ Đối Thủ MXH (Competitor Radar): Không so thu nhập flex ảo trên Threads/FB — chỉ theo dõi chỉ số thật đo được (số bài/video mỗi tuần của 3–5 kênh IELTS cùng ngách) để đặt mục tiêu cày vượt độ đều đặn.',
        ],
      },
    ],
  },
  {
    slug: 'backup-cloud',
    emoji: '☁️',
    category: 'Đấu hạng & Kỹ thuật',
    title: '12. Sao Lưu JSON, Chế Độ Sáng/Tối & Nối Supabase Cloud',
    summary:
      'Cách giữ an toàn dữ liệu trên trình duyệt, đồng bộ PC ↔ Điện thoại và bật Public Leaderboard sau này.',
    sections: [
      {
        heading: 'Dữ liệu hiện tại đang lưu ở đâu?',
        paragraphs: [
          'Ở Phase 1, Ascend OS chạy Local-First (lưu tự động ngay trong bộ nhớ localStorage của trình duyệt bạn đang dùng). Tốc độ phản hồi tức thì, không cần đăng nhập và không tốn 1 đồng server nào.',
          'Cảnh báo nhỏ: Vì lưu trên trình duyệt, nếu bạn đổi máy tính hoặc xóa sạch dữ liệu trình duyệt thì tiến độ có thể mất. Hãy bấm "Tải Backup JSON" mỗi cuối tuần ở tab 📊 Hạng & Tiền → Cài Đặt & Sao Lưu để cất 1 bản dự phòng vào Google Drive!',
        ],
      },
      {
        heading: 'Cách chuyển dữ liệu từ PC sang Điện thoại trong 10 giây',
        bullets: [
          'Trên PC: Vào Cài Đặt & Sao Lưu → bấm "Tải Backup JSON" → gửi file đó vào Cloud của tôi trên Zalo.',
          'Trên Điện thoại: Copy nội dung file JSON → dán vào ô Khôi Phục JSON trên web → bấm "Khôi Phục JSON" là đồng bộ 100%!',
        ],
      },
      {
        heading: 'Khi nào muốn bật Public Leaderboard cho nhiều người chơi thật?',
        paragraphs: [
          'Chỉ cần tạo 1 dự án miễn phí tại supabase.com, copy sẵn đoạn SQL Schema đã đặt sẵn trong tab Cài Đặt & Sao Lưu chạy 1 lần, rồi báo mình bật nút đồng bộ Cloud tự động (Phase 2).',
        ],
      },
    ],
  },
];
