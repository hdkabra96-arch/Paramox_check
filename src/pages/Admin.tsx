import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import {
  BarChart, Users, FileText, Settings, Key, Globe, LogOut, Plus, Trash2,
  Edit, BookOpen, Download, ShieldCheck, Mail, Phone, ChevronRight, Search,
  Sliders, MessageSquare, Briefcase, Award, CheckCircle, Shield, Clock, RotateCcw, AlertTriangle, ChevronLeft,
  Upload, Image
} from 'lucide-react';
import { Product, ProductCategory, BlogPost, DownloadItem, WebsiteSettings, HeroSlider, Certificate, JobVacancy, OfficeAddress } from '../types';
import { SUPABASE_SCHEMA_SQL } from '../data/supabase_schema';
import { supabase } from '../lib/supabaseClient';
import { initialVacancies, initialAddresses } from '../data/initialData';

const PAGE_GROUPS: Record<string, { name: string; path: string; keys: string[] }> = {
  header_footer: {
    name: "Header & Footer Layouts",
    path: "layout",
    keys: [
      'Industrial Lubrication',
      'Enterprise Grade',
      'Premium Lubricants',
      'nav_home',
      'nav_about',
      'nav_products',
      'nav_industries',
      'nav_certificates',
      'nav_careers',
      'nav_contact',
      'nav_dealer',
      'Quick Navigation',
      'About PARAMOX',
      'Product Catalogue',
      'Industries We Serve',
      'Our Certifications',
      'Download Center (TDS/MSDS)',
      'Headquarters',
      'Sales Number',
      'Newsletter Register',
      'Subscribe to receiving dispatch schedules, technical briefings, and oil filtration optimization advice.',
      'All Rights Reserved.',
      'Terms of Use',
      'Disclaimer',
      'Admin Login',
      'Control Panel',
      'Admin Gateway',
      'View Main Website',
      'PARAMOX is an ISO 9001:2015 certified manufacturer of performance-grade industrial hydraulic fluids, gear oils, turbine formulations, transformer insulation, and extreme-pressure specialty greases.',
      'name@company.com',
      'Privacy Policy'
    ]
  },
  home: {
    name: "Home Page",
    path: "/",
    keys: [
      'hero_title',
      'hero_subtitle',
      'stat1_title',
      'stat2_title',
      'stat3_title',
      'stat4_title',
      'Explore Range',
      'Learn More',
      'Consulting Desk',
      'Become our Partner',
      'A Leader in Heavy Blending Technology',
      'Paramox is an experienced and progressive automotive and industrial lubricants manufacturing organization dedicated to providing consistent quality and service to its wide range of customers in pan India and UAE countries',
      'Formulated in an ISO-accredited lab',
      'Friction-reducing zinc additives',
      'Extreme-pressure shock protection',
      'Full batch testing for total quality compliance',
      'Read corporate history',
      'category_heading',
      'category_subheading',
      'Browse Category',
      'The PARAMOX Advantage',
      'why_choose_title',
      'Uncompromising chemical integrity. Engineered for high performance in modern industrial setups.',
      'Thermal Efficiency',
      'High-viscosity-index base stocks preserve consistent fluid film thicknesses and avoid varnish failure even under extreme heat thresholds.',
      'Machinery Protection',
      'Active chemistry bonds to sliding elements, reducing direct friction, avoiding corrosion, and elongating hydraulic component service life.',
      'Advanced Additives',
      'Formulated with advanced anti-washout polymerics, antioxidant inhibitors, and extreme pressure components for absolute safety.',
      'Technology Deep-Dive',
      'Understanding Low-Carbon Engine Oils',
      'Our engine oils are engineered with advanced German carbon-reduction technology. Discover why reducing combustion sludge is the single most important factor for vehicle longevity and emissions control in Indian driving conditions.',
      'German Additive Matrix',
      'By reducing carbon deposits on engine valves, pistons, and turbochargers, PARAMOX technology ensures that your vehicle runs like new, while contributing to a significantly lower carbon footprint.',
      'Industrial Environments',
      'Custom lubricants formulated for absolute reliability under demanding industrial sectors.',
      'View Industries',
      'Analyze Case Parameters',
      'Client Verifications',
      'Trusted by Engineers',
      'See how PARAMOX lubricants improve efficiency and minimize equipment downtime across steel, mining, and cement mills.',
      'Need a tailor-made lube formulation?',
      'We specialize in custom synthesize lubricants for exact high-temp kins, chemical factories, CNC metalworks, and power sub-stations. Speak directly with our laboratory desk.',
      'Get Consultation',
      'Anti-Wear Hydraulic Oils Matrices',
      'Premium standard formulations engineered with high-zinc anti-wear modifiers to resist extreme mechanical pressures.',
      'Extreme Pressure Greases & Fluids',
      'Uncompromising friction resistance crafted to protect finishing rollers, kilns, and high-speed CNC gears.',
      'Apply for Dealership'
    ]
  },
  about: {
    name: "About Us Page",
    path: "/about",
    keys: [
      'Who We Are',
      'Pioneering structural lubrication engineered with pure base formulations and innovative zinc-additive systems.',
      'Our Blending Capabilities',
      'Paramox is an experienced and progressive automotive and industrial lubricants manufacturing organization dedicated to providing consistent quality and service to its wide range of customers in pan India and UAE countries.',
      'A group of highly technocrats backed by relevant experience has carefully formulated all Paramox’s products from advanced additive technology and carefully selected premium virgin base oils, through rigorous analysis and testing, which are then manufactured to meet and exceed the requirements of national and International standards of respective products, in our state of art oil blending plant following well documented quality assurance program which ensures quality checks , in our well equipped laboratory, right form of raw materials to intermediate stages of production to finished products.',
      'Customer is our first priority and customer’s satisfaction is our motto. This philosophy along with your continued support has enabled Paramox Pvt Ltd to show consistent growth year after year its incorporation. We are successfully marketing our products under the trade name “Paramox” which are known for its quality and performance. Our R&D centre is located at Surat and is not only optimizing the existing products with the best performance but also developing a new range of products according to requirement.',
      '1. Our Vision',
      'To remain the globally selected enterprise house for premium industrial lubrications, helping factories minimize maintenance schedules.',
      '2. Our Mission',
      'Deploying strict chemical practices, raw material testing, and expert additive blending to prolong the operational limits of industrial machinery.',
      '3. Pure Integrity',
      'We operate with full commercial transparency — providing complete, downloadable Material Safety (MSDS) and Technical Datasheets (TDS).',
      'Research, Development, & Lab Benchmarks',
      'Our lab features computerized kinematic viscometers, density meters, gas chromatography analysts, and dropping point evaluation boxes. We test every oil batch for:',
      'Kinematic viscosity stability',
      'Extreme-pressure weld loads',
      'Interlocking seal elastomer compatibility',
      'Electric voltage breakdown thresholds',
      'Registered ISO Blending Center',
      'PARAMOX Blending Facilities fully comply with the provisions outlined by the International Standards Organization (ISO 9001:2015 and ISO 14001:2015).'
    ]
  },
  products: {
    name: "Products Page",
    path: "/products",
    keys: [
      'Industrial Solutions',
      'product_catalog',
      'Formidable extreme-pressure lubricants, insulating oils, and high temperature grease lists.',
      'Product Categories',
      'All Products',
      'Custom Blends?',
      'Our laboratory synthesizes special formulation viscosity oils upon request.',
      'Contact Lab Desk',
      'Product name, specifications, category, applications...',
      'Running catalog filtration index...',
      'No Matching Lubricant Found',
      'We currently do not list products matching "{searchQuery}" in our standard directory. Contact our customer desk for a customized chemical lookup.',
      'Inquire Custom Fluid',
      'Specifications TDS'
    ]
  },
  industries: {
    name: "Industries Page",
    path: "/industries",
    keys: [
      'Case Parameters',
      'Lubrication systems designed to survive soaring temperatures, high mechanical speeds, and heavy shock loading.',
      'Standard Solutions',
      'Differential pressure filtration cycles',
      'Water separation (demulsibility) optimization',
      'High Zn-additive extreme anti-wear film'
    ]
  },
  certificates: {
    name: "Certificates Page",
    path: "/certificates",
    keys: [
      'Quality Standards',
      'Review our internationally approved certifications, verifying systematic compliance with ISO safety guidelines.',
      'Issue',
      'View Certificate'
    ]
  },
  dealer: {
    name: "Become a Dealer Page",
    path: "/dealer",
    keys: [
      'Become our Partner',
      'Join the PARAMOX business nexus and secure exclusive regional distribution advantages.',
      'The Dealer Advantage',
      'Exclusive Territories',
      'We allocate clear geographical distribution rights, avoiding localized price undercut wars and securing high ROI.',
      'Sales Collaterals & TDS',
      'Receive high-quality physical catalogs, structural specification cards, ISO brochures, and corporate lab backings.',
      'Credit terms option',
      'Approved corporate distributors qualify for standardized financial credit policies upon annual volume reviews.',
      'Dealer Application Form',
      'Registered applications will pass through GIDC managerial compliance screens.',
      'Company Name',
      'Enter registered firm',
      'Contact Person Name',
      'Enter name',
      'Mobile Number',
      'Business Email',
      'Dealer Location State',
      'City / District',
      'Enter city',
      'Business Category',
      'Distributor',
      'Retailer Store',
      'Industrial Trader',
      'OEM Manufacturer',
      'Expected Annual Purchase Volume',
      'Under 10 Lakhs INR',
      '10 to 50 Lakhs INR',
      '50 Lakhs to 2 Crores INR',
      'Over 2 Crores INR',
      'Business Experience Details / Notes',
      'Tell us about existing petroleum product lines, warehouse logistics, or active sales fleets...',
      'Submit Dealer Bid Inquiry',
      'Registering application...'
    ]
  },
  careers: {
    name: "Careers Page",
    path: "/careers",
    keys: [
      'Active Vacancies',
      'Apply for specialized engineering and corporate roles at our manufacturing plant or regional sales offices.',
      'Chemical Blending Process Engineer',
      'Industrial Sales Executive',
      'QC Testing Analyst (Oils)',
      'Supply Chain Operations Manager',
      'R&D Laboratory',
      'Corporate Relations',
      'Quality Assurance',
      'Material Distribution',
      'Submit Application',
      'Full Name',
      'Email Address',
      'Position Applied For',
      'Resume File Link (PDF/DOCX)',
      'Short Cover Summary',
      'Submit Application Credentials',
      'Submitting details...'
    ]
  },
  contact: {
    name: "Contact Us Page",
    path: "/contact",
    keys: [
      'Get in Touch',
      'Contact our laboratory desk or get corporate sales pricing.',
      'Headquarters Directory',
      'Manufacturing Blending Plant',
      'Direct Toll Desk',
      'Sales',
      'Support',
      'Digital Dispatch Contact',
      'GPS Localization',
      'Plant & Headquarters Location',
      'Real-time visual map placement of the main blending plant.',
      'Get Directions',
      'Premium WebGL Map Active',
      'Manufacturing Blending Plant Location Map',
      'Standard Interactive Map Active',
      'Want to unlock Dynamic WebGL Vector Maps & Directions Tracking?',
      'To add your Google Maps API key and utilize full WebGL markers:',
      'Obtain a valid Platform Key from the',
      'Google Maps Console',
      'Open Settings (gear icon, top-right corner)',
      'Select Secrets tab, click New Secret',
      'Type name GOOGLE_MAPS_PLATFORM_KEY',
      'Paste your GCP Map API Key as the secret value and save.'
    ]
  },
  privacy: {
    name: "Privacy Policy Page",
    path: "/privacy-policy",
    keys: [
      'Privacy Policy',
      '1. DATA COLLECTION',
      '2. COOKIES AND ANALYSIS',
      '3. SECURITY LEAKS',
      'Last Updated: June 2026',
      'Legal Affairs Desk'
    ]
  },
  terms: {
    name: "Terms & Conditions Page",
    path: "/terms-conditions",
    keys: [
      'Terms & Conditions',
      '1. EXCLUSIVITY RIGHTS',
      '2. SPECIFICATIONS ACCURACIES',
      '3. SITE USAGE'
    ]
  },
  disclaimer: {
    name: "Disclaimer Guide Page",
    path: "/disclaimer",
    keys: [
      'Disclaimer Guide',
      '1. CONSULTATIONS',
      '2. PDF DOWNLOADS'
    ]
  }
};
const DEFAULT_TYPICAL_PROPERTIES = [
  { parameter: 'Density @ 15°C', test_method: 'ASTM D1298', unit: 'kg/l', value: '0.890' },
  { parameter: 'Viscosity @ 100°C', test_method: 'ASTM D445', unit: 'cSt', value: '15.0' },
  { parameter: 'Viscosity @ 40°C', test_method: 'ASTM D445', unit: 'cSt', value: '122' },
  { parameter: 'Viscosity Index', test_method: 'ASTM D2270', unit: '-', value: '126' },
  { parameter: 'Pour Point', test_method: 'ASTM D97', unit: '°C', value: '-30' },
  { parameter: 'Flash Point', test_method: 'ASTM D92', unit: '°C', value: '242' },
  { parameter: 'Total Base Number (TBN)', test_method: 'ASTM D2896', unit: 'mg KOH/g', value: '9.4' }
];

const resizeImageBase64 = (base64Str: string, targetWidth: number, targetHeight: number): Promise<string> => {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.src = base64Str;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      } else {
        resolve(base64Str);
      }
    };
    img.onerror = () => {
      resolve(base64Str);
    };
  });
};

export default function Admin() {
  const { adminUser, setAdminUser, settings, setSettings, translations, refreshSettings, seoPages } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // New Supabase-backed Passwordless OTP Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpRequired, setOtpRequired] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginSuccessMessage, setLoginSuccessMessage] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(true);

  // Active module tab
  const [activeTab, setActiveTab] = useState<'analytics' | 'submissions' | 'products' | 'certificates' | 'vacancies' | 'languages' | 'configs' | 'supabase' | 'pages_content' | 'sliders'>('analytics');

  // Submissions State
  const [submissions, setSubmissions] = useState<any>(null);

  // Supabase Sync State
  const [supabaseStatus, setSupabaseStatus] = useState<any>(null);
  const [checkingSupabase, setCheckingSupabase] = useState(false);
  const [syncingAllSupabase, setSyncingAllSupabase] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [subType, setSubType] = useState<'leads' | 'quotes' | 'dealers' | 'careers' | 'newsletter'>('leads');

  // Vacancies State
  const [vacanciesList, setVacanciesList] = useState<JobVacancy[]>([]);
  const [editingVacancy, setEditingVacancy] = useState<JobVacancy | null>(null);
  const [isAddingVacancy, setIsAddingVacancy] = useState(false);
  const [vacForm, setVacForm] = useState<Omit<JobVacancy, 'id'>>({
    title: '',
    department: 'R&D Laboratory',
    location: 'GIDC Gujarat',
    experience: '1-3 Years',
    is_active: true
  });

  // Certificates State
  const [certificatesList, setCertificatesList] = useState<Certificate[]>([]);
  const [editingCertificate, setEditingCertificate] = useState<Certificate | null>(null);
  const [isAddingCertificate, setIsAddingCertificate] = useState(false);
  const [certForm, setCertForm] = useState<Omit<Certificate, 'id'>>({
    title: '',
    type: 'ISO',
    image_url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400',
    file_url: '#',
    issue_date: new Date().toISOString().split('T')[0]
  });

  // Hero Sliders State
  const [slidersList, setSlidersList] = useState<HeroSlider[]>([]);
  const [editingSlider, setEditingSlider] = useState<HeroSlider | null>(null);
  const [isAddingSlider, setIsAddingSlider] = useState(false);
  const [sliderForm, setSliderForm] = useState({
    title: '',
    subtitle: '',
    image_url: '',
    action_text: 'Explore Range',
    action_link: '/products',
    display_order: 1,
    is_active: true
  });

  // Office Addresses State
  const [addressesList, setAddressesList] = useState<OfficeAddress[]>([]);
  const [editingAddress, setEditingAddress] = useState<OfficeAddress | null>(null);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [addrForm, setAddrForm] = useState<Omit<OfficeAddress, 'id'>>({
    title: '',
    address_text: '',
    is_primary: false
  });

  // Website Pages & Content State
  const [savingPage, setSavingPage] = useState<boolean>(false);

  // Products CRUD lists State
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [categoriesList, setCategoriesList] = useState<ProductCategory[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isManagingCategories, setIsManagingCategories] = useState(false);
  const [newCategoryForm, setNewCategoryForm] = useState({ name: '', description: '' });
  const [savingCategory, setSavingCategory] = useState(false);

  // New/Edit Product Form Fields
  const [pForm, setPForm] = useState({
    name: '', slug: '', category: 'Hydraulic Oils', short_description: '', full_description: '',
    packaging_sizes: '20 Litres, 210 Litres Barrel', brochure_pdf: '', msds_pdf: '', datasheet_pdf: '',
    seo_title: '', seo_description: '',
    applications: ['', ''], benefits: ['', ''],
    technical_specifications: [{ param_name: 'Viscosity Grade', param_value: '' }],

    // Premium fields
    grade: '',
    api_standard: '',
    jaso_standard: '',
    subcategory: '',
    specifications_standards: ['', ''],
    typical_properties: DEFAULT_TYPICAL_PROPERTIES,
    advantages: ['', ''],
    certifications: ['API', 'JASO', 'ISO'],
    safety_information: '',
    images: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800',
    status: 'published' as 'published' | 'draft',
    is_featured: false,
    is_new: false,
    display_order: 0,
    publish_schedule: ''
  });

  // Translations State
  const [editTranslation, setEditTranslation] = useState<any>(null);
  const [isAddingTranslation, setIsAddingTranslation] = useState(false);
  const [newTranslation, setNewTranslation] = useState({ key: '', en: '', hi: '' });

  // Pages Content & SEO States
  const [selectedPageGroup, setSelectedPageGroup] = useState<string>('home');
  const [pageSeoForm, setPageSeoForm] = useState({ title: '', description: '', keywords: '' });
  const [localPageContent, setLocalPageContent] = useState<Record<string, { en: string; hi: string }>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [pageContentSearchQuery, setPageContentSearchQuery] = useState<string>('');

  useEffect(() => {
    const groupInfo = PAGE_GROUPS[selectedPageGroup];
    if (groupInfo && groupInfo.path !== 'layout') {
      const match = seoPages.find(p => p.path === groupInfo.path);
      setPageSeoForm({
        title: match?.title || '',
        description: match?.description || '',
        keywords: match?.keywords || ''
      });
    }
  }, [selectedPageGroup, seoPages]);

  useEffect(() => {
    const groupInfo = PAGE_GROUPS[selectedPageGroup];
    if (groupInfo) {
      const initialMap: Record<string, { en: string; hi: string }> = {};
      let keysToLoad = [...groupInfo.keys];
      if (selectedPageGroup === 'header_footer' && settings?.address) {
        if (!keysToLoad.includes(settings.address)) {
          keysToLoad.push(settings.address);
        }
      }
      keysToLoad.forEach(k => {
        const match = translations.find(t => t.key === k);
        initialMap[k] = {
          en: match?.en || k,
          hi: match?.hi || ''
        };
      });
      setLocalPageContent(initialMap);
    }
  }, [selectedPageGroup, translations, settings?.address]);

  const handleLocalContentChange = (key: string, lang: 'en' | 'hi', value: string) => {
    setLocalPageContent(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [lang]: value
      }
    }));
  };

  const handleSavePageSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    const groupInfo = PAGE_GROUPS[selectedPageGroup];
    if (!groupInfo || groupInfo.path === 'layout') return;

    try {
      await axios.post('/api/admin/seopages', {
        path: groupInfo.path,
        ...pageSeoForm
      });
      alert('SEO metadata updated successfully!');
      refreshSettings();
    } catch (err: any) {
      alert('Failed to update SEO: ' + err.message);
    }
  };

  const handleSavePageContentKey = async (key: string) => {
    const content = localPageContent[key];
    if (!content) return;
    setSavingKey(key);
    try {
      await axios.post('/api/admin/translations', {
        key,
        en: content.en,
        hi: content.hi
      });
      setTimeout(() => {
        setSavingKey(null);
      }, 800);
      refreshSettings();
    } catch (err: any) {
      alert('Save failed: ' + err.message);
      setSavingKey(null);
    }
  };

  // Load Admin Data on tab switches or init
  useEffect(() => {
    if (adminUser) {
      loadSubmissions();
      loadProductsList();
      loadSlidersList();
      loadCertificatesList();
      loadAddressesList();
    }
  }, [adminUser]);

  useEffect(() => {
    if (activeTab === 'supabase' && adminUser) {
      checkSupabaseStatus();
    }
    if (activeTab === 'sliders' && adminUser) {
      loadSlidersList();
    }
    if (activeTab === 'certificates' && adminUser) {
      loadCertificatesList();
    }
    if (activeTab === 'configs' && adminUser) {
      loadAddressesList();
    }
  }, [activeTab, adminUser]);

  const checkSupabaseStatus = () => {
    setCheckingSupabase(true);
    axios.get('/api/admin/supabase/status')
      .then(res => setSupabaseStatus(res.data))
      .catch(err => console.log('Error checking Supabase:', err))
      .finally(() => setCheckingSupabase(false));
  };

  const handleSyncAllSupabase = () => {
    if (!confirm('This will synchronize all local inquiries, lead submissions, and click analytics from your server to your Supabase instance. Proceed?')) return;
    setSyncingAllSupabase(true);
    axios.post('/api/admin/supabase/sync-all')
      .then(res => {
        if (res.data.success) {
          alert('Full Database Sync Completed successfully!');
          checkSupabaseStatus();
        } else {
          alert('Sync failed: ' + JSON.stringify(res.data));
        }
      })
      .catch(err => alert('Sync failure: ' + err.message))
      .finally(() => setSyncingAllSupabase(false));
  };

  const loadSubmissions = () => {
    axios.get('/api/admin/submissions')
      .then(res => setSubmissions(res.data))
      .catch(err => console.log(err));
  };

  const loadProductsList = () => {
    axios.get('/api/products')
      .then(res => setProductsList(res.data))
      .catch(err => console.log(err));
    axios.get('/api/categories')
      .then(res => setCategoriesList(res.data))
      .catch(err => console.log(err));
  };

  const loadSlidersList = () => {
    axios.get('/api/sliders')
      .then(res => {
        if (res.data && Array.isArray(res.data)) {
          setSlidersList(res.data);
        } else {
          setSlidersList([]);
        }
      })
      .catch(err => {
        console.log('Error loading sliders:', err);
        setSlidersList([]);
      });
  };

  const handleCreateSlider = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/admin/sliders', sliderForm)
      .then(res => {
        loadSlidersList();
        setIsAddingSlider(false);
        setSliderForm({ title: '', subtitle: '', image_url: '', action_text: 'Explore Range', action_link: '/products', display_order: 1, is_active: true });
        alert('New Hero Slide created and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to create slider: ' + err.message));
  };

  const handleUpdateSlider = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlider) return;
    axios.put(`/api/admin/sliders/${editingSlider.id}`, sliderForm)
      .then(res => {
        loadSlidersList();
        setEditingSlider(null);
        alert('Hero Slide updated and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to update slider: ' + err.message));
  };

  const handleDeleteSlider = (id: string) => {
    if (window.confirm('Are you sure you want to delete this hero slider?')) {
      axios.delete(`/api/admin/sliders/${id}`)
        .then(() => {
          loadSlidersList();
          alert('Hero slide deleted and updated in Supabase Cloud Database.');
        })
        .catch(err => alert('Failed to delete slider: ' + err.message));
    }
  };

  const loadAddressesList = () => {
    axios.get('/api/addresses')
      .then(res => {
        if (res.data && Array.isArray(res.data)) {
          setAddressesList(res.data);
        } else {
          setAddressesList([]);
        }
      })
      .catch(err => {
        console.log('Error loading addresses:', err);
        setAddressesList([]);
      });
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/admin/addresses', addrForm)
      .then(res => {
        loadAddressesList();
        setIsAddingAddress(false);
        setAddrForm({ title: '', address_text: '', is_primary: false });
        alert('New office address created and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to create address: ' + err.message));
  };

  const handleUpdateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAddress) return;
    axios.put(`/api/admin/addresses/${editingAddress.id}`, addrForm)
      .then(res => {
        loadAddressesList();
        setEditingAddress(null);
        setIsAddingAddress(false);
        setAddrForm({ title: '', address_text: '', is_primary: false });
        alert('Office address updated and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to update address: ' + err.message));
  };

  const handleDeleteAddress = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete the office address "${title}"?`)) {
      axios.delete(`/api/admin/addresses/${id}`)
        .then(() => {
          loadAddressesList();
          alert('Office address deleted and updated in Supabase Cloud Database.');
        })
        .catch(err => alert('Failed to delete address: ' + err.message));
    }
  };

  const handleToggleSlider = (slider: HeroSlider) => {
    axios.put(`/api/admin/sliders/${slider.id}`, { ...slider, is_active: !slider.is_active })
      .then(() => loadSlidersList())
      .catch(err => console.log(err));
  };

  const handleSliderFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const resizedContent = await resizeImageBase64(reader.result as string, 1920, 1080);
        const res = await axios.post('/api/upload', {
          fileName: file.name,
          fileContent: resizedContent
        });
        if (res.data.file_url) {
          setSliderForm(prev => ({ ...prev, image_url: res.data.file_url }));
        }
      } catch (err: any) {
        alert('Image upload failed: ' + err.message);
      }
    };
    reader.readAsDataURL(file);
  };

  // Certificates CRUD Handlers
  const loadCertificatesList = () => {
    axios.get('/api/certificates')
      .then(res => {
        if (res.data && Array.isArray(res.data)) {
          setCertificatesList(res.data);
        } else {
          setCertificatesList([]);
        }
      })
      .catch(err => {
        console.log('Error loading certificates:', err);
        setCertificatesList([]);
      });
  };

  const handleCreateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/admin/certificates', certForm)
      .then(() => {
        loadCertificatesList();
        setIsAddingCertificate(false);
        setCertForm({ title: '', type: 'ISO', image_url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400', file_url: '#', issue_date: new Date().toISOString().split('T')[0] });
        alert('New Quality Certificate created and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to create certificate: ' + err.message));
  };

  const handleUpdateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCertificate) return;
    axios.put(`/api/admin/certificates/${editingCertificate.id}`, certForm)
      .then(() => {
        loadCertificatesList();
        setEditingCertificate(null);
        alert('Quality Certificate updated and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to update certificate: ' + err.message));
  };

  const handleDeleteCertificate = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete certificate: "${title}"?`)) {
      axios.delete(`/api/admin/certificates/${id}`)
        .then(() => {
          loadCertificatesList();
          alert('Certificate deleted and updated in Supabase Cloud Database.');
        })
        .catch(err => alert('Failed to delete certificate: ' + err.message));
    }
  };

  const handleCertFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'image_url' | 'file_url') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        let contentToUpload = reader.result as string;
        if (field === 'image_url') {
          contentToUpload = await resizeImageBase64(contentToUpload, 800, 800);
        }
        const res = await axios.post('/api/upload', {
          fileName: file.name,
          fileContent: contentToUpload
        });
        if (res.data.file_url) {
          setCertForm(prev => ({ ...prev, [field]: res.data.file_url }));
          alert('File uploaded successfully!');
        }
      } catch (err: any) {
        alert('File upload failed: ' + err.message);
      }
    };
    reader.readAsDataURL(file);
  };

  // Vacancy Handlers
  const loadVacanciesList = () => {
    axios.get('/api/vacancies')
      .then(res => {
        if (res.data && Array.isArray(res.data)) {
          setVacanciesList(res.data);
        } else {
          setVacanciesList([]);
        }
      })
      .catch(err => {
        console.log('Error loading vacancies:', err);
        setVacanciesList([]);
      });
  };

  const handleCreateVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/admin/vacancies', vacForm)
      .then(() => {
        loadVacanciesList();
        setIsAddingVacancy(false);
        setVacForm({ title: '', department: 'R&D Laboratory', location: 'GIDC Gujarat', experience: '1-3 Years', is_active: true });
        alert('New Job Vacancy registered and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to create job vacancy: ' + err.message));
  };

  const handleUpdateVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVacancy) return;
    axios.put(`/api/admin/vacancies/${editingVacancy.id}`, vacForm)
      .then(() => {
        loadVacanciesList();
        setEditingVacancy(null);
        alert('Job Vacancy updated and synchronized to Supabase Cloud Database!');
      })
      .catch(err => alert('Failed to update job vacancy: ' + err.message));
  };

  const handleDeleteVacancy = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete job vacancy: "${title}"?`)) {
      axios.delete(`/api/admin/vacancies/${id}`)
        .then(() => {
          loadVacanciesList();
          alert('Job vacancy removed and updated in Supabase Cloud Database.');
        })
        .catch(err => alert('Failed to delete job vacancy: ' + err.message));
    }
  };

  // Countdown Timer Effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otpRequired && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [otpRequired, countdown]);

  // Secure Session Restoration and Change Subscription
  useEffect(() => {
    const restoreSession = async () => {
      try {
        // First check if there is a local mock session already active
        const savedAuth = localStorage.getItem('paramox_admin');
        if (savedAuth) {
          const parsed = JSON.parse(savedAuth);
          if (parsed.token?.startsWith('mock_local_token_')) {
            setAdminUser(parsed);
            setSessionLoading(false);
            return;
          }
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (session && session.user?.email) {
          const checkRes = await axios.get(`/api/admin/check-admin?email=${encodeURIComponent(session.user.email)}`);
          if (checkRes.data.isAdmin) {
            setAdminUser({
              id: session.user.id,
              email: session.user.email,
              full_name: checkRes.data.user?.full_name || session.user.email.split('@')[0],
              role: checkRes.data.user?.role || 'admin',
              token: session.access_token
            });
          } else {
            await supabase.auth.signOut();
            setAdminUser(null);
          }
        }
      } catch (err) {
        console.warn('Error restoring secure session:', err);
      } finally {
        setSessionLoading(false);
      }
    };

    restoreSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      // Check if we are running in local mock session mode
      const savedAuth = localStorage.getItem('paramox_admin');
      if (savedAuth) {
        try {
          const parsed = JSON.parse(savedAuth);
          if (parsed.token?.startsWith('mock_local_token_')) {
            // Keep local session, ignore Supabase auth state change
            return;
          }
        } catch (e) { }
      }

      if (session && session.user?.email) {
        try {
          const checkRes = await axios.get(`/api/admin/check-admin?email=${encodeURIComponent(session.user.email)}`);
          if (checkRes.data.isAdmin) {
            setAdminUser({
              id: session.user.id,
              email: session.user.email,
              full_name: checkRes.data.user?.full_name || session.user.email.split('@')[0],
              role: checkRes.data.user?.role || 'admin',
              token: session.access_token
            });
          } else {
            await supabase.auth.signOut();
            setAdminUser(null);
          }
        } catch (err) {
          console.warn('Auth state change verification failed:', err);
        }
      } else {
        setAdminUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setAdminUser]);

  // Protect admin routes and handle redirects
  useEffect(() => {
    if (!sessionLoading) {
      if (adminUser) {
        if (location.pathname === '/admin') {
          navigate('/admin/dashboard', { replace: true });
        }
      } else {
        if (location.pathname === '/admin/dashboard') {
          navigate('/admin', { replace: true });
        }
      }
    }
  }, [adminUser, sessionLoading, location.pathname, navigate]);

  // 1. ADMIN AUTHORIZATION PROCESS
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email || !email.includes('@')) {
      setLoginError('Please enter a valid administrator email address.');
      return;
    }
    if (!password.trim()) {
      setLoginError('Please enter your administrator password.');
      return;
    }

    setLoggingIn(true);
    setLoginError('');

    // Local 2FA OTP request flow (Verifies password first)
    try {
      const res = await axios.post('/api/admin/request-otp', {
        email: email.trim(),
        password: password.trim()
      });

      if (res.data.success) {
        if (res.data.localDevOtp) {
          setLoginSuccessMessage(`[Local Dev Mode] OTP code is: ${res.data.localDevOtp}`);
        } else {
          setLoginSuccessMessage(res.data.message || 'OTP has been sent to your registered email.');
        }
        setOtpRequired(true);
        setCountdown(60);
        setCanResend(false);
      }
    } catch (err: any) {
      console.error('Send OTP error:', err);
      setLoginError(err.response?.data?.error || 'Invalid administrator email or password.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setLoginError('Verification code must be exactly 6 digits.');
      return;
    }

    setLoggingIn(true);
    setLoginError('');

    try {
      const res = await axios.post('/api/admin/verify-otp', {
        email: email.trim(),
        otp: otp.trim()
      });

      if (res.data.success) {
        setAdminUser({
          id: res.data.user.id,
          email: res.data.user.email,
          full_name: res.data.user.full_name,
          role: res.data.user.role,
          token: res.data.token
        });
        setOtpRequired(false);
        setOtp('');
        setLoginSuccessMessage('');
        navigate('/admin/dashboard', { replace: true });
      }
    } catch (err: any) {
      console.error('Verify OTP error:', err);
      setLoginError(err.response?.data?.error || 'Incorrect or expired 6-digit verification code.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error('Sign out error:', e);
    }
    setAdminUser(null);
    setEmail('');
    setOtp('');
    setOtpRequired(false);
    setLoginSuccessMessage('');
    navigate('/admin', { replace: true });
  };

  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: 'images' | 'brochure_pdf' | 'datasheet_pdf' | 'msds_pdf') => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingField(fieldName);

    try {
      const uploadedUrls: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Convert to base64
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (err) => reject(err);
        });
        reader.readAsDataURL(file);
        let fileContent = await base64Promise;

        if (fieldName === 'images') {
          fileContent = await resizeImageBase64(fileContent, 800, 800);
        }

        // Post to upload API
        const res = await axios.post('/api/upload', {
          fileName: file.name,
          fileContent: fileContent
        });

        if (res.data.file_url) {
          uploadedUrls.push(res.data.file_url);
        }
      }

      if (uploadedUrls.length > 0) {
        if (fieldName === 'images') {
          const currentImages = pForm.images ? pForm.images.split(',').map(s => s.trim()).filter(Boolean) : [];
          const updatedImages = [...currentImages, ...uploadedUrls].join(', ');
          setPForm({ ...pForm, images: updatedImages });
        } else {
          setPForm({ ...pForm, [fieldName]: uploadedUrls[0] });
        }
        alert('File(s) uploaded successfully!');
      }
    } catch (err: any) {
      alert('Upload failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setUploadingField(null);
      e.target.value = '';
    }
  };

  const handleConfigImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: 'home_about_image' | 'about_capabilities_image') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const resizedContent = await resizeImageBase64(reader.result as string, 1000, 750);
        const res = await axios.post('/api/upload', {
          fileName: file.name,
          fileContent: resizedContent
        });
        if (res.data.file_url) {
          setConfigFields(prev => ({ ...prev, [fieldName]: res.data.file_url }));
          alert('Image uploaded successfully! Click "Save & Sync Settings" at the bottom of the form to preserve your changes.');
        }
      } catch (err: any) {
        alert('Upload failed: ' + err.message);
      }
    };
    reader.readAsDataURL(file);
  };

  // 2. PRODUCT ACTIONS
  const handleAddProductSpecLine = () => {
    setPForm({
      ...pForm,
      technical_specifications: [...pForm.technical_specifications, { param_name: '', param_value: '' }]
    });
  };

  // Typical Properties dynamic row action functions (add, remove, shift/reorder)
  const handleAddPropertyRow = () => {
    setPForm({
      ...pForm,
      typical_properties: [...pForm.typical_properties, { parameter: '', test_method: '', unit: '', value: '' }]
    });
  };

  const handleRemovePropertyRow = (index: number) => {
    const updated = [...pForm.typical_properties];
    updated.splice(index, 1);
    setPForm({ ...pForm, typical_properties: updated });
  };

  const handleMovePropertyRow = (index: number, direction: 'up' | 'down') => {
    const updated = [...pForm.typical_properties];
    if (direction === 'up' && index > 0) {
      const temp = updated[index];
      updated[index] = updated[index - 1];
      updated[index - 1] = temp;
    } else if (direction === 'down' && index < updated.length - 1) {
      const temp = updated[index];
      updated[index] = updated[index + 1];
      updated[index + 1] = temp;
    }
    setPForm({ ...pForm, typical_properties: updated });
  };

  const handleDuplicateClick = (p: Product) => {
    setEditingProduct(null); // Save as new!
    setPForm({
      name: `Copy of ${p.name}`,
      slug: `${p.slug}-copy-${Date.now().toString().slice(-4)}`,
      category: p.category,
      short_description: p.short_description,
      full_description: p.full_description,
      packaging_sizes: p.packaging_sizes.join(', '),
      brochure_pdf: p.brochure_pdf || '',
      msds_pdf: p.msds_pdf || '',
      datasheet_pdf: p.datasheet_pdf || '',
      seo_title: `Copy of ${p.seo_title || p.name}`,
      seo_description: p.seo_description || '',
      applications: p.applications.length > 0 ? p.applications : ['', ''],
      benefits: p.benefits.length > 0 ? p.benefits : ['', ''],
      technical_specifications: p.technical_specifications.length > 0 ? p.technical_specifications : [{ param_name: 'Viscosity Grade', param_value: '' }],

      // Premium fields fallback
      grade: p.grade || '',
      api_standard: p.api_standard || '',
      jaso_standard: p.jaso_standard || '',
      subcategory: p.subcategory || '',
      specifications_standards: p.specifications_standards || ['', ''],
      typical_properties: p.typical_properties || [{ parameter: '', test_method: '', unit: '', value: '' }],
      advantages: p.advantages || ['', ''],
      certifications: p.certifications || ['API', 'JASO', 'ISO'],
      safety_information: p.safety_information || '',
      images: p.images.join(', '),
      status: p.status || 'published',
      is_featured: p.is_featured || false,
      is_new: p.is_new || false,
      display_order: p.display_order || 0,
      publish_schedule: p.publish_schedule || ''
    });
    setIsAdding(true);
    alert('Loaded a duplicate copy of the product into the form! Verify details and click "Save Product" to register.');
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryForm.name.trim()) return;
    setSavingCategory(true);
    try {
      const slug = newCategoryForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const payload = {
        name: newCategoryForm.name.trim(),
        slug,
        description: newCategoryForm.description.trim()
      };
      
      const res = await axios.post('/api/admin/categories', payload);
      if (res.data.success) {
        // Refresh categories
        const catRes = await axios.get('/api/categories');
        setCategoriesList(catRes.data);
        setNewCategoryForm({ name: '', description: '' });
        alert('New product category created successfully!');
      }
    } catch (err: any) {
      alert('Error creating category: ' + (err.response?.data?.error || err.message));
    } finally {
      setSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (catId: string, catName: string) => {
    if (!confirm(`Are you sure you want to delete category: ${catName}?\nThis won't automatically update existing products using it.`)) return;
    try {
      await axios.delete(`/api/admin/categories/${catId}`);
      // Refresh categories
      const catRes = await axios.get('/api/categories');
      setCategoriesList(catRes.data);
      alert('Category deleted successfully!');
    } catch (err: any) {
      alert('Error deleting category: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = {
        ...pForm,
        applications: pForm.applications.filter(x => x.trim()),
        benefits: pForm.benefits.filter(x => x.trim()),
        technical_specifications: pForm.technical_specifications.filter(x => x.param_name.trim()),
        specifications_standards: pForm.specifications_standards.filter(x => x.trim()),
        typical_properties: pForm.typical_properties.filter(x => x.parameter.trim()),
        advantages: pForm.advantages.filter(x => x.trim()),
        packaging_sizes: pForm.packaging_sizes.split(',').map(s => s.trim()).filter(Boolean),
        images: pForm.images.split(',').map(i => i.trim()).filter(Boolean),
        display_order: Number(pForm.display_order)
      };

      if (editingProduct) {
        // Edit Put
        await axios.put(`/api/admin/products/${editingProduct.id}`, payload);
        alert('Product modified successfully!');
      } else {
        // Create post
        await axios.post('/api/admin/products', payload);
        alert('New product registered successfully!');
      }
      setIsAdding(false);
      setEditingProduct(null);
      loadProductsList();
    } catch (err: any) {
      alert('Error saving product details: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleEditClick = (p: Product) => {
    setEditingProduct(p);
    setPForm({
      name: p.name,
      slug: p.slug,
      category: p.category,
      short_description: p.short_description,
      full_description: p.full_description,
      packaging_sizes: p.packaging_sizes.join(', '),
      brochure_pdf: p.brochure_pdf || '',
      msds_pdf: p.msds_pdf || '',
      datasheet_pdf: p.datasheet_pdf || '',
      seo_title: p.seo_title,
      seo_description: p.seo_description,
      applications: p.applications.length > 0 ? p.applications : ['', ''],
      benefits: p.benefits.length > 0 ? p.benefits : ['', ''],
      technical_specifications: p.technical_specifications.length > 0 ? p.technical_specifications : [{ param_name: 'Viscosity Grade', param_value: '' }],

      // Premium fields fallback
      grade: p.grade || '',
      api_standard: p.api_standard || '',
      jaso_standard: p.jaso_standard || '',
      subcategory: p.subcategory || '',
      specifications_standards: p.specifications_standards || ['', ''],
      typical_properties: p.typical_properties || [{ parameter: '', test_method: '', unit: '', value: '' }],
      advantages: p.advantages || ['', ''],
      certifications: p.certifications || ['API', 'JASO', 'ISO'],
      safety_information: p.safety_information || '',
      images: p.images.join(', '),
      status: p.status || 'published',
      is_featured: p.is_featured || false,
      is_new: p.is_new || false,
      display_order: p.display_order || 0,
      publish_schedule: p.publish_schedule || ''
    });
    setIsAdding(true);
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to archive product: ${name}?`)) return;
    try {
      await axios.delete(`/api/admin/products/${id}`);
      loadProductsList();
      alert('Product safely archived.');
    } catch (err: any) {
      alert('Deletion error: ' + err.message);
    }
  };

  // 3. EDIT CONFIGS ACTIONS
  const [configFields, setConfigFields] = useState<WebsiteSettings>(settings);
  useEffect(() => {
    if (settings) {
      setConfigFields(settings);
    }
  }, [settings]);

  const handleUpdateConfigs = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const primaryAddr = addressesList.find(a => a.is_primary) || addressesList[0];
      const updatedFields = {
        ...configFields,
        address: primaryAddr?.address_text || configFields.address
      };
      const res = await axios.post('/api/admin/settings', updatedFields);
      if (res.data.success) {
        setSettings(res.data.settings);
        alert('Global core system parameters updated successfully!');
        refreshSettings();
      }
    } catch (err: any) {
      alert('Casting failure: ' + err.message);
    }
  };

  const handleSavePageContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPage(true);
    try {
      const groupKeys = [...(PAGE_GROUPS[selectedPageGroup]?.keys || [])];
      if (selectedPageGroup === 'header_footer' && settings?.address) {
        if (!groupKeys.includes(settings.address)) {
          groupKeys.push(settings.address);
        }
      }
      const payload = groupKeys.map((k: string) => ({
        key: k,
        en: localPageContent[k]?.en || k,
        hi: localPageContent[k]?.hi || ''
      }));

      const res = await axios.post('/api/admin/translations/bulk', { translations: payload });
      if (res.data.success) {
        alert(`${PAGE_GROUPS[selectedPageGroup]?.name || 'Page'} content successfully updated and synchronized to Supabase Cloud Database!`);
        refreshSettings();
      }
    } catch (err: any) {
      alert('Failed to update page content: ' + err.message);
    } finally {
      setSavingPage(false);
    }
  };

  // 4. TRANSLATIONS ACTIONS
  const handleSaveTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTranslation) return;
    try {
      await axios.post('/api/admin/translations', editTranslation);
      alert('Translation dictionary string configured!');
      setEditTranslation(null);
      refreshSettings();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleCreateTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTranslation.key.trim()) return;
    try {
      await axios.post('/api/admin/translations', {
        key: newTranslation.key.trim(),
        en: newTranslation.en,
        hi: newTranslation.hi
      });
      alert('New custom translation key registered successfully!');
      setNewTranslation({ key: '', en: '', hi: '' });
      setIsAddingTranslation(false);
      refreshSettings();
    } catch (err: any) {
      alert('Failed to register translation key: ' + err.message);
    }
  };


  // MOCK LOGIN OVERLAY IF USER NOT AUTHENTICATED
  if (sessionLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 border-t-4 border-amber-500 rounded-full animate-spin"></div>
            <Shield className="w-8 h-8 text-amber-500" />
          </div>
          <div className="text-center">
            <h2 className="text-sm font-semibold tracking-wider font-mono text-white uppercase">PARAMOX ENTERPRISE</h2>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-mono">Establishing Security Session...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div id="admin-login-overlay" className="min-h-[calc(100vh-80px)] bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-4 py-16 font-sans">
        <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">

          {/* Logo & Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
              <Shield className="w-8 h-8 text-amber-500" />
            </div>
            <div>
              <span className="bg-amber-500 text-slate-950 font-bold px-3 py-1 rounded text-xs tracking-widest font-mono">PARAMOX</span>
              <h1 className="text-xl font-bold tracking-tight text-white uppercase mt-2">Control Desk Authorization</h1>
              <p className="text-xs text-slate-400 mt-1">Enterprise Passwordless Administration Portal</p>
            </div>
          </div>

          {/* Form */}
          {!otpRequired ? (
            <form onSubmit={handleSendOtp} className="space-y-4 text-xs font-sans">
              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium font-mono text-xxs uppercase tracking-wider block">Registered Admin Email</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. paramoxoffice@gmail.com"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 placeholder:text-slate-600 focus:border-amber-500 focus:outline-none transition-all duration-150"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium font-mono text-xxs uppercase tracking-wider block">Registered Admin Password</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <Key className="w-4 h-4 text-slate-500" />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (e.g. Project@paramox123)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 placeholder:text-slate-600 focus:border-amber-500 focus:outline-none transition-all duration-150"
                  />
                </div>
                <p className="text-[10px] text-slate-500 leading-normal font-mono pt-1">
                  Once your password is verified, a 6-digit OTP will be dispatched.
                </p>
              </div>

              {loginError && (
                <div className="bg-red-950/40 border border-red-800/50 text-red-400 p-3 rounded-lg text-[11px] leading-relaxed flex items-start gap-2 animate-fade-in font-mono">
                  <AlertTriangle className="w-4.5 h-4.5 text-red-405 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-800/50 disabled:text-slate-500 text-slate-950 font-bold font-mono tracking-wider uppercase w-full py-3.5 rounded-xl transition duration-150 text-center flex items-center justify-center gap-2 select-none shadow-lg shadow-amber-500/10 cursor-pointer"
              >
                {loggingIn ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <Key size={14} className="fill-slate-950" />
                    <span>Verify & Login</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs font-sans">
              <div className="space-y-3 animate-fade-in text-left">
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3.5 rounded-xl text-xxs leading-relaxed font-mono">
                  ✉️ <b>SECURITY OTP DISPATCHED:</b> {loginSuccessMessage || "OTP has been sent to your registered email."} <b className="text-white block mt-1 break-all select-all">{email}</b>.
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-medium font-mono text-xxs uppercase tracking-wider block">6-Digit Verification Code</label>
                  <input
                    type="text"
                    maxLength={6}
                    autoFocus
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                    onPaste={(e) => {
                      const paste = e.clipboardData.getData('text');
                      const digits = paste.replace(/[^0-9]/g, '').slice(0, 6);
                      setOtp(digits);
                      e.preventDefault();
                    }}
                    placeholder="Enter OTP Code"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3.5 text-slate-100 font-mono text-center text-xl tracking-[0.5em] focus:border-amber-500 focus:outline-none transition duration-150"
                  />
                  <p className="text-[10px] text-slate-500 leading-normal font-mono pt-1">
                    Check your email inbox and spam folder for the access token.
                  </p>
                </div>

                {/* Countdown & Resend Section */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-xxs font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{countdown > 0 ? `Expires in ${countdown}s` : 'OTP Expired'}</span>
                  </span>

                  <button
                    type="button"
                    disabled={!canResend || loggingIn}
                    onClick={() => handleSendOtp()}
                    className="text-amber-500 hover:text-amber-400 disabled:text-slate-600 font-bold transition-colors inline-flex items-center gap-1 select-none cursor-pointer"
                  >
                    <RotateCcw size={10} />
                    <span>Resend OTP</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => { setOtpRequired(false); setOtp(''); setLoginError(''); }}
                  className="text-slate-500 hover:text-slate-330 font-mono text-xxs block text-center w-full underline pt-2 flex items-center justify-center gap-1 select-none cursor-pointer"
                >
                  <ChevronLeft size={12} />
                  <span>Use Different Email / Back</span>
                </button>
              </div>

              {loginError && (
                <div className="bg-red-950/40 border border-red-800/50 text-red-400 p-3 rounded-lg text-[11px] leading-relaxed flex items-start gap-2 animate-fade-in font-mono">
                  <AlertTriangle className="w-4.5 h-4.5 text-red-405 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loggingIn || otp.length !== 6}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-800/50 disabled:text-slate-500 text-slate-950 font-bold font-mono tracking-wider uppercase w-full py-3.5 rounded-xl transition duration-150 text-center flex items-center justify-center gap-2 select-none shadow-lg shadow-amber-500/10 cursor-pointer"
              >
                {loggingIn ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying Code...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={14} className="fill-slate-950" />
                    <span>Verify & Establish Session</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Quick Access Info for Testing */}
          <div className="pt-4 border-t border-slate-900 text-center">
            <div className="text-[10px] text-slate-400 font-mono leading-normal bg-slate-900/50 p-3.5 rounded-xl border border-slate-800 text-left space-y-1">
              <div className="flex items-center gap-1.5 text-white font-semibold">
                <Shield size={12} className="text-amber-500" />
                <span>AUTHORIZED ADMIN ROLES</span>
              </div>
              <p className="text-[9px] text-slate-500 leading-normal pt-1">
                For instant testing, use the corporate registered ID:
              </p>
              <div className="text-amber-500 select-all font-sans font-semibold break-all">paramoxoffice@gmail.com</div>
              <p className="text-[9px] text-slate-500 leading-normal">
                An actual Supabase OTP is transmitted to this address upon submit.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="admin-workspace-portal" className="bg-slate-900 text-slate-100 min-h-screen flex flex-col md:flex-row font-sans">

      {/* Sidebar navigation */}
      <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800 flex flex-col p-6 space-y-6">
        <div>
          <span className="text-slate-500 text-[10px] uppercase font-mono tracking-widest font-bold">Manager Desk</span>
          <h2 className="text-xs font-bold text-white uppercase font-sans mt-1">Hello, Administrator</h2>
          <span className="text-[10px] text-amber-500 font-mono">Super Admin Role</span>
        </div>

        <nav className="flex flex-col gap-1.5 text-xs font-sans pt-4 flex-1">
          <button
            onClick={() => { setActiveTab('analytics'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'analytics' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <BarChart size={16} />
            <span>Dashboard Metrics</span>
          </button>
          <button
            onClick={() => { setActiveTab('submissions'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'submissions' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <FileText size={16} />
            <span>Inquiries & Leads</span>
          </button>
          <button
            onClick={() => { setActiveTab('products'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'products' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <Sliders size={16} />
            <span>Products Catalogue</span>
          </button>
          <button
            onClick={() => { setActiveTab('certificates'); setIsAdding(false); setIsAddingCertificate(false); setEditingCertificate(null); loadCertificatesList(); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'certificates' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <Award size={16} />
            <span>Quality Certifications</span>
          </button>
          <button
            onClick={() => { setActiveTab('vacancies'); setIsAdding(false); setIsAddingVacancy(false); setEditingVacancy(null); loadVacanciesList(); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'vacancies' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <Briefcase size={16} />
            <span>Active Job Vacancies</span>
          </button>
          <button
            onClick={() => { setActiveTab('pages_content'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'pages_content' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <BookOpen size={16} />
            <span>Website Pages & Content</span>
          </button>
          <button
            onClick={() => { setActiveTab('languages'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'languages' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <Globe size={16} />
            <span>Translations Dict</span>
          </button>
          <button
            onClick={() => { setActiveTab('configs'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'configs' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <Settings size={16} />
            <span>Website Configurations</span>
          </button>
          <button
            onClick={() => { setActiveTab('sliders'); setIsAdding(false); setIsAddingSlider(false); setEditingSlider(null); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'sliders' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <Image size={16} />
            <span>Hero Sliders</span>
          </button>
          <button
            onClick={() => { setActiveTab('supabase'); setIsAdding(false); }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${activeTab === 'supabase' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-900'}`}
          >
            <ShieldCheck size={16} />
            <span>Supabase Cloud Sync</span>
          </button>
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-900 transition-colors"
        >
          <LogOut size={16} />
          <span>Exit Panel</span>
        </button>
      </aside>

      {/* Main Panel views */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto">

        {/* TAB 1: ANALYTICS */}
        {activeTab === 'analytics' && submissions && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-xl font-bold uppercase tracking-tight text-white border-b border-slate-800 pb-3 font-sans">Operational Overview</h2>

            {/* Numeric boards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-left">
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-5 space-y-1">
                <span className="text-[10px] text-slate-450 uppercase">Aggregate Traffic Hits</span>
                <span className="text-2xl font-bold text-white block">{submissions.analytics.total_visitors}</span>
              </div>
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-5 space-y-1">
                <span className="text-[10px] text-slate-450 uppercase">WhatsApp click-counts</span>
                <span className="text-2xl font-bold text-amber-500 block">{submissions.analytics.whatsapp_count}</span>
              </div>
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-5 space-y-1">
                <span className="text-[10px] text-slate-450 uppercase">Quote Requests (Inboxes)</span>
                <span className="text-2xl font-bold text-white block">{submissions.analytics.quote_count}</span>
              </div>
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-5 space-y-1">
                <span className="text-[10px] text-slate-450 uppercase">Lead Submissions</span>
                <span className="text-2xl font-bold text-white block">{submissions.analytics.forms_count}</span>
              </div>
            </div>

            {/* Logs Activity Feed */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4 text-left">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">System Integrity Activity Log</h3>
              <div className="divide-y divide-slate-900 border-t border-slate-900 max-h-64 overflow-y-auto font-mono text-xxs">
                {submissions.activity_logs.map((log: any) => (
                  <div key={log.id} className="py-3 flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <div className="text-slate-350"><b className="text-amber-500">[{log.user_email}]</b> {log.action}</div>
                      <div className="text-slate-500">{log.details}</div>
                    </div>
                    <span className="text-slate-600 text-right">{log.created_at.split('T')[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES & SUBMISSIONS */}
        {activeTab === 'submissions' && submissions && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold uppercase tracking-tight text-white font-sans">Submissions & Leads Management</h2>

              {/* Filter tags code */}
              <div className="flex flex-wrap bg-slate-950 p-0.5 rounded-lg border border-slate-850 font-mono text-xxs font-medium text-slate-405">
                <button onClick={() => setSubType('leads')} className={`px-2.5 py-1.5 rounded-md ${subType === 'leads' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'hover:text-white'}`}>Contact Leads</button>
                <button onClick={() => setSubType('quotes')} className={`px-2.5 py-1.5 rounded-md ${subType === 'quotes' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'hover:text-white'}`}>Quotes ({submissions.quote_requests.length})</button>
                <button onClick={() => setSubType('dealers')} className={`px-2.5 py-1.5 rounded-md ${subType === 'dealers' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'hover:text-white'}`}>Dealers ({submissions.dealer_requests.length})</button>
                <button onClick={() => setSubType('careers')} className={`px-2.5 py-1.5 rounded-md ${subType === 'careers' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'hover:text-white'}`}>Careers ({submissions.career_applications.length})</button>
              </div>
            </div>

            {/* List entries */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden font-sans text-xs">
              <div className="overflow-x-auto">
                {subType === 'leads' && (
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="p-4">Lead Name</th>
                        <th className="p-4">Contact Info</th>
                        <th className="p-4">Subject</th>
                        <th className="p-4">Message Details</th>
                        <th className="p-4 text-right">Filed At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-350">
                      {submissions.contact_leads.map((l: any) => (
                        <tr key={l.id} className="hover:bg-slate-900/30">
                          <td className="p-4 font-bold text-white">{l.name}</td>
                          <td className="p-4 font-mono text-xxs">Email: {l.email}<br />Phone: {l.phone}</td>
                          <td className="p-4 font-semibold text-slate-200">{l.subject}</td>
                          <td className="p-4 italic max-w-sm font-sans text-slate-400">{l.message}</td>
                          <td className="p-4 text-right text-[10px] text-slate-500 font-mono">{l.created_at.split('T')[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {subType === 'quotes' && (
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="p-4">Inquirer Name</th>
                        <th className="p-4">Product Formulation</th>
                        <th className="p-4 text-center">Quantity</th>
                        <th className="p-4">Technical message details</th>
                        <th className="p-4 text-right">Filed At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-350">
                      {submissions.quote_requests.map((q: any) => (
                        <tr key={q.id} className="hover:bg-slate-900/30">
                          <td className="p-4 font-bold text-white">{q.name}<br /><span className="font-mono text-xxs text-slate-500">{q.email} | {q.phone}</span></td>
                          <td className="p-4 font-semibold text-amber-500">{q.product_name}</td>
                          <td className="p-4 text-center font-mono">{q.quantity}</td>
                          <td className="p-4 text-slate-400">{q.message}</td>
                          <td className="p-4 text-right text-[10px] text-slate-500 font-mono">{q.created_at.split('T')[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {subType === 'dealers' && (
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="p-4">Company Name</th>
                        <th className="p-4">Contact Officer</th>
                        <th className="p-4">Geographics</th>
                        <th className="p-4">Volume Scope / Type</th>
                        <th className="p-4 text-right">Filed At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-350">
                      {submissions.dealer_requests.map((d: any) => (
                        <tr key={d.id} className="hover:bg-slate-900/30">
                          <td className="p-4 font-bold text-white">{d.company_name}</td>
                          <td className="p-4 font-mono text-xxs">{d.contact_person}<br /><span className="text-slate-500">{d.email} | Phone: {d.mobile_number}</span></td>
                          <td className="p-4">{d.city}, <b className="text-slate-400">{d.state}</b></td>
                          <td className="p-4 font-mono text-xxs">Type: {d.business_type}<br />Volume: <span className="text-amber-500">{d.annual_volume}</span></td>
                          <td className="p-4 text-right text-[10px] text-slate-500 font-mono">{d.created_at.split('T')[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {subType === 'careers' && (
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="p-4">Applicant Name</th>
                        <th className="p-4">Position Requested</th>
                        <th className="p-4">Resume CV</th>
                        <th className="p-4">Letter Summary</th>
                        <th className="p-4 text-right">Filed At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-350">
                      {submissions.career_applications.map((c: any) => (
                        <tr key={c.id} className="hover:bg-slate-900/30">
                          <td className="p-4 font-bold text-white">{c.name}<br /><span className="text-xxs font-mono text-slate-500">{c.email} | {c.phone}</span></td>
                          <td className="p-4 font-semibold text-slate-350">{c.position}</td>
                          <td className="p-4">
                            <a
                              href={c.resume_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-amber-500 text-slate-950 px-2.5 py-1 rounded text-xxs font-mono font-bold tracking-wider inline-flex items-center gap-1.5"
                            >
                              <Briefcase size={10} />
                              <span>Download Resume</span>
                            </a>
                          </td>
                          <td className="p-4 text-slate-400 italic max-w-xs">{c.message}</td>
                          <td className="p-4 text-right text-[10px] text-slate-500 font-mono">{c.created_at.split('T')[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS CRUD CATALOGUE */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold uppercase tracking-tight text-white font-sans">Products Catalogue Manager</h2>
              {!isAdding && (
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsManagingCategories(true)}
                    className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-100 font-bold font-mono px-4 py-2 rounded-lg text-xxs uppercase tracking-wider flex items-center gap-1.5 select-none cursor-pointer transition"
                  >
                    <Settings size={14} className="text-amber-500" />
                    <span>Manage Categories</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setPForm({
                        name: '', slug: '', category: categoriesList[0]?.name || 'Hydraulic Oils', short_description: '', full_description: '',
                        packaging_sizes: '20 Litres, 210 Litres Barrel', brochure_pdf: '', msds_pdf: '', datasheet_pdf: '',
                        seo_title: '', seo_description: '',
                        applications: ['', ''], benefits: ['', ''],
                        technical_specifications: [{ param_name: 'Viscosity Grade', param_value: '' }],
                        grade: '',
                        api_standard: '',
                        jaso_standard: '',
                        subcategory: '',
                        specifications_standards: ['', ''],
                        typical_properties: DEFAULT_TYPICAL_PROPERTIES,
                        advantages: ['', ''],
                        certifications: ['API', 'JASO', 'ISO'],
                        safety_information: '',
                        images: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800',
                        status: 'published',
                        is_featured: false,
                        is_new: false,
                        display_order: 0,
                        publish_schedule: ''
                      });
                      setIsAdding(true);
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold font-mono px-4 py-2 rounded-lg text-xxs uppercase tracking-wider flex items-center gap-1.5 select-none cursor-pointer transition shadow shadow-amber-500/10"
                  >
                    <Plus size={14} />
                    <span>Register Lubricant</span>
                  </button>
                </div>
              )}
            </div>

            {isAdding ? (
              <form onSubmit={handleSaveProduct} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-8 text-xs text-sans">
                <div className="space-y-1 border-b border-slate-850 pb-4">
                  <h3 className="text-slate-100 font-bold text-sm uppercase font-mono">{editingProduct ? 'Update Lubricant Formulation' : 'Register New Industrial Blend'}</h3>
                  <span className="text-[10px] text-slate-500">Provide viscosity grade parameters, ASTM typical properties, and searchable keywords for sitemaps. All changes immediately synchronize with db.json.</span>
                </div>

                {/* Section 1: Basic specifications */}
                <div className="space-y-4">
                  <h4 className="text-xxs font-bold text-amber-500 uppercase tracking-widest font-mono">1. Basic Details & Classification</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Product Title Brand</label>
                      <input
                        type="text"
                        required
                        value={pForm.name}
                        onChange={(e) => {
                          const nameVal = e.target.value;
                          const slugVal = nameVal.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                          setPForm(prev => ({ 
                            ...prev, 
                            name: nameVal,
                            slug: editingProduct ? prev.slug : slugVal 
                          }));
                        }}
                        placeholder="e.g. PARAMOX PREMIUM 4T"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium font-mono">Product URL Slug</label>
                      <input
                        type="text"
                        required
                        value={pForm.slug}
                        onChange={(e) => setPForm({ ...pForm, slug: e.target.value })}
                        placeholder="e.g. paramox-premium-4t"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Category Matrix</label>
                      <select
                        value={pForm.category}
                        onChange={(e) => setPForm({ ...pForm, category: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                      >
                        {categoriesList.map((cat, i) => (
                          <option key={i} className="bg-slate-900 text-slate-100">{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Viscosity Grade</label>
                      <input
                        type="text"
                        value={pForm.grade}
                        onChange={(e) => setPForm({ ...pForm, grade: e.target.value })}
                        placeholder="e.g. 20W-40"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">API Standard</label>
                      <input
                        type="text"
                        value={pForm.api_standard}
                        onChange={(e) => setPForm({ ...pForm, api_standard: e.target.value })}
                        placeholder="e.g. API SN"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">JASO Standard</label>
                      <input
                        type="text"
                        value={pForm.jaso_standard}
                        onChange={(e) => setPForm({ ...pForm, jaso_standard: e.target.value })}
                        placeholder="e.g. JASO MA2"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Subcategory Descriptor</label>
                      <input
                        type="text"
                        value={pForm.subcategory}
                        onChange={(e) => setPForm({ ...pForm, subcategory: e.target.value })}
                        placeholder="e.g. Semi-Synthetic / Passenger Car"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium font-mono">Packs (Comma-separated)</label>
                      <input
                        type="text"
                        value={pForm.packaging_sizes}
                        onChange={(e) => setPForm({ ...pForm, packaging_sizes: e.target.value })}
                        placeholder="e.g. 1 Litre, 5 Litres, 210 Litres"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Media and Documents */}
                <div className="space-y-4 pt-4 border-t border-slate-900">
                  <h4 className="text-xxs font-bold text-amber-500 uppercase tracking-widest font-mono">2. Media & Resources Links</h4>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Product Gallery Images (Comma-separated URLs)</label>
                    <input
                      type="text"
                      required
                      value={pForm.images}
                      onChange={(e) => setPForm({ ...pForm, images: e.target.value })}
                      placeholder="e.g. url1.jpg, url2.jpg"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none font-mono"
                    />
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-white rounded-md text-xxs font-mono cursor-pointer transition select-none">
                        <Upload size={12} className="text-amber-500" />
                        <span>{uploadingField === 'images' ? 'Uploading...' : 'Upload Image(s)'}</span>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingField !== null}
                          onChange={(e) => handleFileUpload(e, 'images')}
                        />
                      </label>
                      <span className="text-slate-500 text-[10px]">Multiple files allowed. Images will append to the list.</span>
                    </div>
                    {pForm.images.split(',').map(s => s.trim()).filter(Boolean).length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {pForm.images.split(',').map(s => s.trim()).filter(Boolean).map((imgUrl, idx) => (
                          <div key={idx} className="relative group w-14 h-14 border border-slate-850 rounded-lg overflow-hidden bg-slate-900">
                            <img src={imgUrl} className="w-full h-full object-cover" alt="" />
                            <button
                              type="button"
                              onClick={() => {
                                const current = pForm.images.split(',').map(x => x.trim()).filter(Boolean);
                                current.splice(idx, 1);
                                setPForm({ ...pForm, images: current.join(', ') });
                              }}
                              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-500 hover:text-red-400 transition duration-150 cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Catalogue / Brochure PDF URL</label>
                      <input
                        type="text"
                        value={pForm.brochure_pdf}
                        onChange={(e) => setPForm({ ...pForm, brochure_pdf: e.target.value })}
                        placeholder="/downloads/catalogue.pdf"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none font-mono"
                      />
                      <div className="pt-1">
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-white rounded-md text-xxs font-mono cursor-pointer transition select-none">
                          <FileText size={10} className="text-amber-500" />
                          <span>{uploadingField === 'brochure_pdf' ? 'Uploading...' : 'Upload PDF'}</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            disabled={uploadingField !== null}
                            onChange={(e) => handleFileUpload(e, 'brochure_pdf')}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Technical Datasheet (TDS) PDF URL</label>
                      <input
                        type="text"
                        value={pForm.datasheet_pdf}
                        onChange={(e) => setPForm({ ...pForm, datasheet_pdf: e.target.value })}
                        placeholder="/downloads/tds_spec.pdf"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none font-mono"
                      />
                      <div className="pt-1">
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-white rounded-md text-xxs font-mono cursor-pointer transition select-none">
                          <FileText size={10} className="text-amber-500" />
                          <span>{uploadingField === 'datasheet_pdf' ? 'Uploading...' : 'Upload PDF'}</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            disabled={uploadingField !== null}
                            onChange={(e) => handleFileUpload(e, 'datasheet_pdf')}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Safety Datasheet (MSDS) PDF URL</label>
                      <input
                        type="text"
                        value={pForm.msds_pdf}
                        onChange={(e) => setPForm({ ...pForm, msds_pdf: e.target.value })}
                        placeholder="/downloads/msds_hazard.pdf"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none font-mono"
                      />
                      <div className="pt-1">
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-white rounded-md text-xxs font-mono cursor-pointer transition select-none">
                          <FileText size={10} className="text-amber-500" />
                          <span>{uploadingField === 'msds_pdf' ? 'Uploading...' : 'Upload PDF'}</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            disabled={uploadingField !== null}
                            onChange={(e) => handleFileUpload(e, 'msds_pdf')}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Narratives */}
                <div className="space-y-4 pt-4 border-t border-slate-900">
                  <h4 className="text-xxs font-bold text-amber-500 uppercase tracking-widest font-mono">3. Description Overview</h4>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Short Card Summary (Conveys direct value proposition)</label>
                    <input
                      type="text"
                      required
                      value={pForm.short_description}
                      onChange={(e) => setPForm({ ...pForm, short_description: e.target.value })}
                      placeholder="e.g. High-performance semi-synthetic engine oil designed for high-stress motorbikes."
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2.5 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Full Narrative Description (Appears on product details page)</label>
                    <textarea
                      rows={4}
                      required
                      value={pForm.full_description}
                      onChange={(e) => setPForm({ ...pForm, full_description: e.target.value })}
                      placeholder="e.g. PARAMOX PREMIUM 4T contains highly refined base oils carefully blended with balanced thermal properties to minimize friction..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2.5 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* Section 4: Dynamic lists and lists arrays */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-900">

                  {/* Applications editor */}
                  <div className="bg-slate-900 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xxs font-bold text-slate-100 uppercase font-mono">4. Recommended Applications</h4>
                      <button
                        type="button"
                        onClick={() => setPForm({ ...pForm, applications: [...pForm.applications, ''] })}
                        className="bg-slate-950 border border-slate-800 text-amber-500 px-2 py-0.5 rounded text-[10px] font-mono hover:bg-slate-850"
                      >
                        + Add Application
                      </button>
                    </div>
                    <div className="space-y-2">
                      {pForm.applications.map((app, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={app}
                            placeholder="e.g. Multi-valve motorcycle engines"
                            onChange={(e) => {
                              const updated = [...pForm.applications];
                              updated[idx] = e.target.value;
                              setPForm({ ...pForm, applications: updated });
                            }}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...pForm.applications];
                              updated.splice(idx, 1);
                              setPForm({ ...pForm, applications: updated });
                            }}
                            className="bg-red-950 border border-red-900 text-red-400 px-3 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits editor */}
                  <div className="bg-slate-900 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xxs font-bold text-slate-100 uppercase font-mono">5. Core Features & Benefits</h4>
                      <button
                        type="button"
                        onClick={() => setPForm({ ...pForm, benefits: [...pForm.benefits, ''] })}
                        className="bg-slate-950 border border-slate-800 text-amber-500 px-2 py-0.5 rounded text-[10px] font-mono hover:bg-slate-850"
                      >
                        + Add Benefit
                      </button>
                    </div>
                    <div className="space-y-2">
                      {pForm.benefits.map((ben, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={ben}
                            placeholder="e.g. Reduces engine wear by up to 50%"
                            onChange={(e) => {
                              const updated = [...pForm.benefits];
                              updated[idx] = e.target.value;
                              setPForm({ ...pForm, benefits: updated });
                            }}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...pForm.benefits];
                              updated.splice(idx, 1);
                              setPForm({ ...pForm, benefits: updated });
                            }}
                            className="bg-red-950 border border-red-900 text-red-400 px-3 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Advantages editor */}
                  <div className="bg-slate-900 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xxs font-bold text-slate-100 uppercase font-mono">6. Performance Advantages</h4>
                      <button
                        type="button"
                        onClick={() => setPForm({ ...pForm, advantages: [...pForm.advantages, ''] })}
                        className="bg-slate-950 border border-slate-800 text-amber-500 px-2 py-0.5 rounded text-[10px] font-mono hover:bg-slate-850"
                      >
                        + Add Advantage
                      </button>
                    </div>
                    <div className="space-y-2">
                      {pForm.advantages.map((adv, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={adv}
                            placeholder="e.g. Active piston cleansing technology"
                            onChange={(e) => {
                              const updated = [...pForm.advantages];
                              updated[idx] = e.target.value;
                              setPForm({ ...pForm, advantages: updated });
                            }}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...pForm.advantages];
                              updated.splice(idx, 1);
                              setPForm({ ...pForm, advantages: updated });
                            }}
                            className="bg-red-950 border border-red-900 text-red-400 px-3 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Meets and exceeds standards editor */}
                  <div className="bg-slate-900 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xxs font-bold text-slate-100 uppercase font-mono">7. Meets & Exceeds Standards</h4>
                      <button
                        type="button"
                        onClick={() => setPForm({ ...pForm, specifications_standards: [...pForm.specifications_standards, ''] })}
                        className="bg-slate-950 border border-slate-800 text-amber-500 px-2 py-0.5 rounded text-[10px] font-mono hover:bg-slate-850"
                      >
                        + Add Standard
                      </button>
                    </div>
                    <div className="space-y-2">
                      {pForm.specifications_standards.map((std, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={std}
                            placeholder="e.g. API SN or JASO MA2"
                            onChange={(e) => {
                              const updated = [...pForm.specifications_standards];
                              updated[idx] = e.target.value;
                              setPForm({ ...pForm, specifications_standards: updated });
                            }}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...pForm.specifications_standards];
                              updated.splice(idx, 1);
                              setPForm({ ...pForm, specifications_standards: updated });
                            }}
                            className="bg-red-950 border border-red-900 text-red-400 px-3 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Section 5: Reorderable Typical Properties Table Editor */}
                <div className="bg-slate-900 rounded-xl p-5 space-y-4 pt-4 border border-slate-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-100 uppercase font-mono">8. Typical Technical Properties Editor (ASTM/ISO)</h4>
                      <span className="text-[9px] text-slate-500 block leading-normal">Configure parameter metrics, ASTM test numbers, fluid units, and precise measurements. Use arrows to reorder rows dynamically.</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddPropertyRow}
                      className="bg-slate-950 border border-slate-800 text-amber-500 px-3 py-1.5 rounded text-xxs font-mono hover:bg-slate-850"
                    >
                      + Add Property Row
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-850">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-950 border-b border-slate-850 font-mono text-[9px] uppercase text-slate-400">
                          <th className="p-3">Parameter Property</th>
                          <th className="p-3">Test Method</th>
                          <th className="p-3">Unit</th>
                          <th className="p-3">Value</th>
                          <th className="p-3 text-right">Actions / Reorder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-850 bg-slate-950/40">
                        {pForm.typical_properties.map((prop, idx) => (
                          <tr key={idx} className="hover:bg-slate-900/30">
                            <td className="p-2">
                              <input
                                type="text"
                                placeholder="e.g. Kinematic Viscosity @ 100°C"
                                value={prop.parameter}
                                onChange={(e) => {
                                  const updated = [...pForm.typical_properties];
                                  updated[idx].parameter = e.target.value;
                                  setPForm({ ...pForm, typical_properties: updated });
                                }}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-100"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="text"
                                placeholder="e.g. ASTM D445"
                                value={prop.test_method}
                                onChange={(e) => {
                                  const updated = [...pForm.typical_properties];
                                  updated[idx].test_method = e.target.value;
                                  setPForm({ ...pForm, typical_properties: updated });
                                }}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-100 font-mono text-xxs"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="text"
                                placeholder="e.g. cSt"
                                value={prop.unit}
                                onChange={(e) => {
                                  const updated = [...pForm.typical_properties];
                                  updated[idx].unit = e.target.value;
                                  setPForm({ ...pForm, typical_properties: updated });
                                }}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-100 font-mono text-center"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="text"
                                placeholder="e.g. 14.5"
                                value={prop.value}
                                onChange={(e) => {
                                  const updated = [...pForm.typical_properties];
                                  updated[idx].value = e.target.value;
                                  setPForm({ ...pForm, typical_properties: updated });
                                }}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-amber-500 font-bold font-mono"
                              />
                            </td>
                            <td className="p-2 text-right flex gap-1 justify-end items-center">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => handleMovePropertyRow(idx, 'up')}
                                className="bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-800 p-1 rounded text-xxs font-bold text-slate-300"
                                title="Move Up"
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={idx === pForm.typical_properties.length - 1}
                                onClick={() => handleMovePropertyRow(idx, 'down')}
                                className="bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-800 p-1 rounded text-xxs font-bold text-slate-300"
                                title="Move Down"
                              >
                                ↓
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemovePropertyRow(idx)}
                                className="bg-red-950/50 hover:bg-red-900 border border-red-900 p-1 px-2 rounded text-red-400 font-bold"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Section 6: Safety Compliance and Publishing configs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-900">
                  <div className="space-y-4">
                    <h4 className="text-xxs font-bold text-amber-500 uppercase tracking-widest font-mono">9. Health & Safety (HSE) Narrative</h4>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Safety Guidelines summary</label>
                      <textarea
                        rows={3}
                        value={pForm.safety_information}
                        onChange={(e) => setPForm({ ...pForm, safety_information: e.target.value })}
                        placeholder="e.g. This product is unlikely to present any significant health or safety hazard when properly used in recommended applications..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 bg-slate-900/40 p-5 border border-slate-900 rounded-xl text-left space-y-3">
                    <h4 className="text-xxs font-bold text-slate-100 uppercase tracking-widest font-mono">10. Publish Options & SEO</h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-400 font-medium">Meta SEO Title</label>
                        <input
                          type="text"
                          value={pForm.seo_title}
                          onChange={(e) => setPForm({ ...pForm, seo_title: e.target.value })}
                          placeholder="API SEO Title"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 font-medium">Meta SEO Description</label>
                        <input
                          type="text"
                          value={pForm.seo_description}
                          onChange={(e) => setPForm({ ...pForm, seo_description: e.target.value })}
                          placeholder="Sitemaps summary..."
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-6 items-center pt-2 font-mono text-xxs">
                      <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                        <input
                          type="checkbox"
                          checked={pForm.is_featured}
                          onChange={(e) => setPForm({ ...pForm, is_featured: e.target.checked })}
                          className="rounded text-amber-500 bg-slate-900 border-slate-800 focus:ring-amber-500 h-4 w-4"
                        />
                        <span>Featured on Homepage</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                        <input
                          type="checkbox"
                          checked={pForm.is_new}
                          onChange={(e) => setPForm({ ...pForm, is_new: e.target.checked })}
                          className="rounded text-amber-500 bg-slate-900 border-slate-800 focus:ring-amber-500 h-4 w-4"
                        />
                        <span>Show 'NEW' Badge</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400">Status:</span>
                        <select
                          value={pForm.status}
                          onChange={(e) => setPForm({ ...pForm, status: e.target.value as any })}
                          className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-slate-100 focus:border-amber-500"
                        >
                          <option value="published" className="bg-slate-900 text-slate-100">Published</option>
                          <option value="draft" className="bg-slate-900 text-slate-100">Draft (Private)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions Panel */}
                <div className="flex gap-4 pt-6 border-t border-slate-900">
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl font-mono text-xxs uppercase tracking-wider shadow"
                  >
                    Save Product Formulation
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsAdding(false); setEditingProduct(null); }}
                    className="bg-slate-900 border border-slate-800 text-slate-400 px-6 py-3 rounded-xl hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden font-sans">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase text-slate-400">
                    <tr>
                      <th className="p-4">Product Lube Name</th>
                      <th className="p-4">Category Matrix</th>
                      <th className="p-4">Packaging size details</th>
                      <th className="p-4 text-right">Operational Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-350">
                    {productsList.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-900/40">
                        <td className="p-4 font-bold text-white uppercase">
                          <span className="flex items-center gap-2">
                            {p.is_featured && <span className="bg-amber-500 text-slate-950 text-[8px] font-bold font-mono px-1 rounded uppercase">FEATURED</span>}
                            {p.is_new && <span className="bg-cyan-500 text-slate-950 text-[8px] font-bold font-mono px-1 rounded uppercase">NEW</span>}
                            {p.status === 'draft' && <span className="bg-red-500 text-slate-950 text-[8px] font-bold font-mono px-1 rounded uppercase">DRAFT</span>}
                            <span>{p.name}</span>
                          </span>
                          <span className="text-[10px] text-amber-500 font-mono block normal-case font-medium">{p.grade || 'No Grade Assigned'}</span>
                          <span className="text-xxs text-slate-500 leading-normal font-mono lowercase block">url: /product/{p.slug}</span>
                        </td>
                        <td className="p-4">
                          <span className="bg-slate-900 px-2 py-0.5 rounded text-[10px] border border-slate-800 font-semibold text-slate-450 uppercase">{p.category}</span>
                        </td>
                        <td className="p-4 text-[11px] font-mono">{p.packaging_sizes ? p.packaging_sizes.join(' | ') : ''}</td>
                        <td className="p-4 text-right space-x-1.5 flex justify-end items-center mt-2.5">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-1 px-2 rounded hover:bg-slate-900 text-amber-500 inline-flex items-center gap-1 select-none text-[10px] border border-transparent hover:border-amber-500/20"
                          >
                            <Edit size={12} />
                            <span>Edit Specs</span>
                          </button>
                          <button
                            onClick={() => handleDuplicateClick(p)}
                            className="p-1 px-2 rounded hover:bg-slate-900 text-cyan-400 inline-flex items-center gap-1 select-none text-[10px] border border-transparent hover:border-cyan-500/20"
                          >
                            <Plus size={12} />
                            <span>Duplicate</span>
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="p-1 px-2 rounded hover:bg-red-955 text-red-405 inline-flex items-center gap-1 select-none text-[10px]"
                          >
                            <Trash2 size={12} />
                            <span>Archive</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* CATEGORIES MANAGEMENT MODAL */}
            {isManagingCategories && (
              <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
                <div className="bg-slate-950 border border-slate-800 rounded-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl text-left relative overflow-hidden flex flex-col max-h-[90vh] font-sans">
                  
                  {/* Modal Header */}
                  <div className="flex items-center justify-between border-b border-slate-900 pb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-100 uppercase font-mono tracking-wider flex items-center gap-2">
                        <Settings className="text-amber-500" size={16} />
                        <span>Manage Product Categories</span>
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono mt-1">Add, review, or delete categories used in the Product Matrix catalog.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsManagingCategories(false)}
                      className="text-slate-450 hover:text-white font-mono text-sm px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg cursor-pointer"
                    >
                      ✕ Close
                    </button>
                  </div>

                  {/* Modal Content */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pr-1">
                    
                    {/* Left: Categories List */}
                    <div className="space-y-4">
                      <h4 className="text-[11px] font-bold text-amber-500 uppercase tracking-widest font-mono">Existing Categories</h4>
                      <div className="space-y-2 max-h-[45vh] overflow-y-auto pr-2 divide-y divide-slate-900">
                        {categoriesList.map((cat) => {
                          const isCustom = cat.id && (cat.id.startsWith('cat_') || !['cat1','cat2','cat3','cat4','cat5','cat6','cat7','cat8'].includes(cat.id));
                          return (
                            <div key={cat.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                              <div className="space-y-0.5">
                                <div className="font-bold text-slate-200">{cat.name}</div>
                                <div className="text-[10px] text-slate-450 font-mono block">slug: {cat.slug}</div>
                                {cat.description && (
                                  <div className="text-[10px] text-slate-500 leading-relaxed font-sans mt-0.5">{cat.description}</div>
                                )}
                              </div>
                              {isCustom && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCategory(cat.id, cat.name)}
                                  className="p-1.5 bg-red-950/40 border border-red-900/50 hover:bg-red-900 text-red-400 rounded-lg text-xxs font-mono cursor-pointer shrink-0 transition"
                                  title="Delete Category"
                                >
                                  Delete
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right: Add New Category Form */}
                    <form onSubmit={handleSaveCategory} className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4 h-fit">
                      <h4 className="text-[11px] font-bold text-amber-500 uppercase tracking-widest font-mono">Create New Category</h4>
                      
                      <div className="space-y-1.5 text-xs">
                        <label className="text-slate-400 font-medium">Category Name</label>
                        <input
                          type="text"
                          required
                          value={newCategoryForm.name}
                          onChange={(e) => setNewCategoryForm({ ...newCategoryForm, name: e.target.value })}
                          placeholder="e.g. Motorcycle Oils"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <label className="text-slate-400 font-medium">Description</label>
                        <textarea
                          rows={3}
                          value={newCategoryForm.description}
                          onChange={(e) => setNewCategoryForm({ ...newCategoryForm, description: e.target.value })}
                          placeholder="e.g. High performance formulation engine lubricants for multi-valve motorcycle engines..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={savingCategory || !newCategoryForm.name.trim()}
                        className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-800/40 text-slate-950 font-bold font-mono text-xxs uppercase tracking-wider w-full py-2.5 rounded-lg text-center cursor-pointer transition shadow"
                      >
                        {savingCategory ? 'Saving Category...' : 'Save & Sync Category'}
                      </button>
                    </form>

                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* WEBSITE PAGES & CONTENT MANAGER */}
        {activeTab === 'pages_content' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-sm font-mono font-bold tracking-wider text-slate-100 uppercase">Website Pages & Content Manager</h2>
              <p className="text-slate-400 text-[11px] font-sans mt-0.5">Select a website page from the list below to edit all its text content blocks in English and Hindi. All changes are synchronized to the Supabase Cloud Database instantly.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start font-sans">
              {/* Sidebar: Page selection list */}
              <div className="lg:col-span-1 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-3 space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest px-2.5 py-1 block">Select Page / Section</span>
                {Object.entries(PAGE_GROUPS).map(([key, group]) => {
                  const isSelected = selectedPageGroup === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSelectedPageGroup(key);
                        setPageContentSearchQuery('');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-xxs font-mono uppercase tracking-wider transition-colors cursor-pointer border ${isSelected ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 font-bold' : 'border-transparent text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'}`}
                    >
                      <span>{group.name}</span>
                      <span className="bg-slate-900 text-slate-500 text-[9px] px-1.5 py-0.5 rounded-md border border-slate-855 font-mono font-bold">{group.keys.length} fields</span>
                    </button>
                  );
                })}
              </div>

              {/* Main edit form area */}
              <div className="lg:col-span-3 space-y-4">
                <form onSubmit={handleSavePageContent} className="bg-slate-950 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
                    <div>
                      <h3 className="text-xs font-mono font-bold text-amber-500 uppercase tracking-wider">
                        Editing: {PAGE_GROUPS[selectedPageGroup]?.name}
                      </h3>
                      <p className="text-[10px] text-slate-500 mt-0.5">Use the inputs below to configure texts. Leave empty to delete or revert.</p>
                    </div>

                    {/* Search filter input */}
                    <div className="relative max-w-xs w-full">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                        <Search size={12} />
                      </span>
                      <input
                        type="text"
                        placeholder="Search keys or phrases..."
                        value={pageContentSearchQuery}
                        onChange={(e) => setPageContentSearchQuery(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3.5 py-1.5 text-slate-100 font-medium text-xxs placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* List of translations */}
                  <div className="space-y-5 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {(() => {
                      const keys = [...(PAGE_GROUPS[selectedPageGroup]?.keys || [])];
                      if (selectedPageGroup === 'header_footer' && settings?.address) {
                        if (!keys.includes(settings.address)) {
                          keys.push(settings.address);
                        }
                      }
                      const filteredKeys = keys.filter((k: string) => {
                        if (!pageContentSearchQuery) return true;
                        const match = translations.find(x => x.key === k);
                        const q = pageContentSearchQuery.toLowerCase();
                        return k.toLowerCase().includes(q) || 
                               (match?.en || '').toLowerCase().includes(q) || 
                               (match?.hi || '').toLowerCase().includes(q);
                      });

                      if (filteredKeys.length === 0) {
                        return (
                          <div className="text-center py-10 bg-slate-900/20 border border-dashed border-slate-850 rounded-xl">
                            <p className="text-slate-500 text-xxs font-mono">No translation keys match your search filters.</p>
                          </div>
                        );
                      }

                      return filteredKeys.map((k: string) => {
                        const enVal = localPageContent[k]?.en || '';
                        const hiVal = localPageContent[k]?.hi || '';
                        const isLong = enVal.length > 70 || hiVal.length > 70 || k.length > 50;

                        return (
                          <div key={k} className="bg-slate-900/40 border border-slate-900 p-4 rounded-xl space-y-3 hover:border-slate-800 transition-colors text-xs text-left">
                            <div className="flex items-center justify-between gap-2 border-b border-slate-900/60 pb-1.5">
                              <span className="font-mono font-bold text-amber-400 text-xxs uppercase tracking-wide">{k}</span>
                              <span className="text-[9px] text-slate-505 font-mono">key</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-slate-400 font-medium text-[10px] uppercase font-mono tracking-wider block">English Phrase</label>
                                {isLong ? (
                                  <textarea
                                    rows={3}
                                    value={enVal}
                                    onChange={(e) => handleLocalContentChange(k, 'en', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-500 focus:outline-none font-sans"
                                  />
                                ) : (
                                  <input
                                    type="text"
                                    value={enVal}
                                    onChange={(e) => handleLocalContentChange(k, 'en', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-500 focus:outline-none font-sans"
                                  />
                                )}
                              </div>

                              <div className="space-y-1">
                                <label className="text-slate-400 font-medium text-[10px] uppercase font-mono tracking-wider block">Hindi Phrase (हिन्दी)</label>
                                {isLong ? (
                                  <textarea
                                    rows={3}
                                    value={hiVal}
                                    onChange={(e) => handleLocalContentChange(k, 'hi', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-500 focus:outline-none font-sans"
                                  />
                                ) : (
                                  <input
                                    type="text"
                                    value={hiVal}
                                    onChange={(e) => handleLocalContentChange(k, 'hi', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-500 focus:outline-none font-sans"
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>

                  <div className="flex items-center justify-end gap-3 border-t border-slate-900 pt-4">
                    <button
                      type="submit"
                      disabled={savingPage}
                      className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-800 text-slate-950 font-bold px-6 py-2.5 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      {savingPage ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                          <span>Saving Changes...</span>
                        </>
                      ) : (
                        <span>Save Page Content</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LANGUAGES DICTIONARY */}
        {activeTab === 'languages' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold uppercase tracking-tight text-white font-sans">Language Dictionary Translations</h2>
              {!editTranslation && !isAddingTranslation && (
                <button
                  type="button"
                  onClick={() => setIsAddingTranslation(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={12} />
                  <span>Add Custom Key</span>
                </button>
              )}
            </div>

            {editTranslation ? (
              <form onSubmit={handleSaveTranslation} className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4 max-w-md">
                <h3 className="text-xs font-bold text-slate-100 uppercase font-mono">Modifying Tag: {editTranslation.key}</h3>

                <div className="space-y-3 font-sans text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">English Phrase</label>
                    <input
                      type="text"
                      required
                      value={editTranslation.en}
                      onChange={(e) => setEditTranslation({ ...editTranslation, en: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Hindi (हिन्दी) Phrase</label>
                    <input
                      type="text"
                      required
                      value={editTranslation.hi}
                      onChange={(e) => setEditTranslation({ ...editTranslation, hi: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3 text-xs">
                  <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg font-mono cursor-pointer">Apply String</button>
                  <button type="button" onClick={() => setEditTranslation(null)} className="bg-slate-900 text-slate-400 px-4 py-2 rounded-lg cursor-pointer">Cancel</button>
                </div>
              </form>
            ) : isAddingTranslation ? (
              <form onSubmit={handleCreateTranslation} className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4 max-w-md animate-fade-in">
                <h3 className="text-xs font-bold text-amber-500 uppercase font-mono">Add New Translation Key</h3>

                <div className="space-y-3 font-sans text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Translation Key (Must match text in code exactly)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Contact our laboratory desk"
                      value={newTranslation.key}
                      onChange={(e) => setNewTranslation({ ...newTranslation, key: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">English Translation</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Contact our laboratory desk"
                      value={newTranslation.en}
                      onChange={(e) => setNewTranslation({ ...newTranslation, en: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Hindi (हिन्दी) Translation</label>
                    <input
                      type="text"
                      placeholder="e.g. हमारी प्रयोगशाला डेस्क से संपर्क करें"
                      value={newTranslation.hi}
                      onChange={(e) => setNewTranslation({ ...newTranslation, hi: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-400"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3 text-xs">
                  <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg font-mono cursor-pointer">Create Translation</button>
                  <button type="button" onClick={() => { setIsAddingTranslation(false); setNewTranslation({ key: '', en: '', hi: '' }); }} className="bg-slate-900 text-slate-400 px-4 py-2 rounded-lg cursor-pointer">Cancel</button>
                </div>
              </form>
            ) : (
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden font-sans text-xs">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-900 border-b border-slate-800 font-mono text-[9px] uppercase text-slate-400">
                    <tr>
                      <th className="p-4">UI String Key</th>
                      <th className="p-4">English Formulation</th>
                      <th className="p-4">Hindi Formulation (हिन्दी)</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-350">
                    {translations.map((t, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/30 font-mono">
                        <td className="p-4 text-amber-501 font-bold">{t.key}</td>
                        <td className="p-4 text-slate-300 font-sans">{t.en}</td>
                        <td className="p-4 text-slate-400 font-sans">{t.hi}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setEditTranslation(t)}
                            className="bg-slate-900 border border-slate-800 text-slate-400 hover:text-white px-2 py-1 rounded text-xxs font-mono uppercase font-bold"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: WEBSITE CONFIGURATIONS */}
        {activeTab === 'configs' && (
          <form onSubmit={handleUpdateConfigs} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 text-xs text-sans text-left animate-fade-in font-sans">
            <div className="border-b border-slate-900 pb-3">
              <h2 className="text-sm font-mono font-bold tracking-wider text-slate-100 uppercase">Global System & Footer Settings</h2>
              <p className="text-slate-400 text-[11px] font-sans mt-0.5">Manage company information, contact desk details, footer descriptions, copyright notices, and social media links. All changes update on the site immediately and sync to Supabase Cloud Database.</p>
            </div>

            {/* General Corporate Info */}
            <div className="space-y-4">
              <h3 className="text-xxs font-mono font-bold text-amber-500 uppercase tracking-widest">1. Corporate Identity & Support Desk</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">Registered Corporate Name</label>
                  <input
                    type="text"
                    value={configFields.company_name || ''}
                    onChange={(e) => setConfigFields({ ...configFields, company_name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium font-mono">Active Support Email</label>
                  <input
                    type="email"
                    value={configFields.contact_email || ''}
                    onChange={(e) => setConfigFields({ ...configFields, contact_email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">Sales Phone Line</label>
                  <input
                    type="text"
                    value={configFields.sales_number || ''}
                    onChange={(e) => setConfigFields({ ...configFields, sales_number: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium font-mono">Support Phone Line</label>
                  <input
                    type="text"
                    value={configFields.support_number || ''}
                    onChange={(e) => setConfigFields({ ...configFields, support_number: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium font-mono">WhatsApp Number</label>
                  <input
                    type="text"
                    value={configFields.whatsapp_number || ''}
                    onChange={(e) => setConfigFields({ ...configFields, whatsapp_number: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1 font-sans">
                <label className="text-slate-400 font-medium">Default pre-filled WhatsApp message template</label>
                <textarea
                  rows={2}
                  value={configFields.whatsapp_default_message || ''}
                  onChange={(e) => setConfigFields({ ...configFields, whatsapp_default_message: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none font-sans"
                />
              </div>
            </div>

            {/* Office & Plant Addresses Manager */}
            <div className="space-y-4 pt-4 border-t border-slate-900 font-sans">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-xxs font-mono font-bold text-amber-500 uppercase tracking-widest">2. Office & Plant Addresses Manager</h3>
                  <p className="text-[10px] text-slate-500 font-sans mt-0.5">Define your main blending facility or sales offices. The address marked as Primary is displayed on the Contact page map.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingAddress(null);
                    setAddrForm({ title: '', address_text: '', is_primary: addressesList.length === 0 });
                    setIsAddingAddress(true);
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3.5 py-2 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                >
                  + Register New Location
                </button>
              </div>

              {/* Add / Edit Address Form */}
              {isAddingAddress && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 animate-fade-in text-xs font-sans text-left">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="font-bold text-slate-200 uppercase font-mono tracking-wider">
                      {editingAddress ? 'Update Office Location' : 'Register New Office Location'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => { setIsAddingAddress(false); setEditingAddress(null); }}
                      className="text-slate-400 hover:text-white font-mono text-[10px]"
                    >
                      ✕ Close Form
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-450 font-medium">Location Title (e.g. Manufacturing Blending Plant)</label>
                      <input
                        type="text"
                        required
                        value={addrForm.title}
                        onChange={(e) => setAddrForm({ ...addrForm, title: e.target.value })}
                        placeholder="e.g. Corporate Headquarters"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center pt-5">
                      <label className="flex items-center gap-2 cursor-pointer select-none font-medium text-slate-300">
                        <input
                          type="checkbox"
                          checked={addrForm.is_primary}
                          onChange={(e) => setAddrForm({ ...addrForm, is_primary: e.target.checked })}
                          className="accent-amber-500 h-4 w-4"
                        />
                        <span>Set as Primary Location (Visible on Map)</span>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-450 font-medium">Physical Address Text</label>
                    <textarea
                      rows={2}
                      required
                      value={addrForm.address_text}
                      onChange={(e) => setAddrForm({ ...addrForm, address_text: e.target.value })}
                      placeholder="Enter full physical address details..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none font-sans"
                    />
                  </div>

                  <div className="flex gap-2 justify-end border-t border-slate-800 pt-3">
                    <button
                      type="button"
                      onClick={editingAddress ? handleUpdateAddress : handleCreateAddress}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {editingAddress ? 'Save Changes' : 'Add & Sync Location'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsAddingAddress(false); setEditingAddress(null); }}
                      className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold px-4 py-2 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Grid of registered office locations */}
              {(() => {
                const safeAddresses = Array.isArray(addressesList) && addressesList.length > 0 ? addressesList : initialAddresses;
                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {safeAddresses.map((addr) => (
                      <div key={addr.id} className="bg-slate-950 border border-slate-850 p-4 rounded-xl flex flex-col justify-between space-y-3 hover:border-slate-750 transition-colors">
                        <div className="space-y-1.5 text-left">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-200 text-xs uppercase tracking-wide">{addr.title}</span>
                            <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-semibold border ${addr.is_primary ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' : 'bg-slate-900 text-slate-550 border-slate-800'}`}>
                              {addr.is_primary ? 'PRIMARY (ON MAP)' : 'SECONDARY'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{addr.address_text}</p>
                        </div>

                        <div className="border-t border-slate-900 pt-2.5 flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingAddress(addr);
                              setAddrForm({
                                title: addr.title,
                                address_text: addr.address_text,
                                is_primary: addr.is_primary
                              });
                              setIsAddingAddress(true);
                              window.scrollTo({ top: 300, behavior: 'smooth' });
                            }}
                            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
                            title="Edit Address"
                          >
                            <Edit size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteAddress(addr.id, addr.title)}
                            disabled={addr.is_primary && safeAddresses.length > 1}
                            className="p-1.5 rounded text-red-400 hover:text-red-350 hover:bg-red-950/20 transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                            title="Delete Address"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Footer Customization Section */}
            <div className="space-y-4 pt-4 border-t border-slate-900 font-sans">
              <h3 className="text-xxs font-mono font-bold text-amber-500 uppercase tracking-widest">2. Website Footer Data & Social Links</h3>

              <div className="space-y-1">
                <label className="text-slate-400 font-medium">Footer Corporate About Description</label>
                <textarea
                  rows={3}
                  value={configFields.footer_about_text || ''}
                  onChange={(e) => setConfigFields({ ...configFields, footer_about_text: e.target.value })}
                  placeholder="PARAMOX is an ISO 9001:2015 certified manufacturer..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none font-sans"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">Footer Copyright Notice</label>
                  <input
                    type="text"
                    value={configFields.footer_copyright_text || ''}
                    onChange={(e) => setConfigFields({ ...configFields, footer_copyright_text: e.target.value })}
                    placeholder="All Rights Reserved."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">Facebook Page URL</label>
                  <input
                    type="url"
                    value={configFields.facebook_url || ''}
                    onChange={(e) => setConfigFields({ ...configFields, facebook_url: e.target.value })}
                    placeholder="https://facebook.com/paramoxlubricants"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">LinkedIn Company URL</label>
                  <input
                    type="url"
                    value={configFields.linkedin_url || ''}
                    onChange={(e) => setConfigFields({ ...configFields, linkedin_url: e.target.value })}
                    placeholder="https://linkedin.com/company/paramox-lubricants"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Page Assets & Images Customization Section */}
            <div className="space-y-4 pt-4 border-t border-slate-900 font-sans">
              <h3 className="text-xxs font-mono font-bold text-amber-500 uppercase tracking-widest">3. Page Assets & Editorial Images</h3>
              <p className="text-slate-400 text-[10px] font-sans mt-0.5">Upload or paste custom image URLs for editorial sections across your website pages.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Home Page About Us Image */}
                <div className="bg-slate-900/30 border border-slate-850 p-4 rounded-xl space-y-3">
                  <label className="text-slate-400 font-bold block text-xxs uppercase tracking-wider font-mono">Home Page: "About PARAMOX" Section Image</label>
                  
                  {configFields.home_about_image && (
                    <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
                      <img src={configFields.home_about_image} alt="Home About" className="h-full w-full object-cover animate-fade-in" />
                    </div>
                  )}

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={configFields.home_about_image || ''}
                      onChange={(e) => setConfigFields({ ...configFields, home_about_image: e.target.value })}
                      placeholder="Paste image URL here..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />
                    <div className="flex items-center gap-3">
                      <label className="bg-slate-800 hover:bg-slate-705 text-slate-200 text-xxs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors uppercase tracking-wider select-none">
                        Upload File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleConfigImageUpload(e, 'home_about_image')}
                          className="hidden"
                        />
                      </label>
                      <span className="text-[10px] text-slate-500">Supports PNG, JPG, WebP</span>
                    </div>
                  </div>
                </div>

                {/* About Page Capabilities Image */}
                <div className="bg-slate-900/30 border border-slate-850 p-4 rounded-xl space-y-3">
                  <label className="text-slate-400 font-bold block text-xxs uppercase tracking-wider font-mono">About Page: "Capabilities" Section Image</label>
                  
                  {configFields.about_capabilities_image && (
                    <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
                      <img src={configFields.about_capabilities_image} alt="About Capabilities" className="h-full w-full object-cover animate-fade-in" />
                    </div>
                  )}

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={configFields.about_capabilities_image || ''}
                      onChange={(e) => setConfigFields({ ...configFields, about_capabilities_image: e.target.value })}
                      placeholder="Paste image URL here..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />
                    <div className="flex items-center gap-3">
                      <label className="bg-slate-800 hover:bg-slate-705 text-slate-200 text-xxs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors uppercase tracking-wider select-none">
                        Upload File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleConfigImageUpload(e, 'about_capabilities_image')}
                          className="hidden"
                        />
                      </label>
                      <span className="text-[10px] text-slate-500">Supports PNG, JPG, WebP</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-900">
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl font-mono text-xs uppercase tracking-widest cursor-pointer shadow"
              >
                Save & Sync Settings To Supabase
              </button>
            </div>
          </form>
        )}

        {/* TAB 6: SUPABASE CLOUD SYNC */}
        {activeTab === 'supabase' && (
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-8 text-left animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white uppercase font-sans">Supabase Real-time Cloud Synchronization</h2>
                <p className="text-slate-500 text-[11px] mt-1 font-mono">Connects the PARAMOX corporate website directly with your Supabase PostgreSQL instance.</p>
              </div>
              <button
                onClick={checkSupabaseStatus}
                disabled={checkingSupabase}
                className="bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 font-mono text-xxs uppercase tracking-wider font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <span>{checkingSupabase ? 'Verifying...' : 'Refresh Status'}</span>
              </button>
            </div>

            {/* Connection Credentials Info Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-900/50 border border-slate-850 rounded-xl p-5 space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Configuration Parameters</h3>
                <div className="space-y-3 text-xxs font-mono">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="text-slate-500 font-semibold md:col-span-1">PROJECT NAME</span>
                    <span className="text-white md:col-span-3 font-sans">paramox</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="text-slate-500 font-semibold md:col-span-1">API URL</span>
                    <span className="text-amber-500 select-all md:col-span-3">https://ysceseecnxjdqpsxxcpe.supabase.co</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="text-slate-500 font-semibold md:col-span-1">ANON API KEY</span>
                    <span className="text-slate-400 break-all select-all md:col-span-3">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzY2VzZWVjbnhqZHFwc3h4Y3BlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMTA1NDUsImV4cCI6MjA5OTc4NjU0NX0.ZysnREvugN02nZdNQnFknNArKERn4J-jgFw4JraM3b0</span>
                  </div>
                </div>
              </div>

              {/* Status Board */}
              <div className="bg-slate-900/50 border border-slate-850 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Status</h3>
                {supabaseStatus ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${supabaseStatus.connected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                      <span className="font-mono text-xs font-bold text-white">{supabaseStatus.connected ? 'ACTIVE & CONNECTED' : 'TABLES PENDING'}</span>
                    </div>
                    <p className="text-[10px] text-slate-450 leading-relaxed">
                      {supabaseStatus.connected
                        ? 'Great! The applet is successfully communicating with your Supabase database.'
                        : 'Credentials are valid, but schemas must be created in your Supabase SQL editor.'}
                    </p>
                  </div>
                ) : (
                  <div className="text-xxs font-mono text-slate-500">Retrieving status...</div>
                )}
                <button
                  onClick={handleSyncAllSupabase}
                  disabled={syncingAllSupabase || !supabaseStatus?.connected}
                  className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/20 disabled:text-slate-505 text-slate-950 font-bold font-mono text-xxs uppercase tracking-wider py-2.5 rounded-lg text-center transition-colors select-none"
                >
                  {syncingAllSupabase ? 'Synchronizing Database...' : 'Sync Local Data to Supabase'}
                </button>
              </div>
            </div>

            {/* Table Checklist */}
            <div className="bg-slate-900/40 border border-slate-850 rounded-xl p-5 space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Database Tables Checklist</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xxs text-left">
                {supabaseStatus && supabaseStatus.tables && Object.keys(supabaseStatus.tables).map((tableName) => {
                  const tInfo = supabaseStatus.tables[tableName];
                  return (
                    <div key={tableName} className="bg-slate-950/60 border border-slate-900 rounded-lg p-3.5 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-white font-bold block">{tableName}</span>
                        <span className="text-slate-500 text-[10px] block">{tInfo.exists ? `${tInfo.count} rows found` : 'Table not found'}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${tInfo.exists ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                        {tInfo.exists ? 'Ok' : 'Missing'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SQL Query Schema block */}
            <div className="bg-slate-900/40 border border-slate-850 rounded-xl p-5 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">1-Click Complete Schema Creation SQL</h3>
                <span className="text-xxs text-amber-500 font-mono">Copy paste into Supabase SQL Editor</span>
              </div>

              <div className="relative">
                <pre className="bg-slate-950 border border-slate-900 rounded-lg p-4 font-mono text-[10px] text-slate-300 leading-normal overflow-x-auto max-h-64 select-all text-left">
                  {SUPABASE_SCHEMA_SQL}
                </pre>
              </div>
            </div>
          </div>
        )}


        {/* TAB 7: WEBSITE PAGES & CONTENT */}
        {activeTab === 'pages_content' && (
          <div className="space-y-8 animate-fade-in text-left">
            <div>
              <h2 className="text-lg font-bold text-white uppercase font-sans">Website Pages & Content Manager</h2>
              <p className="text-slate-500 text-[11px] mt-1 font-mono">Manage page-specific SEO meta tags and translate all static text blocks directly from one interface.</p>
            </div>

            {/* Page Selection Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {Object.keys(PAGE_GROUPS).map((groupKey) => {
                const group = PAGE_GROUPS[groupKey];
                const isSelected = selectedPageGroup === groupKey;
                return (
                  <button
                    type="button"
                    key={groupKey}
                    onClick={() => { setSelectedPageGroup(groupKey); setPageContentSearchQuery(''); }}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${isSelected
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-500 shadow-lg shadow-amber-500/10 scale-102'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700'
                      }`}
                  >
                    <span className="text-xs block font-bold uppercase tracking-wider">{group.name}</span>
                    <span className="text-[9px] opacity-75 font-mono block mt-0.5">{group.path === 'layout' ? 'All Layouts' : `Route: ${group.path}`}</span>
                  </button>
                );
              })}
            </div>

            {/* SEO Metadata Card */}
            {PAGE_GROUPS[selectedPageGroup]?.path !== 'layout' && (
              <form onSubmit={handleSavePageSeo} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="border-b border-slate-900 pb-3 flex justify-between items-center">
                  <h3 className="text-xs font-bold text-slate-100 uppercase font-mono tracking-wider">SEO Meta Tags Configuration</h3>
                  <span className="text-[10px] text-amber-500 font-mono">Route: {PAGE_GROUPS[selectedPageGroup]?.path}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
                  <div className="space-y-1.5">
                    <label className="text-slate-400 font-medium">Page Title Tag</label>
                    <input
                      type="text"
                      required
                      value={pageSeoForm.title}
                      onChange={(e) => setPageSeoForm({ ...pageSeoForm, title: e.target.value })}
                      placeholder="e.g. Paramox Lubricants | Heavy Industrial Oils"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-400 font-medium">Meta Description</label>
                    <input
                      type="text"
                      required
                      value={pageSeoForm.description}
                      onChange={(e) => setPageSeoForm({ ...pageSeoForm, description: e.target.value })}
                      placeholder="SEO meta description details..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-400 font-medium">Meta Keywords (Comma separated)</label>
                    <input
                      type="text"
                      required
                      value={pageSeoForm.keywords}
                      onChange={(e) => setPageSeoForm({ ...pageSeoForm, keywords: e.target.value })}
                      placeholder="lubricants, engine oil, industrial..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 text-right">
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors shadow shadow-amber-500/10 cursor-pointer"
                  >
                    Save Page SEO Tags
                  </button>
                </div>
              </form>
            )}

            {/* Static Content Layout & Texts Grid */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-100 uppercase font-mono tracking-wider">Page Content & Layout Text Blocks</h3>
                  <p className="text-slate-400 text-[10px] mt-0.5">Customize phrases rendered across this specific layout template.</p>
                </div>
                <div className="w-full sm:max-w-xs relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    value={pageContentSearchQuery}
                    onChange={(e) => setPageContentSearchQuery(e.target.value)}
                    placeholder="Quick search on page..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-slate-100 text-xs font-medium focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-900 border-b border-slate-850 font-mono text-[9px] uppercase text-slate-400">
                    <tr>
                      <th className="p-4 w-1/4">Content Identifier Key</th>
                      <th className="p-4 w-3/5">Translation Formulation</th>
                      <th className="p-4 w-20 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-350">
                    {(PAGE_GROUPS[selectedPageGroup]?.keys || []).filter(k => {
                      if (!pageContentSearchQuery) return true;
                      const s = pageContentSearchQuery.toLowerCase();
                      const val = localPageContent[k];
                      return k.toLowerCase().includes(s) ||
                        (val?.en || '').toLowerCase().includes(s) ||
                        (val?.hi || '').toLowerCase().includes(s);
                    }).map((k) => (
                      <tr key={k} className="hover:bg-slate-900/30">
                        <td className="p-4 align-top">
                          <span className="font-mono text-amber-500 font-bold block select-all break-all">{k}</span>
                          <span className="text-[9px] text-slate-400 font-mono block mt-1">Default Fallback Preview</span>
                        </td>
                        <td className="p-4 space-y-3">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">ENGLISH VALUE</span>
                            <textarea
                              rows={2}
                              value={localPageContent[k]?.en || ''}
                              onChange={(e) => handleLocalContentChange(k, 'en', e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium text-xs focus:border-amber-500 focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">HINDI VALUE (हिन्दी)</span>
                            <textarea
                              rows={2}
                              value={localPageContent[k]?.hi || ''}
                              onChange={(e) => handleLocalContentChange(k, 'hi', e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium text-xs focus:border-amber-500 focus:outline-none"
                            />
                          </div>
                        </td>
                        <td className="p-4 text-center align-middle">
                          <button
                            type="button"
                            onClick={() => handleSavePageContentKey(k)}
                            disabled={savingKey === k}
                            className="bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xxs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow"
                          >
                            {savingKey === k ? (
                              <>
                                <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                                <span>Saving...</span>
                              </>
                            ) : (
                              <>
                                <CheckCircle size={12} />
                                <span>Save</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                    {(PAGE_GROUPS[selectedPageGroup]?.keys || []).filter(k => {
                      if (!pageContentSearchQuery) return true;
                      const s = pageContentSearchQuery.toLowerCase();
                      const val = localPageContent[k];
                      return k.toLowerCase().includes(s) ||
                        (val?.en || '').toLowerCase().includes(s) ||
                        (val?.hi || '').toLowerCase().includes(s);
                    }).length === 0 && (
                        <tr>
                          <td colSpan={3} className="p-8 text-center text-slate-400 font-mono">
                            No matching layout content strings found in search filter.
                          </td>
                        </tr>
                      )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7.5: QUALITY CERTIFICATIONS MANAGEMENT */}
        {activeTab === 'certificates' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold uppercase tracking-tight text-white font-sans flex items-center gap-2">
                  <Award className="text-amber-500" size={22} />
                  <span>Quality Certifications & Awards Manager</span>
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Add, edit, or remove official ISO accreditations, quality standards, and safety awards displayed on the website. Syncs automatically to Supabase Cloud Database.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingCertificate(null);
                  setCertForm({
                    title: '',
                    type: 'ISO',
                    image_url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400',
                    file_url: '#',
                    issue_date: new Date().toISOString().split('T')[0]
                  });
                  setIsAddingCertificate(true);
                }}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xxs font-mono uppercase tracking-wider transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/10"
              >
                <Plus size={14} />
                <span>Add New Certificate</span>
              </button>
            </div>

            {/* Create or Edit Form Drawer */}
            {(isAddingCertificate || editingCertificate) && (
              <form onSubmit={editingCertificate ? handleUpdateCertificate : handleCreateCertificate} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl animate-fade-in font-sans">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <h3 className="text-xs font-mono font-bold text-amber-500 uppercase tracking-wider">
                    {editingCertificate ? `Edit Certificate: ${editingCertificate.title}` : 'Register New Certificate'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => { setIsAddingCertificate(false); setEditingCertificate(null); }}
                    className="text-slate-400 hover:text-white text-xs font-mono"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Certificate Title</label>
                    <input
                      type="text"
                      required
                      value={certForm.title}
                      onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                      placeholder="e.g. ISO 9001:2015 Quality Management System"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Certification Type Standard</label>
                    <select
                      value={certForm.type}
                      onChange={(e: any) => setCertForm({ ...certForm, type: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none font-mono"
                    >
                      <option value="ISO">ISO Standard</option>
                      <option value="Quality">Quality Standard</option>
                      <option value="Award">Award Standard</option>
                      <option value="Registration">Registration Standard</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Issue Date</label>
                    <input
                      type="date"
                      required
                      value={certForm.issue_date}
                      onChange={(e) => setCertForm({ ...certForm, issue_date: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Certificate PDF / Document Link</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={certForm.file_url}
                        onChange={(e) => setCertForm({ ...certForm, file_url: e.target.value })}
                        placeholder="PDF Link (e.g. /downloads/cert.pdf)"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none font-mono"
                      />
                      <label className="bg-slate-900 hover:bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg cursor-pointer text-slate-300 flex items-center gap-1 font-mono text-xxs shrink-0">
                        <Upload size={14} />
                        <span>Upload File</span>
                        <input type="file" onChange={(e) => handleCertFileUpload(e, 'file_url')} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-slate-400 font-medium text-xs">Certificate Cover Image URL</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      required
                      value={certForm.image_url}
                      onChange={(e) => setCertForm({ ...certForm, image_url: e.target.value })}
                      placeholder="Image URL (e.g. https://images.unsplash.com/...)"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:border-amber-500 focus:outline-none"
                    />
                    <label className="bg-slate-900 hover:bg-slate-800 border border-slate-700 px-3.5 py-2 rounded-lg cursor-pointer text-slate-300 flex items-center gap-1.5 font-mono text-xxs shrink-0">
                      <Upload size={14} />
                      <span>Upload Image</span>
                      <input type="file" accept="image/*" onChange={(e) => handleCertFileUpload(e, 'image_url')} className="hidden" />
                    </label>
                  </div>
                  {certForm.image_url && (
                    <div className="relative h-36 w-full max-w-sm rounded-lg overflow-hidden border border-slate-800 mt-2">
                      <img src={certForm.image_url} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-slate-950/80 text-amber-400 text-[10px] font-mono px-2 py-0.5 rounded border border-slate-800">Cover Image Preview</div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-900">
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xxs font-mono uppercase tracking-wider transition-colors shadow shadow-amber-500/10 cursor-pointer"
                  >
                    {editingCertificate ? 'Save & Sync Certificate Updates' : 'Add & Sync New Certificate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsAddingCertificate(false); setEditingCertificate(null); }}
                    className="bg-slate-900 hover:bg-slate-800 text-slate-400 font-mono text-xxs px-4 py-2.5 rounded-xl uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Grid list of Quality Certificates */}
            {(() => {
              const safeList = Array.isArray(certificatesList) ? certificatesList : [];
              if (safeList.length === 0) {
                return (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
                    <Award size={32} className="text-amber-500 mx-auto opacity-75" />
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white uppercase font-mono">No Quality Certificates Registered</h3>
                      <p className="text-xs text-slate-400">Click below to add your first ISO certification or quality award.</p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingCertificate(null);
                        setCertForm({
                          title: '',
                          type: 'ISO',
                          image_url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400',
                          file_url: '#',
                          issue_date: new Date().toISOString().split('T')[0]
                        });
                        setIsAddingCertificate(true);
                      }}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xxs font-mono uppercase tracking-wider transition-all inline-flex items-center gap-1.5 cursor-pointer shadow"
                    >
                      <Plus size={14} />
                      <span>Register First Certificate</span>
                    </button>
                  </div>
                );
              }
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
                  {safeList.map((cert) => (
                    <div key={cert.id || Math.random()} className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-slate-700 transition-colors shadow-lg">
                      <div>
                        <div className="relative h-44 bg-slate-900 overflow-hidden">
                          <img
                            src={cert.image_url}
                            alt={cert.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e: any) => { e.target.src = 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400'; }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                          <div className="absolute top-3 left-3">
                            <span className="bg-amber-500/90 text-slate-950 text-[10px] font-mono font-bold px-2.5 py-1 rounded uppercase tracking-wider shadow">
                              {cert.type || 'ISO'} STANDARD
                            </span>
                          </div>
                        </div>

                        <div className="p-5 space-y-2 text-left">
                          <h3 className="text-xs font-bold text-white uppercase tracking-wide leading-snug line-clamp-2">{cert.title}</h3>
                          <p className="text-[10px] text-slate-400 font-mono">Issue: {cert.issue_date || '2025-01-01'}</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-900/60 border-t border-slate-900 flex items-center justify-between gap-2">
                        {cert.file_url && cert.file_url !== '#' ? (
                          <a
                            href={cert.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xxs font-mono text-amber-500 hover:underline flex items-center gap-1"
                          >
                            <Download size={12} />
                            <span>View Document</span>
                          </a>
                        ) : (
                          <span className="text-xxs font-mono text-slate-500">Standard Active</span>
                        )}

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditingCertificate(cert);
                              setCertForm({
                                title: cert.title,
                                type: cert.type || 'ISO',
                                image_url: cert.image_url,
                                file_url: cert.file_url || '#',
                                issue_date: cert.issue_date || new Date().toISOString().split('T')[0]
                              });
                              setIsAddingCertificate(false);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Edit Certificate"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteCertificate(cert.id, cert.title)}
                            className="p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-colors cursor-pointer"
                            title="Remove Certificate"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB: JOB VACANCIES MANAGEMENT */}
        {activeTab === 'vacancies' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold uppercase tracking-tight text-white font-sans">Active Job Vacancies & Careers</h2>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Add, edit, remove, or toggle active job openings shown on the careers page. Real-time sync with Supabase Cloud Database.</p>
              </div>
              <button 
                onClick={() => {
                  setEditingVacancy(null);
                  setVacForm({
                    title: '',
                    department: 'R&D Laboratory',
                    location: 'GIDC Gujarat',
                    experience: '1-3 Years',
                    is_active: true
                  });
                  setIsAddingVacancy(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xxs font-mono uppercase tracking-wider transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/10"
              >
                <Plus size={14} />
                <span>Add New Job Vacancy</span>
              </button>
            </div>

            {/* Form modal/drawer for Adding or Editing Vacancy */}
            {(isAddingVacancy || editingVacancy) && (
              <form 
                onSubmit={editingVacancy ? handleUpdateVacancy : handleCreateVacancy}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5 animate-fade-in font-sans"
              >
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <h3 className="text-sm font-bold text-slate-100 uppercase font-mono tracking-wider flex items-center gap-2">
                    <Briefcase size={16} className="text-amber-500" />
                    <span>{editingVacancy ? 'Update Job Vacancy Details' : 'Register New Job Vacancy'}</span>
                  </h3>
                  <button 
                    type="button"
                    onClick={() => { setIsAddingVacancy(false); setEditingVacancy(null); }}
                    className="text-slate-400 hover:text-slate-100 text-xs font-mono cursor-pointer"
                  >
                    ✕ Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Job Position Title</label>
                    <input 
                      type="text"
                      required
                      value={vacForm.title}
                      onChange={(e) => setVacForm({ ...vacForm, title: e.target.value })}
                      placeholder="e.g. Chemical Blending Process Engineer"
                      className="w-full bg-slate-900 border border-slate-750 rounded-lg px-3 py-2 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Department</label>
                    <input 
                      type="text"
                      required
                      value={vacForm.department}
                      onChange={(e) => setVacForm({ ...vacForm, department: e.target.value })}
                      placeholder="e.g. R&D Laboratory / Quality Assurance / Sales"
                      className="w-full bg-slate-900 border border-slate-750 rounded-lg px-3 py-2 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Job Location</label>
                    <input 
                      type="text"
                      required
                      value={vacForm.location}
                      onChange={(e) => setVacForm({ ...vacForm, location: e.target.value })}
                      placeholder="e.g. GIDC Gujarat / Mumbai HQ / Remote"
                      className="w-full bg-slate-900 border border-slate-750 rounded-lg px-3 py-2 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Experience Required / Term</label>
                    <input 
                      type="text"
                      required
                      value={vacForm.experience}
                      onChange={(e) => setVacForm({ ...vacForm, experience: e.target.value })}
                      placeholder="e.g. 2-4 Years / 5+ Years"
                      className="w-full bg-slate-900 border border-slate-750 rounded-lg px-3 py-2 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-slate-350">
                    <input 
                      type="checkbox"
                      checked={vacForm.is_active}
                      onChange={(e) => setVacForm({ ...vacForm, is_active: e.target.checked })}
                      className="rounded border-slate-755 bg-slate-900 text-amber-500 focus:ring-amber-500"
                    />
                    <span>Active Vacancy (Visible on Careers page)</span>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-slate-900 pt-4">
                  <button 
                    type="button"
                    onClick={() => { setIsAddingVacancy(false); setEditingVacancy(null); }}
                    className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-955 font-bold px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer shadow-md"
                  >
                    {editingVacancy ? 'Save Vacancy Changes' : 'Create Job Vacancy'}
                  </button>
                </div>
              </form>
            )}

            {/* List of Vacancies */}
            {(() => {
              const safeList = vacanciesList && vacanciesList.length > 0 ? vacanciesList : initialVacancies;
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
                  {safeList.map((vac) => (
                    <div key={vac.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors shadow-lg">
                      <div className="space-y-2 text-left">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wide leading-snug">{vac.title}</h3>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${vac.is_active !== false ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border-rose-500/30'}`}>
                            {vac.is_active !== false ? 'ACTIVE' : 'PAUSED'}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-400 font-mono">
                          <span>Dept: <b className="text-slate-200">{vac.department}</b></span>
                          <span>Location: <b className="text-amber-500">{vac.location}</b></span>
                          <span>Exp: <b className="text-slate-300">{vac.experience}</b></span>
                        </div>
                      </div>

                      <div className="border-t border-slate-900 pt-3 flex items-center justify-end gap-2">
                        <button 
                          onClick={() => {
                            setEditingVacancy(vac);
                            setVacForm({
                              title: vac.title,
                              department: vac.department,
                              location: vac.location,
                              experience: vac.experience,
                              is_active: vac.is_active !== false
                            });
                            setIsAddingVacancy(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                          title="Edit Vacancy"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          onClick={() => handleDeleteVacancy(vac.id, vac.title)}
                          className="p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-colors cursor-pointer"
                          title="Delete Vacancy"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 8: HERO SLIDERS MANAGEMENT */}
        {activeTab === 'sliders' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold uppercase tracking-tight text-white font-sans">Hero Sliders & Banners</h2>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Add, edit, remove, or change home page slider images. Syncs automatically to Supabase Cloud Database.</p>
              </div>
              <button
                onClick={() => {
                  setEditingSlider(null);
                  setSliderForm({
                    title: '',
                    subtitle: '',
                    image_url: '',
                    action_text: 'Explore Range',
                    action_link: '/products',
                    display_order: slidersList.length + 1,
                    is_active: true
                  });
                  setIsAddingSlider(true);
                }}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xxs font-mono uppercase tracking-wider transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/10"
              >
                <Plus size={14} />
                <span>Register New Hero Slide</span>
              </button>
            </div>

            {/* Form Modal/Drawer for Adding or Editing Slider */}
            {(isAddingSlider || editingSlider) && (
              <form
                onSubmit={editingSlider ? handleUpdateSlider : handleCreateSlider}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5 animate-fade-in font-sans"
              >
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider flex items-center gap-2">
                    <Image size={16} className="text-amber-500" />
                    <span>{editingSlider ? 'Update Hero Slide Parameters' : 'Register New Hero Slide'}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => { setIsAddingSlider(false); setEditingSlider(null); }}
                    className="text-slate-400 hover:text-white text-xs font-mono"
                  >
                    ✕ Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Slide Title / Heading</label>
                    <input
                      type="text"
                      required
                      value={sliderForm.title}
                      onChange={(e) => setSliderForm({ ...sliderForm, title: e.target.value })}
                      placeholder="e.g. Precision Engineered Industrial Lubricants"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Display Order Index</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={sliderForm.display_order}
                      onChange={(e) => setSliderForm({ ...sliderForm, display_order: parseInt(e.target.value, 10) || 1 })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <label className="text-slate-400 font-medium">Subtitle / Detailed Banner Description</label>
                  <textarea
                    rows={2}
                    required
                    value={sliderForm.subtitle}
                    onChange={(e) => setSliderForm({ ...sliderForm, subtitle: e.target.value })}
                    placeholder="e.g. ISO 9001:2015 certified manufacturer of anti-wear hydraulic fluids..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2 text-xs">
                  <label className="text-slate-400 font-medium">Slider Image (Paste Image URL or Upload Image File from device)</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      required
                      value={sliderForm.image_url}
                      onChange={(e) => setSliderForm({ ...sliderForm, image_url: e.target.value })}
                      placeholder="https://images.unsplash.com/... or /uploads/..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none font-mono"
                    />
                    <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-white rounded-lg text-xxs font-mono cursor-pointer transition select-none shrink-0">
                      <Upload size={14} className="text-amber-500" />
                      <span>Upload Image File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleSliderFileUpload}
                      />
                    </label>
                  </div>
                  {sliderForm.image_url && (
                    <div className="relative h-32 w-full max-w-md border border-slate-800 rounded-xl overflow-hidden bg-slate-900 mt-2">
                      <img src={sliderForm.image_url} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-slate-950/80 text-amber-400 text-[10px] font-mono px-2 py-0.5 rounded border border-slate-800">Preview</div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Action Button Text</label>
                    <input
                      type="text"
                      value={sliderForm.action_text}
                      onChange={(e) => setSliderForm({ ...sliderForm, action_text: e.target.value })}
                      placeholder="e.g. Explore Range"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium font-mono">Action Button Target Link</label>
                    <input
                      type="text"
                      value={sliderForm.action_link}
                      onChange={(e) => setSliderForm({ ...sliderForm, action_link: e.target.value })}
                      placeholder="e.g. /products or /dealer"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white placeholder-slate-650 focus:border-amber-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-300 font-medium">
                    <input
                      type="checkbox"
                      checked={sliderForm.is_active}
                      onChange={(e) => setSliderForm({ ...sliderForm, is_active: e.target.checked })}
                      className="w-4 h-4 rounded accent-amber-500"
                    />
                    <span>Publish & Enable Slide on Home Page</span>
                  </label>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-900">
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xxs font-mono uppercase tracking-wider transition-colors shadow shadow-amber-500/10 cursor-pointer"
                  >
                    {editingSlider ? 'Save & Sync Slide Updates' : 'Add & Sync New Slide'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsAddingSlider(false); setEditingSlider(null); }}
                    className="bg-slate-900 hover:bg-slate-800 text-slate-400 font-mono text-xxs px-4 py-2.5 rounded-xl uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Table / Grid list of current Hero Sliders */}
            {(() => {
              const safeList = Array.isArray(slidersList) ? slidersList : [];
              if (safeList.length === 0) {
                return (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
                    <Image size={32} className="text-amber-500 mx-auto opacity-75" />
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white uppercase font-mono">No Hero Sliders Active</h3>
                      <p className="text-xs text-slate-400">Click below to register your first home page banner slide.</p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingSlider(null);
                        setSliderForm({
                          title: '',
                          subtitle: '',
                          image_url: '',
                          action_text: 'Explore Range',
                          action_link: '/products',
                          display_order: 1,
                          is_active: true
                        });
                        setIsAddingSlider(true);
                      }}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xxs font-mono uppercase tracking-wider transition-all inline-flex items-center gap-1.5 cursor-pointer shadow"
                    >
                      <Plus size={14} />
                      <span>Register First Hero Slide</span>
                    </button>
                  </div>
                );
              }
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                  {safeList.map((slide) => (
                    <div key={slide.id || Math.random()} className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-slate-700 transition-colors">
                      <div>
                        <div className="relative h-44 bg-slate-900 overflow-hidden">
                          <img src={slide.image_url} alt={slide.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span className="bg-slate-950/90 border border-slate-800 text-amber-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                              Order #{slide.display_order || 1}
                            </span>
                            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${slide.is_active !== false ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                              {slide.is_active !== false ? 'Active' : 'Disabled'}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 space-y-2 text-left">
                          <h3 className="text-sm font-bold text-white uppercase tracking-wide leading-tight line-clamp-2">{slide.title}</h3>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{slide.subtitle}</p>

                          <div className="pt-2 flex items-center justify-between text-xxs font-mono text-slate-500 border-t border-slate-900">
                            <span>Action: <b className="text-slate-300">{slide.action_text || 'Explore Range'}</b></span>
                            <span>Link: <b className="text-amber-500">{slide.action_link || '/products'}</b></span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-900/60 border-t border-slate-900 flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleToggleSlider(slide)}
                          className={`text-xxs font-mono px-3 py-1.5 rounded-lg border transition-colors ${slide.is_active !== false ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'}`}
                        >
                          {slide.is_active !== false ? 'Disable Slide' : 'Enable Slide'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditingSlider(slide);
                              setSliderForm({
                                title: slide.title,
                                subtitle: slide.subtitle,
                                image_url: slide.image_url,
                                action_text: slide.action_text || 'Explore Range',
                                action_link: slide.action_link || '/products',
                                display_order: slide.display_order || 1,
                                is_active: slide.is_active !== false
                              });
                              setIsAddingSlider(false);
                            }}
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Edit Slide"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteSlider(slide.id)}
                            className="p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-colors cursor-pointer"
                            title="Remove Slide"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}
      </main>
    </div>
  );
}
// simple compilation verification hook
