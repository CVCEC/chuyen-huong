import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Loa } from '@/components/bai-tap';
import { cham, Nut } from '@/components/nut';
import { useTrauCon } from '@/components/trau-con';
import { useChu, useNgon } from '@/i18n';
import { denHan, ngayCucBo } from '@/logic/co-ban';
import { CHU, MAU, TRAU } from '@/theme';
import { ghiOnThe, useTienDo } from '@/tien-do';

/** Ôn tập: thẻ nhớ đến hạn hôm nay (hộp Leitner). Chạm để lật, rồi chọn Nhớ rồi / Chưa nhớ. */
export default function OnTap() {
  const chu = useChu();
  const ngon = useNgon();
  const trau = useTrauCon();
  const insets = useSafeAreaInsets();
  const the = useTienDo((t) => t.the);
  const homNay = ngayCucBo();
  const [phien] = useState(() => Object.entries(the).filter(([, v]) => denHan(v, homNay)).map(([k]) => k));
  const [i, setI] = useState(0);
  const [lat, setLat] = useState(false);
  const [nho, setNho] = useState(0);
  const quay = useRef(new Animated.Value(0)).current;
  const tongThe = Object.keys(the).length;
  const dangOn = useMemo(() => phien.filter((k) => the[k]), [phien, the]);

  const latThe = () => {
    Animated.spring(quay, { toValue: lat ? 0 : 1, friction: 8, useNativeDriver: true }).start();
    setLat(!lat);
  };
  const tra = (daNho: boolean) => {
    cham(daNho ? 'dung' : 'nhe');
    ghiOnThe(dangOn[i], daNho);
    const n = nho + (daNho ? 1 : 0);
    setNho(n);
    quay.setValue(0);
    setLat(false);
    if (i + 1 >= dangOn.length) {
      trau.hien({ anh: 'mung', hoaGiay: true, tieu: chu.onHet, nd: `${n}/${dangOn.length}` });
    }
    setI(i + 1);
  };

  const dau = (
    <View>
      <Text style={s.tieu} accessibilityRole="header">{chu.onTieu}</Text>
      <Text style={s.phu}>{chu.onNd}</Text>
    </View>
  );

  if (tongThe === 0 || i >= dangOn.length) {
    return (
      <ScrollView contentContainerStyle={[s.vung, { paddingTop: insets.top + 12 }]}>
        {dau}
        <View style={s.trong}>
          <Image source={tongThe === 0 ? TRAU.doc : TRAU.mung} style={{ width: 120, height: 130 }} contentFit="contain" />
          <Text style={[s.phu, { textAlign: 'center' }]}>{tongThe === 0 ? chu.onTrong : chu.onHet}</Text>
          {tongThe === 0 ? <Nut chu={chu.batDau} onPress={() => router.push('/hoc')} style={{ alignSelf: 'stretch' }} /> : null}
        </View>
      </ScrollView>
    );
  }

  const tu = dangOn[i];
  const t = the[tu];
  const truoc = quay.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const sau = quay.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  return (
    <ScrollView contentContainerStyle={[s.vung, { paddingTop: insets.top + 12 }]}>
      {dau}
      <Text style={[s.phu, { fontFamily: CHU.dam }]}>{chu.homNayOn(dangOn.length)} · {i + 1}/{dangOn.length}</Text>
      <Pressable onPress={latThe} accessibilityRole="button" accessibilityLabel={chu.latThe} style={{ height: 300 }}>
        <Animated.View style={[s.mat, s.matTruoc, { transform: [{ perspective: 1000 }, { rotateY: truoc }] }]}>
          <Text style={s.tu}>{tu}</Text>
          <Loa am={t.am ? { url: t.am, chu: tu } : { chu: tu }} />
          <Text style={s.goi}>{chu.latThe}</Text>
        </Animated.View>
        <Animated.View style={[s.mat, s.matSau, { transform: [{ perspective: 1000 }, { rotateY: sau }] }]}>
          <Text style={s.nghia}>{ngon === 'en' ? t.nghiaEn : t.nghiaVi}</Text>
          <Text style={s.nghiaPhu}>{ngon === 'en' ? t.nghiaVi : t.nghiaEn}</Text>
        </Animated.View>
      </Pressable>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Nut chu={chu.chuaNho} kieu="vien" onPress={() => tra(false)} style={{ flex: 1 }} />
        <Nut chu={chu.nho} onPress={() => tra(true)} style={{ flex: 1 }} />
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  vung: { padding: 18, gap: 16, paddingBottom: 40 },
  tieu: { fontFamily: CHU.tieuDe, fontSize: 30, color: MAU.chu },
  phu: { fontFamily: CHU.thuong, fontSize: 15, color: MAU.chuPhu },
  trong: { backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 24, padding: 20, alignItems: 'center', gap: 12 },
  mat: { position: 'absolute', inset: 0, borderRadius: 28, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20, backfaceVisibility: 'hidden' },
  matTruoc: { backgroundColor: MAU.the, borderWidth: 2, borderBottomWidth: 8, borderColor: MAU.vien },
  matSau: { backgroundColor: MAU.xanh, borderBottomWidth: 8, borderColor: MAU.xanhDam },
  tu: { fontFamily: CHU.doc, fontSize: 40, color: MAU.chu, textAlign: 'center' },
  goi: { fontFamily: CHU.dam, fontSize: 14, color: MAU.chuPhu },
  nghia: { fontFamily: CHU.tieuDe, fontSize: 28, color: '#fff', textAlign: 'center' },
  nghiaPhu: { fontFamily: CHU.thuong, fontSize: 16, color: '#fff', opacity: 0.92, textAlign: 'center' },
});
