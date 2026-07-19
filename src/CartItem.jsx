import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const parseCost = (costStr) => {
    return parseFloat(costStr.replace('$', ''));
  };

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => {
      return total + parseCost(item.cost) * item.quantity;
    }, 0).toFixed(2);
  };

  const calculateTotalCost = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem({ name: item.name }));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem({ name: item.name }));
  };

  const handleCheckout = () => {
    alert('Checkout functionality is coming soon!');
  };

  return (
    <div style={styles.cartContainer}>
      <h2 style={styles.cartHeader}>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div style={styles.emptyCart}>
          <p>Your cart is empty.</p>
          <button style={styles.continueBtn} onClick={onContinueShopping}>Continue Shopping</button>
        </div>
      ) : (
        <div>
          <h3 style={styles.totalAmount}>Total Cart Amount: ${calculateTotalAmount()}</h3>
          <div style={styles.cartItemsList}>
            {cartItems.map((item, idx) => (
              <div key={idx} style={styles.cartItemCard}>
                <img src={item.image} alt={item.name} style={styles.itemImage} />
                <div style={styles.itemDetails}>
                  <h4 style={styles.itemName}>{item.name}</h4>
                  <p style={styles.itemPrice}>Unit Price: {item.cost}</p>
                  <p style={styles.subtotal}>Subtotal: ${calculateTotalCost(item)}</p>
                  <div style={styles.quantityControls}>
                    <button style={styles.qtyBtn} onClick={() => handleDecrement(item)}>-</button>
                    <span style={styles.qtyVal}>{item.quantity}</span>
                    <button style={styles.qtyBtn} onClick={() => handleIncrement(item)}>+</button>
                  </div>
                  <button style={styles.deleteBtn} onClick={() => handleRemove(item)}>Remove Item</button>
                </div>
              </div>
            ))}
          </div>
          <div style={styles.cartActions}>
            <button style={styles.continueBtn} onClick={onContinueShopping}>Continue Shopping</button>
            <button style={styles.checkoutBtn} onClick={handleCheckout}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  cartContainer: {
    padding: '30px 20px',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.05)',
    maxWidth: '850px',
    margin: '0 auto',
  },
  cartHeader: {
    color: '#1b4d3e',
    fontSize: '2rem',
    marginBottom: '20px',
    fontFamily: '"Outfit", sans-serif',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '10px',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '40px 0',
    fontSize: '1.2rem',
    color: '#718096',
  },
  totalAmount: {
    color: '#2d3748',
    fontSize: '1.5rem',
    marginBottom: '25px',
    fontWeight: 'bold',
  },
  cartItemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginBottom: '30px',
  },
  cartItemCard: {
    display: 'flex',
    gap: '25px',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '20px',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  itemImage: {
    width: '120px',
    height: '120px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  itemDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flexGrow: 1,
  },
  itemName: {
    fontSize: '1.3rem',
    color: '#1a202c',
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: '1rem',
    color: '#718096',
  },
  subtotal: {
    fontSize: '1.1rem',
    color: '#4caf50',
    fontWeight: '600',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: '5px',
  },
  qtyBtn: {
    width: '30px',
    height: '30px',
    border: '1px solid #cbd5e1',
    backgroundColor: 'white',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  qtyVal: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    minWidth: '20px',
    textAlign: 'center',
  },
  deleteBtn: {
    alignSelf: 'flex-start',
    marginTop: '10px',
    backgroundColor: '#fee2e2',
    color: '#ef4444',
    border: '1px solid #fca5a5',
    borderRadius: '6px',
    padding: '6px 12px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  cartActions: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '30px',
  },
  continueBtn: {
    backgroundColor: 'white',
    color: '#1b4d3e',
    border: '2px solid #1b4d3e',
    borderRadius: '8px',
    padding: '12px 24px',
    fontSize: '1.05rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  checkoutBtn: {
    backgroundColor: '#1b4d3e',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 30px',
    fontSize: '1.05rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  }
};

export default CartItem;
