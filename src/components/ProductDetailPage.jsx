import { formatINR, plural, maxSetsFor } from '../data/businessLogic.js';

export default function ProductDetailPage({
  product,
  sets,
  onIncSets,
  onDecSets,
  flash,
  inCart,
  cartSummary,
  onAddDetail,
  onGoShop,
  onGoCart,
  onSeeRising,
}) {
  const isRising = product.brandType === 'rising';
  const tint = isRising ? '#f3e3cc' : '#e5ebe4';
  const ink = isRising ? '#8a3f04' : '#0d3f3a';
  const pad = product.imageFit === 'contain' ? '7%' : '0%';
  const blend = product.imageFit === 'contain' ? 'multiply' : 'normal';
  const mx = maxSetsFor(product);
  const units = sets * product.moq;

  const nudge = isRising
    ? `Counts towards your Rising Brands share. Current discount: ${cartSummary.tier.pct.toFixed(1)}% (Rising Brands = ${cartSummary.pct.toFixed(1)}% of cart).`
    : 'Add a Rising Brand to unlock a cart-wide discount.';

  const addText = flash ? 'Added to cart' : inCart ? 'Update cart' : 'Add to cart';

  return (
    <section className="product-page">
      <button type="button" className="link-btn" style={{ textTransform: 'uppercase', letterSpacing: '.1em', fontSize: '12.5px' }} onClick={onGoShop}>
        ← Back to catalogue
      </button>
      <div className="product-layout">
        <div className="product-media" style={{ background: tint }}>
          <div className="product-media-inner" style={{ inset: pad }}>
            <img src={product.image} alt={product.brand + ' ' + product.name} style={{ objectFit: product.imageFit, mixBlendMode: blend }} />
          </div>
        </div>
        <div className="product-info">
          <div className="product-head">
            <span className="product-chip-line" style={{ color: ink }}>
              {isRising ? 'Rising' : 'Fast Mover'} — {product.category}
            </span>
            <span className="product-brand">{product.brand}</span>
            <h1 className="product-title">{product.name}</h1>
            <span className="product-price" style={{ color: ink }}>
              {formatINR(product.price) + '/' + product.unit}
            </span>
            <span className="product-moq">
              {isRising ? `Minimum order ${plural(product.moq, product.unit)}` : product.moq > 1 ? `Sold by the carton of ${product.moq}` : 'Sold by the carton'}
            </span>
          </div>
          <div className="stepper-card">
            <div className="stepper-card__head">
              <span className="stepper-card__head-label">Number of sets</span>
              <span className="stepper-card__note">1 set = {plural(product.moq, product.unit)}</span>
            </div>
            <div className="stepper-row">
              <div className="stepper">
                <button type="button" className="stepper__btn" aria-label="One set fewer" disabled={sets <= 1} onClick={onDecSets}>
                  −
                </button>
                <span className="stepper__value">{sets}</span>
                <button type="button" className="stepper__btn" aria-label="One set more" disabled={sets >= mx} onClick={onIncSets}>
                  +
                </button>
              </div>
              <span className="stepper-units">= {plural(units, product.unit)}</span>
            </div>
            {sets >= mx && <span className="max-note">Maximum {mx} sets for this item</span>}
            <div className="stepper-total">
              <span className="stepper-total__label">Total</span>
              <span className="stepper-total__value">{formatINR(product.price * units)}</span>
            </div>
          </div>
          <div className="nudge">
            <span>{nudge}</span>
            {!isRising && (
              <button type="button" className="nudge__link" onClick={onSeeRising}>
                Browse Rising Brands
              </button>
            )}
          </div>
          <div className="product-actions">
            <button type="button" className="btn-primary" onClick={onAddDetail}>
              {addText}
            </button>
            {inCart && (
              <button type="button" className="btn-secondary" onClick={onGoCart}>
                View cart
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
