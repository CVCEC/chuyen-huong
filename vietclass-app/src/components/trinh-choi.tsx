import { Image } from 'expo-image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { dungPhat } from '@/am-thanh';
import { BaiTapView, type DapAn, type KetQua } from '@/components/bai-tap';
import { BieuTuong } from '@/components/bieu-tuong';
import { cham, Nut } from '@/components/nut';
import { useTrauCon } from '@/components/trau-con';
import { useChu, useNgon } from '@/i18n';
import { cungCau } from '@/logic/co-ban';
import { coCham, type BaiTap } from '@/noi-dung/khoa-hoc';
import { CHU, MAU, TRAU } from '@/theme';

export type KetQuaBai = { dungLanDau: number; tongCham: number; giay: number };

type Muc = { bt: BaiTap; lamLai?: boolean };

function dapAnDung(bt: BaiTap): string {
  if (bt.loai === 'chon' || bt.loai === 'chon-nghe') return bt.lua[bt.dung];
  if (bt.loai === 'xep') return bt.dung.join(' ');
  return '';
}

function chamDiem(bt: BaiTap, d: DapAn): boolean {
  if (bt.loai === 'chon' || bt.loai === 'chon-nghe') return d === bt.dung;
  if (bt.loai === 'xep' && Array.isArray(d)) return cungCau(d.map((k) => bt.kho[k]).join(' '), bt.dung.join(' '));
  return true;
}

/**
 * Trình chơi một bài: lần lượt từng bài tập, nút Kiểm tra, dải báo xanh/đỏ ở cuối,
 * câu sai được hỏi lại cuối bài (trừ chế độ kiểm tra trình độ).
 */
export function TrinhChoi({ ds, kiemTra, onXong, onThoat }: { ds: BaiTap[]; kiemTra?: boolean; onXong: (kq: KetQuaBai) => void; onThoat: () => void }) {
  const chu = useChu();
  const ngon = useNgon();
  const trau = useTrauCon();
  const insets = useSafeAreaInsets();
  const [hang, setHang] = useState<Muc[]>(() => ds.map((bt) => ({ bt })));
  const [i, setI] = useState(0);
  const [dapAn, setDapAn] = useState<DapAn>(null);
  const [kq, setKq] = useState<KetQua>(null);
  const [sanSang, setSanSang] = useState(false);
  const diem = useRef({ dungLanDau: 0, tongCham: 0, bat: Date.now() });
  const tien = useRef(new Animated.Value(0)).current;

  const muc = hang[i];
  const bt = muc.bt;
  const cham_ = coCham(bt);

  useEffect(() => {
    Animated.timing(tien, { toValue: i / hang.length, duration: 300, useNativeDriver: false }).start();
  }, [i, hang.length, tien]);
  useEffect(() => () => dungPhat(), []);

  const baoXong = useCallback(() => setSanSang(true), []);

  const kiem = () => {
    const dung = chamDiem(bt, dapAn);
    if (!muc.lamLai) {
      diem.current.tongCham++;
      if (dung) diem.current.dungLanDau++;
    }
    cham(dung ? 'dung' : 'sai');
    setKq(dung ? 'dung' : 'sai');
    if (!dung && !kiemTra) setHang((h) => [...h, { bt, lamLai: true }]);
  };

  const tiep = () => {
    dungPhat();
    if (i + 1 >= hang.length) {
      onXong({ ...diem.current, giay: Math.round((Date.now() - diem.current.bat) / 1000) });
      return;
    }
    setI(i + 1);
    setDapAn(null);
    setKq(null);
    setSanSang(false);
  };

  const boQuaKiemTra = () => {
    diem.current.tongCham++;
    tiep();
  };

  const thoat = () =>
    trau.hien({
      anh: 'nghi',
      tieu: chu.thoat,
      nd: chu.thoatNd,
      nut: [{ chu: chu.oLai }, { chu: chu.thoatNut, kieu: 'lien-ket', lam: onThoat }],
    });

  const coDapAn = Array.isArray(dapAn) ? dapAn.length > 0 : dapAn !== null;
  const loiKhen = chu.khen[i % chu.khen.length];

  return (
    <View style={[s.man, { paddingTop: insets.top + 8 }]}>
      <View style={s.dau}>
        <Pressable onPress={thoat} accessibilityRole="button" accessibilityLabel={chu.thoatNut} hitSlop={10} style={s.nutX}>
          <BieuTuong ten="x" co={26} mau={MAU.xamDam} />
        </Pressable>
        <View style={s.thanh} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: hang.length, now: i }}>
          <Animated.View style={[s.thanhChay, { width: tien.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
        </View>
      </View>
      {kiemTra ? <Text style={s.nhanKiemTra}>{chu.kiemTraTieu} · {i + 1}/{hang.length}</Text> : null}

      <ScrollView contentContainerStyle={s.than} key={i}>
        <BaiTapView bt={bt} ngon={ngon} chu={chu} kq={kq} dapAn={dapAn} datDapAn={setDapAn} baoXong={baoXong} />
      </ScrollView>

      <View style={[s.chan, kq === 'dung' && s.chanDung, kq === 'sai' && s.chanSai, { paddingBottom: insets.bottom + 16 }]}>
        {kq ? (
          <View style={s.bao} accessibilityLiveRegion="polite">
            <Image source={kq === 'dung' ? TRAU.khen : TRAU.nghi} style={{ width: 58, height: 62 }} contentFit="contain" />
            <View style={{ flex: 1 }}>
              <Text style={[s.baoTieu, { color: kq === 'dung' ? MAU.dung : MAU.sai }]}>{kq === 'dung' ? loiKhen : chu.dapAnDung}</Text>
              {kq === 'sai' ? <Text style={s.baoDapAn}>{dapAnDung(bt)}</Text> : null}
              {kq === 'sai' && !kiemTra ? <Text style={s.baoPhu}>{chu.saiNhe}</Text> : null}
              {bt.loai === 'chon' && bt.giai ? <Text style={s.baoPhu}>{bt.giai}</Text> : null}
            </View>
          </View>
        ) : null}
        {kq ? (
          <Nut chu={chu.tiepTuc} kieu={kq === 'dung' ? 'chinh' : 'do'} onPress={tiep} />
        ) : cham_ ? (
          <>
            <Nut chu={chu.kiemTra} tat={!coDapAn} onPress={kiem} />
            {kiemTra ? <Nut chu={chu.chuaBiet} kieu="lien-ket" onPress={boQuaKiemTra} /> : null}
          </>
        ) : (
          <>
            <Nut chu={chu.tiepTuc} tat={!sanSang} onPress={tiep} />
            {!sanSang ? <Nut chu={chu.boQua} kieu="lien-ket" onPress={tiep} /> : null}
          </>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  man: { flex: 1, backgroundColor: MAU.nen },
  dau: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingBottom: 6 },
  nutX: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  thanh: { flex: 1, height: 16, borderRadius: 999, backgroundColor: MAU.vien, overflow: 'hidden' },
  thanhChay: { height: '100%', backgroundColor: MAU.lua, borderRadius: 999 },
  nhanKiemTra: { marginHorizontal: 18, marginTop: 4, alignSelf: 'flex-start', fontFamily: CHU.dam, fontSize: 13, color: MAU.chinh, backgroundColor: MAU.saiNen, paddingHorizontal: 12, paddingVertical: 3, borderRadius: 999, overflow: 'hidden', textTransform: 'uppercase' },
  than: { padding: 18, paddingBottom: 30, gap: 16, maxWidth: 640, width: '100%', alignSelf: 'center' },
  chan: { paddingHorizontal: 18, paddingTop: 14, gap: 8, borderTopWidth: 2, borderColor: MAU.vien, backgroundColor: MAU.nen },
  chanDung: { backgroundColor: MAU.dungNen, borderColor: MAU.dungNen },
  chanSai: { backgroundColor: MAU.saiNen, borderColor: MAU.saiNen },
  bao: { flexDirection: 'row', alignItems: 'center', gap: 12, maxWidth: 640, width: '100%', alignSelf: 'center' },
  baoTieu: { fontFamily: CHU.tieuDe, fontSize: 23, lineHeight: 27 },
  baoDapAn: { fontFamily: CHU.doc, fontSize: 18, color: MAU.sai },
  baoPhu: { fontFamily: CHU.thuong, fontSize: 14, color: MAU.chuPhu },
});
