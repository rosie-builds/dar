import { Link } from 'react-router-dom';
import { Header, Page, TabBar } from '../components/Layout';
import { EmptyState } from '../components/EmptyState';
import { IcArrowL, IcBag, IcHeart, IcPin, IcSearch, IcTag, IcUser, IcWhatsApp } from '../components/Icons';
import { arNum, num, productImg } from '../lib/format';
import { useStore, savedAddress } from '../store/StoreProvider';
import { site, waLink } from '../data/site';

const Account = () => {
  const { orders, favorites, toast } = useStore();
  const addr = savedAddress();
  const href = waLink('مرحبًا دار، محتاج مساعدة');

  return (
    <>
      <Page>
        <Header title="حسابي" actions="search" />

        <div className="d-profile">
          <div className="d-avatar">
            <IcUser size={24} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="d-profile-n">{addr?.name || 'أهلًا بيك في دار'}</div>
            <div className="d-profile-s">
              {addr ? `${addr.phone} · ${addr.city}` : 'سجّل عنوانك أول طلب وهيتم حفظه هنا'}
            </div>
          </div>
        </div>

        <div className="d-sec">
          <h2 className="d-sec-t">طلباتي</h2>
          <span className="d-sec-more">{arNum(orders.length)} طلب</span>
        </div>

        {orders.length === 0 ? (
          <EmptyState
            icon={<IcBag />}
            title="مفيش طلبات لسه"
            text="أول ما تعمل طلب هيظهر هنا مع رقمه وحالته."
            cta="اتفرج على المنتجات"
            to="/categories"
          />
        ) : (
          <div className="d-px">
            {orders.slice(0, 3).map((o) => (
              <Link key={o.no} to={`/order/${o.no}`} className="d-sum" style={{ display: 'block', marginBottom: 10 }}>
                <div className="d-row-between">
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{o.no}</span>
                  <span className="d-pill on">اتأكد</span>
                </div>
                <div className="d-row-between" style={{ marginTop: 8 }}>
                  <span className="d-card-sum">
                    <img src={productImg(o.items[0]?.img ?? '')} alt="" />
                    <span className="d-mini">
                      {o.items[0]?.name?.slice(0, 28)}
                      {o.items.length > 1 && ` +${o.items.length - 1}`}
                    </span>
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{num(o.total)} ج.م</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="d-menu">
          <Link to="/favorites" className="d-menu-i">
            <IcHeart />
            المفضلة
            <span className="d-menu-v">{arNum(favorites.length)} منتج</span>
          </Link>
          <Link to="/seasons" className="d-menu-i">
            <IcTag />
            المواسم والخصومات
            <span className="d-menu-ar">
              <IcArrowL size={14} />
            </span>
          </Link>
          <div className="d-menu-i">
            <IcPin />
            عنوان التوصيل
            <span className="d-menu-v">{addr ? `${addr.city}` : 'لسه مش مسجّل'}</span>
          </div>
          <button
            type="button"
            className="d-menu-i"
            onClick={() => {
              if (href) window.open(href, '_blank', 'noopener');
              else toast('ضيف رقم واتساب المتجر في src/data/site.ts');
            }}
          >
            <IcWhatsApp />
            كلّمنا على واتساب
            <span className="d-menu-ar">
              <IcArrowL size={14} />
            </span>
          </button>
          <Link to="/admin" className="d-menu-i">
            <IcSearch />
            لوحة تحكم المتجر
            <span className="d-menu-v">للمالك</span>
          </Link>
        </div>

        <div className="d-note" style={{ margin: '14px 20px 0' }}>
          <IcTag />
          <span>
            {site.fullName} — توصيل وتركيب مجاني في {site.freeShippingCities.join(' و')}، واستبدال خلال {arNum(14)} يوم.
          </span>
        </div>
        <div style={{ height: 24 }} />
      </Page>
      <TabBar />
    </>
  );
};

export default Account;
