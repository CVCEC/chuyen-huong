/** Màu và chữ lấy từ bộ mẫu chung của trường (biến --ttv-* trong mau.cvcec.org/v1). */
export const MAU = {
  nen: '#FFF8EC',
  the: '#FFFFFF',
  chu: '#003060',
  chuPhu: '#4F5761',
  vien: '#F0E3CA',
  troi: '#BDE5F8',
  matTroi: '#FCE6A4',
  sao: '#F0B050',
  saoDam: '#B97A12',
  lua: '#8CC63F',
  luaDam: '#6FAE35',
  luaSang: '#A9D86E',
  chinh: '#C83818',
  chinhDam: '#8E2810',
  dung: '#3B7A1F',
  dungNen: '#E6F5DC',
  sai: '#B5461A',
  saiNen: '#FDE8DC',
  xanh: '#29B6E8',
  xanhDam: '#0A6E94',
  xanhNhat: '#E3F5FC',
  tim: '#BF55A0',
  timDam: '#7E2A6B',
  timNhat: '#F6E4F1',
  kemRom: '#F8E3B0',
  xam: '#C9CDD3',
  xamDam: '#9AA1AA',
} as const;

export const CHU = {
  tieuDe: 'Baloo2_800ExtraBold',
  tieuDeVua: 'Baloo2_700Bold',
  thuong: 'Nunito_600SemiBold',
  dam: 'Nunito_800ExtraBold',
  doc: 'Andika_700Bold',
  docThuong: 'Andika_400Regular',
} as const;

export const BO_GOC = { nho: 14, vua: 18, lon: 24, rat: 30 } as const;
export const CHAM_TOI_THIEU = 44;

/** Ảnh Trâu Con chính thức (không vẽ lại, không kéo méo). */
export const TRAU = {
  vay: require('../assets/trau/wave.png'),
  doc: require('../assets/trau/reading.png'),
  chi: require('../assets/trau/pointing.png'),
  nghi: require('../assets/trau/thinking.png'),
  mung: require('../assets/trau/cheer.png'),
  khen: require('../assets/trau/thumbs-up.png'),
  nghe: require('../assets/trau/listening.png'),
  leoNui: require('../assets/trau/hiking.png'),
  lo: require('../assets/trau/peeking.png'),
  co: require('../assets/trau/flag.png'),
} as const;
export type TenTrau = keyof typeof TRAU;
