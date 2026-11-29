# CLAUDE.md – app Vietclass

Đọc thêm AGENTS.md (quy tắc Expo) và CLAUDE.md chung của hệ sinh thái trường (kho CVCEC/truong-tieng-viet). Trả lời và viết commit bằng tiếng Việt.

## Quy tắc của trường áp dụng cho app
- Màu, chữ lấy từ bộ mẫu chung (`src/theme.ts` sao lại các biến --ttv-*). Chỉ dùng ảnh Trâu Con chính thức trong `assets/trau/`, không vẽ lại, không kéo méo.
- Trâu Con xưng "mình", gọi người học là "các bạn"; hiền, ấm, chậm.
- Hai hướng học tách bạch: Làng học tập Trâu Con (dưới 15 tuổi, không hiện số thứ tự hay nhãn bậc) và Lộ trình 15+ (Vui học tiếng Việt, Về Nhà Em, bài CVCEC soạn mới). KHÔNG trộn bài của Làng vào Lộ trình.
- Bậc chỉ ghi "tham chiếu", không gọi là chứng chỉ hay "đạt chuẩn".
- So sánh chữ tiếng Việt luôn chuẩn hoá NFC (`src/logic/co-ban.ts`).
- Âm thanh: ưu tiên tệp giọng chuẩn của trường; chưa có tệp thì tạm dùng giọng máy, chỉ qua `src/am-thanh.ts`.
- Không thu ngày sinh, địa chỉ, số điện thoại, ảnh, giọng nói, vị trí. Luyện nói chỉ chạy trên máy. Không hiện tên thật. Dưới 13 tuổi cần cha mẹ đồng ý.
- Dòng "Copyrighted by CVCEC Trường Tiếng Việt Của Em 2026" có ở tab Học và tab Tôi.
- Vùng chạm tối thiểu 44px; dùng tốt trên iPhone và iPad.
- KHÔNG đổi tên khoá lưu trữ `vietclass:tien-do:v1`. Mất khoá là người học mất sao.
- Không sửa nội dung bài học khi không được yêu cầu; nội dung lấy từ kho gốc qua công cụ trong `tools/`.

## Cách làm việc
- Trước khi sửa nhiều tệp, nêu kế hoạch ngắn và chờ đồng ý.
- Trước khi báo xong: `npm run typecheck`, `npm test`, `npx expo lint`.
