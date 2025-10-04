import React, { useState } from 'react';

const BookVerseLogin = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [passwordStrength, setPasswordStrength] = useState(0);
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });

  const styles = {
    body: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    },
    container: {
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
      padding: '40px',
      width: '100%',
      maxWidth: '450px',
      animation: 'fadeIn 0.5s ease-in'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '24px'
    },
    logo: {
      marginRight: '12px',
      color: '#667eea'
    },
    title: {
      fontSize: '32px',
      color: '#1a202c',
      fontWeight: '700',
      margin: 0
    },
    subtitle: {
      textAlign: 'center',
      color: '#718096',
      marginBottom: '32px',
      fontSize: '16px'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#4a5568',
      marginBottom: '8px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      background: '#f7fafc',
      outline: 'none'
    },
    inputFocus: {
      borderColor: '#667eea',
      background: 'white',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
    },
    button: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '8px'
    },
    linkSection: {
      textAlign: 'center',
      marginTop: '24px'
    },
    linkBtn: {
      background: 'none',
      border: 'none',
      color: '#667eea',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'color 0.3s ease'
    },
    aboutLink: {
      display: 'block',
      marginTop: '16px',
      color: '#718096',
      fontSize: '13px',
      background: 'none',
      border: 'none',
      cursor: 'pointer'
    },
    message: {
      padding: '12px',
      borderRadius: '8px',
      marginBottom: '16px',
      fontSize: '14px',
      textAlign: 'center'
    },
    errorMessage: {
      background: '#fee',
      color: '#c33'
    },
    successMessage: {
      background: '#efe',
      color: '#3c3'
    },
    passwordStrength: {
      height: '4px',
      background: '#e2e8f0',
      borderRadius: '2px',
      marginTop: '8px',
      overflow: 'hidden'
    },
    passwordStrengthBar: {
      height: '100%',
      transition: 'all 0.3s ease',
      borderRadius: '2px'
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const checkPasswordStrength = (password) => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 1;
    if (password.length < 10) return 2;
    return 3;
  };

  const getStrengthColor = (strength) => {
    if (strength === 1) return '#fc8181';
    if (strength === 2) return '#f6ad55';
    if (strength === 3) return '#68d391';
    return '#e2e8f0';
  };

  const getStrengthWidth = (strength) => {
    if (strength === 1) return '33%';
    if (strength === 2) return '66%';
    if (strength === 3) return '100%';
    return '0%';
  };

  const handleLogin = () => {
    const { email, password } = loginData;
    
    if (!email || !password) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showMessage('Please enter a valid email address', 'error');
      return;
    }
    
    showMessage('Login successful! Redirecting to dashboard...', 'success');
    
    // Call the onLogin prop passed from App.jsx
    setTimeout(() => {
      if (onLogin) {
        onLogin({ email, name: email.split('@')[0] });
      }
    }, 1000);
    
    // In real implementation:
    // fetch('/api/auth/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password })
    // })
    // .then(res => res.json())
    // .then(data => {
    //   localStorage.setItem('token', data.token);
    //   onLogin(data.user);
    // })
  };

  const handleSignup = () => {
    const { name, email, password } = signupData;
    
    if (!name || !email || !password) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showMessage('Please enter a valid email address', 'error');
      return;
    }

    if (password.length < 6) {
      showMessage('Password must be at least 6 characters long', 'error');
      return;
    }
    
    showMessage('Account created successfully! Please log in.', 'success');
    
    setTimeout(() => {
      setIsLogin(true);
      setSignupData({ name: '', email: '', password: '' });
      setPasswordStrength(0);
    }, 2000);
    
    // In real implementation:
    // fetch('/api/auth/signup', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, email, password })
    // })
  };

  const showAbout = () => {
    alert('🌟 About BookVerse 🌟\n\n' +
      'Your community-driven platform for book reviews!\n\n' +
      '✨ Features:\n' +
      '• User authentication & profiles\n' +
      '• Add and manage books\n' +
      '• Write detailed reviews\n' +
      '• Rate books 1-5 stars\n' +
      '• Search by title, author, or genre\n' +
      '• Connect with fellow readers\n\n' +
      '🛠️ Built with MERN Stack:\n' +
      '• MongoDB - Database\n' +
      '• Express.js - Backend API\n' +
      '• React - Frontend UI\n' +
      '• Node.js - Server\n\n' +
      'Join our community of book lovers today!');
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.logo}>
            <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
          </div>
          <h1 style={styles.title}>BookVerse</h1>
        </div>
        <p style={styles.subtitle}>Your community book review platform</p>

        {message.text && (
          <div style={{
            ...styles.message,
            ...(message.type === 'error' ? styles.errorMessage : styles.successMessage)
          }}>
            {message.text}
          </div>
        )}

        {isLogin ? (
          <div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                style={styles.input}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                style={styles.input}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <button
              onClick={handleLogin}
              style={styles.button}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Log In
            </button>
            
            <div style={styles.linkSection}>
              <button
                onClick={() => setIsLogin(false)}
                style={styles.linkBtn}
                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
              >
                Don't have an account? Sign Up
              </button>
              <button
                onClick={showAbout}
                style={styles.aboutLink}
                onMouseEnter={(e) => e.target.style.color = '#4a5568'}
                onMouseLeave={(e) => e.target.style.color = '#718096'}
              >
                About BookVerse
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={signupData.name}
                onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={signupData.email}
                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Create a password (min 6 characters)"
                value={signupData.password}
                onChange={(e) => {
                  setSignupData({ ...signupData, password: e.target.value });
                  setPasswordStrength(checkPasswordStrength(e.target.value));
                }}
                style={styles.input}
                onKeyPress={(e) => e.key === 'Enter' && handleSignup()}
              />
              <div style={styles.passwordStrength}>
                <div style={{
                  ...styles.passwordStrengthBar,
                  width: getStrengthWidth(passwordStrength),
                  background: getStrengthColor(passwordStrength)
                }} />
              </div>
            </div>
            <button
              onClick={handleSignup}
              style={styles.button}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Sign Up
            </button>
            
            <div style={styles.linkSection}>
              <button
                onClick={() => setIsLogin(true)}
                style={styles.linkBtn}
                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
              >
                Already have an account? Log In
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookVerseLogin;