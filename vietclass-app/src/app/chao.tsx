import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BieuTuong } from '@/components/bieu-tuong';
import { CanhLang } from '@/components/canh';
import { cham, Nut } from '@/components/nut';
import { useChu } from '@/i18n';
import { CHU, MAU, TRAU, type TenTrau } from '@/theme';
import { datTrangThai, huongCua, useTienDo, type NhomTuoi } from '@/tien-do';

/** Mở đầu: ngôn ngữ → tuổi → lý do → mục tiêu → trình độ. Chưa tới 1 phút là vào học. */
type Buoc = 'chao' | 'tuoi' | 'lydo' | 'muctieu' | 'trinhdo';
const THU_TU: Buoc[] = ['chao', 'tuoi', 'lydo', 'muctieu', 'trinhdo'];

export default function Chao() {
  const chu = useChu();
  const t = useTienDo((x) => x);
  const [buoc, setBuoc] = useState<Buoc>('chao');
  const insets = useSafeAreaInsets();
  const nhun = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(Animated.sequence([
      Animated.timing(nhun, { toValue: -8, duration: 1200, useNativeDriver: true }),
      Animated.timing(nhun, { toValue: 0, duration: 1200, useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, [nhun]);

  const lui = () => setBuoc(THU_TU[Math.max(0, THU_TU.indexOf(buoc) - 1)]);
  const xong = (kiemTra: boolean) => {
    datTrangThai({ daChao: true });
    router.replace('/hoc');
    const huong = huongCua(t);
    if (kiemTra) router.push('/kiem-tra');
    else router.push(`/bai/${huong === 'lo-trinh' ? 'vh1-01-nam' : 'lensau-01-nghe'}`);
  };

  if (buoc === 'chao') {
    return (
      <View style={{ flex: 1, backgroundColor: MAU.lua }}>
        <View style={{ flex: 1, alignItems: 'center', paddingTop: insets.top + 30, paddingHorizontal: 24 }}>
          <CanhLang cao={520} />
          <Text style={s.logo} accessibilityRole="header">Viet<Text style={{ color: MAU.chinh }}>class</Text></Text>
          <Text style={s.khauHieu}>{chu.khauHieu}</Text>
          <Text style={s.khauHieuPhu}>{chu.khauHieuPhu}</Text>
          <Animated.View style={{ transform: [{ translateY: nhun }], marginTop: 10 }}>
            <Image source={TRAU.vay} style={{ width: 190, height: 210 }} contentFit="contain" accessibilityLabel="Trâu Con" />
          </Animated.View>
        </View>
        <View style={[s.duoi, { paddingBottom: insets.bottom + 22 }]}>
          <Text style={s.hoiNgon}>{chu.banNoi}</Text>
          <Nut chu="I speak English" onPress={() => { datTrangThai({ ngon: 'en' }); setBuoc('tuoi'); }} />
          <Nut chu="Tôi nói tiếng Việt" kieu="sao" onPress={() => { datTrangThai({ ngon: 'vi' }); setBuoc('tuoi'); }} />
          <Nut chu={chu.daCoTk} kieu="lien-ket" onPress={() => { datTrangThai({ daChao: true }); router.replace('/toi'); }} />
        </View>
      </View>
    );
  }

  const soBuoc = THU_TU.indexOf(buoc);
  let hoi = '';
  let anh: TenTrau = 'nghi';
  let noiDung: React.ReactNode = null;
  let choTiep: null | boolean = null;

  if (buoc === 'tuoi') {
    hoi = chu.tuoiHoi;
    anh = 'vay';
    noiDung = (['5-8', '9-14', '15-17', '18+'] as NhomTuoi[]).map((n) => (
      <O key={n} chon={t.nhomTuoi === n} onPress={() => { datTrangThai({ nhomTuoi: n }); setBuoc('lydo'); }}
        chinh={chu.tuoi[n]} phu={n === '5-8' || n === '9-14' ? chu.tuoiPhu.lang : chu.tuoiPhu.loTrinh} />
    ));
  } else if (buoc === 'lydo') {
    hoi = chu.lyDoHoi;
    noiDung = chu.lyDo.map((l, i) => (
      <O key={i} chon={t.lyDo === i} onPress={() => datTrangThai({ lyDo: i })} chinh={l} bieu={['tim', 'sach', 'nha', 'sao', 'lua'][i] as 'tim'} />
    ));
    choTiep = t.lyDo !== null;
  } else if (buoc === 'muctieu') {
    hoi = chu.mucTieuHoi;
    anh = 'doc';
    noiDung = chu.mucTieu.map(([p, nhan]) => (
      <O key={p} chon={t.mucTieuPhut === p} onPress={() => datTrangThai({ mucTieuPhut: p })} chinh={`${p} ${chu.phut}`} phai={nhan} />
    ));
    choTiep = true;
  } else {
    hoi = chu.trinhDoHoi;
    anh = 'chi';
    noiDung = (
      <>
        <O chinh={chu.moi} phu={chu.moiPhu} bieu="lua" onPress={() => xong(false)} />
        <O chinh={chu.biet} phu={chu.bietPhu} bieu="sao" onPress={() => xong(true)} />
      </>
    );
  }

  return (
    <View style={[s.man, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }]}>
      <View style={s.dau}>
        <Pressable onPress={lui} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back" style={s.nutLui}>
          <BieuTuong ten="quay" mau={MAU.xamDam} />
        </Pressable>
        <View style={s.thanh}><View style={[s.thanhChay, { width: `${(soBuoc / 4) * 100}%` }]} /></View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <View style={s.trauNoi}>
          <Image source={TRAU[anh]} style={{ width: 96, height: 104 }} contentFit="contain" />
          <View style={s.bong}><Text style={s.hoi}>{hoi}</Text>{buoc === 'tuoi' ? <Text style={s.hoiPhu}>{chu.tuoiNd}</Text> : null}</View>
        </View>
        <View style={{ gap: 10 }}>{noiDung}</View>
      </ScrollView>
      {choTiep !== null ? (
        <View style={{ paddingHorizontal: 20 }}>
          <Nut chu={chu.tiepTuc} tat={!choTiep} onPress={() => setBuoc(THU_TU[soBuoc + 1])} />
        </View>
      ) : null}
    </View>
  );
}

function O({ chinh, phu, phai, bieu, chon, onPress }: { chinh: string; phu?: string; phai?: string; bieu?: 'tim' | 'sach' | 'nha' | 'sao' | 'lua'; chon?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={() => { cham(); onPress(); }}
      accessibilityRole="button"
      accessibilityState={{ selected: !!chon }}
      style={[s.o, chon && { borderColor: MAU.xanh, backgroundColor: MAU.xanhNhat }]}>
      {bieu ? <View style={s.oBieu}><BieuTuong ten={bieu} co={24} mau={chon ? MAU.xanhDam : MAU.chinh} /></View> : null}
      <View style={{ flex: 1 }}>
        <Text style={[s.oChinh, chon && { color: MAU.xanhDam }]}>{chinh}</Text>
        {phu ? <Text style={s.oPhu}>{phu}</Text> : null}
      </View>
      {phai ? <Text style={s.oPhu}>{phai}</Text> : null}
    </Pressable>
  );
}

const s = StyleSheet.create({
  logo: { fontFamily: CHU.tieuDe, fontSize: 52, color: MAU.chu, lineHeight: 60 },
  khauHieu: { fontFamily: CHU.dam, fontSize: 18, color: MAU.chu, textAlign: 'center' },
  khauHieuPhu: { fontFamily: CHU.thuong, fontSize: 15, color: MAU.chuPhu },
  duoi: { backgroundColor: MAU.nen, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 20, gap: 8 },
  hoiNgon: { fontFamily: CHU.dam, fontSize: 16, color: MAU.chu, textAlign: 'center', marginBottom: 4 },
  man: { flex: 1, backgroundColor: MAU.nen },
  dau: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16 },
  nutLui: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  thanh: { flex: 1, height: 14, borderRadius: 999, backgroundColor: MAU.vien, overflow: 'hidden' },
  thanhChay: { height: '100%', backgroundColor: MAU.lua, borderRadius: 999 },
  trauNoi: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  bong: { flex: 1, backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 20, padding: 14, marginBottom: 22 },
  hoi: { fontFamily: CHU.dam, fontSize: 18, color: MAU.chu },
  hoiPhu: { fontFamily: CHU.thuong, fontSize: 14, color: MAU.chuPhu, marginTop: 2 },
  o: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, borderWidth: 2, borderBottomWidth: 5, borderColor: MAU.vien, backgroundColor: MAU.the, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 12 },
  oBieu: { width: 32, alignItems: 'center' },
  oChinh: { fontFamily: CHU.dam, fontSize: 17, color: MAU.chu },
  oPhu: { fontFamily: CHU.thuong, fontSize: 14, color: MAU.chuPhu },
});
