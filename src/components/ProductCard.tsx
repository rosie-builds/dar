import { Link } from 'react-router-dom';
import { arNum } from '../lib/format';
import type { Product } from '../data/products';
import { useStore } from '../store/StoreProvider';
import { pct, productImg } from '../lib/format';
import { bestSeasonFor } from '../data/seasons';
import { IcHeart, IcStar } from './Icons';
import { Price } from './Price';

export const ProductCard = ({ p, className = '' }: { p: Product; className?: string }) => {
  const { toggleFav, isFav } = useStore();
  const fav = isFav(p.id);
  const off = pct(p.price, p.old);
  const season = bestSeasonFor(p.cat);

  return (
    <Link to={`/product/${p.id}`} className={`d-card ${className}`} aria-label={p.name}>
      <div className="d-card-ph">
        <img src={productImg(p.img)} alt={p.name} loading="lazy" />
        {off > 0 ? (
          <span className="d-card-tag d-sale">خصم {arNum(off)}٪</span>
        ) : p.tag === 'جديد' ? (
          <span className="d-card-tag d-new">جديد</span>
        ) : season ? (
          <span className="d-card-tag">خصم الموسم {arNum(season.discount)}٪</span>
        ) : null}
        <button
          type="button"
          className={`d-card-fav ${fav ? 'on' : ''}`}
          aria-label={fav ? 'شيل من المفضلة' : 'ضيف للمفضلة'}
          aria-pressed={fav}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFav(p.id);
          }}
        >
          <IcHeart />
        </button>
      </div>
      <div className="d-card-nm">{p.name}</div>
      <div className="d-card-row">
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 5 }}>
          <Price value={p.price} />
          {p.old > p.price && <span className="d-old">{p.old.toLocaleString('en-US')}</span>}
        </span>
        <span className="d-rate">
          <IcStar />
          {arNum(p.rating)}
        </span>
      </div>
    </Link>
  );
};
