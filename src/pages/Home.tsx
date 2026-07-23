import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import axios from 'axios';
import { 
  Flame, Zap, Shield, Cpu, Award, ZapOff, CheckCircle2, 
  ArrowRight, Activity, Users, Globe as GlobeIcon, Calendar, Clock, Sparkles,
  HelpCircle, ChevronDown
} from 'lucide-react';
import { ProductCategory, Product, Testimonial, Industry } from '../types';

export default function Home() {
  const { language, t, settings } = useApp();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqItems = [
    {
      question: "Why should I use your company's engine oil?",
      answer: "Because it's engineered to do more than just lubricate — it protects your engine and the environment at the same time. With our German carbon-reduction technology, you get cleaner engine internals with significantly less carbon and sludge build-up, longer engine life through reduced friction and wear, better fuel efficiency, and genuinely lower emissions. It's premium international-standard formulation, built for Indian driving conditions, at a price made for the Indian market."
    },
    {
      question: "What makes your engine oil different from other brands available in India?",
      answer: "Our engine oils are manufactured using advanced German technology that significantly reduces carbon deposits inside the engine, resulting in cleaner combustion, lower emissions, and better engine longevity."
    },
    {
      question: "What does \"carbon-free\" or \"low-carbon\" engine oil actually mean?",
      answer: "It means our oil is formulated to leave minimal carbon deposits inside the engine during combustion, keeping engine internals cleaner, reducing wear, and lowering harmful emissions."
    },
    {
      question: "Is your engine oil environmentally friendly?",
      answer: "Yes. It's formulated to reduce harmful emissions and carbon residue, making it a more sustainable choice for both your engine and the environment."
    },
    {
      question: "Does using eco-friendly engine oil affect engine performance?",
      answer: "No — it actually improves it. Less carbon build-up means less friction-related wear, smoother running, and often better fuel efficiency and engine life."
    },
    {
      question: "Which vehicles is your engine oil suitable for?",
      answer: "Our engine oil range covers all major grades and is suitable for two-wheelers, cars, and commercial vehicles alike — including all standard viscosity grades (such as 5W-30, 10W-40, 20W-50, and more), so you'll find the right match for your vehicle in our range."
    }
  ];

  // Load resources
  const [slides, setSlides] = useState<any[]>([]);

  useEffect(() => {
    axios.get('/api/categories').then(res => setCategories(res.data)).catch(err => console.log(err));
    axios.get('/api/products?limit=3').then(res => setFeaturedProducts(res.data.slice(0, 3))).catch(err => console.log(err));
    axios.get('/api/testimonials').then(res => setTestimonials(res.data)).catch(err => console.log(err));
    axios.get('/api/industries').then(res => setIndustries(res.data)).catch(err => console.log(err));

    axios.get('/api/sliders').then(res => {
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        const active = res.data.filter((s: any) => s.is_active !== false);
        if (active.length > 0) {
          setSlides(active);
        }
      }
    }).catch(err => console.log('Error loading sliders:', err));
  }, []);

  // Default fallback slides if loading or offline
  const currentSlides = slides.length > 0 ? slides : [
    {
      title: t('hero_title'),
      subtitle: t('hero_subtitle'),
      image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600',
      action_text: t('Explore Range'),
      action_link: '/products'
    },
    {
      title: t('Anti-Wear Hydraulic Oils Matrices'),
      subtitle: t('Premium standard formulations engineered with high-zinc anti-wear modifiers to resist extreme mechanical pressures.'),
      image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600',
      action_text: t('Learn More'),
      action_link: '/products/paramox-hydra-h-68'
    },
    {
      title: t('Extreme Pressure Greases & Fluids'),
      subtitle: t('Uncompromising friction resistance crafted to protect finishing rollers, kilns, and high-speed CNC gears.'),
      image_url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1600',
      action_text: t('Apply for Dealership'),
      action_link: '/dealer'
    }
  ];

  useEffect(() => {
    if (currentSlides.length === 0) return;
    const term = setInterval(() => {
      setActiveSlide(p => (p + 1) % currentSlides.length);
    }, 6000);
    return () => clearInterval(term);
  }, [currentSlides.length]);

  const activeSlideData = currentSlides[activeSlide % currentSlides.length] || currentSlides[0];

  return (
    <div id="home-page" className="bg-slate-900 text-slate-100 overflow-hidden">
      
      {/* HERO SLIDER SECTION WITH ANIMATE PRESENCE */}
      <section className="relative h-[650px] bg-slate-950 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `linear-gradient(to right, rgba(2, 6, 23, 0.75), rgba(2, 6, 23, 0.15)), url(${activeSlideData.image_url || activeSlideData.image})` }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="max-w-3xl text-left">
            {/* Tag info badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/40 text-amber-300 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase mb-5 shadow-sm"
            >
              <Sparkles size={12} className="text-amber-400" />
              <span>{t('ISO 9001:2015 Blending Facility')}</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight uppercase font-sans drop-shadow-xl"
              style={{ color: '#ffffff' }}
            >
              {activeSlideData.title}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base sm:text-lg mb-8 leading-relaxed font-sans font-medium max-w-2xl drop-shadow-md"
              style={{ color: '#e2e8f0' }}
            >
              {activeSlideData.subtitle}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link 
                to={activeSlideData.action_link || activeSlideData.link || '/products'}
                className="bg-amber-500 hover:bg-amber-600 font-bold px-7 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all font-mono shadow-lg shadow-amber-500/20 cursor-pointer"
                style={{ color: '#0f172a' }}
              >
                {activeSlideData.action_text || activeSlideData.action || t('Explore Range')}
              </Link>
              <Link
                to="/contact"
                className="font-bold px-7 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all font-mono backdrop-blur-md cursor-pointer border shadow-lg hover:border-amber-500/50"
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  borderColor: 'rgba(100, 116, 139, 0.6)',
                  color: '#ffffff'
                }}
              >
                {t('Consulting Desk')}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {currentSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${activeSlide === idx ? 'w-8 bg-amber-500' : 'w-2.5'}`}
              style={{ backgroundColor: activeSlide === idx ? undefined : 'rgba(255, 255, 255, 0.4)' }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* CORE BRAND STATISTICS COUNTERS */}
      <section className="bg-slate-950/70 border-b border-slate-900 py-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-500 font-mono">15,000+</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">{t('stat1_title')} (MT)</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-mono">650+</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">{t('stat2_title')}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-mono">120+</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">{t('stat3_title')}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-500 font-mono">25+</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">{t('stat4_title')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE COMPANY PROPOSITION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src={settings?.home_about_image || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=650"} 
              alt="Quality Blending Facility" 
              className="rounded-2xl border border-slate-800 shadow-2xl object-cover h-[450px] w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-2xl hidden sm:block max-w-[240px]">
              <div className="flex gap-3">
                <Award className="text-amber-500 flex-shrink-0 mt-1" size={24} />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-100 uppercase tracking-wider">{t('ISO Accreditor')}</div>
                  <div className="text-[10px] text-slate-400 leading-normal">{t('Full compliance under system audits for safety and performance guidelines.')}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('About PARAMOX')}</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans uppercase">{t('A Leader in Heavy Blending Technology')}</h2>
            <p className="text-slate-200 text-sm leading-relaxed font-sans font-medium">
              {t('Paramox is an experienced and progressive automotive and industrial lubricants manufacturing organization dedicated to providing consistent quality and service to its wide range of customers in pan India and UAE countries')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-sans">
              <div className="flex gap-2">
                <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                <span className="text-slate-200">{t('Formulated in an ISO-accredited lab')}</span>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                <span className="text-slate-200">{t('Friction-reducing zinc additives')}</span>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                <span className="text-slate-200">{t('Extreme-pressure shock protection')}</span>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                <span className="text-slate-200">{t('Full batch testing for total quality compliance')}</span>
              </div>
            </div>

            <div className="pt-6">
              <Link 
                to="/about" 
                className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-600 text-xs font-mono font-bold tracking-wider uppercase select-none"
              >
                <span>{t('Read corporate history')}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE PRODUCT CATEGORIES VIEW */}
      <section className="bg-slate-950 py-24 border-t border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">{t('category_heading')}</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('category_heading')}</h2>
            <p className="text-slate-400 text-xs sm:text-sm font-sans font-semibold leading-relaxed">
              {t('category_subheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                to={`/products?category=${cat.slug}`}
                className="group bg-slate-900 hover:bg-slate-800/80 border border-slate-800 rounded-xl p-6 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-amber-400 w-11 h-11 flex items-center justify-center group-hover:text-amber-300 group-hover:scale-105 transition-all">
                    <Activity size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 tracking-wide uppercase font-sans group-hover:text-amber-400 transition-colors">{t(cat.name)}</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{t(cat.description)}</p>
                </div>
                <div className="pt-6 flex items-center gap-1.5 text-[10px] text-amber-400 font-mono tracking-widest uppercase font-bold group-hover:gap-2.5 transition-all">
                  <span>{t('Browse Category')}</span>
                  <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE PARAMOX (BENTO INSPIRED FEAUTRE BLOCK) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">{t('The PARAMOX Advantage')}</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('why_choose_title')}</h2>
          <p className="text-slate-400 text-sm font-sans font-semibold">
            {t('Uncompromising chemical integrity. Engineered for high performance in modern industrial setups.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 space-y-4">
            <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl w-12 h-12 flex items-center justify-center text-amber-500">
              <Zap size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Thermal Efficiency')}</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              {t('High-viscosity-index base stocks preserve consistent fluid film thicknesses and avoid varnish failure even under extreme heat thresholds.')}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 space-y-4">
            <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl w-12 h-12 flex items-center justify-center text-amber-500">
              <Shield size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Machinery Protection')}</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              {t('Active chemistry bonds to sliding elements, reducing direct friction, avoiding corrosion, and elongating hydraulic component service life.')}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 space-y-4">
            <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl w-12 h-12 flex items-center justify-center text-amber-500">
              <Cpu size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Advanced Additives')}</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              {t('Formulated with advanced anti-washout polymerics, antioxidant inhibitors, and extreme pressure components for absolute safety.')}
            </p>
          </div>

        </div>

        {/* INTERACTIVE TECHNOLOGY DEEP-DIVE (FAQ) */}
        <div className="mt-20 border-t border-slate-800/60 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase font-bold">
                <HelpCircle size={12} />
                <span>{t('Technology Deep-Dive')}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100 uppercase leading-tight font-sans">
                {t('Understanding Low-Carbon Engine Oils')}
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                {t('Our engine oils are engineered with advanced German carbon-reduction technology. Discover why reducing combustion sludge is the single most important factor for vehicle longevity and emissions control in Indian driving conditions.')}
              </p>
              <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-3">
                <div className="text-xs font-bold text-amber-500 uppercase font-mono tracking-wide">
                  {t('German Additive Matrix')}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {t('By reducing carbon deposits on engine valves, pistons, and turbochargers, PARAMOX technology ensures that your vehicle runs like new, while contributing to a significantly lower carbon footprint.')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {faqItems.map((item, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div 
                    key={index}
                    className="bg-slate-950/50 hover:bg-slate-950 border border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 group"
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors font-sans">
                        {t(item.question)}
                      </span>
                      <span className={`p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-amber-400 group-hover:border-amber-500/30 transition-all ${isOpen ? 'rotate-180 text-amber-500 border-amber-500/30' : ''}`}>
                        <ChevronDown size={14} />
                      </span>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="px-6 pb-6 pt-1 border-t border-slate-900/60 text-[11px] sm:text-xs text-slate-350 leading-relaxed font-sans font-medium">
                            {t(item.answer)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* INDUSTRIES SECTOR NAVIGATION */}
      <section className="bg-slate-950 py-24 border-t border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-between flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div className="space-y-4 max-w-2xl text-left">
              <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">{t('Industrial Environments')}</div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('nav_industries')}</h2>
              <p className="text-slate-400 text-sm font-sans font-semibold">
                {t('Custom lubricants formulated for absolute reliability under demanding industrial sectors.')}
              </p>
            </div>
            <Link 
              to="/industries" 
              className="bg-slate-900 border border-slate-800 text-slate-100 font-semibold font-mono tracking-wider px-5 py-2.5 rounded-lg text-xs uppercase hover:bg-slate-800 transition-colors max-w-max select-none"
            >
              {t('View Industries')}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.slice(0, 3).map((ind) => (
              <div 
                key={ind.id} 
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <img src={ind.image_url} alt={t(ind.name)} className="h-44 w-full object-cover border-b border-slate-800" />
                  <div className="p-6 space-y-3 text-left">
                    <h3 className="text-sm font-bold text-slate-100 tracking-wide uppercase font-sans">{t(ind.name)}</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{t(ind.description)}</p>
                  </div>
                </div>
                <div className="p-6 pt-0 text-left">
                  <Link 
                    to="/industries" 
                    className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono tracking-widest uppercase font-bold hover:text-amber-300"
                  >
                    <span>{t('Analyze Case Parameters')}</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL TESTIMONIAL FEEDBACK BOARDS */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">{t('Client Verifications')}</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('Trusted by Engineers')}</h2>
          <p className="text-slate-400 text-sm font-sans font-semibold">
            {t('See how PARAMOX lubricants improve efficiency and minimize equipment downtime across steel, mining, and cement mills.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div key={test.id} className="bg-slate-950 border border-slate-800 rounded-xl p-8 flex flex-col justify-between text-left">
              <p className="text-slate-200 italic text-[11px] sm:text-xs leading-relaxed font-sans mb-6">
                "{t(test.content)}"
              </p>
              <div className="border-t border-slate-900 pt-4 flex justify-between items-center text-xs">
                <div>
                  <div className="font-bold text-slate-100 text-[11px]">{t(test.name)}</div>
                  <div className="text-[10px] text-slate-400">{t(test.position)}, <span className="font-medium text-amber-500/80">{t(test.company)}</span></div>
                </div>
                <div className="text-amber-400 font-bold tracking-wide text-xs">★ {test.rating}.0</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK CONVERT INQUIRY CONTACT BLOCK */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-radial-gradient from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-14 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">{t('Consulting Desk')}</div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-100 uppercase">{t('Need a tailor-made lube formulation?')}</h2>
            <p className="text-slate-400 text-xs sm:text-sm font-sans font-semibold leading-relaxed">
              {t('We specialize in custom synthesize lubricants for exact high-temp kins, chemical factories, CNC metalworks, and power sub-stations. Speak directly with our laboratory desk.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 w-full lg:w-auto">
            <Link 
              to="/contact" 
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-7 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all font-mono text-center w-full sm:w-auto"
            >
              {t('Get Consultation')}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
