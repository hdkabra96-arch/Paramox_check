import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Phone, MessageSquare, Home, FileText } from 'lucide-react';

export default function FloatingActions() {
  const { settings, trackClick, t } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  // Hide on admin layouts to prevent workspace overlap
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const handlePhoneClick = (type: 'sales' | 'support') => {
    const num = type === 'sales' ? settings.sales_number : settings.support_number;
    trackClick('call_click', `Clicked floating call trigger: ${type} (${num})`);
  };

  const handleWhatsappClick = () => {
    trackClick('whatsapp_click', `Clicked floating WhatsApp button`);
    const val = encodeURIComponent(settings.whatsapp_default_message);
    window.open(`https://wa.me/${settings.whatsapp_number}?text=${val}`, '_blank');
  };

  return (
    <>
      {/* Floating Action Triggers (DESKTOP / LAPTOP LAYOUTS) */}
      <div id="desktop-floating-buttons" className="hidden md:flex flex-col gap-3 fixed bottom-8 right-6 z-40">
        
        {/* Telephone Sales Trigger */}
        <a 
          href={`tel:${settings.sales_number}`}
          onClick={() => handlePhoneClick('sales')}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-amber-500 shadow-xl hover:bg-amber-500 hover:text-slate-950 transition-all group duration-200"
          title="Direct Sales Line"
        >
          <Phone size={20} className="group-hover:scale-110 transition-transform" />
        </a>

        {/* WhatsApp Chat Line */}
        <button
          onClick={handleWhatsappClick}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-xl hover:bg-teal-500 hover:scale-105 transition-all group duration-200"
          title="WhatsApp Support Chat"
        >
          <MessageSquare size={20} className="group-hover:scale-110 transition-transform fill-teal-100" />
        </button>

      </div>

      {/* MOBILE STICKY ACTION BAR (VISIBLE STRICTLY ON MOBILE) */}
      <div 
        id="mobile-sticky-action-bar" 
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-950 border-t border-slate-900 z-50 px-4 flex items-center justify-between"
      >
        {/* Home */}
        <Link 
          to="/" 
          className="flex flex-col items-center justify-center text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 focus:text-white"
        >
          <Home size={18} className="text-slate-400 mb-0.5" />
          <span>{t('nav_home')}</span>
        </Link>

        {/* WhatsApp Mobile */}
        <button 
          onClick={handleWhatsappClick}
          className="flex flex-col items-center justify-center text-[10px] uppercase font-mono tracking-wider font-semibold text-teal-400"
        >
          <MessageSquare size={18} className="text-teal-400 mb-0.5 fill-teal-950/40" />
          <span>{t('WhatsApp')}</span>
        </button>

        {/* Call Mobile */}
        <a 
          href={`tel:${settings.sales_number}`}
          onClick={() => handlePhoneClick('sales')}
          className="flex flex-col items-center justify-center text-[10px] uppercase font-mono tracking-wider font-semibold text-amber-400"
        >
          <Phone size={18} className="text-amber-400 mb-0.5" />
          <span>{t('Call Sales')}</span>
        </a>

        {/* Quick Quote Widget Link */}
        <button 
          onClick={() => navigate('/contact?ref=quote')}
          className="flex items-center gap-1.5 bg-amber-500 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs font-mono select-none"
        >
          <FileText size={14} />
          <span>{t('Get Quote')}</span>
        </button>
      </div>
    </>
  );
}
