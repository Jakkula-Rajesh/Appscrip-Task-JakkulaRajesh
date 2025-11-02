import React from 'react';
import '../../styles/Cart.css';

const Cart = ({ open = false, items = [], onClose = () => {}, onRemove = () => {}, onCheckout = () => {} }) => {
  const total = items.reduce((s, it) => s + (it.price || 0), 0).toFixed(2);

  return (
    <div className={`cart-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="cart-header">
        <h3>My Cart</h3>
        <button className="close-cart" onClick={onClose}>✕</button>
      </div>
      <div className="cart-body">
        {items.length === 0 ? (
          <div className="empty">Your cart is empty</div>
        ) : (
          <ul className="cart-items">
            {items.map((it, idx) => (
              <li key={`${it.id}-${idx}`} className="cart-item">
                <img src={it.image} alt={it.title} />
                <div className="ci-info">
                  <div className="ci-title">{it.title}</div>
                  <div className="ci-price">${it.price}</div>
                </div>
                <button className="ci-remove" onClick={() => onRemove(it.id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="cart-footer">
        <div className="cart-total">Total: ${total}</div>
        <button className="checkout-btn" onClick={onCheckout} disabled={items.length===0}>Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
