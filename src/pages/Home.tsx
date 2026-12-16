import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Page, TabBar, WhatsAppFab } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { Price } from '../components/Price';
import { IcArrowL, IcSpark, IcTag, IcTruck } from '../components/Icons';
import { arNum, asset } from '../lib/format';
import { categories, products } from '../data/products';
import { catImage, heroSlides } from '../data/images';
import { rooms, roomItems, roomTotal } from '../data/rooms';
import { activeSeasons, seasonCountdown } from '../data/seasons';

const Home = () => {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6000);
    return () => window.clearInterval(id);
  }, []);

  const hero = heroSlides[slide];
  const best = products.filter((p) => p.old > p.price).slice(0, 8);
  const fresh = products.filter((p) => p.tag === 'جديد').slice(0, 6);
  const season = activeSeasons()[0];

  return (
    <>
      <Page>
        <Header />

        <section className="d-hero" aria-label="عروض دار">
          <img key={hero.img} className="d-hero-img" src={asset(hero.img)} alt="" />
          <div className="d-hero-grad" />
          <div className="d-hero-body">
            <span className="d-eyebrow">{hero.eyebrow}</span>
            <h1>
              {hero.title[0]}
              <br />
              {hero.title[1]}
            </h1>
            <Link to={hero.to} className="d-hero-cta">
              {hero.cta}
              <IcArrowL />
            </Link>
          </div>
          <div className="d-hero-dots">
            {heroSlides.map((s, i) => (
              <i key={s.img} className={i === slide ? 'on' : ''} onClick={() => setSlide(i)} />
            ))}
          </div>
        </section>

        <nav className="d-cats" aria-label="الأقسام">
          {categories.map((c) => (
            <Link key={c.id} to={`/category/${c.id}`} className="d-cat">
              <span className="d-cat-ring">
                <img src={asset(catImage[c.id])} alt={c.name} loading="lazy" />
              </span>
              <span className="d-cat-name">{c.name}</span>
            </Link>
          ))}
        </nav>

        {season && (
          <Reveal>
            <Link to="/seasons" className="d-banner" style={{ marginTop: 16 }}>
              <img src={asset('imgs/pexels_photo_rug_carpet_living_room/7168071.jpg')} alt="" loading="lazy" />
              <div className="d-banner-grad" />
              <div className="d-banner-txt">
                <b>
                  {season.name} — خصم {arNum(season.discount)}٪
                </b>
                <small>{seasonCountdown(season)} · بيتحسب لوحده في السلة</small>
              </div>
              <span className="d-banner-arrow">
                <IcArrowL />
              </span>
            </Link>
          </Reveal>
        )}

        <div className="d-sec">
          <h2 className="d-sec-t">الأكثر مبيعاً</h2>
          <Link to="/category/salon" className="d-sec-more">
            كل المنتجات
            <IcArrowL />
          </Link>
        </div>
        <div className="d-rail">
          {best.map((p, i) => (
            <Reveal key={p.id} delay={i * 40}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>

        <div className="d-sec">
          <h2 className="d-sec-t">تسوّق غرفة كاملة</h2>
          <Link to="/rooms" className="d-sec-more">
            {arNum(rooms.length)} غرف
            <IcArrowL />
          </Link>
        </div>
        <div className="d-rail">
          {rooms.map((r, i) => (
            <Reveal key={r.id} delay={i * 50}>
              <Link to={`/room/${r.id}`} className="d-card" style={{ width: 200 }}>
                <div className="d-card-ph" style={{ height: 128 }}>
                  <img src={asset(r.image)} alt={r.name} loading="lazy" />
                  <span className="d-card-tag">{arNum(roomItems(r).length)} قطع</span>
                </div>
                <div className="d-card-nm" style={{ height: 'auto' }}>
                  {r.name}
                </div>
                <div className="d-card-row" style={{ justifyContent: 'flex-end' }}>
                  <span className="d-mini">من</span>
                  <Price value={roomTotal(r)} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Link to="/room/bed" className="d-banner" style={{ marginTop: 8, height: 96 }}>
            <img src={asset('imgs/pexels_photo_bedroom_bed_furniture/7027770.jpg')} alt="" loading="lazy" />
            <div className="d-banner-grad" />
            <div className="d-banner-txt">
              <b>غرفة نوم كاملة من 18,900 ج.م</b>
              <small>سرير + دولاب + تسريحة + كومودينو</small>
            </div>
            <span className="d-banner-arrow">
              <IcArrowL />
            </span>
          </Link>
        </Reveal>

        <div className="d-sec">
          <h2 className="d-sec-t">وصل حديثاً</h2>
          <Link to="/category/decor" className="d-sec-more">
            ديكور وإضاءة
            <IcArrowL />
          </Link>
        </div>
        <div className="d-grid">
          {fresh.map((p, i) => (
            <Reveal key={p.id} delay={i * 40}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>

        <div className="d-rows d-mt-2" style={{ margin: '0 20px' }}>
          <div className="d-row">
            <IcTruck />
            <span>
              توصيل <b>مجاني</b> للقاهرة والجيزة خلال {arNum('3–5')} أيام
            </span>
          </div>
          <div className="d-row">
            <IcSpark />
            <span>
              تركيب مجاني بواسطة <b>فريق دار</b>
            </span>
          </div>
          <div className="d-row">
            <IcTag />
            <span>
              استبدال خلال <b>{arNum(14)} يوم</b> لو مش عاجبك
            </span>
          </div>
        </div>

        <div style={{ height: 26 }} />
      </Page>
      <TabBar />
      <WhatsAppFab />
    </>
  );
};

export default Home;
