import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import axios from 'axios';
import { Mail, MapPin, Phone, Facebook, Linkedin, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const { t, settings } = useApp();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'err' | null, msg: string }>({ type: null, msg: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      const res = await axios.post('/api/newsletter', { email });
      if (res.data.success) {
        setStatus({ type: 'success', msg: res.data.message });
        setEmail('');
      } else {
        setStatus({ type: 'err', msg: 'Failed to subscribe.' });
      }
    } catch (e: any) {
      setStatus({ type: 'err', msg: e.response?.data?.error || 'Subscription failed.' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setStatus({ type: null, msg: '' }), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-slate-900 text-slate-350 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-slate-900 pb-12">
          
          {/* Brand Col */}
          <div className="space-y-4 text-left">
            <Link to="/" className="flex items-center gap-3">
              <span className="bg-amber-500 text-slate-950 font-black px-3 py-1 rounded-md text-sm font-mono tracking-widest">PARAMOX</span>
              <span className="text-xs text-slate-100 font-semibold font-mono tracking-wider">{t('Premium Lubricants')}</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t(settings.footer_about_text || 'PARAMOX is an ISO 9001:2015 certified manufacturer of performance-grade industrial hydraulic fluids, gear oils, turbine formulations, transformer insulation, and extreme-pressure specialty greases.')}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {settings.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-slate-900 hover:bg-amber-500 hover:text-slate-950 transition-colors text-slate-400" aria-label="Facebook link">
                  <Facebook size={16} />
                </a>
              )}
              {settings.linkedin_url && (
                <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-slate-900 hover:bg-amber-500 hover:text-slate-950 transition-colors text-slate-400" aria-label="LinkedIn link">
                  <Linkedin size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">{t('Quick Navigation')}</h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">{t('About PARAMOX')}</Link></li>
              <li><Link to="/products" className="hover:text-amber-400 transition-colors">{t('Product Catalogue')}</Link></li>
              <li><Link to="/industries" className="hover:text-amber-400 transition-colors">{t('Industries We Serve')}</Link></li>
              <li><Link to="/certificates" className="hover:text-amber-400 transition-colors">{t('Our Certifications')}</Link></li>
            </ul>
          </div>

          {/* Help Desk & Contact Col */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">{t('Headquarters')}</h4>
            <ul className="space-y-3 font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">{t(settings.address)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-amber-500" />
                <span className="text-slate-400">{t('Sales Number')}: +{settings.sales_number}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-amber-500" />
                <span className="text-slate-400">{settings.contact_email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">{t('Newsletter Register')}</h4>
            <p className="text-slate-400 leading-normal">
              {t('Subscribe to receiving dispatch schedules, technical briefings, and oil filtration optimization advice.')}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2 font-mono">
              <div className="flex bg-slate-900 rounded-lg p-0.5 border border-slate-800 focus-within:border-amber-500 transition-colors">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('name@company.com')} 
                  required
                  className="w-full bg-transparent px-3 py-2 text-white placeholder-slate-500 border-none outline-none text-xs" 
                />
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-800 text-slate-950 font-bold px-3 rounded-md transition-colors"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
              {status.type === 'success' && (
                <div className="text-emerald-400 text-[11px] leading-snug">{status.msg}</div>
              )}
              {status.type === 'err' && (
                <div className="text-red-400 text-[11px] leading-snug">{status.msg}</div>
              )}
            </form>
          </div>

        </div>

        {/* Lower Legal Line */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-[11px] text-slate-500 font-sans gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-slate-600" />
            <span>&copy; {currentYear} {settings.company_name}. {t(settings.footer_copyright_text || 'All Rights Reserved.')}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-350 transition-colors">{t('Privacy Policy')}</Link>
            <Link to="/terms-conditions" className="hover:text-slate-350 transition-colors">{t('Terms of Use')}</Link>
            <Link to="/disclaimer" className="hover:text-slate-350 transition-colors">{t('Disclaimer')}</Link>
            <Link to="/admin" className="hover:text-amber-500 font-mono text-[10px] font-semibold border-l border-slate-800 pl-4">{t('Admin Login')}</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
