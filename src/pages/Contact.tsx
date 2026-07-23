import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle, Navigation, ExternalLink, Sliders } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { OfficeAddress } from '../types';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY.trim().length > 10;

export default function Contact() {
  const { t, settings, trackClick, baseTheme } = useApp();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'Industrial Inquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'err' | null, msg: string }>({ type: null, msg: '' });
  const [addresses, setAddresses] = useState<OfficeAddress[]>([]);

  useEffect(() => {
    axios.get('/api/addresses')
      .then(res => {
        if (Array.isArray(res.data)) {
          setAddresses(res.data);
        }
      })
      .catch(err => console.error('Failed to fetch addresses', err));
  }, []);

  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref === 'quote') {
      setFormData(prev => ({ ...prev, subject: 'Immediate Price Quote Request', message: 'I require urgent pricing details for your lubricant packaging.' }));
    }
  }, [searchParams]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    trackClick('quote_click', `Contact Inquiry Filed by: ${formData.email}`);
    try {
      const res = await axios.post('/api/contact', formData);
      if (res.data.success) {
        setStatus({ type: 'success', msg: res.data.message });
        setFormData({ name: '', email: '', phone: '', subject: 'Industrial Inquiry', message: '' });
      } else {
        setStatus({ type: 'err', msg: 'Submission encountered an error.' });
      }
    } catch (e: any) {
      setStatus({ type: 'err', msg: e.response?.data?.error || 'Contact submission failed.' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setStatus({ type: null, msg: '' }), 5000);
    }
  };

  return (
    <div id="contact-page" className="bg-slate-900 text-slate-100 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Upper Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 font-sans">
          <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('Get in Touch')}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('nav_contact')}</h1>
          <p className="text-slate-400 text-xs sm:text-sm font-semibold">
            {t('Contact our laboratory desk or get corporate sales pricing.')}
          </p>
        </div>

        {/* Info Cards vs Contact Form */}
        {(() => {
          const primaryAddress = addresses.find(a => a.is_primary) || addresses[0] || {
            id: 'default',
            title: 'Manufacturing Blending Plant',
            address_text: settings.address || 'Plot No. 99, GIDC, Gujarat, India',
            is_primary: true
          };
          const secondaryAddresses = addresses.filter(a => a.id !== primaryAddress.id);

          return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-6">
              
              {/* Card directory */}
              <div className="space-y-6 font-sans">
                <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400">{t('Headquarters Directory')}</h3>

                {/* Primary Address Card */}
                <div className="bg-slate-950 border border-amber-500/20 p-6 rounded-xl space-y-4 shadow-lg shadow-amber-500/5 relative overflow-hidden">
                  <div className="absolute top-2 right-2 bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">
                    {t('Primary')}
                  </div>
                  <div className="flex gap-3 items-start">
                    <MapPin className="text-amber-500 mt-1 flex-shrink-0" size={18} />
                    <div className="text-xs space-y-1 text-left">
                      <h4 className="text-[11px] font-bold text-slate-100 uppercase font-mono tracking-wider">{t(primaryAddress.title)}</h4>
                      <p className="text-slate-300 leading-relaxed font-sans">{t(primaryAddress.address_text)}</p>
                    </div>
                  </div>
                </div>

                {/* Secondary Address Cards */}
                {secondaryAddresses.map((addr) => (
                  <div key={addr.id} className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-4 relative overflow-hidden">
                    <div className="absolute top-2 right-2 bg-slate-850/60 border border-slate-800 text-slate-400 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">
                      {t('Secondary')}
                    </div>
                    <div className="flex gap-3 items-start">
                      <MapPin className="text-slate-500 mt-1 flex-shrink-0" size={18} />
                      <div className="text-xs space-y-1 text-left">
                        <h4 className="text-[11px] font-bold text-slate-100 uppercase font-mono tracking-wider">{t(addr.title)}</h4>
                        <p className="text-slate-400 leading-relaxed font-sans">{t(addr.address_text)}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Contact Phone & Email Cards */}
                <div className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-4">
                  <div className="flex gap-3 items-center">
                    <Phone className="text-amber-500" size={18} />
                    <div className="text-xs space-y-1 text-left">
                      <h4 className="text-[11px] font-bold text-slate-100 uppercase font-mono tracking-wider">{t('Direct Toll Desk')}</h4>
                      <p className="text-slate-300 leading-relaxed font-sans">{t('Sales')}: +{settings.sales_number || '919876543210'}</p>
                      <p className="text-slate-400 leading-relaxed font-sans">{t('Support')}: +{settings.support_number || '919876543211'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-4">
                  <div className="flex gap-3 items-center">
                    <Mail className="text-amber-500" size={18} />
                    <div className="text-xs space-y-1 text-left">
                      <h4 className="text-[11px] font-bold text-slate-100 uppercase font-mono tracking-wider">{t('Digital Dispatch Contact')}</h4>
                      <p className="text-slate-300 leading-relaxed font-sans">{settings.contact_email || 'info@paramoxlubricants.com'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form container transformed into Premium Map & Location Navigator */}
              <div className="lg:col-span-2 bg-slate-950 border border-slate-850 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] text-amber-500 font-mono font-bold tracking-wider uppercase bg-amber-500/10 px-2.5 py-1 rounded">
                      {t('GPS Localization')}
                    </span>
                    <h2 className="text-base font-mono font-bold tracking-wider uppercase text-slate-100 mt-1.5 font-sans">
                      {t('Plant & Headquarters Location')}
                    </h2>
                    <span className="text-[10px] text-slate-400 block font-sans">
                      {t('Real-time visual map placement of the main blending plant.')}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <a 
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(primaryAddress.address_text)}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-amber-500 hover:bg-amber-600 transition-colors text-slate-950 font-bold font-mono text-[10px] tracking-wider uppercase px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow"
                    >
                      <Navigation size={12} />
                      {t('Get Directions')}
                    </a>
                  </div>
                </div>

                {/* Map Canvas with automatic API Key state routing */}
                {hasValidKey ? (
                  <APIProvider apiKey={API_KEY} version="weekly">
                    <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-2xl border border-slate-800 relative bg-slate-900 font-sans">
                      <Map
                        defaultCenter={{ lat: 22.9584, lng: 72.6311 }}
                        defaultZoom={15}
                        mapId="DEMO_MAP_ID"
                        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                        style={{ width: '100%', height: '100%' }}
                      >
                        <AdvancedMarker position={{ lat: 22.9584, lng: 72.6311 }} title={primaryAddress.title}>
                          <Pin background="#f59e0b" glyphColor="#020617" borderColor="#f59e0b" />
                        </AdvancedMarker>
                      </Map>
                      <div className="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-mono text-emerald-400 font-semibold flex items-center gap-1.5 shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {t('Premium WebGL Map Active')}
                      </div>
                    </div>
                  </APIProvider>
                ) : (
                  <div className="space-y-4">
                    {/* Styled fall back interactive map display */}
                    <div className="w-full h-[380px] rounded-xl overflow-hidden shadow-2xl border border-slate-850 relative bg-slate-900 group">
                      <iframe
                        title={t("Manufacturing Blending Plant Location Map")}
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(primaryAddress.address_text)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                        className={`w-full h-full border-0 opacity-90 ${baseTheme === 'dark' ? 'filter invert contrast-115 saturate-75' : ''}`}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                      <div className="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-mono text-amber-500 font-semibold flex items-center gap-1.5 shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {t('Standard Interactive Map Active')}
                      </div>
                    </div>

                    {/* API Key Setup Instructions Panel */}
                    <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-xl space-y-3 font-sans">
                      <div className="flex items-start gap-2.5 text-[10px]">
                        <HelpCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={15} />
                        <div className="space-y-1">
                          <span className="text-white font-bold font-mono tracking-wide uppercase block">
                            {t('Want to unlock Dynamic WebGL Vector Maps & Directions Tracking?')}
                          </span>
                          <p className="text-slate-400 font-sans leading-relaxed">
                            {t('To add your Google Maps API key and utilize full WebGL markers:')}
                          </p>
                          <ol className="list-decimal pl-4 space-y-1 mt-1 text-slate-450 font-sans leading-relaxed">
                            <li>
                              {t('Obtain a valid Platform Key from the')}{' '}
                              <a 
                                href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-amber-500 underline hover:text-amber-400 font-mono"
                              >
                                Google Maps Console
                              </a>
                            </li>
                            <li>
                              {t('Open Settings (gear icon, top-right corner)')}
                            </li>
                            <li>
                              {t('Select Secrets tab, click New Secret')}
                            </li>
                            <li>
                              {t('Type name GOOGLE_MAPS_PLATFORM_KEY')}
                            </li>
                            <li>
                              {t('Paste your GCP Map API Key as the secret value and save.')}
                            </li>
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}
