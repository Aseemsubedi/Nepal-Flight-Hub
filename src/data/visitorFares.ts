/**
 * Fares and currency estimates for visitors flying inside Nepal.
 * USD ranges are our desk ranges for foreign passports; NPR ranges are the official
 * Nepali/Indian-citizen fares (1 Apr 2026). Update together with routeFares.ts.
 */
export const FX_CHECKED = 'Dec 2026';
export const FX_SOURCE = 'UK government consular exchange rates, December 2026';
/** Rough conversions from 1 US dollar (consular rates Dec 2026: £1 = US$1.36 = €1.25 = A$2.06 = ₹126). */
export const USD_TO = { GBP: 0.74, EUR: 0.92, AUD: 1.51 } as const;
/** The Indian rupee is pegged: 1 INR = 1.6 NPR. */
export const NPR_PER_INR = 1.6;

export interface VisitorRoute {
  slug: string;
  label: string;
  labelZh: string;
  usd?: [number, number];
  npr?: [number, number];
  bags: string;
  bagsZh: string;
  tip: string;
  tipZh: string;
}

export const VISITOR_ROUTES: VisitorRoute[] = [
  { slug: 'kathmandu-to-pokhara', label: 'Kathmandu → Pokhara', labelZh: '加德满都 → 博卡拉', usd: [105, 115], npr: [5515, 8605], bags: '20 kg + 5 kg', bagsZh: '托运 20 公斤 + 手提 5 公斤', tip: 'Sit on the right for Annapurna views.', tipZh: '坐右侧可看安纳布尔纳雪山。' },
  { slug: 'kathmandu-to-lukla', label: 'Kathmandu / Ramechhap → Lukla', labelZh: '加德满都 / 拉梅查普 → 卢卡拉', usd: [195, 230], bags: '15 kg total', bagsZh: '合计约 15 公斤', tip: 'Earliest morning flight; keep 1–2 buffer days.', tipZh: '选最早的航班，预留 1–2 天。' },
  { slug: 'pokhara-to-jomsom', label: 'Pokhara → Jomsom', labelZh: '博卡拉 → 久姆索姆', usd: [135, 160], bags: '15 kg total', bagsZh: '合计约 15 公斤', tip: 'Winds rise after 10 am: fly early.', tipZh: '上午 10 点后风大，请选早班。' },
  { slug: 'everest-mountain-flight', label: 'Everest mountain flight (Kathmandu)', labelZh: '珠峰观光航班（加德满都往返）', usd: [235, 260], npr: [15000, 18500], bags: 'Camera bag only', bagsZh: '仅限相机包', tip: 'Window seat for every passenger.', tipZh: '每位乘客都有靠窗座位。' },
  { slug: 'kathmandu-to-bharatpur', label: 'Kathmandu → Bharatpur (Chitwan)', labelZh: '加德满都 → 巴拉特普尔（奇特旺）', npr: [3885, 5973], bags: '20 kg + 5 kg', bagsZh: '托运 20 公斤 + 手提 5 公斤', tip: 'Sauraha is about 30 minutes by road.', tipZh: '到索拉哈约 30 分钟车程。' },
  { slug: 'kathmandu-to-bhairahawa', label: 'Kathmandu → Bhairahawa (Lumbini)', labelZh: '加德满都 → 拜拉哈瓦（蓝毗尼）', npr: [7006, 11016], bags: '20 kg + 5 kg', bagsZh: '托运 20 公斤 + 手提 5 公斤', tip: 'Lumbini is about 30 minutes by road.', tipZh: '到蓝毗尼约 30 分钟车程。' },
  { slug: 'kathmandu-to-janakpur', label: 'Kathmandu → Janakpur', labelZh: '加德满都 → 贾纳克布尔', npr: [4565, 7070], bags: '20 kg + 5 kg', bagsZh: '托运 20 公斤 + 手提 5 公斤', tip: 'Janaki Mandir is in the town centre.', tipZh: '贾纳基神庙位于市中心。' },
  { slug: 'kathmandu-to-bhadrapur', label: 'Kathmandu → Bhadrapur (Ilam, Darjeeling side)', labelZh: '加德满都 → 珀德尔布尔（伊拉姆）', npr: [9989, 15837], bags: '20 kg + 5 kg', bagsZh: '托运 20 公斤 + 手提 5 公斤', tip: 'Closest Nepali airport to Darjeeling and Siliguri.', tipZh: '离大吉岭最近的尼泊尔机场。' },
];

const n = (v: number) => Math.round(v).toLocaleString('en-US');
const round5 = (v: number) => Math.round(v / 5) * 5;

export function usdRange(r: VisitorRoute): string {
  return r.usd ? `US$${r.usd[0]}–${r.usd[1]}` : 'Ask';
}
export function nprRange(r: VisitorRoute): string {
  return r.npr ? `NPR ${n(r.npr[0])}–${n(r.npr[1])}` : 'Ask';
}
export function inrRange(r: VisitorRoute): string {
  return r.npr ? `₹${n(r.npr[0] / NPR_PER_INR)}–${n(r.npr[1] / NPR_PER_INR)}` : 'Ask';
}
/** "£78–85 · €97–106 · A$159–174" (rough estimates). */
export function otherCurrencies(r: VisitorRoute): string {
  if (!r.usd) return '';
  const [lo, hi] = r.usd;
  return `£${round5(lo * USD_TO.GBP)}–${round5(hi * USD_TO.GBP)} · €${round5(lo * USD_TO.EUR)}–${round5(hi * USD_TO.EUR)} · A$${round5(lo * USD_TO.AUD)}–${round5(hi * USD_TO.AUD)}`;
}
