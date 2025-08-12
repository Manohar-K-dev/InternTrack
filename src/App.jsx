import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Listings from './pages/Listings';
import JobDetail from './pages/JobDetail';
import PostOpportunity from './pages/PostOpportunity';
import LoginSignup from './pages/LoginSignup';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/internships" element={<Listings type="internship" />} />
              <Route path="/jobs" element={<Listings type="job" />} />
              <Route path="/job/:id" element={<JobDetail />} />
              <Route path="/post-opportunity" element={<PostOpportunity />} />
              <Route path="/login" element={<LoginSignup />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;


