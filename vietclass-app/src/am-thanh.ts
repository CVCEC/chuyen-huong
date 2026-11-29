import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';

/**
 * Âm thanh của app.
 * Ưu tiên tệp giọng chuẩn của trường (cô Hà, sách Vui học…), phát thẳng từ trang của trường.
 * Chưa có tệp thì TẠM dùng giọng máy (vi-VN), đúng quy tắc chung của trường.
 * Có thể phát một đoạn của tệp (bd → kt, tính bằng giây), dùng cho từng câu thơ.
 */
export type Am = { url?: string; bd?: number; kt?: number; chu?: string };

let player: AudioPlayer | null = null;
let urlHienTai: string | null = null;
let theoDoi: { remove(): void } | null = null;
let hen: ReturnType<typeof setInterval> | null = null;
let daCaiCheDo = false;

async function caiCheDo() {
  if (daCaiCheDo) return;
  daCaiCheDo = true;
  try {
    await setAudioModeAsync({ playsInSilentMode: true });
  } catch {
    /* web hoặc máy không hỗ trợ */
  }
}

export function dungPhat() {
  if (hen) clearInterval(hen);
  hen = null;
  theoDoi?.remove();
  theoDoi = null;
  try { player?.pause(); } catch { /* bỏ qua */ }
  void Speech.stop();
}

/** Phát âm thanh; gọi `xong` khi hết (hoặc khi lỗi, để màn hình không bị kẹt). */
export async function phat(am: Am, xong?: () => void): Promise<void> {
  dungPhat();
  await caiCheDo();
  if (am.url) {
    try {
      if (!player) {
        player = createAudioPlayer(am.url, { updateInterval: 50 });
        urlHienTai = am.url;
      } else if (urlHienTai !== am.url) {
        player.replace(am.url);
        urlHienTai = am.url;
      }
      const p = player;
      const batDau = async () => {
        await p.seekTo(am.bd ?? 0);
        p.play();
        if (am.kt != null) {
          const kt = am.kt;
          hen = setInterval(() => {
            if (p.currentTime >= kt) {
              dungPhat();
              xong?.();
            }
          }, 40);
        }
      };
      theoDoi = p.addListener('playbackStatusUpdate', (s) => {
        if (s.didJustFinish) {
          dungPhat();
          xong?.();
        }
      });
      if (p.isLoaded) await batDau();
      else {
        const cho = p.addListener('playbackStatusUpdate', (s) => {
          if (s.isLoaded) {
            cho.remove();
            void batDau();
          }
        });
      }
      return;
    } catch {
      if (!am.chu) { xong?.(); return; }
    }
  }
  if (am.chu) {
    Speech.speak(am.chu, { language: 'vi-VN', rate: 0.85, onDone: xong, onError: () => xong?.() });
  } else {
    xong?.();
  }
}

export function giongMay(chu: string): Am {
  return { chu };
}
