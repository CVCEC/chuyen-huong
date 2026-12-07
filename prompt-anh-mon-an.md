# Lệnh làm tiếp ảnh AI món ăn (Ẩm thực Việt – venhaem)

Dán nguyên phần dưới vào một phiên Claude Code mới (claude.ai/code), chọn kho **CVCEC/venhaem**, bật kết nối **Canva**.

---

Làm tiếp ảnh AI cho góc Ẩm thực Việt (kho CVCEC/venhaem). Đọc CLAUDE.md của kho trước. Trả lời và commit bằng tiếng Việt.

Bối cảnh:
- Bảng ảnh nằm ở tools/anh-ai/danh-sach.tsv (cột tep_dich, mon, loai, media_id, link, mo_ta, chu, thu_tu). Dòng có media_id "CHƯA TẠO" là ảnh chưa làm.
- Thư mục Canva: "Ẩm thực Việt – ảnh AI 05-12-2026" (https://www.canva.com/folder/FAHc5c-Wtl8). Ảnh mẫu đã duyệt: Bún bò Huế, MAHc4OBrRf4.
- Phong cách: ảnh chụp thật (photorealistic) món ăn Việt, ánh sáng tự nhiên, nền bếp hoặc bàn gỗ. Không có chữ, logo, người hay mặt người. Không có lá cờ.
- Tỉ lệ: ảnh món và ảnh bước là 4:3; ảnh từ là 1:1.

Việc 1 – tạo ảnh còn thiếu bằng Canva (generate-image):
1. Tạo lần lượt mọi dòng "CHƯA TẠO": Cơm tấm bước 2–6; Canh chua (ảnh món + 6 bước); ảnh món mới cho nem, bunmoc, comga, phocuon, bolalot, comchay, xeochay; các ảnh từ của món mới. Prompt viết theo cột mo_ta.
2. Tạo lại ảnh món Gỏi cuốn. Ảnh hiện tại có nước chấm đỏ như tương ớt; ảnh mới cần nước chấm tương đen có lạc rang.
3. Mỗi ảnh tạo xong: chuyển vào thư mục Canva ở trên, điền media_id và link vào danh-sach.tsv.
4. Canva báo giới hạn lượt (quota_cooldown) thì dừng, commit phần đã làm, ghi lại số ảnh còn thiếu. Lần sau chạy lại lệnh này để làm tiếp.
5. Commit lên nhánh claude/anh-ai-tiep, đẩy lên. KHÔNG gộp vào main.

Việc 2 – gắn ảnh vào trang, sau khi chị Trang đã tải ảnh từ Canva:
1. Chị Trang tải ảnh từ Canva về và đưa lên kho: GitHub → kho venhaem → Add file → Upload files, vào thư mục tools/anh-ai/vao/. Tên tệp đặt theo cột tep_dich, ví dụ buncha-1.jpg.
2. Chạy `python3 tools/anh-ai/gan-anh.py tools/anh-ai/vao --thu` để xem trước, rồi chạy lại không có `--thu`.
3. Xoá thư mục tools/anh-ai/vao/ (ảnh gốc to) khỏi commit. Chỉ giữ ảnh đã thu nhỏ, có dấu chìm CVCEC.
4. Chạy `node tests/ipa.test.js`. Mở trang chủ và vao-bep/ ở 1024px và 390px, kiểm tra không lỗi, ảnh hiện đúng món.
5. Đẩy nhánh, rồi báo chị Trang danh sách món đã có ảnh, kèm link để kiểm tra trên iPad.
