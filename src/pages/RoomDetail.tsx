import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Header, Page } from '../components/Layout';
import { EmptyState } from '../components/EmptyState';
import { Price } from '../components/Price';
import { IcCheck, IcClock, IcGrid, IcPlus, IcTools } from '../components/Icons';
import { arNum, asset, num, productImg } from '../lib/format';
import { rooms, roomItems, roomTotal } from '../data/rooms';
import { useStore } from '../store/StoreProvider';

const RoomDetail = () => {
  const { id } = useParams<{ id: string }>();
  const room = rooms.find((r) => r.id === id);
  const { add, toast } = useStore();
  const [active, setActive] = useState<string | null>(null);

  if (!room) {
    return (
      <Page>
        <Header back />
        <EmptyState icon={<IcGrid />} title="الغرفة مش موجودة" text="شوف باقي الغرف." cta="كل الغرف" to="/rooms" />
      </Page>
    );
  }

  const items = roomItems(room);
  const total = roomTotal(room);

  return (
    <>
      <Page bar>
        <Header title={room.name} sub={`${arNum(items.length)} قطع`} back fav actions="cart" />
        <div className="d-room">
          <img src={asset(room.image)} alt={room.name} />
          {items.map((x, i) => (
            <button
              key={x.product.id}
              type="button"
              className={`d-hot ${active === x.product.id ? 'on' : ''}`}
              style={{ top: `${x.hotspot.top}%`, right: `${x.hotspot.right}%` }}
              onClick={() => setActive(active === x.product.id ? null : x.product.id)}
              aria-label={x.product.name}
            >
              {arNum(i + 1)}
            </button>
          ))}
        </div>

        <div className="d-sec" style={{ paddingBottom: 4 }}>
          <h2 className="d-sec-t">كل حاجة في الصورة</h2>
          <span className="d-sec-more">دوس على الرقم</span>
        </div>

        <div className="d-rlist">
          {items.map((x) => (
            <div
              key={x.product.id}
              className="d-rl"
              style={active === x.product.id ? { boxShadow: 'var(--ring), var(--sh-1)' } : undefined}
            >
              <img src={productImg(x.product.img)} alt="" loading="lazy" />
              <div className="d-rl-t">
                {x.product.name}
                <div style={{ marginTop: 3 }}>
                  <Price value={x.product.price} />
                </div>
              </div>
              <button type="button" className="d-add" aria-label={`ضيف ${x.product.name}`} onClick={() => add(x.product.id, 1)}>
                <IcPlus />
              </button>
            </div>
          ))}
        </div>

        <div className="d-rows" style={{ margin: '12px 20px 0' }}>
          <div className="d-row">
            <IcTools />
            <span>
              السعر شامل <b>التركيب والتوصيل</b> لكل القطع
            </span>
          </div>
          <div className="d-row">
            <IcClock />
            <span>
              التوصيل خلال <b>{arNum('5–7')} أيام</b> عمل
            </span>
          </div>
          <div className="d-row">
            <IcCheck />
            <span>تقدر تشيل أي قطعة مش عايزها من السلة</span>
          </div>
        </div>
        <div style={{ height: 20 }} />
      </Page>

      <div className="d-buybar">
        <button
          type="button"
          className="d-btn"
          onClick={() => {
            items.forEach((x) => add(x.product.id, 1));
            toast(`اتضافت ${room.name} كاملة للسلة`);
          }}
        >
          أضف الغرفة كاملة • {num(total)} ج.م
        </button>
      </div>
    </>
  );
};

export default RoomDetail;
