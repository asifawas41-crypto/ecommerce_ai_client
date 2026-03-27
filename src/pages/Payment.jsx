import React, { useState } from 'react';
import './Payment.css';

function Payment({ goToHome }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    method: 'cod'
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Smart Watch', price: 149.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Sports Shoes', price: 89.99, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
  ];

  const subtotal = products.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = 5.99;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone Number is required';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.pincode.trim()) newErrors.pincode = 'Pincode is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const placeOrder = (e) => {
    e.preventDefault();
    setSuccess('');

    if (validate()) {
      setSuccess('Order Placed Successfully!');
      setErrors({});
    }
  };

  return (
    <div className="payment-wrapper">
      <button className="back-btn" onClick={goToHome}>← Back to Home</button>
      <div className="payment-card">
        <div className="payment-left">
          <h2>Shipping Details</h2>
          <form onSubmit={placeOrder} className="payment-form">
            <div className="input-group">
              <label>Full Name</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} />
              {errors.fullName && <p className="error-text">{errors.fullName}</p>}
            </div>

            <div className="input-group">
              <label>Phone Number</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </div>

            <div className="input-group">
              <label>Address</label>
              <textarea name="address" value={form.address} onChange={handleChange} rows="2" />
              {errors.address && <p className="error-text">{errors.address}</p>}
            </div>

            <div className="input-row">
              <div className="input-group small">
                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} />
                {errors.city && <p className="error-text">{errors.city}</p>}
              </div>
              <div className="input-group small">
                <label>Pincode</label>
                <input name="pincode" value={form.pincode} onChange={handleChange} />
                {errors.pincode && <p className="error-text">{errors.pincode}</p>}
              </div>
            </div>

            <h2>Payment Method</h2>
            <div className="payment-methods">
              <label>
                <input type="radio" name="method" value="cod" checked={form.method === 'cod'} onChange={handleChange} />
                Cash on Delivery
              </label>
              <label>
                <input type="radio" name="method" value="upi" checked={form.method === 'upi'} onChange={handleChange} />
                UPI
              </label>
              <label>
                <input type="radio" name="method" value="card" checked={form.method === 'card'} onChange={handleChange} />
                Credit/Debit Card
              </label>
            </div>

            <button type="submit" className="place-order-btn">Place Order</button>
            {success && <p className="success-text">{success}</p>}
          </form>
        </div>

        <div className="payment-right">
          <h2>Order Summary</h2>
          <div className="summary-products">
            {products.map((product) => (
              <div className="summary-item" key={product.id}>
                <img src={product.image} alt={product.name} />
                <div className="summary-info">
                  <p>{product.name}</p>
                  <span>${product.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div>
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="total-line">
              <strong>Total</strong>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
