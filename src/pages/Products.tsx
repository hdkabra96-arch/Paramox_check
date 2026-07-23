import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import axios from 'axios';
import { Search, Filter, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import { Product, ProductCategory } from '../types';

export default function Products() {
  const { t } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const selectedCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    // Load categories
    axios.get('/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = '/api/products';
    const params: string[] = [];
    if (selectedCategory) {
      params.push(`category=${encodeURIComponent(selectedCategory)}`);
    }
    if (searchQuery) {
      params.push(`search=${encodeURIComponent(searchQuery)}`);
    }
    if (params.length > 0) {
      url += '?' + params.join('&');
    }

    axios.get(url)
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [selectedCategory, searchQuery]);

  const handleCategorySelect = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val) {
      searchParams.set('search', val);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  return (
    <div id="products-catalog-page" className="bg-slate-900 text-slate-100 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 font-sans">
          <div className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('Industrial Solutions')}</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('product_catalog')}</h1>
          <p className="text-slate-400 text-xs sm:text-sm font-semibold">
            {t('Formidable extreme-pressure lubricants, insulating oils, and high temperature grease lists.')}
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="space-y-6 font-sans">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono flex items-center gap-2">
                <Filter size={14} className="text-amber-500" />
                <span>{t('Product Categories')}</span>
              </h2>
              <div className="space-y-1.5 pt-2">
                <button
                  onClick={() => handleCategorySelect('all')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${!selectedCategory ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'}`}
                >
                  {t('All Products')}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${selectedCategory === cat.slug ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'}`}
                  >
                    {t(cat.name)}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-center space-y-3">
              <BookOpen className="text-amber-500 mx-auto" size={24} />
              <h4 className="text-xs font-bold text-slate-100 uppercase font-mono">{t('Custom Blends?')}</h4>
              <p className="text-[10px] text-slate-400 leading-normal mb-2">{t('Our laboratory synthesizes special formulation viscosity oils upon request.')}</p>
              <Link to="/contact" className="text-xxs uppercase tracking-wider font-bold text-amber-500 hover:text-amber-600 font-mono">{t('Contact Lab Desk')}</Link>
            </div>
          </div>

          {/* Main Grid area */}
          <div className="lg:col-span-3 space-y-8 font-sans">
            
            {/* Search Input */}
            <div className="bg-slate-950 border border-slate-850 rounded-xl p-3 flex items-center gap-3">
              <Search size={18} className="text-slate-500 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={t('Product name, specifications, category, applications...')}
                className="w-full bg-transparent border-none text-slate-100 text-xs focus:outline-none placeholder-slate-500 font-medium font-sans"
              />
            </div>

            {loading ? (
              <div className="text-center py-20 text-slate-400 text-xs font-mono">
                {t('Running catalog filtration index...')}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-12 text-center text-slate-400 space-y-3 font-sans">
                <AlertCircle className="text-amber-500 mx-auto" size={32} />
                <h3 className="text-sm font-bold text-slate-100 uppercase font-mono">{t('No Matching Lubricant Found')}</h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
                  {t('We currently do not list products matching "{searchQuery}" in our standard directory. Contact our customer desk for a customized chemical lookup.').replace('{searchQuery}', searchQuery)}
                </p>
                <div className="pt-2">
                  <Link to="/contact" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs font-sans">{t('Inquire Custom Fluid')}</Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                {products.map((p) => (
                  <div key={p.id} className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden flex flex-col justify-between group hover:border-slate-700 transition-colors">
                    <div>
                      <div className="relative aspect-square bg-slate-900/20">
                        <img 
                          src={p.images[0] || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600'} 
                          alt={t(p.name)} 
                          className="w-full h-full object-contain p-4" 
                        />
                        <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-800 text-amber-400 text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                          {t(p.category)}
                        </div>
                      </div>
                      <div className="p-5 space-y-3 text-left">
                        <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wide font-sans group-hover:text-amber-500 transition-colors leading-tight">{t(p.name)}</h3>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1.5">{t(p.short_description)}</p>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <Link 
                        to={`/product/${p.slug}`}
                        className="bg-slate-900 overflow-hidden border border-slate-800 hover:bg-slate-800 text-slate-100 w-full py-2.5 rounded-lg text-xxs font-sans font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 hover:gap-2.5 transition-all select-none cursor-pointer"
                      >
                        <span>{t('Specifications TDS')}</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
