import { Link } from 'react-router-dom';
import { Header, Page, TabBar } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { arNum, asset } from '../lib/format';
import { categories, countByCat, products } from '../data/products';
import { catImage } from '../data/images';
import { bestSeasonFor } from '../data/seasons';

const Categories = () => (
  <>
    <Page>
      <Header title="الأقسام" sub={`${arNum(categories.length)} أقسام · ${arNum(products.length)} منتج`} actions="search" />
      <div className="d-grid" style={{ paddingTop: 8 }}>
        {categories.map((c, i) => {
          const season = bestSeasonFor(c.id);
          return (
            <Reveal key={c.id} delay={i * 45}>
              <Link to={`/category/${c.id}`} className="d-catcard">
                <div className="d-catcard-ph">
                  <img src={asset(catImage[c.id])} alt={c.name} loading="lazy" />
                  <span className="d-card-tag">{arNum(countByCat(c.id))} منتج</span>
                  {season && <span className="d-card-tag d-sale" style={{ top: 'auto', bottom: 8 }}>خصم {arNum(season.discount)}٪</span>}
                </div>
                <div className="d-catcard-b">
                  <div className="d-catcard-n">{c.name}</div>
                  <div className="d-catcard-s">{c.note}</div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Page>
    <TabBar />
  </>
);

export default Categories;
