import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Page, TabBar } from '../components/Layout';
import { EmptyState } from '../components/EmptyState';
import { Price } from '../components/Price';
import { IcBank, IcCart, IcCash, IcMinus, IcPhone, IcPlus, IcShield, IcTag, IcTruck, IcX } from '../components/Icons';
import { arNum, itemsLabel, num, productImg } from '../lib/format';
import { getProduct } from '../data/products';
import { categories } from '../data/products';
import { site } from '../data/site';
import { useStore } from '../store/StoreProvider';

const payIcon = (id: string) => (id === 'cod' ? <IcCash /> : id === 'vodafone' ? <IcPhone /> : <IcBank />);

const Cart = () => {
  const { cart, setQty, remove, totals, coupon, applyCoupon, removeCoupon, couponError } = useStore();
  const [code, setCode] = useState('');
  const [payment, setPayment] = useState('cod');
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <>
        <Page>
          <Header title="سلة المشتريات" back actions="none" />
          <EmptyState
            icon={<IcCart />}
            title="السلة فاضية"
            text="ابدأ من الأكثر مبيعاً أو اتفرج على غرفة كاملة وتحطها كلها في السلة مرة واحدة."
            cta="اتفرج على المنتجات"
            to="/categories"
          />
        </Page>
        <TabBar />
      </>
    );
  }

  return (
    <>
      <Page bar>
        <Header title="سلة المشتريات" sub={itemsLabel(totals.count)} back actions="none" />

        <div className="d-px">
          {cart.map((l) => {
            const p = getProduct(l.id);
            if (!p) return null;
            const cat = categories.find((c) => c.id === p.cat);
            return (
              <div key={l.id} className="d-cartitem">
                <Link to={`/product/${p.id}`}>
                  <img src={productImg(p.img)} alt={p.name} loading="lazy" />
                </Link>
                <div className="d-cartitem-i">
                  <div>
                    <Link to={`/product/${p.id}`} className="d-cartitem-n" style={{ display: 'block' }}>
                      {p.name}
                    </Link>
                    <div className="d-cartitem-m">
                      {cat?.name} • تركيب مجاني
                    </div>
                  </div>
                  <div className="d-cartitem-foot">
                    <div className="d-qty" dir="ltr">
                      <button type="button" aria-label="أقل" onClick={() => setQty(l.id, l.qty - 1)}>
                        <IcMinus size={12} />
                      </button>
                      {arNum(l.qty)}
                      <button type="button" aria-label="أكتر" onClick={() => setQty(l.id, l.qty + 1)}>
                        <IcPlus size={12} />
                      </button>
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <Price value={p.price * l.qty} />
                      <button type="button" aria-label="شيل من السلة" onClick={() => remove(l.id)} style={{ color: 'var(--muted)' }}>
                        <IcX size={14} />
                      </button>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {coupon ? (
            <div className="d-coupon">
              <div className="d-coupon input" style={{ flex: 1, height: 44, borderRadius: 13, border: '1px dashed #cfc7b8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', background: 'rgba(255,255,255,.7)', fontSize: 11.5 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: 'var(--accent)', fontWeight: 700 }}>
                  <IcTag /> {coupon} — خصم {arNum(site.coupon.percent)}٪
                </span>
                <button type="button" onClick={removeCoupon} style={{ color: 'var(--muted)' }} aria-label="شيل الكود">
                  <IcX size={14} />
                </button>
              </div>
            </div>
          ) : (
            <>
              <form
                className="d-coupon"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (applyCoupon(code)) setCode('');
                }}
              >
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={`كود الخصم (${site.coupon.code})`}
                  aria-label="كود الخصم"
                />
                <button type="submit" className="d-coupon-b" disabled={!code.trim()}>
                  تطبيق
                </button>
              </form>
              {couponError && <div className="d-hint" style={{ marginTop: -8, marginBottom: 10, fontSize: 10, color: 'var(--clay)' }}>{couponError}</div>}
            </>
          )}

          <div className="d-sum">
            <div className="d-sum-l">
              <span>المجموع الفرعي</span>
              <span>{num(totals.subtotal)} ج.م</span>
            </div>
            <div className="d-sum-l d-free">
              <span>الشحن</span>
              <span>مجاني</span>
            </div>
            <div className="d-sum-l d-free">
              <span>التركيب</span>
              <span>مجاني</span>
            </div>
            {totals.seasonDiscount > 0 && totals.season && (
              <div className="d-sum-l d-off">
                <span>
                  خصم {totals.season.name} ({arNum(totals.season.discount)}٪)
                </span>
                <span>− {num(totals.seasonDiscount)} ج.م</span>
              </div>
            )}
            {totals.couponDiscount > 0 && (
              <div className="d-sum-l d-off">
                <span>خصم كود {coupon}</span>
                <span>− {num(totals.couponDiscount)} ج.م</span>
              </div>
            )}
            <div className="d-sum-l d-total">
              <span>الإجمالي</span>
              <span>{num(totals.total)} ج.م</span>
            </div>
          </div>

          <div className="d-label">طريقة الدفع</div>
          <div className="d-pay">
            {site.payments.map((pm) => (
              <button
                key={pm.id}
                type="button"
                className={`d-pm ${payment === pm.id ? 'on' : ''}`}
                onClick={() => setPayment(pm.id)}
              >
                <span className="d-pm-g">{payIcon(pm.id)}</span>
                {pm.label}
              </button>
            ))}
          </div>

          <div className="d-rows" style={{ marginTop: 12 }}>
            <div className="d-row">
              <IcTruck />
              <span>
                التوصيل والتركيب <b>مجاني</b> للقاهرة والجيزة
              </span>
            </div>
            <div className="d-row">
              <IcShield />
              <span>الدفع آمن، وتقدر ترجّع خلال {arNum(14)} يوم</span>
            </div>
          </div>
        </div>
      </Page>

      <div className="d-buybar">
        <button type="button" className="d-btn" onClick={() => navigate('/checkout')}>
          إتمام الشراء • {num(totals.total)} ج.م
        </button>
      </div>
    </>
  );
};

export default Cart;
