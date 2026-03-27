import React from "react";

function Landing({ goToCart, goToCategories, goToShop, goToPayment }) {

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { id: 3, name: 'Laptop', price: 799.99, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { id: 4, name: 'Sneakers', price: 129.99, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' }
  ];

  const categories = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { name: 'Home Decor', image: 'https://images.unsplash.com/photo-1505691723518-36a6bc3d4e1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' }
  ];

  const styles = {
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#333'
    },
    navLinks: {
      display: 'flex',
      gap: '20px'
    },
    navLink: {
      cursor: 'pointer',
      color: '#333',
      textDecoration: 'none'
    },
    hero: {
      height: '100vh',
      backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      textAlign: 'center',
      padding: '20px'
    },
    heroHeading: {
      fontSize: '48px',
      marginBottom: '20px'
    },
    heroButton: {
      padding: '15px 30px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      fontSize: '18px',
      cursor: 'pointer'
    },
    section: {
      padding: '80px 20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    sectionTitle: {
      fontSize: '36px',
      textAlign: 'center',
      marginBottom: '40px',
      color: '#333'
    },
    categoriesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px'
    },
    categoryCard: {
      backgroundColor: 'white',
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    categoryImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    },
    categoryName: {
      padding: '15px',
      fontSize: '20px',
      fontWeight: 'bold'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px'
    },
    productCard: {
      backgroundColor: 'white',
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    productImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    },
    productInfo: {
      padding: '15px'
    },
    productName: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    productPrice: {
      fontSize: '16px',
      color: '#007bff',
      marginBottom: '15px'
    },
    addToCartButton: {
      padding: '10px 20px',
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer'
    },
    cartSection: {
      display: 'none',
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
      textAlign: 'center'
    },
    cartItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'white',
      padding: '15px',
      marginBottom: '10px',
      borderRadius: '5px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    footer: {
      backgroundColor: '#333',
      color: 'white',
      padding: '40px 20px',
      textAlign: 'center'
    },
    footerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-around',
      flexWrap: 'wrap'
    },
    footerSection: {
      flex: '1',
      minWidth: '200px',
      marginBottom: '20px'
    },
    footerTitle: {
      fontSize: '20px',
      marginBottom: '15px'
    }
  };

  return (
    <div>
      <nav style={styles.navbar}>
        <div style={styles.logo}>KK</div>
        <div style={styles.navLinks}>
          <span style={styles.navLink} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</span>
          <span style={styles.navLink} onClick={goToCategories}>Categories</span>
          <span style={styles.navLink} onClick={goToShop}>Shop</span>
          <span style={styles.navLink} onClick={goToCart}>Cart</span>
          <span style={styles.navLink} onClick={goToPayment}>Payment</span>
        </div>
      </nav>

      <section style={styles.hero}>
        <h1 style={styles.heroHeading}>Shop the Latest Trends</h1>
        <button style={styles.heroButton} onClick={goToShop}>Shop Now</button>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>About</h3>
            <p>We offer the latest trends in fashion and electronics.</p>
          </div>
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>Contact</h3>
            <p>Email: info@kk.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;