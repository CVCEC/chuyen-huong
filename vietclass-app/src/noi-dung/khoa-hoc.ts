import type { Am } from '@/am-thanh';
import { nfc, tachTieng, tron } from '@/logic/co-ban';
import { MAU, type TenTrau } from '@/theme';
import type { Huong, NgonNgu } from '@/tien-do';

import THO from './tho.json';
import { VUI_HOC_Q1 } from './vui-hoc';

/**
 * Khoá học trong app, dựng từ nội dung thật của trường:
 * - Làng học tập Trâu Con (dưới 15 tuổi): thơ "Lên Sáu" của Tản Đà, giọng cô Hà (kho baihoccuocsong).
 *   Không hiện số thứ tự hay nhãn bậc cho trẻ.
 * - Lộ trình theo khung năng lực (15+): sách "Vui học tiếng Việt" Quyển 1 (kho vuihoctiengviet).
 *   Không trộn bài của Làng vào Lộ trình (quy tắc của trường).
 */
export type Song = { vi: string; en: string };

export type BaiTap =
  | { loai: 'the-tu'; tu: string; nghia: Song; am: Am; viDu?: { chu: string; am?: Am } }
  | { loai: 'doc-tho'; cau: { chu: string; am: Am }[]; amCa: Am; dich?: Song }
  | { loai: 'noi'; chu: string; am: Am }
  | { loai: 'chon-nghe'; am: Am; lua: string[]; dung: number }
  | { loai: 'chon'; de: Song; cau?: string; am?: Am; lua: string[]; dung: number; giai?: string }
  | { loai: 'xep'; de: Song; am?: Am; goiY?: string; dung: string[]; kho: string[] }
  | { loai: 'ghep'; cap: { trai: string; phai: string; am?: Am }[] }
  | { loai: 'doc'; vi: string; en: string }
  | { loai: 'nghe-giang'; am: Am; giay?: number }
  | { loai: 'hinh'; hinh: string; moTa: Song }
  | { loai: 'viec-tot'; viec: string; keBoMe: string[]; baiHoc: string[]; baiHocEn: string };

/** Bài tập có nút Kiểm tra (chấm đúng/sai). Các loại còn lại chỉ cần Tiếp tục. */
export function coCham(b: BaiTap): boolean {
  return b.loai === 'chon-nghe' || b.loai === 'chon' || b.loai === 'xep';
}

export type Bai = {
  ma: string;
  ten: Song;
  bieu: 'nghe' | 'tu' | 'tim' | 'sach';
  taoBaiTap: (ngon: NgonNgu) => BaiTap[];
};

export type Chang = {
  ma: string;
  ten: string;
  tenPhu: Song;
  nhan?: Song;
  mau: string;
  mauDam: string;
  anh: TenTrau;
  bai: Bai[];
  dangSoan?: boolean;
};

type Tho = (typeof THO)['lensau'][number];

const MAU_CHU_DE: Record<string, [string, string, TenTrau]> = {
  'Học tập': [MAU.lua, MAU.luaDam, 'doc'],
  'Cha mẹ và chữ Hiếu': [MAU.chinh, MAU.chinhDam, 'vay'],
  'Anh em, họ hàng, lễ phép': [MAU.tim, MAU.timDam, 'nghe'],
  'Giữ gìn sức khỏe': [MAU.xanh, MAU.xanhDam, 'khen'],
  'Thế giới quanh em': ['#22B0A3', '#0B6F66', 'leoNui'],
  'Quê hương': [MAU.sao, MAU.saoDam, 'co'],
};

function hat(s: string): number {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 100003;
  return h;
}

function amCau(t: Tho, i: number): Am {
  const c = t.cau[i];
  return { url: t.amTho, bd: c.bd, kt: c.kt + 0.15, chu: c.chu };
}

/** Câu đúng + 2 câu khác trong cùng bài thơ, trộn ổn định. */
function luaCau(t: Tho, i: number): { lua: string[]; dung: number } {
  const khac = t.cau.map((c, j) => j).filter((j) => j !== i && t.cau[j].chu !== t.cau[i].chu);
  const chon = tron(khac, hat(t.ma + i)).slice(0, 2);
  const ds = tron([i, ...chon], hat(t.ma + 'l' + i));
  return { lua: ds.map((j) => t.cau[j].chu), dung: ds.indexOf(i) };
}

function xepCau(t: Tho, i: number): BaiTap {
  const dung = tachTieng(t.cau[i].chu);
  const tatCa = t.cau.flatMap((c) => tachTieng(c.chu));
  const them = tron(tatCa.filter((w) => !dung.includes(w)), hat(t.ma + 'x' + i)).slice(0, 2);
  return {
    loai: 'xep',
    de: { vi: 'Nghe và xếp lại câu thơ', en: 'Listen and build the line' },
    am: amCau(t, i),
    dung,
    kho: tron([...dung, ...them], hat(t.ma + 'k' + i)),
  };
}

/** "Em học chữ [quốc ngữ]. Khi học, miệng em [đọc] to…" → câu điền từ. */
function dienTu(t: Tho): BaiTap[] {
  if (!t.vietMam?.cau) return [];
  const cau = t.vietMam.cau.match(/[^.!?]+[.!?]?/g) ?? [];
  const tatCaO = [...t.vietMam.cau.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
  const ra: BaiTap[] = [];
  cau.forEach((c, k) => {
    const m = c.match(/\[([^\]]+)\]/);
    if (!m || ra.length >= 3) return;
    const dung = m[1];
    const sai = tron([...tatCaO, ...t.vietMam!.them].filter((w) => w !== dung), hat(t.ma + 'd' + k)).slice(0, 2);
    const lua = tron([dung, ...sai], hat(t.ma + 'dl' + k));
    ra.push({
      loai: 'chon',
      de: { vi: 'Chọn từ còn thiếu', en: 'Pick the missing word' },
      cau: c.trim().replace(/\[[^\]]+\]/, '____').replace(/\[([^\]]+)\]/g, '$1'),
      lua,
      dung: lua.indexOf(dung),
    });
  });
  return ra;
}

function baiTho(t: Tho): Bai[] {
  const n = t.soCauMoiKho || 4;
  const soKho = Math.ceil(t.cau.length / n);
  const khoTho = (k: number): BaiTap => {
    const ds = t.cau.slice(k * n, k * n + n);
    const dau = ds[0];
    const cuoi = ds[ds.length - 1];
    return {
      loai: 'doc-tho',
      cau: ds.map((c, j) => ({ chu: c.chu, am: amCau(t, k * n + j) })),
      amCa: { url: t.amTho, bd: dau.bd, kt: cuoi.kt + 0.2 },
      dich: t.dichXuoi[k] ? { vi: t.dichXuoi[k].vi, en: t.dichXuoi[k].en } : undefined,
    };
  };
  const chonNghe = (i: number): BaiTap => ({ loai: 'chon-nghe', am: amCau(t, i), ...luaCau(t, i) });

  const nghe: Bai = {
    ma: `${t.ma}-nghe`,
    ten: { vi: 'Nghe thơ', en: 'Listen to the poem' },
    bieu: 'nghe',
    taoBaiTap: () => {
      const ra: BaiTap[] = [];
      for (let k = 0; k < soKho; k++) {
        const i0 = k * n;
        ra.push(khoTho(k));
        if (k === 0) ra.push({ loai: 'noi', chu: t.cau[0].chu, am: amCau(t, 0) }, { loai: 'noi', chu: t.cau[1].chu, am: amCau(t, 1) });
        ra.push(chonNghe(Math.min(t.cau.length - 1, i0 + 2)));
        if (k > 0) ra.push(xepCau(t, i0));
      }
      return ra;
    },
  };

  const tuKho: Bai = {
    ma: `${t.ma}-tu`,
    ten: { vi: 'Từ khó', en: 'New words' },
    bieu: 'tu',
    taoBaiTap: (ngon) => {
      const ra: BaiTap[] = t.tuKho.map((w) => {
        const iCau = t.cau.findIndex((c) => nfc(c.chu).toLowerCase().includes(w.tu.toLowerCase()));
        return {
          loai: 'the-tu' as const,
          tu: w.tu,
          nghia: { vi: w.nghia, en: w.en },
          am: { chu: w.tu },
          viDu: iCau >= 0 ? { chu: t.cau[iCau].chu, am: amCau(t, iCau) } : undefined,
        };
      });
      ra.push({ loai: 'ghep', cap: t.tuKho.slice(0, 4).map((w) => ({ trai: w.tu, phai: ngon === 'en' ? w.en : w.nghia, am: { chu: w.tu } })) });
      ra.push(...dienTu(t));
      if (ngon === 'vi') {
        t.cauHoi.slice(0, 3).forEach((q) => ra.push({ loai: 'chon', de: { vi: q.hoi, en: q.hoi }, lua: q.chon, dung: q.dung, giai: q.giai }));
      }
      return ra;
    },
  };

  const baiHoc: Bai = {
    ma: `${t.ma}-bai-hoc`,
    ten: { vi: 'Bài học lễ nghĩa', en: 'Life lesson' },
    bieu: 'tim',
    taoBaiTap: (ngon) => {
      const ra: BaiTap[] = t.dichXuoi.map((d) => ({ loai: 'doc' as const, vi: d.vi, en: d.en }));
      if (t.amGiang) ra.push({ loai: 'nghe-giang', am: { url: t.amGiang }, giay: t.giangGiay ?? undefined });
      if (ngon === 'vi') {
        t.cauHoi.slice(3).forEach((q) => ra.push({ loai: 'chon', de: { vi: q.hoi, en: q.hoi }, lua: q.chon, dung: q.dung, giai: q.giai }));
      } else {
        ra.push(xepCau(t, t.cau.length - 1));
      }
      ra.push({ loai: 'viec-tot', viec: t.viecTot, keBoMe: t.keBoMe, baiHoc: t.baiHoc, baiHocEn: t.baiHocEn });
      return ra;
    },
  };
  return [nghe, tuKho, baiHoc];
}

export const CHANG_LANG: Chang[] = THO.lensau.map((t) => {
  const [mau, mauDam, anh] = MAU_CHU_DE[t.chuDe] ?? [MAU.lua, MAU.luaDam, 'vay'];
  return {
    ma: t.ma,
    ten: t.tieuDe,
    tenPhu: { vi: `Thơ Lên Sáu · ${t.chuDe}`, en: t.tieuDeEn },
    mau,
    mauDam,
    anh,
    bai: baiTho(t),
  };
});

export const CHANG_LO_TRINH: Chang[] = VUI_HOC_Q1;

export function khoaHoc(huong: Huong): Chang[] {
  return huong === 'lo-trinh' ? CHANG_LO_TRINH : CHANG_LANG;
}

export function timBai(ma: string): { chang: Chang; bai: Bai; viTri: number; huong: Huong } | null {
  for (const [huong, ds] of [['lang', CHANG_LANG], ['lo-trinh', CHANG_LO_TRINH]] as const) {
    let viTri = 0;
    for (const chang of ds) {
      for (const bai of chang.bai) {
        if (bai.ma === ma) return { chang, bai, viTri, huong };
        viTri++;
      }
    }
  }
  return null;
}

/** Danh sách mọi bài theo thứ tự đường học. */
export function moiBai(huong: Huong): Bai[] {
  return khoaHoc(huong).flatMap((c) => (c.dangSoan ? [] : c.bai));
}

/** Từ mới của một bài (để tạo thẻ nhớ). */
export function tuMoiCua(bt: BaiTap[]) {
  return bt.flatMap((b) =>
    b.loai === 'the-tu' ? [{ tu: b.tu, nghiaVi: b.nghia.vi, nghiaEn: b.nghia.en, am: b.am.url }] : [],
  );
}
