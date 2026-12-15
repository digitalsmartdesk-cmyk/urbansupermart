import { formatINR, plural } from '../data/businessLogic.js';

export default function ProductCard({ product, qty, cap, tint, ink, onOpen, onAdd }) {
  const pad = product.imageFit === 'contain' ? '7%' : '0%';
  const blend = product.imageFit === 'contain' ? 'multiply' : 'normal';
  const added = qty > 0;
  const meta = product.brand + (product.moq > 1 ? ' · Carton of ' + product.moq : '');
  const addLabel =
    (added ? 'Add another ' : 'Add ') +
    plural(product.moq, product.unit) +
    ' of ' +
    product.brand +
    ' ' +
    product.name +
    (qty >= cap ? ' (maximum reached)' : '');

  return (
    <article className="card">
      <div className="card__media" style={{ background: tint }}>
        <div className="card__media-inner" style={{ inset: pad }}>
          <img
            src={product.image}
            alt={product.brand + ' ' + product.name}
            loading="lazy"
            style={{ objectFit: product.imageFit, mixBlendMode: blend }}
          />
        </div>
        <button type="button" className="card__open-btn" aria-label={'View ' + product.brand + ' ' + product.name} onClick={onOpen} />
        <button
          type="button"
          className="card__add-btn"
          aria-label={addLabel}
          style={{ background: added ? '#0d3f3a' : '#16201e' }}
          onClick={onAdd}
        >
          {added ? (
            <span className="card__add-qty">{qty}</span>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
          )}
        </button>
      </div>
      <button type="button" className="card__body" onClick={onOpen}>
        <span className="card__meta">{meta}</span>
        <span className="card__name">{product.name}</span>
        <span className="card__price" style={{ color: ink }}>
          {formatINR(product.price) + '/' + product.unit}
        </span>
      </button>
    </article>
  );
}
