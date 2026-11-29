import { Image } from 'expo-image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { dungPhat, phat, type Am } from '@/am-thanh';
import { BieuTuong } from '@/components/bieu-tuong';
import { cham, Nut } from '@/components/nut';
import type { Chu } from '@/i18n';
import type { BaiTap } from '@/noi-dung/khoa-hoc';
import { BO_GOC, CHAM_TOI_THIEU, CHU, MAU, TRAU } from '@/theme';
import type { NgonNgu } from '@/tien-do';

export type KetQua = null | 'dung' | 'sai';
export type DapAn = number | number[] | null;

type Props = {
  bt: BaiTap;
  ngon: NgonNgu;
  chu: Chu;
  kq: KetQua;
  dapAn: DapAn;
  datDapAn: (d: DapAn) => void;
  /** Bài tập không chấm: báo đã làm xong để mở nút Tiếp tục. */
  baoXong: () => void;
};

/* ---------------- Nút loa ---------------- */
export function Loa({ am, to, tuDong, nhan }: { am: Am; to?: boolean; tuDong?: boolean; nhan?: string }) {
  const [dang, setDang] = useState(false);
  const nhip = useRef(new Animated.Value(1)).current;
  const chay = () => {
    setDang(true);
    void phat(am, () => setDang(false));
  };
  useEffect(() => {
    if (tuDong) chay();
    return () => dungPhat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [am.url, am.bd, am.chu]);
  useEffect(() => {
    if (!dang) { nhip.setValue(1); return; }
    const vong = Animated.loop(Animated.sequence([
      Animated.timing(nhip, { toValue: 1.08, duration: 380, useNativeDriver: true }),
      Animated.timing(nhip, { toValue: 1, duration: 380, useNativeDriver: true }),
    ]));
    vong.start();
    return () => vong.stop();
  }, [dang, nhip]);
  const co = to ? { w: 110, h: 84, r: 24, i: 48 } : { w: 48, h: 48, r: 16, i: 28 };
  return (
    <Animated.View style={{ transform: [{ scale: nhip }] }}>
      <Pressable
        onPress={chay}
        accessibilityRole="button"
        accessibilityLabel={nhan ?? 'Nghe / Listen'}
        style={{ width: co.w, height: co.h, borderRadius: co.r, backgroundColor: MAU.xanh, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 5, borderBottomColor: MAU.xanhDam }}>
        <BieuTuong ten="loa" co={co.i} mau="#fff" />
      </Pressable>
    </Animated.View>
  );
}

function TrauNoi({ anh = 'nghe', children }: { anh?: keyof typeof TRAU; children: React.ReactNode }) {
  return (
    <View style={s.trauNoi}>
      <Image source={TRAU[anh]} style={{ width: 84, height: 92 }} contentFit="contain" />
      <View style={s.bong}>{children}</View>
    </View>
  );
}

function De({ children }: { children: string }) {
  return <Text style={s.de} accessibilityRole="header">{children}</Text>;
}

function LuaChon({ lua, dapAn, dung, kq, chon, docChu }: { lua: string[]; dapAn: DapAn; dung: number; kq: KetQua; chon: (i: number) => void; docChu?: boolean }) {
  return (
    <View style={{ gap: 10 }}>
      {lua.map((l, i) => {
        const daChon = dapAn === i;
        const laDung = kq && i === dung;
        const laSai = kq === 'sai' && daChon;
        return (
          <Pressable
            key={i}
            disabled={!!kq}
            onPress={() => { cham(); chon(i); if (docChu) void phat({ chu: l }); }}
            accessibilityRole="radio"
            accessibilityState={{ selected: daChon }}
            style={[s.oLua, daChon && s.oChon, laDung && s.oDung, laSai && s.oSai]}>
            <Text style={[s.oLuaChu, daChon && { color: MAU.xanhDam }, laDung && { color: MAU.dung }, laSai && { color: MAU.sai }]}>{l}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------------- Từng loại bài tập ---------------- */
export function BaiTapView(p: Props) {
  const { bt, ngon, chu } = p;
  switch (bt.loai) {
    case 'the-tu':
      return (
        <View style={{ gap: 16 }}>
          <View style={s.nhanMoi}><Text style={s.nhanMoiChu}>★ {chu.tuMoi}</Text></View>
          <View style={s.theTu}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={s.tuTo}>{bt.tu}</Text>
              <Loa am={bt.am} tuDong />
            </View>
            <Text style={s.nghia}>{ngon === 'en' ? bt.nghia.en : bt.nghia.vi}</Text>
            {ngon === 'en' && bt.nghia.vi ? <Text style={s.nghiaPhu}>{bt.nghia.vi}</Text> : null}
          </View>
          {bt.viDu ? (
            <TrauNoi>
              <Text style={s.viDu}>{bt.viDu.chu}</Text>
              {bt.viDu.am ? <Loa am={bt.viDu.am} /> : null}
            </TrauNoi>
          ) : null}
        </View>
      );
    case 'hinh':
      return (
        <View style={{ gap: 14 }}>
          <Image source={{ uri: bt.hinh }} style={s.hinh} contentFit="contain" accessibilityLabel={bt.moTa.vi} />
          <Text style={s.moTaHinh}>{ngon === 'en' ? bt.moTa.en : bt.moTa.vi}</Text>
        </View>
      );
    case 'doc-tho':
      return <DocTho {...p} bt={bt} />;
    case 'noi':
      return <Noi {...p} bt={bt} />;
    case 'chon-nghe':
      return (
        <View style={{ gap: 16 }}>
          <De>{chu.ngheChon}</De>
          <View style={{ alignItems: 'center' }}><Loa am={bt.am} to tuDong /></View>
          <LuaChon lua={bt.lua} dapAn={p.dapAn} dung={bt.dung} kq={p.kq} chon={p.datDapAn} />
        </View>
      );
    case 'chon':
      return (
        <View style={{ gap: 16 }}>
          <De>{ngon === 'en' ? bt.de.en : bt.de.vi}</De>
          {bt.am ? <View style={{ alignItems: 'center' }}><Loa am={bt.am} to tuDong /></View> : null}
          {bt.cau ? <TrauNoi anh="nghi"><Text style={s.viDu}>{bt.cau}</Text></TrauNoi> : null}
          <LuaChon lua={bt.lua} dapAn={p.dapAn} dung={bt.dung} kq={p.kq} chon={p.datDapAn} docChu={!!bt.cau} />
        </View>
      );
    case 'xep':
      return <Xep {...p} bt={bt} />;
    case 'ghep':
      return <Ghep {...p} bt={bt} />;
    case 'doc':
      return (
        <View style={{ gap: 14 }}>
          <View style={s.nhanMoi}><Text style={s.nhanMoiChu}>♥ {chu.baiHocNay}</Text></View>
          <View style={s.theDoc}>
            <Text style={s.docVi}>{bt.vi}</Text>
            {ngon === 'en' && bt.en ? <Text style={s.docEn}>{bt.en}</Text> : null}
          </View>
          <View style={{ alignItems: 'flex-start' }}><Loa am={{ chu: bt.vi }} /></View>
        </View>
      );
    case 'nghe-giang':
      return <NgheGiang {...p} bt={bt} />;
    case 'viec-tot':
      return <ViecTot {...p} bt={bt} />;
  }
}

/* Nghe thơ: chạm từng câu để nghe giọng cô Hà, hoặc nghe cả khổ (câu đang đọc sáng lên). */
function DocTho({ bt, ngon, chu, baoXong }: Props & { bt: Extract<BaiTap, { loai: 'doc-tho' }> }) {
  const [dang, setDang] = useState(-1);
  useEffect(() => { baoXong(); return () => dungPhat(); }, [baoXong]);
  const docLanLuot = (i: number) => {
    if (i >= bt.cau.length) { setDang(-1); return; }
    setDang(i);
    void phat(bt.cau[i].am, () => docLanLuot(i + 1));
  };
  useEffect(() => { docLanLuot(0); /* tự đọc cả khổ khi mở */ // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bt]);
  return (
    <View style={{ gap: 14 }}>
      <De>{chu.ngheTho}</De>
      <View style={s.theTho}>
        {bt.cau.map((c, i) => (
          <Pressable key={i} onPress={() => { setDang(i); void phat(c.am, () => setDang(-1)); }} accessibilityRole="button" style={[s.dongTho, dang === i && s.dongThoSang]}>
            <BieuTuong ten="loa" co={18} mau={dang === i ? MAU.xanhDam : MAU.xam} />
            <Text style={[s.dongThoChu, dang === i && { color: MAU.xanhDam }]}>{c.chu}</Text>
          </Pressable>
        ))}
      </View>
      {ngon === 'en' && bt.dich?.en ? (
        <TrauNoi anh="nghi"><Text style={s.docEn}>{bt.dich.en}</Text></TrauNoi>
      ) : null}
      <Text style={s.goiY}>{chu.bamDeNghe}</Text>
      <Nut chu={chu.ngheCaBai} kieu="xanh" onPress={() => docLanLuot(0)} trai={<BieuTuong ten="loa" co={22} mau="#fff" />} />
    </View>
  );
}

/* Đọc theo: luyện nói chỉ chạy trên máy, không ghi âm, không gửi giọng nói đi đâu (quy tắc của trường). */
function Noi({ bt, chu, baoXong }: Props & { bt: Extract<BaiTap, { loai: 'noi' }> }) {
  const [buoc, setBuoc] = useState<'cho' | 'nghe' | 'xong'>('cho');
  const vong = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (buoc !== 'nghe') return;
    const a = Animated.loop(Animated.timing(vong, { toValue: 1, duration: 1100, useNativeDriver: true }));
    a.start();
    const t = setTimeout(() => { setBuoc('xong'); cham('dung'); baoXong(); }, Math.max(1600, bt.chu.length * 90));
    return () => { a.stop(); clearTimeout(t); };
  }, [buoc, vong, baoXong, bt.chu]);
  return (
    <View style={{ gap: 18 }}>
      <De>{chu.noiTheo}</De>
      <TrauNoi>
        <Text style={s.viDu}>{bt.chu}</Text>
        <Loa am={bt.am} tuDong />
      </TrauNoi>
      <View style={{ alignItems: 'center', gap: 10, marginTop: 8 }}>
        <View>
          {buoc === 'nghe' ? (
            <Animated.View
              pointerEvents="none"
              style={[s.song, { opacity: vong.interpolate({ inputRange: [0, 1], outputRange: [0.8, 0] }), transform: [{ scale: vong.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1.4] }) }] }]}
            />
          ) : null}
          <Pressable
            onPress={() => { if (buoc === 'cho') { dungPhat(); setBuoc('nghe'); } }}
            accessibilityRole="button"
            accessibilityLabel={chu.bamMic}
            style={[s.mic, buoc === 'xong' && { backgroundColor: MAU.lua, borderBottomColor: MAU.luaDam }]}>
            <BieuTuong ten={buoc === 'xong' ? 'dung' : 'mic'} co={48} mau="#fff" />
          </Pressable>
        </View>
        <Text style={s.goiY}>{buoc === 'cho' ? chu.bamMic : buoc === 'nghe' ? chu.dangNghe : chu.noiXong}</Text>
      </View>
    </View>
  );
}

function Xep({ bt, ngon, chu, kq, dapAn, datDapAn }: Props & { bt: Extract<BaiTap, { loai: 'xep' }> }) {
  const da = (Array.isArray(dapAn) ? dapAn : []) as number[];
  return (
    <View style={{ gap: 16 }}>
      <De>{ngon === 'en' ? bt.de.en : bt.de.vi}</De>
      {bt.am ? <TrauNoi><Loa am={bt.am} tuDong /></TrauNoi> : null}
      <View style={s.dongXep} accessibilityLabel="Câu các bạn đang xếp">
        {da.map((k) => (
          <Pressable key={k} disabled={!!kq} onPress={() => datDapAn(da.filter((x) => x !== k))} style={s.oChu}>
            <Text style={s.oChuChu}>{bt.kho[k]}</Text>
          </Pressable>
        ))}
      </View>
      <View style={s.khoChu}>
        {bt.kho.map((w, k) => {
          const daDung = da.includes(k);
          return (
            <Pressable
              key={k}
              disabled={daDung || !!kq}
              onPress={() => { cham(); void phat({ chu: w }); datDapAn([...da, k]); }}
              style={[s.oChu, daDung && s.oChuDa]}>
              <Text style={[s.oChuChu, daDung && { color: 'transparent' }]}>{w}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Ghep({ bt, chu, baoXong }: Props & { bt: Extract<BaiTap, { loai: 'ghep' }> }) {
  const phai = useMemo(() => bt.cap.map((_, i) => i).sort((a, b) => ((a * 7 + 3) % 5) - ((b * 7 + 3) % 5)), [bt]);
  const [chon, setChon] = useState<{ ben: 't' | 'p'; i: number } | null>(null);
  const [xong, setXong] = useState<number[]>([]);
  const [sai, setSai] = useState<string | null>(null);
  const bam = (ben: 't' | 'p', i: number) => {
    if (ben === 't' && bt.cap[i].am) void phat(bt.cap[i].am!);
    if (!chon || chon.ben === ben) { setChon(chon && chon.ben === ben && chon.i === i ? null : { ben, i }); return; }
    if (chon.i === i) {
      const moi = [...xong, i];
      setXong(moi);
      setChon(null);
      cham('dung');
      if (moi.length === bt.cap.length) baoXong();
    } else {
      cham('sai');
      setSai(`${chon.ben}${chon.i}|${ben}${i}`);
      setChon(null);
      setTimeout(() => setSai(null), 500);
    }
  };
  const o = (ben: 't' | 'p', i: number, nd: string) => {
    const ma = `${ben}${i}`;
    const da = xong.includes(i);
    const dangChon = chon?.ben === ben && chon.i === i;
    const laSai = sai?.split('|').includes(ma);
    return (
      <Pressable key={ma} disabled={da} onPress={() => bam(ben, i)} style={[s.oGhep, dangChon && s.oChon, laSai && s.oSai, da && s.oGhepXong]}>
        <Text style={[ben === 't' ? s.oGhepTu : s.oGhepNghia, da && { color: MAU.xam }]}>{nd}</Text>
      </Pressable>
    );
  };
  return (
    <View style={{ gap: 16 }}>
      <De>{chu.ghep}</De>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1, gap: 10 }}>{bt.cap.map((c, i) => o('t', i, c.trai))}</View>
        <View style={{ flex: 1, gap: 10 }}>{phai.map((i) => o('p', i, bt.cap[i].phai))}</View>
      </View>
    </View>
  );
}

function NgheGiang({ bt, chu, baoXong }: Props & { bt: Extract<BaiTap, { loai: 'nghe-giang' }> }) {
  const [dang, setDang] = useState(false);
  useEffect(() => { baoXong(); return () => dungPhat(); }, [baoXong]);
  return (
    <View style={{ gap: 16, alignItems: 'center' }}>
      <Image source={TRAU.nghe} style={{ width: 150, height: 160 }} contentFit="contain" />
      <Text style={s.de}>{chu.ngheCoHa}</Text>
      {bt.giay ? <Text style={s.goiY}>{Math.round(bt.giay / 60)} {chu.phut}</Text> : null}
      <Nut
        chu={dang ? chu.dung : chu.ngheCoHa}
        kieu="xanh"
        style={{ alignSelf: 'stretch' }}
        trai={<BieuTuong ten={dang ? 'dung-phat' : 'loa'} co={22} mau="#fff" />}
        onPress={() => {
          if (dang) { dungPhat(); setDang(false); return; }
          setDang(true);
          void phat(bt.am, () => setDang(false));
        }}
      />
    </View>
  );
}

function ViecTot({ bt, ngon, chu, baoXong }: Props & { bt: Extract<BaiTap, { loai: 'viec-tot' }> }) {
  const [hua, setHua] = useState(false);
  return (
    <View style={{ gap: 14 }}>
      <View style={[s.theDoc, { backgroundColor: MAU.dungNen, borderColor: MAU.lua }]}>
        {bt.baiHoc.map((b, i) => <Text key={i} style={[s.docVi, { color: MAU.dung }]}>• {b}</Text>)}
        {ngon === 'en' && bt.baiHocEn ? <Text style={s.docEn}>{bt.baiHocEn}</Text> : null}
      </View>
      <Text style={s.de}>{chu.viecTotTieu}</Text>
      <TrauNoi anh="khen"><Text style={[s.viDu, { fontSize: 18 }]}>{bt.viec}</Text></TrauNoi>
      {bt.keBoMe.length ? (
        <View style={s.theDoc}>
          <Text style={[s.nhanMoiChu, { color: MAU.chuPhu }]}>{chu.keBoMe}</Text>
          {bt.keBoMe.map((k, i) => <Text key={i} style={s.docEn}>• {k}</Text>)}
        </View>
      ) : null}
      <Nut chu={hua ? '♥ ' + chu.emHua : chu.emHua} kieu={hua ? 'vien' : 'sao'} tat={hua} onPress={() => { setHua(true); cham('dung'); baoXong(); }} />
    </View>
  );
}

const s = StyleSheet.create({
  de: { fontFamily: CHU.tieuDe, fontSize: 24, lineHeight: 29, color: MAU.chu },
  goiY: { fontFamily: CHU.thuong, fontSize: 15, color: MAU.chuPhu, textAlign: 'center' },
  nhanMoi: { alignSelf: 'flex-start', backgroundColor: MAU.timNhat, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 3 },
  nhanMoiChu: { fontFamily: CHU.dam, fontSize: 13, color: MAU.timDam, letterSpacing: 0.6, textTransform: 'uppercase' },
  theTu: { backgroundColor: MAU.the, borderWidth: 2, borderBottomWidth: 6, borderColor: MAU.vien, borderRadius: 26, padding: 20, alignItems: 'center', gap: 8 },
  tuTo: { fontFamily: CHU.doc, fontSize: 40, color: MAU.chu, lineHeight: 48 },
  nghia: { fontFamily: CHU.dam, fontSize: 19, color: MAU.chu, textAlign: 'center' },
  nghiaPhu: { fontFamily: CHU.thuong, fontSize: 15, color: MAU.chuPhu, textAlign: 'center' },
  trauNoi: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  bong: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: 20, paddingVertical: 10, paddingHorizontal: 14, marginBottom: 20, flexWrap: 'wrap' },
  viDu: { fontFamily: CHU.doc, fontSize: 21, color: MAU.chu, flexShrink: 1 },
  hinh: { width: '100%', aspectRatio: 1.35, borderRadius: BO_GOC.vua, backgroundColor: MAU.the },
  moTaHinh: { fontFamily: CHU.dam, fontSize: 18, color: MAU.chu, textAlign: 'center' },
  oLua: { minHeight: 58, borderWidth: 2, borderBottomWidth: 5, borderColor: MAU.vien, backgroundColor: MAU.the, borderRadius: BO_GOC.vua, paddingHorizontal: 16, paddingVertical: 10, justifyContent: 'center' },
  oLuaChu: { fontFamily: CHU.doc, fontSize: 19, color: MAU.chu },
  oChon: { borderColor: MAU.xanh, backgroundColor: MAU.xanhNhat },
  oDung: { borderColor: MAU.lua, backgroundColor: MAU.dungNen },
  oSai: { borderColor: MAU.sai, backgroundColor: MAU.saiNen },
  theTho: { backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: BO_GOC.lon, padding: 10, gap: 4 },
  dongTho: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: CHAM_TOI_THIEU, paddingHorizontal: 10, borderRadius: 14 },
  dongThoSang: { backgroundColor: MAU.xanhNhat },
  dongThoChu: { fontFamily: CHU.doc, fontSize: 22, color: MAU.chu },
  mic: { width: 108, height: 108, borderRadius: 54, backgroundColor: MAU.tim, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 6, borderBottomColor: MAU.timDam },
  song: { position: 'absolute', left: -10, top: -10, width: 128, height: 128, borderRadius: 64, borderWidth: 4, borderColor: MAU.tim },
  dongXep: { minHeight: 64, borderBottomWidth: 2, borderColor: MAU.vien, flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingBottom: 8, alignContent: 'flex-start' },
  khoChu: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  oChu: { minHeight: CHAM_TOI_THIEU, borderWidth: 2, borderBottomWidth: 4, borderColor: MAU.vien, backgroundColor: MAU.the, borderRadius: 14, paddingHorizontal: 14, justifyContent: 'center' },
  oChuDa: { backgroundColor: MAU.vien },
  oChuChu: { fontFamily: CHU.doc, fontSize: 19, color: MAU.chu },
  oGhep: { minHeight: 62, borderWidth: 2, borderBottomWidth: 5, borderColor: MAU.vien, backgroundColor: MAU.the, borderRadius: 16, padding: 8, alignItems: 'center', justifyContent: 'center' },
  oGhepXong: { backgroundColor: MAU.nen, opacity: 0.6 },
  oGhepTu: { fontFamily: CHU.doc, fontSize: 19, color: MAU.chu, textAlign: 'center' },
  oGhepNghia: { fontFamily: CHU.dam, fontSize: 14, color: MAU.chu, textAlign: 'center' },
  theDoc: { backgroundColor: MAU.the, borderWidth: 2, borderColor: MAU.vien, borderRadius: BO_GOC.lon, padding: 18, gap: 10 },
  docVi: { fontFamily: CHU.docThuong, fontSize: 19, lineHeight: 28, color: MAU.chu },
  docEn: { fontFamily: CHU.thuong, fontSize: 16, lineHeight: 23, color: MAU.chuPhu },
});
