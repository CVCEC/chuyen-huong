import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  capNhatChuoi, chuoiHienTai, congNgay, cungCau, denHan, onThe, tachTieng, theMoi, tinhSao, tron,
} from './co-ban.ts';

test('so câu không phụ thuộc NFC/NFD, hoa thường, dấu câu', () => {
  const nfd = 'Đây là mẹ Nam.'.normalize('NFD');
  assert.ok(cungCau(nfd, 'đây là mẹ nam'));
  assert.ok(!cungCau('Đây là má Nam.', 'Đây là mẹ Nam.'));
});

test('tách tiếng bỏ dấu câu', () => {
  assert.deepEqual(tachTieng('Sách quốc ngữ,'), ['Sách', 'quốc', 'ngữ']);
});

test('cộng ngày qua tháng và năm', () => {
  assert.equal(congNgay('2026-12-31', 1), '2027-01-01');
  assert.equal(congNgay('2026-03-01', -1), '2026-02-28');
});

test('chuỗi ngày học', () => {
  let c = capNhatChuoi({ chuoi: 0, ngayCuoi: null }, '2026-11-29');
  assert.deepEqual(c, { chuoi: 1, ngayCuoi: '2026-11-29' });
  c = capNhatChuoi(c, '2026-11-29');
  assert.equal(c.chuoi, 1);
  c = capNhatChuoi(c, '2026-11-30');
  assert.equal(c.chuoi, 2);
  assert.equal(chuoiHienTai(c, '2026-12-01'), 2);
  assert.equal(chuoiHienTai(c, '2026-12-02'), 0);
  c = capNhatChuoi(c, '2026-12-03');
  assert.equal(c.chuoi, 1);
});

test('thẻ nhớ theo hộp', () => {
  let t = theMoi('2026-11-29');
  assert.ok(denHan(t, '2026-11-29'));
  t = onThe(t, true, '2026-11-29');
  assert.deepEqual(t, { hop: 2, han: '2026-11-30' });
  t = onThe(t, true, '2026-11-30');
  assert.deepEqual(t, { hop: 3, han: '2026-12-03' });
  t = onThe(t, false, '2026-12-03');
  assert.deepEqual(t, { hop: 1, han: '2026-12-04' });
});

test('sao và trộn ổn định', () => {
  assert.equal(tinhSao(5, 5), 15);
  assert.equal(tinhSao(4, 5), 10);
  assert.deepEqual(tron([1, 2, 3, 4], 7), tron([1, 2, 3, 4], 7));
  assert.deepEqual(tron([1, 2, 3, 4], 7).sort(), [1, 2, 3, 4]);
});
