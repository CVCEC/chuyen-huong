import { useSyncExternalStore } from 'react';

import { capNhatChuoi, chuoiHienTai, ngayCucBo, onThe, theMoi, type The } from '@/logic/co-ban';
import { docJson, ghiJson } from '@/luu-tru';

/**
 * Tiến độ của người học, lưu trên máy (khoá "vietclass:tien-do:v1").
 * Chưa nối tài khoản trường (Firebase): xem README, mục "Nối tài khoản".
 * KHÔNG đổi tên khoá đã phát hành: đổi khoá là người học mất sao.
 */
export type NgonNgu = 'vi' | 'en';
export type NhomTuoi = '5-8' | '9-14' | '15-17' | '18+';
export type Huong = 'lang' | 'lo-trinh';

export type HoSo = {
  bietDanh: string;
  conVat: string;
  nhomTuoi: NhomTuoi;
  chaMeDongY: boolean;
  taoLuc: string;
};

export type TrangThai = {
  daChao: boolean;
  ngon: NgonNgu;
  nhomTuoi: NhomTuoi | null;
  lyDo: number | null;
  mucTieuPhut: number;
  /** Bậc tham chiếu (chỉ hiện cho hướng 15+). */
  bac: number | null;
  /** Số chặng được mở sẵn sau bài kiểm tra. */
  moSan: number;
  hoSo: HoSo | null;
  baiXong: Record<string, number>;
  sao: number;
  chuoi: number;
  ngayCuoi: string | null;
  phutTheoNgay: Record<string, number>;
  the: Record<string, The & { nghiaVi: string; nghiaEn: string; am?: string }>;
  daHuaViecTot: string[];
};

const KHOA = 'vietclass:tien-do:v1';

const MAC_DINH: TrangThai = {
  daChao: false,
  ngon: 'en',
  nhomTuoi: null,
  lyDo: null,
  mucTieuPhut: 10,
  bac: null,
  moSan: 0,
  hoSo: null,
  baiXong: {},
  sao: 0,
  chuoi: 0,
  ngayCuoi: null,
  phutTheoNgay: {},
  the: {},
  daHuaViecTot: [],
};

let tt: TrangThai = MAC_DINH;
let daNap = false;
const nghe = new Set<() => void>();

function bao() {
  nghe.forEach((f) => f());
  void ghiJson(KHOA, tt);
}

export function datTrangThai(sua: Partial<TrangThai> | ((t: TrangThai) => Partial<TrangThai>)) {
  const phan = typeof sua === 'function' ? sua(tt) : sua;
  tt = { ...tt, ...phan };
  bao();
}

export function layTrangThai(): TrangThai {
  return tt;
}

export async function napTienDo(ngonMay: NgonNgu): Promise<void> {
  if (daNap) return;
  const luu = await docJson<Partial<TrangThai>>(KHOA);
  tt = { ...MAC_DINH, ngon: ngonMay, ...(luu ?? {}) };
  daNap = true;
  nghe.forEach((f) => f());
}

export function useTienDo<T>(chon: (t: TrangThai) => T): T {
  return useSyncExternalStore(
    (f) => {
      nghe.add(f);
      return () => nghe.delete(f);
    },
    () => chon(tt),
    () => chon(tt),
  );
}

export function huongCua(t: Pick<TrangThai, 'nhomTuoi'>): Huong {
  return t.nhomTuoi === '15-17' || t.nhomTuoi === '18+' ? 'lo-trinh' : 'lang';
}

export function chuoiHomNay(t: TrangThai): number {
  return chuoiHienTai({ chuoi: t.chuoi, ngayCuoi: t.ngayCuoi }, ngayCucBo());
}

export type TuMoi = { tu: string; nghiaVi: string; nghiaEn: string; am?: string };

/** Ghi kết quả một bài: sao, chuỗi ngày, phút học, thẻ nhớ mới. */
export function ghiXongBai(ma: string, sao: number, giay: number, tuMoi: TuMoi[]) {
  const homNay = ngayCucBo();
  datTrangThai((t) => {
    const c = capNhatChuoi({ chuoi: t.chuoi, ngayCuoi: t.ngayCuoi }, homNay);
    const the = { ...t.the };
    for (const w of tuMoi) {
      if (!the[w.tu]) the[w.tu] = { ...theMoi(homNay), nghiaVi: w.nghiaVi, nghiaEn: w.nghiaEn, am: w.am };
    }
    return {
      baiXong: { ...t.baiXong, [ma]: Math.max(t.baiXong[ma] ?? 0, sao) },
      sao: t.sao + sao,
      chuoi: c.chuoi,
      ngayCuoi: c.ngayCuoi,
      phutTheoNgay: { ...t.phutTheoNgay, [homNay]: (t.phutTheoNgay[homNay] ?? 0) + Math.max(1, Math.round(giay / 60)) },
      the,
    };
  });
}

export function ghiOnThe(tu: string, nho: boolean) {
  const homNay = ngayCucBo();
  datTrangThai((t) => {
    const cu = t.the[tu];
    if (!cu) return {};
    return { the: { ...t.the, [tu]: { ...cu, ...onThe(cu, nho, homNay) } } };
  });
}

export function xoaHetTrenMay() {
  tt = { ...MAC_DINH, ngon: tt.ngon };
  bao();
}
