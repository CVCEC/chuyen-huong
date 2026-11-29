import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Nut } from '@/components/nut';
import { useTrauCon } from '@/components/trau-con';
import { useChu } from '@/i18n';
import { CHU, MAU, TRAU } from '@/theme';
import { datTrangThai, useTienDo, type NhomTuoi } from '@/tien-do';

/**
 * Hồ sơ học viên (bản 1: lưu trên máy).
 * Theo chính sách của trường: chỉ biệt danh, con vật, nhóm tuổi; không tên thật, ngày sinh, ảnh, giọng nói.
 * Dưới 13 tuổi cần cha mẹ đồng ý (nhóm 5–8 và 9–14 đều hỏi, để chắc chắn).
 */
const CON_VAT = ['Trâu', 'Mèo', 'Cún', 'Gà', 'Cá', 'Voi'] as const;

export default function HoSo() {
  const chu = useChu();
  const trau = useTrauCon();
  const insets = useSafeAreaInsets();
  const t = useTienDo((x) => x);
  const [bietDanh, setBietDanh] = useState(t.hoSo?.bietDanh ?? '');
  const [conVat, setConVat] = useState<string>(t.hoSo?.conVat ?? 'Trâu');
  const nhomTuoi: NhomTuoi = t.nhomTuoi ?? '9-14';
  const canChaMe = nhomTuoi === '5-8' || nhomTuoi === '9-14';
  const [chaMe, setChaMe] = useState(t.hoSo?.chaMeDongY ?? false);
  const hopLe = bietDanh.trim().length >= 1 && (!canChaMe || chaMe);

  const luu = () => {
    datTrangThai({
      hoSo: { bietDanh: bietDanh.trim().slice(0, 20), conVat, nhomTuoi, chaMeDongY: chaMe, taoLuc: new Date().toISOString() },
    });
    router.back();
    setTimeout(() => trau.hien({ anh: 'mung', hoaGiay: true, tieu: chu.hoSoXong(bietDanh.trim()), nd: chu.hoSoMay }), 300);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: MAU.nen }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 24, paddingBottom: insets.bottom + 30, gap: 16 }} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Image source={TRAU.khen} style={{ width: 80, height: 88 }} contentFit="contain" />
          <Text style={s.tieu} accessibilityRole="header">{chu.hoSoTieu}</Text>
        </View>
        <View style={{ gap: 6 }}>
          <Text style={s.nhan}>{chu.bietDanh}</Text>
          <TextInput
            value={bietDanh}
            onChangeText={(v) => setBietDanh(v.slice(0, 20))}
            maxLength={20}
            autoCapitalize="words"
            autoCorrect={false}
            style={s.o}
            accessibilityLabel={chu.bietDanh}
          />
          <Text style={s.goiY}>{chu.bietDanhGoiY}</Text>
        </View>
        <View style={{ gap: 8 }}>
          <Text style={s.nhan}>{chu.conVat}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {CON_VAT.map((c) => (
              <Pressable key={c} onPress={() => setConVat(c)} accessibilityRole="radio" accessibilityState={{ selected: conVat === c }}
                style={[s.chip, conVat === c && { borderColor: MAU.xanh, backgroundColor: MAU.xanhNhat }]}>
                <Text style={[s.chipChu, conVat === c && { color: MAU.xanhDam }]}>{c}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Text style={s.goiY}>{chu.tuoi[nhomTuoi]}</Text>
        {canChaMe ? (
          <View style={s.chaMe}>
            <Switch value={chaMe} onValueChange={setChaMe} trackColor={{ true: MAU.lua, false: MAU.xam }} accessibilityLabel={chu.chaMe} />
            <Text style={[s.goiY, { flex: 1, color: MAU.chu }]}>{chu.chaMe}</Text>
          </View>
        ) : null}
        {canChaMe && !chaMe ? <Text style={[s.goiY, { color: MAU.sai }]}>{chu.chaMeCan}</Text> : null}
        <Text style={s.goiY}>{chu.hoSoMay}</Text>
        <Nut chu={chu.luu} tat={!hopLe} onPress={luu} />
        <Nut chu={chu.deSau} kieu="lien-ket" onPress={() => router.back()} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  tieu: { fontFamily: CHU.tieuDe, fontSize: 28, color: MAU.chu, flex: 1 },
  nhan: { fontFamily: CHU.dam, fontSize: 15, color: MAU.chu },
  o: { minHeight: 52, borderWidth: 2, borderColor: MAU.vien, borderRadius: 16, backgroundColor: MAU.the, paddingHorizontal: 14, fontFamily: CHU.dam, fontSize: 18, color: MAU.chu },
  goiY: { fontFamily: CHU.thuong, fontSize: 14, color: MAU.chuPhu, lineHeight: 20 },
  chip: { minHeight: 44, borderWidth: 2, borderBottomWidth: 4, borderColor: MAU.vien, borderRadius: 14, paddingHorizontal: 16, justifyContent: 'center', backgroundColor: MAU.the },
  chipChu: { fontFamily: CHU.dam, fontSize: 16, color: MAU.chu },
  chaMe: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: MAU.the, borderRadius: 16, borderWidth: 2, borderColor: MAU.vien, padding: 12 },
});
