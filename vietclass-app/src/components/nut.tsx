import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CHAM_TOI_THIEU, CHU, MAU } from '@/theme';

type Kieu = 'chinh' | 'sao' | 'do' | 'vien' | 'den' | 'xanh' | 'lien-ket';

const KIEU: Record<Exclude<Kieu, 'lien-ket'>, { nen: string; bong: string; chu: string; vien?: string }> = {
  chinh: { nen: MAU.lua, bong: MAU.luaDam, chu: '#173300' },
  sao: { nen: MAU.sao, bong: MAU.saoDam, chu: '#3A2400' },
  do: { nen: MAU.chinh, bong: MAU.chinhDam, chu: '#FFFFFF' },
  vien: { nen: MAU.the, bong: MAU.vien, chu: MAU.chu, vien: MAU.vien },
  den: { nen: '#000000', bong: '#000000', chu: '#FFFFFF' },
  xanh: { nen: MAU.xanh, bong: MAU.xanhDam, chu: '#FFFFFF' },
};

export function cham(kieu: 'nhe' | 'dung' | 'sai' = 'nhe') {
  if (Platform.OS === 'web') return;
  if (kieu === 'dung') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  else if (kieu === 'sai') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  else void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

/** Nút nổi khối kiểu "viên thuốc" của trường: bóng dưới 5px, ấn xuống thì lún. */
export function Nut({
  chu, kieu = 'chinh', tat, onPress, style, trai,
}: {
  chu: string;
  kieu?: Kieu;
  tat?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  trai?: ReactNode;
}) {
  if (kieu === 'lien-ket') {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" style={[s.lienKet, style]} hitSlop={8}>
        <Text style={s.lienKetChu}>{chu}</Text>
      </Pressable>
    );
  }
  const k = tat ? { nen: MAU.vien, bong: '#E2D3B5', chu: MAU.xamDam } : KIEU[kieu];
  return (
    <Pressable
      onPress={() => { cham(); onPress?.(); }}
      disabled={tat}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!tat }}
      style={[{ paddingBottom: 5 }, style]}>
      {({ pressed }) => (
        <View
          style={[
            s.nut,
            { backgroundColor: k.nen, borderColor: 'vien' in k && k.vien ? k.vien : k.nen },
            pressed && !tat ? { transform: [{ translateY: 3 }], shadowOffset: { width: 0, height: 2 } } : null,
            { shadowColor: k.bong },
          ]}>
          {trai}
          <Text style={[s.chu, { color: k.chu }]}>{chu}</Text>
        </View>
      )}
    </Pressable>
  );
}

const s = StyleSheet.create({
  nut: {
    minHeight: 54,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 18,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
    // Android không có bóng cứng; dùng viền dưới thay thế
    borderBottomWidth: Platform.OS === 'android' ? 6 : 2,
  },
  chu: { fontFamily: CHU.dam, fontSize: 17 },
  lienKet: { minHeight: CHAM_TOI_THIEU, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  lienKetChu: { fontFamily: CHU.dam, fontSize: 15, color: MAU.chuPhu, textDecorationLine: 'underline' },
});
