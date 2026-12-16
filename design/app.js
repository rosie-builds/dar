const D = window.DATA;
const IM = window.IMGFILES;
const img = (folder, i) => `imgs/pexels_photo_${folder}/${IM[folder][i % IM[folder].length]}`;
const fmt = n => n.toLocaleString('en-US');
const priceHTML = (n, cls = '') => `<span class="price ${cls}"><span class="num">${fmt(n)}</span><span class="cur">ج.م</span></span>`;
const S = (p, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  search: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>'),
  cart: S('<path d="M4 5h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H7"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>'),
  heart: S('<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z"/>'),
  home: S('<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  grid: S('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
  user: S('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.6-3.4 3.4-5.2 7-5.2s6.4 1.8 7 5.2"/>'),
  bag: S('<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/></svg>',
  chev: S('<path d="m14 6-6 6 6 6"/>', 2),
  filter: S('<path d="M4 7h16M7 12h10M10 17h4"/>'),
  plus: S('<path d="M12 5v14M5 12h14"/>', 2),
  truck: S('<path d="M3 16V6h11v10"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>'),
  tools: S('<path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6L21 13l-8 8-2-2 8-8"/><path d="M3 6l4-3 3 3-4 3z"/>'),
  shield: S('<path d="M12 3.5 19 6v6c0 4-3 6.6-7 8.5-4-1.9-7-4.5-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>'),
  clock: S('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/>'),
  arrowL: S('<path d="M15 6l-6 6 6 6"/>', 2),
  arrowR: S('<path d="m9 6 6 6-6 6"/>', 2),
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/></svg>',
  cash: S('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>'),
  phone: S('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'),
  bank: S('<path d="M3.5 10 12 4.5 20.5 10"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20.5h18"/>'),
  wa: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.36.68 4.55 1.86 6.4L4 29l7.74-1.82a12 12 0 0 0 4.3.8C22.68 27.98 28 22.6 28 15.96 28 9.32 22.68 3 16.04 3zm0 21.9c-1.4 0-2.74-.28-3.96-.8l-.6-.26-4.6 1.08 1.1-4.44-.3-.62a9.86 9.86 0 0 1-1.5-5.22c0-5.5 4.46-9.94 9.96-9.94 5.5 0 9.9 4.44 9.9 9.94 0 5.5-4.4 9.9-9.9 9.9z"/><path d="M22.1 18.2c-.3-.16-1.9-.94-2.2-1.04-.3-.12-.52-.16-.74.16-.22.32-.86 1.04-1.06 1.26-.2.22-.4.24-.7.08-.3-.16-1.3-.48-2.48-1.54-.92-.82-1.54-1.84-1.72-2.14-.18-.32-.02-.5.14-.66.14-.14.3-.36.46-.54.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.54-.06-.16-.74-1.78-1.02-2.42-.26-.62-.54-.54-.74-.54h-.62c-.22 0-.58.08-.88.4-.3.32-1.14 1.1-1.14 2.68 0 1.58 1.16 3.1 1.32 3.32.16.22 2.26 3.46 5.48 4.72 3.22 1.26 3.22.84 3.8.78.58-.06 1.9-.76 2.16-1.5.26-.74.26-1.38.18-1.5-.08-.14-.28-.22-.58-.38z"/></svg>',
  wifi: '<svg viewBox="0 0 20 14" width="15" height="11" fill="currentColor"><path d="M10 12.6 7.6 10a3.4 3.4 0 0 1 4.8 0zM5.2 7.6 3.6 6a9 9 0 0 1 12.8 0l-1.6 1.6a6.7 6.7 0 0 0-9.6 0zM2 4.4 0 2.6a13.6 13.6 0 0 1 20 0l-2 1.8A11 11 0 0 0 2 4.4z"/></svg>',
  cell: '<svg viewBox="0 0 18 12" width="16" height="11" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
  batt: '<svg viewBox="0 0 26 12" width="24" height="11"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><path d="M23 4.2v3.6c1.2-.3 1.7-1 1.7-1.8s-.5-1.5-1.7-1.8z" fill="currentColor" opacity=".5"/></svg>'
};

const statusBar = () => `<div class="status"><span>9:41</span><span class="icons">${I.cell}${I.wifi}${I.batt}</span></div>`;
const tabbar = active => `<div class="tabbar">
  <div class="tab ${active === 'home' ? 'on' : ''}">${I.home}<span>الرئيسية</span>${active === 'home' ? '<span class="dot"></span>' : ''}</div>
  <div class="tab ${active === 'cats' ? 'on' : ''}">${I.grid}<span>الأقسام</span>${active === 'cats' ? '<span class="dot"></span>' : ''}</div>
  <div class="tab">${I.search}<span>بحث</span></div>
  <div class="tab">${I.heart}<span>المفضلة</span></div>
  <div class="tab">${I.user}<span>حسابي</span></div>
</div>`;
const fab = () => `<div class="fab">${I.wa}</div>`;
const topbar = (opts = {}) => `<div class="top">
  <div class="brand"><span class="mark">دار</span><span class="sub">أثاث ومكتبات</span></div>
  <div class="top-actions">
    <div class="icon-btn">${I.search}</div>
    <div class="icon-btn">${I.cart}<span class="badge">2</span></div>
  </div>
</div>`;

const card = (p, cls = '') => `<div class="pcard ${cls}">
  <div class="ph"><img src="${p.img}">${p.old ? '<span class="tag sale">خصم</span>' : (p.tag ? `<span class="tag">${p.tag}</span>` : '')}<span class="heart">${I.heart}</span></div>
  <div class="nm">${p.name}</div>
  <div class="prow">${priceHTML(p.price)}<span class="rate">${I.star}${p.rating}</span></div>
</div>`;

const screens = {};

screens.home = () => {
  const best = D.products.filter(p => p.old).slice(0, 4);
  return `<div id="app">${statusBar()}${topbar()}
  <div class="hero">
    <img src="${img('sofa_living_room', 0)}">
    <div class="grad"></div>
    <div class="body">
      <span class="eyebrow">خصم حتى 30٪ على الصالونات</span>
      <h1>بيتك يستاهل<br>لمسة هادية</h1>
      <span class="cta">اتفرج على الأقسام ${I.arrowL}</span>
    </div>
  </div>
  <div class="cats">
    ${D.cats.map(c => `<div class="cat"><div class="ring"><img src="${c.id === 'light' ? 'imgs/pexels_photo_floor_lamp_lighting/26346242.jpg' : c.id === 'decor' ? 'imgs/pexels_photo_wall_mirror_decor/19059817.jpg' : c.id === 'office' ? 'imgs/pexels_photo_bookshelf_library_wooden/9572370.jpg' : c.id === 'sofra' ? 'imgs/pexels_photo_dining_table_set_wooden/10099280.jpg' : img(c.folder, 1)}"></div><span>${c.name}</span></div>`).join('')}
  </div>
  <div class="sec"><h2>الأكثر مبيعاً</h2><span class="more">كل المنتجات ${I.arrowL}</span></div>
  <div class="hscroll">${best.map(p => card(p)).join('')}</div>
  <div class="sec"><h2>تسوّق غرفة كاملة</h2><span class="more">4 غرف ${I.arrowL}</span></div>
  <div class="banner">
    <img src="${img('bedroom_bed_furniture', 3)}">
    <div class="grad"></div>
    <div class="txt"><b>غرفة نوم كاملة من 18,900 ج.م</b><small>سرير + دولاب + تسريحة + كومودينو</small></div>
    <div class="arrow">${I.arrowL}</div>
  </div>
  ${tabbar('home')}${fab()}</div>`;
};

screens.cats = () => `<div id="app">${statusBar()}${topbar()}
  <div class="sec" style="padding-top:6px"><h2>الأقسام</h2><span class="more">112 منتج</span></div>
  <div class="grid">
    ${D.cats.map((c, i) => `<div class="pcard" style="padding:0;overflow:hidden">
      <div class="ph" style="height:136px;border-radius:20px 20px 0 0"><img src="${img(c.folder, i + 2)}"><span class="tag">${c.count} منتج</span></div>
      <div style="padding:10px 12px 12px"><div style="font-size:13px;font-weight:600">${c.name}</div><div style="font-size:10px;color:var(--muted);margin-top:3px">${c.note}</div></div>
    </div>`).join('')}
  </div>
  ${tabbar('cats')}</div>`;

screens.list = () => {
  const items = D.products.filter(p => p.cat === 'salon');
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:6px">
    <div class="brand"><span class="mark" style="font-size:19px">صالونات</span><span class="sub">24 منتج</span></div>
    <div class="top-actions"><div class="icon-btn">${I.search}</div><div class="icon-btn">${I.cart}<span class="badge">2</span></div></div>
  </div>
  <div class="chips">
    <div class="chip on">الكل</div><div class="chip">كنبات</div><div class="chip">ركنات</div><div class="chip">فوتيهات</div><div class="chip">كنبة سرير</div>
  </div>
  <div class="filters">
    <div class="filter-btn">${I.filter} فلتر</div>
    <div class="filter-btn">السعر ${I.chev}</div>
    <div class="filter-btn">الخامة ${I.chev}</div>
    <span class="count">24 نتيجة</span>
  </div>
  <div class="grid" style="padding-top:12px">
    ${items.slice(0, 8).map(p => card(p)).join('')}
  </div>
  ${tabbar('cats')}</div>`;
};

screens.product = () => {
  const p = D.products[0];
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:8px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="top-actions"><div class="icon-btn">${I.heart}</div><div class="icon-btn">${I.cart}<span class="badge">2</span></div></div>
  </div>
  <div class="gallery">
    <img src="imgs/pexels_photo_sofa_living_room/30399220.jpg">
    <div class="nav"><span dir="ltr" style="background:rgba(255,255,255,.9);border-radius:12px;padding:5px 10px;font-size:10.5px;font-weight:500">1 / 4</span></div>
    <div class="dots"><i class="on"></i><i></i><i></i><i></i></div>
  </div>
  <div class="pd">
    <div class="kicker"><span>صالون</span><span>•</span><span class="rate">${I.star} 4.8 (126 تقييم)</span><span style="margin-inline-start:auto;color:var(--accent);font-weight:500">متوفر</span></div>
    <h1>كنبة صالون 3 مقاعد قماش كتان</h1>
    <div class="prices">${priceHTML(8450)}<span class="old">11,200 ج.م</span><span class="save">توفير 2,750 ج.م</span></div>
    <div class="specs">
      <div class="spec"><b>كتان طبيعي</b><small>الخامة</small></div>
      <div class="spec"><b>220 سم</b><small>العرض</small></div>
      <div class="spec"><b>5 سنوات</b><small>ضمان الهيكل</small></div>
    </div>
    <div class="label">اللون</div>
    <div class="swatches"><span class="sw on" style="background:#c9b79b"></span><span class="sw" style="background:#5c6157"></span><span class="sw" style="background:#2e3a44"></span><span class="sw" style="background:#b4623f"></span></div>
    <div class="rows">
      <div class="row">${I.truck}<span>توصيل <b>مجاني</b> للقاهرة والجيزة خلال 3–5 أيام</span></div>
      <div class="row">${I.tools}<span>تركيب مجاني بواسطة <b>فريق دار</b></span></div>
      <div class="row">${I.shield}<span>استبدال خلال <b>14 يوم</b> لو مش عاجبك</span></div>
    </div>
  </div>
  <div class="buybar">
    <div class="btn wa">${I.wa}</div>
    <div class="btn">${I.cart} أضف للسلة</div>
  </div></div>`;
};

screens.room = () => {
  const items = D.products.filter(p => ['salon', 'sofra', 'light'].includes(p.cat)).slice(2, 5);
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:8px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="brand"><span class="mark" style="font-size:17px">غرفة الصالون</span><span class="sub">7 قطع</span></div>
    <div class="top-actions"><div class="icon-btn">${I.heart}</div></div>
  </div>
  <div class="room">
    <img src="imgs/pexels_photo_sofa_living_room/5002323.jpg">
    <span class="hot" style="top:56%;right:26%">1</span>
    <span class="hot" style="top:64%;right:58%">2</span>
    <span class="hot" style="top:34%;right:14%">3</span>
    <span class="hot" style="top:46%;right:74%">4</span>
  </div>
  <div class="sec" style="padding:14px 20px 6px"><h2>كل حاجة في الصورة</h2><span class="more">اسحب للتعديل</span></div>
  <div class="room-list">
    ${items.map((p, i) => `<div class="rl"><img src="${p.img}"><div class="t">${p.name}<div style="margin-top:3px">${priceHTML(p.price)}</div></div><div class="add">${I.plus}</div></div>`).join('')}
  </div>
  <div class="rows" style="margin:12px 20px 0">
    <div class="row">${I.tools}<span>السعر شامل <b>التركيب والتوصيل</b> لكل القطع</span></div>
    <div class="row">${I.clock}<span>التوصيل خلال <b>5–7 أيام</b> عمل</span></div>
  </div>
  <div class="buybar"><div class="btn">أضف الغرفة كاملة • ${fmt(items.reduce((s, p) => s + p.price, 0))} ج.م</div></div>
  </div>`;
};

screens.cart = () => {
  const items = [D.products[0], D.products[25], D.products[101]];
  const sub = items.reduce((s, p) => s + p.price, 0);
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:10px">
    <div class="brand"><span class="mark" style="font-size:19px">سلة المشتريات</span><span class="sub">3 منتجات</span></div>
    <div class="top-actions"><div class="icon-btn">${I.arrowR}</div></div>
  </div>
  <div style="padding:0 20px">
    ${items.map((p, i) => `<div class="cartitem"><img src="${p.img}"><div class="i"><div><div class="n">${p.name}</div><div class="m">${(D.cats.find(c => c.id === p.cat) || {}).name} • تركيب مجاني</div></div><div style="display:flex;align-items:center;justify-content:space-between"><div class="qty" dir="ltr"><span class="s">−</span>${i === 0 ? 1 : 1}<span class="s">+</span></div>${priceHTML(p.price)}</div></div></div>`).join('')}
    <div class="coupon"><div class="f">كود الخصم</div><div class="b">تطبيق</div></div>
    <div class="sum">
      <div class="l"><span>المجموع الفرعي</span><span>${fmt(sub)} ج.م</span></div>
      <div class="l"><span>الشحن</span><span style="color:var(--accent)">مجاني</span></div>
      <div class="l"><span>التركيب</span><span style="color:var(--accent)">مجاني</span></div>
      <div class="l"><span>خصم كود DAR10</span><span style="color:#b4623f">− ${fmt(Math.round(sub * .1))} ج.م</span></div>
      <div class="l total"><span>الإجمالي</span><span>${fmt(Math.round(sub * .9))} ج.م</span></div>
    </div>
    <div class="label">طريقة الدفع</div>
    <div class="pay"><div class="pm on"><span class="g">${I.cash}</span>عند الاستلام</div><div class="pm"><span class="g">${I.phone}</span>فودافون كاش</div><div class="pm"><span class="g">${I.bank}</span>فوري</div></div>
    <div class="rows" style="margin-top:12px">
      <div class="row">${I.truck}<span>التوصيل والتركيب <b>مجاني</b> للقاهرة والجيزة</span></div>
    </div>
  </div>
  <div class="buybar"><div class="btn">إتمام الشراء • ${fmt(Math.round(sub * .9))} ج.م</div></div>
  </div>`;
};

screens.checkout = () => `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:10px">
    <div class="brand"><span class="mark" style="font-size:19px">إتمام الشراء</span></div>
    <div class="top-actions"><div class="icon-btn">${I.arrowR}</div></div>
  </div>
  <div style="padding:0 20px">
    <div class="sum" style="margin-bottom:10px">
      <div class="l" style="align-items:flex-start"><span>عنوان التوصيل</span><span style="color:var(--muted);font-size:10.5px">تعديل</span></div>
      <div style="font-size:12px;font-weight:500;line-height:1.6;padding-top:2px">محمد غانم • 010 1234 5678<br>15 شارع الثورة، المعادي، القاهرة</div>
    </div>
    <div class="label" style="margin-top:4px">طريقة الدفع</div>
    <div class="pay"><div class="pm on"><span class="g">${I.cash}</span>عند الاستلام</div><div class="pm"><span class="g">${I.phone}</span>فودافون كاش</div><div class="pm"><span class="g">${I.bank}</span>فوري</div></div>
    <div class="label">موعد التوصيل</div>
    <div class="pay"><div class="pm on">السبت 19 ديسمبر<br><span style="font-size:9px;color:var(--muted)">10 ص – 2 م</span></div><div class="pm">الأحد 20 ديسمبر<br><span style="font-size:9px;color:var(--muted)">2 م – 6 م</span></div></div>
    <div class="label">ملخص الطلب</div>
    <div class="sum" style="margin-top:8px">
      <div class="l" style="align-items:center;gap:9px"><span style="display:flex;align-items:center;gap:9px"><img src="imgs/pexels_photo_sofa_living_room/30399220.jpg" style="width:34px;height:34px;border-radius:9px;object-fit:cover"><span style="color:var(--ink)">كنبة صالون 3 مقاعد</span></span><span>8,450</span></div>
      <div class="l" style="align-items:center;gap:9px"><span style="display:flex;align-items:center;gap:9px"><img src="imgs/pexels_photo_dining_table_set_wooden/10486201.jpg" style="width:34px;height:34px;border-radius:9px;object-fit:cover"><span style="color:var(--ink)">طاولة سفرة رخام 4 كراسي</span></span><span>9,850</span></div>
      <div class="l" style="align-items:center;gap:9px"><span style="display:flex;align-items:center;gap:9px"><img src="imgs/pexels_photo_floor_lamp_lighting/26346242.jpg" style="width:34px;height:34px;border-radius:9px;object-fit:cover"><span style="color:var(--ink)">أباجورة أرضية قماش</span></span><span>3,600</span></div>
      <div class="l"><span>الشحن والتركيب</span><span style="color:var(--accent)">مجاني</span></div>
      <div class="l total"><span>الإجمالي</span><span>19,710 ج.م</span></div>
    </div>
  </div>
  <div class="buybar"><div class="btn">${I.shield} تأكيد الطلب</div></div>
  ${fab()}</div>`;

function render() {
  const s = new URLSearchParams(location.search).get('s') || 'home';
  document.getElementById('app').outerHTML = (screens[s] || screens.home)();
}
render();
