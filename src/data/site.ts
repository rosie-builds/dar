/** إعدادات المتجر القابلة للتعديل */
export const site = {
  name: 'دار',
  tagline: 'أثاث ومكتبات',
  fullName: 'دار — أثاث ومكتبات وديكور',
  /**
   * رقم واتساب المتجر بصيغة دولية بدون + (مثال: 201012345678).
   * سايبه فاضي عن قصد: مش بنحط رقم شخصي في كود بينشر على النت.
   * حطّه هنا وهو هيتفعّل في كل أزرار الواتساب.
   */
  whatsapp: '',
  coupon: { code: 'DAR10', percent: 10 },
  freeShippingCities: ['القاهرة', 'الجيزة'],
  cities: [
    { name: 'القاهرة', fee: 0 },
    { name: 'الجيزة', fee: 0 },
    { name: 'الإسكندرية', fee: 150 },
    { name: 'الدلتا', fee: 200 },
    { name: 'الصعيد', fee: 250 },
  ],
  payments: [
    { id: 'cod', label: 'عند الاستلام' },
    { id: 'vodafone', label: 'فودافون كاش' },
    { id: 'fawry', label: 'فوري' },
  ],
  installments: 'تقسيط بدون فوايد حتى ١٢ شهر',
};

export const waLink = (text: string): string =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : '';
