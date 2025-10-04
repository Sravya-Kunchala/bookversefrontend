import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { useState } from "react";
import Home from "./routes/Home/home";
import About from "./routes/About/about";
import Book from "./routes/Book/book";
import SingleBook from "./routes/Book/singleBook";
import CreateBook from "./routes/Book/createBook";
import EditBook from "./routes/Book/editBook";
import Header from "./components/header";
import Footer from "./components/footer";
import BookVerseLogin from "./routes/login/BookVerseLogin";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Login Route - No Header/Footer */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
              <Navigate to="/" replace /> : 
              <BookVerseLogin onLogin={handleLogin} />
          } 
        />
        
        {/* Protected Routes - With Header/Footer */}
        <Route path="*" element={
          isAuthenticated ? (
            <>
              <Header user={user} onLogout={handleLogout} />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/books" element={<Book />} />
                <Route path="/books/:slug" element={<SingleBook />} />
                <Route path="/createbook" element={<CreateBook />} />
                <Route path="/editbook/:slug" element={<EditBook />} />
              </Routes>
              <Footer />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
    </Router>
  );
}

export default App;