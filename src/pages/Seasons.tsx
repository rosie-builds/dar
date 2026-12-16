import { Link } from 'react-router-dom';
import { Header, Page, TabBar } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { IcTag } from '../components/Icons';
import { arDate, arNum } from '../lib/format';
import { categories } from '../data/products';
import { seasonCountdown, seasonStatus, seasons } from '../data/seasons';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const statusLabel = { active: 'شغال الآن', upcoming: 'قادم', ended: 'منتهي' } as const;

const Seasons = () => {
  const sorted = [...seasons].sort((a, b) => {
    const order = { active: 0, upcoming: 1, ended: 2 };
    return order[seasonStatus(a)] - order[seasonStatus(b)] || a.from.localeCompare(b.from);
  });
  const active = sorted.filter((s) => seasonStatus(s) === 'active');
  const featured = active[0];
  const picks = featured
    ? products.filter((p) => featured.scope === 'all' || p.cat === featured.scope).slice(0, 6)
    : products.filter((p) => p.old > p.price).slice(0, 6);

  return (
    <>
      <Page>
        <Header title="المواسم والخصومات" sub="بتتطبّق لوحدها في السلة" back actions="cart" />

        <div className="d-px" style={{ paddingTop: 4 }}>
          {sorted.map((s, i) => {
            const st = seasonStatus(s);
            const scope = s.scope === 'all' ? 'كل الأقسام' : categories.find((c) => c.id === s.scope)?.name;
            return (
              <Reveal key={s.id} delay={i * 40}>
                <div className={`d-season ${st === 'active' ? 'on' : ''}`}>
                  <div className="d-season-h">
                    <div className="d-season-pct">{arNum(s.discount)}٪</div>
                    <div className="d-season-t">
                      <div className="d-season-n">{s.name}</div>
                      <div className="d-season-d">
                        <span>{arDate(s.from)}</span>
                        <span>—</span>
                        <span>{arDate(s.to)}</span>
                        <span>· {scope}</span>
                      </div>
                    </div>
                    <span className={`d-pill ${st === 'active' ? 'on' : st === 'upcoming' ? 'soon' : 'done'}`}>
                      {statusLabel[st]}
                    </span>
                  </div>
                  <div className="d-season-f">
                    <span>{seasonCountdown(s)}</span>
                    {s.scope !== 'all' ? (
                      <Link to={`/category/${s.scope}`} className="d-link">
                        شوف القسم
                      </Link>
                    ) : (
                      <Link to="/categories" className="d-link">
                        شوف المنتجات
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="d-sec">
          <h2 className="d-sec-t">{featured ? `عروض ${featured.name}` : 'عروض مختارة'}</h2>
          <span className="d-sec-more">{featured ? `خصم ${arNum(featured.discount)}٪` : ''}</span>
        </div>
        <div className="d-rail">
          {picks.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>

        <div className="d-note" style={{ margin: '16px 20px 0' }}>
          <IcTag />
          <span>
            الخصم الموسمي بيتحسب أوتوماتيك على المنتجات المؤهلة في السلة — مش محتاج كود. كود {`DAR10`} لسه شغال كمان {arNum(10)}٪ إضافية.
          </span>
        </div>
        <div style={{ height: 24 }} />
      </Page>
      <TabBar />
    </>
  );
};

export default Seasons;
