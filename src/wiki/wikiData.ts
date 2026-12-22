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
  category: 'Tổng quan & Chiến lược VN' | 'Vòng Lặp Game' | 'Sản phẩm & Nội dung' | 'Tài chính & Đo lường';
  title: string;
  summary: string;
  sections: WikiSection[];
}

export const WIKI_ARTICLES: WikiArticle[] = [
  {
    slug: 'vong-lap-ket-noi',
    emoji: '🔄',
    category: 'Tổng quan & Chiến lược VN',
    title: '1. Tổng Quan Ascend OS v2 & Vòng Lặp 4 Bánh Răng',
    summary:
      'Hiểu trọn vẹn cách 4 mảng công việc (Web LMS · Học viên/Phụ huynh · Video AutoEdit · Tài chính/Cấp độ) khớp vào nhau thành một hệ thống duy nhất.',
    sections: [
      {
        heading: 'Ascend OS v2 khác gì bản cũ?',
        paragraphs: [
          'Bản v2 bỏ lối săn khách kiểu Cold DM hàng loạt (không phù hợp với tâm lý phụ huynh Việt Nam và chính sách chống spam của Zalo/Facebook), bỏ bớt thuật ngữ tiên hiệp và tiếng Anh marketing rườm rà.',
          'Thay vào đó, hệ thống chỉ mượn các CƠ CHẾ hay nhất của game Cổ Tiên Lộ (Bảng Mạnh Lên Xanh/Vàng/Đỏ, Suy hao chống bỏ bê, Chế độ Tạm nghỉ, Nâng cấp hạ tầng theo mốc, Đột phá có điều kiện) để điều phối đúng 3 dự án thật bạn đang xây: Web dạy ielts-test12-main, công cụ dựng video TramIELTS_AutoEdit và quy trình chăm sóc học viên/phụ huynh.',
        ],
      },
      {
        heading: 'Vòng lặp Nhân – Quả 4 Bánh Răng (Mọi thứ đều nối với nhau)',
        table: {
          headers: ['Bánh răng', 'Làm gì ở đây?', 'Đầu ra chảy sang đâu?'],
          rows: [
            [
              '1. Sản Phẩm Web LMS (ielts-test12-main)',
              'Hoàn thiện Báo cáo Phụ huynh 1 chạm (parent-report.html), checklist bài tập học viên, bài Test Chẩn Đoán công khai, tốc độ tải mobile.',
              'Giảm việc hành chính khi dạy + tạo trải nghiệm minh bạch khiến phụ huynh yên tâm.',
            ],
            [
              '2. Học Viên & Phụ Huynh (Zalo + Báo cáo)',
              'Gửi link Báo cáo Lộ trình kiểu Grab mỗi tối Chủ Nhật, bám sát học viên Cờ Vàng/Đỏ trước khi họ nản.',
              'Học viên tiến bộ thật → Sinh ra Truyền miệng (phụ huynh tự giới thiệu) + Case Study điểm thật.',
            ],
            [
              '3. Video & Uy Tín (TramIELTS_AutoEdit)',
              'Lấy chính lỗi sai thật, màn hình Web LMS và Case Study để quay thô 60s → chạy AutoEdit đăng TikTok/Reels/Shorts/Facebook.',
              'Khách hàng tự kiểm chứng năng lực của bạn → tự vào làm Test / tự nhắn Zalo hỏi học (Inbound).',
            ],
            [
              '4. Doanh Thu Thực & Lên Cấp',
              'Tư vấn bằng bản đồ lộ trình thật, giữ trần ≤ 4 ca dạy/ngày, tách Quỹ Chưa Dạy, soi 6 điểm nghẽn sáng Thứ Hai.',
              'Tạo dòng tiền và dư thời gian để quay lại nâng cấp Bánh răng 1 & mở khóa Cấp độ mới.',
            ],
          ],
        },
        tip: 'Mỗi khi thấy bối rối không biết làm gì tiếp theo, chỉ cần nhìn Bảng Mạnh Lên 4 Bánh Răng ở ngay đầu tab Hôm nay: bánh răng nào đang Đỏ hoặc Vàng thì bấm thẳng vào đó xử lý trước.',
      },
    ],
  },
  {
    slug: 'chien-luoc-vn',
    emoji: '🇻🇳',
    category: 'Tổng quan & Chiến lược VN',
    title: '2. Cơ Sở Thực Tế Tại Việt Nam (Vì Sao Bỏ Cold DM Spam?)',
    summary:
      'Số liệu và chính sách nền tảng có nguồn rõ ràng giải thích vì sao Trạm IELTS chọn hướng Sản phẩm tốt + Truyền miệng + Video Inbound thay vì spam tin nhắn lạnh.',
    sections: [
      {
        heading: 'Các số liệu & quy định có nguồn kiểm chứng',
        bullets: [
          'Truyền miệng là kênh tin cậy số 1 tại VN: Theo báo cáo Global Trust in Advertising của Nielsen, 89% người tiêu dùng Việt Nam (88% Đông Nam Á) tin tưởng nhất vào lời giới thiệu từ người quen — cao hơn mọi hình thức quảng cáo.',
          'Phân hóa nền tảng theo thế hệ tại VN: Theo DataReportal (Digital 2025/2026: Vietnam ~79 triệu tài khoản MXH) và Decision Lab (The Connected Consumer Q2–Q4 2025), thế hệ Gen X & Gen Y (tệp phụ huynh cấp 2–3) ưu tiên Facebook và Zalo (Zalo ~78,3 triệu MAU), trong khi Gen Z (học sinh cấp 3/sinh viên) tập trung mạnh ở TikTok (~76,1 triệu ad reach 18+) và YouTube.',
          'Rào cản kỹ thuật chống spam của Zalo & Meta: Tài khoản Zalo cá nhân miễn phí bị giới hạn số hội thoại trả lời người lạ mỗi tháng (mốc phổ biến ~40 hội thoại/tháng) và nhiều người bật chặn tin nhắn người lạ. Facebook Messenger lọc tin nhắn từ người chưa kết nối vào mục Tin nhắn đang chờ và dễ khóa tài khoản nếu gửi mẫu giống nhau hàng loạt.',
          'Hiệu suất Outbound vs. Inbound (benchmark quốc tế từ Woodpecker & HubSpot): Tin nhắn/email lạnh đại trà thường chỉ đạt 2–5% phản hồi và <0,5–1% chốt đơn trên tổng lượng gửi; trong khi lead Inbound (khách tự tìm đến sau khi xem nội dung) có tỷ lệ chốt cao gấp 2–3 lần vì đã có sẵn nhu cầu.',
        ],
      },
      {
        heading: 'Cảnh giác 2 thái cực sai lầm',
        bullets: [
          'Thái cực 1 (Spam mù): Nhắn tin chào hàng cho người không hỏi → tốn sức, dễ khóa nick, làm mất vị thế giáo viên chất lượng cao (300k/ca).',
          'Thái cực 2 (Chỉ ngồi code web chờ khách): Video & thương hiệu cá nhân cần 1–3 tháng mới tích đủ đà. Vì vậy ở Cấp 1–2, bên cạnh nâng Web & quay Video, vẫn giữ 2 nguồn chủ động văn minh: (1) kích hoạt tệp ấm & phụ huynh đang hài lòng, (2) trả lời có tâm các bài phụ huynh chủ động đăng hỏi trong hội nhóm (tuyệt đối không tự ý DM chào hàng).',
        ],
      },
    ],
  },
  {
    slug: 'nhip-hang-ngay',
    emoji: '🔥',
    category: 'Vòng Lặp Game',
    title: '3. Mục Tiêu 100 Điểm/Ngày, Chuỗi 100 Ngày & Trọng Tâm Tuần',
    summary:
      'Giải thích chi tiết 4 đầu việc mỗi sáng 09:00–10:30 và cách chúng nuôi toàn bộ hệ thống.',
    sections: [
      {
        heading: '4 khối việc cân bằng (100 điểm/ngày)',
        table: {
          headers: ['Khối việc', 'Thời lượng', 'Điểm', 'Nuôi Động cơ nào?'],
          rows: [
            ['1. Nâng cấp Web LMS / AutoEdit', '30 phút', '+30đ', 'Xây & Nâng Cấp Web LMS'],
            ['2. Quay Video / AutoEdit / Nội dung', '30 phút', '+30đ', 'Dây Chuyền Video AI'],
            ['3. Chăm HV, Báo cáo PH & Tệp ấm Zalo', '20 phút', '+25đ', 'Truyền Miệng & Chăm Sóc Zalo'],
            ['4. Hỗ trợ cộng đồng có nhu cầu (không spam)', '10 phút', '+15đ', 'Hỗ Trợ Cộng Đồng Có Nhu Cầu'],
          ],
        },
      },
      {
        heading: 'Chuyện gì xảy ra khi bạn bấm hoàn thành?',
        bullets: [
          'Hệ thống tự cộng XP tiến độ cho Cấp hiện tại (đầy thanh XP + đủ hạng mục thật mới mở nút Lên Cấp).',
          'Động cơ tương ứng được nạp đầy lại 100% nhịp (không bị tụt sang Vàng/Đỏ).',
          'Đủ 100 điểm trong ngày sẽ tự động tô xanh 1 ô trong bảng Chuỗi 100 Ngày.',
        ],
      },
    ],
  },
  {
    slug: 'gioi-han-va-tam-nghi',
    emoji: '🛡️',
    category: 'Vòng Lặp Game',
    title: '4. Giới Hạn Ca Dạy (≤ 4 Ca/Ngày) & Chế Độ Tạm Nghỉ',
    summary:
      'Hai cơ chế bảo vệ sức khỏe và giúp bạn nghỉ ngơi an toàn mà không gãy chuỗi.',
    sections: [
      {
        heading: 'Giới hạn ca dạy (≤ 4 ca/ngày)',
        paragraphs: [
          'Mượn ý tưởng từ giới hạn tu luyện mỗi ngày trong game: dạy quá 4 ca (8 giờ) mỗi ngày sẽ rút sạch năng lượng khiến bạn không còn sức nâng cấp Web LMS, quay video hay giữ chất lượng giảng dạy.',
          'Nếu bạn bấm cộng quá 4 ca trong ngày, hệ thống bật cảnh báo đỏ để nhắc chuyển dần sang lớp nhóm 2–4 bạn hoặc gói tự học Hybrid LMS thay vì bán thêm giờ.',
        ],
      },
      {
        heading: 'Chế độ Tạm nghỉ (Đóng băng suy hao)',
        paragraphs: [
          'Dùng vào sáng Chủ Nhật, tuần thi Đại học hoặc khi bị ốm. Khi bật nút Tạm nghỉ ở cột phải, toàn bộ đồng hồ tụt nhịp của các Động cơ sẽ đứng yên hoàn toàn. Khi tắt đi quay lại làm việc, hệ thống đặt lại mốc thời gian sạch để bạn không bị phạt oan.',
        ],
      },
    ],
  },
  {
    slug: 'lo-trinh-5-cap',
    emoji: '🗺️',
    category: 'Vòng Lặp Game',
    title: '5. Lộ Trình 5 Cấp & 4 Năng Lực Nền',
    summary:
      'Biết rõ mình đang ở giai đoạn nào, cần hoàn thành đúng những việc gì mới được bước sang giai đoạn kế tiếp.',
    sections: [
      {
        heading: 'Tại sao phải chia 5 Cấp và khóa tính năng nâng cao?',
        paragraphs: [
          'Sai lầm phổ biến nhất của người làm giáo dục một mình là cố làm mọi thứ cùng lúc (chưa chốt xong báo cáo phụ huynh đã đòi chạy Facebook Ads hay thuê người). Chia 5 Cấp buộc bạn hoàn thành chắc từng nền móng:',
        ],
        bullets: [
          'Cấp 1 (20→28tr): Hoàn thiện Báo cáo Phụ huynh 1 chạm trên Web LMS + 5 video AutoEdit đầu tiên + làm sạch bằng chứng.',
          'Cấp 2 (28→45tr): Mở Bài Test Chẩn Đoán công khai trên Web làm phễu tự động + tối ưu tốc độ web + ≥ 20 video.',
          'Cấp 3 (45→65tr): Bật hệ thống Truyền miệng, đối tác cùng tệp và tăng tỷ trọng lớp nhóm 2–4 bạn.',
          'Cấp 4 (65→120tr): Tuyển Trợ lý/Trợ giảng gánh vận hành + chỉ chạy Ads cho các video organic đã chứng minh ra khách.',
          'Cấp 5 (150tr+): Đóng gói nền tảng LMS thành hệ sinh thái độc lập khỏi giờ dạy cá nhân.',
        ],
      },
    ],
  },
  {
    slug: 'dong-co-va-suy-hao',
    emoji: '⚙️',
    category: 'Vòng Lặp Game',
    title: '6. Động Cơ Hệ Thống & Cơ Chế Giữ Nhịp (Chống Bỏ Bê)',
    summary:
      'Quản lý các công việc định kỳ theo chu kỳ giờ thực tế — động cơ nào bị bỏ quên sẽ tụt % để báo bạn kịp kéo lại.',
    sections: [
      {
        heading: '4 mức trạng thái của mỗi Động cơ',
        bullets: [
          '60–100% (Ổn định — Xanh): Hoạt động 100% hiệu quả.',
          '20–59% (Đang nguội — Vàng): Đã gần quá chu kỳ, hiệu quả còn 70% — nên làm 1 phiên để nạp lại.',
          '1–19% (Sắp đứt nhịp — Cam): Hiệu quả chỉ còn 30%.',
          '0% (Tạm khóa — Đỏ): Không mất tiến độ cũ; bấm "Khôi phục" sau khi bạn thực hiện lại 1 phiên làm việc thật ngoài đời.',
        ],
      },
      {
        heading: 'Ưu tiên số 1: Động Cơ Lõi (Chất lượng dạy & Báo cáo Phụ huynh)',
        paragraphs: [
          'Nếu Động cơ Lõi bị bỏ bê hoặc có học viên rơi vào Cờ Đỏ, màn hình Hôm nay sẽ đưa cảnh báo xử lý lên vị trí số 1 trước mọi việc tìm khách mới.',
        ],
      },
    ],
  },
  {
    slug: 'ha-tang-san-pham',
    emoji: '🛠️',
    category: 'Sản phẩm & Nội dung',
    title: '7. 4 Hạ Tầng Tự Động Hóa (Web LMS · AutoEdit · Zalo · Kênh Tin Cậy)',
    summary:
      'Bản đồ nâng cấp kỹ thuật bám sát thực tế 4 hệ thống bạn đang xây để giảm tối đa công sức tay chân.',
    sections: [
      {
        heading: 'Cách dùng phần 4 Hạ Tầng cho đúng',
        bullets: [
          'Hạ tầng #1 (Web LMS — ielts-test12-main): Ưu tiên cao nhất là luồng gửi parent-report.html 1 chạm cho phụ huynh, tối ưu mở trên Zalo điện thoại, checklist bài tập học viên và bài Test Chẩn Đoán công khai.',
          'Hạ tầng #2 (TramIELTS_AutoEdit): Giảm bước đóng/mở CapCut thủ công và tự sinh gợi ý Hook/Caption/CTA cho từng video.',
          'Hạ tầng #3 (Zalo & Lịch): Kết hợp extension Zalo, phím tắt mẫu tin nhắn và cảnh báo gia hạn học phí.',
          'Hạ tầng #4 (Kênh Tin Cậy & Bằng Chứng): Giữ kho bảng điểm sạch, trang Facebook cho phụ huynh Gen X/Y và kênh TikTok/Shorts cho Gen Z.',
        ],
        tip: 'Mỗi khi hoàn thành 1 mốc nâng cấp thật ngoài đời và tích vào danh sách ở phần này, hệ thống tự cộng XP lên Cấp, hồi độ bền hạ tầng và nuôi no Động cơ tương ứng!',
      },
    ],
  },
  {
    slug: 'quy-trinh-va-noi-dung',
    emoji: '📚',
    category: 'Sản phẩm & Nội dung',
    title: '8. Kho Quy Trình Copy–Paste, 40 Chủ Đề Video & Xử Lý Từ Chối',
    summary:
      'Cách tận dụng toàn bộ kịch bản có sẵn mà không cần nhớ hay lục lại tài liệu rời rạc.',
    sections: [
      {
        heading: 'Dùng Kho Quy Trình khi nào?',
        bullets: [
          'Trước khi quay video: Mở Kho 40 Chủ Đề Video chọn 1 đề tài → bấm chuyển trạng thái Đang viết → Đã quay → Đã đăng ✓ (tự cộng số video & XP).',
          'Trước khi gửi Báo cáo Chủ Nhật hoặc tư vấn Google Meet: Mở Quy Trình Thực Chiến để copy mẫu tin nhắn/cấu trúc tư vấn, hoặc mở mục 10 Câu Hỏi Phụ Huynh Hay Ngại để trả lời bình tĩnh, minh bạch.',
          'Bất kỳ quy trình nào cũng hiển thị "Độ sẵn sàng %" dựa trên khâu yếu nhất trong các Động cơ liên quan để bạn biết cần củng cố gì trước khi chạy.',
        ],
      },
    ],
  },
  {
    slug: 'tai-chinh-va-chan-doan',
    emoji: '🩺',
    category: 'Tài chính & Đo lường',
    title: '9. 3 Quỹ Tiền & Chẩn Đoán 6 Điểm Nghẽn Sáng Thứ Hai',
    summary:
      'Quản lý tiền học phí không bao giờ nhầm lẫn và tìm đúng 1 lỗi lớn nhất mỗi tuần.',
    sections: [
      {
        heading: '3 Quỹ Tiền bắt buộc phải tách',
        bullets: [
          'Tiền Đã Dạy Xong (Doanh thu thực): Tiền của đúng số buổi đã dạy xong — đây mới là tiền thực sự của bạn.',
          'Tổng Tiền Đã Thu: Toàn bộ tiền phụ huynh chuyển khoản (gồm cả gói 4 tuần / 12 tuần đóng trước).',
          'Quỹ Học Phí Chưa Dạy (Khóa): Phần chênh lệch giữa Đã Thu và Đã Dạy — giữ riêng để luôn chủ động tài chính.',
        ],
      },
      {
        heading: 'Phiên 15 phút sáng Thứ Hai',
        paragraphs: [
          'Nhập 6 con số thực tế của tuần (Điểm nhịp ngày, Lượt quan tâm/Test, Đủ điều kiện, Hoàn thành Test, Vào tư vấn, Chốt lớp + % Học viên Xanh LMS). Hệ thống tự chỉ ra ĐÚNG 1 điểm đỏ nhất cần ưu tiên sửa trong tuần tới.',
        ],
      },
    ],
  },
  {
    slug: 'dau-hang-va-thi-truong',
    emoji: '🏆',
    category: 'Tài chính & Đo lường',
    title: '10. Đấu Hạng Thị Trường VN & So Kè Tuần Trước',
    summary:
      'Giữ động lực bằng số liệu thực tế thay vì cảm giác mơ hồ.',
    sections: [
      {
        heading: 'Công thức Điểm Hệ Thống (Chống cày kiệt sức)',
        bullets: [
          '40% Doanh thu thực dạy hàng tháng (không tính tiền thu trước chưa dạy).',
          '30% Giá trị mỗi giờ dạy trực tiếp (khuyến khích dạy nhóm nhỏ, Hybrid LMS và tăng chất lượng thay vì nhận tràn lan 7–8 ca/ngày).',
          '30% Sức khỏe hệ thống (Nhịp hành động tuần + % Học viên Cờ Xanh LMS + Chuỗi ngày đều đặn).',
        ],
      },
    ],
  },
];
