import { router } from 'expo-router';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { useTrauCon } from '@/components/trau-con';
import { TrinhChoi } from '@/components/trinh-choi';
import { useChu, useNgon } from '@/i18n';
import type { BaiTap } from '@/noi-dung/khoa-hoc';
import { KIEM_TRA } from '@/noi-dung/vui-hoc';
import { CHU, MAU } from '@/theme';
import { datTrangThai, huongCua, layTrangThai } from '@/tien-do';

/**
 * Kiểm tra trình độ (6 câu). Kết quả:
 * - Dưới 15 tuổi: mở sẵn vài chặng đầu, KHÔNG hiện nhãn bậc (quy tắc của trường).
 * - Từ 15 tuổi: báo bậc tham chiếu (không phải chứng chỉ).
 */
export default function KiemTra() {
  const chu = useChu();
  const ngon = useNgon();
  const trau = useTrauCon();
  const ds = useMemo<BaiTap[]>(
    () =>
      KIEM_TRA.map((q) => {
        const lua = Array.isArray(q.lua) ? [...q.lua] : [...(q.lua as { vi: readonly string[]; en: readonly string[] })[ngon]];
        return 'am' in q && q.am
          ? { loai: 'chon', de: q.de, am: q.am, lua, dung: q.dung }
          : { loai: 'chon', de: q.de, lua, dung: q.dung };
      }),
    [ngon],
  );

  return (
    <TrinhChoi
      ds={ds}
      kiemTra
      onThoat={() => router.back()}
      onXong={({ dungLanDau, tongCham }) => {
        const bac = dungLanDau <= 2 ? 0 : dungLanDau <= 4 ? 1 : 2;
        const t = layTrangThai();
        const tre = huongCua(t) === 'lang';
        const moSan = tre ? [0, 2, 4][bac] : 0;
        datTrangThai({ bac: tre ? null : bac, moSan });
        router.back();
        setTimeout(() => trau.hien({
          anh: 'mung',
          hoaGiay: true,
          tieu: chu.kqTestTieu,
          nd: chu.kqTestDung(dungLanDau, tongCham),
          them: (
            <View style={{ backgroundColor: MAU.the, borderRadius: 16, borderWidth: 2, borderColor: MAU.vien, padding: 12, alignSelf: 'stretch', gap: 4 }}>
              <Text style={{ fontFamily: CHU.tieuDe, fontSize: 19, color: MAU.chinh, textAlign: 'center' }}>
                {tre ? chu.kqTestLang(moSan) : chu.bacTen[bac]}
              </Text>
              {!tre ? <Text style={{ fontFamily: CHU.thuong, fontSize: 13, color: MAU.chuPhu, textAlign: 'center' }}>{chu.bacThamChieu}</Text> : null}
            </View>
          ),
          nut: [{ chu: chu.batDau }],
        }), 350);
      }}
    />
  );
}
