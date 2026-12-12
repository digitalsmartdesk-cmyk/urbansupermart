import { PRODUCTS } from '../data/businessLogic.js';

export default function Header({ search, onSearchChange, onGoShop, onGoCart, cartCount, tab, onSelectTab }) {
  const fastCount = PRODUCTS.filter((p) => p.brandType === 'fast_mover').length;
  const risingCount = PRODUCTS.filter((p) => p.brandType === 'rising').length;
  const TABS = [
    { key: 'home', label: 'Featured', count: 24 },
    { key: 'all', label: 'All', count: PRODUCTS.length },
    { key: 'f', label: 'Fast Movers', count: fastCount },
    { key: 'r', label: 'Rising Brands', count: risingCount },
  ];
  return (
    <>
      <div className="topbar">
        <label className="search-field">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search SKUs, brands"
            aria-label="Search SKUs, brands"
          />
        </label>
        <button type="button" className="cart-link" onClick={onGoCart}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4h2.5l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 8H6.2" />
            <circle cx="9.5" cy="19.5" r="1.3" />
            <circle cx="17" cy="19.5" r="1.3" />
          </svg>
          Cart <span className="cart-link__count">{cartCount}</span>
        </button>
      </div>
      <header className="masthead">
        <button type="button" className="masthead__logo-btn" onClick={onGoShop} aria-label="Urban SuperMart — home">
          <img src="/assets/logo.webp" alt="Urban SuperMart — Grocery Wholesaler" />
        </button>
      </header>
      <div className="divider" />
      <p className="banner">Rising Brands in your cart earn up to 1.5% off — from 10% of order value</p>
      <nav role="tablist" className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => onSelectTab(t.key)}
            className={'tab' + (tab === t.key ? ' tab--active' : '')}
          >
            {t.label}
            <span className="tab__count">{t.count}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
