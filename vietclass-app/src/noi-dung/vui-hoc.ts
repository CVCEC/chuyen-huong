import type { Am } from '@/am-thanh';
import { tachTieng } from '@/logic/co-ban';
import { MAU } from '@/theme';

import type { BaiTap, Chang } from './khoa-hoc';

/**
 * Lộ trình 15+: sách "Vui học tiếng Việt" Quyển 1, Bài 1 "Đây là ai?" (sách trang 5–7).
 * Chữ, câu và tệp âm thanh lấy nguyên từ kho CVCEC/vuihoctiengviet (quyen-1/bai-01/data.js).
 * Nghĩa tiếng Anh của từng từ: Vietclass soạn, cần giáo viên duyệt.
 */
const GOC = 'https://vuihoctiengviet.cvcec.org/quyen-1/bai-01/';
const am = (tep: string, chu: string): Am => ({ url: GOC + 'audio/' + tep, chu });

type Tu = { tu: string; cau: string; tep: string; vi: string; en: string };

const NAM: Tu[] = [
  { tu: 'bố', cau: 'Đây là bố Nam.', tep: 'tn-bo.mp3', vi: 'bố (cách nói miền Bắc)', en: 'dad (Northern word)' },
  { tu: 'mẹ', cau: 'Đây là mẹ Nam.', tep: 'tn-me.mp3', vi: 'mẹ (cách nói miền Bắc)', en: 'mum (Northern word)' },
  { tu: 'chị', cau: 'Đây là chị Nam.', tep: 'tn-chi.mp3', vi: 'chị gái', en: 'older sister' },
  { tu: 'Nam', cau: 'Đây là Nam.', tep: 'tn-nam.mp3', vi: 'tên một bạn trai', en: "Nam (a boy's name)" },
];
const MAI: Tu[] = [
  { tu: 'ba', cau: 'Đây là ba Mai.', tep: 'ht-ba.mp3', vi: 'bố (cách nói miền Nam)', en: 'dad (Southern word)' },
  { tu: 'má', cau: 'Đây là má Mai.', tep: 'ht-ma.mp3', vi: 'mẹ (cách nói miền Nam)', en: 'mum (Southern word)' },
  { tu: 'anh', cau: 'Đây là anh Mai.', tep: 'ht-anh.mp3', vi: 'anh trai', en: 'older brother' },
  { tu: 'em', cau: 'Đây là em Mai.', tep: 'ht-em.mp3', vi: 'em (nhỏ tuổi hơn)', en: 'younger sibling' },
  { tu: 'Mai', cau: 'Đây là Mai.', tep: 'ht-mai.mp3', vi: 'tên một bạn gái', en: "Mai (a girl's name)" },
];

const theTu = (w: Tu): BaiTap => ({
  loai: 'the-tu',
  tu: w.tu,
  nghia: { vi: w.vi, en: w.en },
  am: am(w.tep, w.cau),
  viDu: { chu: w.cau, am: am(w.tep, w.cau) },
});

const ngheChon = (w: Tu, ds: Tu[], lech: number): BaiTap => {
  const khac = ds.filter((x) => x !== w).slice(lech % 2, (lech % 2) + 2);
  const lua = [w, ...khac].sort((a, b) => (a.tu + lech).localeCompare(b.tu + lech));
  return { loai: 'chon-nghe', am: am(w.tep, w.cau), lua: lua.map((x) => x.cau), dung: lua.indexOf(w) };
};

const xep = (w: Tu, them: string[]): BaiTap => {
  const dung = tachTieng(w.cau);
  return {
    loai: 'xep',
    de: { vi: 'Nghe và xếp lại câu', en: 'Listen and build the sentence' },
    am: am(w.tep, w.cau),
    dung,
    kho: [...dung, ...them].sort((a, b) => a.localeCompare(b, 'vi')),
  };
};

const hoi = (tep: string): Am => am(tep, 'Đây là ai?');

export const VUI_HOC_Q1: Chang[] = [
  {
    ma: 'vh1-01',
    ten: 'Đây là ai?',
    tenPhu: { vi: 'Bậc 1 · Quyển 1 · Gia đình', en: 'Level 1 · Book 1 · Family' },
    nhan: { vi: 'Bậc 1', en: 'Level 1' },
    mau: MAU.lua,
    mauDam: MAU.luaDam,
    anh: 'chi',
    bai: [
      {
        ma: 'vh1-01-nam',
        ten: { vi: 'Gia đình Nam', en: "Nam's family" },
        bieu: 'tu',
        taoBaiTap: () => [
          { loai: 'hinh', hinh: GOC + 'img/gd-nam.webp', moTa: { vi: 'Gia đình Nam: chị, bố, mẹ và Nam', en: "Nam's family: his sister, dad, mum and Nam" } },
          ...NAM.map(theTu),
          ngheChon(NAM[1], NAM, 0),
          { loai: 'noi', chu: 'Đây là ai?', am: hoi('tn-q1.mp3') },
          xep(NAM[0], ['mẹ', 'ai']),
          ngheChon(NAM[2], NAM, 1),
          { loai: 'noi', chu: NAM[1].cau, am: am(NAM[1].tep, NAM[1].cau) },
        ],
      },
      {
        ma: 'vh1-01-mai',
        ten: { vi: 'Gia đình Mai', en: "Mai's family" },
        bieu: 'tu',
        taoBaiTap: () => [
          { loai: 'hinh', hinh: GOC + 'img/gd-mai.webp', moTa: { vi: 'Gia đình Mai: Mai, má, ba, anh và em', en: "Mai's family: Mai, her mum, dad, older brother and younger sibling" } },
          ...MAI.map(theTu),
          ngheChon(MAI[2], MAI, 0),
          xep(MAI[1], ['bố', 'mẹ']),
          ngheChon(MAI[3], MAI, 1),
          { loai: 'noi', chu: MAI[2].cau, am: am(MAI[2].tep, MAI[2].cau) },
        ],
      },
      {
        ma: 'vh1-01-on',
        ten: { vi: 'Ôn tập: a, ă, â', en: 'Review: a, ă, â' },
        bieu: 'sach',
        taoBaiTap: (ngon) => [
          {
            loai: 'ghep',
            cap: [NAM[0], NAM[1], MAI[0], MAI[1]].map((w) => ({ trai: w.tu, phai: ngon === 'en' ? w.en : w.vi, am: am(w.tep, w.cau) })),
          },
          { loai: 'chon-nghe', am: am('hc-a.mp3', 'a'), lua: ['a', 'ă', 'â'], dung: 0 },
          { loai: 'chon-nghe', am: am('hc-aw.mp3', 'ă'), lua: ['â', 'a', 'ă'], dung: 2 },
          { loai: 'chon-nghe', am: am('hc-aa.mp3', 'â'), lua: ['ă', 'â', 'a'], dung: 1 },
          ngheChon(NAM[3], [...NAM, ...MAI], 0),
          {
            loai: 'chon',
            de: { vi: '“Má” và “mẹ” khác nhau thế nào?', en: 'What is the difference between “má” and “mẹ”?' },
            lua: ngon === 'en'
              ? ['They mean the same: “má” is Southern, “mẹ” is Northern', '“Má” means grandma', '“Má” means older sister']
              : ['Cùng nghĩa: “má” là cách nói miền Nam, “mẹ” là miền Bắc', '“Má” là bà', '“Má” là chị'],
            dung: 0,
          },
          xep(MAI[3], ['chị', 'ai']),
        ],
      },
    ],
  },
  ...([
    ['vh1-02', 'Con chào mẹ ạ.'],
    ['vh1-03', 'Em làm gì đó?'],
    ['vh1-04', 'Bố mẹ em thế nào?'],
    ['vh1-06', 'Kia là con gì?'],
  ] as const).map(([ma, ten]): Chang => ({
    ma,
    ten,
    tenPhu: { vi: 'Bậc 1 · Quyển 1', en: 'Level 1 · Book 1' },
    mau: MAU.xam,
    mauDam: MAU.xamDam,
    anh: 'lo',
    bai: [],
    dangSoan: true,
  })),
];

/** Câu hỏi kiểm tra trình độ: dùng giọng thật của sách khi có. */
export const KIEM_TRA = [
  { de: { vi: 'Nghe và chọn chữ đúng', en: 'Listen and pick the letter' }, am: am('hc-aw.mp3', 'ă'), lua: ['a', 'ă', 'â'], dung: 1 },
  { de: { vi: 'Nghe và chọn câu đúng', en: 'Listen and pick the sentence' }, am: am('tn-me.mp3', 'Đây là mẹ Nam.'), lua: ['Đây là bố Nam.', 'Đây là mẹ Nam.', 'Đây là chị Nam.'], dung: 1 },
  {
    de: { vi: '“Cảm ơn” dùng khi nào?', en: 'What does “cảm ơn” mean?' },
    lua: { vi: ['Khi xin lỗi', 'Khi được giúp đỡ', 'Khi gặp nhau'], en: ['Sorry', 'Thank you', 'Hello'] },
    dung: 1,
  },
  { de: { vi: 'Chọn từ đúng: “Em ___ học sinh.”', en: 'Fill the gap: “Em ___ học sinh.” (I am a student.)' }, lua: ['là', 'có', 'ở'], dung: 0 },
  {
    de: { vi: 'Nghe câu và chọn nghĩa đúng', en: 'Listen and pick the meaning' },
    am: { chu: 'Hôm nay trời đẹp quá.' } as Am,
    lua: { vi: ['Hôm nay trời mưa', 'Hôm nay trời rất đẹp', 'Hôm nay em đi học'], en: ["It's raining today", 'The weather is lovely today', 'I go to school today'] },
    dung: 1,
  },
  {
    de: { vi: '“Lan đi chợ mua rau và cá.” Lan mua gì?', en: '“Lan đi chợ mua rau và cá.” What does Lan buy?' },
    lua: { vi: ['Rau và cá', 'Gạo và thịt', 'Bánh và sữa'], en: ['Vegetables and fish', 'Rice and meat', 'Cake and milk'] },
    dung: 0,
  },
] as const;
