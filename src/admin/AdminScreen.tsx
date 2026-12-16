import { useCallback } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShadowPage } from './ShadowPage';
import { fontFaces } from './assets';
import dashHtml from './pages/admin-dash.html?raw';
import dashCss from './pages/admin-dash.css?raw';
import ordersHtml from './pages/admin-orders.html?raw';
import ordersCss from './pages/admin-orders.css?raw';
import seasonsHtml from './pages/admin-seasons.html?raw';
import seasonsCss from './pages/admin-seasons.css?raw';
import newHtml from './pages/admin-newproduct.html?raw';
import newCss from './pages/admin-newproduct.css?raw';
import trashHtml from './pages/admin-trash.html?raw';
import trashCss from './pages/admin-trash.css?raw';
import mobileHtml from './pages/admin-mobile.html?raw';
import mobileCss from './pages/admin-mobile.css?raw';

const pages = {
  dash: { html: dashHtml, css: dashCss },
  orders: { html: ordersHtml, css: ordersCss },
  seasons: { html: seasonsHtml, css: seasonsCss },
  new: { html: newHtml, css: newCss },
  trash: { html: trashHtml, css: trashCss },
  mobile: { html: mobileHtml, css: mobileCss },
} as const;

export type AdminPageKey = keyof typeof pages;

/** ترتيب السايدبار في التصميم الأصلي */
const navRoutes: (string | null)[] = [
  '/admin',
  '/admin/orders',
  '/admin/seasons',
  '/admin/new',
  null,
  '/admin/trash',
  null,
];

const tabs: { to: string; label: string }[] = [
  { to: '/admin', label: 'نظرة عامة' },
  { to: '/admin/orders', label: 'الأوردرات' },
  { to: '/admin/seasons', label: 'المواسم' },
  { to: '/admin/new', label: 'منتج جديد' },
  { to: '/admin/trash', label: 'المحذوفات' },
  { to: '/admin/mobile', label: 'موبايل' },
];

export const AdminScreen = ({ page }: { page: AdminPageKey }) => {
  const navigate = useNavigate();
  const onNav = useCallback(
    (i: number) => {
      const to = navRoutes[i];
      if (to) navigate(to);
    },
    [navigate],
  );

  return (
    <div style={{ background: '#f7f3ec', minHeight: '100dvh' }}>
      <div className="admin-bar">
        <div className="admin-bar-brand">
          <span className="admin-bar-mark">د</span>
          لوحة تحكم دار
        </div>
        <nav className="admin-bar-nav">
          {tabs.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.to === '/admin'}
              className={({ isActive }) => `admin-bar-tab ${isActive ? 'on' : ''}`}
            >
              {t.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="admin-bar-store">
          المتجر
        </Link>
      </div>
      <ShadowPage html={pages[page].html} css={pages[page].css} fontFaces={fontFaces} onNav={onNav} />
    </div>
  );
};
