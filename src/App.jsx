import { useMemo, useRef, useState } from 'react';
import { CATEGORIES, formatINR, maxSetsFor, productById, summariseCart } from './data/businessLogic.js';
import Header from './components/Header.jsx';
import CategoryBar from './components/CategoryBar.jsx';
import ShopPage from './components/ShopPage.jsx';
import ProductDetailPage from './components/ProductDetailPage.jsx';
import CartPage from './components/CartPage.jsx';
import CheckoutPage from './components/CheckoutPage.jsx';
import OrderPlacedPage from './components/OrderPlacedPage.jsx';
import Footer from './components/Footer.jsx';

const EMPTY_FORM = { name: '', contact: '', phone: '', address: '', gstin: '', notes: '' };

export default function App() {
  const [view, setView] = useState('shop');
  const [tab, setTab] = useState('home');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({}); // { [productId]: units }
  const [pid, setPid] = useState(null);
  const [sets, setSets] = useState(1);
  const [flash, setFlash] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [tried, setTried] = useState(false);
  const [order, setOrder] = useState(null);
  const flashTimer = useRef(null);

  function goShop() {
    setView('shop');
  }
  function goCart() {
    setView('cart');
    setInfoOpen(false);
  }
  function goCheckout() {
    setView('checkout');
    setTried(false);
  }
  function selectTab(t) {
    setTab(t);
    setView('shop');
  }
  function selectCategory(c) {
    setCategory(c);
    setView('shop');
  }
  function openProduct(id) {
    setPid(id);
    setSets(1);
    setFlash(false);
    setView('product');
  }
  function incSets() {
    const p = productById(pid);
    setSets((s) => Math.min(maxSetsFor(p), s + 1));
  }
  function decSets() {
    setSets((s) => Math.max(1, s - 1));
  }
  function addDetail() {
    const p = productById(pid);
    setCart((c) => ({ ...c, [p.id]: sets * p.moq }));
    setFlash(true);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(false), 1600);
  }
  function addSet(id) {
    setCart((c) => {
      const p = productById(id);
      const cur = c[id] || 0;
      const cap = maxSetsFor(p) * p.moq;
      return { ...c, [id]: Math.min(cap, cur + p.moq) };
    });
  }
  function decSet(id) {
    setCart((c) => {
      const p = productById(id);
      const cur = c[id] || p.moq;
      return { ...c, [id]: Math.max(p.moq, cur - p.moq) };
    });
  }
  function removeLine(id) {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  }
  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function placeOrder() {
    if (!form.name.trim() || !form.contact.trim() || !form.phone.trim() || !form.address.trim()) {
      setTried(true);
      return;
    }
    const m = summariseCart(cart);
    setOrder({
      no: 'USM-' + String(Date.now()).slice(-6),
      items: Object.keys(cart).length,
      total: formatINR(m.total),
      discount: m.tier.pct.toFixed(1) + '%',
      name: form.name.trim(),
    });
    setCart({});
    setForm(EMPTY_FORM);
    setView('done');
  }

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const p = productById(id);
        if (!p) return null;
        return { ...p, qty, lineTotal: p.price * qty };
      })
      .filter(Boolean);
  }, [cart]);

  const summary = useMemo(() => summariseCart(cart), [cart]);
  const cartCount = Object.keys(cart).length;
  const currentProduct = pid ? productById(pid) : null;

  return (
    <div className="app">
      <Header search={search} onSearchChange={setSearch} onGoShop={goShop} onGoCart={goCart} cartCount={cartCount} tab={tab} onSelectTab={selectTab} />

      {view === 'shop' && (
        <>
          <CategoryBar categories={CATEGORIES} active={category} onSelect={selectCategory} sort={sort} onSort={setSort} />
          <ShopPage
            tab={tab}
            onSelectTab={selectTab}
            category={category}
            search={search}
            sort={sort}
            cart={cart}
            onOpenProduct={openProduct}
            onAddSet={addSet}
          />
        </>
      )}

      {view === 'product' && currentProduct && (
        <ProductDetailPage
          key={currentProduct.id}
          product={currentProduct}
          sets={sets}
          onIncSets={incSets}
          onDecSets={decSets}
          flash={flash}
          inCart={!!cart[currentProduct.id]}
          cartSummary={summary}
          onAddDetail={addDetail}
          onGoShop={goShop}
          onGoCart={goCart}
          onSeeRising={() => selectTab('r')}
        />
      )}

      {view === 'cart' && (
        <CartPage
          cartLines={cartLines}
          summary={summary}
          infoOpen={infoOpen}
          onToggleInfo={() => setInfoOpen((v) => !v)}
          onInc={addSet}
          onDec={decSet}
          onRemove={removeLine}
          onGoShop={goShop}
          onGoCheckout={goCheckout}
        />
      )}

      {view === 'checkout' && (
        <CheckoutPage
          form={form}
          onFieldChange={setField}
          tried={tried}
          cartLines={cartLines}
          summary={summary}
          onPlaceOrder={placeOrder}
          onBackToCart={goCart}
        />
      )}

      {view === 'done' && order && <OrderPlacedPage order={order} onGoShop={goShop} />}

      <Footer />
    </div>
  );
}
