/** أدوات تنسيق ومساعدة مشتركة */

/** مسار ملف من public مع احترام base بتاع Vite (يشتغل على Pages وأي مسار) */
export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/** صورة منتج من مجلد imgs */
export const productImg = (img: string): string => asset(`imgs/${img}`);

const fmtCache = new Intl.NumberFormat('en-US');
/** 8450 -> "8,450" (أرقام لاتينية زي التصميم الأصلي) */
export const num = (n: number): string => fmtCache.format(Math.round(n));

export const egp = (n: number): string => `${num(n)} ج.م`;

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
/** أرقام عربية-هندية للكميات والعدادات: 12 -> ١٢ */
export const arNum = (n: number | string): string =>
  String(n).replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]);

export const pct = (price: number, old: number): number =>
  old > price ? Math.round(((old - price) / old) * 100) : 0;

/** رقم أوردر قصير ومقروء: DAR-7F3K2 */
export const orderNo = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `DAR-${s}`;
};

/** تاريخ بصيغة يوم/شهر عربي مختصر */
export const arDate = (iso: string): string => {
  const d = new Date(`${iso}T00:00:00`);
  return arNum(d.toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' }));
};

export const todayISO = (): string => {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

export const daysBetween = (fromISO: string, toISO: string): number => {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  return Math.round((b - a) / 86_400_000);
};

export const clamp = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n));

/** جمع عربي سليم لعدد القطع: 1 منتج واحد، 2 منتجان، 3-10 منتجات، 11+ منتج */
export const itemsLabel = (n: number): string => {
  if (n === 1) return 'منتج واحد';
  if (n === 2) return 'منتجان';
  if (n >= 3 && n <= 10) return `${arNum(n)} منتجات`;
  return `${arNum(n)} منتج`;
};
