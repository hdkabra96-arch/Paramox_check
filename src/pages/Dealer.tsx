import React, { useState } from 'react';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { Award, ShieldAlert, Users, Send } from 'lucide-react';

export default function Dealer() {
  const { t, trackClick } = useApp();
  const [formData, setFormData] = useState({ company_name: '', contact_person: '', mobile_number: '', email: '', state: 'Maharashtra', city: '', business_type: 'Distributor', annual_volume: '10 to 50 Lakhs', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'err' | null, msg: string }>({ type: null, msg: '' });

  const states = ['Gujarat', 'Maharashtra', 'Delhi NCR', 'Rajasthan', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal', 'Andhra Pradesh', 'Other'];

  const handleDealerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.company_name || !formData.contact_person || !formData.mobile_number || !formData.email) {
      setFormStatus({ type: 'err', msg: 'Please provide all mandatory details such as company, contact person, mobile and email.' });
      return;
    }

    setSubmitting(true);
    trackClick('quote_click', `Becoming Dealer: Filed application for ${formData.company_name}`);

    try {
      const res = await axios.post('/api/dealer-inquiry', formData);
      if (res.data.success) {
        setFormStatus({ type: 'success', msg: res.data.message });
        setFormData({ company_name: '', contact_person: '', mobile_number: '', email: '', state: 'Maharashtra', city: '', business_type: 'Distributor', annual_volume: '10 to 50 Lakhs', message: '' });
      } else {
        setFormStatus({ type: 'err', msg: 'Failed to process inquiry.' });
      }
    } catch (e: any) {
      setFormStatus({ type: 'err', msg: e.response?.data?.error || 'Registration failed.' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setFormStatus({ type: null, msg: '' }), 6000);
    }
  };

  return (
    <div id="dealer-page" className="bg-slate-900 text-slate-100 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Upper Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 font-sans">
          <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('Become our Partner')}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white uppercase">{t('nav_dealer')}</h1>
          <p className="text-slate-450 text-xs sm:text-sm font-semibold">
            {t('Join the PARAMOX business nexus and secure exclusive regional distribution advantages.')}
          </p>
        </div>

        {/* Lower layout grids */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-6">
          
          {/* Values Cards */}
          <div className="lg:col-span-1 space-y-6 font-sans">
            <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400">{t('The Dealer Advantage')}</h3>
            
            <div className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-3">
              <Award className="text-amber-500" size={20} />
              <h4 className="text-xs font-bold text-slate-100 uppercase font-mono">{t('Exclusive Territories')}</h4>
              <p className="text-[10px] text-slate-450 leading-relaxed font-sans">{t('We allocate clear geographical distribution rights, avoiding localized price undercut wars and securing high ROI.')}</p>
            </div>

            <div className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-3">
              <Users className="text-amber-500" size={20} />
              <h4 className="text-xs font-bold text-slate-100 uppercase font-mono">{t('Sales Collaterals & TDS')}</h4>
              <p className="text-[10px] text-slate-450 leading-relaxed font-sans">{t('Receive high-quality physical catalogs, structural specification cards, ISO brochures, and corporate lab backings.')}</p>
            </div>

            <div className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-3">
              <ShieldAlert className="text-amber-500" size={20} />
              <h4 className="text-xs font-bold text-slate-100 uppercase font-mono">{t('Credit terms option')}</h4>
              <p className="text-[10px] text-slate-450 leading-relaxed font-sans">{t('Approved corporate distributors qualify for standardized financial credit policies upon annual volume reviews.')}</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h2 className="text-sm font-mono font-bold tracking-wider uppercase text-white">{t('Dealer Application Form')}</h2>
              <span className="text-[10px] text-slate-455 block font-sans">{t('Registered applications will pass through GIDC managerial compliance screens.')}</span>
            </div>

            <form onSubmit={handleDealerSubmit} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Company Name')}</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.company_name}
                    onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                    placeholder={t('Enter registered firm')} 
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Contact Person Name')}</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.contact_person}
                    onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                    placeholder={t('Enter name')} 
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Mobile Number')}</label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.mobile_number}
                    onChange={(e) => setFormData({ ...formData, mobile_number: e.target.value })}
                    placeholder="+91" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Business Email')}</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@company.com" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Dealer Location State')}</label>
                  <select 
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none font-sans"
                  >
                    {states.map((st, i) => (
                      <option key={i} value={st}>{t(st)}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('City / District')}</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder={t('Enter city')} 
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Business Category')}</label>
                  <select 
                    value={formData.business_type}
                    onChange={(e) => setFormData({ ...formData, business_type: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none font-sans"
                  >
                    <option value="Distributor">{t('Distributor')}</option>
                    <option value="Retailer Store">{t('Retailer Store')}</option>
                    <option value="Industrial Trader">{t('Industrial Trader')}</option>
                    <option value="OEM Manufacturer">{t('OEM Manufacturer')}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1 text-[11px]">
                <label className="text-slate-400 text-xs font-semibold">{t('Expected Annual Purchase Volume')}</label>
                <select 
                  value={formData.annual_volume}
                  onChange={(e) => setFormData({ ...formData, annual_volume: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none font-sans"
                >
                  <option value="Under 10 Lakhs INR">{t('Under 10 Lakhs INR')}</option>
                  <option value="10 to 50 Lakhs INR">{t('10 to 50 Lakhs INR')}</option>
                  <option value="50 Lakhs to 2 Crores INR">{t('50 Lakhs to 2 Crores INR')}</option>
                  <option value="Over 2 Crores INR">{t('Over 2 Crores INR')}</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-medium">{t('Business Experience Details / Notes')}</label>
                <textarea 
                  rows={4} 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t('Tell us about existing petroleum product lines, warehouse logistics, or active sales fleets...')} 
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-655 focus:border-amber-500 focus:outline-none font-sans" 
                />
              </div>

              {formStatus.type === 'success' && (
                <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-[11px] leading-relaxed font-sans">
                  {t(formStatus.msg)}
                </div>
              )}
              {formStatus.type === 'err' && (
                <div className="bg-red-950/40 border border-red-500/35 text-red-500 p-4 rounded-xl text-[11px] leading-relaxed font-sans">
                  {t(formStatus.msg)}
                </div>
              )}

              <button 
                type="submit" 
                disabled={submitting}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-805 text-slate-950 font-bold tracking-wider uppercase font-sans w-full py-4 rounded-xl text-center shadow cursor-pointer"
              >
                {submitting ? t('Registering application...') : t('Submit Dealer Bid Inquiry')}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
