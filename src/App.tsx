import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Categories from './pages/Categories';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Rooms from './pages/Rooms';
import RoomDetail from './pages/RoomDetail';
import Favorites from './pages/Favorites';
import Search from './pages/Search';
import Account from './pages/Account';
import Seasons from './pages/Seasons';
import NotFound from './pages/NotFound';
import { AdminScreen } from './admin/AdminScreen';
import { Toast } from './components/Layout';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

/** المتجر — جوه إطار الموبايل */
const StoreShell = () => (
  <div className="d-shell">
    <div className="d-app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:cat" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:no" element={<OrderSuccess />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/room/:id" element={<RoomDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/search" element={<Search />} />
        <Route path="/account" element={<Account />} />
        <Route path="/seasons" element={<Seasons />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
    <a href="#/admin" className="d-adminlink">لوحة التحكم ↗</a>
  </div>
);

const App = () => (
  <>
    <ScrollToTop />
    <Routes>
      {/* لوحة التحكم بره إطار الموبايل — مقاس ديسكتوب زي التصميم */}
      <Route path="/admin" element={<AdminScreen page="dash" />} />
      <Route path="/admin/orders" element={<AdminScreen page="orders" />} />
      <Route path="/admin/seasons" element={<AdminScreen page="seasons" />} />
      <Route path="/admin/new" element={<AdminScreen page="new" />} />
      <Route path="/admin/trash" element={<AdminScreen page="trash" />} />
      <Route path="/admin/mobile" element={<AdminScreen page="mobile" />} />
      <Route path="*" element={<StoreShell />} />
    </Routes>
    <Toast />
  </>
);

export default App;
