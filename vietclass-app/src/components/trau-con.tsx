import { Image } from 'expo-image';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Animated, Dimensions, Easing, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Nut } from '@/components/nut';
import { CHU, MAU, TRAU, type TenTrau } from '@/theme';

/**
 * Pop-up Trâu Con: Trâu Con bật lên từ dưới màn hình.
 * Chỉ dùng ở lúc quan trọng (xong bài, chuỗi ngày, kết quả kiểm tra, bài khoá, mẹo),
 * không bật sau mỗi câu trả lời.
 */
export type NutPop = { chu: string; kieu?: 'chinh' | 'sao' | 'vien' | 'den' | 'lien-ket'; lam?: () => void };
export type Pop = { anh?: TenTrau; tieu: string; nd?: string; them?: ReactNode; nut?: NutPop[]; hoaGiay?: boolean };

const Ctx = createContext<{ hien: (p: Pop) => void; dong: () => void }>({ hien: () => {}, dong: () => {} });

export function useTrauCon() {
  return useContext(Ctx);
}

export function TrauConProvider({ children, chuTiep }: { children: ReactNode; chuTiep: string }) {
  const [pop, setPop] = useState<Pop | null>(null);
  const [mo, setMo] = useState(false);
  const truot = useRef(new Animated.Value(0)).current;
  const nhay = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

  const hien = useCallback((p: Pop) => {
    setPop(p);
    setMo(true);
  }, []);
  const dong = useCallback(() => {
    Animated.timing(truot, { toValue: 0, duration: 160, useNativeDriver: true }).start(() => setMo(false));
  }, [truot]);

  useEffect(() => {
    if (!mo) return;
    truot.setValue(0);
    nhay.setValue(0);
    Animated.parallel([
      Animated.spring(truot, { toValue: 1, friction: 8, tension: 70, useNativeDriver: true }),
      Animated.sequence([Animated.delay(90), Animated.spring(nhay, { toValue: 1, friction: 4, tension: 120, useNativeDriver: true })]),
    ]).start();
  }, [mo, pop, truot, nhay]);

  const gt = useMemo(() => ({ hien, dong }), [hien, dong]);
  const cao = Dimensions.get('window').height;
  const nut = pop?.nut ?? [{ chu: chuTiep }];

  return (
    <Ctx.Provider value={gt}>
      {children}
      <Modal visible={mo} transparent animationType="fade" onRequestClose={dong} statusBarTranslucent>
        <Pressable style={s.man} onPress={dong} accessibilityLabel="Đóng" />
        {pop?.hoaGiay ? <HoaGiay /> : null}
        <Animated.View
          style={[s.tam, { paddingBottom: 24 + insets.bottom, transform: [{ translateY: truot.interpolate({ inputRange: [0, 1], outputRange: [cao * 0.6, 0] }) }] }]}
          accessibilityViewIsModal>
          <Animated.View
            style={[s.anhBoc, {
              transform: [
                { scale: nhay.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }) },
                { rotate: nhay.interpolate({ inputRange: [0, 1], outputRange: ['-8deg', '0deg'] }) },
              ],
            }]}>
            <Image source={TRAU[pop?.anh ?? 'vay']} style={s.anh} contentFit="contain" accessibilityLabel="Trâu Con" />
          </Animated.View>
          <Text style={s.tieu} accessibilityRole="header">{pop?.tieu}</Text>
          {pop?.nd ? <Text style={s.nd}>{pop.nd}</Text> : null}
          {pop?.them}
          <View style={{ gap: 10, marginTop: 8, alignSelf: 'stretch' }}>
            {nut.map((n, i) => (
              <Nut key={i} chu={n.chu} kieu={n.kieu ?? (i === 0 ? 'chinh' : 'vien')} onPress={() => { dong(); n.lam?.(); }} />
            ))}
          </View>
        </Animated.View>
      </Modal>
    </Ctx.Provider>
  );
}

const MAU_HOA = [MAU.sao, MAU.lua, MAU.xanh, MAU.chinh, MAU.tim, MAU.matTroi];

function HoaGiay() {
  const { width, height } = Dimensions.get('window');
  const manh = useMemo(
    () => Array.from({ length: 34 }, (_, i) => ({ x: Math.random() * width, tre: Math.random() * 500, mau: MAU_HOA[i % 6], v: new Animated.Value(0) })),
    [width],
  );
  useEffect(() => {
    Animated.parallel(
      manh.map((m) => Animated.timing(m.v, { toValue: 1, duration: 1600, delay: m.tre, easing: Easing.in(Easing.quad), useNativeDriver: true })),
    ).start();
  }, [manh]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {manh.map((m, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute', left: m.x, top: -16, width: 9, height: 14, borderRadius: 2, backgroundColor: m.mau,
            transform: [
              { translateY: m.v.interpolate({ inputRange: [0, 1], outputRange: [0, height + 40] }) },
              { rotate: m.v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '540deg'] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  man: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,48,96,0.35)' },
  tam: {
    position: 'absolute', left: 0, right: 0, bottom: 0,
    backgroundColor: MAU.nen, borderTopLeftRadius: 30, borderTopRightRadius: 30, borderTopWidth: 6, borderColor: MAU.sao,
    paddingTop: 76, paddingHorizontal: 22, alignItems: 'center', gap: 8,
  },
  anhBoc: { position: 'absolute', top: -96, alignSelf: 'center' },
  anh: { width: 156, height: 168 },
  tieu: { fontFamily: CHU.tieuDe, fontSize: 25, color: MAU.chu, textAlign: 'center', lineHeight: 30 },
  nd: { fontFamily: CHU.thuong, fontSize: 16, color: MAU.chuPhu, textAlign: 'center', lineHeight: 22 },
});
