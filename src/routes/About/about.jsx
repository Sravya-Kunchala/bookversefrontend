// In your About component file (about.jsx)

function About() {
  const styles = {
    container: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '40px 20px'
    },
    title: {
      fontSize: '42px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#1a202c'
    },
    section: {
      marginBottom: '30px',
      padding: '25px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: '600',
      marginBottom: '12px',
      color: '#2d3748'
    },
    paragraph: {
      fontSize: '16px',
      lineHeight: '1.8',
      color: '#4a5568',
      marginBottom: '12px'
    },
    featureGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px',
      marginTop: '15px'
    },
    featureCard: {
      padding: '15px',
      background: '#f7fafc',
      borderRadius: '8px',
      border: '2px solid #e2e8f0'
    },
    featureIcon: {
      fontSize: '24px',
      marginBottom: '8px'
    },
    featureTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#2d3748'
    },
    techStack: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginTop: '15px'
    },
    techBadge: {
      padding: '8px 16px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '600'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>About BookVerse</h1>

      {/* What We Do */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📚 What We Do</h2>
        <p style={styles.paragraph}>
          BookVerse is a community-driven book review platform where readers can discover, 
          review, and share their favorite books. Join fellow book lovers in building a 
          vibrant literary community.
        </p>
      </div>

      {/* Features */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>✨ Features</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔐</div>
            <h3 style={styles.featureTitle}>User Authentication</h3>
          </div>
          
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📖</div>
            <h3 style={styles.featureTitle}>Add & Manage Books</h3>
          </div>
          
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⭐</div>
            <h3 style={styles.featureTitle}>Write Reviews & Ratings</h3>
          </div>
          
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔍</div>
            <h3 style={styles.featureTitle}>Search & Filter</h3>
          </div>
        </div>
      </div>

      {/* Technology */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🛠️ Built With</h2>
        <p style={styles.paragraph}>
          A full-stack MERN application demonstrating modern web development:
        </p>
        <div style={styles.techStack}>
          <span style={styles.techBadge}>MongoDB</span>
          <span style={styles.techBadge}>Express.js</span>
          <span style={styles.techBadge}>React.js</span>
          <span style={styles.techBadge}>Node.js</span>
        </div>
      </div>

      {/* Project Info */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📝 Project Info</h2>
        <p style={styles.paragraph}>
          Demo project showcasing MERN stack development with features including user authentication, 
          CRUD operations, REST API integration, and responsive design.
        </p>
      </div>
    </div>
  );
}

export default About;