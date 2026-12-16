import type { CategoryId } from './products';
import { getProduct, products } from './products';

export interface Hotspot { pid: string; top: number; right: number }
export interface Room {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  items: Hotspot[];
  category: CategoryId;
}

/** الغرف الأربع — كل نقطة على الصورة مربوطة بمنتج حقيقي */
export const rooms: Room[] = [
  {
    id: 'salon',
    name: 'غرفة الصالون',
    subtitle: 'كنبة + فوتيه + سجادة + نجفة',
    image: 'imgs/pexels_photo_sofa_living_room/5002323.jpg',
    category: 'salon',
    items: [
      { pid: 'p1', top: 58, right: 30 },
      { pid: 'p3', top: 66, right: 62 },
      { pid: 'p18', top: 36, right: 18 },
      { pid: 'p86', top: 82, right: 48 },
      { pid: 'p101', top: 14, right: 70 },
    ],
  },
  {
    id: 'bed',
    name: 'غرفة النوم',
    subtitle: 'سرير + دولاب + تسريحة + كومودينو',
    image: 'imgs/pexels_photo_bedroom_bed_furniture/7027770.jpg',
    category: 'bed',
    items: [
      { pid: 'p43', top: 62, right: 34 },
      { pid: 'p44', top: 30, right: 74 },
      { pid: 'p46', top: 44, right: 16 },
      { pid: 'p47', top: 70, right: 62 },
      { pid: 'p109', top: 34, right: 40 },
    ],
  },
  {
    id: 'sofra',
    name: 'غرفة السفرة',
    subtitle: 'طاولة + بوفيه + إضاءة معلقة',
    image: 'imgs/pexels_photo_dining_table_set_wooden/10099280.jpg',
    category: 'sofra',
    items: [
      { pid: 'p25', top: 58, right: 42 },
      { pid: 'p29', top: 40, right: 12 },
      { pid: 'p103', top: 16, right: 54 },
      { pid: 'p31', top: 74, right: 70 },
    ],
  },
  {
    id: 'office',
    name: 'غرفة المكتب',
    subtitle: 'مكتب + كرسي + مكتبة + إضاءة',
    image: 'imgs/pexels_photo_office_desk_chair/28350929.jpg',
    category: 'office',
    items: [
      { pid: 'p67', top: 60, right: 36 },
      { pid: 'p68', top: 66, right: 66 },
      { pid: 'p65', top: 34, right: 16 },
      { pid: 'p104', top: 44, right: 52 },
    ],
  },
];

export const roomItems = (room: Room) =>
  room.items
    .map((h) => ({ hotspot: h, product: getProduct(h.pid) }))
    .filter((x): x is { hotspot: Hotspot; product: NonNullable<ReturnType<typeof getProduct>> } => Boolean(x.product));

export const roomTotal = (room: Room): number =>
  roomItems(room).reduce((sum, x) => sum + x.product.price, 0);

/** منتجات مقترحة لصفحة المنتج */
export const related = (cat: CategoryId, excludeId: string, limit = 6) =>
  products.filter((p) => p.cat === cat && p.id !== excludeId).slice(0, limit);
