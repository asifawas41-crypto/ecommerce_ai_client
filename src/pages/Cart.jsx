import React from 'react';
import './Cart.css';

function Cart({ goToHome }) {
  const cartItems = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { id: 2, name: 'Smart Watch', price: 199.99, quantity: 2, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { id: 3, name: 'Laptop', price: 799.99, quantity: 1, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' }
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <button className="back-btn" onClick={goToHome}>← Back to Home</button>
      <h1 className="cart-title">Your Cart</h1>
      <div className="cart-items">
        {cartItems.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} className="item-image" />
            <div className="item-details">
              <h3 className="item-name">{item.name}</h3>
              <p className="item-price">${item.price.toFixed(2)}</p>
              <div className="quantity-control">
                <label>Quantity:</label>
                <input type="number" value={item.quantity} min="1" className="quantity-input" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h2>Total: ${total.toFixed(2)}</h2>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
