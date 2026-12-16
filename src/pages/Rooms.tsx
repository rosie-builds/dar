import { Link } from 'react-router-dom';
import { arNum } from '../lib/format';
import { Header, Page, TabBar } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { Price } from '../components/Price';
import { asset } from '../lib/format';
import { rooms, roomItems, roomTotal } from '../data/rooms';

const Rooms = () => (
  <>
    <Page>
      <Header title="تسوّق غرفة كاملة" sub={`${arNum(rooms.length)} غرف جاهزة`} back actions="cart" />
      <div style={{ padding: '6px 20px 4px' }} className="d-mini">
        كل غرفة فيها القطع اللي في الصورة بسعر واحد — وتقدر تشيل أي قطعة مش عايزها.
      </div>
      {rooms.map((r, i) => (
        <Reveal key={r.id} delay={i * 50}>
          <Link to={`/room/${r.id}`} className="d-banner" style={{ height: 148, marginTop: 12 }}>
            <img src={asset(r.image)} alt={r.name} loading="lazy" />
            <div className="d-banner-grad" />
            <div className="d-banner-txt">
              <b>{r.name}</b>
              <small>
                {arNum(roomItems(r).length)} قطع · {r.subtitle}
              </small>
              <span style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700 }}>
                من <Price value={roomTotal(r)} />
              </span>
            </div>
            <span className="d-banner-arrow">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </span>
          </Link>
        </Reveal>
      ))}
      <div style={{ height: 24 }} />
    </Page>
    <TabBar />
  </>
);

export default Rooms;
