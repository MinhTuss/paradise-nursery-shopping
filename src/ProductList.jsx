import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onBackToLanding }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=600", cost: "$15", description: "Produces oxygen at night, improving sleep quality." },
        { name: "Spider Plant", image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?q=80&w=600", cost: "$12", description: "Extremely easy to grow and highly effective at clearing toxins." },
        { name: "Peace Lily", image: "https://images.unsplash.com/photo-1597055181300-e3633a207518?q=80&w=600", cost: "$18", description: "Beautiful white blooms that filter indoor pollutants." },
        { name: "Boston Fern", image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=600", cost: "$14", description: "Thrives in humidity, acts as a natural air humidifier." },
        { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=600", cost: "$10", description: "Medicinal plant that purifies the air and heals skin burns." },
        { name: "English Ivy", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600", cost: "$13", description: "Climbing vine that helps reduce airborne mold particles." }
      ]
    },
    {
      category: "Aromatic Plants",
      plants: [
        { name: "Lavender", image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=600", cost: "$20", description: "Soothing lavender scent promotes relaxation and sleep." },
        { name: "Rosemary", image: "https://images.unsplash.com/photo-1515549832467-872042a2966a?q=80&w=600", cost: "$15", description: "Aromatic herb often used in cooking and improves focus." },
        { name: "Mint", image: "https://images.unsplash.com/photo-1536882240095-0379873feb4e?q=80&w=600", cost: "$10", description: "Refreshing scent and taste, perfect for teas and meals." },
        { name: "Basil", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=600", cost: "$12", description: "Sweet herb essential for Italian cooking and pest control." },
        { name: "Jasmine", image: "https://images.unsplash.com/photo-1508784932257-e9a037e616f9?q=80&w=600", cost: "$22", description: "Exquisite sweet floral scent, blooms elegantly." },
        { name: "Eucalyptus", image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=600", cost: "$18", description: "Minty, camphorous fragrance that opens up sinuses." }
      ]
    },
    {
      category: "Low Maintenance Plants",
      plants: [
        { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1632207691143-643c2a9a9361?q=80&w=600", cost: "$25", description: "Thrives in low light and requires very little watering." },
        { name: "Pothos", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=600", cost: "$15", description: "Fast-growing vine with beautiful heart-shaped leaves." },
        { name: "Cast Iron Plant", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=600", cost: "$30", description: "Virtually indestructible, thrives in dark corners." },
        { name: "Jade Plant", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600", cost: "$18", description: "Succulent with thick, glossy leaves representing prosperity." },
        { name: "Succulent Mix", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600", cost: "$12", description: "Colorful selection of hardy desert succulents." },
        { name: "Zebra Cactus", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600", cost: "$10", description: "Striking ribbed texture, ideal desk plant." }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isPlantInCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav style={styles.navbar}>
        <div style={styles.logo} onClick={onBackToLanding}>
          <span>Paradise Nursery</span>
        </div>
        <div style={styles.navLinks}>
          <span style={styles.link} onClick={onBackToLanding}>Home</span>
          <span style={{ ...styles.link, fontWeight: !showCart ? 'bold' : 'normal' }} onClick={() => setShowCart(false)}>Plants</span>
          <span style={{ ...styles.link, fontWeight: showCart ? 'bold' : 'normal' }} onClick={() => setShowCart(true)}>
            Cart
            <div style={styles.cartIconContainer}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={styles.cartIcon}>
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.9 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              {totalItemsCount > 0 && <span style={styles.cartBadge}>{totalItemsCount}</span>}
            </div>
          </span>
        </div>
      </nav>

      {/* Main Content Area */}
      <div style={styles.container}>
        {showCart ? (
          <CartItem onContinueShopping={() => setShowCart(false)} />
        ) : (
          <div>
            {plantsArray.map((categoryObj, catIdx) => (
              <div key={catIdx} style={styles.categorySection}>
                <h3 style={styles.categoryHeading}>{categoryObj.category}</h3>
                <div style={styles.productsGrid}>
                  {categoryObj.plants.map((plant, pIdx) => {
                    const inCart = isPlantInCart(plant.name);
                    return (
                      <div key={pIdx} style={styles.productCard}>
                        <img src={plant.image} alt={plant.name} style={styles.productImage} />
                        <div style={styles.productInfo}>
                          <h4 style={styles.productName}>{plant.name}</h4>
                          <p style={styles.productPrice}>{plant.cost}</p>
                          <p style={styles.productDescription}>{plant.description}</p>
                          <button
                            onClick={() => handleAddToCart(plant)}
                            disabled={inCart}
                            style={{
                              ...styles.addToCartBtn,
                              backgroundColor: inCart ? '#a0aec0' : '#4caf50',
                              cursor: inCart ? 'default' : 'pointer'
                            }}
                          >
                            {inCart ? 'Added to Cart' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1b4d3e',
    color: 'white',
    padding: '15px 30px',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    letterSpacing: '0.5px',
  },
  navLinks: {
    display: 'flex',
    gap: '30px',
    alignItems: 'center',
  },
  link: {
    cursor: 'pointer',
    fontSize: '1.1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'opacity 0.2s',
  },
  cartIconContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  cartIcon: {
    width: '24px',
    height: '24px',
  },
  cartBadge: {
    position: 'absolute',
    top: '-8px',
    right: '-10px',
    backgroundColor: '#e53e3e',
    color: 'white',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    borderRadius: '50%',
    padding: '2px 6px',
    minWidth: '18px',
    textAlign: 'center',
  },
  container: {
    padding: '30px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  categorySection: {
    marginBottom: '50px',
  },
  categoryHeading: {
    fontSize: '2rem',
    color: '#1b4d3e',
    borderBottom: '2px solid #1b4d3e',
    paddingBottom: '8px',
    marginBottom: '24px',
    fontFamily: '"Outfit", sans-serif',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '30px',
  },
  productCard: {
    backgroundColor: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  productImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
  },
  productInfo: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  productName: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#2d3748',
  },
  productPrice: {
    fontSize: '1.15rem',
    color: '#4caf50',
    fontWeight: '600',
    marginBottom: '10px',
  },
  productDescription: {
    fontSize: '0.95rem',
    color: '#718096',
    marginBottom: '20px',
    lineHeight: '1.5',
    flexGrow: 1,
  },
  addToCartBtn: {
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 15px',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  }
};

export default ProductList;
