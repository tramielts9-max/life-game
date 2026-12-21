# ASCEND OS — Master Game Design & Technical Architecture Specification

> [!IMPORTANT]
> **Project Workspace:** `c:\Users\ADMIN\Downloads\ascend-os` (tách biệt hoàn toàn khỏi `cotienlo-wiki`).
> **Dữ liệu đã trích xuất sẵn sàng trong `data/`:**
> - [cotienlo_engine_rules.json](file:///c:/Users/ADMIN/Downloads/ascend-os/data/cotienlo_engine_rules.json) — Toàn bộ công thức tiến cấp, tải khiếu, suy hao, hộ cụ, mùa giải, lôi đài từ `cotienlo-wiki`.
> - [playbooks_and_scripts.json](file:///c:/Users/ADMIN/Downloads/ascend-os/data/playbooks_and_scripts.json) — Trích xuất nguyên văn từ 12 Chương Trạm IELTS (137 đầu mục checklist, 40 ý tưởng content, 10 kịch bản xử lý từ chối, 12 Hook video, 8 Sát chiêu copy-paste, 6 điểm nghẽn chẩn đoán, 10 Case study thật).
> - [tram_ielts_preset.json](file:///c:/Users/ADMIN/Downloads/ascend-os/data/tram_ielts_preset.json) — Bộ Preset khởi tạo đầy đủ (100% Editable) cho Lưu phái **System Builder — Trạm IELTS** trên mốc **300k/ca (1-1)**, **250k/ca (nhóm 2–4)**, **1,19tr/4w (Hybrid)**, **600k (Anchor)**.

---

## 1. Kiến trúc tổng thể: Sự hợp nhất 3 tầng dữ liệu

**Ascend OS** không phải app to-do list thông thường. Nó là một **Hệ điều hành Game hóa Đời thực (Real-Life RPG Operating System)** dùng ngôn ngữ hiện đại, kết hợp:
1. **Bộ xương Game Engine** từ *Cổ Tiên Lộ* (kỷ luật tài nguyên hữu hạn, suy hao nếu bỏ bê, đột phá có điều kiện, bảng mạnh lên Xanh/Vàng/Đỏ, mùa giải 3 tuần, lôi đài bóng).
2. **Bộ ruột Kinh doanh Thực chiến** từ 12 Chương *Trạm IELTS* (dựa trên *\$100M Offers*, *\$100M Leads*, *\$100M Money Models*).
3. **Lớp Cạnh tranh Thực tế (Competitive Layer)** kết hợp *Public Leaderboard* + *Mốc đối thủ thị trường Việt Nam* + *Lôi đài bóng tuần*.

```mermaid
flowchart TD
    WIKI["cotienlo-wiki (Read-only Reference)"] --> ENGINE["Game Mechanics Engine (cotienlo_engine_rules.json)"]
    PLAN["Plan 12 Chương Trạm IELTS (Google Doc)"] --> PRESET["Editable Domain Preset (tram_ielts_preset.json)"]
    PLAN --> PLAYBOOK["Playbooks & Scripts Vault (playbooks_and_scripts.json)"]

    ENGINE --> APP["Ascend OS Web App (React + TS + Vite on GitHub Pages)"]
    PRESET --> APP
    PLAYBOOK --> APP

    APP <--> LOCAL["Local-First Store (IndexedDB / JSON Export-Import)"]
    APP <--> CLOUD["Supabase Cloud (Auth + Postgres + Public Leaderboard + Seasons)"]
```

---

## 2. Trục dọc: 5 Tier (5 Chuyển), Tiểu Giai & Cơ chế Đột Phá (100% Editable)

Mỗi Tier chia làm **4 Tiểu giai** (*Early / Sơ → Mid / Trung → High / Cao → Peak / Đỉnh phong*). Lên tiểu giai nhờ tích lũy **Execution XP (Tu vi)** từ hoạt động thực tế; lên **Tier mới** bắt buộc phải **Đột phá** gồm 3 điều kiện (không dùng may rủi RNG):
1. Đầy thanh XP ở mức Peak.
2. Hoàn thành đủ **Nguyên liệu Đột phá (Breakthrough Checklist)** — *người chơi được toàn quyền thêm/sửa/xóa trực tiếp trong UI*.
3. Vượt qua **Thử thách Kỹ năng (Skill Trial)** có kiểm chứng số liệu thật.

### 2.1. Bảng Công thức Tiến cấp (Trích xuất chuẩn từ `tu_luyen.md` & `luyen_hoa.md`)

| Tier | Tên (Preset Trạm IELTS) | Map Cấp độ Hormozi | Mốc Earned Revenue | Tổng XP cần (4 tiểu giai) | Ô Loadout mở (Active / Passive / Support) | Cơ chế đặc thù |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **Tier 1** | **Solo Operator** *(Vị trí khởi điểm: Peak)* | Cấp 1 → Chạm Cấp 2 | 0 → 20tr/tháng | 2.100 *(300 / 450 / 600 / 750)* | 4 / 1 / 1 *(Tổng 6)* | Đóng gói bệ phóng, khóa các tính năng nâng cao |
| **Tier 2** | **0đ Machine Builder** | Cấp 2 | 20tr → 45tr/tháng | 56.700 *(11.340 → 17.010)* | 5 / 2 / 2 *(Tổng 9)* | Cần **1 Cảm ngộ/tiểu giai** (nhận từ Rương tuần & 15p Soi bệnh T2) |
| **Tier 3** | **Leverage & Referral Engine** | Cấp 2 + Cấp 4 | 45tr → 65tr+/tháng | 81.000 *(16.200 → 24.300)* | 6 / 3 / 2 *(Tổng 11)* | Mở Affiliates, Referral 14 ngày, Bảo hành Pha 2, Chuẩn bị 3D |
| **Tier 4** | **Paid Scale & Team** | Cấp 3 + Cấp 5 | 65tr → 120tr+/tháng | 268.000 *(49k → 85k)* | 7 / 4 / 3 *(Tổng 14)* | Mở Facebook Ads (CFA) + Trợ lý/Trợ giảng 3D |
| **Tier 5** | **Multi-System Ecosystem** | Cấp 6 – 7 | 150tr+/tháng | 1.300.000 *(220k → 430k)* | 8 / 5 / 3 *(Tổng 16)* | Nhân bản sang ngách mới / SaaS EdTech |

### 2.2. Nguyên tắc "Khóa theo Tier" chống ôm đồm (Feature Gating)

Một trong những lỗi lớn nhất của bản Plan 12 chương là mở cùng lúc quá nhiều đầu việc cho 1 người. Ascend OS khóa cứng các tính năng chưa tới tầm (vẫn cho xem trước bảng *Chuẩn bị đột phá*, và có nút *"Override / Tùy chỉnh"* nếu bạn chủ động muốn mở sớm):

* **Tier 1 (Chặng 1 — 14 ngày):** Chỉ mở *Proof Vault*, *Landing Page + Form 8 câu + Test 10p*, *Báo cáo Đèn Giao Thông CN*, *Warm Outreach 5 mỏ*. **Đột phá lên Tier 2:** Xong 8 nguyên liệu chuẩn bị + Chốt **3 HV mới độc lập không qua mẹ** + Earned Revenue ≥ 28tr/tháng.
* **Tier 2 (Chặng 2 — Ngày 15→45):** Mở *Open To Goal 100đ*, *Cold Sniper 15 Group*, *Batch Video 120p + Chuỗi 10 Video*, *Video YouTube 10p*, *Money Model Giai đoạn 2 (Anchor 600k + Chặng 12w 6,8tr/5,6tr + Hybrid 1,19tr)*, *Cây Chẩn Đoán 6 Điểm Nghẽn + Test Log*. **Đột phá lên Tier 3:** Earned Revenue ≥ 45tr/tháng + Close Rate Meet ≥ 35% + ≥ 10 Video + Cờ Xanh LMS ≥ 85%.
* **Tier 3 (Chặng 3–4 — Ngày 46→100):** Mở *Hit List 30 Affiliates*, *Chiến dịch Referral 14 ngày*, *Cam kết Step-Lock Pha 2*, *Waitlist / Test giá 350k*, *Chỉ số chuyển hóa Nhóm 2–4 bạn*, *Checklist 3D tuyển Nhân sự #1*. **Đột phá lên Tier 4:** Earned Revenue ≥ 60tr/tháng bền vững 2 tháng + Referral ≥ 15% (Bad Churn < 5%) + Xong SOP 3D.
* **Tier 4:** Mở *Facebook Ads Client-Financed Acquisition* (chỉ bật khi có 3 Video Organic thắng đậm) + *Quản trị Trợ lý Part-time & Trợ giảng*.

---

## 3. Trục ngang: Lưu Phái, Loadout 4 Vai, Suy Hao (Decay) & Sát Chiêu

### 3.1. Hệ thống Lưu Phái (Main Track & Sub-Tracks — từ `luu-phai.md`)
* **Main Track (Lưu phái chính):** *System Builder — IELTS Education* (cày lên đủ 5 bậc: Novice 0 → Specialist 5.000 → Master 30.000 → Principal 100.000 → Grandmaster 200.000 XP; thưởng hiệu suất từ +8% đến +24%).
* **Sub-Tracks (Lưu phái phụ):** *EdTech/LMS Engineering*, *Direct Response Marketing*, *Physical Conditioning* (tối đa lên bậc Specialist +8%, đổi Main Track sau này **giữ nguyên 100% XP cũ**).
* **Luật Cân Bằng Vai (Role Cap Rule từ `bat-dau.md`):** Mỗi vai (*Offense / Defense / Recovery / Intel*) chỉ được chiếm **tối đa 50% số ô Active** → chặn triệt để tình trạng chỉ cày Marketing/Dạy mà bỏ sạch Quản trị dòng tiền hay Sức khỏe.

### 3.2. Bộ Loadout 10 Module & Cơ chế Nuôi Dưỡng / Suy Hao (từ `nuoi_co.md`)

Mỗi Module có thanh **Satiety (Độ No: 0–100%)** tụt dần theo chu kỳ giờ thực (`feed_cadence_hours`) nếu bạn bỏ bê — chữa triệt để **bẫy "No dồn đói góp"** của Chương 11:
* **60–100% (No / Thriving):** Hiệu suất 100%.
* **20–59% (Đói / Hungry):** Hiệu suất giảm còn 70%, hiện cảnh báo vàng.
* **1–19% (Kiệt sức / Exhausted):** Hiệu suất còn 30%, hiện cảnh báo đỏ.
* **0% (Tự phong / Sealed):** Tạm vô hiệu (không mất vĩnh viễn — làm đúng *Rescue Protocol* để hồi sinh).
* **Luật Core Pillar (Bản mệnh cổ):** Nếu `Step-Lock Delivery & Retention` tụt về 0% (hoặc Cờ Xanh LMS < 65% / Bad Churn > 10%) → trạng thái **Hệ thống Trọng thương (-30% toàn bộ XP và tạm khóa nút Đột phá)** cho tới khi cứu xong chất lượng học viên.

| Vai | Module (Editable) | Tier mở | Chu kỳ ăn | Hành động "Cho ăn" (Feed) |
| :--- | :--- | :---: | :---: | :--- |
| **Core** | `Step-Lock Delivery & Retention` | 1 | 7 ngày | Gửi 100% Báo cáo Chủ nhật (Xanh/Vàng/Đỏ) & giữ ≥ 85% Cờ Xanh LMS |
| **Offense** | `Warm Outreach & Follow-Up` | 1 | 48 giờ | Xong block 20đ Warm/Follow-up (10–15 tin ấm + chuỗi FU 7 ngày) |
| **Offense** | `Content & Camera Engine` | 1 | 72 giờ | Đăng bài/Video khung 19h30 + rep 100% comment (30đ/ngày) |
| **Offense** | `Dual-Track Meet Closing` | 1 | 7 ngày | ≥ 1 buổi Google Meet 30p hoặc nghe lại ghi âm 1 buổi cũ rút lỗi |
| **Offense** | `Cold Sniper Outreach` | 2 | 48 giờ | Xong block 30đ Cold (5 Bình luận 3 Lớp + 8–10 DM trong 15 Group) |
| **Defense** | `3-Color Calendar Shield` | 1 | 48 giờ | Bảo vệ khung `09:00–10:30` không bị ca dạy đè & ≤ 4 ca dạy/ngày |
| **Defense** | `Unearned Cash Vault` | 1 | 7 ngày | Đối chiếu tiền thu trước 12 tuần vào Quỹ Dự Trữ (không tiêu lẹm) |
| **Intel** | `Monday Constraint Radar` | 1 | 7 ngày | Phiên 15p sáng Thứ Hai nhập số + chọn 1 biến số A/B Test |
| **Intel** | `Affiliates & Competitor Intel` | 3 | 7 ngày | Chăm/mời ≥ 3 Đối tác Hit List + cập nhật Competitor Radar |
| **Recovery** | `Physical Conditioning (Rèn Thân)` | 1 | 72 giờ | Ngủ trước 23h + 1 buổi vận động ≥ 30p + nghỉ trọn sáng Chủ nhật |

### 3.3. Kho Sát Chiêu (Signature Combos — từ `sat_chieu.md`)

Mỗi **Sát Chiêu** vừa là một **Combo chiến dịch** ghép từ 2 Module đang lắp (sức mạnh tính theo **Module đói nhất — Weakest Link Rule**), vừa là **Nút Tra Cứu Kịch Bản 1 Chạm (Copy–Paste)** trích nguyên văn từ 12 Chương Plan:
1. **48 Giờ Vàng Onboarding** (`Core + Calendar Shield`) — Checklist 4 mốc (Giờ 0 → 12h → Buổi 1 → Ngày 7) + Tin nhắn chào mừng copy-paste.
2. **Báo Cáo Đèn Giao Thông Chủ Nhật** (`Core + Warm`) — 3 mẫu Xanh / Vàng / Đỏ kèm P.S xin giới thiệu.
3. **Kịch Bản Chốt Meet 30 Phút (6 Chặng)** (`Meet Closing + Core`) — Word-for-word + 10 kịch bản hóa giải lời từ chối phụ huynh.
4. **Follow-Up Zalo 7 Ngày & Tin Nhắn 9 Chữ** (`Warm + Meet Closing`) — Hốt trọn 40% đơn từ lead chưa chốt ngay.
5. **Warm A-C-A & 7 Kịch Bản Giới Thiệu** (`Warm + Core`) — Nhóm chat 3 người, Thẻ Đặc Quyền 600k, Rủ bạn lập nhóm 2–4, Kit 3 Món cho mẹ.
6. **Cold Sniper & 3 Kịch Bản Affiliates** (`Cold Sniper + Affiliates`) — Bình luận 3 Lớp, DM cá nhân hóa, Thỏa thuận Đối tác 1 trang.
7. **Dây Chuyền Batch Video 120 Phút CN** (`Content + Calendar Shield`) — 4 Cấp độ vượt ngại camera, 12 Hook 3 giây, 3 Kịch bản đầu tiên, Quy trình CapCut 6 bước.
8. **Form Lọc 8 Câu & Phản Hồi Zalo <15 Phút** (`Warm + Monday Radar`) — Phân loại Đèn Xanh/Vàng/Đỏ + 4 mẫu phản hồi nhanh.

---

## 4. Trang bị (Hộ Cụ 4 Ô), Khảm Đá Tứ Tượng & 4 Chỉ Số Tiềm Năng

### 4.1. 4 Ô Hộ Cụ (từ `ho_cu.md`)
Mỗi ô đại diện cho 1 hạ tầng thực tế của Trạm IELTS, có **Phẩm chất (Common → Mythic)**, **Cấp cường hóa (có cơ chế Bảo hiểm Pity — cải tiến hỏng không bao giờ tụt cấp)**, và **Độ bền 0–100%** (dưới 50% hiệu suất giảm 30%, nhắc bảo trì định kỳ):

| Ô Hộ Cụ | Hạ tầng Trạm IELTS | Trạng thái khởi điểm | Đá Tứ Tượng khảm |
| :--- | :--- | :--- | :--- |
| **Armor (Hạ tầng lõi)** | Web Step-Lock LMS & AI Backend | Rare +4 · Độ bền 85% | **Capacity Core (Thanh Long)** — Tăng sức chứa HV |
| **Gloves (Sản xuất)** | Góc quay + Mic/Đèn + CapCut Master Template | Common +1 · Độ bền 60% | **Output Core (Bạch Hổ)** — Tăng sản lượng Content |
| **Boots (Vận hành)** | Calendar 3 Màu + Phím tắt Zalo + Tracker | Uncommon +2 · Độ bền 75% | **Shield Core (Huyền Vũ)** — Giảm burnout & lỗi quên |
| **Accessory (Uy tín)** | Landing Page 8 Block + Bức tường 10 Proof | Common +1 · **Độ bền 45% (Cần sửa gấp!)** | **Conversion Core (Chu Tước)** — Tăng tỷ lệ chuyển đổi |

*(Mở khóa thưởng bộ **Tứ Tượng Tề Tụ**: Khi cả 4 ô đạt cấp ≥ 4 và độ bền ≥ 80% → +2% Capacity, +1% Global Output).*

### 4.2. 4 Chỉ Số Tiềm Năng (từ `tiem_nang.md`)
Mỗi lần lên tiểu giai nhận điểm cộng vào 4 chỉ số, áp dụng đúng đường cong **Diminishing Returns** (`điểm 1–35: +1,5%`, `36–75: +1,0%`, `76+: +0,6%`):
* **Vitality (Căn cốt):** Khả năng chịu tải lịch học ĐH + dạy học không sập.
* **Execution (Lực):** Tốc độ & sức nặng sản xuất/chốt đơn.
* **Focus (Thần thức):** Dung lượng Deep Work & Open To Goal mỗi ngày.
* **Agility (Thân pháp):** Tốc độ phản hồi Lead <15 phút & thích nghi A/B test.

---

## 5. Vòng Lặp Vận Hành Hằng Ngày & Hằng Tuần (Core Gameplay Loop)

```mermaid
flowchart LR
    M["09:00-10:30 Open To Goal (100đ)"] --> DICE["Tô xanh 1 Ô Xúc Xắc (1..100) + Nuôi Module"]
    DICE --> TEACH["Dạy học (Tải khiếu <= 4 ca/ngày)"]
    TEACH --> SUN["Chủ Nhật: Sáng Bế Quan -> 14h Batch Video -> 19h30 Báo Cáo 100% PH"]
    SUN --> MON["Sáng Thứ Hai 15p: Nhập 4 Tab Dashboard"]
    MON --> DIAG["Bảng Mạnh Lên Tự Chẩn Đoán 6 Điểm Nghẽn (Xanh/Vàng/Đỏ)"]
    DIAG --> TEST["Chốt 1 Biến số A/B Test (More-Better-New) -> Tuần mới"]
    TEST --> M
```

* **Bảng Hôm Nay (Daily Hub):**
  * Thanh **0 / 100 điểm Open To Goal**: Warm/FU (20đ) + Cold Sniper (30đ) + Content/Video (30đ) + Affiliates/CSKH (20đ).
  * **Lưới 100 Ô Xúc Xắc** (trực quan hóa 100 ngày, cảnh báo đỏ nếu có nguy cơ trống 2 ngày liên tiếp).
  * **Lệ Ngày (Day Themes):** Mỗi thứ trong tuần cộng +25% XP cho 1 trọng tâm (T2 Diagnostic, T3 Cold, T4 Content/Proof, T5 Warm/9-Word, T6 Meet/Upsell, T7 Affiliates/Gear, CN Batch Video & Traffic Light).
  * **Tải Khiếu (Daily Cap):** Log số ca dạy trong ngày — chạm mốc >4 ca hiện cảnh báo Quá tải khiếu; nút **Bế Quan (Seclusion Mode)** đóng băng Suy hao khi nghỉ sáng CN, thi ĐH hoặc ốm.
* **Bảng Mạnh Lên Tự Động (Auto-Diagnostic Engine — Chương 12):**
  * Nhập 6 chỉ số tuần → Engine tự chạy **Cây Chẩn Đoán 6 Điểm Nghẽn** (`Điểm hành động < 500`, `Engaged Leads < 10`, `Đèn Xanh < 40%`, `Hoàn thành Test < 70%`, `Show-up Meet < 80%`, `Close Rate < 35%`, cộng thêm `Cờ Xanh LMS < 75%`).
  * Chỉ tô **ĐỎ ĐÚNG 1 ĐIỂM NGHẼN LỚN NHẤT** kèm đơn thuốc trích thẳng từ Chương 12 và tạo ngay 1 dòng giả thuyết trong **Tab Nhật Ký A/B Test**.

---

## 6. Bộ Máy Kinh Tế Học & Tài Chính Thực (Unit Economics Engine)

Tích hợp nguyên vẹn **4 Tab Master Tracker (Chương 12)** với bảng giá chuẩn đã chốt (**300k/ca 1-1**, **250k/ca nhóm 2–4**, **1,19tr/4w Hybrid**, **600k Anchor**):
* **Tách bạch 3 Ví Tài Chính (Chống ảo giác dòng tiền):**
  1. `Cash Collected` (Tổng tiền mặt thu vào trong tháng — gồm đóng cục Chặng 12 tuần 6,8tr / 5,6tr).
  2. `Earned Revenue` (Doanh thu thực dạy = số buổi thực tế đã dạy xong × đơn giá — **đây là chỉ số tính Rank & được phép tiêu**).
  3. `Unearned Cash Vault` (`= Cash Collected - Earned Revenue` cộng dồn — Quỹ học phí chưa dạy bị khóa màu vàng để không tiêu lẹm).
* **Các chỉ số Đòn bẩy tự tính:**
  * `Effective Hourly Rate` = `Earned Revenue / Tổng giờ dạy & vận hành trực tiếp`.
  * `Group & Hybrid Ratio (%)` = theo dõi quá trình chuyển hóa dần từ 1-1 song song sang Nhóm 2–4 bạn & Hybrid LMS khi học viên tăng lên.
  * `LTGP : CAC` (Mục tiêu ≥ 3:1, thực tế 0đ đạt 10:1–30:1).
  * **Gia Viên (Asset Garden):** Theo dõi tài sản cộng dồn (*Số Video đã đăng / 50*, *Số Case Study sạch*, *Số Đối tác chạy đều*, và phương trình `Referral Rate vs. Bad Churn` — khi `Referral ≥ Churn` bật trạng thái **Tự Sinh Trưởng Vĩnh Cửu**).

---

## 7. Hệ Thống Competitive & Multiplayer (Hybrid Leaderboard + Shadow Arena + Seasons)

### 7.1. Công thức Điểm Cạnh Tranh Tổng Hợp (Ascend Power Score — Chống Cày Ảo)
Thay vì chỉ đua doanh thu (dễ dẫn tới bán sức 14h/ngày) hoặc đua check-in (dễ bấm gian), điểm xếp hạng mùa tính theo **3 trụ cân bằng**:

$$\text{Season Score} = 0.40 \times \text{Normalized Earned Revenue} + 0.30 \times \text{Leverage Score (VNĐ/giờ)} + 0.30 \times \text{System Health (OTG + Cờ Xanh + Streak)}$$

* **Gắn nhãn Xác thực (Verification Tags):** Cho phép phân biệt `Self-Logged` vs. `Proof-Linked` (đính kèm ảnh bảng điểm, link video YouTube/TikTok/FB, hoặc ảnh báo cáo).

### 7.2. Hybrid Leaderboard (Public + Vietnam Market Ghosts)
* **Public Leaderboard:** Người chơi thật đăng ký tài khoản (từ nhiều ngành nghề khác nhau, cùng chuẩn hóa theo Tier & Season Score) đều hiện trên bảng xếp hạng.
* **Market Ghost Rivals (Chống cảm giác chơi một mình):** Xen kẽ cố định 6 mốc người thật dựa trên dữ liệu thị trường Việt Nam:
  1. *Bronze:* Mặt bằng Lao động VN (~8,5tr/tháng · 50k/h)
  2. *Bronze:* Gia sư IELTS Phổ thông (~12tr/tháng · 75k/h)
  3. *Iron:* **Giáo viên IELTS Cứng — Mốc xuất phát của bạn (~20tr/tháng · 150k/h · Top 10–15% VN)**
  4. *Silver:* Solopreneur 0đ Đều Khách (~40tr/tháng · 250k/h · Mốc 45 ngày)
  5. *Gold:* System Builder 60Tr (~60tr/tháng · 350k/h · Mốc 100 ngày)
  6. *Amethyst:* Micro-Brand EdTech (~120tr/tháng · 600k/h · Paid Ads + Team 3D)

### 7.3. Lôi Đài Bóng (Shadow Arena) & Mùa Giải 3 Tuần (Season Pass)
* **Shadow Arena (Đấu tuần):** Mỗi tuần bạn tự động ghép cặp đấu với **Bóng tuần trước của chính mình** (so 4 chỉ số: Điểm OTG, Leads Đèn Xanh, Earned Revenue tuần, % Cờ Xanh) + theo dõi **Competitor Radar** (tự nhập 3–5 kênh IELTS thật trên MXH để đua tốc độ sản xuất video/content). Thắng tăng chuỗi *Phá Ảnh Khách*, thua không bị phạt nặng.
* **Season 21 Ngày (40 Cấp Thẻ Tu Hành — từ `mua.md`):** 100 ngày chiến dịch tương ứng ~5 Mùa giải liên tiếp (Mùa 1: Khai Lộ, Mùa 2: Bứt Phá, Mùa 3: Đòn Bẩy, Mùa 4: Tăng Tốc, Mùa 5: Chạm Đỉnh). Bậc Rank: **Bronze → Iron → Silver → Gold → Amethyst**.
* **Sổ Thành Tựu & Danh Hiệu (10 Danh hiệu có chỉ số thật):** *Độc Lập Tác Chiến*, *Phá Băng Ống Kính (10 Video)*, *Nhịp Xúc Xắc 14 Ngày*, *Bất Bại 100 Ngày*, *Bức Tường Cờ Xanh*, *Phá Ảnh Khách*, *Đòn Bẩy Tiền Mặt*, *X3 Đòn Bẩy (60Tr)*, *Tứ Tượng Tề Tụ*, *Gia Viên Tự Sinh Trưởng*.

---

## 8. Kiến trúc Kỹ thuật, Giao Diện (7 Màn Hình) & Lộ Trình Build

### 8.1. Tech Stack tối ưu cho GitHub Pages + Multiplayer miễn phí
* **Frontend:** **React 19 + TypeScript + Vite + Tailwind CSS** (bundle gọn nhẹ, build tĩnh deploy thẳng lên **GitHub Pages** bằng GitHub Actions mỗi khi push code).
* **State & Local-First Storage:** **Zustand** + `localStorage` / `IndexedDB` + nút **Export/Import JSON** → **Chạy mượt ngay từ giây đầu tiên kể cả khi chưa cấu hình Cloud!**
* **Backend / Cloud Sync / Public Leaderboard (Free Tier):** **Supabase** (Auth Email/Google + PostgreSQL + Row Level Security + Realtime Leaderboard View) — miễn phí tới 500MB DB & 50.000 MAU, cấu hình 5 phút là bật được sync máy tính ↔ điện thoại và Public Leaderboard thật.
* **Visual & UX Direction:** Dark Tactical Command Center (hiện đại, sắc nét, không màu mè tu tiên) — cảm hứng kết hợp bảng chỉ số game chiến thuật + dashboard tài chính (Linear / Bloomberg / Modern RPG HUD), responsive dùng tốt cả PC lẫn điện thoại.

### 8.2. Bản đồ 7 Màn Hình Chính (Navigation)
1. **Command Center (Bảng Hôm Nay):** Thanh 100đ Open To Goal (tick 1 chạm), Lưới 100 Ô Xúc Xắc, Lệ Ngày, Log ca dạy (Tải khiếu ≤ 4 ca), nút Bế Quan, Cảnh báo nhanh Module sắp đói.
2. **Character & Ascension (Nhân Vật & 5 Tier):** Hồ sơ Lưu phái, thanh XP Tiểu giai, **Bản đồ 5 Tier & Nguyên liệu Đột phá (100% Editable — thêm/sửa/kéo thả)**, 4 Chỉ số Tiềm năng, 4 Ô Hộ Cụ + Đá Tứ Tượng + Bảo trì độ bền.
3. **Loadout & Decay (Bộ Module 4 Vai):** Quản lý 10 Module theo vai, thanh Satiety đếm ngược realtime, nút Feed / Rescue, kiểm tra luật Role Cap 50%, và quản lý Thuần thục / Nâng sao.
4. **Diagnostics & Finance (Bảng Mạnh Lên & Tài Chính 4 Tab):** Nhập số liệu Thứ Hai → Tự động tô Xanh/Vàng/Đỏ **6 Điểm Nghẽn + Đơn thuốc**, Tab Tài chính (`Cash Collected` / `Earned Revenue` / `Unearned Vault` / `LTGP:CAC`), Tab Giữ chân (`Referral vs Churn` & `Cờ Xanh LMS`), Tab `Test Log (More-Better-New)`, và **Gia Viên** (tài sản cộng dồn).
5. **Playbooks & Content Studio (Kho Sát Chiêu & Ma Trận 40 Content):** Tra cứu + Copy 1 chạm 8 Sát chiêu (48h vàng, Báo cáo Xanh/Vàng/Đỏ, Meet 30p, 10 Lời từ chối, 7 Kịch bản Referral, Affiliates...), tích hợp **Bảng quản lý tiến độ 40 Ý tưởng Content** + **12 Hook 3 giây** + **10 Case Study Proof** + **137 Checklist 12 Chương**.
6. **Arena & Leaderboard (Đấu Trường Competitive):** Hybrid Leaderboard (Public + 6 Market Ghosts VN), Shadow Arena (đấu Bóng tuần trước + Competitor Radar), Season Pass 21 ngày (40 cấp), và Sổ Thành Tựu / Danh Hiệu.
7. **System Config & Cloud Sync (Cài Đặt Mở):** Chỉnh sửa bảng giá gốc (300k/250k/1,19tr/600k), chỉnh sửa/thêm/xóa Tier & Module, chuyển Preset (hoặc tạo Preset ngành khác), kết nối Supabase Cloud, Export/Import Backup JSON.

### 8.3. Lộ trình Xây dựng (Phased Execution)
* **Phase 1 — Full Local-First App (Chạy ngay trên GitHub Pages, đủ 100% chiều sâu dữ liệu):** Dựng trọn bộ 7 màn hình nạp sẵn 3 file JSON thật (`cotienlo_engine_rules.json`, `tram_ielts_preset.json`, `playbooks_and_scripts.json`), đủ mọi công thức tính toán, CRUD chỉnh sửa Tier/Module, chẩn đoán 6 điểm nghẽn, 4 tab tài chính, kho 40 content & 8 sát chiêu copy-paste, Market Ghost Leaderboard + Shadow Arena tuần.
* **Phase 2 — Cloud Auth & Public Leaderboard (Supabase Integration):** Gắn đăng nhập + đồng bộ dữ liệu đa thiết bị + bảng xếp hạng Public realtime + chia sẻ link hồ sơ công khai.
* **Phase 3 — Verified Integrations & Polish:** Webhook/Form sync từ Google Sheet / Tally (nếu muốn tự đổ leads vào app), PWA cài ra màn hình chính điện thoại như app native.

---

> [!TIP]
> **Các quyết định cần bạn xác nhận trước khi mình bắt đầu code Phase 1:**
> 1. **Tên dự án & folder:** Mình đã tạo folder `c:\Users\ADMIN\Downloads\ascend-os` và trích xuất xong toàn bộ 3 file dữ liệu nền trong `data/`. Bạn thích tên **Ascend OS** này hay muốn đổi tên khác?
> 2. **Backend cho Public Leaderboard:** Bạn thích dùng **Supabase** (Postgres miễn phí, dễ viết SQL Leaderboard) hay **Firebase** (Auth + Firestore — bạn cũng đang có sẵn plugin Firebase)? Dù chọn cái nào, Phase 1 mình sẽ build **Local-First** trước để app chạy đầy đủ ngay lập tức không bị kẹt bước tạo tài khoản, rồi nối Cloud ở Phase 2.
> 3. **Mức độ chi tiết:** Soi qua 8 mục trên, còn mảng nào trong cuộc sống thực của bạn (ví dụ: lịch học Đại học, quản lý danh sách học viên cụ thể, hay công cụ nào khác) muốn đưa thêm vào trước khi bắt tay code không?
