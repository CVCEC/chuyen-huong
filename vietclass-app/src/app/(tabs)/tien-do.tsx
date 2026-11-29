import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BieuTuong } from '@/components/bieu-tuong';
import { useChu } from '@/i18n';
import { congNgay, ngayCucBo } from '@/logic/co-ban';
import { CHU, MAU } from '@/theme';
import { chuoiHomNay, huongCua, useTienDo } from '@/tien-do';

export default function TienDo() {
  const chu = useChu();
  const insets = useSafeAreaInsets();
  const t = useTienDo((x) => x);
  const homNay = ngayCucBo();
  const phutHomNay = t.phutTheoNgay[homNay] ?? 0;
  const tyLe = Math.min(1, phutHomNay / t.mucTieuPhut);
  // Tuần bắt đầu thứ Hai
  const d = new Date();
  const thuHai = congNgay(homNay, -((d.getDay() + 6) % 7));
  const tuan = Array.from({ length: 7 }, (_, i) => congNgay(thuHai, i));
  const loTrinh = huongCua(t) === 'lo-trinh';

  return (
    <ScrollView contentContainerStyle={[s.vung, { paddingTop: insets.top + 12 }]}>
      <Text style={s.tieu} accessibilityRole="header">{chu.tienDoTieu}</Text>
      <View style={s.luoi}>
        <O bieu="lua" mau={MAU.chinh} so={chuoiHomNay(t)} nhan={chu.ngayLienTiep} />
        <O bieu="sao" mau={MAU.sao} so={t.sao} nhan={chu.tongSao} />
        <O bieu="dung" mau={MAU.lua} so={Object.keys(t.baiXong).length} nhan={chu.baiDaXong} />
        <O bieu="the" mau={MAU.xanh} so={Object.keys(t.the).length} nhan={chu.theDangHoc} />
      </View>
      <View style={s.the}>
        <Text style={s.nhan}>{chu.mucTieuHomNay}</Text>
        <Text style={s.so}>{phutHomNay}/{t.mucTieuPhut} {chu.phut}</Text>
        <View style={s.thanh}><View style={[s.thanhChay, { width: `${tyLe * 100}%` }]} /></View>
      </View>
      <View style={s.the}>
        <Text style={s.nhan}>{chu.tuanNay}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {tuan.map((ngay, i) => {
            const co = (t.phutTheoNgay[ngay] ?? 0) > 0;
            return (
              <View key={ngay} style={{ alignItems: 'center', gap: 4 }}>
                <Text style={s.thu}>{chu.thu[i]}</Text>
                <View style={[s.cham, co && { backgroundColor: MAU.chinh }, ngay === homNay && { borderWidth: 2, borderColor: MAU.chu }]}>
                  {co ? <BieuTuong ten="lua" co={16} mau="#fff" /> : null}
                </View>
              </View>
            );
          })}
        </View>
      </View>
      {loTrinh && t.bac !== null ? (
        <View style={[s.the, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
          <View style={s.huy}><Text style={s.huyChu}>{t.bac}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={s.so}>{chu.bacTen[t.bac]}</Text>
            <Text style={s.nhan}>{chu.bacThamChieu}</Text>
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}

function O({ bieu, mau, so, nhan }: { bieu: 'lua' | 'sao' | 'dung' | 'the'; mau: string; so: number; nhan: string }) {
  return (
    <View style={s.o}>
      <BieuTuong ten={bieu} co={30} mau={mau} />
      <View>
        <Text style={s.so}>{so}</Text>
        <Text style={s.nhan}>{nhan}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  vung: { padding: 18, gap: 14, paddingBottom: 40 },
  tieu: { fontFamily: CHU.tieuDe, fontSize: 30, color: MAU.chu },
  luoi: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  o: { flexBasis: '47%', flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 18, padding: 12 },
  so: { fontFamily: CHU.tieuDe, fontSize: 22, color: MAU.chu, fontVariant: ['tabular-nums'] },
  nhan: { fontFamily: CHU.thuong, fontSize: 13, color: MAU.chuPhu },
  the: { backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 20, padding: 14, gap: 8 },
  thanh: { height: 16, borderRadius: 999, backgroundColor: MAU.vien, overflow: 'hidden' },
  thanhChay: { height: '100%', backgroundColor: MAU.lua, borderRadius: 999 },
  thu: { fontFamily: CHU.dam, fontSize: 12, color: MAU.chuPhu },
  cham: { width: 32, height: 32, borderRadius: 16, backgroundColor: MAU.vien, alignItems: 'center', justifyContent: 'center' },
  huy: { width: 52, height: 52, borderRadius: 26, backgroundColor: MAU.sao, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 4, borderBottomColor: MAU.saoDam },
  huyChu: { fontFamily: CHU.tieuDe, fontSize: 24, color: '#3A2400' },
});
