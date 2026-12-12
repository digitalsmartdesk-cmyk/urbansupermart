import { formatINR, plural, maxSetsFor, nextTierMessage } from '../data/businessLogic.js';

function cartonsNote(l, cap) {
  if (l.moq > 1) return `Cartons of ${l.moq} · max ${maxSetsFor(l)} cartons`;
  return `Max ${cap} cartons`;
}

function Chip({ isRising }) {
  const bg = isRising ? '#fbe5cb' : '#dcece6';
  const dot = isRising ? '#c2570a' : '#0d3f3a';
  return (
    <span className="chip" style={{ background: bg }}>
      <span className="chip__dot" style={{ background: dot }} />
      {isRising ? 'Rising' : 'Fast Mover'}
    </span>
  );
}

export default function CartPage({ cartLines, summary, infoOpen, onToggleInfo, onInc, onDec, onRemove, onGoShop, onGoCheckout }) {
  if (cartLines.length === 0) {
    return (
      <section className="cart-page">
        <h1 className="page-title">Your order</h1>
        <div className="cart-empty">
          <span>Your cart is empty.</span>
          <button type="button" className="btn-primary" onClick={onGoShop}>
            Browse products
          </button>
        </div>
      </section>
    );
  }

  const pctLabel = summary.pct.toFixed(1) + '%';
  const tierLabel = summary.tier.pct.toFixed(1) + '%';
  const meterWidth = (Math.min(summary.pct, 50) / 50) * 100 + '%';

  return (
    <section className="cart-page">
      <h1 className="page-title">Your order</h1>
      <div className="cart-layout">
        <div className="cart-lines">
          {cartLines.map((l) => {
            const isRising = l.brandType === 'rising';
            const pad = l.imageFit === 'contain' ? '7%' : '0%';
            const blend = l.imageFit === 'contain' ? 'multiply' : 'normal';
            const tint = isRising ? '#f3e3cc' : '#e5ebe4';
            const cap = maxSetsFor(l) * l.moq;
            return (
              <div className="cart-line" key={l.id}>
                <div className="cart-line__thumb" style={{ background: tint }}>
                  <img src={l.image} alt="" style={{ objectFit: l.imageFit, mixBlendMode: blend, padding: pad }} />
                </div>
                <div className="cart-line__info">
                  <Chip isRising={isRising} />
                  <span className="cart-line__brand">{l.brand}</span>
                  <span className="cart-line__name">{l.name}</span>
                  <span className="cart-line__unit mono">
                    {formatINR(l.price) + '/' + l.unit} · {isRising ? `Sets of ${l.moq} · max ${cap}` : cartonsNote(l, cap)}
                  </span>
                </div>
                <div className="stepper">
                  <button type="button" className="stepper__btn" aria-label="Remove one set" disabled={l.qty <= l.moq} onClick={() => onDec(l.id)}>
                    −
                  </button>
                  <span className="stepper__value">{plural(l.qty, l.unit)}</span>
                  <button type="button" className="stepper__btn" aria-label="Add one set" disabled={l.qty >= cap} onClick={() => onInc(l.id)}>
                    +
                  </button>
                </div>
                <span className="cart-line__total mono">{formatINR(l.lineTotal)}</span>
                <button type="button" className="cart-line__remove" onClick={() => onRemove(l.id)}>
                  Remove
                </button>
              </div>
            );
          })}
        </div>
        <div className="cart-side">
          <div className="panel">
            <div className="meter-head">
              <span className="meter-head__label">Rising Brands share</span>
              <span className="meter-head__pct">{pctLabel}</span>
            </div>
            <div className="meter-track">
              <div className="meter-fill" style={{ width: meterWidth }} />
              <div className="meter-marker" style={{ left: '20%' }} />
              <div className="meter-marker" style={{ left: '40%' }} />
              <div className="meter-marker" style={{ left: '80%' }} />
            </div>
            <div className="meter-labels">
              <span style={{ left: '20%' }}>10%</span>
              <span style={{ left: '40%' }}>20%</span>
              <span style={{ left: '80%' }}>40%</span>
            </div>
            <div className="meter-next">{nextTierMessage(summary)}</div>
          </div>
          <div className="discount-card">
            <div className="discount-head">
              <span className="discount-head__label">Current discount</span>
              <button type="button" className="discount-info-btn" aria-label="Discount tiers" onClick={onToggleInfo}>
                i
              </button>
            </div>
            <div className="discount-value-row">
              <span className="discount-value">{tierLabel}</span>
              <span className="discount-sub">Rising Brands = {pctLabel} of order</span>
            </div>
            {infoOpen && (
              <div className="discount-tiers">
                <span className="discount-tiers__title">Cart discount tiers</span>
                <div className="tier-row">
                  <span>Under 10%</span>
                  <span>0%</span>
                </div>
                <div className="tier-row">
                  <span>10% – 19.9%</span>
                  <span>0.5%</span>
                </div>
                <div className="tier-row">
                  <span>20% – 39.9%</span>
                  <span>1.0%</span>
                </div>
                <div className="tier-row">
                  <span>40% and above</span>
                  <span>1.5%</span>
                </div>
              </div>
            )}
          </div>
          <div className="panel totals-card">
            <div className="totals-row">
              <span>Subtotal</span>
              <span className="mono">{formatINR(summary.subtotal)}</span>
            </div>
            <div className="totals-row totals-row--discount">
              <span>Discount</span>
              <span className="mono">−{formatINR(summary.discount)}</span>
            </div>
            <div className="hr" />
            <div className="totals-row totals-row--total">
              <span>Total</span>
              <span className="mono">{formatINR(summary.total)}</span>
            </div>
            <button type="button" className="btn-primary" style={{ marginTop: '8px', minHeight: '52px' }} onClick={onGoCheckout}>
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
