import { useEffect, useMemo, useRef, useState } from 'react';
import { Header, Page, TabBar } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { IcSearch, IcX } from '../components/Icons';
import { products } from '../data/products';
import { arNum } from '../lib/format';
import { categories } from '../data/products';

const SUGGEST = ['كنبة', 'سرير كينج', 'نجفة', 'سجادة', 'مكتبة', 'طاولة سفرة', 'دولاب', 'مرآة'];
const RECENT_KEY = 'dar:recent-search';

const Search = () => {
  const [q, setQ] = useState('');
  const [recent, setRecent] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[];
    } catch {
      return [];
    }
  });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const save = (term: string) => {
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 6);
    setRecent(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const results = useMemo(() => {
    const term = q.trim();
    if (!term) return [];
    const cat = categories.find((c) => c.name.includes(term));
    return products.filter(
      (p) => p.name.includes(term) || p.material.includes(term) || (cat ? p.cat === cat.id : false),
    );
  }, [q]);

  const term = q.trim();

  return (
    <>
      <Page>
        <Header title="بحث" actions="cart" />
        <form
          className="d-searchbar"
          onSubmit={(e) => {
            e.preventDefault();
            if (term) save(term);
          }}
        >
          <IcSearch />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="دوّر على كنبة، سرير، نجفة…"
            aria-label="بحث"
          />
          {q && (
            <button type="button" className="d-clear" aria-label="مسح" onClick={() => setQ('')}>
              <IcX size={15} />
            </button>
          )}
        </form>

        {!term && (
          <>
            <div className="d-sec">
              <h2 className="d-sec-t">الأكثر بحثاً</h2>
            </div>
            <div className="d-suggests">
              {SUGGEST.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="d-suggest"
                  onClick={() => {
                    setQ(s);
                    save(s);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {recent.length > 0 && (
              <>
                <div className="d-sec">
                  <h2 className="d-sec-t">آخر بحث</h2>
                  <button type="button" className="d-sec-more" onClick={() => { setRecent([]); localStorage.removeItem(RECENT_KEY); }}>
                    مسح
                  </button>
                </div>
                <div className="d-suggests">
                  {recent.map((r) => (
                    <button key={r} type="button" className="d-suggest" onClick={() => setQ(r)}>
                      {r}
                    </button>
                  ))}
                </div>
              </>
            )}
            <div className="d-sec">
              <h2 className="d-sec-t">الأقسام</h2>
            </div>
            <div className="d-suggests">
              {categories.map((c) => (
                <button key={c.id} type="button" className="d-suggest" onClick={() => setQ(c.name)}>
                  {c.name}
                </button>
              ))}
            </div>
          </>
        )}

        {term && results.length === 0 && (
          <EmptyState
            icon={<IcSearch />}
            title="مفيش نتائج"
            text={`مفيش منتج فيه "${term}". جرّب كلمة تانية زي "كنبة" أو "نجفة".`}
            cta="اتفرج على الأقسام"
            to="/categories"
          />
        )}

        {term && results.length > 0 && (
          <>
            <div className="d-sec">
              <h2 className="d-sec-t">نتائج البحث</h2>
              <span className="d-sec-more">{arNum(results.length)} منتج</span>
            </div>
            <div className="d-grid">
              {results.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </>
        )}
      </Page>
      <TabBar />
    </>
  );
};

export default Search;
