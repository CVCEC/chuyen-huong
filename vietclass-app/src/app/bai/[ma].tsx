import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BieuTuong } from '@/components/bieu-tuong';
import { Nut } from '@/components/nut';
import { useTrauCon } from '@/components/trau-con';
import { TrinhChoi, type KetQuaBai } from '@/components/trinh-choi';
import { useChu, useNgon } from '@/i18n';
import { tinhSao } from '@/logic/co-ban';
import { timBai, tuMoiCua } from '@/noi-dung/khoa-hoc';
import { CHU, MAU, TRAU } from '@/theme';
import { chuoiHomNay, ghiXongBai, layTrangThai } from '@/tien-do';

export default function ManBai() {
  const { ma } = useLocalSearchParams<{ ma: string }>();
  const chu = useChu();
  const ngon = useNgon();
  const trau = useTrauCon();
  const insets = useSafeAreaInsets();
  const tim = timBai(String(ma));
  const ds = useMemo(() => (tim ? tim.bai.taoBaiTap(ngon) : []), [tim, ngon]);
  const [kq, setKq] = useState<KetQuaBai | null>(null);

  if (!tim || ds.length === 0) {
    return (
      <View style={[s.ket, { paddingTop: insets.top + 40 }]}>
        <Image source={TRAU.lo} style={{ width: 150, height: 160 }} contentFit="contain" />
        <Text style={s.ketTieu}>{chu.dangSoan}</Text>
        <Nut chu={chu.tiepTuc} onPress={() => router.back()} style={{ alignSelf: 'stretch' }} />
      </View>
    );
  }

  if (kq) {
    const sao = tinhSao(kq.dungLanDau, kq.tongCham);
    const tyLe = kq.tongCham ? Math.round((kq.dungLanDau / kq.tongCham) * 100) : 100;
    const phut = `${Math.floor(kq.giay / 60)}:${String(kq.giay % 60).padStart(2, '0')}`;
    const xong = () => {
      const chuoiTruoc = chuoiHomNay(layTrangThai());
      ghiXongBai(tim.bai.ma, sao, kq.giay, tuMoiCua(ds));
      const chuoiSau = chuoiHomNay(layTrangThai());
      router.back();
      if (chuoiSau > chuoiTruoc) {
        setTimeout(() => trau.hien({ anh: 'mung', hoaGiay: true, tieu: chu.chuoiTieu(chuoiSau), nd: chu.chuoiNd }), 350);
      }
    };
    return (
      <View style={[s.ket, { paddingTop: insets.top + 30, paddingBottom: insets.bottom + 20 }]}>
        <Image source={TRAU.mung} style={{ width: 180, height: 196 }} contentFit="contain" accessibilityLabel="Trâu Con" />
        <Text style={s.ketTieu} accessibilityRole="header">{chu.xongBai}</Text>
        <Text style={s.ketPhu}>{ngon === 'en' ? tim.bai.ten.en : tim.bai.ten.vi} · {tim.chang.ten}</Text>
        <View style={s.oKq}>
          <O nhan={chu.kqSao} mau={MAU.sao} mauChu={MAU.saoDam} giaTri={String(sao)} sao />
          <O nhan={chu.kqDung} mau={MAU.lua} mauChu={MAU.dung} giaTri={`${tyLe}%`} />
          <O nhan={chu.kqGio} mau={MAU.xanh} mauChu={MAU.xanhDam} giaTri={phut} />
        </View>
        <View style={{ flex: 1 }} />
        <Nut chu={chu.tiepTuc} onPress={xong} style={{ alignSelf: 'stretch' }} />
      </View>
    );
  }

  return <TrinhChoi ds={ds} onXong={setKq} onThoat={() => router.back()} />;
}

function O({ nhan, mau, mauChu, giaTri, sao }: { nhan: string; mau: string; mauChu: string; giaTri: string; sao?: boolean }) {
  return (
    <View style={[s.o, { borderColor: mau }]}>
      <Text style={[s.oNhan, { backgroundColor: mau }]}>{nhan}</Text>
      <View style={s.oGt}>
        {sao ? <BieuTuong ten="sao" co={20} mau={MAU.sao} /> : null}
        <Text style={[s.oGtChu, { color: mauChu }]}>{giaTri}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  ket: { flex: 1, backgroundColor: MAU.nen, alignItems: 'center', paddingHorizontal: 20, gap: 12 },
  ketTieu: { fontFamily: CHU.tieuDe, fontSize: 32, color: MAU.saoDam, textAlign: 'center' },
  ketPhu: { fontFamily: CHU.thuong, fontSize: 15, color: MAU.chuPhu, textAlign: 'center' },
  oKq: { flexDirection: 'row', gap: 10, alignSelf: 'stretch', marginTop: 8 },
  o: { flex: 1, borderWidth: 2, borderRadius: 16, overflow: 'hidden', backgroundColor: MAU.the },
  oNhan: { fontFamily: CHU.dam, fontSize: 12, color: '#fff', textAlign: 'center', paddingVertical: 3, textTransform: 'uppercase' },
  oGt: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 10 },
  oGtChu: { fontFamily: CHU.tieuDe, fontSize: 24 },
});
