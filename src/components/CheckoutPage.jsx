import { formatINR, plural } from '../data/businessLogic.js';

const FIELD_DEFS = [
  { key: 'name', label: 'Business name', req: true },
  { key: 'contact', label: 'Contact person', req: true },
  { key: 'phone', label: 'Phone', req: true },
  { key: 'address', label: 'Delivery address', req: true, multi: true },
  { key: 'gstin', label: 'GSTIN', req: false },
  { key: 'notes', label: 'Order notes', req: false, multi: true },
];

export default function CheckoutPage({ form, onFieldChange, tried, cartLines, summary, onPlaceOrder, onBackToCart }) {
  const fieldHasError = (f) => tried && f.req && !form[f.key].trim();
  const formHasError = FIELD_DEFS.some(fieldHasError);

  return (
    <section className="checkout-page">
      <h1 className="page-title">Delivery details</h1>
      <div className="checkout-layout">
        <div className="checkout-form">
          {FIELD_DEFS.map((f) => {
            const err = fieldHasError(f);
            return (
              <label className={'field' + (err ? ' field--error' : '')} key={f.key}>
                <span>
                  {f.label}
                  {f.req ? ' *' : ''}
                </span>
                {f.multi ? (
                  <textarea rows={3} value={form[f.key]} onChange={(e) => onFieldChange(f.key, e.target.value)} />
                ) : (
                  <input type="text" value={form[f.key]} onChange={(e) => onFieldChange(f.key, e.target.value)} />
                )}
                {err && <span className="field__error">Required</span>}
              </label>
            );
          })}
        </div>
        <div className="checkout-summary">
          <span className="checkout-summary__label">Your order</span>
          {cartLines.map((l) => (
            <div className="summary-line" key={l.id}>
              <span>
                {plural(l.qty, l.unit)} · {l.name}
              </span>
              <span>{formatINR(l.lineTotal)}</span>
            </div>
          ))}
          <div className="hr" />
          <div className="summary-line" style={{ fontSize: '14px' }}>
            <span>Subtotal</span>
            <span>{formatINR(summary.subtotal)}</span>
          </div>
          <div className="summary-line" style={{ fontSize: '14px', color: '#8a3f04' }}>
            <span>Discount ({summary.tier.pct.toFixed(1)}%)</span>
            <span>−{formatINR(summary.discount)}</span>
          </div>
          <div className="summary-line" style={{ fontSize: '18px', fontWeight: 700 }}>
            <span>Total</span>
            <span>{formatINR(summary.total)}</span>
          </div>
          {formHasError && <span className="form-error">Fill in the required fields.</span>}
          <button type="button" className="btn-primary" style={{ marginTop: '6px', minHeight: '52px' }} onClick={onPlaceOrder}>
            Place order
          </button>
          <button type="button" className="link-btn" onClick={onBackToCart}>
            Back to cart
          </button>
        </div>
      </div>
    </section>
  );
}
