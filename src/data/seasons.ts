import type { CategoryId } from './products';
import { arNum, daysBetween, todayISO } from '../lib/format';

export interface Season {
  id: string;
  name: string;
  discount: number;
  from: string;
  to: string;
  scope: 'all' | CategoryId;
  note: string;
}

/** الحملات زي ما هي متسجّلة في لوحة التحكم (admin-seasons) */
export const seasons: Season[] = [
  { id: 'winter', name: 'موسم الشتاء', discount: 15, from: '2026-12-01', to: '2026-12-31', scope: 'all', note: 'على كل الأقسام' },
  { id: 'bride', name: 'تجهيز العروسة', discount: 20, from: '2026-12-05', to: '2026-12-25', scope: 'bed', note: 'على غرف النوم' },
  { id: 'black', name: 'الجمعة البيضاء', discount: 30, from: '2026-12-20', to: '2026-12-27', scope: 'all', note: 'على كل الأقسام' },
  { id: 'clearance', name: 'تصفية نهاية العام', discount: 35, from: '2026-12-28', to: '2026-12-31', scope: 'all', note: 'على كل الأقسام' },
  { id: 'opening', name: 'خصم الافتتاح', discount: 25, from: '2026-11-01', to: '2026-11-10', scope: 'all', note: 'انتهى' },
  { id: 'school', name: 'أثاث المدارس', discount: 15, from: '2026-09-01', to: '2026-09-15', scope: 'office', note: 'على المكتبات' },
];

export type SeasonStatus = 'active' | 'upcoming' | 'ended';

export const seasonStatus = (s: Season, today = todayISO()): SeasonStatus =>
  today < s.from ? 'upcoming' : today > s.to ? 'ended' : 'active';

export const activeSeasons = (today = todayISO()): Season[] =>
  seasons.filter((s) => seasonStatus(s, today) === 'active');

/** أفضل خصم موسمي سارٍ على قسم معيّن */
export const bestSeasonFor = (cat: CategoryId, today = todayISO()): Season | null => {
  const list = activeSeasons(today).filter((s) => s.scope === 'all' || s.scope === cat);
  return list.sort((a, b) => b.discount - a.discount)[0] ?? null;
};

export const seasonCountdown = (s: Season): string => {
  const st = seasonStatus(s);
  const today = todayISO();
  if (st === 'active') return `باقي ${arNum(daysBetween(today, s.to) + 1)} يوم`;
  if (st === 'upcoming') return `يبدأ بعد ${arNum(daysBetween(today, s.from))} يوم`;
  return 'انتهى';
};
