import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Header, Page } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Price } from '../components/Price';
import { Reveal } from '../components/Reveal';
import { EmptyState } from '../components/EmptyState';
import {
  IcCart,
  IcCheck,
  IcClock,
  IcMinus,
  IcPlus,
  IcSearch,
  IcShield,
  IcStar,
  IcTools,
  IcTruck,
  IcWhatsApp,
} from '../components/Icons';
import { arNum, asset } from '../lib/format';
import { categories, getProduct } from '../data/products';
import { folderFiles } from '../data/gallery';
import { bestSeasonFor } from '../data/seasons';
import { related } from '../data/rooms';
import { site, waLink } from '../data/site';
import { useStore } from '../store/StoreProvider';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const p = id ? getProduct(id) : undefined;
  const { add, toggleFav, isFav, toast } = useStore();
  const [idx, setIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const gallery = useMemo(() => {
    if (!p) return [];
    const raw = p.img.split('/')[0];
    const folder = raw.replace('pexels_photo_', '');
    const file = p.img.split('/')[1];
    const files = folderFiles[folder] ?? [];
    const start = Math.max(0, files.indexOf(file));
    const ordered = [...files.slice(start), ...files.slice(0, start)];
    return (ordered.length ? ordered : [file]).slice(0, 4).map((f) => `imgs/${raw}/${f}`);
  }, [p]);

  if (!p) {
    return (
      <>
        <Page>
          <Header back />
          <EmptyState
            icon={<IcSearch />}
            title="المنتج مش موجود"
            text="يمكن اتحذف أو اللينك قديم."
            cta="شوف كل المنتجات"
            to="/categories"
          />
        </Page>
      </>
    );
  }

  const cat = categories.find((c) => c.id === p.cat);
  const fav = isFav(p.id);
  const season = bestSeasonFor(p.cat);
  const save = p.old > p.price ? p.old - p.price : 0;
  const wa = waLink(`مرحبًا دار، مهتم بـ: ${p.name} (${p.price} ج.م)`);

  return (
    <>
      <Page bar>
        <Header back fav actions="cart" />

        <div className="d-gallery">
          <img key={gallery[idx]} src={asset(gallery[idx])} alt={p.name} />
          <span className="d-gallery-count" dir="ltr">
            <span>{arNum(idx + 1)}</span>
            <span>/</span>
            <span>{arNum(gallery.length)}</span>
          </span>
          <div className="d-gallery-dots">
            {gallery.map((g, i) => (
              <i key={g} className={i === idx ? 'on' : ''} />
            ))}
          </div>
        </div>
        <div className="d-thumbs">
          {gallery.map((g, i) => (
            <button
              key={g}
              type="button"
              className={`d-thumb ${i === idx ? 'on' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`صورة ${i + 1}`}
            >
              <img src={asset(g)} alt="" loading="lazy" />
            </button>
          ))}
        </div>

        <div className="d-pd">
          <div className="d-kicker">
            <Link to={`/category/${p.cat}`} className="d-link">
              {cat?.name}
            </Link>
            <span>•</span>
            <span className="d-rate">
              <IcStar /> {arNum(p.rating)} ({arNum(p.reviews)} تقييم)
            </span>
            <span className="d-stock">متوفر</span>
          </div>

          <h1>{p.name}</h1>

          <div className="d-prices">
            <Price value={p.price} />
            {p.old > p.price && <span className="d-old" style={{ fontSize: 12 }}>{p.old.toLocaleString('en-US')} ج.م</span>}
            {save > 0 && <span className="d-save">توفير {save.toLocaleString('en-US')} ج.م</span>}
          </div>

          {season && (
            <div className="d-note" style={{ marginTop: 12 }}>
              <IcCheck />
              <span>
                داخل <b>{season.name}</b> — خصم {arNum(season.discount)}٪ على {season.scope === 'all' ? 'كل الأقسام' : cat?.name} بيتحسب أوتوماتيك في السلة.
              </span>
            </div>
          )}

          <div className="d-specs">
            <div className="d-spec">
              <b>{p.material}</b>
              <small>الخامة</small>
            </div>
            <div className="d-spec">
              <b>{arNum(5)} سنوات</b>
              <small>ضمان الهيكل</small>
            </div>
            <div className="d-spec">
              <b>{arNum(14)} يوم</b>
              <small>استبدال</small>
            </div>
          </div>

          <div className="d-label">اللون</div>
          <div className="d-swatches">
            {p.colors.map((c) => (
              <span key={c} className="d-sw on" style={{ background: c }} title={p.material} />
            ))}
            <span className="d-mini" style={{ alignSelf: 'center', marginInlineStart: 4 }}>
              {p.material} · ألوان تانية بالطلب
            </span>
          </div>

          <div className="d-label">الكمية</div>
          <div className="d-qty" style={{ marginTop: 8, width: 'max-content' }}>
            <button type="button" aria-label="أقل" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              <IcMinus size={13} />
            </button>
            {arNum(qty)}
            <button type="button" aria-label="أكتر" onClick={() => setQty((q) => Math.min(20, q + 1))}>
              <IcPlus size={13} />
            </button>
          </div>

          <div className="d-rows">
            <div className="d-row">
              <IcTruck />
              <span>
                توصيل <b>{site.freeShippingCities.join(' و')} مجاني</b> خلال {arNum('3–5')} أيام
              </span>
            </div>
            <div className="d-row">
              <IcTools />
              <span>
                تركيب مجاني بواسطة <b>فريق دار</b>
              </span>
            </div>
            <div className="d-row">
              <IcShield />
              <span>
                استبدال خلال <b>{arNum(14)} يوم</b> لو مش عاجبك
              </span>
            </div>
            <div className="d-row">
              <IcClock />
              <span>
                {site.installments} — <b>فودافون كاش أو فوري</b>
              </span>
            </div>
          </div>
        </div>

        <div className="d-sec">
          <h2 className="d-sec-t">ممكن يعجبك كمان</h2>
          <Link to={`/category/${p.cat}`} className="d-sec-more">
            كل {cat?.name}
          </Link>
        </div>
        <div className="d-rail">
          {related(p.cat, p.id).map((r, i) => (
            <Reveal key={r.id} delay={i * 40}>
              <ProductCard p={r} />
            </Reveal>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </Page>

      <div className="d-buybar">
        <button
          type="button"
          className="d-btn d-btn-wa"
          aria-label="كلّمنا على واتساب"
          onClick={() => {
            if (wa) window.open(wa, '_blank', 'noopener');
            else toast('ضيف رقم واتساب المتجر في src/data/site.ts');
          }}
        >
          <IcWhatsApp />
        </button>
        <button
          type="button"
          className="d-btn"
          onClick={() => add(p.id, qty, p.colors[0])}
        >
          <IcCart /> أضف للسلة
        </button>
        <button
          type="button"
          className="d-btn d-btn-ghost"
          style={{ flex: '0 0 52px' }}
          aria-label={fav ? 'شيل من المفضلة' : 'ضيف للمفضلة'}
          onClick={() => toggleFav(p.id)}
        >
          <span style={{ color: fav ? 'var(--clay)' : 'inherit', display: 'grid' }}>
            <svg viewBox="0 0 24 24" width="19" height="19" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z" />
            </svg>
          </span>
        </button>
      </div>
    </>
  );
};

export default ProductDetail;
