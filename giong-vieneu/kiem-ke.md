# Kiểm kê: thay giọng AI bằng VieNeu-TTS (CVCEC 13-12-2026)

Giọng: VieNeu-TTS v3 Turbo (gói `vieneu` 3.8.7, Apache-2.0, CPU/ONNX trên GitHub Actions). Lời Trâu Con → "Hải Đăng" (nam); mọi thứ khác → "Ngọc Huyền" (nữ).
Mô hình ghim revision: VieNeu-TTS-v3-Turbo b5daee79…, MOSS-Audio-Tokenizer-Nano 6aa02b01…, MOSS-Audio-Tokenizer-Nano-ONNX ceff0d07….
Robot chung: `tools/giong_vieneu.py` + `.github/workflows/giong-ai.yml` (bản gốc ở scratchpad/chung). Tệp mẫu nghe thử: `mau/`.
Mỗi kho: nhánh `claude/giong-vieneu` (từ origin/main), giữ tên tệp và bảng câu→tệp, chỉ ghi đè mp3 (24 kHz mono 64 kb/s, loudnorm −18 LUFS).

| Kho | Nguồn câu → tệp | Giọng cũ | Câu | Hải Đăng | Ngọc Huyền | Phân giọng theo | Ghi chú |
|---|---|---|---|---|---|---|---|
| mau-chung | am-thanh/ (KICH-BAN-THU-AM) | Gemini Kore | 89 | 25 | 64 | nhóm "Phản hồi", "Lời dẫn của Trâu Con" (tools/phan_giong.py) | |
| cong-truong-tieng-viet | luyen-noi/audio/kore/, hoat-dong/am-thanh/ | Gemini Kore | 943 | 101 | 842 | lời Trâu Con trong Luyện nói/Hoạt động | 198 câu trước chưa có tệp, nay có; 3 video Hoạt động vẫn "chờ giọng" |
| khobautiengviet | audio/ (gan_giong.py) | Gemini Kore | 60 | 0 | 60 | toàn bộ là ca dao, tục ngữ | |
| nguphap | audio/bai-N/ (giong-ai/can-doc.tsv) | Gemini Kore (151 tệp) | 941 | 0 | 941 | bài học (tên bài, câu hỏi, thẻ, luyện tập) | 790 tệp mới |
| hatca | audio/<bài>/ (AM-THANH.md) | Gemini Kore | 181 | 0 | 181 | lời đồng dao/vè/dân ca | tiếng mõ/trống Web Audio không đụng |
| truyencotich | audio/ (AM-THANH.md, 290+ câu) | Gemini Elio | 442 | 83 | 359 | mo-dau, -tc, thong-diep = Trâu Con; lời truyện p00/pNN, thẻ nhân vật nv = Ngọc Huyền (tools/phan_giong.py) | NGHI NGỜ: giao diện gọi lời truyện là "Trâu Con đọc"; 30 video còn giọng Elio |
| baihoccuocsong | tools/video/gioi-thieu/giong/ | Gemini Kore (tạo lúc dựng, không lưu) | 14 | 14 | 0 | lời giới thiệu của Trâu Con | giọng cô Hà và 50 video Elio không đụng; video/gioi-thieu.mp4 tự dựng lại khi gộp main |
| khampha-vietnam | audio/kore/ (js/audio-manifest.js) | Gemini Kore | 1259 (bỏ 428 câu tiếng Anh) | 296 | 963 | tools/phan-giong.js: lời Trâu Con vs lời kể, Ghi nhớ, thẻ từ, đố vui | NGHI NGỜ 7 câu lời kể trùng thẻ Ghi nhớ; xoá 3 tệp Kore mồ côi |
| truong-tieng-viet | chung/audio, bai-NN/audio (AM-THANH.md) | Gemini Kore | ~12.033 | 568 (loi-) | ~11.465 | tiền tố loi- = Trâu Con | 697 câu tho- giữ giọng cô Hà (GIU=giong-ai/giu-co-ha.txt); chu-q đọc "quờ" |
| vuihoctiengviet | am-ai/<sha1("Kore|câu")>.mp3, chuong-trinh/<bài>/am-ai.js | Gemini Kore (991 tệp) | 3560 | 0 | 3560 | Chương trình CVCEC cho người lớn, không có lời Trâu Con | gắn tệp bằng tools/gan_giong.py → thieu_tieng.js --gan |
| venhaem | vao-bep/am-ai/ (vao-bep/am-ai.js) | Gemini Kore | 253 | 0 | 253 | tên món, từ, các bước | câu tiếng Anh vẫn giọng máy (ngoại lệ riêng) |
| trien-lam-em-hoc-tieng-viet | — | (giọng học sinh thu thật) | 0 | 0 | 0 | — | chỉ sửa CLAUDE.md |

Không thay: giọng cô Hà (baihoccuocsong, câu tho- ở truong-tieng-viet), giọng học sinh (trien-lam), mõ/trống hatca, âm hiệu ứng, video ghi sẵn.

Lưu ý chung: VieNeu đọc khá nhanh (khoảng 4,5 tiếng/giây), gói không có tham số tốc độ; nên CVCEC nghe các tệp trong `mau/` trước khi gộp.

## Kết quả (13-12-2026, mọi lượt trên Actions chạy thành công; vieneu-kiem-tra.tsv trống ở mọi kho)

| Kho | Tệp tạo/ghi đè | mp3 trên main → nhánh |
|---|---|---|
| mau-chung | 89/89 | 89 tệp 0,9 MB → 89 tệp 0,6 MB |
| cong-truong-tieng-viet | 943/943 | 745 tệp 11,0 MB → 943 tệp 8,4 MB |
| khobautiengviet | 60/60 | 60 tệp 2,3 MB → 60 tệp 1,1 MB |
| nguphap | 941/941 | 151 tệp 4,1 MB → 941 tệp 14,9 MB |
| hatca | 181/181 | 176 tệp 9,0 MB → 181 tệp 2,9 MB |
| truyencotich | 442/442 | 290 tệp 20,6 MB → 442 tệp 15,9 MB |
| baihoccuocsong | 14/14 | 100 tệp 78,1 MB → 114 tệp 78,4 MB (14 tệp mới) |
| khampha-vietnam | 1259/1259 (+428 câu EN bỏ qua) | 975 tệp 22,5 MB → 1259 tệp 17,9 MB |
| truong-tieng-viet | 12.033/12.033 (+697 tho- giữ cô Hà) | 1920 tệp 21,6 MB → 13.007 tệp 113,5 MB |
| vuihoctiengviet | 3560/3560 | 991 tệp 24,2 MB → 3560 tệp 60,6 MB |
| venhaem | 253/253 | 253 tệp 4,2 MB → 253 tệp 2,5 MB |
