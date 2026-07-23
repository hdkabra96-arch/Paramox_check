import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import axios from 'axios';
import { 
  FileText, ArrowLeft, MessageSquare, Phone, Send, Info, ChevronRight, 
  Sparkles, CheckCircle2, DownloadCloud, Award, ShieldAlert, ShoppingBag, Share2
} from 'lucide-react';
import { Product } from '../types';

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { settings, trackClick, t } = useApp();
  const [productData, setProductData] = useState<{ product: Product, related: any[] } | null>(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);

  // Zoom on Hover Coordinates
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Sticky CTA visible on scroll
  const [showSticky, setShowSticky] = useState(false);

  // Quote form state
  const [quoteForm, setQuoteForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    company: '',
    city: '',
    quantity: '210 Litres (Barrel)', 
    message: '' 
  });
  const [quoteStatus, setQuoteStatus] = useState<{ type: 'success' | 'err' | null, msg: string }>({ type: null, msg: '' });
  const [quoteSubmit, setQuoteSubmit] = useState(false);

  // Load product data
  useEffect(() => {
    setLoading(true);
    axios.get(`/api/product/${slug}`)
      .then(res => {
        setProductData(res.data);
        setActiveImage(res.data.product.images[0] || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800');
        setLoading(false);
      })
      .catch(err => {
        console.log('Error fetching product specs:', err);
        setLoading(false);
      });
  }, [slug]);

  // Handle scroll to toggle Sticky CTA
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SEO and Schema.org JSON-LD injector
  useEffect(() => {
    if (productData?.product) {
      const p = productData.product;
      // Update browser tab title
      document.title = p.seo_title || `${p.name} | ${p.grade || ''} Premium Lubricants`;
      
      // Inject Schema.org Product JSON
      const schema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": p.name,
        "image": p.images,
        "description": p.short_description,
        "brand": {
          "@type": "Brand",
          "name": "PARAMOX"
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "INR",
          "lowPrice": "150",
          "highPrice": "50000",
          "offerCount": p.packaging_sizes.length.toString()
        }
      };

      const scriptId = 'product-jsonld-schema';
      let script = document.getElementById(scriptId) as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.innerHTML = JSON.stringify(schema);

      return () => {
        const scriptToRemove = document.getElementById(scriptId);
        if (scriptToRemove) scriptToRemove.remove();
      };
    }
  }, [productData]);

  if (loading) {
    return (
      <div className="bg-slate-900 text-slate-400 py-32 text-center text-xs font-mono">
        {t('Retrieving lubricant technical parameters...')}
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="bg-slate-900 text-slate-100 py-24 text-center max-w-sm mx-auto space-y-4 font-sans">
        <h2 className="text-lg font-bold uppercase font-mono">{t('Formula Not Found')}</h2>
        <p className="text-xs text-slate-400">{t('The product slug you are requesting was not indexed. Back to products.')}</p>
        <Link to="/products" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs font-mono">{t('Search Directory')}</Link>
      </div>
    );
  }

  const { product, related } = productData;

  // Custom Zoom on Hover handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transform: 'scale(1.8)',
      transformOrigin: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transform: 'scale(1)',
      transformOrigin: 'center'
    });
  };

  // Enquiry Form submission
  const handleSendQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.email) return;
    setQuoteSubmit(true);
    trackClick('quote_click', `Enquiry Form Filed for Product: ${product.name}`);
    try {
      const res = await axios.post('/api/quote-request', {
        ...quoteForm,
        product_name: product.name,
        message: `Company: ${quoteForm.company}. City: ${quoteForm.city}. Message: ${quoteForm.message}`
      });
      if (res.data.success) {
        setQuoteStatus({ type: 'success', msg: t('Your enquiry has been filed. Our specialist will contact you shortly.') });
        setQuoteForm({ name: '', email: '', phone: '', company: '', city: '', quantity: '210 Litres (Barrel)', message: '' });
      } else {
        setQuoteStatus({ type: 'err', msg: 'Submission failed.' });
      }
    } catch (e: any) {
      setQuoteStatus({ type: 'err', msg: e.response?.data?.error || 'Submission Failed.' });
    } finally {
      setQuoteSubmit(false);
      setTimeout(() => setQuoteStatus({ type: null, msg: '' }), 6000);
    }
  };

  // WhatsApp Trigger
  const handleProductWhatsapp = () => {
    trackClick('whatsapp_click', `Inquired on WhatsApp for Product: ${product.name}`);
    const msg = `Hello,

I am interested in:
Product: ${product.name}
Grade: ${product.grade || 'Standard'}
Specs: ${product.api_standard || ''} ${product.jaso_standard || ''}

Please share pricing and dealer details.`;
    const val = encodeURIComponent(msg);
    window.open(`https://wa.me/${settings.whatsapp_number}?text=${val}`, '_blank');
  };

  // Smooth scroll to enquiry section
  const scrollToEnquiry = () => {
    const element = document.getElementById('enquiry-form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate Typical Properties with Smart Fallbacks
  const typicalProps = product.typical_properties || product.technical_specifications?.map((spec, idx) => ({
    parameter: spec.param_name,
    test_method: 'ASTM D445',
    unit: spec.param_name.toLowerCase().includes('viscosity') ? 'cSt' : '-',
    value: spec.param_value
  })) || [];

  return (
    <div id="product-details-page" className="bg-slate-950 text-slate-100 min-h-screen font-sans pb-24">
      
      {/* Breadcrumb Section */}
      <div className="bg-slate-900 border-b border-slate-800 py-4 font-mono text-[10px] uppercase tracking-wider text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-amber-500 transition-colors">{t('Home')}</Link>
            <ChevronRight size={10} className="text-slate-600" />
            <Link to="/products" className="hover:text-amber-500 transition-colors">{t('Products')}</Link>
            <ChevronRight size={10} className="text-slate-600" />
            <span className="text-slate-500">{t(product.category)}</span>
            <ChevronRight size={10} className="text-slate-600" />
            <span className="text-amber-500 font-bold">{t(product.name)}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 mt-8">
        
        {/* Upper Title / Hero Section with Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Gallery Block */}
          <div className="space-y-4">
            {/* Main Interactive Zoom Box */}
            <div 
              ref={imageContainerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="aspect-square bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative shadow-2xl cursor-zoom-in"
            >
              <img 
                src={activeImage} 
                alt={t(product.name)} 
                style={zoomStyle}
                className="w-full h-full object-contain transition-transform duration-100 ease-out p-8" 
              />
              <div className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 rounded-lg px-2.5 py-1 text-[9px] uppercase tracking-widest font-mono text-slate-400">
                {t('Hover to Zoom')}
              </div>
            </div>

            {/* Slider / Thumbnails Selection */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto py-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border transition-all flex-shrink-0 bg-slate-900 p-2 ${activeImage === img ? 'border-amber-500 scale-105 shadow-md shadow-amber-500/20' : 'border-slate-800 hover:border-slate-700'}`}
                  >
                    <img src={img} alt="Product Thumbnail" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Parameters summary (Hero specs) */}
          <div className="space-y-6 flex flex-col justify-center text-left">
            <div className="space-y-3">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/35 px-2.5 py-1 rounded text-[10px] font-mono tracking-widest uppercase font-bold inline-block">
                {t(product.category)}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 uppercase tracking-tight leading-tight font-sans">
                {t(product.name)}
              </h1>
              {product.grade && (
                <div className="text-xl sm:text-2xl font-mono text-amber-500 font-bold tracking-tight">
                  {product.grade}
                </div>
              )}
              {(product.api_standard || product.jaso_standard) && (
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {product.api_standard ? `Specifications: ${product.api_standard}` : ''}
                  {product.jaso_standard ? ` | ${product.jaso_standard}` : ''}
                </p>
              )}
            </div>

            <p className="text-slate-200 text-sm leading-relaxed font-sans">{t(product.short_description)}</p>

            {/* Action Buttons Matrix */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-wrap gap-4 items-center justify-between">
              <div className="text-xs">
                <span className="block text-slate-400 font-mono text-[9px] uppercase tracking-wider">{t('Available Packs')}</span>
                <span className="text-slate-100 font-bold block mt-1">
                  {product.packaging_sizes ? product.packaging_sizes.map(size => t(size)).join(' | ') : t('Bulk/Pails/Barrels')}
                </span>
              </div>
              
              <div className="flex gap-2 w-full sm:w-auto pt-2 sm:pt-0">
                <button
                  onClick={scrollToEnquiry}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-3 rounded-xl text-xxs uppercase tracking-widest font-mono flex items-center gap-1.5 shadow-lg shadow-amber-500/10 cursor-pointer"
                >
                  <ShoppingBag size={14} />
                  <span>{t('Send Enquiry')}</span>
                </button>
                <button
                  onClick={handleProductWhatsapp}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-xl text-xxs uppercase tracking-widest font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare size={14} className="fill-white" />
                  <span>{t('WhatsApp')}</span>
                </button>
              </div>
            </div>

            {/* Meets & Exceeds standard list */}
            {product.specifications_standards && product.specifications_standards.length > 0 && (
              <div className="space-y-2 border-t border-slate-900 pt-4">
                <span className="text-xxs font-mono text-slate-400 uppercase tracking-wider block">{t('Meets & Exceeds')}</span>
                <div className="flex flex-wrap gap-2">
                  {product.specifications_standards.map((std, i) => (
                    <span key={i} className="bg-slate-900 border border-slate-800 text-slate-200 font-mono text-[10px] px-2.5 py-1 rounded-md font-bold uppercase">
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Middle Overview & Technical Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-slate-900 pt-12">
          
          {/* Main technical content columns */}
          <div className="lg:col-span-2 space-y-12 text-left">
            
            {/* Overview / Rich Description */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono flex items-center gap-2">
                <Info size={14} className="text-amber-500" />
                <span>{t('Product Description')}</span>
              </h2>
              <div className="text-[13px] text-slate-200 leading-relaxed space-y-4 font-sans">
                <p>{t(product.full_description)}</p>
              </div>
            </div>

            {/* Applications segment */}
            {product.applications && product.applications.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Applications & Usage')}</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs font-sans text-slate-200">
                  {product.applications.map((app, i) => (
                    <li key={i} className="flex gap-3 items-start bg-slate-900/65 p-4 border border-slate-850 rounded-xl leading-relaxed">
                      <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{t(app)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Features & Benefits segment */}
            {product.benefits && product.benefits.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Features & Benefits')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.benefits.map((ben, i) => (
                    <div key={i} className="flex gap-3 items-start font-sans text-xs text-slate-200 bg-slate-900/40 p-3 rounded-lg border border-slate-900">
                      <Sparkles size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{t(ben)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Advantages segment */}
            {product.advantages && product.advantages.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Performance Advantages')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {product.advantages.map((adv, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-850 hover:border-amber-500/20 p-5 rounded-xl transition-all duration-300 text-left space-y-1.5">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wide">{t(adv)}</h4>
                      <p className="text-[10px] text-slate-400 font-sans leading-normal">{t('Engineered for persistent system protection.')}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical analysis Typical Properties table */}
            {typicalProps.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">{t('Typical Properties Table')}</h3>
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs font-sans">
                      <thead>
                        <tr className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase text-slate-400">
                          <th className="p-4">{t('Parameter Property')}</th>
                          <th className="p-4">{t('Test Method')}</th>
                          <th className="p-4 text-center">{t('Unit')}</th>
                          <th className="p-4 text-right">{t('Value')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-850 font-mono text-slate-300">
                        {typicalProps.map((prop, i) => (
                          <tr key={i} className="hover:bg-slate-900/60">
                            <td className="p-4 font-bold text-slate-100 font-sans text-xs">{t(prop.parameter)}</td>
                            <td className="p-4 text-slate-400 text-xxs font-semibold">{prop.test_method}</td>
                            <td className="p-4 text-center text-slate-500">{prop.unit}</td>
                            <td className="p-4 text-right text-amber-500 font-bold">{prop.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Available Packs Section */}
            {product.packaging_sizes && product.packaging_sizes.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">{t('Packs Sizes & Logistics')}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 font-mono">
                  {product.packaging_sizes.map((size, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center space-y-1 hover:scale-103 transition-transform">
                      <div className="text-[10px] text-slate-500 uppercase">{t('Fluid Vol')}</div>
                      <div className="text-xs font-extrabold text-amber-500 uppercase">{t(size)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Safety Information Section */}
            {product.safety_information && (
              <div className="space-y-4 bg-slate-900/30 p-6 border border-slate-900 rounded-2xl">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <ShieldAlert size={14} className="text-amber-500" />
                  <span>{t('Health, Safety & Environment (HSE)')}</span>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{t(product.safety_information)}</p>
              </div>
            )}

          </div>

          {/* Sidebar Quote Request & Datasheets */}
          <div className="space-y-8 text-left">
            
            {/* Quick Enquiry Submission Form */}
            <div id="enquiry-form-section" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 scroll-mt-24">
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">{t('Business Inquiry Form')}</h3>
                <span className="text-[10px] text-slate-450 leading-normal block">{t('Submit dealer request or bulk procurement requirements.')}</span>
              </div>

              <form onSubmit={handleSendQuote} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Product Target')}</label>
                  <input 
                    type="text" 
                    readOnly 
                    value={product.name}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-400 font-bold focus:outline-none cursor-not-allowed" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Full Name')}</label>
                  <input 
                    type="text" 
                    required 
                    value={quoteForm.name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    placeholder={t('Enter name')} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Work Email')}</label>
                    <input 
                      type="email" 
                      required 
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      placeholder="name@company.com" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Phone Number')}</label>
                    <input 
                      type="tel" 
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="+91" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Company Name')}</label>
                    <input 
                      type="text" 
                      value={quoteForm.company}
                      onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })}
                      placeholder="Enterprise Ltd" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('City')}</label>
                    <input 
                      type="text" 
                      value={quoteForm.city}
                      onChange={(e) => setQuoteForm({ ...quoteForm, city: e.target.value })}
                      placeholder="Surat / Dubai" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Requested Volume')}</label>
                  <select 
                    value={quoteForm.quantity}
                    onChange={(e) => setQuoteForm({ ...quoteForm, quantity: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-amber-500 focus:outline-none font-sans"
                  >
                    <option value="20 Litres (Pail)">{t('20 Litres (Pail)')}</option>
                    <option value="210 Litres (Barrel)">{t('210 Litres (Barrel)')}</option>
                    <option value="10 Barrels">{t('10 Barrels')}</option>
                    <option value="Bulk Tanker Truck">{t('Bulk Tanker Truck')}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 text-xxs font-medium font-mono uppercase">{t('Message Summary')}</label>
                  <textarea 
                    rows={3} 
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    placeholder={t('Machinery type and delivery timeline specifications...')} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none font-sans" 
                  />
                </div>

                {quoteStatus.type === 'success' && (
                  <div className="bg-emerald-950/50 border border-emerald-500/35 text-emerald-400 p-3 rounded-lg text-[10px] leading-relaxed font-sans">
                    {t(quoteStatus.msg)}
                  </div>
                )}
                {quoteStatus.type === 'err' && (
                  <div className="bg-red-950/50 border border-red-500/35 text-red-100 p-3 rounded-lg text-[10px] leading-relaxed font-sans">
                    {t(quoteStatus.msg)}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={quoteSubmit}
                  className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-805 transition-colors text-slate-950 font-bold w-full py-3.5 rounded-xl uppercase tracking-widest font-sans text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send size={12} className="fill-slate-950" />
                  <span>{quoteSubmit ? t('Submitting Form...') : t('Submit Enquiry')}</span>
                </button>
              </form>
            </div>

            {/* Product Certifications badging */}
            {product.certifications && product.certifications.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-2">
                  <Award size={14} className="text-amber-500" />
                  <span>{t('Certified Compliance')}</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 font-mono">
                  {product.certifications.map((cert, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-center">
                      <span className="text-amber-500 font-extrabold text-[10px] tracking-widest block uppercase">{cert}</span>
                      <span className="text-[8px] text-slate-550 block uppercase mt-0.5">{t('Approved')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PDF Downloads Gate */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">{t('TDS & Safety Documents')}</h4>
              <p className="text-[10px] text-slate-450 leading-normal font-sans">
                {t('These documents detail viscosity ratings, density indices, flash threshold margins, and chemical hazards.')}
              </p>
              <div className="space-y-2 text-xs font-mono">
                {product.brochure_pdf && (
                  <a 
                    href={product.brochure_pdf}
                    onClick={() => trackClick('quote_click', `Downloaded Brochure for: ${product.name}`)}
                    className="flex items-center justify-between bg-slate-950 hover:bg-slate-850 border border-slate-800 p-3 rounded-xl text-slate-300 hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <FileText size={14} className="text-amber-500" />
                      <span className="font-sans">{t('Product Catalogue')}</span>
                    </span>
                    <DownloadCloud size={14} className="text-slate-500" />
                  </a>
                )}
                {product.datasheet_pdf && (
                  <a 
                    href={product.datasheet_pdf}
                    onClick={() => trackClick('quote_click', `Downloaded TDS for: ${product.name}`)}
                    className="flex items-center justify-between bg-slate-950 hover:bg-slate-850 border border-slate-800 p-3 rounded-xl text-slate-300 hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <FileText size={14} className="text-amber-500" />
                      <span className="font-sans">{t('Technical Datasheet (TDS)')}</span>
                    </span>
                    <DownloadCloud size={14} className="text-slate-500" />
                  </a>
                )}
                {product.msds_pdf && (
                  <a 
                    href={product.msds_pdf}
                    onClick={() => trackClick('quote_click', `Downloaded MSDS for: ${product.name}`)}
                    className="flex items-center justify-between bg-slate-950 hover:bg-slate-850 border border-slate-800 p-3 rounded-xl text-slate-300 hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <FileText size={14} className="text-amber-500" />
                      <span className="font-sans">{t('Safety Datasheet (MSDS)')}</span>
                    </span>
                    <DownloadCloud size={14} className="text-slate-500" />
                  </a>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Related Products Section */}
        {related && related.length > 0 && (
          <div className="border-t border-slate-900 pt-16 space-y-8 text-left">
            <div className="space-y-1">
              <span className="text-xxs font-mono text-amber-500 uppercase tracking-widest block font-bold">{t('Dynamic Suggestion')}</span>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white font-sans">{t('Related Lubricants')}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((rel: Product) => (
                <div key={rel.id} className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden hover:border-amber-500/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div className="p-6 space-y-4">
                    <div className="aspect-square bg-slate-950 rounded-xl overflow-hidden p-4">
                      <img src={rel.images[0] || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800'} alt={rel.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-amber-500">{t(rel.category)}</span>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wide leading-tight">{rel.name}</h4>
                      {rel.grade && <span className="text-xs text-slate-400 font-mono block mt-1">{rel.grade}</span>}
                    </div>
                  </div>
                  <div className="p-6 border-t border-slate-850 bg-slate-950/40">
                    <Link 
                      to={`/product/${rel.slug}`}
                      className="bg-slate-900 hover:bg-slate-850 text-white font-bold w-full py-2.5 rounded-lg text-xxs tracking-wider uppercase font-mono block text-center border border-slate-800"
                    >
                      {t('View Product')}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Floating WhatsApp Action Trigger */}
      <button
        onClick={handleProductWhatsapp}
        className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl z-50 hover:scale-105 transition-all animate-bounce cursor-pointer"
        aria-label="WhatsApp enquiry"
      >
        <MessageSquare size={24} className="fill-white" />
      </button>

      {/* Sticky Scroll CTA bar */}
      <div className={`fixed bottom-0 left-0 right-0 bg-slate-900/95 border-t border-slate-800 backdrop-blur-md py-4 px-6 z-40 transition-all duration-300 transform flex items-center justify-between shadow-2xl ${showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[9px] font-mono tracking-widest uppercase font-bold hidden md:inline-block">
              {t(product.category)}
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase font-sans tracking-wide">{product.name}</h4>
              {product.grade && <p className="text-[10px] text-slate-400 font-mono leading-none mt-0.5">{product.grade}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={scrollToEnquiry}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xxs uppercase tracking-wider font-mono flex-1 sm:flex-initial"
            >
              {t('Enquiry')}
            </button>
            <button
              onClick={handleProductWhatsapp}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xxs uppercase tracking-wider font-mono flex-1 sm:flex-initial flex items-center justify-center gap-1"
            >
              <MessageSquare size={12} className="fill-white" />
              <span>{t('WhatsApp')}</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
