# SỔ THEO DÕI – Trường Tiếng Việt Của Em

> Nguồn duy nhất về **việc gì đang dở, ai đang chờ ai**. Phiên "🏫 TRUNG TÂM ĐIỀU PHỐI" đọc tệp này trước mỗi lệnh và cập nhật nó sau mỗi việc.
> Quy tắc làm trang vẫn nằm ở `CLAUDE.md` của kho CVCEC/mau-chung (không chép lại ở đây).
> Cập nhật lần cuối: 28-11-2026 (tối). 14 phiên cũ đã được lưu trữ.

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

### 2g. Đang làm (28-11-2026, tối)
- D7a ✍️ Bản nháp Chính sách bảo mật: nhánh `claude/bao-mat-giong-noi` (cong-truong-tieng-viet). Chờ chị duyệt nội dung và trả lời 2 câu hỏi (nâng phiên bản? tắt micro cho hồ sơ dưới 13 tuổi?).
- U1 ✍️ Hệ nút chung: nhánh `claude/he-nut-chung` (mau-chung). Có khu trưng bày trên trang bộ mẫu. Chờ chị nói "Gộp U1".
- B ⏸ Dashboard: chưa làm. Claude không vào được Firebase Console nên không xem được mục `admins`. Đề xuất: trang dashboard tự báo "chưa có quyền" kèm UID để chị dán vào `admins`.
- Nhánh còn lại: khobau `claude/vigilant-cannon-5tzeem` (thêm lại cờ) có thể xoá vì chị đã chọn bỏ cờ; hatca `claude/huy-giong-ai-dan-ca` giữ lại để dùng khi có bản thu.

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
