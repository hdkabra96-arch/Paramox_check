import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Menu, X, Globe, PhoneCall, ChevronDown } from 'lucide-react';

export default function Header() {
  const { language, setLanguage, t, settings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const links = [
    { name: t('nav_home'), path: '/' },
    { name: t('nav_about'), path: '/about' },
    { name: t('nav_products'), path: '/products' },
    { name: t('nav_industries'), path: '/industries' },
    { name: t('nav_certificates'), path: '/certificates' },
    { name: t('nav_careers'), path: '/careers' },
    { name: t('nav_contact'), path: '/contact' }
  ];

  if (isAdmin) {
    // Elegant alternate header for Admin Workspace
    return (
      <header id="admin-header" className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="flex items-center gap-2">
              <span className="bg-amber-500 text-slate-900 font-bold px-2 py-1 rounded text-xs tracking-widest font-mono">PARAMOX</span>
              <span className="font-semibold text-sm text-slate-100 tracking-wide font-mono">{t('Control Panel')}</span>
            </Link>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
            <span>{t('Admin Gateway')}</span>
            <Link to="/" className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 font-mono">{t('View Main Website')}</Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header id="main-header" className="bg-slate-950/95 backdrop-blur-md border-b border-slate-900 text-slate-200 sticky top-0 z-50 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center">
                <img 
                  src="/PARAMOX%20LOGO.png" 
                  alt="PARAMOX" 
                  className="h-12 w-auto object-contain rounded-lg shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="hidden lg:block font-sans">
                <span className="block text-[10px] uppercase tracking-widest font-mono text-amber-500/90 font-semibold leading-tight">{t('Industrial Lubrication')}</span>
                <span className="block text-xs font-semibold text-slate-400 font-mono tracking-tight font-extrabold">{t('Enterprise Grade')}</span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex space-x-1">
            {links.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-xs font-medium tracking-wide transition-all ${
                    active 
                      ? 'bg-amber-500/15 text-amber-500 font-bold' 
                      : 'text-slate-200 hover:text-amber-500 hover:bg-amber-500/10'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Elements */}
          <div className="hidden xl:flex items-center gap-4">
            
            {/* Language Switcher Button */}
            <div className="flex bg-slate-900 rounded-lg p-0.5 border border-slate-800 text-xs">
              <button 
                onClick={() => setLanguage('en')} 
                className={`px-2.5 py-1 rounded-md font-mono transition-all cursor-pointer ${language === 'en' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-300 hover:text-amber-500'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('hi')} 
                className={`px-2.5 py-1 rounded-md font-mono transition-all cursor-pointer ${language === 'hi' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-300 hover:text-amber-500'}`}
              >
                हिन्दी
              </button>
            </div>

            {/* Quick Consultation Call link */}
            <a 
              href={`tel:${settings.sales_number}`} 
              className="flex items-center gap-2 text-xs font-medium text-amber-500 hover:text-amber-600 transition-colors font-mono"
            >
              <PhoneCall size={14} />
              <span>+{settings.sales_number}</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-3 xl:hidden">
            {/* Mobile language switch */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1 bg-slate-900 border border-slate-800 text-xs px-2.5 py-1.5 rounded-lg text-slate-200 hover:text-amber-500 cursor-pointer relative z-50"
            >
              <Globe size={14} className="text-amber-500" />
              <span className="font-mono">{language === 'en' ? 'HI' : 'EN'}</span>
            </button>

            {/* Hamburger Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-amber-500 hover:bg-slate-900/60 focus:outline-none cursor-pointer relative z-50"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileOpen && (
        <div className="xl:hidden fixed top-20 left-0 w-full bg-slate-950/98 backdrop-blur-md border-t border-slate-900 h-[calc(100vh-80px)] overflow-y-auto z-40 animate-fade-in pb-24 shadow-2xl">
          <div className="px-4 pt-4 pb-6 space-y-1.5">
            {links.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all ${
                    active 
                      ? 'bg-amber-500/10 text-amber-400 border-l-4 border-amber-500 shadow-sm' 
                      : 'text-slate-300 hover:bg-slate-900/80 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="border-t border-slate-900 pt-6 mt-4 space-y-3">
              <a 
                href={`tel:${settings.sales_number}`} 
                className="flex items-center gap-3 px-4 py-3 text-slate-300 font-mono text-sm border border-slate-900 rounded-xl bg-slate-900/40"
              >
                <PhoneCall size={16} className="text-amber-500" />
                <span>{t('Call Sales')}: +{settings.sales_number}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
