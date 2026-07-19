import React from 'react';

function AboutUs() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>About Paradise Nursery</h2>
      <p style={styles.tagline}>Where Green Dreams Come to Life</p>
      <div style={styles.content}>
        <p style={styles.text}>
          At Paradise Nursery, we believe that bringing plants into your home does more than just decorate a room. Plants purify the air, reduce stress, and bring a serene natural energy to daily urban life.
        </p>
        <p style={styles.text}>
          We specialize in air-purifying foliage, aromatic herbs, and low-maintenance houseplants. Our expert horticulturists handpick each specimen, ensuring they are healthy, robust, and ready to thrive in your indoor sanctuary.
        </p>
        <p style={styles.text}>
          Whether you're a seasoned plant parent or just starting your green journey, Paradise Nursery is here to support you with quality plants and top-tier customer service.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  },
  heading: {
    color: '#1b4d3e',
    fontSize: '2.5rem',
    marginBottom: '10px',
    fontFamily: '"Outfit", sans-serif',
  },
  tagline: {
    color: '#4caf50',
    fontSize: '1.2rem',
    fontStyle: 'italic',
    marginBottom: '30px',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    lineHeight: '1.8',
    color: '#4f4f4f',
    fontSize: '1.05rem',
    textAlign: 'justify',
  },
  text: {
    margin: 0,
  }
};

export default AboutUs;
