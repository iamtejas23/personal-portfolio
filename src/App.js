import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import BlogCard from './components/BlogCard/BlogCard';
import Footer from './components/Footer/Footer';
import AmbientFX from './components/AmbientFX/AmbientFX';
import CommandPalette from './components/CommandPalette/CommandPalette';
import Toast from './components/Toast/Toast';
import NotFound from './pages/NotFound/NotFound';
import './App.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

export const AppShell = () => (
  <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <ScrollToTop />
    <Header />
    <AmbientFX />
    <CommandPalette />
    <Toast />
    <main id="main-content" className="page-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<BlogCard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
);

const App = () => {
  return (
    <Router>
      <AppShell />
    </Router>
  );
};

export default App;
