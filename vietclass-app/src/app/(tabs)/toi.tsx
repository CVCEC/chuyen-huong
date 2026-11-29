import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Nut } from '@/components/nut';
import { useTrauCon } from '@/components/trau-con';
import { useChu } from '@/i18n';
import { CHU, MAU, TRAU, type TenTrau } from '@/theme';
import { datTrangThai, useTienDo, xoaHetTrenMay } from '@/tien-do';

const VE_TRUONG: { vi: string; en: string; anh: TenTrau; url: string }[] = [
  { vi: 'Triển lãm', en: 'Exhibition', anh: 'nghe', url: 'https://vietclass.cvcec.org/trien-lam/' },
  { vi: 'Tin tức', en: 'News', anh: 'doc', url: 'https://vietclass.cvcec.org/tin-tuc/' },
  { vi: 'Giáo viên', en: 'Teachers', anh: 'chi', url: 'https://vietclass.cvcec.org/giao-vien/' },
  { vi: 'Giới thiệu', en: 'About', anh: 'co', url: 'https://vietclass.cvcec.org/gioi-thieu/' },
  { vi: 'Chung tay', en: 'Get involved', anh: 'khen', url: 'https://vietclass.cvcec.org/chung-tay/' },
  { vi: 'Điều khoản sử dụng', en: 'Terms of use', anh: 'lo', url: 'https://vietclass.cvcec.org/dieu-khoan/' },
  { vi: 'Chính sách bảo mật', en: 'Privacy policy', anh: 'lo', url: 'https://vietclass.cvcec.org/bao-mat/' },
];

export default function Toi() {
  const chu = useChu();
  const trau = useTrauCon();
  const insets = useSafeAreaInsets();
  const t = useTienDo((x) => x);
  const mucTieu = [5, 10, 15, 20];

  return (
    <ScrollView contentContainerStyle={[s.vung, { paddingTop: insets.top + 12 }]}>
      <Text style={s.tieu} accessibilityRole="header">{chu.toiTieu}</Text>
      <View style={s.hoSo}>
        <View style={s.anh}><Image source={TRAU.vay} style={{ width: 58, height: 64, marginTop: 12 }} contentFit="contain" /></View>
        <View style={{ flex: 1 }}>
          <Text style={s.ten}>{t.hoSo ? t.hoSo.bietDanh : chu.khach}</Text>
          <Text style={s.phu}>{t.hoSo ? `${t.hoSo.conVat} · ${chu.tuoi[t.hoSo.nhomTuoi]}` : chu.khachNd}</Text>
        </View>
      </View>
      <Nut chu={t.hoSo ? chu.hoSoTieu : chu.taoHoSo} kieu={t.hoSo ? 'vien' : 'chinh'} onPress={() => router.push('/ho-so')} />

      <Text style={s.nhom}>{chu.caiDat}</Text>
      <View style={s.khoi}>
        <View style={s.dong}>
          <Text style={s.dongChu}>{chu.ngonNguApp}</Text>
          <View style={s.congTac}>
            {(['vi', 'en'] as const).map((n) => (
              <Pressable key={n} onPress={() => datTrangThai({ ngon: n })} accessibilityRole="radio" accessibilityState={{ selected: t.ngon === n }}
                style={[s.congTacNut, t.ngon === n && { backgroundColor: MAU.chu }]}>
                <Text style={[s.congTacChu, t.ngon === n && { color: '#fff' }]}>{n.toUpperCase()}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Pressable style={s.dong} accessibilityRole="button"
          onPress={() => datTrangThai({ mucTieuPhut: mucTieu[(mucTieu.indexOf(t.mucTieuPhut) + 1) % mucTieu.length] })}>
          <Text style={s.dongChu}>{chu.mucTieuNgay}</Text>
          <Text style={s.phu}>{t.mucTieuPhut} {chu.phut} ›</Text>
        </Pressable>
        <Pressable style={[s.dong, { borderBottomWidth: 0 }]} accessibilityRole="button" onPress={() => router.push('/kiem-tra')}>
          <Text style={s.dongChu}>{chu.lamLaiTest}</Text>
          <Text style={s.phu}>›</Text>
        </Pressable>
      </View>

      <Text style={s.nhom}>{chu.veTruong}</Text>
      <View style={s.khoi}>
        {VE_TRUONG.map((v, i) => (
          <Pressable key={v.url} style={[s.dong, i === VE_TRUONG.length - 1 && { borderBottomWidth: 0 }]} accessibilityRole="link" onPress={() => Linking.openURL(v.url)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Image source={TRAU[v.anh]} style={{ width: 36, height: 40 }} contentFit="contain" />
              <Text style={s.dongChu}>{t.ngon === 'en' ? v.en : v.vi}</Text>
            </View>
            <Text style={s.phu}>›</Text>
          </Pressable>
        ))}
      </View>

      <Nut
        chu={chu.xoaMay}
        kieu="lien-ket"
        onPress={() => trau.hien({
          anh: 'nghi', tieu: chu.xoaMay, nd: chu.xoaMayNd,
          nut: [{ chu: chu.oLai }, { chu: chu.xoa, kieu: 'lien-ket', lam: () => { xoaHetTrenMay(); router.replace('/chao'); } }],
        })}
      />
      <Text style={s.banQuyen}>{chu.banQuyen}</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  vung: { padding: 18, gap: 14, paddingBottom: 40 },
  tieu: { fontFamily: CHU.tieuDe, fontSize: 30, color: MAU.chu },
  hoSo: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  anh: { width: 66, height: 66, borderRadius: 33, backgroundColor: MAU.matTroi, borderWidth: 3, borderColor: '#fff', alignItems: 'center', overflow: 'hidden' },
  ten: { fontFamily: CHU.tieuDe, fontSize: 22, color: MAU.chu },
  phu: { fontFamily: CHU.thuong, fontSize: 14, color: MAU.chuPhu },
  nhom: { fontFamily: CHU.dam, fontSize: 13, color: MAU.chuPhu, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: -6, marginTop: 6 },
  khoi: { backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 20, overflow: 'hidden' },
  dong: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 2, borderColor: MAU.vien },
  dongChu: { fontFamily: CHU.dam, fontSize: 16, color: MAU.chu },
  congTac: { flexDirection: 'row', backgroundColor: MAU.vien, borderRadius: 12, padding: 3 },
  congTacNut: { minWidth: 48, minHeight: 36, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  congTacChu: { fontFamily: CHU.dam, fontSize: 14, color: MAU.chu },
  banQuyen: { fontFamily: CHU.thuong, fontSize: 11, color: MAU.xamDam, textAlign: 'center' },
});
