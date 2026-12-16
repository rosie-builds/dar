import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreProvider';
import { site, waLink } from '../data/site';
import { arNum } from '../lib/format';
import { IcArrowR, IcCart, IcCheck, IcGrid, IcHeart, IcHome, IcSearch, IcUser, IcWhatsApp } from './Icons';

/** هيدر المتجر — نفس ترتيب التصميم الأصلي مع ظل ناعم عند السكرول */
export const Header = ({
  title,
  sub,
  back,
  actions = 'both',
  center = false,
  fav = false,
}: {
  title?: string;
  sub?: string;
  back?: boolean;
  actions?: 'both' | 'search' | 'cart' | 'fav' | 'none';
  center?: boolean;
  fav?: boolean;
}) => {
  const { cartCount } = useStore();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`d-header ${scrolled ? 'd-scrolled' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: center ? 1 : undefined }}>
        {back && (
          <button type="button" className="d-icobtn" aria-label="رجوع" onClick={() => navigate(-1)}>
            <IcArrowR />
          </button>
        )}
        {title ? (
          <div className="d-brand" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}>
            <span className="d-brand-mark" style={{ fontSize: 19 }}>
              {title}
            </span>
            {sub && <span className="d-brand-sub">{sub}</span>}
          </div>
        ) : (
          <Link to="/" className="d-brand" aria-label="دار — الرئيسية">
            <span className="d-brand-mark">دار</span>
            <span className="d-brand-sub">{site.tagline}</span>
          </Link>
        )}
      </div>
      <div className="d-hactions">
        {fav && (
          <Link to="/favorites" className="d-icobtn" aria-label="المفضلة">
            <IcHeart />
          </Link>
        )}
        {actions === 'fav' ? (
          <Link to="/favorites" className="d-icobtn" aria-label="المفضلة">
            <IcHeart />
          </Link>
        ) : (
          <>
            {(actions === 'both' || actions === 'search') && (
              <Link to="/search" className="d-icobtn" aria-label="بحث">
                <IcSearch />
              </Link>
            )}
            {(actions === 'both' || actions === 'cart') && (
              <Link to="/cart" className="d-icobtn" aria-label="السلة">
                <IcCart />
                {cartCount > 0 && <span className="d-badge">{arNum(cartCount)}</span>}
              </Link>
            )}
          </>
        )}
      </div>
    </header>
  );
};

const tabs = [
  { to: '/', label: 'الرئيسية', icon: IcHome, end: true },
  { to: '/categories', label: 'الأقسام', icon: IcGrid },
  { to: '/search', label: 'بحث', icon: IcSearch },
  { to: '/favorites', label: 'المفضلة', icon: IcHeart },
  { to: '/account', label: 'حسابي', icon: IcUser },
];

export const TabBar = () => (
  <nav className="d-tabbar" aria-label="تنقّل">
    {tabs.map((t) => (
      <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => `d-tab ${isActive ? 'on' : ''}`}>
        {({ isActive }) => (
          <>
            <t.icon />
            <span>{t.label}</span>
            {isActive && <span className="d-tab-dot" />}
          </>
        )}
      </NavLink>
    ))}
  </nav>
);

export const Toast = () => {
  const { toastMsg } = useStore();
  if (!toastMsg) return null;
  return (
    <div className="d-toast" role="status">
      <IcCheck />
      {toastMsg}
    </div>
  );
};

export const WhatsAppFab = () => {
  const { toast } = useStore();
  const href = waLink('مرحبًا دار، عايز أستفسر عن منتج');
  return (
    <button
      type="button"
      className="d-fab"
      aria-label="كلّمنا على واتساب"
      onClick={() => {
        if (href) window.open(href, '_blank', 'noopener');
        else toast('ضيف رقم واتساب المتجر في src/data/site.ts');
      }}
    >
      <IcWhatsApp />
    </button>
  );
};

export const Page = ({ children, bar = false }: { children: ReactNode; bar?: boolean }) => (
  <div className={`d-page ${bar ? 'd-page--bar' : ''}`}>{children}</div>
);
