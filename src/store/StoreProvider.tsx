import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { getProduct, products, type Product } from '../data/products';
import { bestSeasonFor, type Season } from '../data/seasons';
import { orderNo, pct } from '../lib/format';
import { site } from '../data/site';

export interface CartLine {
  id: string;
  qty: number;
  color: string;
}

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
  img: string;
}

export interface Order {
  no: string;
  at: string;
  items: OrderItem[];
  subtotal: number;
  seasonDiscount: number;
  couponDiscount: number;
  shipping: number;
  total: number;
  name: string;
  phone: string;
  address: string;
  city: string;
  payment: string;
  slot: string;
}

export interface Totals {
  subtotal: number;
  seasonDiscount: number;
  season: Season | null;
  couponDiscount: number;
  shipping: number;
  total: number;
  count: number;
}

interface StoreValue {
  cart: CartLine[];
  favorites: string[];
  orders: Order[];
  coupon: string | null;
  couponError: string | null;
  totals: Totals;
  cartCount: number;
  add: (id: string, qty?: number, color?: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clearCart: () => void;
  toggleFav: (id: string) => void;
  isFav: (id: string) => boolean;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  placeOrder: (details: Omit<Order, 'no' | 'at' | 'items' | 'subtotal' | 'seasonDiscount' | 'couponDiscount' | 'shipping' | 'total'>) => Order;
  shippingFor: (city: string) => number;
  toast: (msg: string) => void;
  toastMsg: string | null;
}

const Ctx = createContext<StoreValue | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* وضع التصفح الخاص: بنكمل من غير حفظ */
  }
};

const K = {
  cart: 'dar:cart',
  fav: 'dar:favorites',
  orders: 'dar:orders',
  coupon: 'dar:coupon',
  address: 'dar:address',
};

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartLine[]>(() => read<CartLine[]>(K.cart, []));
  const [favorites, setFavorites] = useState<string[]>(() => read<string[]>(K.fav, []));
  const [orders, setOrders] = useState<Order[]>(() => read<Order[]>(K.orders, []));
  const [coupon, setCoupon] = useState<string | null>(() => read<string | null>(K.coupon, null));
  const [couponError, setCouponError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => write(K.cart, cart), [cart]);
  useEffect(() => write(K.fav, favorites), [favorites]);
  useEffect(() => write(K.orders, orders), [orders]);
  useEffect(() => write(K.coupon, coupon), [coupon]);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const add = useCallback(
    (id: string, qty = 1, color?: string) => {
      const p = getProduct(id);
      if (!p) return;
      setCart((prev) => {
        const line = prev.find((l) => l.id === id);
        if (line) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
        return [...prev, { id, qty, color: color ?? p.colors[0] }];
      });
      toast(`اتضاف للسلة: ${p.name.slice(0, 26)}`);
    },
    [toast],
  );

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, qty) } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => setCart((prev) => prev.filter((l) => l.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleFav = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const on = prev.includes(id);
        toast(on ? 'اتشال من المفضلة' : 'اتضاف للمفضلة');
        return on ? prev.filter((f) => f !== id) : [...prev, id];
      });
    },
    [toast],
  );

  const isFav = useCallback((id: string) => favorites.includes(id), [favorites]);

  const shippingFor = useCallback((city: string) => {
    const c = site.cities.find((x) => x.name === city);
    return c ? c.fee : 0;
  }, []);

  const totals = useMemo<Totals>(() => {
    const lines = cart
      .map((l) => ({ line: l, product: getProduct(l.id) }))
      .filter((x): x is { line: CartLine; product: Product } => Boolean(x.product));
    const subtotal = lines.reduce((s, x) => s + x.product.price * x.line.qty, 0);
    let seasonDiscount = 0;
    let bestSeason: Season | null = null;
    for (const x of lines) {
      const season = bestSeasonFor(x.product.cat);
      if (!season) continue;
      seasonDiscount += Math.round((x.product.price * x.line.qty * season.discount) / 100);
      if (!bestSeason || season.discount > bestSeason.discount) bestSeason = season;
    }
    const afterSeason = subtotal - seasonDiscount;
    const couponDiscount =
      coupon && coupon.toUpperCase() === site.coupon.code ? Math.round((afterSeason * site.coupon.percent) / 100) : 0;
    return {
      subtotal,
      seasonDiscount,
      season: bestSeason,
      couponDiscount,
      shipping: 0,
      total: afterSeason - couponDiscount,
      count: cart.reduce((s, l) => s + l.qty, 0),
    };
  }, [cart, coupon]);

  const applyCoupon = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase();
      if (!clean) return false;
      if (clean === site.coupon.code) {
        setCoupon(clean);
        setCouponError(null);
        toast(`كود ${clean} اتطبّق — خصم ${site.coupon.percent}%`);
        return true;
      }
      setCouponError('الكود مش صح');
      return false;
    },
    [toast],
  );

  const removeCoupon = useCallback(() => {
    setCoupon(null);
    setCouponError(null);
  }, []);

  const placeOrder = useCallback<StoreValue['placeOrder']>(
    (details) => {
      const shipping = shippingFor(details.city);
      const order: Order = {
        ...details,
        no: orderNo(),
        at: new Date().toISOString(),
        items: cart
          .map((l) => {
            const p = getProduct(l.id);
            return p ? { id: p.id, name: p.name, qty: l.qty, price: p.price, img: p.img } : null;
          })
          .filter((x): x is OrderItem => Boolean(x)),
        subtotal: totals.subtotal,
        seasonDiscount: totals.seasonDiscount,
        couponDiscount: totals.couponDiscount,
        shipping,
        total: totals.total + shipping,
      };
      setOrders((prev) => [order, ...prev]);
      write(K.address, { name: details.name, phone: details.phone, address: details.address, city: details.city });
      setCart([]);
      setCoupon(null);
      return order;
    },
    [cart, totals, shippingFor],
  );

  const value: StoreValue = {
    cart,
    favorites,
    orders,
    coupon,
    couponError,
    totals,
    cartCount: totals.count,
    add,
    setQty,
    remove,
    clearCart,
    toggleFav,
    isFav,
    applyCoupon,
    removeCoupon,
    placeOrder,
    shippingFor,
    toast,
    toastMsg,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useStore = (): StoreValue => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore لازم يكون جوه StoreProvider');
  return ctx;
};

export const savedAddress = () =>
  read<{ name: string; phone: string; address: string; city: string } | null>(K.address, null);

export const allProducts = products;
export { pct };
