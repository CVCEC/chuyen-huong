import { khoaHoc, type Bai, type Chang } from '@/noi-dung/khoa-hoc';
import { huongCua, type TrangThai } from '@/tien-do';

export type TrangThaiBai = 'xong' | 'dang' | 'mo' | 'khoa';

/**
 * Đường học: bài mở lần lượt. Bài đầu tiên chưa xong là bài "đang học".
 * Sau bài kiểm tra trình độ, các chặng đầu được mở sẵn (moSan).
 * Học thử: chưa có hồ sơ thì chỉ học được bài đầu tiên (đúng như cổng web).
 */
export function trangThaiDuong(t: TrangThai) {
  const huong = huongCua(t);
  const chang = khoaHoc(huong);
  const tatCa: { bai: Bai; chang: Chang; chiSo: number }[] = [];
  chang.forEach((c) => c.bai.forEach((b) => tatCa.push({ bai: b, chang: c, chiSo: tatCa.length })));
  const moSanDenBai = chang.slice(0, t.moSan).reduce((n, c) => n + c.bai.length, 0);
  const dangHoc = tatCa.find((x) => !t.baiXong[x.bai.ma]);
  const chiSoDang = dangHoc ? dangHoc.chiSo : tatCa.length;
  const trangThai = (ma: string): TrangThaiBai => {
    const x = tatCa.find((y) => y.bai.ma === ma);
    if (!x) return 'khoa';
    if (t.baiXong[ma]) return 'xong';
    if (x.chiSo === chiSoDang) return 'dang';
    if (x.chiSo < Math.max(chiSoDang, moSanDenBai)) return 'mo';
    return 'khoa';
  };
  const soBaiXong = Object.keys(t.baiXong).length;
  /** Học thử: được học khi đã có hồ sơ, hoặc khi chưa xong bài nào. */
  const duocHoc = (ma: string) => !!t.hoSo || soBaiXong === 0 || !!t.baiXong[ma];
  return { huong, chang, tatCa, dangHoc, trangThai, duocHoc };
}
