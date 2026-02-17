import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { useTheme } from '../Theme/ThemeContent';


export default function Cart() {
  const { cart, removeFromCart } = useCart(); // ✅ get cart from context
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const themeClass = isDark ? 'bg-dark text-white' : 'bg-light text-dark';

  useEffect(() => {
    document.title = 'Cart';
  }, []);

  const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const formattedTotalAmount = totalAmount.toFixed(2);

  const formatPrice = (price) => price.toFixed(2);

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className={`container p-4 ${themeClass}`}>
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className={`card mb-3 p-3 ${isDark ? 'bg-secondary text-white' : ''}`}>
              <img src={item.image} alt={item.title} style={{ width: '100px' }} />
              <div>
                <h4>{item.title}</h4>
                <p>Price: ${formatPrice(item.price)}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Total: ${formatPrice(item.price * item.quantity)}</p>
                <button className="btn btn-danger" onClick={() => removeFromCart(item.id)}>
                  Remove One
                </button>
              </div>
            </div>
          ))}

          <div className="mt-3">
            <h3>Total Amount: ${formattedTotalAmount}</h3>
            <button className="btn btn-success" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
