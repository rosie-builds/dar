import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Header, Page, TabBar } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { EmptyState } from '../components/EmptyState';
import { IcCheck, IcFilter, IcSearch } from '../components/Icons';
import { categories, products, type CategoryId } from '../data/products';
import { priceBands, sortOptions, subChips, type SortId } from '../data/images';
import { arNum, pct } from '../lib/format';

const ProductList = () => {
  const { cat } = useParams<{ cat: string }>();
  const category = categories.find((c) => c.id === cat) ?? categories[0];
  const [sub, setSub] = useState<string>('all');
  const [band, setBand] = useState<string>('all');
  const [sort, setSort] = useState<SortId>('featured');
  const [sheet, setSheet] = useState<null | 'filter'>(null);

  const base = useMemo(() => products.filter((p) => p.cat === category.id), [category.id]);
  const chips = subChips[category.id as CategoryId] ?? [];

  const list = useMemo(() => {
    let out = base;
    if (sub !== 'all') {
      const keys = chips.find((c) => c.label === sub)?.keys ?? [];
      out = out.filter((p) => keys.some((k) => p.name.includes(k)));
    }
    const b = priceBands.find((x) => x.id === band) ?? priceBands[0];
    out = out.filter((p) => p.price >= b.min && p.price < b.max);
    const sorted = [...out];
    if (sort === 'price-asc') sorted.sort((a, b2) => a.price - b2.price);
    if (sort === 'price-desc') sorted.sort((a, b2) => b2.price - a.price);
    if (sort === 'rating') sorted.sort((a, b2) => b2.rating - a.rating);
    if (sort === 'discount') sorted.sort((a, b2) => pct(b2.price, b2.old) - pct(a.price, a.old));
    return sorted;
  }, [base, sub, band, sort, chips]);

  const bandLabel = priceBands.find((b) => b.id === band)?.label ?? 'أي سعر';
  const sortLabel = sortOptions.find((s) => s.id === sort)?.label ?? 'الأنسب';

  return (
    <>
      <Page>
        <Header title={category.name} sub={`${arNum(base.length)} منتج`} back actions="cart" />

        <div className="d-chips" role="tablist">
          <button type="button" className={`d-chip ${sub === 'all' ? 'on' : ''}`} onClick={() => setSub('all')}>
            الكل
          </button>
          {chips.map((c) => (
            <button
              key={c.label}
              type="button"
              className={`d-chip ${sub === c.label ? 'on' : ''}`}
              onClick={() => setSub(c.label)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="d-filters">
          <button type="button" className={`d-fbtn ${band !== 'all' ? 'on' : ''}`} onClick={() => setSheet('filter')}>
            <IcFilter />
            {band === 'all' ? 'فلتر' : bandLabel}
          </button>
          <button type="button" className={`d-fbtn ${sort !== 'featured' ? 'on' : ''}`} onClick={() => setSheet('filter')}>
            {sortLabel}
          </button>
          <span className="d-count">{arNum(list.length)} نتيجة</span>
        </div>

        {list.length === 0 ? (
          <EmptyState
            icon={<IcSearch />}
            title="مفيش منتجات بالمواصفات دي"
            text="جرّب تشيل الفلتر أو تشوف باقي منتجات القسم."
            cta="شوف كل المنتجات"
            to={`/category/${category.id}`}
          />
        ) : (
          <div className="d-grid">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 8) * 35}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="d-px d-mt-2">
          <Link to="/categories" className="d-sec-more">
            رجوع للأقسام
          </Link>
        </div>
      </Page>

      {sheet === 'filter' && (
        <>
          <div className="d-sheet-back" onClick={() => setSheet(null)} />
          <div className="d-sheet" role="dialog" aria-label="فلتر وترتيب">
            <div className="d-sheet-grab" />
            <h3>الفلتر والترتيب</h3>
            <div className="d-label" style={{ marginTop: 0 }}>
              السعر
            </div>
            <div className="d-chips" style={{ padding: '8px 0 0' }}>
              {priceBands.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`d-chip ${band === b.id ? 'on' : ''}`}
                  onClick={() => setBand(b.id)}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <div className="d-label">الترتيب</div>
            <div className="d-chips" style={{ padding: '8px 0 0' }}>
              {sortOptions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`d-chip ${sort === s.id ? 'on' : ''}`}
                  onClick={() => setSort(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="d-sheet-actions">
              <button
                type="button"
                className="d-btn d-btn-ghost"
                onClick={() => {
                  setBand('all');
                  setSort('featured');
                  setSub('all');
                }}
              >
                مسح
              </button>
              <button type="button" className="d-btn" onClick={() => setSheet(null)}>
                <IcCheck /> عرض {arNum(list.length)} منتج
              </button>
            </div>
          </div>
        </>
      )}
      <TabBar />
    </>
  );
};

export default ProductList;
