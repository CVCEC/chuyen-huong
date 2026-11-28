# SỔ THEO DÕI – Trường Tiếng Việt Của Em

> Nguồn duy nhất về **việc gì đang dở, ai đang chờ ai**. Phiên "🏫 TRUNG TÂM ĐIỀU PHỐI" đọc tệp này trước mỗi lệnh và cập nhật nó sau mỗi việc.
> Quy tắc làm trang vẫn nằm ở `CLAUDE.md` của kho CVCEC/mau-chung (không chép lại ở đây).
> Cập nhật lần cuối: 28-11-2026.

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

## 2. Việc tồn đọng (gom từ 17 phiên cũ)

Mức: 🔴 có thể mất công sức · 🟠 đã làm xong nhưng chưa lên trang thật · 🟡 chờ chị Trang · ⚪ cần kiểm tra trên iPad

| # | Mức | Kho | Việc | Đang chờ |
|---|---|---|---|---|
| 1 | 🔴 | CONG | Đợt 2 Hoạt động HD13–HD24 (+857 dòng) **chưa commit**, chỉ nằm trên máy của phiên "Cổng hoạt động tiếng Việt" (lỗi do hết hạn mức) | Mở lại phiên đó sau khi hạn mức được làm mới, gõ: "Commit và đẩy ngay phần HD13–HD24 lên nhánh". Nếu máy đã bị thu hồi thì phải soạn lại |
| 2 | 🔴 | COTICH | Commit "Học thử" Truyện cổ tích **chưa đẩy** (nhánh `ban-va-hoc-thu-cotich` trên máy phiên "Lệnh làm bài học thử Kho báu") | Như trên, hoặc soạn lại |
| 3 | 🟠 | NGUPHAP + MAU | Nhánh `claude/determined-clarke-qykkpm`: Vinataba → Vinamilk, nút 🔊 Nghe, ảnh trau-flag | Chị duyệt rồi gộp vào main |
| 4 | 🟠 | HATCA | PR https://github.com/CVCEC/hatca/pull/2: bỏ giọng AI cho bài 17–24 | Chị duyệt rồi gộp |
| 5 | 🟠 | COTICH + MAU + NGUPHAP + KHOBAU | Nhánh `claude/bao-cao-hoc-tap`: ghi kết quả từng câu | Thử trên iPad rồi gộp (phải gộp MAU trước) |
| 6 | 🟠 | KHOBAU + CONG | Nhánh `claude/nice-planck-7ru1lr`: Học thử cho khách | Gộp; sau đó thêm `baiThu:"t01"` ở cổng, đổi v=28 → v=29 |
| 7 | 🟠 | CONG + MAU | 7 nhánh luyện nói/luyện thanh cũ (`luyen-noi-bang-am`, `luyen-thanh-*`, `xuong-giong-theo-nhom`, `amazing-curie-ncmsg7`) | Phiên điều phối so sánh với main: gộp nhánh còn giá trị, xoá nhánh đã cũ |
| 8 | 🟡 | HATCA | Bản thu giọng hát (link Drive: `ca-bai.mp3`, `cau-01…`); lời câu "Dặn rằng…" của bài 20 Cò lả; nguồn câu "Khó đi mẹ dắt con đi…" của bài 24 | Chị gửi |
| 9 | 🟡 | VUIHOC | Lệnh số 3 (Lộ trình 15+ Bậc 3–4): không tìm thấy tệp `Lenh-cho-Claude-Code.md` | Chị dán nội dung lệnh |
| 10 | 🟡 | CONG | Bật công tắc "Đồng ý cho nghiên cứu" ở https://vietclass.cvcec.org/ho-so/ để xác nhận lưu được | Chị thử |
| 11 | 🟡 | VUIHOC | "Vui học nâng cao" (Bậc 3): bài 2–4 đang soạn; Bậc 4–5 đang xây dựng | Chị duyệt bài mẫu tc-b01 |
| 12 | ⚪ | VIETNAM | Giọng đọc có khớp phụ đề không | Thử trên iPad |
| 13 | ⚪ | CONG | Lộ trình Bậc 3 khi đã đăng nhập | Thử trên iPad |
| 14 | ⚪ | CU | Xác nhận GitHub Pages và DNS của miền cũ (28-11 đã trả về 200) | Xong; chỉ cần đánh dấu |

## 3. Nhật ký rà soát hằng tuần
(Mỗi tối Chủ nhật 20:17 giờ Toronto, phiên điều phối tự chạy và ghi một dòng vào đây.)

| Ngày | Tốt / Cần xem / Lỗi | Lỗi mới | Ghi chú |
|---|---|---|---|
| 28-11-2026 | 13 / 0 / 0 (trang chủ) | – | Mốc ban đầu |
