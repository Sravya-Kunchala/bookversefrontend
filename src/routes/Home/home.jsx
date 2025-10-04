// In your Home component file (home.jsx)
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const styles = {
    container: {
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '60px 20px'
    },
    hero: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    title: {
      fontSize: '56px',
      fontWeight: 'bold',
      marginBottom: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subtitle: {
      fontSize: '22px',
      color: '#4a5568',
      lineHeight: '1.6',
      maxWidth: '800px',
      margin: '0 auto'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '25px',
      marginTop: '50px'
    },
    featureCard: {
      background: 'white',
      padding: '30px',
      borderRadius: '16px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer'
    },
    featureIcon: {
      fontSize: '48px',
      marginBottom: '15px'
    },
    featureTitle: {
      fontSize: '20px',
      fontWeight: '600',
      marginBottom: '10px',
      color: '#2d3748'
    },
    featureDesc: {
      fontSize: '15px',
      color: '#718096',
      lineHeight: '1.6'
    },
    ctaSection: {
      textAlign: 'center',
      marginTop: '60px',
      padding: '40px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      color: 'white'
    },
    ctaTitle: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    ctaText: {
      fontSize: '18px',
      marginBottom: '25px',
      opacity: 0.9
    },
    ctaButton: {
      padding: '14px 32px',
      fontSize: '16px',
      fontWeight: '600',
      background: 'white',
      color: '#667eea',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'transform 0.3s ease'
    },
    statsSection: {
      display: 'flex',
      justifyContent: 'space-around',
      marginTop: '50px',
      padding: '30px',
      background: '#f7fafc',
      borderRadius: '12px'
    },
    statBox: {
      textAlign: 'center'
    },
    statNumber: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#667eea',
      marginBottom: '5px'
    },
    statLabel: {
      fontSize: '14px',
      color: '#718096',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }
  };

  const handleCardHover = (e) => {
    e.currentTarget.style.transform = 'translateY(-8px)';
    e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  };

  const handleButtonHover = (e) => {
    e.currentTarget.style.transform = 'scale(1.05)';
  };

  const handleButtonLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.title}>Welcome to BookVerse</h1>
        <p style={styles.subtitle}>
            Discover, review, and share books with readers worldwide.
             Built with modern web technologies for the best experience.

        </p>
      </div>

      {/* Stats Section */}
      <div style={styles.statsSection}>
        <div style={styles.statBox}>
          <div style={styles.statNumber}>500+</div>
          <div style={styles.statLabel}>Books</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statNumber}>1000+</div>
          <div style={styles.statLabel}>Reviews</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statNumber}>200+</div>
          <div style={styles.statLabel}>Readers</div>
        </div>
      </div>

      {/* Features Grid */}
      <div style={styles.featuresGrid}>
        <div 
          style={styles.featureCard}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
          onClick={() => navigate('/books')}
        >
          <div style={styles.featureIcon}>📚</div>
          <h3 style={styles.featureTitle}>Browse Books</h3>
          <p style={styles.featureDesc}>
            Explore our extensive collection of books from various genres including fiction, drama, thriller, and more.
          </p>
        </div>

        <div 
          style={styles.featureCard}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
          onClick={() => navigate('/books')}
        >
          <div style={styles.featureIcon}>✍️</div>
          <h3 style={styles.featureTitle}>Write Reviews</h3>
          <p style={styles.featureDesc}>
            Share your thoughts with detailed reviews and ratings. Help others discover their next great read.
          </p>
        </div>

        <div 
          style={styles.featureCard}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
          onClick={() => navigate('/createbook')}
        >
          <div style={styles.featureIcon}>➕</div>
          <h3 style={styles.featureTitle}>Add Books</h3>
          <p style={styles.featureDesc}>
            Contribute to our library by adding new books with cover images, descriptions, and detailed information.
          </p>
        </div>

        <div 
          style={styles.featureCard}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
          onClick={() => navigate('/books')}
        >
          <div style={styles.featureIcon}>🔍</div>
          <h3 style={styles.featureTitle}>Smart Search</h3>
          <p style={styles.featureDesc}>
            Filter books by categories, search by title or author, and find exactly what you're looking for.
          </p>
        </div>

        <div 
          style={styles.featureCard}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
          onClick={() => navigate('/books')}
        >
          <div style={styles.featureIcon}>🖼️</div>
          <h3 style={styles.featureTitle}>Book Covers</h3>
          <p style={styles.featureDesc}>
            View beautiful cover images and get detailed information about each book in our collection.
          </p>
        </div>

        <div 
          style={styles.featureCard}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
        >
          <div style={styles.featureIcon}>⚡</div>
          <h3 style={styles.featureTitle}>Fast & Responsive</h3>
          <p style={styles.featureDesc}>
            Built with React for a smooth, user-friendly experience. The backend API handles all operations efficiently.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Start Your Reading Journey?</h2>
        <p style={styles.ctaText}>
          Join our community of book lovers and discover your next favorite book today!
        </p>
        <button 
          style={styles.ctaButton}
          onMouseEnter={handleButtonHover}
          onMouseLeave={handleButtonLeave}
          onClick={() => navigate('/books')}
        >
          Explore Books
        </button>
      </div>
    </div>
  );
}

export default Home;