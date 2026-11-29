# Vietclass – app iOS của Trường Tiếng Việt Của Em

App học tiếng Việt cùng Trâu Con, làm bằng Expo (React Native, SDK 58). Bản đầu làm cho iOS; cùng bộ mã chạy được Android sau này.

Cách học tham khảo các app học ngôn ngữ phổ biến như Duolingo: hỏi người học nói tiếng gì ngay từ đầu, một con đường bài học, bài ngắn có hình và âm thanh, nút Kiểm tra với dải báo đúng/sai, sao, chuỗi ngày học, thẻ ôn tập. Hình ảnh, màu sắc, chữ và nhân vật là của trường.

## Nội dung lấy từ đâu

| Hướng học | Nguồn | Ghi chú |
|---|---|---|
| Làng học tập Trâu Con (dưới 15 tuổi) | Thơ “Lên Sáu” của Tản Đà, giọng đọc và lời giảng của cô Hà – kho `CVCEC/baihoccuocsong` | 18 chặng, mỗi chặng 3 bài: Nghe thơ, Từ khó, Bài học lễ nghĩa. Không hiện số thứ tự hay nhãn bậc cho trẻ. |
| Lộ trình theo khung năng lực (15+) | Sách “Vui học tiếng Việt” Quyển 1, Bài 1 – kho `CVCEC/vuihoctiengviet` | 3 bài: Gia đình Nam, Gia đình Mai, Ôn tập a, ă, â. Các bài tiếp theo hiện “Đang chuyển vào app”. |

- Âm thanh **không** đóng gói vào app: app phát thẳng tệp mp3 trên trang của trường (cuocsong.cvcec.org, vuihoctiengviet.cvcec.org). Phát từng câu thơ bằng mốc thời gian có sẵn trong dữ liệu bài.
- Chưa có tệp ghi âm (ví dụ từng từ khó) thì tạm dùng giọng máy vi-VN, đúng quy tắc chung của trường.
- Không sửa nội dung bài. Nghĩa tiếng Anh của từng từ trong Vui học Bài 1 do app soạn (`src/noi-dung/vui-hoc.ts`): **cần giáo viên duyệt**.

### Cập nhật thơ khi kho Bài học cuộc sống thay đổi

```bash
git clone --depth 1 https://github.com/CVCEC/baihoccuocsong.git /tmp/baihoccuocsong
```

```bash
npm run nhap-tho -- /tmp/baihoccuocsong
```

Công cụ chỉ đọc tệp dữ liệu (`data/lensau/khoNN.js`), không chạy mã JS, và ghi ra `src/noi-dung/tho.json`.

## Chạy thử

```bash
npm install
```

```bash
npx expo start
```

Bản web để xem nhanh giao diện trên máy tính: `npx expo start --web`. Âm thanh, rung và micro chỉ đúng trên iPhone/iPad thật.

Kiểm tra trước khi đẩy mã:

```bash
npm run typecheck
```

```bash
npm test
```

## Build và gửi lên App Store (không cần máy Mac)

Cần: tài khoản Apple Developer đứng tên CVCEC (tổ chức phi lợi nhuận có thể xin miễn phí 99 USD/năm) và tài khoản Expo của tổ chức.

1. Đăng nhập Expo: `npx eas-cli@latest login`
2. Gắn dự án: `npx eas-cli@latest init` (ghi `projectId` vào app.json)
3. Build iOS: `npx eas-cli@latest build --platform ios --profile production` (EAS hỏi tài khoản Apple và tự tạo chứng chỉ)
4. Gửi lên TestFlight: `npx eas-cli@latest submit --platform ios --latest`
5. Mời giáo viên thử qua TestFlight, sửa theo góp ý, rồi gửi duyệt.

### Cách bấm nút trên GitHub (không cần máy tính có cài đặt gì)

Kho có sẵn quy trình `.github/workflows/build-ios.yml`. Làm một lần:

1. Trên expo.dev: Account settings › Access tokens › tạo token, chép lại.
2. Trên GitHub: kho này › Settings › Secrets and variables › Actions › New repository secret, tên `EXPO_TOKEN`, dán token.
3. Trong App Store Connect: Users and Access › Integrations › App Store Connect API › tạo khoá (quyền App Manager), tải tệp .p8.
4. Trên expo.dev: dự án vietclass › Credentials › iOS › thêm App Store Connect API Key (tệp .p8, Key ID, Issuer ID).

Sau đó mỗi lần cần bản mới: tab Actions › “Build iOS lên TestFlight” › Run workflow. Theo dõi tiến trình build trên expo.dev; khoảng 20–40 phút sau bản mới có trong TestFlight.

Quy trình này chưa được chạy thử (cần tài khoản Expo và Apple của CVCEC). Lần chạy đầu có thể cần chỉnh nhỏ; nếu bước “Gắn dự án Expo” báo lỗi, chạy `npx eas-cli@latest init` một lần trên máy tính rồi commit `app.json`.

Mã gói (bundle ID): `org.cvcec.vietclass`. Đổi trước lần build đầu nếu CVCEC muốn mã khác.

### Lưu ý khi gửi duyệt Apple

- App có người học dưới 13 tuổi: chọn mục dành cho trẻ em (Kids) hoặc khai báo độ tuổi phù hợp; không quảng cáo, không công cụ theo dõi bên ngoài (app hiện không có).
- Bảng “App Privacy”: app hiện không thu dữ liệu nào ra khỏi máy (tiến độ lưu trên máy). Luyện nói không ghi âm, không gửi giọng nói đi đâu.
- Nếu thêm đăng nhập Google thì phải có thêm “Đăng nhập với Apple” (Apple yêu cầu).
- Phải có nút xoá dữ liệu trong app: tab Tôi › “Xoá dữ liệu học trên máy này” (khi có tài khoản thì thêm xoá tài khoản).

## Cấu trúc mã

```
src/app/                  màn hình (Expo Router)
  chao.tsx                mở đầu: ngôn ngữ → tuổi → lý do → mục tiêu → trình độ
  (tabs)/hoc.tsx          đường học
  (tabs)/on-tap.tsx       thẻ nhớ (hộp Leitner)
  (tabs)/tien-do.tsx      sao, chuỗi ngày, mục tiêu, tuần này
  (tabs)/toi.tsx          hồ sơ, cài đặt, về trường
  bai/[ma].tsx            một bài học + màn tổng kết
  kiem-tra.tsx            kiểm tra trình độ
  ho-so.tsx               tạo hồ sơ (biệt danh, con vật; dưới 13 tuổi cần cha mẹ đồng ý)
src/components/           trình chơi bài, các kiểu bài tập, pop-up Trâu Con, nút, biểu tượng
src/noi-dung/             khoá học dựng từ dữ liệu của trường
src/logic/co-ban.ts       logic thuần có kiểm thử: so chữ NFC, chuỗi ngày, thẻ nhớ
src/tien-do.ts            tiến độ lưu trên máy (khoá "vietclass:tien-do:v1" – không đổi tên)
src/am-thanh.ts           phát tệp của trường (cả từng đoạn), dự phòng giọng máy
tools/nhap_tho.py         nhập thơ từ kho baihoccuocsong
```

## Việc còn lại

1. **Nối tài khoản trường (Firebase của cổng vietclass.cvcec.org).** Hiện hồ sơ và tiến độ lưu trên máy. Cần: thêm cấu hình Firebase cho app iOS, đăng nhập với Apple / Google / email, rồi ghi kết quả theo đúng cấu trúc cổng đang dùng (`users/{uid}/hoSo/chinh/...`, xem `js/ghi-ket-qua.js` và `docs/firestore.rules` của kho `cong-truong-tieng-viet`). Cần thống nhất với luật Firestore trước khi ghi.
2. **Thêm bài:** Lên Sáu đủ 18 chặng; Vui học Quyển 1 mới có Bài 1. Bài 2–20 dùng cấu trúc dữ liệu khác nhau, cần soạn công cụ nhập riêng cho từng loại bài tập.
3. **Ghi âm:** từ khó của thơ đang dùng giọng máy; thêm tệp ghi âm thì sửa trường `am` trong `khoa-hoc.ts`.
4. **Chấm phát âm thật trên máy** (bước “Đọc to câu này” hiện chỉ giả lập Trâu Con nghe rồi khen).
5. **Nhắc học hằng ngày** bằng thông báo.
6. Mở góc học của Làng từ app: góc học chỉ mở trong cổng, nên “Khám phá thêm” đang mở trang Học tập của cổng trên trình duyệt.

Copyrighted by CVCEC Trường Tiếng Việt Của Em 2026
