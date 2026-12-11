export default function OrderPlacedPage({ order, onGoShop }) {
  return (
    <section className="done-page">
      <span className="done-order-no">{order.no}</span>
      <h1 className="done-title">Order placed</h1>
      <p className="done-text">
        {order.items} items · {order.total} after a {order.discount} discount.
        <br />
        Placed for {order.name}.
      </p>
      <button type="button" className="btn-primary" style={{ marginTop: '12px', minHeight: '52px', padding: '0 32px' }} onClick={onGoShop}>
        Continue shopping
      </button>
    </section>
  );
}
