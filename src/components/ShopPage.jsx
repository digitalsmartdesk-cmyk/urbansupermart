import { useMemo } from 'react';
import { PRODUCTS, HOME_FAST_MOVERS, HOME_RISING_BRANDS, maxSetsFor, productById } from '../data/businessLogic.js';
import ProductCard from './ProductCard.jsx';

const SECTION_DEFS = {
  fast_mover: { num: '01', title: 'Fast Movers', sub: 'Everyday staples', rule: '#0d3f3a', ink: '#0d3f3a', tint: '#e5ebe4' },
  rising: { num: '02', title: 'Rising Brands', sub: 'New to your shelf', rule: '#e07a1f', ink: '#8a3f04', tint: '#f3e3cc' },
};

export default function ShopPage({ tab, onSelectTab, category, search, sort, cart, onOpenProduct, onAddSet }) {
  const allFast = useMemo(() => PRODUCTS.filter((p) => p.brandType === 'fast_mover'), []);
  const allRising = useMemo(() => PRODUCTS.filter((p) => p.brandType === 'rising'), []);

  const q = search.trim().toLowerCase();
  const filtering = !!q || category !== 'All';
  const effectiveTab = filtering && tab === 'home' ? 'all' : tab;

  const matches = (p) => (!q || (p.brand + ' ' + p.name).toLowerCase().includes(q)) && (category === 'All' || p.category === category);

  const sortList = (list) => {
    if (sort === 'asc') return list.slice().sort((a, b) => a.price - b.price);
    if (sort === 'desc') return list.slice().sort((a, b) => b.price - a.price);
    return list;
  };

  const pick = (homeIds, all, brandType) => {
    const base = effectiveTab === 'home' ? homeIds.map(productById).filter(Boolean) : all;
    return sortList(base.filter(matches));
  };

  const fastItems = pick(HOME_FAST_MOVERS, allFast, 'fast_mover');
  const risingItems = pick(HOME_RISING_BRANDS, allRising, 'rising');

  const showFast = effectiveTab !== 'r';
  const showRising = effectiveTab !== 'f';

  let sections = [];
  if (showFast) sections.push({ key: 'fast_mover', items: fastItems, ...SECTION_DEFS.fast_mover });
  if (showRising) sections.push({ key: 'rising', items: risingItems, ...SECTION_DEFS.rising });
  if (filtering) sections = sections.filter((s) => s.items.length > 0);

  const isEmpty = sections.every((s) => s.items.length === 0);
  const gridMin = sections.length === 1 ? 190 : 150;

  return (
    <main className={'shop-main ' + (sections.length > 1 ? 'shop-main--double' : 'shop-main--single')}>
      {sections.map((sec) => (
        <section className="section" key={sec.key}>
          <div className="section__head" style={{ borderTopColor: sec.rule }}>
            <div>
              <span className="section__eyebrow" style={{ color: sec.ink }}>
                N° {sec.num} — {sec.sub}
              </span>
              <h2 className="section__title">{sec.title}</h2>
            </div>
            {effectiveTab === 'home' && (
              <button type="button" className="section__more" style={{ color: sec.ink }} onClick={() => onSelectTab(sec.key === 'fast_mover' ? 'f' : 'r')}>
                View all {sec.key === 'fast_mover' ? allFast.length : allRising.length}
              </button>
            )}
          </div>
          <div className="grid" style={{ gridTemplateColumns: `repeat(auto-fit,minmax(min(${gridMin}px,100%),1fr))` }}>
            {sec.items.map((p) => {
              const qty = cart[p.id] || 0;
              const cap = maxSetsFor(p) * p.moq;
              return (
                <ProductCard
                  key={p.id}
                  product={p}
                  qty={qty}
                  cap={cap}
                  tint={sec.tint}
                  ink={sec.ink}
                  onOpen={() => onOpenProduct(p.id)}
                  onAdd={() => onAddSet(p.id)}
                />
              );
            })}
          </div>
        </section>
      ))}
      {isEmpty && <p className="empty-msg">{q ? `No products match "${search.trim()}".` : 'No products in this category.'}</p>}
    </main>
  );
}
