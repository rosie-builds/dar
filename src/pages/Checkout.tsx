import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Page } from '../components/Layout';
import { EmptyState } from '../components/EmptyState';
import { IcBank, IcCart, IcCash, IcCheck, IcPhone, IcShield, IcTruck } from '../components/Icons';
import { arNum, num, productImg } from '../lib/format';
import { getProduct } from '../data/products';
import { site } from '../data/site';
import { useStore, savedAddress } from '../store/StoreProvider';

const payIcon = (id: string) => (id === 'cod' ? <IcCash /> : id === 'vodafone' ? <IcPhone /> : <IcBank />);

const nextDays = (n: number) => {
  const out: { iso: string; label: string }[] = [];
  for (let i = 1; i <= n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({
      iso: d.toISOString().slice(0, 10),
      label: arNum(d.toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })),
    });
  }
  return out;
};

const Checkout = () => {
  const { cart, totals, placeOrder } = useStore();
  const navigate = useNavigate();
  const saved = savedAddress();
  const [form, setForm] = useState({
    name: saved?.name ?? '',
    phone: saved?.phone ?? '',
    address: saved?.address ?? '',
    city: saved?.city ?? 'القاهرة',
  });
  const [payment, setPayment] = useState('cod');
  const days = useMemo(() => nextDays(2), []);
  const [slot, setSlot] = useState(days[0].label);
  const [touched, setTouched] = useState(false);

  const shipping = site.cities.find((c) => c.name === form.city)?.fee ?? 0;
  const total = totals.total + shipping;

  const errors = {
    name: form.name.trim().length < 3 ? 'اكتب الاسم بالكامل' : '',
    phone: !/^01[0-9]{9}$/.test(form.phone.trim()) ? 'رقم موبايل مصري 11 رقم يبدأ بـ 01' : '',
    address: form.address.trim().length < 8 ? 'اكتب العنوان بالتفصيل' : '',
  };
  const valid = !errors.name && !errors.phone && !errors.address;

  if (cart.length === 0) {
    return (
      <Page>
        <Header title="إتمام الشراء" back />
        <EmptyState icon={<IcCart />} title="مفيش حاجة تتشترى" text="السلة فاضية." cta="شوف المنتجات" to="/categories" />
      </Page>
    );
  }

  const submit = () => {
    setTouched(true);
    if (!valid) return;
    const order = placeOrder({
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city,
      payment: site.payments.find((p) => p.id === payment)?.label ?? 'عند الاستلام',
      slot,
    });
    navigate(`/order/${order.no}`);
  };

  return (
    <>
      <Page bar>
        <Header title="إتمام الشراء" sub={`${arNum(totals.count)} منتج`} back actions="none" />

        <div className="d-px">
          <div className="d-sum">
            <div className="d-sum-l" style={{ paddingTop: 0 }}>
              <span style={{ fontWeight: 700, color: 'var(--ink)' }}>عنوان التوصيل</span>
            </div>
            <div className="d-field">
              <label htmlFor="name">الاسم</label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="الاسم بالكامل"
                className={touched && errors.name ? 'd-err' : ''}
              />
              {touched && errors.name && <div className="d-hint">{errors.name}</div>}
            </div>
            <div className="d-two">
              <div className="d-field">
                <label htmlFor="phone">الموبايل</label>
                <input
                  id="phone"
                  value={form.phone}
                  inputMode="tel"
                  dir="ltr"
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^\d]/g, '') })}
                  placeholder="01xxxxxxxxx"
                  className={touched && errors.phone ? 'd-err' : ''}
                />
                {touched && errors.phone && <div className="d-hint">{errors.phone}</div>}
              </div>
              <div className="d-field">
                <label htmlFor="city">المحافظة</label>
                <select id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
                  {site.cities.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} {c.fee === 0 ? '— شحن مجاني' : `— ${c.fee.toLocaleString('en-US')} ج.م`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="d-field" style={{ marginBottom: 2 }}>
              <label htmlFor="addr">العنوان</label>
              <textarea
                id="addr"
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"
                className={touched && errors.address ? 'd-err' : ''}
              />
              {touched && errors.address && <div className="d-hint">{errors.address}</div>}
            </div>
          </div>

          <div className="d-label">طريقة الدفع</div>
          <div className="d-pay">
            {site.payments.map((pm) => (
              <button key={pm.id} type="button" className={`d-pm ${payment === pm.id ? 'on' : ''}`} onClick={() => setPayment(pm.id)}>
                <span className="d-pm-g">{payIcon(pm.id)}</span>
                {pm.label}
              </button>
            ))}
          </div>

          <div className="d-label">موعد التوصيل</div>
          <div className="d-slots">
            {days.map((d) => (
              <button key={d.iso} type="button" className={`d-slot ${slot === d.label ? 'on' : ''}`} onClick={() => setSlot(d.label)}>
                {d.label}
                <small>{arNum(10)} ص – {arNum(6)} م</small>
              </button>
            ))}
          </div>

          <div className="d-label">ملخص الطلب</div>
          <div className="d-sum" style={{ marginTop: 8 }}>
            {cart.map((l) => {
              const p = getProduct(l.id);
              if (!p) return null;
              return (
                <div key={l.id} className="d-sum-l">
                  <span className="d-card-sum">
                    <img src={productImg(p.img)} alt="" loading="lazy" />
                    <span style={{ color: 'var(--ink)' }}>
                      {p.name}
                      {l.qty > 1 && <span className="d-mini"> × {arNum(l.qty)}</span>}
                    </span>
                  </span>
                  <span>{num(p.price * l.qty)}</span>
                </div>
              );
            })}
            <div className="d-sum-l d-free">
              <span>الشحن والتركيب</span>
              <span>{shipping === 0 ? 'مجاني' : `${num(shipping)} ج.م`}</span>
            </div>
            {totals.seasonDiscount > 0 && totals.season && (
              <div className="d-sum-l d-off">
                <span>خصم {totals.season.name}</span>
                <span>− {num(totals.seasonDiscount)} ج.م</span>
              </div>
            )}
            {totals.couponDiscount > 0 && (
              <div className="d-sum-l d-off">
                <span>خصم الكود</span>
                <span>− {num(totals.couponDiscount)} ج.م</span>
              </div>
            )}
            <div className="d-sum-l d-total">
              <span>الإجمالي</span>
              <span>{num(total)} ج.م</span>
            </div>
          </div>

          <div className="d-note">
            <IcTruck />
            <span>
              هنكلّمك لتأكيد الميعاد قبل التوصيل. الدفع عند الاستلام متاح، وفودافون كاش وفوري بيتبعتلك رقم المحفظة بعد التأكيد.
            </span>
          </div>

          <div className="d-mt-3" style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
            <IcShield size={15} />
            <span className="d-mini">بياناتك بتتخزن على جهازك بس في النسخة دي.</span>
          </div>
          <Link to="/cart" className="d-mini d-link" style={{ display: 'block', textAlign: 'center', marginTop: 10 }}>
            رجوع للسلة
          </Link>
        </div>
      </Page>

      <div className="d-buybar">
        <button type="button" className="d-btn" onClick={submit} disabled={touched && !valid}>
          <IcCheck /> تأكيد الطلب • {num(total)} ج.م
        </button>
      </div>
    </>
  );
};

export default Checkout;
