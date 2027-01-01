# SỔ THEO DÕI – Trường Tiếng Việt Của Em

> Nguồn duy nhất về **việc gì đang dở, ai đang chờ ai**. Phiên "🏫 TRUNG TÂM ĐIỀU PHỐI" đọc tệp này trước mỗi lệnh và cập nhật nó sau mỗi việc.
> Quy tắc làm trang vẫn nằm ở `CLAUDE.md` của kho CVCEC/mau-chung (không chép lại ở đây).
> Cập nhật lần cuối: 27-12-2026 (rà soát hằng tuần). 14 phiên cũ đã được lưu trữ.

## 1. Bản đồ hệ thống

| Mã | Tên miền | Kho CVCEC/… | Tình trạng trang chủ 28-11 |
|---|---|---|---|
| CONG | vietclass.cvcec.org | cong-truong-tieng-viet | Tốt |
| MAU | mau.cvcec.org | mau-chung | Tốt |
| VUIHOC | vuihoctiengviet.cvcec.org | vuihoctiengviet | Tốt |
| NHA | venhaem.cvcec.org | venhaem | Tốt |
| BAIHOC | baihoc.cvcec.org | truong-tieng-viet | Tốt |
| KHOBAU | khobau.cvcec.org | khobautiengviet | Tốt |
| COTICH | truyencotich.cvcec.org | truyencotich | Tốt |
| CUOCSONG | cuocsong.cvcec.org | baihoccuocsong | Tốt |
| NGUPHAP | nguphap.cvcec.org | nguphap | Tốt |
| HATCA | hatca.cvcec.org | hatca | Tốt |
| TRIENLAM | trienlam.cvcec.org | trien-lam-em-hoc-tieng-viet | Tốt |
| VIETNAM | vietnam.cvcec.org | khampha-vietnam | Tốt |
| CU | truongtiengvietcuaem.cvcec.org → vietclass | chuyen-huong | Tốt (đang chuyển hướng) |

Kiểm tra 28-11: cả 13 trang trả về 200; trang chủ mở ở 1024px và 390px không lỗi JS, không tràn ngang, đều có dòng Copyright. Mới kiểm tra trang chủ, chưa kiểm tra từng bài.

## 2. Việc tồn đọng (cập nhật 28-11-2026, sau khi rà 20 nhánh)

Mức: 🟢 sẵn sàng gộp, chờ chị nói "Gộp" · 🟡 chờ chị quyết định / gửi tư liệu · ⚪ cần thử trên iPad · ✅ xong

### 2a. Đã gộp lên trang thật ngày 28-11-2026 ✅
- G1: vietclass.cvcec.org/hoat-dong/ có đủ 24 hoạt động (af10823).
- G2: nguphap Bài 6 đổi sang Vinamilk, thêm nút 🔊 Nghe, ảnh trau-flag (mau-chung 91b0b2d, nguphap e354f55).
- G3: ghi kết quả từng câu `cau` + `TTV.loaiLoi` (mau-chung, nguphap, truyencotich 66b5fa3, khobau cb69dc2). Lưu ý: cổng CHƯA lưu `chiTiet`. Phải ghi vào Chính sách bảo mật trước khi bật.

### 2b. Đã quyết định
- Q1 (28-11): giữ giọng AI cho bài 17–24 tới khi chị thu giọng hát thật. Đã đóng PR hatca#2.
- Q2 (28-11): bỏ cờ. Trang thật đã là bản không có cờ (e454d5b), không cần sửa gì.
- Còn chờ: Q3 bản thu Hát ca, lời bài 20, nguồn bài 24 · Q4 lệnh số 3 Vui học · Q5 duyệt tc-b01 · Q6 thử công tắc nghiên cứu.

### 2b'. Nhánh chờ chị xoá bằng tay (máy của Claude bị chặn xoá nhánh, lỗi 403)
Vào trang Branches của từng kho, bấm biểu tượng thùng rác:
- cong-truong-tieng-viet: 8 nhánh claude/* · khobautiengviet: 3 · mau-chung: 3 · nguphap: 2 · truyencotich: 2 · vuihoctiengviet: 1 · hatca: 1.
Tất cả đều đã nằm trong main hoặc đã bỏ, xoá an toàn.

### 2f. Kế hoạch mới (28-11-2026), chờ chị duyệt
**U. Giao diện (giữ nguyên màu):** gom nút về bộ mẫu chung. Hiện chỉ 4/11 kho dùng `.ttv-nut`, 7 kho tự viết `.btn`.
- U1: Bộ mẫu thêm `.ttv-nut-nhe`, `.ttv-nut-nho`, `.ttv-nut-bieu-tuong`, `.ttv-o-chon`, `.ttv-tab-buoc`, `.ttv-nut-en`; nút VI/EN từ 38 lên 44px; link "Bỏ qua tới nội dung"; reduced-motion toàn cục; ba hiệu ứng nhẹ (`ttv-hien`, `ttv-sai`, `ttv-dung`); bộ biểu tượng SVG thay emoji.
- U2: các góc cổng, nguphap, hatca, cuocsong.
- U3: khobau và truyencotich (bỏ nút EN trùng, bỏ pháo giấy).
- U4: vuihoc và venhaem.
- U5: khampha-vietnam (chip bước có chữ, bỏ hiệu ứng nhấp nháy liên tục).
- U6: truong-tieng-viet.
- U7: trienlam (làm phẳng máy cassette, giảm 179 animation chạy cùng lúc).
**D. Đánh giá học tập:** đã có câu "Mình làm được…" (theo TT17/CEFR), nhưng chưa có tài liệu nêu cơ sở nghiên cứu.
- D1: tự đánh giá 3 mức (15+).
- D2: tiến độ theo 4 kỹ năng.
- D3: "Trâu Con nhắc ôn" (lặp lại ngắt quãng).
- D4: ngưỡng thành thạo 80% (bỏ cách nâng điểm ở hatca, nguphap).
- D5: phản hồi theo loại lỗi.
- D6: thống kê thanh hay nhầm (chỉ lưu trên máy).
- D7: viết `docs/co-so-danh-gia.md`; bổ sung Chính sách bảo mật (Web Speech, `chiTiet`).
**B. Dashboard CVCEC:** trang `vietclass.cvcec.org/quan-tri/`. Chỉ tài khoản trong `admins/{uid}` mở được (rules bản 3 đã cho quản trị viên đọc). Chỉ hiện số tổng hợp và mã ẩn danh, không hiện họ tên hay email. Cần sửa CLAUDE.md để ghi ngoại lệ này.

### 2g. Đã xong ngày 29-11-2026 ✅
- U1: hệ nút chung đã lên bộ mẫu (mau-chung 385160a); xem tại https://mau.cvcec.org/
- D7a: Chính sách bảo mật bản 2026-11-29 (người học được mời đồng ý lại); Luyện nói tắt micro cho hồ sơ dưới 13 tuổi (088812c).
- B: Bảng theo dõi CVCEC tại https://vietclass.cvcec.org/quan-tri/ (c60bc46). Chờ chị thêm UID vào `admins` và thử trên trang thật.
- Việc tiếp theo: U2–U7 (áp hệ nút vào từng góc), D1–D6, D7b (tài liệu cơ sở đánh giá).

### 2h. Ý kiến của chị Trang ngày 29-11-2026: K1–K4 và K6 đã lên trang thật ✅; còn K5 (= D1–D7)
- K1 Bảng âm (Luyện nói): mỗi âm chỉ giữ chữ, phiên âm IPA và một nút đọc mẫu (bờ, cờ, chờ…), bỏ các nút từ ví dụ.
- K2 Âm cuối p, t, c, ch đã ghi là không bật hơi (p̚ t̚ k̚ c̚), đúng theo Kirby (2011). Thêm một dòng giải thích dễ hiểu.
- K3 Vần "ec" chưa có loa vì chưa có giọng mẫu. Robot giọng AI mới đọc 600/784 câu, các lần chạy sau sẽ làm tiếp. Hiện thêm dòng "Đang thu âm".
- K4 Lộ trình: hiện bằng biểu đồ cột (bài xong/tổng theo bậc, chia theo 4 kỹ năng).
- K5 Góc học tập: gắn cơ sở nghiên cứu (D1–D7) và thêm mục "Vì sao Trâu Con đánh giá như vậy?" có trích nguồn.
- K6 Banner kiểu tranh trẻ vẽ: đã làm thử bằng bộ lọc sáp màu cho 7 cảnh, chờ chị chọn hướng.

### 2i. K5 ngày 29-11-2026 ✅ (phần lớn)
- Góc học tập: Ôn lại hôm nay (1–3–7–21 ngày), nhãn Thành thạo (≥ 80% lần gần nhất), ô "bài thành thạo", tiến độ 4 kỹ năng, tự đánh giá 3 mức (15+, chỉ lưu trên máy), mục "Vì sao Trâu Con đánh giá như vậy?" kèm 14 tài liệu đã tra lại.
- docs/co-so-danh-gia.md (cổng): bảng nguyên tắc → cách làm → nguồn APA 7.
- Bỏ nâng điểm: hatca (0 điểm → 0 sao), nguphap (không nâng số câu đúng lên 1).
- Còn mở: D5 (phản hồi theo loại lỗi trong từng góc), ôn theo từng câu (cần lưu chiTiet + sửa Firestore Rules), D6 thống kê thanh hay nhầm; vẽ lại 6 cảnh banner.
- Lỗi có sẵn từ trước: test hatca báo bài ru-con, vi-dau có amThanh sai (chưa có tệp mà ghi true).

### 2j. Ngày 29-11-2026 (tiếp)
- ✅ Góc học tập: khung "Cách Trâu Con đánh giá" luôn hiện; mục cơ sở nghiên cứu mở sẵn khi chưa học bài nào.
- ✅ Banner: 7 cảnh đều vẽ kiểu bé vẽ (phối cảnh trải phẳng, sáp màu, giữa trời để trống cho tiêu đề).
- ✅ Bộ mẫu: thêm 8 biểu tượng; TTV.goiYLoi (phản hồi theo loại lỗi).
- ✅ U2 Ngữ pháp: nút EN thống nhất, biểu tượng nét đơn, trò xếp câu báo lỗi trật tự từ.
- ⏳ U2 còn: Hát ca, Bài học cuộc sống (cần gắn kho baihoccuocsong), cổng.

### 2k. Song ngữ và menu (29-11-2026)
- ✅ Menu cổng trở lại đủ 9 tab như cũ; trên điện thoại dùng nút "Mục lục" mở lưới 9 ô.
- ✅ Cổng báo ngôn ngữ cho góc học trong khung (bộ mẫu + cổng). Đã thử: nút "Đo giọng" đổi thành "Measure my voice" khi cổng báo EN.
- ✅ Sửa gấp lỗi do Claude gây ra: Hát ca bai.html lỗi cú pháp từ commit ced7da0 (chú thích nuốt mất lệnh), đã sửa ở d6b9816 và kiểm trên trang thật.
- ⏳ Song ngữ đầy đủ đợt 1 (đang làm trên nhánh): khobau, truyencotich, vuihoc, hatca, nguphap.
- ⏳ Đợt 2: venhaem (thiếu ít), baihoc (chưa có EN), cuocsong, vietnam, trienlam (đã tốt), cổng (aria "Chọn cách luyện nói", nhãn Bậc ở trang chủ).

### 2l. Ngày 29-11-2026 (tối): song ngữ xong và phản hồi người học
- ✅ Cả 10 góc song ngữ đầy đủ (chế độ English: mọi hướng dẫn bằng tiếng Anh; chữ bài học giữ tiếng Việt): khobau, truyencotich, hatca (kèm U2), nguphap, vuihoc, baihoc/vanhoa, cuocsong, vietnam, venhaem; trienlam vốn đã có. Cổng: thêm nhãn còn sót.
- ✅ N3: trang Học tập trên điện thoại thấy ngay 6 góc (lưới 2 cột, banner thấp, bỏ mô tả dài).
- ✅ N4: trang chủ 5 góc gập sẵn các khối giới thiệu dài.
- ✅ N5: lần đầu vào, máy không để tiếng Việt thì tự hiện tiếng Anh; hướng dẫn 3 bước bằng hình khi vào học lần đầu.
- ✅ Đăng ký: biệt danh không bắt buộc (để trống thì tự đặt "Bạn Trâu 482"…).
- ⚠️ Chưa thử được với tài khoản thật (máy Claude không kết nối Firebase): ô biệt danh trống, hướng dẫn 3 bước.
- Còn mở: vùng chạm < 44px ở baihoc (câu chạm-để-nghe, ô tranh bí mật); chấm số trang sách lật ở truyencotich; test hatca kiem-du-lieu lệch dữ liệu (24 lỗi amThanh, có từ trước).

### 2m. Ẩm thực Việt (29-11-2026) ✅
- venhaem.cvcec.org thành góc "Ẩm thực Việt – Học tiếng Việt qua món ăn", thuộc Làng học tập Trâu Con; Lộ trình 15+ chỉ còn Vui học.
- Chương trình chuyến đi về Việt Nam TẠM ẨN (9 section có hidden + data-tam-an="chuyen-di-ve-viet-nam", phần mở đầu cũ trong <template data-tam-an="hero-chuyen-di">). Mở lại: bỏ thuộc tính hidden.
- Giữ id "venhaem" và tên miền để không mất kết quả học đã lưu.

### 2n. Kết quả rà soát toàn hệ thống (29-11-2026) – S1, S2, S4, S5, S6, S8 ✅ (gộp 29-11); còn S3, S7, S9, S10, S11 chờ chị
Không lỗi nghiêm trọng: 42 trang × 3 cấu hình không lỗi JS, không tràn, 202 link nội bộ đều chạy, không vi phạm quy tắc 1, 2, 7, 10.
- S1 Vui học: thẻ "?" trong trò "Ai đây?" chỉ 27–32px; nút chính 40px → nâng 44px.
- S2 Triển lãm: nút 37–41px; "Nghe em đọc"/"Tạm dừng" chưa có tiếng Anh.
- S3 /hoat-dong/ lấy dữ liệu từ máy chủ ngoài esl.trangphan.org → chép CSV về kho cổng.
- S4 Chữ Việt sót ở EN: tên trò ở trang chủ Hát ca, dòng chìm Kho báu, Bảng theo dõi CVCEC, lời khen "Giỏi lắm!" khi 0 sao ở Ẩm thực.
- S5 Vùng chạm nhỏ khác: nút ‹ Ngữ pháp, ô sao Cổ tích, trạm bản đồ Khám phá VN, ô đánh dấu, link nguồn.
- S6 Thanh góc học trên điện thoại: chữ trượt dưới logo bị cắt.
- S7 Nhãn "Nâng cao" ở Ngữ pháp, Cuộc sống (gần như nhãn bậc trong Làng).
- S8 Phản hồi chưa thống nhất "Thử lại nhé" (Vui học, Kho báu, Ẩm thực).
- S9 Ngữ pháp: âm thanh bài 3–37 chưa có (404 trong console).
- S10 iPad: trang Học tập, góc học nằm dưới màn đầu.
- S11 Miền cũ: đường dẫn con không giữ đích.
- ✅ Câu Luyện nói trong CLAUDE.md đã sửa theo Chính sách 2026-11-29; Chính sách đã ghi rõ micro tắt dưới 13 tuổi (30-11). cho khớp.

### 2c. Cần thử trên iPad
| # | Việc |
|---|---|
| I1 | vietnam.cvcec.org: giọng đọc có khớp phụ đề không |
| I2 | vietclass.cvcec.org/lo-trinh/: Bậc 3 khi đã đăng nhập |

### 2e. Đã xong
- ✅ Học thử Kho báu (tn01) và Truyện cổ tích (t01) đã lên main; cổng khai báo `baiThu`, v=29.
- ✅ Hoạt động HD13–HD24 đã được cứu lên nhánh G1 (28-11).
- ✅ Miền cũ truongtiengvietcuaem.cvcec.org chuyển hướng tốt (28-11).

### Tư liệu tham khảo từ phiên cũ
- Bảng duyệt "Thơ lễ nghĩa": https://claude.ai/artifact/XKi8GKNeF2TTzRD1JhKKXL
- "Vui học 15+ · Mẫu Q1 Bài 1": https://claude.ai/artifact/EdhoRpmnq51ccafNXJMH9Z

### 2o. Sửa S1, S2, S4, S5, S6, S8 + CLAUDE.md (29-11-2026) – ĐÃ GỘP lên main (29-11-2026)
- mau-chung `claude/sua-s6-thanh`: S6 thanh tab điện thoại; S5 link email chân trang, link Bỏ qua 44px.
- cong-truong-tieng-viet `claude/sua-s4-s5-cong`: S4 Bảng theo dõi song ngữ; S5 link News, ô Hiện tiếng Anh.
- vuihoctiengviet `claude/sua-s1-s8-vuihoc` · khobautiengviet `claude/sua-s4-s8-khobau` · venhaem `claude/sua-s4-s5-s8-venhaem`.
- trien-lam `claude/sua-s2-trienlam` · hatca `claude/sua-s4-s5-hatca` · nguphap `claude/sua-s5-nguphap` · truyencotich `claude/sua-s5-cotich` · khampha-vietnam `claude/sua-s5-vietnam`.
- 12 kho `claude/cap-nhat-claude-md`: CLAUDE.md khớp bản chung (Ẩm thực trong Làng, Luyện nói theo Chính sách 2026-11-29, phản hồi thống nhất), giữ phần riêng.
- Còn để ngỏ: khampha có ô "Tên của bé" trên bưu thiếp (quy tắc 9?) và link `target="_top"` về cổng (quy tắc 4?); chữ bấm được trong câu truyện cổ tích 37px.

### 2p. Định hướng khung lại website (29-11-2026) – CVCEC duyệt; Đợt 1 ĐÃ GỘP lên main
Tài liệu: https://claude.ai/artifact/4E1LA652NwPT47mvC4XRHn (3 cửa vào, gamification ít chữ, tab Guide book, tuyến "Ngữ pháp vui" 36 bài B0–B5 + bài mẫu "Có … không?"). Hỏi: kho CVCEC/vietclass-app (Private) dùng để làm gì.

### 2q. Đợt 1 + Tin tức + Bảo mật (29-11-2026) – đã lên main
- Cổng: 3 cửa vào, nút Học tiếp (khoá mới cvcec-hoc-tiep), trang /van-hoa/ và /guide-book/, menu mới (Hoạt động, Triển lãm trên menu; Giới thiệu, Tin tức trên trang chủ và chân trang), thanh 4 nút điện thoại. cong.css?v=18, cong.js?v=15.
- CLAUDE.md 12 kho: thêm Khung website, Gamification ít chữ, tuyến Ngữ pháp vui; vietclass-app tạm dừng.
- Tin tức: 2 bài 23-11-2026 (TTXVN, VietnamPlus) về lớp PEI dùng Trường Tiếng Việt Của Em, Ngày Văn hoá Việt Nam.
- Bảo mật VI/EN: micro Luyện từ/câu/Hội thoại tắt với hồ sơ dưới 13 tuổi (khớp mã).
- Môi trường phiên: "Trường Tiếng Việt CVCEC" (thêm báo VN và các tên miền góc học cvcec.org).
- Việc kế tiếp chờ chị: Đợt 2 (nút "?" trong bài → Guide book, vòng học 5 bước dùng chung), Đợt 3 (bài mẫu "Có … không?", cần chọn nơi đặt tuyến Ngữ pháp vui); tin trang chủ đang chép tay từ /tin-tuc/.

### 2r. Rà soát hằng tuần 30-11-2026
- 12/12 trang trả về 200, 1024px và 390px: không lỗi JS, không tràn ngang, có dòng Copyright, không link cvcec.org mở tab mới. Bỏ qua: Firebase/gstatic bị chặn ở máy kiểm tra; miền cũ truongtiengvietcuaem.cvcec.org không nằm trong mạng được phép của máy kiểm tra (không kiểm được).
- Mã: không gọi speechSynthesis trực tiếp (chỉ chú thích/kiểm tra hỗ trợ), không tệp ≥ 25 MB.
- Nhánh chưa gộp: bao-cao-hoc-tap ở venhaem, baihoccuocsong, khampha-vietnam (26-11, ghi kết quả từng câu – cần xem còn cần không); vigilant-cannon (khobau, giữ theo ý chị); huy-giong-ai-dan-ca (hatca, chờ bản thu thật); gifted-keller (chuyen-huong, xoá thư mục vietclass-app cũ). Các nhánh đã gộp (song-ngu-*, sua-*, cap-nhat-claude-md, dot1-ba-cua, he-nut-chung…) có thể xoá.
- Việc mới đang chờ chị: cấu trúc 3 con đường (Làng / Lộ trình 15+ / Văn hoá Việt), chuyển Ngữ pháp sang Lộ trình, gom hướng dẫn của các góc vào Sổ tay, Chương trình CVCEC Bậc 2–5 (Vui học Q1–2 chỉ Bậc 0–1).

### 2s. Ba con đường + Sổ tay + Chương trình CVCEC Bậc 2 (30-11-2026) – ĐÃ GỘP lên main
- Ba con đường tách hẳn: Làng (dưới 15) · Lộ trình 15+ · Văn hoá Việt; chỉ Luyện nói chung cho Làng và Lộ trình. Ngữ pháp chuyển sang Lộ trình (tham khảo Bậc 2–4, có tính tiến độ). Triển lãm tab riêng.
- Hướng dẫn của các góc gom về Sổ tay (#goc-<id>); trang góc chỉ còn tên, 1 câu phụ đề, nút "Sổ tay hướng dẫn".
- Khung Chương trình CVCEC 40 chủ điểm được duyệt; Bậc 2 có 10 bài cv-b2-01…10 (CVCEC duyệt bài mẫu, đã gộp).

### 2t. Bình duyệt chuyên môn (01-12-2026) – CVCEC duyệt "làm hết"
- Bản bình duyệt: https://claude.ai/artifact/5eT7cg6MyXHXt7Qyv5aDwd
- Quyết định: làm Đợt A–E; chuẩn dấu KIỂU MỚI (hoá, khoẻ, thuỷ); tạm dừng Bậc 3 đến khi Bậc 2 dày (Đợt C); Ngữ pháp vẫn tính tiến độ (chỉ Đọc, Viết); làm Bậc 0–1 cho người lớn, bài xếp bậc, tuyến gốc Việt (Đợt D); GIỮ NGUYÊN trạm Hoàng Sa, Trường Sa.
- Đợt A–B ĐÃ GỘP lên main 01-12-2026 (cổng, mau-chung, vuihoc, nguphap, khobau, truyencotich, trienlam, khampha). CVCEC đã dán luật Firestore mới (không nhóm tuổi, dưới 13 không xếp hạng, tên gọi không bắt buộc) – luật chặn bản cổng cũ nên gộp ngay cùng ngày.
- Đợt C (làm dày Bậc 2: 6–8 lượt/trò, đoạn nghe 60–90 giây, nhiệm vụ Nói/Viết, "Tôi làm được") đang làm trên nhánh claude/dot-c-bac-2 (vuihoc). Đợt D, E làm sau.
- Việc còn treo: Luyện nói chưa gửi kết quả về cổng nên kỹ năng Nói luôn "chưa đo".

### 2u. Ontario, quyền riêng tư Canada, Bậc 0–2 người lớn, Đọc – viết (03-12-2026) – ĐÃ GỘP lên main
- CVCEC duyệt và bảo "Gộp hết" 03-12-2026. Gộp 12 kho: mau-chung (claude/tich-hop-mau), cổng (claude/dot-f-dau-moi), vuihoc (claude/dot-f-vuihoc), truong-tieng-viet (claude/dot-f-tieng-viet-co-ban), hatca (claude/hatca-soat-loi), nguphap, baihoccuocsong (claude/dot-f-dau-moi), trienlam, khampha, khobau, truyencotich (claude/dot-f-phong-dau), venhaem (claude/cap-nhat-claude-md-3).
- Nội dung: Tiếng Việt cơ bản 80 bài (thơ Lên Sáu tuỳ chọn, Bài 1–2 chia chặng, 4 trò chính Bài 3–70, Nghe – nói lại không micro, thẻ Em làm được, khung Ontario 6 mạch + 4 mức, ⭐ từ 85%, q đọc "quờ", "Chớ ngủ nhè" = ngủ dậy còn khóc, mè nheo); Chương trình CVCEC Bậc 0–1 người lớn (22 bài), Bậc 2 dày, Đọc – viết dv-01…10, bài xếp bậc, Ngữ pháp vui xếp lại, IPA cho tên chữ cái quốc tế khi đánh vần tên nước ngoài; Luyện nói (Nghe phân biệt, tự luyện không micro, chủ đề người lớn Bậc 0–2, gửi điểm); Chính sách bảo mật 2026-12-03 (14 mục, không thu họ tên, đồng ý theo nơi ở CA<14 / EU-UK<16 / khác<13, xoá sau 24 tháng); phông tự lưu (bỏ Google Fonts); dấu kiểu mới; Hát ca 13 bài "Đang soát lời", vè loài vật thay bằng "Con kiến mà leo cành đa"; Hoạt động đọc games.csv trong kho; CLAUDE.md 12 kho cập nhật.
- Giữ tên "Hội đồng Văn hóa Giáo dục Canada Việt Nam" như đã đăng ký.
- CVCEC cần: dán luật Firestore bản 4 (docs/firestore.rules của cổng) và Publish; điền người phụ trách quyền riêng tư và 16 việc ở docs/quyen-rieng-tu-ke-hoach.md; tạo secret FIREBASE_SERVICE_ACCOUNT để chạy công cụ chuyển dữ liệu và xoá tài khoản cũ.
- Đang làm (Đợt G): Chương trình CVCEC Bậc 3–5 (cv-b3-02…cv-b5-10, CVCEC giao "làm hết luôn"); dịch tiếng Anh thẻ Em làm được.
- Để sau cùng: âm thanh (chu-q.mp3 cần thu lại "quờ").

### 2v. Chương trình CVCEC Bậc 3–5 đủ bài, dịch thẻ "Em làm được" (03-12-2026) – ĐÃ GỘP lên main
- CVCEC duyệt 6 điểm Bậc 3 (lục bát "Thư gửi bà", "Bán anh em xa…", từ miền Nam, phép lịch sự, "uống nước nhớ nguồn", nghĩa thành ngữ), đã soát Bậc 4–5, bảo "Gộp lên trang thật" 03-12-2026.
- vuihoc (claude/tich-hop-bac-3-5): cv-b3-02…10, cv-b4-01…10, cv-b5-01…10 (cv-b5-10 kết thúc lộ trình, về #cvcec); kiem-cv đoạn nghe theo bậc (B3 180–260, B4 220–320, B5 260–380), Bậc 3–5 không bắt buộc dịch từng lượt; câu hỏi nghe Bậc 5 có tiếng Anh; chế độ EN: nhãn nút loa tiếng Anh, mã thông tư ở chân trang gắn lang="vi"; cv.js ?v=8, muc-luc ?v=5.
- truong-tieng-viet (claude/em-lam-duoc-en): 354 câu tiếng Anh cho thẻ "Em làm được" và trò thơ (chung/tho-le-nghia.json hoiEn/dungEn/saiEn).
- mau-chung (claude/nunito-900): Nunito khai báo 400–1000 (tệp biến thiên sẵn trục 200–1000).
- CLAUDE.md 12 kho (claude/claude-md-bac-3-5): Bậc 3–5 đủ bài, tiếng Anh giảm dần theo bậc.
- Còn lại: âm thanh làm sau cùng (4.902 câu trong giong-ai/can-doc.tsv, chu-q.mp3 thu lại "quờ", vè hatca); 13 bài hatca chờ soát lời; việc của CVCEC: điền kế hoạch quyền riêng tư, tạo khoá FIREBASE_SERVICE_ACCOUNT.
- 04-12-2026: CVCEC đã xuất bản quy tắc Firestore bản 4 (docs/firestore.rules của cổng, 18.626 ký tự) cho dự án truong-tieng-viet-cvcec; bản 3 còn trong lịch sử thẻ Rules.

### 2x. Rà soát hằng tuần 07-12-2026
- ✅ Đã kiểm trong git, đều nằm trên main: cổng b121146 (link biểu đồ phát triển cùng tab, bỏ tên giáo trình ở /chung-tay/), a9d3fdd (video hoạt động HD); truyencotich 4759924 + 490309b (30 video cổ tích; robot còn 152/442 câu chưa có giọng); baihoccuocsong fe244b7 (robot Kore cho video giới thiệu, 0/14 câu có giọng); khampha-vietnam 6a94862 (bỏ bản đồ chữ S trên banner).
- ✅ IPA Ẩm thực (claude/dot-h-ipa) đã gộp 04-12 (venhaem ace90be, cổng 2aef8ef). Mục "Chờ CVCEC: IPA" ở 2w coi như xong.
- 🟡 Robot giọng AI: từ 06-12 Gemini trả 402 "prepayment credits are depleted" (đã thấy trong nhật ký chạy của nguphap, truyencotich, cổng). Lượt chạy vẫn báo "success" nên không có cảnh báo đỏ. Còn thiếu: cổng 719/943, vuihoc 1824/4902, baihoc 1547/12722, khampha 996/1682, nguphap 151/941, cổ tích 290/442, cuocsong 0/14 (venhaem 253/253, hatca 187/187 đủ). Cần chị nạp tiền AI Studio.
- 🟡 Ảnh AI món ăn (venhaem): nhánh claude/anh-ai-mon CHƯA có trên GitHub (ls-remote không thấy) – nếu đã làm thì chưa được đẩy lên.
- 🟡 Phụ đề EN: truyencotich có 30 tệp *.en.vtt, cuocsong có gioi-thieu.en.vtt trên main (đã chạy trên trang thật); git không ghi việc duyệt – chờ chị duyệt bản dịch.
- Nhánh chưa gộp (không đổi so với 30-11): bao-cao-hoc-tap ở venhaem, baihoccuocsong, khampha-vietnam; vigilant-cannon (khobau); huy-giong-ai-dan-ca (hatca); gifted-keller (chuyen-huong). Mọi nhánh claude/* tạo từ 30-11 đều đã gộp; khoảng 170 nhánh đã gộp có thể xoá.

## Mẫu giao lệnh (dán vào phiên điều phối)
```
Trang: <mã trong mục 1, ví dụ KHOBAU>
Việc: <sửa gì, ở bài nào>
Kiểm tra: <link chị sẽ thử trên iPad>
```
Trả lời nhanh: "Gộp G1, G2" · "Q2: giữ cờ" · "Xoá nhánh cũ" · "Rà soát ngay".

## Quy trình mỗi lệnh
1. Đọc CLAUDE.md của mau-chung và Sổ này.
2. Nêu kế hoạch ngắn rồi chờ chị đồng ý.
3. Làm trên nhánh riêng; gộp thử vào bản sao của main; chạy thử ở 1024px và 390px.
4. Báo kết quả và link; chị nói "Gộp" thì mới đưa lên main (trang thật).
5. Ghi vào Sổ.

## 3. Nhật ký rà soát hằng tuần
(Mỗi tối Chủ nhật 20:17 giờ Toronto, phiên điều phối tự chạy và ghi một dòng vào đây.)

| Ngày | Tốt / Cần xem / Lỗi | Lỗi mới | Ghi chú |
|---|---|---|---|
| 28-11-2026 | 13 / 0 / 0 (trang chủ) | – | Mốc ban đầu |
| 30-11-2026 | 12 / 0 / 0 (+1 không kiểm được: miền cũ) | – | Sau gộp Đợt 1, S1–S8; 6 nhánh chưa gộp cần chị quyết |
| 07-12-2026 | 12 / 1 / 0 (Cần xem: miền cũ, máy kiểm tra không vào được) | Robot giọng AI hết tín dụng (402) từ 06-12 | 24 trang × 2 cỡ: không lỗi JS, không tràn, đủ Copyright, 47 link nội bộ đều chạy; 610 commit/7 ngày; 7 nhánh chưa gộp như tuần trước; nhánh claude/anh-ai-mon chưa có trên GitHub |
| 14-12-2026 | 12 / 0 / 0 sau khi sửa (Hát ca có 1 lỗi đã sửa ngay; miền cũ bỏ, không kiểm) | Hát ca: bản nén gzip của data/bai-hat.js trên GitHub Pages bị rỗng sau lần đăng 13-12 → trang chủ và bài không có dữ liệu; đã đăng lại, ?v=6 (hatca ab606c0), kiểm 390/1024 không lỗi | 24 trang × 2 cỡ; bỏ qua lỗi do máy kiểm tra không vào được gstatic.com (Firebase); không gọi speechSynthesis trực tiếp, không target=_blank cho cvcec.org, không tệp ≥ 25 MB; 322 commit/7 ngày; nhánh chưa gộp: mau-chung thu-vieneu, cổng tu-dien-anh-ai-3 (đang tạo ảnh), 3 nhánh bao-cao-hoc-tap (26-11), khobau vigilant-cannon (17-11), hatca huy-giong-ai-dan-ca (25-11) |
| 20-12-2026 | 12 / 1 / 0 (Cần xem: cổng, nút "Về trang chủ CVCEC" mở tab mới; miền cũ không kiểm) | – (không lỗi mới) | 24 trang × 2 cỡ: 200, không lỗi JS, không tràn ngang, đủ Copyright; link tới cvcec.org (trang chủ tổ chức) ở chung/cong.js:114 và js/tai-khoan.js:407 mở tab mới (có từ 04-12, bf4a994; các tuần trước chỉ soát *.cvcec.org) – chờ chị quyết; bỏ qua gstatic.com (Firebase) và r2.dev bị chặn ở máy kiểm tra; không gọi speechSynthesis trực tiếp, không tệp ≥ 25 MB; 302 commit/7 ngày; nhánh chưa gộp: cổng khao-sat-phu-huynh (tạm dừng), nhan-dang-thu-am (có bản thu gốc của chị – cần xoá), thu-am-mau (mẫu thử giọng 17-12, xoá được); chuyen-huong gifted-keller; các nhánh cũ bao-cao-hoc-tap, vigilant-cannon, huy-giong-ai-dan-ca đã xoá |
| 27-12-2026 | 12 / 1 / 0 (Cần xem: cổng, bộ đếm lượt xem bị Firestore từ chối 403; miền cũ không kiểm) | Bộ đếm lượt xem ẩn danh (cdffa69, 22-12) chưa ghi được vì luật Firestore bản 7 chưa xuất bản – trang vẫn chạy bình thường, chỉ chưa có số liệu | 25 trang × 2 cỡ: 200, không lỗi JS, không tràn ngang, đủ Copyright, không link cvcec.org mở tab mới (nút "Về trang chủ CVCEC" đã cùng tab, 72228be); bỏ qua gstatic.com (Firebase) và r2.dev bị chặn ở máy kiểm tra; cuocsong video/gioi-thieu.mp4 trả 200 (máy kiểm tra chỉ ngắt tải video); không gọi speechSynthesis trực tiếp (chỉ ghi chú), không tệp ≥ 25 MB; 102 commit/7 ngày (venhaem 57: 9 món Nấu cùng Trâu Con); nhánh chưa gộp: cổng khao-sat-phu-huynh (tạm dừng), nhan-dang-thu-am (bản thu gốc – nên xoá), thu-am-mau; chuyen-huong gifted-keller |

### 2w. Rà soát CVCEC 04-12-2026 – Đợt 1 ĐÃ GỘP lên main (kế hoạch 6 đợt đã duyệt)
- Đăng ký: lỗi do trang /dang-nhap/ mới (03-12) chạy với luật bản 3; CVCEC xuất bản bản 4 sáng 04-12 nên hết. Thêm: email đã có thì tự đăng nhập, lời báo lỗi rõ. Nhờ CVCEC xem Authentication → Settings → User actions "Enable create (sign-up)".
- Cổng: banner hiện trọn ảnh, bỏ "Học tiếp" (giữ khoá), báo chí 2 dòng chạy (12 tin tức, 6 phóng sự), giới thiệu hiện hết; /hoat-dong/ "Dành cho giáo viên"; /bao-mat/ mục 15 Quyền sử dụng tài liệu; Sổ tay khối "Lưu ý sử dụng", thẻ #goc-khobau có Bảy trò chơi.
- Kho báu: bảng phân biệt ca dao – tục ngữ – thành ngữ có minh hoạ; 3 phần; bỏ Câu hay hôm nay; giữ trang Trò chơi riêng; tn12, tn13 giữ ở Thành ngữ.
- Triển lãm: một ngôn ngữ mỗi lúc, khung mục đích; Ẩm thực: bỏ "Tám món"; gỡ lưu ý ở chân trang (cả Bản đồ, Kho báu; nút trong Cài đặt Bản đồ cũng gỡ).
- Bản đồ: giọng máy EN ưu tiên giọng nữ (bộ mẫu timGiongAnh), 427 câu EN vào can-doc.tsv cho robot (giọng Kore, UU_TIEN=en nếu cần); hình câu hỏi đặt sát câu hỏi; sửa cổng/nhũ đá/sao biển.
- Câu mục tiêu: "Hôm nay mình học: …" (baihoc 238 câu, trường homNayHoc), "Hôm nay tôi học: …" (vuihoc 71 câu); câu Lộ trình "Học xong bậc này, bạn làm được…" giữ.
- CLAUDE.md 12 kho cập nhật (câu mục tiêu, lưu ý sử dụng ở /bao-mat/#quyen-su-dung).
- Đang làm: Đợt 2 Luyện nói (nhánh claude/dot-h-luyen-noi, từ dot-h-cong).
- 04-12-2026: CVCEC xuất bản quy tắc Firestore bản 5 (thêm dongYMicro) và bảo "Gộp Đợt 2". Đã gộp cổng claude/dot-h-luyen-noi: Luyện thanh (bảng ghép t + a = ta có loa, bước 3 có 6 thanh đọc mẫu, bỏ giới thiệu và nút quay vòng; giữ 2 nút Luyện thanh dẫn sang bài), Luyện từ/câu Mức 1–4 + nói theo chấm 1–3 sao, Hội thoại ghi âm nghe lại trên máy; micro cho trẻ khi cha mẹ đồng ý (ô ở đăng ký, công tắc ở Hồ sơ); Chính sách bảo mật 2026-12-04 (mọi tài khoản đồng ý lại); mục 15 thêm Khám phá Việt Nam / nghiên cứu.
- Đang làm: Đợt 3 hành trình 80 trạm + làng văn hoá (truong-tieng-viet, nhánh claude/dot-h-hanh-trinh).
- 04-12-2026: CVCEC bảo "gộp rồi đẩy lên dần" Đợt 4. Đã gộp: hatca claude/dot-h-hatca (banner sân khấu 2D, nút "Nhạc vui" Web Audio tự soạn, nút nghe câu đầu, 4 khu Đồng dao/Vè/Dân ca/Hát ru – Dân ca 17,19,20,22; Hát ru 18,21,23,24 chờ CVCEC xác nhận); cuocsong claude/dot-h-cuocsong (banner lớp học 2D thay "Khu tập thể", khối giới thiệu, "Trong góc có gì", khung video dưới danh sách, data/gioi-thieu.js); venhaem claude/dot-h-am-thuc (quầy chợ 2D, 50 món data/danh-sach-mon.js chia 3 miền, 10 món mới Vào Bếp Món 9–18, 123 câu mới vào giong-ai/can-doc.tsv).
- Đang làm: banner 2D đồng nhất mọi góc (khobau, cổ tích, ngữ pháp, vuihoc, khám phá, triển lãm, cổng; kho.html cuocsong), Sổ tay flipbook, Đợt 3 đổi sang bản đồ hành trình.
- 04-12-2026 (tiếp): gộp banner 2D đồng nhất: khobau, truyencotich, nguphap, vuihoc, khampha, trienlam, cổng (bỏ kiểu sáp màu, CVCEC đồng ý), cuocsong kho.html (claude/dot-h-cuocsong-2). Gộp Sổ tay sách lật (cổng claude/dot-h-so-tay; chữ Lưu ý sử dụng, Tài liệu tham khảo CVCEC duyệt; khoá mới cvcec-so-tay-che-do). Gộp claude/dot-h-so-tay-2: khampha bỏ ô "Tên của bé" (xoá trường name trong kpvn-tien-trinh-v1), gỡ mục cha mẹ trong Cài đặt; venhaem gỡ khối Tổng quan + Hướng dẫn, chuyển vào Sổ tay #goc-venhaem/#goc-vietnam. venhaem CLAUDE.md: NGOẠI LỆ giữ dòng phiên âm (CVCEC muốn IPA).
- 04-12-2026: gộp truong-tieng-viet claude/dot-h-hanh-trinh (Đợt 3): bản đồ xe buýt 80 trạm + 64 làng văn hoá, bưu thiếp/tem, khoá cả trang bài khi chưa tới trạm (CVCEC: chỉ cho học sinh, không để mở lớp thu phí), VHTT 5 trò chính (g1 Lên Tám, g3, g5, g6, g8), Lên Tám là trò chính 71–145, g5/g17 nghe cả đoạn rồi đọc cả đoạn; khoá mới ttvce-hanh-trinh.
- Chờ CVCEC: IPA Ẩm thực (nhánh claude/dot-h-ipa ở venhaem + cổng) – đổi ký hiệu thanh theo Bảng âm? bỏ ʔ?; nút "Gợi ý cho cha mẹ & thầy cô" nguphap/hatca tạm giữ trong bài; TTV.choMicro (micro cho đọc thơ) chưa làm.
- 07-12-2026 (chị Trang trả lời rà soát): miền truongtiengvietcuaem.cvcec.org đã bỏ, thôi kiểm hằng tuần; robot giọng AI để sau, chờ nhóm kỹ thuật chốt; phụ đề EN (30 video cổ tích, video cuộc sống) ĐÃ DUYỆT; gộp 3 nhánh ghi từng câu và bổ sung Chính sách bảo mật; bỏ hết hình và chữ lá cờ, bản đồ luôn có Hoàng Sa, Trường Sa; vietclass-app chưa đụng, chờ Apple duyệt; 13 bài hát ca đã soát lời → mở; làm ngay quyền riêng tư và khoá FIREBASE_SERVICE_ACCOUNT; bỏ nút "Gợi ý cho cha mẹ & thầy cô", đưa về Sổ tay; có micro cho phần đọc thơ. Đã gộp venhaem claude/anh-ai-mon (công cụ gắn ảnh, a9b2893): Canva tạo được 59 ảnh, còn 65 ảnh chờ lượt; CVCEC chỉ còn phiên điều phối này, nên phiên này tự tạo tiếp ảnh: đã hẹn thử lại Canva sau mỗi 24 giờ. Ảnh tải về: CVCEC đưa lên GitHub (tools/anh-ai/vao/) hoặc Google Drive.
- 07-12-2026 ĐÃ GỘP lên main (CVCEC duyệt): (1) hatca 24/24 bài mở, bỏ nút "Gợi ý cho cha mẹ & thầy cô" ở nguphap và hatca, gợi ý theo bài sang Sổ tay (#goc-nguphap-bai-N, #goc-hatca-bai-<ma>; cổng tools/tao-goi-y-goc.js); (2) ghi kết quả từng câu (venhaem, cuocsong, khampha gửi `cau`; cổng lưu chiTiet tối thiểu), rules bản 6, Chính sách bảo mật 2026-12-07 (mọi người đồng ý lại), workflow xoá tài khoản cũ (chỉ liệt kê, ngày 3 hằng tháng); (3) micro cho đọc thơ: TTV.choMicro + TTV.nhanDang (mau-chung), cổng gửi micro:true, nút 🎤 ở cuocsong và baihoc; (4) bỏ lá cờ ở 12 kho: Lũng Cú thành điểm cực Bắc / núi Rồng, gỡ 3 phim khampha có cờ, 11 ảnh bìa tin, 5 ảnh lớp, emoji cờ các nước thành biểu tượng, og-image mới ghép 7 ảnh Trâu Con chính thức; quy tắc mới trong CLAUDE.md 12 kho. Kiểm tra trực tiếp ở 1024/390: không lỗi.
- Chờ CVCEC: dán rules bản 6; tạo secret FIREBASE_SERVICE_ACCOUNT; cử người phụ trách quyền riêng tư; trau-flag.png ở góc Ngữ pháp (đề xuất trau-thinking.png); chữ "cờ" khi học âm c/l (baihoc Bài 3–6, cờ đuôi nheo); "Lê Lợi dựng cờ khởi nghĩa" trong video t17; dựng lại 3 phim khampha; giọng mới (khampha 39, baihoc 10, vuihoc 3, hatca 5) chờ robot.
- 11-12-2026: ĐÃ GỘP Từ điển Việt – Anh lên vietclass.cvcec.org/tu-dien/ (cổng cb6ccaf): 1384 từ từ 8 góc, 403 từ có giọng của trường, nghĩa ca dao ghi rõ, 40 mục nghi sai/không phải từ đã bỏ (docs/tu-dien-can-soat.md); link ở chân trang và Sổ tay #bat-dau → #tu-dien. Ảnh món ăn: Canva đủ 124 ảnh (venhaem f619fa7, bảng danh-sach-anh-mon-an.md), chờ CVCEC tải về gửi lại.
- 12-12-2026: ĐÃ GỘP 124 ảnh AI món ăn vào venhaem (1730342): 10 món mới đủ ảnh món, 6 bước, thẻ từ; thay ảnh 8 món cũ (Phở gà hết dấu VnExpress); cắt bỏ dấu sao Gemini ở 4 ảnh và chai 'NUOC MAM' ở comtam-4. 4 thẻ từ sai hình (gấc, gạo nếp, gạo tấm, rau ngổ) tạm hiện thẻ chữ; gấc mới MAHdfBkX1YE chờ tải, 3 ảnh còn lại hẹn tạo lại khi Canva cho.
- 12-12-2026: IPA đổi sang kiểu Wiktionary (giọng Hà Nội), đã đối chiếu từng mục Wiktionary; sửa thêm ich/inh (ï), uc/ung (ʊw), oong (ɔŋ), ưu/ươu (iw/iəw). Gộp cổng 11f8e4a, venhaem 86272b4; kiểm tra trực tiếp Bảng âm, Từ điển, Vào Bếp ở 1024/390: không lỗi.
- 12-12-2026: Từ điển ảnh AI đợt 2: Canva chỉ cho ~1 ảnh/4 phút; đã tạo 6/319 (thư mục Canva FAHdjWAjHFc). Gộp công cụ gắn ảnh (cổng, nhánh claude/tu-dien-anh-ai). Danh sách 319 từ: tu-dien-anh-ai/ds.json. Tạo tiếp theo lượt.
- 12-12-2026 bỏ cờ còn sót (gộp, kiểm tra trực tiếp 1024/390 không lỗi): góc Ngữ pháp dùng trau-thinking.png (mau-chung 1953e6d, nguphap b6ed3a6); baihoc Bài 3/5/6/Ôn tập 1 cờ→cỏ/cá/lá (87e837b, câu mới 'Bé có cá, có cả bi.' chờ giọng); t17 'Lê Lợi khởi nghĩa', cắt 'dựng cờ' khỏi tệp giọng, dựng lại video (truyencotich a9d0410, cổng 69cf76f). Còn chờ CVCEC: 'cá cờ' (tên cá) ở Bài 3,4,5,10; 3 phim khampha (lung-cu cần giọng mới; dat-mui, truong-sa có thể xoá cờ trên cảnh nhỏ từng khung).
- 13-12-2026 (CVCEC): gỡ hẳn 2 quyển Vui học tiếng Việt (chỉ được cho phép bằng lời); Lộ trình 15+ chỉ còn Chương trình CVCEC Bậc 0–5 + Ngữ pháp; đổi tên góc 'Tiếng Việt theo bậc – Chương trình CVCEC' (giữ id vuihoc, tên miền, khoá lưu). Đang làm: nhánh claude/bo-sach-vuihoc. Hồ sơ bảo hộ: HĐQT CVCEC tự làm. Giọng đọc: từ nay người thật thu trực tiếp, không dùng giọng AI nữa (robot giong-ai dừng). Phim khampha: để sau, CVCEC tính dùng Google Veo cho cảnh nền. Không làm phần 'luyện theo dạng bài thi' khi chưa duyệt.
- 13-12-2026 ĐÃ GỘP gỡ sách Vui học (12 kho, nhánh claude/bo-sach-vuihoc): xoá quyen-1/2 (~170 MB với âm thanh), URL cũ chuyển về #bac-0/#bac-1, góc đổi tên 'Tiếng Việt theo bậc – Chương trình CVCEC', TTV_LO_TRINH 2026-12-13 (cv-b0..b5), CLAUDE.md 12 kho + dòng giọng người thật. Kiểm tra trực tiếp 1024/390 không lỗi. Chờ CVCEC: robot giong-ai.yml còn chạy theo lịch ở 10 kho (vuihoc đã chuyển chạy tay); có ra phiên bản Bảo mật/Điều khoản mới không (đã ghi 'sửa nhỏ').
- 13-12-2026 (CVCEC): CHƯA tắt giọng AI – giữ robot và tệp giọng AI cho học sinh dùng tới khi có bản thu người thật; robot vuihoc đã chạy tự động lại.
- 13-12-2026 ĐÃ GỘP IPA rút gọn (CVCEC): bỏ ʔ, dấu phụ, ký hiệu thanh; bám chính tả (tr ʈ, s ʂ, r r, ch c, nh ɲ); tên thanh VI/EN cạnh phiên âm. Cổng b7ea27b, venhaem 87fc65c; 1384 mục Từ điển; kiểm tra trực tiếp 1024/390 không lỗi. Chờ CVCEC duyệt câu mô tả 6 thanh; quốc giữ /kuək/.
- 13-12-2026 XONG thay giọng AI cũ (Kore/Elio) bằng VieNeu-TTS v3 Turbo, nhánh claude/giong-vieneu ở 12 kho, CHƯA GỘP: Hải Đăng (nam) cho lời Trâu Con, Ngọc Huyền (nữ) cho bài; khoảng 19.775 câu, đủ tệp, không tệp câm; test và thử phát trên trình duyệt qua. Không đụng giọng cô Hà, giọng học sinh, mõ/trống, video. Video còn giọng Elio: truyencotich 30, cuocsong 50 (video giới thiệu tự dựng lại khi gộp), 3 video Hoạt động của cổng chờ giọng. Chờ CVCEC: giữ tốc độ (~4,5 tiếng/giây) hay chậm 15%; lời truyện cổ tích nên giọng Trâu Con hay giọng nữ. Kiểm kê: giong-vieneu/kiem-ke.md.
- 13-12-2026 ĐÃ GỘP giọng VieNeu ở 12 kho (giữ tốc độ như tệp mẫu, không kéo giãn); Truyện cổ tích đọc toàn bộ bằng giọng Trâu Con Hải Đăng (442 câu). Kiểm tra trực tiếp 48 trang 1024/390 không lỗi, tệp giọng mới đã lên. CVCEC: giữ nguyên 30 video truyện và 50 video bài giảng giọng Elio; ảnh Từ điển làm tiếp tới hết 319 mục.
- 14-12-2026 (CVCEC trả lời rà soát): (1) chị Trang tự xoá 6 nhánh cũ bằng tay (máy Claude bị chặn xoá nhánh); (2) Người phụ trách quyền riêng tư của CVCEC là chị Trang (trang công khai chỉ ghi chức danh + contact@cvcec.org); (3) giữ "cá cờ" ở baihoc Bài 3, 4, 5, 10; (4) đã duyệt câu mô tả 6 thanh; (5) 3 phim khampha giữ nguyên. ĐÃ ĐĂNG Chính sách bảo mật bản 2026-12-14 và Điều khoản bản 2026-12-14 (cổng 437fb71): thêm Giọng đọc mẫu VieNeu vào mục 6, sổ thay đổi, không đề nghị đồng ý lại (PHIEN_BAN_DIEU_KHOAN giữ 2026-12-07); Sổ tay ghi bản mới. Kiểm tra trực tiếp 390/1024 không lỗi. Sửa gấp Hát ca (gzip rỗng, hatca ab606c0).
- 14-12-2026 (CVCEC): ảnh tiếp tục làm bằng Canva như cũ (không dùng API trả phí, không vẽ tranh thay); Từ điển còn ~275 ảnh (~1 ảnh/giờ). 32 món 'Sắp có' của Ẩm thực Việt chưa có ảnh thật, chờ CVCEC chọn: (a) 1 ảnh món mỗi món hay (b) đủ bài Vào Bếp.
- 22-12-2026 · Nấu cùng Trâu Con: vẽ lại theo góp ý chị Trang (bỏ ảnh thẻ từ; nguyên liệu, dụng cụ vẽ phẳng 2D; thái bằng dao chặt từng nhát, lát rơi sang đống; thìa khuấy theo tay; đũa lật nem). ĐÃ ĐĂNG venhaem ad9a09e; chơi hết ở 390/1024 không lỗi. CHỜ chị duyệt.
- 22-12-2026 · Ẩm thực Việt: trò 4 "Nấu cùng Trâu Con" (mô phỏng nấu 2D), món mẫu Nem rán, 6 trạm (ngâm, thái, trộn + khuấy, cuốn, rán đúng lúc, bày đĩa). ĐÃ ĐĂNG venhaem fadaa67; chơi hết ở 390/1024 không lỗi; tệp trên trang thật khớp. Câu đọc đều đã có tệp giọng. CHỜ chị Trang chơi thử, duyệt rồi mới làm các món khác.
- 22-12-2026 · Cổng: bộ đếm lượt xem ẩn danh + mục "Lượt xem theo ngày" ở /quan-tri/, Chính sách bảo mật bản 2026-12-22 (#luot-xem). ĐÃ ĐĂNG cong 22d143d. CẦN chị Trang dán docs/firestore.rules bản 7 vào Firebase Console (Firestore → Rules → Publish) thì số mới bắt đầu ghi.
- 22-12-2026 · Ẩm thực Việt, xong: 100 ảnh cũ 12-11 (không còn ảnh gốc; chị Trang dặn không tốn tiền) gỡ chữ mờ chéo bằng cách ước lượng mẫu chữ chung từ chính các ảnh rồi gỡ ngược (không dùng AI trả phí), thẻ từ làm phẳng viền và nền trắng; dòng dấu mới (ảnh bước: góc dưới phải; thẻ từ: chữ xám nhỏ góc trên phải). ĐÃ ĐĂNG venhaem a39d278; kiểm 390/1024 không lỗi, 10/10 tệp mẫu khớp. Toàn bộ 274 ảnh của góc Ẩm thực Việt đã bỏ chữ mờ chéo. Một số ảnh bước còn vệt chữ rất mờ nếu nhìn sát.
- 22-12-2026 · Ẩm thực Việt, tiếp: chị Trang tải 125 ảnh gốc Canva lên Drive; khớp ảnh gốc với ảnh trên trang bằng so sánh hình (5 ảnh khác khung khớp bằng mắt), làm lại 138 ảnh với dòng dấu mới (ảnh món trang chủ và Vào Bếp, ảnh bước, thẻ từ). ĐÃ ĐĂNG venhaem 51afcfa, 1fc1b3c (?v=20261222); kiểm trang thật 390/1024 không lỗi, 12/12 tệp mẫu khớp. Còn 100 ảnh có từ 12-11 (ảnh bước và thẻ từ của Bò lá lốt, Bún mọc, Cơm chay, Cơm gà, Nem, Phở cuốn, Phở gà, Xèo chay) vẫn chữ mờ chéo: Drive không có ảnh gốc của nhóm này.
- 22-12-2026 · Ẩm thực Việt (chị Trang: chữ mờ chéo phủ kín ảnh, "lố bịch", chỉ cần một câu): dấu ảnh mới là một dòng nhỏ "Ảnh: © CVCEC · Trường Tiếng Việt Của Em" ở góc dưới phải (tools/anh-ai/gan-anh.py). ĐÃ ĐĂNG venhaem aa220b9: làm lại 36 ảnh Gemini từ ảnh gốc (32 món Sắp có, 4 thẻ từ), ?v=20261222; kiểm 390/1024 không lỗi, tệp trên trang khớp. Còn 232 ảnh cũ (124 ảnh Canva 12-12, 108 ảnh 12-11) vẫn chữ mờ chéo: kho không có ảnh gốc, bản gốc không dấu nằm trên Canva (máy Claude chỉ lấy được ảnh nhỏ 200 px) – cần chị Trang tải ảnh gốc từ Canva (hoặc chọn làm lại bằng Gemini).
- 20-12-2026 · Giọng người thu Đợt 1–2 (chị Trang nghe lại và duyệt cả hai đợt; chị phát hiện Nghe phân biệt vẫn giọng robot, đọc sai dấu): thay tệp robot bằng bản thu cho mọi câu có chữ trùng, thêm vào giong-ai/bo.txt. Gộp: cổng 7a89256 (2.183 tệp: Bảng âm, Luyện thanh, Nghe phân biệt 87/97 tiếng; giong-elio.js dựng lại 2.958 câu; 61 test đạt), baihoc d609a3bc (1.225 tệp chữ, vần, từ). Kiểm trang thật: tệp trên trang khớp tệp mới, Luyện nói và Bài 3 mở 390/1024 không lỗi. Còn giọng robot: gu, nhuê, ruê, phữ (thiếu trong bản thu Đợt 2) và 10 tiếng Nghe phân biệt chưa thu (năm, lăm, cau, rao, bàng, căn, tin, tinh, hạt, hạc) – chờ Đợt 3 / thu bổ sung.
- 20-12-2026 (CVCEC trả lời rà soát): (1) nút "Về trang chủ CVCEC" (đầu trang, chân trang, menu tài khoản) mở cùng tab, bỏ mũi tên ra ngoài và chữ "(mở tab mới)"; ĐÃ ĐĂNG cổng 131d140 (cong.js ?v=24, tai-khoan.js ?v=17), kiểm trang thật 390/1024 không lỗi. (3) Chị Trang đồng ý xoá nhánh claude/thu-am-mau (cổng); máy Claude vẫn bị chặn xoá nhánh, nhờ chị xoá trên GitHub cùng nhánh claude/nhan-dang-thu-am.
- 14-12-2026 (CVCEC chọn a): mỗi món 'Sắp có' 1 ảnh Canva (nhánh venhaem claude/anh-mon-sap-co, đang tạo, ~1 ảnh/giờ).
- 14-12-2026 (CVCEC: "Thay toàn bộ các banner", "Đồng ý hết, em tô tường và xoá cờ"): 17 tranh banner Trâu Con. Ảnh 10 (lớp học) đã tô tường bỏ lá cờ, ảnh chân dung và bảng "Năm điều Bác Hồ dạy"; ảnh 3 (hát ca) bỏ dải ruy-băng trong tay bạn nhỏ (banner-moi/10-sua.jpg, 3-sua.jpg). Chữ AI méo trong ảnh 8, 12, 15–18 giữ nguyên theo CVCEC. Ảnh 4 (Khám phá Việt Nam) có cờ trong ba lô: chờ CVCEC tạo lại, banner cũ giữ tới khi có. ĐÃ ĐĂNG: bộ mẫu mau-chung f4dd25a (v1/banner/*.webp 2 cỡ, data-ttv-banner, TTV.veBannerAnh); cổng b0e4c57 (trang chủ + 14 trang con, kiểm trực tiếp 390/1024 không lỗi). ĐÃ ĐĂNG 9 góc học (kiểm trực tiếp 390/1024: ảnh tải, không cuộn ngang, có Copyright): khobau 7223580, vuihoc 84219fd6 (Văn Miếu), baihoc 52913faa (xe buýt cho Tiếng Việt cơ bản, Văn hoá truyền thống cho ?phan=van-hoa), hatca 251246e, truyencotich 74796bb, nguphap 092a974, venhaem ad3c37b, cuocsong e1bb964 (chỉ trang chủ; kho.html giữ banner cũ), trienlam eb7feb8. Còn: Khám phá Việt Nam chờ ảnh không cờ; /quan-tri/ giữ cảnh cũ.
- 14-12-2026 (CVCEC: "banner toàn thấy được có một phần trên"): ĐÃ ĐĂNG mau-chung 998315f – banner hiện trọn tranh ở mọi cỡ màn (bỏ giới hạn 440px, chỉ cắt khi cao quá 80% màn hình), thẻ tên góc nằm ngay dưới tranh, không đè (bộ mẫu ghi đè lề âm của cổng và 9 góc). Thêm tranh kham-pha (CVCEC vẽ lại, không có cờ; bản gốc banner-moi/4-moi.jpg). ĐÃ ĐĂNG khampha-vietnam 985c690 – banner ảnh kham-pha. Hết việc banner (chỉ /quan-tri/ giữ cảnh cũ).
- 14-12-2026 (CVCEC: "sửa chỗ lệch trên cvcec.org và cổng vietclass"): ĐÃ ĐĂNG cong-truong-tieng-viet 54f211d – trang chủ: nhãn "Chuẩn đào tạo" → "Lộ trình theo bậc", Bậc 3–5 "Đang có" (thêm Bậc 5), điện thoại 2 hàng 3 ô; cong.css?v=26. cvcec-website e357cf7 (kho mới thêm vào phiên) – trang Vietnamese School, Our impact, Leading Urban Change: bỏ "national curriculum"/"curriculum-aligned", thay dòng sách Vui học bằng Tiếng Việt theo bậc – Chương trình CVCEC (62 bài + 10 đọc – viết), 24 gợi ý hoạt động, Ẩm thực không ghi số món; dựng bằng PREVIEW=1 như bản đang chạy (trang đang để noindex), giữ CNAME. CHƯA sửa: leadingurbanchange.cvcec.org (kho riêng), số bài 436 và 1/15 vs 1/16.
- 14-12-2026: bộ slide gửi ILE/Bộ GD Ontario (https://claude.ai/artifact/Bemd5apY8NeH5zn6GsfW3L, 14 slide) và trailer 87 giây (bản ngang, dọc) đã giao. Phát hiện khi quay: thẻ Kho báu trống ảnh ở trang Văn hoá Việt; Kho báu khen chưa theo nhãn chuẩn; Luyện thanh còn giọng Kore; có góc gọi googletagmanager.com – chờ CVCEC cho sửa.
- 15-12-2026 (CVCEC: "sửa tiếp 4 lỗi"): ĐÃ ĐĂNG khobautiengviet 139d88f – lời khen mở đầu bằng "Đúng rồi!"/"Correct!". Ba mục còn lại không phải lỗi: (1) googletagmanager/designsystem.ontario.ca là từ trang ontario.ca agent nghiên cứu mở cùng lúc; quét 19 trang trường không có yêu cầu nào tới công cụ theo dõi, cổng chỉ nạp Firebase app/auth/firestore. (2) Thẻ Kho báu ở /van-hoa/ có ảnh (lazy, quay video lúc chưa tải). (3) luyen-noi/audio/kore đã là giọng VieNeu 943/943 (thư mục giữ tên cũ).
- 15-12-2026 (CVCEC: "Đồng ý theo đề xuất của em, làm phiếu trên cổng"): bản nháp https://claude.ai/artifact/ST2T2haPyCqCxgboHAX68h. Nhánh cong-truong-tieng-viet claude/khao-sat-phu-huynh 8acb9dd – /khao-sat/phu-huynh/ (15 câu, ẩn danh, không đăng nhập), luật Firestore bản 7 (khaoSat/phuHuynh-2026/traLoi, ai cũng tạo được đúng khuôn, chỉ quản trị viên đọc), khối số liệu gộp ở /quan-tri/ (dưới 10 phiếu không hiện), xoá 24 tháng sau ngày đóng (tools/xoa-tai-khoan-cu.js), Chính sách bảo mật 2026-12-16 mục 4a. CHƯA GỘP: chờ CVCEC chọn ngày mở phiếu và dán luật bản 7.
- 15-12-2026 (CVCEC: "chưa mở phiếu, để sau kiện toàn chiến lược đã"): TẠM DỪNG phiếu khảo sát phụ huynh. Nhánh claude/khao-sat-phu-huynh (8acb9dd) giữ nguyên, KHÔNG gộp, KHÔNG dán luật bản 7, Chính sách bảo mật vẫn bản 2026-12-14. Khi mở lại: chốt ngày, đổi ngày chính sách 2026-12-16 thành ngày mở, rà nhãn EN, quyết có bắt đồng ý lại không.
- 15-12-2026 (CVCEC: "ghi rõ giai đoạn hai từ 12.2026… Nhóm Bamboo không tham gia giai đoạn này nữa, sửa và up lên trang luôn"): ĐÃ ĐĂNG cong-truong-tieng-viet f262b63 – /gioi-thieu/ khối Bản quyền: Giai đoạn 2 (từ 12-2026) tài nguyên do bà Phan Thị Quỳnh Trang và bà Hoàng Minh Hà phát triển, công nghệ do nhóm công nghệ CVCEC; đội ngũ cũ và Bamboo Tech ghi là Giai đoạn 1 (đến 11-2026). LƯU Ý: video Tập viết của baihoc (truong-tieng-viet chung/net-chu.js, VIDEO_GOC) vẫn tải từ bucket.bambootech.fi – cần chuyển về kho của CVCEC nếu Bamboo ngừng hỗ trợ.
- 15-12-2026 · baihoc (truong-tieng-viet): chuyển 38 video Tập viết "Xem cô viết" + ảnh bìa (4,4 MB) từ máy chủ Bamboo Tech về kho, chung/video/tap-viet/; VIDEO_GOC = '/chung/video/tap-viet/'. Đã kiểm tra trên trang thật ở 390/1024, trang không còn gọi bambootech.
- 16-12-2026 · Ảnh minh hoạ chuyển từ Canva sang Gemini (chị Trang duyệt): robot "Robot ảnh Gemini" trên GitHub (cong-truong-tieng-viet, .github/workflows/anh-gemini.yml, secret GEMINI_API_KEY, dự án AI Studio "Dự án Gemini mặc định"). Đợt 1: 152 ảnh Từ điển đã gắn và gộp lên trang (315 từ có hình). Hết tiền trả trước sau khoảng 156 ảnh; còn 51 ảnh Từ điển (gồm 11 ảnh tạo lại) và 31 ảnh món Sắp có, chờ chị Trang nạp thêm. Robot gặp lỗi 402 là dừng và báo.
- 16-12-2026 · Robot ảnh Gemini đợt 2 (sau khi chị Trang nạp thêm): xong hết. Từ điển 368 từ có hình (mục 56–261 đủ; 13 ảnh làm lại sau khi duyệt). Ẩm thực Việt: đủ 32 món Sắp có có ảnh ở trang chủ (venhaem img/dish/sap-co/, có dấu chìm CVCEC). Ảnh Canva cũ (mục 7–55 Từ điển, 4 thẻ từ) không cần tải nữa nếu làm lại bằng Gemini – chờ chị Trang quyết. Còn chưa làm: 34 từ chỉ người, nghề (cần CVCEC quyết định cách vẽ).
- 16-12-2026 · Robot ảnh Gemini, 56 mục Từ điển đầu danh sách (thay ảnh Canva chưa tải): làm được 33 ảnh thì hết tiền; 30 ảnh đạt đã gắn (398 từ có hình), 3 ảnh làm lại (sữa, quả bóng, cơm). Còn 20 ảnh + 6 mục dùng chung ảnh, chờ chị Trang nạp thêm. Lỗi của em khi gộp: một lần gộp đưa dấu xung đột vào tools/anh-gemini/viec.tsv lên main (chỉ tệp việc của robot, không ảnh hưởng trang học), đã sửa ngay (fdc9b77).
- 16-12-2026 · Robot ảnh Gemini: xong 56 mục đầu danh sách Từ điển. Từ điển có 424 từ có hình; cả danh sách đợt 2 mục 1–261 đã có ảnh. Còn 34 từ chỉ người, nghề chờ CVCEC quyết định cách vẽ.
- 16-12-2026 · Robot ảnh Gemini: 34 từ chỉ người, nghề vẽ tranh phẳng kiểu sách thiếu nhi (chị Trang duyệt làm luôn, không cần mẫu); vẽ lại hoàng hậu (góc đen), học sinh (bỏ khăn quàng đỏ). Từ điển có 458 từ có hình: xong toàn bộ danh sách hình đợt 2 (319 mục).
- 15-12-2026 · Vào Bếp (venhaem, gộp c23582b): thêm 4 thẻ từ ảnh Gemini (gạo nếp, quả gấc, gạo tấm, rau ngổ); Xôi gấc, Cơm tấm, Canh chua đủ 8 thẻ từ. Gạo nếp, rau ngổ vẽ lại 1 lần (lần đầu ra viên bột, lá giống ngải giấm). Đã kiểm trang thật 390/1024. Ảnh gốc gộp vào cong-truong-tieng-viet (8d19829).
- 15-12-2026 · Email Bộ Giáo dục Ontario: tra INFO-GO, văn phòng vùng Toronto (Field Services Branch) do Dr. Carolyn Albanese (Acting Manager) phụ trách; danh bạ không ghi Education Officer nào lo TDSB. Hai bản nháp Gmail chờ chị Trang gửi: phòng ILE của TDSB (ile_ah@tdsb.on.ca) và văn phòng vùng Toronto. Slide sửa: CVCEC chỉ cung cấp trợ giảng tình nguyện, giáo viên do học khu tuyển và trả lương (điều kiện cấp tiền IILE, hướng dẫn ghi danh 2025-26).
- 15-12-2026 · Tab "Tài nguyên" / "Resources" trên cổng (chị Trang duyệt; cong-truong-tieng-viet gộp ecda1fc): trang /tai-nguyen/ gom 154 phiếu bài tập in được của baihoc (68 phiếu âm, 86 phiếu đọc; Bài 1–2 chưa có phiếu), tìm theo số/tên bài, lọc loại phiếu, song ngữ, link cùng tab. Menu trên 9 mục, cong.css chỉnh cho vừa 1024 (xuống 2 hàng ở 761–1320px). Dữ liệu sinh bằng tools/tao-tai-nguyen.js. 121 test đạt; kiểm trang thật 390/1024. Slide (classroom) đổi dòng phiếu in thành "154 printable homework sheets · vietclass.cvcec.org/tai-nguyen/".
- 16-12-2026 · Hồ sơ bảo hộ (Việt Nam, Canada): rà 12 kho (lõi đủ; còn dở: Ẩm thực 18/53 món, 0/24 video giảng viên hatca, video Truyện còn giọng Elio, giọng người thu). Soạn tài liệu "Hồ sơ bảo hộ – văn bản mẫu" (https://claude.ai/artifact/16XGQxGJ26gLFBX1xt3hba): danh mục giấy tờ, 6 văn bản mẫu (chuyển nhượng hoạ sĩ Nguyễn Thế Bảo, cô Hà, đồng ý cha mẹ Triển lãm, thoả thuận tình nguyện viên, uỷ quyền đại diện VN, tuyên bố nguồn gốc có ghi phần AI), danh mục 13 tác phẩm, câu hỏi cho luật sư. Chị Trang chốt: Ngữ pháp = tác phẩm phái sinh; Triển lãm theo đồng ý cha mẹ; không nhận quyền thơ Tản Đà và văn học dân gian. Chưa ký, chưa nộp.
- 17-12-2026 · Sửa âm đọc theo góp ý của giáo viên (chị Trang duyệt 4 bước): (1) tools/am_tieng_viet.py dựng lại âm tiếng Việt cho chữ, vần, tiếng đứng riêng bị VieNeu đọc sang tiếng Anh (e, ê, u, im, uô/ua…; vần tắc đọc thanh sắc); (2) tiếng đứng riêng đọc tối đa 4 lần, đo cao độ giữ lần đúng thanh, chưa chắc thì ghi giong-ai/vieneu-kiem-tra.tsv "thanh chưa chắc – cần người nghe"; (3) Luyện thanh: robot đọc sẵn 2.043 tiếng mở đủ thanh (không dùng giọng máy); (4) gi đọc "giờ" (Bảng âm, baihoc dong-co.js, bộ mẫu cvcec-chung.js). Gộp: cong 25736cb, baihoc 0454cbc1, mau-chung f09a81e. Đồng thời ghim tokenizers<1 ở robot giọng của cả 10 kho (bản 1.0 ra 15-12-2026 làm VieNeu lỗi). Robot đang tạo lại khoảng 2.365 câu (cổng) và 4.037 câu (baihoc), cần vài giờ.
- 17-12-2026 14:16 UTC · Robot giọng xong: Luyện nói 2.976/2.976 câu; Tiếng Việt cơ bản 12.033/12.730 (697 tệp cô Hà giữ nguyên). Còn 159 tệp cần người nghe lại (74 cổng, 85 baihoc), danh sách gửi chị Trang. Trang thật Luyện nói và Bài 1 mở tốt ở 390px và 1024px, không lỗi.
- 17-12-2026 tối · Giọng tiếng đứng riêng đọc "chậm hẳn" (chị Trang chọn mẫu 3): kéo chậm ~1,7 lần giữ cao độ, tắt dần, nghỉ 0,25 s. Sửa thêm trong lúc chạy: thư viện tokenizers 1.0 làm robot lỗi (ghim <1 ở 10 kho); bỏ hạ temperature (làm sắc/ngã phẳng); chỉ đưa thẳng chuỗi âm cho tiếng bị đọc sai; bỏ tiếng "tách" cuối tệp (rubberband smoothing); cắt phần đọc lặp ("cân… cân"); ~40 câu Trâu Con nhắc vần (âc → "a circumflex") đọc đúng tiếng Việt; tiếng còn lỗi đọc lại tối đa 10 lần (giong-ai/lam-lai.txt). Rà soát cuối: Luyện nói 2.365 tiếng đứng riêng, Tiếng Việt cơ bản 3.979: còn 17 tệp cần người nghe (gửi chị Trang danh sách). Trang thật mở tốt ở 390 và 1024 px.
- 18-12-2026 · Giọng người thu cho Bảng âm và Luyện thanh (chị Trang chê toàn bộ âm, vần đứng riêng của robot đọc sai; thử VieNeu cách A/B, tìm FPT.AI, dhigh.net (chỉ bán lại VieNeu, ElevenLabs…) đều không dùng). Chị Trang tự thu 171 tiếng (phụ âm đầu, nguyên âm, vần) trên máy Mac; em cắt từng tiếng, lọc ồn, chỉnh âm lượng, xếp đúng chữ nhờ máy nhận dạng (wav2vec2 chạy trên GitHub Actions), chị Trang nghe lại và duyệt "đúng hết". Gộp: cong 48606af (170 tệp, giong-ai/bo.txt mới để robot không ghi đè), baihoc d1b1785d (69 tệp chữ cái, nguyên âm, thêm vào bo.txt). Vần "iêp" chị Trang thu bổ sung, gộp cong 4850733: đủ 171/171 tiếng. Đã kiểm trang thật (tệp trên trang khớp tệp mới; Luyện nói 390/1024 không lỗi). Nhánh tạm claude/nhan-dang-thu-am (có bản thu gốc) chưa xoá được từ phiên này, nhờ chị Trang xoá trên GitHub.

## 22-12-2026 – Ẩm thực Việt: song ngữ thật + trò nấu ăn Canvas (venhaem)
- Song ngữ (7594c54): trang chủ và Vào Bếp luôn hiện cả tiếng Việt và tiếng Anh (không còn tự chuyển hết sang tiếng Anh theo máy); thêm lời giới thiệu, ý nghĩa tiếng Việt cho 18 món. Chờ CVCEC xem câu dịch: bò lá lốt ghi "pan-fried" (thường nướng than), chuyện phở gà 1930 là truyền miệng, nhân mì Quảng chưa đủ.
- Trò "Nấu cùng Trâu Con" làm lại bằng Canvas theo ảnh mẫu của CVCEC (31f8a20): vao-bep/nau/ (nau-canvas.js, manifest.json, HUONG-DAN.md, trang chạy thử index.html). 6 chặng Nguyên liệu → Thái & cắt nhỏ → Trộn → Cuốn → Rán (thanh chín vàng, lật, cháy) → Thành phẩm. Ảnh thay được qua manifest.json, thiếu ảnh thì tự vẽ. Âm hiệu ứng Web Audio có nút tắt. Dùng Trâu Con thay nhân vật trong ảnh mẫu. Khoá sao giữ nguyên vaobep-stars-v1 (cook). Đã thử trọn bài ở 390 và 1024, không lỗi; md5 trang thật khớp.

## 23-12-2026 – Nấu cùng Trâu Con: tranh hoạt hình Canva (venhaem ad8a68a)
- Theo góp ý CVCEC (hình vẽ tay chưa đẹp): 18 tranh do Canva AI vẽ cùng một nét (cà rốt, hành khô, mộc nhĩ ở 3 trạng thái nguyên/thái/cắt nhỏ; thịt, miến, trứng, chanh, bánh đa, bát nhân, nem sống, nem rán, nước chấm), cắt nền trong suốt, nén 600 px (tổng 756 KB) ở vao-bep/nau/assets/.
- Hình động: thái thì củ hụt dần và lát hiện ra; cắt nhỏ thì lát chuyển dần thành hạt lựu; cuốn nem gấp mép dưới, gấp hai bên, cuộn lên; rán thì nem rung trong dầu, vàng dần, nảy lên khi lật, quá lửa thì sẫm lại.
- Còn thiếu tranh Canva cho dụng cụ (thớt, dao, chảo, bát, đĩa) và nền bếp: Canva báo hết lượt vẽ AI; tạm vẽ lại bằng mã cho cùng nét viền. Đã thêm export-download.canva.com vào môi trường (chị duyệt).
- Gợi ý rõ khi rán (195f5cd, CVCEC 23-12-2026): bong bóng "Chờ nem vàng…" rồi "Chạm vào chảo để LẬT / VỚT RA" (song ngữ), tay chỉ nhấp nháy, vòng sáng trên chảo, mũi tên đỏ chỉ vùng vàng.
- Câu lệnh theo bài (a5dca25, CVCEC 23-12-2026): 6 chặng Ngâm → Thái → Trộn → Cuốn → Rán → Ăn; tiêu đề và lời đọc mỗi chặng là đúng câu "Cách làm" của bài (đọc một lần, có tệp giọng); mỗi từ khoá chỉ đọc một lần trong cả trò (trước đây "mộc nhĩ" đọc 4 lần). Thêm chặng Ngâm (thả miến, mộc nhĩ vào bát nước) và chặng Ăn (bày bún, rau sống, nước chấm; chanh là bẫy). Tranh bún tạm vẽ bằng mã.

## 23-12-2026 – Kiểm tra độc lập toàn trang trước khi gửi trường
- Một agent kiểm tra riêng (chỉ đọc) rà cổng + 11 góc, ~220 lượt mở trang ở 390/1024, VI/EN: 0 lỗi nghiêm trọng, 4 nên sửa, 7 nhỏ, 5 cần xác minh. Không lỗi JS, không trang trắng, không tràn ngang; 204 link cvcec.org đều 200.
- Đã sửa: trò nấu nem hết 10 lỗi 404 (chỉ nạp ảnh đã có), nhãn to hơn trên điện thoại (venhaem bcb109a); Kho báu "Có chí thì nên" thay lá cờ đuôi nheo bằng ngôi sao (khobautiengviet ec14141).
- Không phải lỗi: 428 câu Khám phá VN chưa có tệp là câu tiếng Anh (cố ý đọc giọng máy); 697 câu baihoc nằm trong bo.txt (thơ cô Hà, câu chờ thu âm người thật).
- Chờ CVCEC quyết: câu "ăn rượu nếp" (baihoc bài 86, Tết Đoan Ngọ); dây cờ trang trí (bunting) ở trò nấu nem và banner Triển lãm; tên "Khai Minh Đức" ở /gioi-thieu/ và /dieu-khoan/ (ghi nguồn giáo trình).
- Đã khởi động trò nấu ăn cho 17 món còn lại: PROMPT-ANH.md (17 tờ tranh, 237 hình); tờ dụng cụ bếp chung đã vẽ (Canva MAHejLqnzy8), chờ lượt Canva để xuất bản lớn.
- 23-12-2026 · Giọng người thu Đợt 3 (Tiếng Việt cơ bản, 2.748 tiếng một âm tiết, bản thu 67 phút qua Drive): cắt đúng 2.748 đoạn, ghép bằng máy đo thanh. Dùng 2.625 tiếng → baihoc 2.704 tệp (f630895f), cổng 11 tệp Nghe phân biệt/Luyện thanh (9e795e8); ghi bo.txt nên robot không ghi đè (đã kiểm lượt robot sau đó). Trang thật khớp tệp mới. Còn giọng tạm: 97 tiếng máy nghi lệch + 26 tiếng không thấy + 7 tiếng Luyện nói (năm, lăm, rao, gu, nhuê, ruê, phữ) → /home/user/thu-am/thu-bo-sung-sau-dot-3.md (130 tiếng).
- 23-12-2026 · Nấu cùng Trâu Con: tờ dụng cụ bếp Canva đã xuất và cắt (thớt, dao, thìa, muôi, bát, chảo, chảo dầu, nồi, đĩa, bát phở, bếp than, chõ, rau, bún, bát nước, nia) – venhaem d9e22bb. Còn thiếu nền bếp.
- 23-12-2026 · Thu bổ sung sau Đợt 3 (130 tiếng, có lọc ồn: afftdn + cổng ồn): baihoc 130 tệp/124 tiếng (8b384ce3), cổng lăm, rao, gu, nhuê, ruê, phữ (5e72d2d). Hết các tiếng đứng riêng còn giọng robot.
- 24-12-2026 · Nấu cùng Trâu Con: khung chung cho mọi món (nau/cong-thuc.js; chặng tha/bien/nau; tiêu đề = câu Cách làm; thử nau/?mon=<mã>), Bún chả (cb88cd6) và Phở bò lên trang, tranh Canva. Còn 15 món, mỗi món 1 tờ tranh (2 lượt Canva).
- 25-12-2026 · Nấu cùng Trâu Con: Cơm tấm lên trang (venhaem 90bd66a). Gỏi cuốn đã vẽ (Canva MAHewFRQk8Q), công thức ở nhánh claude/nau-goi-cuon, chờ lượt Canva để xuất.
- 25-12-2026 · Gỏi cuốn lên trang (venhaem 58af310). Bánh mì đã vẽ (Canva MAHewootCNI), công thức ở nhánh claude/nau-banh-mi, chờ lượt Canva. Công cụ: scratchpad/sprite/gan.sh <món> (cắt, nén, manifest, mở món, chơi thử).
- 25/26-12-2026 · Bánh mì lên trang (venhaem 435b141). Phở gà đã vẽ (Canva MAHe08CSkrs), công thức ở nhánh claude/nau-pho-ga, chờ lượt Canva. Đã có 6 món: Nem rán, Bún chả, Phở bò, Cơm tấm, Gỏi cuốn, Bánh mì.
- 26/27-12-2026 · Phở gà (venhaem d0bdceb, kèm bỏ vệt thừa trên tranh nồi, chảo, bát nước) và Bún bò Huế lên trang. Đã có 8 món.
- 27-12-2026 · Mì Quảng lên trang. Đã có 9 món.
- 27-12-2026 · Canh chua lên trang. Đã có 10 món.
- 27-12-2026 · Xôi gấc lên trang. Đã có 11 món.

### 2y. Rà soát hằng tuần 27-12-2026
- ✅ Xong từ tuần trước: nút "Về trang chủ CVCEC" mở cùng tab (cổng 72228be); 11/18 món Nấu cùng Trâu Con chơi được; giọng người thu Đợt 3 và thu bổ sung đã lên trang.
- 🟡 Mới: bộ đếm lượt xem (cổng cdffa69) bị Firestore trả 403 ở mọi trang cổng → cần chị xuất bản luật Firestore bản 7 (docs/firestore.rules của cổng). Không ảnh hưởng người học.
- 🟡 Còn chờ chị: xoá nhánh cổng claude/nhan-dang-thu-am (có bản thu gốc) và claude/thu-am-mau; quyết "ăn rượu nếp" (baihoc bài 86), dây cờ trang trí, tên "Khai Minh Đức" ở /gioi-thieu/ và /dieu-khoan/.
- 28-12-2026 · Chị Trang quyết (sau rà soát 27-12): GIỮ câu "ăn rượu nếp" ở baihoc bài 86 (món ăn của ngày Tết Đoan Ngọ); GIỮ dây cờ trang trí ở trò nấu ăn và banner Triển lãm; BỎ tên Khai Minh Đức ở /gioi-thieu/ và /dieu-khoan/ (cổng 5658954, trang thật đã hết tên). Luật Firestore bản 7 và xoá 2 nhánh cổng (nhan-dang-thu-am, thu-am-mau): máy Claude bị chặn (GitHub 403, không có khoá Firebase) → chờ chị làm tay.
- 28-12-2026 · Luật Firestore bản 7 đã xuất bản (chị Trang, so từng dòng với bản 6 trước khi đăng). Kiểm tra: mở trang chủ cổng, lệnh ghi bộ đếm lượt xem trả 200 (trước đó 403). Còn chờ: chị xoá 2 nhánh cổng nhan-dang-thu-am, thu-am-mau.
- 28-12-2026 · Chè bắp lên trang (venhaem 6dfcf2e). Đã có 12 món. Chị Trang sẽ tự vẽ 6 món còn lại trên Gemini (Bún mọc, Cơm gà, Phở cuốn, Bò lá lốt, Cơm chay, Bánh xèo chay) bằng prompt trong vao-bep/nau/PROMPT-ANH.md rồi gửi ảnh; gan.sh nay tự phóng ảnh nhỏ lên 1600px, nhận HANG=3 cho tờ 3 hàng, và bỏ mảnh vụn của ô bên cạnh.
- 28-12-2026 · Đủ 18 món Nấu cùng Trâu Con: 6 món cuối (Bún mọc, Cơm gà, Phở cuốn, Bò lá lốt, Cơm chay, Bánh xèo chay) dùng tranh chị Trang vẽ bằng Gemini (venhaem 03bf5d7). Chơi thử 1024/390 không lỗi. Còn thiếu: nền bếp (bg_kitchen); vẽ lại 'bánh mì đã xẻ'.
- 28-12-2026 · Ẩm thực Việt mở bài Vào Bếp cho cả 32 món 'Sắp có' (8 từ, 6 bước, song ngữ; chữ do trường soạn) – đủ 50 món (venhaem dd2d246). Thêm 313 câu cho robot giọng VieNeu. Ảnh bước/ảnh từ mới và trò nấu chờ chị Trang vẽ Gemini (lệnh: venhaem nhánh claude/anh-32-mon, tools/anh-ai/32-mon/PROMPT-GEMINI-32-MON.md; 92 tranh).
- 28-12-2026 · Hát cùng Trâu Con – Xỉa cá mè: chị Trang báo bài thiếu; thêm câu kết “Ở nhà nấu bếp” (bản 6 câu phổ biến), sửa cách chơi, thẻ từ, câu hỏi (hatca d89ad54). Tạm giọng máy tới khi robot VieNeu đọc xong câu 6 và cả bài.
- 28-12-2026 · Hát cùng Trâu Con – Trống cơm: chị Trang báo sai lời; sửa theo bản phổ biến (đối chiếu dotchuoinon.com, t-van.net – chị cho phép thêm 3 trang vào mạng), 10 câu, thêm thẻ từ con xít / lim dim / khách tang bồng (hatca cb16651; Sổ tay cổng sinh lại gợi ý). Tạm giọng máy tới khi robot VieNeu đọc lại.
- 28-12-2026 · Hát cùng Trâu Con: 12 bài có bản thu giọng chị Trang cho “Nghe cả bài”/nghe thử (hatca 2b67183; lọc ồn, cắt lặng, cân âm lượng; bo.txt chặn robot ghi đè). 4 tệp chưa rõ tên bài (chờ chị Trang cho biết). Chờ chị quyết việc gắn bản hát mẫu YouTube.
- 28-12-2026 · Hát cùng Trâu Con: thêm 7 bản thu chị Trang (hatca) – 19/24 bài có giọng người thật cho Nghe cả bài; 5 bài hát ru/dân ca (Ru em, Trống cơm, Cái ngủ, Ru con, Ví dầu) chờ chị gửi link YouTube để gắn nút nghe mẫu (bấm mới tải, youtube-nocookie). 4 tệp Hollywood Ave 61–64 không dùng (chị gửi lại có tên).
- 28-12-2026 · Tin tức cổng: thêm 6 bài (Báo Tin tức 03-12, 02-12, 22-07 'Người xây nhịp cầu…' về chị Trang; Vietnam+ 03-12; SGGP 01-11, 26-04). Ảnh có cờ thay bằng bìa chung. Podcast VTC News: chưa tìm được link (tìm kiếm của vtcnews.vn bị chặn ở máy) – chờ chị gửi link. Bài Việt Nam News 'learning tradition gets Canadian reboot' chặn máy (403) – chưa thêm.
- 28-12-2026 · Đồng bộ báo chí: cổng (vietclass) thêm 9 mục có trên cvcec.org (CBC 20-12, Vietnam+ EN 04-12/18-11/13-11, Việt Nam News 13-11, Báo Tin tức 20-11 Áo dài, Thanh Niên 16-11, SGGP EN 01-11, TTXVN EN 22-07) – cong 013cdfb; cvcec.org thêm Việt Nam News 13-11, số bài 56→57 (EN+VI, CLAUDE.md) – cvcec-website afaf693.
- 28-12-2026: Podcast VTC News “Vietnamese EP2 – Văn hoá Việt đã giúp chúng tôi tự tin bước ra thế giới” (Facebook reel) lên Tin tức của cổng (đầu danh sách tiếng Việt + dải Phóng sự trang chủ) và trang News cvcec.org (thẻ Phóng sự video, 9 → 10 video, cập nhật CLAUDE.md). Ngày ghi tạm 12-2026 theo ý chị (Facebook không hiện ngày cho máy).
- 28-12-2026: hatca – nút “Nghe bản hát mẫu (YouTube)” (youtube-nocookie, chỉ tải khi bấm, ghi tên kênh) cho ly-cay-bong 2bt9ZYSrBKY, trong-com S43wSzXRtbQ, ly-con-sao sjnPZ1o_fvc, ru-con JOc6-WTtkyk, vi-dau Gv6jR79-OI0 (link chị Trang gửi, chưa nghe kiểm tra); ở bước Nghe và bước Học hát khi chưa có video giảng viên – hatca 8e52781. Cần chị nghe lại; cân nhắc ghi YouTube vào Chính sách bảo mật.
- 28-12-2026: Chính sách bảo mật cổng bản 2026-12-28 (chị Trang đồng ý): thêm dòng YouTube ở mục 6 (VI/EN) cho nút bản hát mẫu hatca, ghi thay đổi ở mục 14; Guide book đổi số bản. PHIEN_BAN_DIEU_KHOAN giữ 2026-12-07 (không đề nghị đồng ý lại).
- 28-12-2026: hatca Trống cơm – bản chị Trang thu thay audio/trong-com/ca-bai.mp3 (lọc ồn, 33,6 giây), thêm vào giong-ai/bo.txt (20 dòng) – hatca 38ccfe7, md5 trang thật khớp. Nút YouTube bản hát mẫu vẫn giữ.
- 28-12-2026: hatca Ru em (Huế, ly-cay-bong) – bản chị Trang thu thay audio/ly-cay-bong/ca-bai.mp3 (lọc ồn, 12,6 giây), thêm vào bo.txt (21 dòng) – hatca 6edd22f, md5 trang thật khớp.
- 28-12-2026: hatca Cái ngủ (ly-con-sao) – bản chị Trang thu (12,6 giây) – hatca 009dba8, md5 khớp.
- 28-12-2026: hatca Ví dầu – bản chị Trang thu (13,8 giây), bo.txt 23 dòng; Cái ngủ đổi bản hát mẫu YouTube sang RLZXOTOwqX0 (SOHATV); sửa tên kênh Ru em (Kết Nối Huế Thương), Trống cơm (NS Văn Hanh DCQHBN) – hatca 2564057, md5 khớp. Cả 5 bài hát ru/dân ca đã có bản chị thu.
- 01-01-2027 (góp ý chuyên môn, PDF "Trường Tiếng Việt của em"): (1) chú thích “ngu si” dưới khổ thơ, VI/EN – baihoc/Văn hoá TT (truong-tieng-viet 58a84875) và cuocsong Lên Sáu Bài 2 (0b109a7); (2) nem rán nhắc chả giò miền Nam và biến tấu – venhaem 6228b5b; (3) thẻ trò chơi baihoc gọn chữ, mô tả ẩn sau nút “?” – truong-tieng-viet a1db0bb9; (4) lời cô giảng sáng theo câu, đoạn khác mờ – cuocsong c509f48; (5) hatca 46 câu lẻ của 9 bài cắt từ bản chị Trang thu, bo.txt 69 dòng – hatca 94cb8d5; (6) viết lại 118 lời “Thơ nói gì?” theo lời giảng cô Hà, robot đọc lại – truong-tieng-viet 17b6f57e. Đã kiểm tra trang thật. Gửi chị danh sách 110 câu hát lẻ (14 bài) và 60 câu Kho báu cần thu.
- 01-01-2027 (tiếp): cuocsong sân khấu hoạt hình lời cô giảng (Trâu Con nhún, câu đang nói hiện to, chữ sáng dần) – 299ecb1; venhaem nem rán phần Ý nghĩa nhắc chả giò – 3fc0491; cổng Luyện nói đánh vần vần tắc “thờ – ách – sắc – thách” (9a3759eb) và dùng tệp vần chị thu thay giọng máy, cắt lại 3 tệp kore (bf3bafbf); baihoc bỏ đọc lặp theo rà soát độc lập (đúng rồi chỉ khen, đọc xong mới sang đề; tiếng khoá trùng từ khoá đọc 1 lần; cắt lại 10 tệp; bỏ tu-saoj để thu lại) – 54c86185; sửa theo rà soát lần 1 (tên tệp giọng dài, 9 lời Thơ nói gì, tách câu) – truong-tieng-viet 2c4735e9, cuocsong 4679343.
- 01-01-2027: Ảnh Ẩm thực Việt – chị Trang quyết định giữ ảnh AI minh hoạ, KHÔNG thay ảnh Wikimedia Commons (ảnh Commons không đồng nhất với bài học). Chưa có thay đổi ảnh nào được đưa lên; đã xoá bản tải tạm.
