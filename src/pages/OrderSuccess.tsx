import { Link, useParams } from 'react-router-dom';
import { Header, Page } from '../components/Layout';
import { EmptyState } from '../components/EmptyState';
import { IcArrowL, IcBag, IcCheck, IcClock, IcPin, IcTruck } from '../components/Icons';
import { arNum, num, productImg } from '../lib/format';
import { useStore } from '../store/StoreProvider';

const OrderSuccess = () => {
  const { no } = useParams<{ no: string }>();
  const { orders } = useStore();
  const order = orders.find((o) => o.no === no);

  if (!order) {
    return (
      <Page>
        <Header title="تم الطلب" back />
        <EmptyState icon={<IcBag />} title="الأوردر مش موجود" text="يمكن اللينك قديم." cta="رجوع للرئيسية" to="/" />
      </Page>
    );
  }

  return (
    <>
      <Page>
        <Header title="تم الطلب" actions="none" />
        <div className="d-success">
          <div className="d-success-ic">
            <IcCheck />
          </div>
          <h1>طلبك وصلنا يا {order.name.split(' ')[0]}</h1>
          <p>
            هنتواصل معاك على {order.phone} لتأكيد الميعاد.
            <br />
            الدفع: {order.payment}
          </p>
          <div className="d-order-no">رقم الطلب: {order.no}</div>
        </div>

        <div className="d-px">
          <div className="d-sum">
            <div className="d-sum-l" style={{ alignItems: 'flex-start' }}>
              <span style={{ display: 'inline-flex', gap: 7, alignItems: 'center', color: 'var(--ink)', fontWeight: 700 }}>
                <IcPin size={15} /> التوصيل
              </span>
              <span className="d-mini" style={{ textAlign: 'start', maxWidth: 190 }}>
                {order.city} — {order.address}
              </span>
            </div>
            <div className="d-sum-l">
              <span style={{ display: 'inline-flex', gap: 7, alignItems: 'center' }}>
                <IcClock size={15} /> الميعاد
              </span>
              <span>{order.slot}</span>
            </div>
            <div className="d-sum-l">
              <span style={{ display: 'inline-flex', gap: 7, alignItems: 'center' }}>
                <IcTruck size={15} /> الشحن
              </span>
              <span>{order.shipping === 0 ? 'مجاني' : `${num(order.shipping)} ج.م`}</span>
            </div>
            {order.items.map((it) => (
              <div key={it.id} className="d-sum-l">
                <span className="d-card-sum">
                  <img src={productImg(it.img)} alt="" />
                  <span style={{ color: 'var(--ink)' }}>
                    {it.name}
                    {it.qty > 1 && <span className="d-mini"> × {arNum(it.qty)}</span>}
                  </span>
                </span>
                <span>{num(it.price * it.qty)}</span>
              </div>
            ))}
            <div className="d-sum-l d-total">
              <span>الإجمالي</span>
              <span>{num(order.total)} ج.م</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 9, marginTop: 14 }}>
            <Link to="/account" className="d-btn d-btn-ghost">
              طلباتي
            </Link>
            <Link to="/" className="d-btn">
              كمّل تسوق <IcArrowL />
            </Link>
          </div>
        </div>
      </Page>
    </>
  );
};

export default OrderSuccess;
