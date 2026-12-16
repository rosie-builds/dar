import { Link } from 'react-router-dom';
import { Header, Page, TabBar } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { EmptyState } from '../components/EmptyState';
import { IcCart, IcHeart } from '../components/Icons';
import { getProduct } from '../data/products';
import { arNum } from '../lib/format';
import { useStore } from '../store/StoreProvider';

const Favorites = () => {
  const { favorites, add } = useStore();
  const items = favorites.map(getProduct).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Page>
        <Header title="المفضلة" sub={`${arNum(items.length)} منتج`} actions="cart" />
        {items.length === 0 ? (
          <EmptyState
            icon={<IcHeart />}
            title="مفيش حاجة في المفضلة لسه"
            text="دوس على القلب في أي منتج وهو هيتحفظ هنا، وتقدر ترجعله في أي وقت."
            cta="ابدأ تتفرج"
            to="/categories"
          />
        ) : (
          <>
            <div className="d-px" style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="d-fbtn"
                onClick={() => items.forEach((p) => add(p.id, 1))}
              >
                <IcCart /> ضيف الكل للسلة
              </button>
            </div>
            <div className="d-grid">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i, 8) * 35}>
                  <ProductCard p={p} />
                </Reveal>
              ))}
            </div>
            <div className="d-px">
              <Link to="/categories" className="d-sec-more">
                كمّل تسوق
              </Link>
            </div>
          </>
        )}
      </Page>
      <TabBar />
    </>
  );
};

export default Favorites;
