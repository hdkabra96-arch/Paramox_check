import React from 'react';
import { useApp } from '../context/AppContext';
import { Award, Shield, CheckCircle, Clock } from 'lucide-react';

export default function About() {
  const { t, settings } = useApp();

  return (
    <div id="about-page" className="bg-slate-900 text-slate-100 py-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">{t('Who We Are')}</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('nav_about')}</h1>
          <p className="text-slate-200 text-sm leading-relaxed font-semibold">
            {t('Pioneering structural lubrication engineered with pure base formulations and innovative zinc-additive systems.')}
          </p>
        </div>

        {/* Story details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-left">
            <h2 className="text-2xl font-bold text-slate-100 uppercase tracking-tight">{t('Our Blending Capabilities')}</h2>
            <p className="text-[13px] text-slate-200 leading-relaxed font-sans font-medium">
              {t('Paramox is an experienced and progressive automotive and industrial lubricants manufacturing organization dedicated to providing consistent quality and service to its wide range of customers in pan India and UAE countries.')}
            </p>
            <p className="text-[13px] text-slate-200 leading-relaxed font-sans">
              {t('A group of highly technocrats backed by relevant experience has carefully formulated all Paramox’s products from advanced additive technology and carefully selected premium virgin base oils, through rigorous analysis and testing, which are then manufactured to meet and exceed the requirements of national and International standards of respective products, in our state of art oil blending plant following well documented quality assurance program which ensures quality checks , in our well equipped laboratory, right form of raw materials to intermediate stages of production to finished products.')}
            </p>
            <p className="text-[13px] text-slate-200 leading-relaxed font-sans">
              {t('Customer is our first priority and customer’s satisfaction is our motto. This philosophy along with your continued support has enabled Paramox Pvt Ltd to show consistent growth year after year its incorporation. We are successfully marketing our products under the trade name “Paramox” which are known for its quality and performance. Our R&D centre is located at Surat and is not only optimizing the existing products with the best performance but also developing a new range of products according to requirement.')}
            </p>
          </div>
          <div>
            <img 
              src={settings?.about_capabilities_image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=650"} 
              alt="Automated Blending Plant" 
              className="rounded-2xl border border-slate-800 shadow-2xl object-cover h-[350px] w-full"
            />
          </div>
        </div>

        {/* Corporate Philosophy */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <div className="text-amber-500 font-bold font-mono text-sm uppercase">{t('1. Our Vision')}</div>
            <p className="text-[11px] text-slate-200 leading-relaxed font-sans">
              {t('To remain the globally selected enterprise house for premium industrial lubrications, helping factories minimize maintenance schedules.')}
            </p>
          </div>
          <div className="space-y-3">
            <div className="text-amber-500 font-bold font-mono text-sm uppercase">{t('2. Our Mission')}</div>
            <p className="text-[11px] text-slate-200 leading-relaxed font-sans">
              {t('Deploying strict chemical practices, raw material testing, and expert additive blending to prolong the operational limits of industrial machinery.')}
            </p>
          </div>
          <div className="space-y-3">
            <div className="text-amber-500 font-bold font-mono text-sm uppercase">{t('3. Pure Integrity')}</div>
            <p className="text-[11px] text-slate-200 leading-relaxed font-sans">
              {t('We operate with full commercial transparency — providing complete, downloadable Material Safety (MSDS) and Technical Datasheets (TDS).')}
            </p>
          </div>
        </div>

        {/* Manufacturing certifications details */}
        <div className="border-t border-slate-800 pt-16 grid grid-cols-1 md:grid-cols-2 gap-12 font-sans text-left">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Research, Development, & Lab Benchmarks')}</h3>
            <p className="text-[11px] sm:text-xs text-slate-200 leading-relaxed font-sans">
              {t('Our lab features computerized kinematic viscometers, density meters, gas chromatography analysts, and dropping point evaluation boxes. We test every oil batch for:')}
            </p>
            <ul className="text-xs text-slate-200 space-y-2 font-mono">
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-amber-500" /> {t('Kinematic viscosity stability')}</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-amber-500" /> {t('Extreme-pressure weld loads')}</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-amber-500" /> {t('Interlocking seal elastomer compatibility')}</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-amber-500" /> {t('Electric voltage breakdown thresholds')}</li>
            </ul>
          </div>
          <div className="flex flex-col justify-center bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4">
            <div className="flex gap-4 items-start">
              <Award className="text-amber-500 mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Registered ISO Blending Center')}</h4>
                <p className="text-[11px] text-slate-200 leading-relaxed font-sans mt-1">
                  {t('PARAMOX Blending Facilities fully comply with the provisions outlined by the International Standards Organization (ISO 9001:2015 and ISO 14001:2015).')}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
