/**
 * Logic thuần (không phụ thuộc React Native) để kiểm thử được bằng `node --test`.
 * - So sánh chữ tiếng Việt: luôn chuẩn hoá NFC (quy tắc của trường).
 * - Chuỗi ngày học, mục tiêu mỗi ngày.
 * - Thẻ nhớ theo hộp Leitner: nhớ thì lên hộp, chưa nhớ thì về hộp 1.
 */

export function nfc(s: string): string {
  return s.normalize('NFC');
}

/** So câu người học xếp với câu đúng: bỏ dấu câu, khoảng trắng thừa, không phân biệt hoa thường. */
export function chuanCau(s: string): string {
  return nfc(s)
    .toLocaleLowerCase('vi')
    .replace(/[.,!?;:“”"'…()\-–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function cungCau(a: string, b: string): boolean {
  return chuanCau(a) === chuanCau(b);
}

/** Tách một câu thơ / câu nói thành các tiếng để xếp lại (giữ chữ hoa, bỏ dấu câu). */
export function tachTieng(cau: string): string[] {
  return nfc(cau)
    .replace(/[.,!?;:“”"…]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

/** Ngày theo giờ máy, dạng YYYY-MM-DD. */
export function ngayCucBo(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const n = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${n}`;
}

export function congNgay(ngay: string, so: number): string {
  const [y, m, d] = ngay.split('-').map(Number);
  return ngayCucBo(new Date(y, m - 1, d + so));
}

export type Chuoi = { chuoi: number; ngayCuoi: string | null };

/** Học trong ngày `homNay`: cùng ngày giữ nguyên, ngày kế tiếp thì cộng 1, cách quãng thì bắt đầu lại từ 1. */
export function capNhatChuoi(c: Chuoi, homNay: string): Chuoi {
  if (c.ngayCuoi === homNay) return c;
  if (c.ngayCuoi && congNgay(c.ngayCuoi, 1) === homNay) return { chuoi: c.chuoi + 1, ngayCuoi: homNay };
  return { chuoi: 1, ngayCuoi: homNay };
}

/** Chuỗi đang hiện: nếu hôm qua và hôm nay đều không học thì chuỗi đã tắt. */
export function chuoiHienTai(c: Chuoi, homNay: string): number {
  if (!c.ngayCuoi) return 0;
  if (c.ngayCuoi === homNay || congNgay(c.ngayCuoi, 1) === homNay) return c.chuoi;
  return 0;
}

/** Số ngày chờ trước khi ôn lại, theo hộp 1–5. */
export const KHOANG_ON = [0, 1, 3, 7, 14] as const;

export type The = { hop: number; han: string };

export function theMoi(homNay: string): The {
  return { hop: 1, han: homNay };
}

export function onThe(t: The, nho: boolean, homNay: string): The {
  if (!nho) return { hop: 1, han: congNgay(homNay, 1) };
  const hop = Math.min(5, t.hop + 1);
  return { hop, han: congNgay(homNay, KHOANG_ON[hop - 1]) };
}

export function denHan(t: The, homNay: string): boolean {
  return t.han <= homNay;
}

/** Sao cho một bài: 10 sao gốc, thêm 5 nếu đúng hết từ lần đầu. */
export function tinhSao(dungLanDau: number, tongCau: number): number {
  if (tongCau === 0) return 10;
  return 10 + (dungLanDau === tongCau ? 5 : 0);
}

/** Trộn mảng ổn định theo hạt giống (để đề không đổi khi vẽ lại màn hình). */
export function tron<T>(ds: readonly T[], hat: number): T[] {
  const a = ds.slice();
  let s = hat || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
