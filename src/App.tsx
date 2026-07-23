import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import ThemeSwitcher from './components/ThemeSwitcher';

// Import All Created Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Careers from './pages/Careers';
import Dealer from './pages/Dealer';
import Contact from './pages/Contact';
import OtherPages from './pages/OtherPages';
import Admin from './pages/Admin';

function MainLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const { theme } = useApp();

  return (
    <div className={`flex flex-col min-h-screen bg-slate-900 text-slate-100 theme-${theme} selection:bg-amber-400 selection:text-slate-950`}>
      {/* Hide Header and Footer on Admin Layout for premium spacing */}
      {!isAdminRoute && <Header />}
      
      {/* Dynamic Screen Viewport */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/dealer" element={<Dealer />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Grouped other routes handled inside OtherPages */}
          <Route path="/industries" element={<OtherPages />} />
          <Route path="/certificates" element={<OtherPages />} />
          <Route path="/privacy-policy" element={<OtherPages />} />
          <Route path="/terms-conditions" element={<OtherPages />} />
          <Route path="/disclaimer" element={<OtherPages />} />

          {/* Core admin center */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/dashboard" element={<Admin />} />
          
          {/* Wildcard fallback redirects to Landing home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}

      {/* Floating Theme Customizer Picker */}
      <ThemeSwitcher />

      {/* Floating Call & WhatsApp Widgets */}
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
