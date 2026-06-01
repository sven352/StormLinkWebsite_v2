
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage.jsx';
import LingoLabsPage from './pages/LingoLabsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lingolabs" element={<LingoLabsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;
