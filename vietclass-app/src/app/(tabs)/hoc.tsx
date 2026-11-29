import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BieuTuong } from '@/components/bieu-tuong';
import { cham } from '@/components/nut';
import { useTrauCon } from '@/components/trau-con';
import { trangThaiDuong, type TrangThaiBai } from '@/duong-hoc';
import { useChu, useNgon } from '@/i18n';
import type { Bai, Chang } from '@/noi-dung/khoa-hoc';
import { CHU, MAU, TRAU } from '@/theme';
import { chuoiHomNay, useTienDo } from '@/tien-do';

/** Lệch ngang của các nút bài để thành đường uốn lượn. */
const LECH = [0, -54, -76, -44, 10, 58, 76, 40];

/**
 * Các góc học trên web (xem thêm), giữ đúng thứ tự TTV_DANH_SACH của trường.
 * Góc học chỉ mở bên trong cổng (khoá "chỉ học qua cổng"), nên mọi ô đều mở trang Học tập của cổng.
 */
const CONG_HOC_TAP = 'https://vietclass.cvcec.org/hoc-tap/';
const GOC_WEB = [
  { vi: 'Luyện nói', en: 'Speaking', mau: '#29B6E8', anh: 'chi' },
  { vi: 'Tiếng Việt', en: 'Vietnamese', mau: '#3A86D4', anh: 'nghi' },
  { vi: 'Văn hoá', en: 'Culture', mau: '#A9774A', anh: 'vay' },
  { vi: 'Ngữ pháp', en: 'Grammar', mau: '#5868D0', anh: 'co' },
  { vi: 'Bản đồ', en: 'Map', mau: '#22B0A3', anh: 'leoNui' },
  { vi: 'Hát ca', en: 'Songs', mau: '#BF55A0', anh: 'nghe' },
  { vi: 'Kho báu', en: 'Sayings', mau: '#E8A417', anh: 'lo' },
  { vi: 'Cổ tích', en: 'Tales', mau: '#9B7FE0', anh: 'doc' },
] as const;

export default function Hoc() {
  const chu = useChu();
  const ngon = useNgon();
  const t = useTienDo((x) => x);
  const trau = useTrauCon();
  const insets = useSafeAreaInsets();
  const d = trangThaiDuong(t);
  const chuoi = chuoiHomNay(t);
  let dem = 0;

  const moBai = (bai: Bai, tt: TrangThaiBai) => {
    if (tt === 'khoa') {
      trau.hien({ anh: 'lo', tieu: ngon === 'en' ? bai.ten.en : bai.ten.vi, nd: chu.khoaChang });
      return;
    }
    if (!d.duocHoc(bai.ma)) {
      trau.hien({
        anh: 'chi', tieu: chu.moiHoSoTieu, nd: chu.moiHoSoNd,
        nut: [{ chu: chu.taoHoSo, lam: () => router.push('/ho-so') }, { chu: chu.deSau, kieu: 'lien-ket' }],
      });
      return;
    }
    router.push(`/bai/${bai.ma}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: MAU.nen }}>
      <View style={[s.thanhTren, { paddingTop: insets.top + 6 }]}>
        <Text style={s.huong}>{d.huong === 'lo-trinh' ? chu.loTrinhTen : chu.langTen}</Text>
        <Pressable style={s.chiSo} accessibilityLabel={`${chuoi} ${chu.ngayLienTiep}`} onPress={() => trau.hien({ anh: 'mung', tieu: chu.chuoiTieu(chuoi), nd: chu.chuoiNd })}>
          <BieuTuong ten="lua" co={24} mau={chuoi ? MAU.chinh : MAU.xam} />
          <Text style={[s.chiSoChu, { color: chuoi ? MAU.chinh : MAU.xamDam }]}>{chuoi}</Text>
        </Pressable>
        <Pressable style={s.chiSo} accessibilityLabel={`${t.sao} ${chu.tongSao}`} onPress={() => router.push('/tien-do')}>
          <BieuTuong ten="sao" co={24} mau={MAU.sao} />
          <Text style={[s.chiSoChu, { color: MAU.saoDam }]}>{t.sao}</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {d.chang.map((c) => (
          <View key={c.ma}>
            <DauChang c={c} ngon={ngon} chuSoan={chu.dangSoan} />
            {c.dangSoan ? null : (
              <View style={s.duong}>
                {c.bai.map((b) => {
                  const tt = d.trangThai(b.ma);
                  const lech = LECH[dem++ % LECH.length];
                  return (
                    <View key={b.ma} style={{ transform: [{ translateX: lech }] }}>
                      <NutBai tt={tt} mau={c.mau} mauDam={c.mauDam} bieu={b.bieu} nhan={tt === 'dang' ? (ngon === 'en' ? b.ten.en : b.ten.vi) : undefined} onPress={() => moBai(b, tt)} ten={ngon === 'en' ? b.ten.en : b.ten.vi} />
                    </View>
                  );
                })}
                {d.dangHoc?.chang.ma === c.ma ? <Image source={TRAU[c.anh]} style={s.trauCanh} contentFit="contain" /> : null}
              </View>
            )}
          </View>
        ))}
        <View style={s.khamThem}>
          <Text style={s.khamTieu}>{ngon === 'en' ? 'More to explore' : 'Khám phá thêm'}</Text>
          <Text style={s.khamPhu}>{chu.moWeb}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 18 }} style={{ marginHorizontal: -18 }}>
            {GOC_WEB.map((g) => (
              <Pressable key={g.vi} onPress={() => Linking.openURL(CONG_HOC_TAP)} style={[s.gocNho, { backgroundColor: g.mau }]} accessibilityRole="link">
                <Text style={s.gocNhoChu}>{ngon === 'en' ? g.en : g.vi}</Text>
                <Image source={TRAU[g.anh]} style={s.gocNhoAnh} contentFit="contain" />
              </Pressable>
            ))}
          </ScrollView>
        </View>
        <Text style={s.banQuyen}>{chu.banQuyen}</Text>
      </ScrollView>
    </View>
  );
}

function DauChang({ c, ngon, chuSoan }: { c: Chang; ngon: 'vi' | 'en'; chuSoan: string }) {
  return (
    <View style={[s.chang, { backgroundColor: c.mau, borderBottomColor: c.mauDam }]}>
      <View style={{ flex: 1 }}>
        {c.nhan ? <Text style={s.changNhan}>{ngon === 'en' ? c.nhan.en : c.nhan.vi}</Text> : null}
        <Text style={s.changTen}>{c.ten}</Text>
        <Text style={s.changPhu} numberOfLines={2}>{c.dangSoan ? chuSoan : ngon === 'en' ? c.tenPhu.en : c.tenPhu.vi}</Text>
      </View>
      {c.dangSoan ? <BieuTuong ten="khoa" co={26} mau="#fff" /> : <Image source={TRAU[c.anh]} style={{ width: 56, height: 60 }} contentFit="contain" />}
    </View>
  );
}

function NutBai({ tt, mau, mauDam, bieu, nhan, ten, onPress }: { tt: TrangThaiBai; mau: string; mauDam: string; bieu: Bai['bieu']; nhan?: string; ten: string; onPress: () => void }) {
  const nay = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (tt !== 'dang') return;
    const a = Animated.loop(Animated.sequence([
      Animated.timing(nay, { toValue: -6, duration: 700, useNativeDriver: true }),
      Animated.timing(nay, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, [tt, nay]);
  const nen = tt === 'xong' ? MAU.sao : tt === 'khoa' ? MAU.xam : mau;
  const bong = tt === 'xong' ? MAU.saoDam : tt === 'khoa' ? MAU.xamDam : mauDam;
  const icon = tt === 'xong' ? 'dung' : tt === 'khoa' ? 'khoa' : bieu === 'nghe' ? 'tai' : bieu === 'tu' ? 'chu' : bieu === 'tim' ? 'tim' : 'sach';
  return (
    <View style={{ alignItems: 'center' }}>
      {nhan ? (
        <Animated.View style={[s.nhanBd, { transform: [{ translateY: nay }] }]}>
          <Text style={[s.nhanBdChu, { color: mauDam }]}>{nhan}</Text>
        </Animated.View>
      ) : null}
      <View style={tt === 'dang' ? [s.vongDang, { borderColor: MAU.vien }] : null}>
        <Pressable
          onPress={() => { cham(); onPress(); }}
          accessibilityRole="button"
          accessibilityLabel={ten}
          accessibilityState={{ disabled: tt === 'khoa' }}
          style={({ pressed }) => [s.nutBai, { backgroundColor: nen, borderBottomColor: bong }, pressed && { transform: [{ translateY: 3 }], borderBottomWidth: 4 }]}>
          <BieuTuong ten={icon} co={30} mau="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  thanhTren: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 18, paddingBottom: 10, borderBottomWidth: 2, borderColor: MAU.vien, backgroundColor: MAU.nen },
  huong: { flex: 1, fontFamily: CHU.dam, fontSize: 14, color: MAU.chuPhu },
  chiSo: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 44 },
  chiSoChu: { fontFamily: CHU.dam, fontSize: 17 },
  chang: { marginHorizontal: 18, marginTop: 18, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 5 },
  changNhan: { fontFamily: CHU.dam, fontSize: 12, color: '#fff', opacity: 0.9, textTransform: 'uppercase', letterSpacing: 0.8 },
  changTen: { fontFamily: CHU.tieuDe, fontSize: 22, color: '#fff', lineHeight: 27 },
  changPhu: { fontFamily: CHU.thuong, fontSize: 13, color: '#fff', opacity: 0.95 },
  duong: { alignItems: 'center', gap: 30, paddingTop: 44, paddingBottom: 14 },
  trauCanh: { position: 'absolute', right: 8, top: 70, width: 108, height: 118 },
  vongDang: { borderWidth: 6, borderRadius: 60, padding: 4 },
  nutBai: { width: 76, height: 70, borderRadius: 38, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 7 },
  nhanBd: { position: 'absolute', bottom: '100%', marginBottom: 10, backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 5, zIndex: 2 },
  nhanBdChu: { fontFamily: CHU.dam, fontSize: 15, textAlign: 'center' },
  khamThem: { paddingHorizontal: 18, paddingTop: 30, gap: 8 },
  khamTieu: { fontFamily: CHU.tieuDe, fontSize: 20, color: MAU.chu },
  khamPhu: { fontFamily: CHU.thuong, fontSize: 14, color: MAU.chuPhu, marginTop: -6 },
  gocNho: { width: 116, height: 108, borderRadius: 20, padding: 10, overflow: 'hidden', borderBottomWidth: 4, borderBottomColor: 'rgba(0,0,0,0.18)' },
  gocNhoChu: { fontFamily: CHU.tieuDe, fontSize: 16, color: '#fff' },
  gocNhoAnh: { position: 'absolute', right: -8, bottom: -6, width: 62, height: 68 },
  banQuyen: { fontFamily: CHU.thuong, fontSize: 11, color: MAU.xamDam, textAlign: 'center', marginTop: 24 },
});
