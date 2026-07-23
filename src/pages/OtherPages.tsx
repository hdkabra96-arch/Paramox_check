import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { 
  Building, Award, ShieldAlert, FileText, CheckCircle2,
  Calendar, Flame, Mountain, Zap, Truck, Cpu, Globe
} from 'lucide-react';
import { Industry, Certificate } from '../types';

export default function OtherPages() {
  const location = useLocation();
  const { t, settings } = useApp();

  const [industries, setIndustries] = useState<Industry[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    axios.get('/api/industries').then(res => setIndustries(res.data)).catch(err => console.log(err));
    axios.get('/api/certificates').then(res => setCertificates(res.data)).catch(err => console.log(err));
  }, [location.pathname]);

  const route = location.pathname;

  // 1. INDUSTRIES VIEW
  if (route === '/industries') {
    return (
      <div className="bg-slate-900 text-slate-100 py-16 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('Case Parameters')}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('nav_industries')}</h1>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold">
              {t('Lubrication systems designed to survive soaring temperatures, high mechanical speeds, and heavy shock loading.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div key={ind.id} className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden shadow-2xl font-sans">
                <img src={ind.image_url} alt={t(ind.name)} className="h-48 w-full object-cover border-b border-slate-850" />
                <div className="p-6 space-y-4 text-left">
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wide font-sans">{t(ind.name)}</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{t(ind.description)}</p>
                  
                  <div className="border-t border-slate-900 pt-4 space-y-2 text-[10px] text-slate-400 font-mono">
                    <span className="block uppercase tracking-wider text-amber-500 font-bold">{t('Standard Solutions')}:</span>
                    <ul className="list-disc list-inside space-y-1 font-sans">
                      <li>{t('Differential pressure filtration cycles')}</li>
                      <li>{t('Water separation (demulsibility) optimization')}</li>
                      <li>{t('High Zn-additive extreme anti-wear film')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. CERTIFICATES VIEW
  if (route === '/certificates') {
    return (
      <div className="bg-slate-900 text-slate-100 py-16 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('Quality Standards')}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('nav_certificates')}</h1>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold">
              {t('Review our internationally approved certifications, verifying systematic compliance with ISO safety guidelines.')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert) => (
              <div key={cert.id} className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between font-sans">
                <div>
                  <img src={cert.image_url} alt={t(cert.title)} className="h-48 w-full object-cover border-b border-slate-850 bg-slate-900" />
                  <div className="p-5 space-y-2 text-left">
                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/25 px-2 py-0.5 rounded text-[9px] font-mono tracking-wider font-semibold uppercase">{t(cert.type)} {t('Standard')}</span>
                    <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide leading-snug">{t(cert.title)}</h3>
                    <span className="text-[10px] text-slate-500 font-mono block">{t('Issue')}: {cert.issue_date}</span>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <a 
                    href={cert.file_url}
                    className="bg-slate-905 border border-slate-800 text-slate-400 hover:text-slate-100 w-full py-2 rounded text-xxs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-1.5"
                  >
                    <Award size={12} />
                    <span>{t('View Certificate')}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. LEGAL POLICIES PAGE
  const isPrivacy = route === '/privacy-policy';
  const isTerms = route === '/terms-conditions';
  const isDisclaimer = route === '/disclaimer';

  if (isPrivacy || isTerms || isDisclaimer) {
    let title = '';
    let content = '';

    if (isPrivacy) {
      title = t('Privacy Policy');
      content = t(`At PARAMOX LUBRICANTS PRIVATE LIMITED, accessible from our official application URL, protecting the confidentiality of our visitors represents a prime directive. This policy document outlines the types of data accumulated by our MySQL databases and how we deploy them.

1. DATA COLLECTION
We accumulate contact form information, quote parameters, career CV PDF files, and telephone click logs. We do NOT trade, distribute, or leak your details to secondary organizations.

2. COOKIES AND ANALYSIS
We deploy localized session parameters to retain administrator state and language toggles safely. Clicks on floating call buttons assist our marketing managers in auditing visitor traffic.

3. SECURITY LEAKS
All MySQL queries deploy parameterized Prepared Statements. Administrator passwords undergo solid hashing matrices before registering.`);
    } else if (isTerms) {
      title = t('Terms & Conditions');
      content = t(`Welcome to PARAMOX. These terms establish the general operations rules associated with buying premium lubricants, accessing technical sitemap coordinates, or applying for dealerships.

1. EXCLUSIVITY RIGHTS
Regional distributorship bids submitted on our Portal do not establish binding business obligations. Full formal dealership allocation requires subsequent hPanel auditing and legal execution.

2. SPECIFICATIONS ACCURACIES
Viscosity, flash thresholds, and ASTM ratings displayed in our specification lists represent laboratory batch averages. Actual dispatch grades can feature ±5% tolerance boundaries.

3. SITE USAGE
Users are strictly prohibited from parsing base64 files containing malicious scripts or launching brute-force SQL injections in our API routing routes.`);
    } else {
      title = t('Disclaimer Guide');
      content = t(`The technical briefings, ASTM ratings, and advice listed on the PARAMOX website represent educational material. We do not accept legal liability for machinery wear resulting from incorrect oil grade applications.

1. CONSULTATIONS
Always examine structural OEM equipment guides (e.g. Caterpillar, Komatsu, Siemens) before flushing and filling hydraulic pumps, gear planetary boxes, or electrical transformers with PARAMOX fluids.

2. PDF DOWNLOADS
datasheets and MSDS documents are provided as-is. Always verify batch numbers printed on packaging seals against material safety criteria before operations.`);
    }

    return (
      <div className="bg-slate-900 text-slate-100 py-16 font-sans text-left">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 uppercase tracking-tight font-serif pb-2 border-b border-slate-800">{title}</h1>
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed space-y-4 font-sans whitespace-pre-line">
            {content}
          </div>
          <div className="pt-6 font-mono text-[10px] text-slate-400">
            <span>{t('Last Updated: June 2026')} | {t('Legal Affairs Desk')}, {settings.company_name}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-20 text-center text-xs font-mono text-slate-400">
      {t('Requested page route is currently off sitemap indices.')}
    </div>
  );
}
