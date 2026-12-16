import type { CategoryId } from './products';

/** صور دوائر الأقسام — نفس اختيارات التصميم الأصلي */
export const catImage: Record<CategoryId, string> = {
  salon: 'imgs/pexels_photo_sofa_living_room/19866404.jpg',
  sofra: 'imgs/pexels_photo_dining_table_set_wooden/10099280.jpg',
  bed: 'imgs/pexels_photo_bedroom_bed_furniture/19751426.jpg',
  office: 'imgs/pexels_photo_bookshelf_library_wooden/9572370.jpg',
  decor: 'imgs/pexels_photo_wall_mirror_decor/19059817.jpg',
  light: 'imgs/pexels_photo_floor_lamp_lighting/26346242.jpg',
};

export const heroSlides = [
  {
    img: 'imgs/pexels_photo_sofa_living_room/18470973.jpg',
    eyebrow: 'خصم حتى ٣٠٪ على الصالونات',
    title: ['بيتك يستاهل', 'لمسة هادية'],
    cta: 'اتفرج على الأقسام',
    to: '/categories',
  },
  {
    img: 'imgs/pexels_photo_bedroom_bed_furniture/15824947.jpg',
    eyebrow: 'تجهيز العروسة — خصم ٢٠٪',
    title: ['غرفة نوم كاملة', 'تبدأ من 18,900'],
    cta: 'شوف غرف النوم',
    to: '/category/bed',
  },
  {
    img: 'imgs/pexels_photo_dining_table_set_wooden/10099280.jpg',
    eyebrow: 'توصيل وتركيب مجاني',
    title: ['سفرة تجمع', 'العيلة كلها'],
    cta: 'اختار السفرة',
    to: '/category/sofra',
  },
];

/** شرائح أسعار الفلتر */
export const priceBands = [
  { id: 'all', label: 'أي سعر', min: 0, max: Infinity },
  { id: 'lt3', label: 'أقل من 3,000', min: 0, max: 3000 },
  { id: '3to8', label: '3,000 – 8,000', min: 3000, max: 8000 },
  { id: '8to15', label: '8,000 – 15,000', min: 8000, max: 15000 },
  { id: 'gt15', label: 'أكثر من 15,000', min: 15000, max: Infinity },
];

/** تفرّعات الأقسام — مطابقة بالكلمات المفتاحية في اسم المنتج */
export const subChips: Record<CategoryId, { label: string; keys: string[] }[]> = {
  salon: [
    { label: 'كنبات', keys: ['كنبة'] },
    { label: 'ركنات', keys: ['ركنة', 'زاوية'] },
    { label: 'فوتيهات', keys: ['فوتيه', 'كرسي'] },
    { label: 'أطقم', keys: ['طقم'] },
  ],
  sofra: [
    { label: 'طاولات', keys: ['طاولة'] },
    { label: 'كراسي', keys: ['كرسي', 'كراسي'] },
    { label: 'بوفيهات', keys: ['بوفيه', 'دولاب'] },
  ],
  bed: [
    { label: 'سراير', keys: ['سرير', 'قاعدة'] },
    { label: 'دواليب', keys: ['دولاب'] },
    { label: 'تسريحات', keys: ['تسريحة', 'كومودينو'] },
    { label: 'غرف كاملة', keys: ['غرفة'] },
  ],
  office: [
    { label: 'مكتبات', keys: ['مكتبة', 'رفوف'] },
    { label: 'مكاتب', keys: ['مكتب'] },
    { label: 'كراسي', keys: ['كرسي'] },
  ],
  decor: [
    { label: 'مرايا', keys: ['مرآة', 'مرايا'] },
    { label: 'سجاد', keys: ['سجادة'] },
    { label: 'ستائر', keys: ['ستائر'] },
    { label: 'قطع ديكور', keys: ['فازة', 'لوحة', 'شمعدان', 'ساعة', 'طقم'] },
  ],
  light: [
    { label: 'نجف', keys: ['نجفة'] },
    { label: 'أباجورات', keys: ['أباجورة'] },
    { label: 'معلقة', keys: ['معلقة'] },
    { label: 'ليد', keys: ['ليد', 'سبوت'] },
  ],
};

export const sortOptions = [
  { id: 'featured', label: 'الأنسب' },
  { id: 'price-asc', label: 'الأرخص أولاً' },
  { id: 'price-desc', label: 'الأغلى أولاً' },
  { id: 'rating', label: 'الأعلى تقييماً' },
  { id: 'discount', label: 'أكبر خصم' },
] as const;
export type SortId = (typeof sortOptions)[number]['id'];
