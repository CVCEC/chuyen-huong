import { Platform } from 'react-native';

/**
 * Lưu trên máy. Điện thoại: expo-sqlite/kv-store. Bản web (để xem thử): localStorage.
 * Đọc/ghi đều bọc try/catch để app vẫn chạy khi bộ nhớ lỗi.
 */
type KhoKhoa = { getItemAsync(k: string): Promise<string | null>; setItemAsync(k: string, v: string): Promise<void> };

let kho: KhoKhoa | null = null;
function layKho(): KhoKhoa {
  if (kho) return kho;
  if (Platform.OS === 'web') {
    kho = {
      async getItemAsync(k) { try { return globalThis.localStorage?.getItem(k) ?? null; } catch { return null; } },
      async setItemAsync(k, v) { try { globalThis.localStorage?.setItem(k, v); } catch { /* bỏ qua */ } },
    };
  } else {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    kho = require('expo-sqlite/kv-store').default as KhoKhoa;
  }
  return kho;
}

export async function docJson<T>(khoa: string): Promise<T | null> {
  try {
    const s = await layKho().getItemAsync(khoa);
    return s ? (JSON.parse(s) as T) : null;
  } catch {
    return null;
  }
}

export async function ghiJson(khoa: string, gt: unknown): Promise<void> {
  try {
    await layKho().setItemAsync(khoa, JSON.stringify(gt));
  } catch {
    /* bỏ qua: lần sau ghi lại */
  }
}
