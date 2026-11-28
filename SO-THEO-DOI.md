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

### 2a. Sẵn sàng gộp (đã gộp thử vào bản sao của main, chạy thử 1024px và 390px: không lỗi)
| # | Kho | Nhánh | Nội dung |
|---|---|---|---|
| G1 | CONG | `claude/magical-lovelace-suqd0w` | Hoạt động đợt 2: thêm HD13–HD24 (tổng 24 hoạt động) |
| G2 | NGUPHAP + MAU | `claude/determined-clarke-qykkpm` | Bài 6: Vinataba → Vinamilk; nút 🔊 Nghe (chỉ hiện khi có tệp); ảnh trau-flag cho góc Ngữ pháp |
| G3 | MAU → NGUPHAP, COTICH, KHOBAU | `claude/bao-cao-hoc-tap` | Ghi kết quả từng câu (`cau`) cho báo cáo học tập. Gộp MAU trước, rồi tới 3 góc |

### 2b. Chờ chị quyết định
| # | Kho | Việc |
|---|---|---|
| Q1 | HATCA | PR https://github.com/CVCEC/hatca/pull/2 (bỏ giọng AI bài 17–24) **đang xung đột**: sau ngày 25-11, robot đã tạo lại giọng AI cho bài 1–24. Chị còn muốn bỏ giọng AI ở dân ca, hát ru không? Nếu có, tôi làm lại trên main mới và tắt robot cho bài 17–24 |
| Q2 | KHOBAU | Nhánh `claude/vigilant-cannon-5tzeem`: khôi phục cờ trong tranh cd10, cd19, tg08. Phiên cũ báo "đã lên main" nhưng **main vẫn đang ở bản bỏ cờ** (e454d5b, 17-11). Chị muốn tranh có cờ hay không? |
| Q3 | HATCA | Gửi bản thu (link Drive: `ca-bai.mp3`, `cau-01…`); lời câu "Dặn rằng…" của bài 20 Cò lả; nguồn câu "Khó đi mẹ dắt con đi…" của bài 24 |
| Q4 | VUIHOC | Lệnh số 3 (Lộ trình 15+ Bậc 3–4): dán nội dung tệp `Lenh-cho-Claude-Code.md` |
| Q5 | VUIHOC | Duyệt bài mẫu "Vui học nâng cao" tc-b01 "Tết ở nhà em"; bài 2–4 chờ duyệt mới soạn tiếp |
| Q6 | CONG | Bật công tắc "Đồng ý cho nghiên cứu" ở https://vietclass.cvcec.org/ho-so/ để xác nhận lưu được |

### 2c. Cần thử trên iPad
| # | Việc |
|---|---|
| I1 | vietnam.cvcec.org: giọng đọc có khớp phụ đề không |
| I2 | vietclass.cvcec.org/lo-trinh/: Bậc 3 khi đã đăng nhập |

### 2d. Nhánh cũ: nội dung đã có trong main, có thể xoá (chờ chị nói "Xoá nhánh cũ")
- CONG: `amazing-curie-ncmsg7`, `luyen-noi-bang-am`, `luyen-noi-vao-luyen-thanh`, `luyen-thanh-con-duong`, `luyen-thanh-hinh-dau`, `xuong-giong-theo-nhom`, `nice-planck-7ru1lr`
- KHOBAU: `nice-planck-7ru1lr` (Học thử đã lên main: 8febd70)
- COTICH: `zen-fermi-wwmjoo` (Học thử đã lên main: 28070b8)
- MAU: `luyen-noi-bang-am` (đã có: 8715c60)
- VUIHOC: `wonderful-cannon-gy3qag`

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
