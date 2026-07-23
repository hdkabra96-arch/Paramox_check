import { 
  ProductCategory, 
  Product, 
  Industry, 
  Certificate, 
  DownloadItem, 
  BlogCategory, 
  BlogPost, 
  Testimonial, 
  FAQ, 
  Language, 
  Translation, 
  SEOPage, 
  WebsiteSettings,
  HeroSlider,
  JobVacancy,
  OfficeAddress
} from '../types';

export const initialCategories: ProductCategory[] = [
  { id: 'cat1', name: 'Hydraulic Oils', slug: 'hydraulic-oils', description: 'High-performance anti-wear hydraulic fluids engineered for extreme pressure systems.' },
  { id: 'cat2', name: 'Gear Oils', slug: 'gear-oils', description: 'Heavy-duty industrial gear lubricants offering supreme load-carrying capacity.' },
  { id: 'cat3', name: 'Compressor Oils', slug: 'compressor-oils', description: 'Synthetic and premium mineral compressor fluids designed for rotary screw, vane, and reciprocating compressors.' },
  { id: 'cat4', name: 'Transformer Oils', slug: 'transformer-oils', description: 'Highly refined uninhibited insulating oils with superior dielectric properties.' },
  { id: 'cat5', name: 'Greases', slug: 'greases', description: 'Multipurpose extreme-pressure calcium and lithium complex greases for automotive and industrial appliances.' },
  { id: 'cat6', name: 'Cutting Oils', slug: 'cutting-oils', description: 'Soluble and neat metalworking fluids providing excellent surface finish and tool life.' },
  { id: 'cat7', name: 'Automotive Oils', slug: 'automotive-oils', description: 'Fully synthetic and premium heavy-duty engine and gear lubricants for passenger cars and commercial fleets.' },
  { id: 'cat8', name: 'Specialty Lubricants', slug: 'specialty-lubricants', description: 'High-temperature, synthetic, and food-grade specialty lubricating fluids.' }
];

export const initialProducts: Product[] = [
  {
    id: 'prod1',
    name: 'PARAMOX HYDRA H-68',
    slug: 'paramox-hydra-h-68',
    category: 'Hydraulic Oils',
    images: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800',
      'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=800'
    ],
    short_description: 'Premium anti-wear hydraulic oil optimized for high-pressure industrial systems.',
    full_description: 'PARAMOX HYDRA H-68 is a flagship anti-wear hydraulic fluid formulated using highly refined paraffinic base oils combined with a state-of-the-art zinc-based additive system. It delivers exceptional thermal and oxidative stability, superior hydrolytic resistance, and outstanding rust prevention, keeping equipment operational under extreme demanding pressures.',
    technical_specifications: [
      { param_name: 'ISO Viscosity Grade', param_value: '68' },
      { param_name: 'Kinematic Viscosity @ 40°C', param_value: '67.8 cSt' },
      { param_name: 'Kinematic Viscosity @ 100°C', param_value: '8.8 cSt' },
      { param_name: 'Viscosity Index', param_value: '102' },
      { param_name: 'Flash Point (COC)', param_value: '232 °C' },
      { param_name: 'Pour Point', param_value: '-21 °C' },
      { param_name: 'Copper Strip Corrosion', param_value: '1a (Passes)' },
      { param_name: 'Density @ 15°C', param_value: '0.884 g/cm³' }
    ],
    applications: [
      { param_name: 'Hydraulic pumps', param_value: 'High-pressure vane, piston, and gear pumps operating in heavy industrial environments.' } as any, // fallback for app or list
      'High-pressure vane, piston, and gear pumps operating in heavy industrial environments.',
      'Precision CNC machine tools, injection molding machinery, and press systems.',
      'Mobile equipment such as excavators, cranes, loaders, and construction systems.'
    ].filter(x => typeof x === 'string') as string[],
    benefits: [
      'Outstanding anti-wear performance extending hydraulic pump and component lifespan.',
      'Excellent thermal and oxidative stability preventing varnish and sludge formation.',
      'Superior water separation (demulsibility) properties enabling quick moisture removal.',
      'Rapid air-release characteristics minimizing cavitation risk and pressure drops.'
    ],
    packaging_sizes: ['20 Litres', '210 Litres Barrel', 'Bulk Tankers'],
    brochure_pdf: '/downloads/paramox_hydra_h68_brochure.pdf',
    msds_pdf: '/downloads/paramox_hydra_h68_msds.pdf',
    datasheet_pdf: '/downloads/paramox_hydra_h68_tds.pdf',
    seo_title: 'PARAMOX HYDRA H-68 | Premium Anti-Wear Hydraulic Fluid',
    seo_description: 'Buy online PARAMOX HYDRA H-68 anti-wear hydraulic oil. Highly refined zinc-additive formula offering outstanding thermal stability for industrial systems.'
  },
  {
    id: 'prod2',
    name: 'PARAMOX GEARP-320',
    slug: 'paramox-gearp-320',
    category: 'Gear Oils',
    images: [
      'https://images.unsplash.com/photo-1530138210355-6345e02239d9?q=80&w=800',
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800'
    ],
    short_description: 'Heavily loaded industrial gear lubricant with Extreme Pressure (EP) additives.',
    full_description: 'PARAMOX GEARP-320 is an ultra-premium, heavy-duty industrial gear lubricant featuring superb load-carrying performance. Utilizing specialized sulfur-phosphorus EP additives, it delivers exceptional micro-pitting resistance, wear protection, and surface integrity under heavy shocks and severe industrial planetary gear workloads.',
    technical_specifications: [
      { param_name: 'ISO Viscosity Grade', param_value: '320' },
      { param_name: 'Kinematic Viscosity @ 40°C', param_value: '318.5 cSt' },
      { param_name: 'Kinematic Viscosity @ 100°C', param_value: '24.2 cSt' },
      { param_name: 'Viscosity Index', param_value: '97' },
      { param_name: 'Flash Point (COC)', param_value: '248 °C' },
      { param_name: 'Four-Ball Weld Load', param_value: '250 kg' },
      { param_name: 'FZG Gear Scuffing Stage', param_value: '>12 (Excellent)' }
    ],
    applications: [
      'Enclosed heavy-duty industrial spur, helical, bevel, and herring-bone gearboxes.',
      'Heavy-duty machinery in cement mills, paper mills, and mining crushers.',
      'Highly loaded low-speed shaft bearings and slide couplings.'
    ],
    benefits: [
      'Superior Extreme Pressure (EP) resistance against sliding wear and heavy shock loading.',
      'Excellent resistance to thermally induced sludge, protecting gearbox internals.',
      'Strong compatibility with widely-used industrial seal elastomers.',
      'Superior anti-rust and anti-foaming capability ensuring seamless operation.'
    ],
    packaging_sizes: ['20 Litres', '210 Litres Barrel'],
    brochure_pdf: '/downloads/paramox_gearp320_brochure.pdf',
    msds_pdf: '/downloads/paramox_gearp320_msds.pdf',
    datasheet_pdf: '/downloads/paramox_gearp320_tds.pdf',
    seo_title: 'PARAMOX GEARP-320 | Heavy Duty Extreme Pressure Gear Oil',
    seo_description: 'Explore PARAMOX GEARP-320, a premium grade micro-pitting resistant gear oil. Formulated for heavy dust mining and gearbox operations.'
  },
  {
    id: 'prod3',
    name: 'PARAMOX COMPRESS-100',
    slug: 'paramox-compress-100',
    category: 'Compressor Oils',
    images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800'
    ],
    short_description: 'Premium rotary screw and reciprocating air compressor oil.',
    full_description: 'PARAMOX COMPRESS-100 is engineered to withstand extreme high temperatures up to 220°C in rotary air compressors. Formulated from premium paraffinic fluids with non-detergent heat-stabilizing additives, it minimizes varnishing on screw rotors and reciprocating valves, offering an extended drain interval up to 4,000 hours.',
    technical_specifications: [
      { param_name: 'ISO Viscosity Grade', param_value: '100' },
      { param_name: 'Kinematic Viscosity @ 40°C', param_value: '98.2 cSt' },
      { param_name: 'Viscosity Index', param_value: '98' },
      { param_name: 'Pour Point', param_value: '-15 °C' },
      { param_name: 'Carbon Residue %', param_value: '0.04%' }
    ],
    applications: [
      'Rotary screw, vane, and reciprocating piston compressors.',
      'Air compressors used in production workshops and chemical processing plants.'
    ],
    benefits: [
      'Minimizes carbon buildup on discharge valves, reducing fuel/energy costs and fire risk.',
      'Exceptional oxidation resistance and thermal limits prolonging oil life up to 100%.',
      'Protects system parts from moisture rusting.'
    ],
    packaging_sizes: ['20 Litres', '210 Litres Barrel'],
    brochure_pdf: '/downloads/paramox_compress_brochure.pdf',
    seo_title: 'PARAMOX COMPRESS-100 | Rotary Air Compressor Lubricant',
    seo_description: 'Buy premium air compressor oil PARAMOX COMPRESS-100. Best for screw and vane air compressors with high thermal resistance and 4000h filter life.'
  },
  {
    id: 'prod4',
    name: 'PARAMOX TRANS-I',
    slug: 'paramox-trans-i',
    category: 'Transformer Oils',
    images: [
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800'
    ],
    short_description: 'High dielectric strength uninhibited transformer insulating oil.',
    full_description: 'PARAMOX TRANS-I is a supreme quality uninhibited transformer oil crafted to act as an exceptional cooling and insulating medium for power and distribution transformers. It possesses extremely low viscosity for effective heat dissipation, excellent oxidation resistance, and superior voltage breakdown thresholds.',
    technical_specifications: [
      { param_name: 'Breakdown Voltage (New)', param_value: '>60 kV' },
      { param_name: 'Breakdown Voltage (Treated)', param_value: '>75 kV' },
      { param_name: 'Kinematic Viscosity @ 40°C', param_value: '9.5 cSt (Ultra Low)' },
      { param_name: 'Flash Point (PMCC)', param_value: '145 °C' },
      { param_name: 'Total Acid Number', param_value: '<0.01 mg KOH/g' },
      { param_name: 'Dielectric Dissipation Factor', param_value: '0.0005' }
    ],
    applications: [
      'Power, distribution, and instrument transformers.',
      'High-voltage switchgears, circuit breakers, and oil-filled capacitor systems.'
    ],
    benefits: [
      'Extremely low viscosity guarantees excellent core/coil cooling velocity.',
      'Exceptional electric resistance avoids arcs and electrical bypass failures.',
      'Completely free of PCBs (Polychlorinated biphenyls) for clean operation.'
    ],
    packaging_sizes: ['210 Litres Barrel', 'Bulk Tankers'],
    brochure_pdf: '/downloads/paramox_transformer_brochure.pdf',
    seo_title: 'PARAMOX TRANS-I | High Dielectric Transformer Oil',
    seo_description: 'Standard paraffinic uninhibited transformer oil. Delivers >60kV electrical insulation and maximum cooling capacity for electrical substations.'
  },
  {
    id: 'prod5',
    name: 'PARAMOX GREASE-EP2',
    slug: 'paramox-grease-ep2',
    category: 'Greases',
    images: [
      'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?q=80&w=800'
    ],
    short_description: 'Heavy duty multipurpose lithium complex extreme pressure grease.',
    full_description: 'PARAMOX GREASE-EP2 is a high-performance lithium complex soap grease designed with extreme pressure properties. It contains specialized anti-wear, anti-rust, and anti-oxidation additives to provide superior shear stability, heavy load resistance, and outstanding water washout protection under severe mechanical conditions.',
    technical_specifications: [
      { param_name: 'NLGI Grade', param_value: '2' },
      { param_name: 'Thickener Type', param_value: 'Lithium Complex' },
      { param_name: 'Base Oil Viscosity @ 40°C', param_value: '220 cSt' },
      { param_name: 'Dropping Point', param_value: '>260 °C' },
      { param_name: 'Four-Ball Weld Load', param_value: '315 kg (EP)' },
      { param_name: 'Appearance / Color', param_value: 'Smooth, Dark Amber' }
    ],
    applications: [
      'Heavy industrial bearings, linkages, and slide tracks in metallurgy, paper mills, and kilns.',
      'Chassis lube, ball joints, universal joints, and wheel bearings in commercial transport trucks and excavators.'
    ],
    benefits: [
      'Outstanding high-temperature ceiling with drop point exceeding 260°C.',
      'Incredible mechanical shear stability preventing grease softening and leaking.',
      'Formidable load carrying with high extreme-pressure score.',
      'Superb water washout defense inside damp mill environments.'
    ],
    packaging_sizes: ['1 kg Tub', '18 kg Bucket', '180 kg Drum'],
    brochure_pdf: '/downloads/paramox_grease_ep2_brochure.pdf',
    seo_title: 'PARAMOX GREASE-EP2 | Lithium Complex EP Grease',
    seo_description: 'Explore lithium complex NLGI 2 mineral extreme pressure grease by PARAMOX. Perfect for steel mills and truck mechanical bearings.'
  }
];

export const initialIndustries: Industry[] = [
  { id: 'ind1', name: 'Steel & Metallurgy', slug: 'steel-metallurgy', description: 'Lubrication solutions engineered to survive extreme shock loads, chemical exposure, and intense heat in blast furnaces and multi-stand rolling rolling mills.', image_url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600', icon: 'Flame' },
  { id: 'ind2', name: 'Cement & Mining', slug: 'cement-mining', description: 'Extreme pressure micro-pitting resistant gear oils and dust-repellent heavy greases built for heavy crushers, rotary kilns, and ball mills.', image_url: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=600', icon: 'Mountain' },
  { id: 'ind3', name: 'Power Generation', slug: 'power-generation', description: 'Transformer insulating oils and gas turbine oils providing high oxidative life, low foaming, and robust electric insulation safety.', image_url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600', icon: 'Zap' },
  { id: 'ind4', name: 'Automotive & Transport', slug: 'automotive-transport', description: 'Fully synthetic engine fluids, transmission oils, structural greases, and coolants maximizing heavy truck fuel economy and wear protection.', image_url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=600', icon: 'Truck' },
  { id: 'ind5', name: 'Manufacturing & CNC', slug: 'manufacturing-cnc', description: 'High speed spindle oils, hydraulic fluids, and synthetic cutting coolants ensuring dimensional precision and excellent CNC tool durability.', image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600', icon: 'Cpu' }
];

export const initialCertificates: Certificate[] = [
  { id: 'cert1', title: 'ISO 9001:2015 Quality Management System', type: 'ISO', image_url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400', file_url: '#', issue_date: '2022-04-12' },
  { id: 'cert2', title: 'ISO 14001:2015 Environmental Management Standard', type: 'ISO', image_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=400', file_url: '#', issue_date: '2023-08-19' },
  { id: 'cert3', title: 'National Level Industrial Safety Award', type: 'Award', image_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=400', file_url: '#', issue_date: '2024-11-20' },
  { id: 'cert4', title: 'RDSO Research Designs & Standards Quality Approval', type: 'Registration', image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400', file_url: '#', issue_date: '2025-01-15' }
];

export const initialDownloads: DownloadItem[] = [
  { id: 'dl1', title: 'PARAMOX Comprehensive Product Catalogue 2026', category: 'Catalogue', file_url: '/downloads/paramox_catalogue_2026.pdf', created_at: '2026-01-01' },
  { id: 'dl2', title: 'PARAMOX Company Profile & Factory Overview', category: 'Company Profile', file_url: '/downloads/paramox_company_profile.pdf', created_at: '2026-02-15' },
  { id: 'dl3', title: 'HYDRA H-68 Technical Datasheet (TDS)', category: 'Technical Datasheet', file_url: '/downloads/paramox_hydra_h68_tds.pdf', created_at: '2026-04-12' },
  { id: 'dl4', title: 'GEARP-320 Material Safety Datasheet (MSDS)', category: 'Technical Datasheet', file_url: '/downloads/paramox_gearp320_msds.pdf', created_at: '2026-04-13' },
  { id: 'dl5', title: 'ISO 9001:2015 Certification Documents', category: 'Certificate', file_url: '/downloads/paramox_iso9001_certificate.pdf', created_at: '2026-01-10' }
];

export const initialBlogCategories: BlogCategory[] = [
  { id: 'bcat1', name: 'Industrial Maintenance', slug: 'industrial-maintenance' },
  { id: 'bcat2', name: 'Lubricant Science', slug: 'lubricant-science' },
  { id: 'bcat3', name: 'Sustainability', slug: 'sustainability' }
];

export const initialBlogs: BlogPost[] = [
  {
    id: 'blog1',
    title: 'Optimizing Hydraulic System Longevity in Dust-Intense Environments',
    slug: 'optimizing-hydraulic-system-longevity',
    content: '## Introduction\n\nHydraulic systems operating in cement, stone crushing, and mining industries are subjected to severe airborne debris contamination. Dust penetration is the leading cause of internal pump wear and seal rupture.\n\n## The Role of Viscosity and Anti-Wear Systems\n\nUsing high-performance fluids like **PARAMOX HYDRA H-68** ensures a critical oil film barrier is maintained even under soaring operating temperatures. An advanced zinc-based anti-wear package bonds to metal slide-paths preventing direct friction, which is paramount when microscopic sand beads pass through the filters.\n\n## Actionable Maintenance Strategies\n\n1. **Routine Oil Analysis**: Test for particulate count and copper content every 500 operating hours.\n2. **Differential Pressure Monitoring**: Replace filters immediately upon visual or electronic indicator alerts.\n3. **Water Separation Checks**: Water accelerates particulate friction. Choose a fluid with prompt demulsibility.\n\nBy matching premium oils with strict particle exclusion disciplines, fleet operators can decrease breakdown incidences by up to 40%.',
    category: 'Industrial Maintenance',
    image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800',
    seo_title: 'Optimizing Hydraulic System Longevity in Mining | PARAMOX',
    seo_description: 'Practical guide to protecting high-pressure industrial hydraulic pumps in dusty mining and cement yards. Featuring oil analysis tips.',
    created_at: '2026-04-15'
  },
  {
    id: 'blog2',
    title: 'Understanding Extreme Pressure Additives: Sulfur vs. Phosphorus Mechanisms',
    slug: 'understanding-extreme-pressure-additives',
    content: '## The Mechanics of Gear Interlock\n\nUnder heavy shock loads, spur and bevel gear tooth paths make physical metal-to-metal contact. Regular lubricants can bypass, leading to scuffing and localized welding. Extreme pressure (EP) lubricants are required to chemically intervene.\n\n## Sulfur and Phosphorus: Dynamic Chemistry\n\n1. **Sulfur Additives**: Respond to high shear friction temperatures by forming localized iron-sulfide micro-films, protecting the flanks during shock-stops.\n2. **Phosphorus Additives**: Provide excellent continuous fatigue and micro-pitting resistance during stable high-torque rotations.\n\nUsing a carefully balanced ratio, as found in **PARAMOX GEARP-320**, ensures the planetary box passes FZG staging benchmarks with absolute safety.',
    category: 'Lubricant Science',
    image_url: 'https://images.unsplash.com/photo-1530138210355-6345e02239d9?q=80&w=800',
    seo_title: 'Extreme Pressure Gear Lubricant Science Explained | PARAMOX',
    seo_description: 'A deep plunge into extreme pressure mechanisms within industrial gearboxes. Understand how sulfur-phosphorus protect machinery.',
    created_at: '2026-05-10'
  }
];

export const initialTestimonials: Testimonial[] = [
  { id: 't1', name: 'Rajesh Sharma', company: 'Apex Heavy Infrastructure Ltd.', position: 'Director of Maintenance', content: 'Our fleet of 20 high-output hydraulic excavators used to suffer from localized valve sticking in summer temperatures. Ever since we replaced standard fluids with PARAMOX HYDRA H-68, pump failures dropped to zero, and oil drains extended from 2,000 to 4,000 hours.', rating: 5 },
  { id: 't2', name: 'Aswin Kumar', company: 'Dynamic Steel Mills', position: 'Plant Engineering Lead', content: 'PARAMOX GEARP-320 gear oil solved our gear wear issues on the main hot finishing mill gearbox. The EP additive stability retains viscosity exceptionally well despite heavy shock loads and continuous multi-shift pressure.', rating: 5 },
  { id: 't3', name: 'Sanjay Deshmukh', company: 'Deccan Cement Plant', position: 'Maintenance Supervisor', content: 'Using PARAMOX GREASE-EP2 across our outdoor conveyor bearings has cut down maintenance intervals by half. It resists heavy rainfall washout and handles dusty cement environments without solidifying.', rating: 5 }
];

export const initialFAQs: FAQ[] = [
  { id: 'f1', question: 'What makes PARAMOX lubricants premium as compared to standard market lubricants?', answer: 'PARAMOX uses exclusively high-viscosity-index Group II and Group III paraffinic base oils combined with proprietary premium additive packages sourced from leading international manufacturers. This results in superior thermal limits, longevity, and equipment safety.', category: 'Quality' },
  { id: 'f2', question: 'How can I access Technical Datasheets (TDS) and Material Safety Datasheets (MSDS)?', answer: 'All datasheets (TDS and MSDS) are readily accessible inside our Download Center page, or directly on the specifications tab of each individual product page. You can download them instantly in PDF format.', category: 'Support' },
  { id: 'f3', question: 'Does PARAMOX offer customized lubrication solutions for specialty factory environments?', answer: 'Yes, we have an expert in-house R&D and engineering laboratory. We synthesize specialty lubricants tailor-made for specific food-grade safety parameters, ultra-high-temperature kilns, or heavy sub-zero mining machinery upon bulk request.', category: 'R&D' }
];

export const initialVacancies: JobVacancy[] = [
  { id: 'vac1', title: 'Chemical Blending Process Engineer', department: 'R&D Laboratory', experience: '4-6 Years', location: 'GIDC Gujarat', is_active: true, display_order: 1 },
  { id: 'vac2', title: 'Industrial Sales Executive', department: 'Corporate Relations', experience: '2-4 Years', location: 'Mumbai HQ', is_active: true, display_order: 2 },
  { id: 'vac3', title: 'QC Testing Analyst (Oils)', department: 'Quality Assurance', experience: '1-3 Years', location: 'GIDC Gujarat', is_active: true, display_order: 3 },
  { id: 'vac4', title: 'Supply Chain Operations Manager', department: 'Material Distribution', experience: '5+ Years', location: 'GIDC Gujarat', is_active: true, display_order: 4 }
];

export const initialAddresses: OfficeAddress[] = [
  {
    id: 'addr1',
    title: 'Manufacturing Blending Plant',
    address_text: 'PARAMOX INDUSTRIES PRIVATE LIMITED Plot No. 56-65, Sai Ind. Estate Moje Gam Orma, Nr. Sugar Factory Saras Road Olpad Surat',
    is_primary: true
  }
];

export const initialLanguages: Language[] = [
  { code: 'en', name: 'English', is_default: true },
  { code: 'hi', name: 'हिन्दी', is_default: false }
];

export const initialTranslations: Translation[] = [
  // Common / Navigation
  { key: 'nav_home', en: 'Home', hi: 'मुख्य पृष्ठ' },
  { key: 'nav_about', en: 'About Us', hi: 'हमारे बारे में' },
  { key: 'nav_products', en: 'Products', hi: 'हमारे उत्पाद' },
  { key: 'nav_industries', en: 'Industries We Serve', hi: 'उद्योग जिन्हें हम सेवा देते हैं' },
  { key: 'nav_certificates', en: 'Certificates', hi: 'प्रमाणपत्र' },
  { key: 'nav_downloads', en: 'Downloads', hi: 'डाउनलोड्स' },
  { key: 'nav_blog', en: 'Blog', hi: 'ब्लॉग' },
  { key: 'nav_faq', en: 'FAQ', hi: 'सामान्य प्रश्न' },
  { key: 'nav_dealer', en: 'Become Dealer', hi: 'डीलर बनें' },
  { key: 'nav_careers', en: 'Careers', hi: 'करियर' },
  { key: 'nav_contact', en: 'Contact Us', hi: 'संपर्क करें' },

  // Home Page texts
  { key: 'hero_title', en: 'Precision Engineered Industrial Lubricants', hi: 'परिशुद्धता से निर्मित औद्योगिक स्नेहक' },
  { key: 'hero_subtitle', en: 'Enterprise lubrication formulated for peak thermal efficiency and maximum machinery lifespan.', hi: 'पीक थर्मल दक्षता और अधिकतम मशीनरी जीवनकाल के लिए तैयार लुब्रिकेंट्स।' },
  { key: 'category_heading', en: 'Product Categories', hi: 'उत्पाद श्रेणियाँ' },
  { key: 'category_subheading', en: 'Explore our comprehensive range of high-performance lubricants designed for heavy industrial operations.', hi: 'भारी औद्योगिक संचालन के लिए डिज़ाइन किए गए हमारे उच्च-प्रदर्शन लुब्रिकेंट्स की विस्तृत श्रृंखला।' },
  { key: 'why_choose_title', en: 'Why Choose PARAMOX', hi: 'परिशुद्धता से निर्मित पैरामॉक्स (PARAMOX) क्यों चुनें?' },
  { key: 'stat1_title', en: 'Annual Production Capacity', hi: 'वार्षिक उत्पादन क्षमता' },
  { key: 'stat2_title', en: 'Active Corporate Clients', hi: 'सक्रिय कॉर्पोरेट ग्राहक' },
  { key: 'stat3_title', en: 'Quality Products', hi: 'गुणवत्ता वाले उत्पाद' },
  { key: 'stat4_title', en: 'Years Experience', hi: 'वर्षों का अनुभव' },

  // Product page texts
  { key: 'product_catalog', en: 'Product Catalog', hi: 'उत्पाद कैटलॉग' },
  { key: 'tech_specs', en: 'Technical Specifications', hi: 'तकनीकी निर्देश' },
  { key: 'packaging_and_sizes', en: 'Available Packaging', hi: 'उपलब्ध पैकेजिंग' },
  { key: 'request_quote', en: 'Request Quick Quote', hi: 'त्वरित उद्धरण का अनुरोध करें' },

  // Categories Direct Values Translations
  { key: 'Hydraulic Oils', en: 'Hydraulic Oils', hi: 'हाइड्रोलिक तेल' },
  { key: 'Gear Oils', en: 'Gear Oils', hi: 'गियर तेल' },
  { key: 'Compressor Oils', en: 'Compressor Oils', hi: 'कंप्रेसर तेल' },
  { key: 'Transformer Oils', en: 'Transformer Oils', hi: 'ट्रांसफार्मर तेल' },
  { key: 'Greases', en: 'Greases', hi: 'ग्रीस / स्नेहक लेप' },
  { key: 'Cutting Oils', en: 'Cutting Oils', hi: 'कटिंग तेल' },
  { key: 'Automotive Oils', en: 'Automotive Oils', hi: 'ऑटोमोटिव तेल' },
  { key: 'Specialty Lubricants', en: 'Specialty Lubricants', hi: 'विशेष स्नेहक' },

  { key: 'High-performance anti-wear hydraulic fluids engineered for extreme pressure systems.', en: 'High-performance anti-wear hydraulic fluids engineered for extreme pressure systems.', hi: 'चरम दबाव प्रणालियों के लिए निर्मित उच्च प्रदर्शन वाले एंटी-वियर हाइड्रोलिक तेल।' },
  { key: 'Heavy-duty industrial gear lubricants offering supreme load-carrying capacity.', en: 'Heavy-duty industrial gear lubricants offering supreme load-carrying capacity.', hi: 'अत्यधिक भार वहन क्षमता प्रदान करने वाले भारी-शुल्क औद्योगिक गियर स्नेहक।' },
  { key: 'Synthetic and premium mineral compressor fluids designed for rotary screw, vane, and reciprocating compressors.', en: 'Synthetic and premium mineral compressor fluids designed for rotary screw, vane, and reciprocating compressors.', hi: 'रोटरी स्क्रू, वेन और पारस्परिक कंप्रेसर के लिए डिज़ाइन किए गए सिंथेटिक और प्रीमियम खनिज कंप्रेसर तरल पदार्थ।' },
  { key: 'Highly refined uninhibited insulating oils with superior dielectric properties.', en: 'Highly refined uninhibited insulating oils with superior dielectric properties.', hi: 'बेहतर ढांकता हुआ (dielectric) गुणों के साथ अत्यधिक परिष्कृत इंसुलेटिंग तेल।' },
  { key: 'Multipurpose extreme-pressure calcium and lithium complex greases for automotive and industrial appliances.', en: 'Multipurpose extreme-pressure calcium and lithium complex greases for automotive and industrial appliances.', hi: 'ऑटोमोटिव और औद्योगिक उपकरणों के लिए बहुउद्देशीय चरम-दबाव कैल्शियम और लिथियम कॉम्प्लेक्स ग्रीस।' },
  { key: 'Soluble and neat metalworking fluids providing excellent surface finish and tool life.', en: 'Soluble and neat metalworking fluids providing excellent surface finish and tool life.', hi: 'उत्कृष्ट सतह फिनिश और टूल जीवन प्रदान करने वाले घुलनशील और शुद्ध मेटलवर्किंग तरल पदार्थ।' },
  { key: 'Fully synthetic and premium heavy-duty engine and gear lubricants for passenger cars and commercial fleets.', en: 'Fully synthetic and premium heavy-duty engine and gear lubricants for passenger cars and commercial fleets.', hi: 'यात्री कारों और वाणिज्यिक बेड़े के लिए पूरी तरह से सिंथेटिक और प्रीमियम हेवी-ड्यूटी इंजन और गियर लुब्रिकेंट्स।' },
  { key: 'High-temperature, synthetic, and food-grade specialty lubricating fluids.', en: 'High-temperature, synthetic, and food-grade specialty lubricating fluids.', hi: 'उच्च तापमान वाले, सिंथेटिक और खाद्य-ग्रेड विशेष स्नेहक तरल पदार्थ।' },

  // Products Direct Values Translations
  { key: 'PARAMOX HYDRA H-68', en: 'PARAMOX HYDRA H-68', hi: 'पैरामॉक्स हाइड्रा एच-68 (PARAMOX HYDRA H-68)' },
  { key: 'Premium anti-wear hydraulic oil optimized for high-pressure industrial systems.', en: 'Premium anti-wear hydraulic oil optimized for high-pressure industrial systems.', hi: 'उच्च-दबाव औद्योगिक प्रणालियों के लिए अनुकूलित प्रीमियम एंटी-वियर हाइड्रोलिक तेल।' },
  { key: 'PARAMOX HYDRA H-68 is a flagship anti-wear hydraulic fluid formulated using highly refined paraffinic base oils combined with a state-of-the-art zinc-based additive system. It delivers exceptional thermal and oxidative stability, superior hydrolytic resistance, and outstanding rust prevention, keeping equipment operational under extreme demanding pressures.', en: 'PARAMOX HYDRA H-68 is a flagship anti-wear hydraulic fluid formulated using highly refined paraffinic base oils combined with a state-of-the-art zinc-based additive system. It delivers exceptional thermal and oxidative stability, superior hydrolytic resistance, and outstanding rust prevention, keeping equipment operational under extreme demanding pressures.', hi: 'पैरामॉक्स हाइड्रा एच-68 एक प्रमुख एंटी-वियर हाइड्रोलिक तरल पदार्थ है जिसे परिष्कृत पैराफिनिक बेस तेलों और आधुनिक जिंक-आधारित एडिटिव प्रणाली के मिश्रण से तैयार किया गया है। यह असाधारण थर्मल और ऑक्सीडेटिव स्थिरता, बेहतरीन हाइड्रोलाइटिक प्रतिरोध और उत्कृष्ट जंग रोकथाम प्रदान करता है, जिससे अत्यधिक दबाव में भी उपकरण सुचारू रूप से कार्य करते हैं।' },

  { key: 'PARAMOX GEARP-320', en: 'PARAMOX GEARP-320', hi: 'पैरामॉक्स गियर-पी 320 (PARAMOX GEARP-320)' },
  { key: 'Heavily loaded industrial gear lubricant with Extreme Pressure (EP) additives.', en: 'Heavily loaded industrial gear lubricant with Extreme Pressure (EP) additives.', hi: 'चरम दबाव (Extreme Pressure) एडिटिव्स के साथ भारी लोडेड औद्योगिक गियर स्नेहक।' },
  { key: 'PARAMOX GEARP-320 is an ultra-premium, heavy-duty industrial gear lubricant featuring superb load-carrying performance. Utilizing specialized sulfur-phosphorus EP additives, it delivers exceptional micro-pitting resistance, wear protection, and surface integrity under heavy shocks and severe industrial planetary gear workloads.', en: 'PARAMOX GEARP-320 is an ultra-premium, heavy-duty industrial gear lubricant featuring superb load-carrying performance. Utilizing specialized sulfur-phosphorus EP additives, it delivers exceptional micro-pitting resistance, wear protection, and surface integrity under heavy shocks and severe industrial planetary gear workloads.', hi: 'पैरामॉक्स गियर-पी 320 उत्कृष्ट भार वहन क्षमता वाला एक अल्ट्रा-प्रीमियम, हेवी-ड्यूटी औद्योगिक गियर स्नेहक है। विशेष सल्फर-फास्फोरस ईपी एडिटिव्स का उपयोग करते हुए, यह भारी झटके और गंभीर औद्योगिक गियर संचालन में असाधारण माइक्रो-पिटिंग प्रतिरोध, टूट-फूट से सुरक्षा और सतह की अखंडता प्रदान करता है।' },

  { key: 'PARAMOX COMPRESS-100', en: 'PARAMOX COMPRESS-100', hi: 'पैरामॉक्स कंप्रेस-100 (PARAMOX COMPRESS-100)' },
  { key: 'Premium rotary screw and reciprocating air compressor oil.', en: 'Premium rotary screw and reciprocating air compressor oil.', hi: 'प्रीमियम रोटरी स्क्रू और रेसिप्रोकेटिंग एयर कंप्रेसर तेल।' },
  { key: 'PARAMOX COMPRESS-100 is engineered to withstand extreme high temperatures up to 220°C in rotary air compressors. Formulated from premium paraffinic fluids with non-detergent heat-stabilizing additives, it minimizes varnishing on screw rotors and reciprocating valves, offering an extended drain interval up to 4,000 hours.', en: 'PARAMOX COMPRESS-100 is engineered to withstand extreme high temperatures up to 220°C in rotary air compressors. Formulated from premium paraffinic fluids with non-detergent heat-stabilizing additives, it minimizes varnishing on screw rotors and reciprocating valves, offering an extended drain interval up to 4,000 hours.', hi: 'पैरामॉक्स कंप्रेस-100 रोटरी एयर कंप्रेसर में 220 डिग्री सेल्सियस तक के अत्यधिक उच्च तापमान का सामना करने के लिए तैयार किया गया है। गैर-डिटर्जेंट हीट-स्टेबलाइजिंग एडिटिव्स के साथ प्रीमियम पैराफिनिक तरल पदार्थों से निर्मित, यह स्क्रू रोटर्स और वाल्वों पर वार्निशिंग को कम करता है, जिससे 4,000 घंटे तक का विस्तारित तेल निकासी अंतराल मिलता है।' },

  { key: 'PARAMOX TRANS-I', en: 'PARAMOX TRANS-I', hi: 'पैरामॉक्स ट्रांस-आई (PARAMOX TRANS-I)' },
  { key: 'High dielectric strength uninhibited transformer insulating oil.', en: 'High dielectric strength uninhibited transformer insulating oil.', hi: 'उच्च ढांकता हुआ (dielectric) ताकत वाला अनइनहिबिटेड ट्रांसफार्मर इंसुलेटिंग तेल।' },
  { key: 'PARAMOX TRANS-I is a supreme quality uninhibited transformer oil crafted to act as an exceptional cooling and insulating medium for power and distribution transformers. It possesses extremely low viscosity for effective heat dissipation, excellent oxidation resistance, and superior voltage breakdown thresholds.', en: 'PARAMOX TRANS-I is a supreme quality uninhibited transformer oil crafted to act as an exceptional cooling and insulating medium for power and distribution transformers. It possesses extremely low viscosity for effective heat dissipation, excellent oxidation resistance, and superior voltage breakdown thresholds.', hi: 'पैरामॉक्स ट्रांस-आई एक उत्कृष्ट गुणवत्ता वाला अनइनहिबिटेड ट्रांसफार्मर तेल है जो बिजली और वितरण ट्रांसफार्मर के लिए एक असाधारण शीतलन और इंसुलेटिंग माध्यम के रूप में कार्य करने के लिए तैयार किया गया है। यह प्रभावी गर्मी लवणता के लिए बहुत कम चिपचिपापन (viscosity), उत्कृष्ट ऑक्सीकरण प्रतिरोध और बेहतर वोल्टेज ब्रेकडाउन थ्रेसहोल्ड रखता है।' },

  { key: 'PARAMOX GREASE-EP2', en: 'PARAMOX GREASE-EP2', hi: 'पैरामॉक्स ग्रीस-ईपी2 (PARAMOX GREASE-EP2)' },
  { key: 'Heavy duty multipurpose lithium complex extreme pressure grease.', en: 'Heavy duty multipurpose lithium complex extreme pressure grease.', hi: 'भारी शुल्क बहुउद्देशीय लिथियम कॉम्प्लेक्स चरम दबाव ग्रीस।' },
  { key: 'PARAMOX GREASE-EP2 is a high-performance lithium complex soap grease designed with extreme pressure properties. It contains specialized anti-wear, anti-rust, and anti-oxidation additives to provide superior shear stability, heavy load resistance, and outstanding water washout protection under severe mechanical conditions.', en: 'PARAMOX GREASE-EP2 is a high-performance lithium complex soap grease designed with extreme pressure properties. It contains specialized anti-wear, anti-rust, and anti-oxidation additives to provide superior shear stability, heavy load resistance, and outstanding water washout protection under severe mechanical conditions.', hi: 'पैरामॉक्स ग्रीस-ईपी2 एक उच्च प्रदर्शन वाला लिथियम कॉम्प्लेक्स सोप ग्रीस है जिसे चरम दबाव गुणों के साथ डिजाइन किया गया है। इसमें विशेष एंटी-वियर, एंटी-रस्ट और एंटी-ऑक्सीडेशन एडिटिव्स शामिल हैं जो गंभीर यांत्रिक परिस्थितियों में बेहतर कतरनी (shear) स्थिरता, भारी भार प्रतिरोध और उत्कृष्ट पानी धोने की सुरक्षा प्रदान करते हैं।' },

  // Packaging Choices
  { key: '20 Litres', en: '20 Litres', hi: '20 लीटर (बाल्टी)' },
  { key: '210 Litres Barrel', en: '210 Litres Barrel', hi: '210 लीटर (बैरल)' },
  { key: 'Bulk Tankers', en: 'Bulk Tankers', hi: 'थोक टैंकर आपूर्ति' },
  { key: '1 kg Tub', en: '1 kg Tub', hi: '1 किलोग्राम का डब्बा' },
  { key: '18 kg Bucket', en: '18 kg Bucket', hi: '18 किलोग्राम की बाल्टी' },
  { key: '180 kg Drum', en: '180 kg Drum', hi: '180 किलोग्राम का ड्रम' },

  // Technical Specs parameters
  { key: 'ISO Viscosity Grade', en: 'ISO Viscosity Grade', hi: 'आईएसओ विस्कोसिटी ग्रेड (ISO Viscosity Grade)' },
  { key: 'Kinematic Viscosity @ 40°C', en: 'Kinematic Viscosity @ 40°C', hi: 'किनेमैटिक विस्कोसिटी @ 40°C' },
  { key: 'Kinematic Viscosity @ 100°C', en: 'Kinematic Viscosity @ 100°C', hi: 'किनेमैटिक विस्कोसिटी @ 100°C' },
  { key: 'Viscosity Index', en: 'Viscosity Index', hi: 'चिपचिपापन सूचकांक (Viscosity Index)' },
  { key: 'Flash Point (COC)', en: 'Flash Point (COC)', hi: 'फ्लैश प्वाइंट (COC)' },
  { key: 'Pour Point', en: 'Pour Point', hi: 'पोर प्वाइंट (Pour Point)' },
  { key: 'Copper Strip Corrosion', en: 'Copper Strip Corrosion', hi: 'तांबे की पट्टी संक्षारण' },
  { key: 'Density @ 15°C', en: 'Density @ 15°C', hi: 'घनत्व (Density) @ 15°C' },
  { key: 'Four-Ball Weld Load', en: 'Four-Ball Weld Load', hi: 'फोर-बॉल वेल्ड भार' },
  { key: 'FZG Gear Scuffing Stage', en: 'FZG Gear Scuffing Stage', hi: 'एफजेडजी गियर स्कफिंग स्टेज' },
  { key: 'Breakdown Voltage (New)', en: 'Breakdown Voltage (New)', hi: 'ब्रेकडाउन वोल्टेज (नया)' },
  { key: 'Breakdown Voltage (Treated)', en: 'Breakdown Voltage (Treated)', hi: 'ब्रेकडाउन वोल्टेज (प्रसंस्कृत)' },
  { key: 'Total Acid Number', en: 'Total Acid Number', hi: 'कुल एसिड संख्या (TAN)' },
  { key: 'Dielectric Dissipation Factor', en: 'Dielectric Dissipation Factor', hi: 'डाइइलेक्ट्रिक अपव्यय कारक' },
  { key: 'NLGI Grade', en: 'NLGI Grade', hi: 'एनएलजीआई ग्रेड (NLGI Grade)' },
  { key: 'Thickener Type', en: 'Thickener Type', hi: 'थिकनर (गाढ़ा करने वाले) का प्रकार' },
  { key: 'Base Oil Viscosity @ 40°C', en: 'Base Oil Viscosity @ 40°C', hi: 'बेस ऑयल चिपचिपापन @ 40°C' },
  { key: 'Dropping Point', en: 'Dropping Point', hi: 'ड्रॉपिंग प्वाइंट (Dropping Point)' },
  { key: 'Appearance / Color', en: 'Appearance / Color', hi: 'दिखावट / रंग' },

  // Benefits
  { key: 'Outstanding anti-wear performance extending hydraulic pump and component lifespan.', en: 'Outstanding anti-wear performance extending hydraulic pump and component lifespan.', hi: 'हाइड्रोलिक पंप और घटकों के जीवनकाल को बढ़ाने वाला उत्कृष्ट एंटी-वियर प्रदर्शन।' },
  { key: 'Excellent thermal and oxidative stability preventing varnish and sludge formation.', en: 'Excellent thermal and oxidative stability preventing varnish and sludge formation.', hi: 'उत्कृष्ट थर्मल और ऑक्सीडेटिव स्थिरता जो वार्निश और कीचड़ (sludge) के निर्माण को रोकती है।' },
  { key: 'Superior water separation (demulsibility) properties enabling quick moisture removal.', en: 'Superior water separation (demulsibility) properties enabling quick moisture removal.', hi: 'त्वरित नमी हटाने में सक्षम बेहतर जल पृथक्करण (demulsibility) गुण।' },
  { key: 'Rapid air-release characteristics minimizing cavitation risk and pressure drops.', en: 'Rapid air-release characteristics minimizing cavitation risk and pressure drops.', hi: 'कैविटेशन जोखिम और दबाव गिरावट को न्यूनतम करने वाली त्वरित वायु-रिलीज विशेषताएं।' },
  { key: 'Superior Extreme Pressure (EP) resistance against sliding wear and heavy shock loading.', en: 'Superior Extreme Pressure (EP) resistance against sliding wear and heavy shock loading.', hi: 'फिसलन घिसाव और भारी झटके के खिलाफ बेहतर चरम दबाव (EP) प्रतिरोध।' },
  { key: 'Excellent resistance to thermally induced sludge, protecting gearbox internals.', en: 'Excellent resistance to thermally induced sludge, protecting gearbox internals.', hi: 'थर्मली उत्पन्न कीचड़ के खिलाफ उत्कृष्ट प्रतिरोध, गियरबॉक्स इंटीरियर की रक्षा करता है।' },
  { key: 'Strong compatibility with widely-used industrial seal elastomers.', en: 'Strong compatibility with widely-used industrial seal elastomers.', hi: 'औद्योगिक गैसकेट और सील इलास्टोमर्स के साथ मजबूत अनुकूलता।' },
  { key: 'Superior anti-rust and anti-foaming capability ensuring seamless operation.', en: 'Superior anti-rust and anti-foaming capability ensuring seamless operation.', hi: 'सीमलेस संचालन सुनिश्चित करने वाली बेहतर जंग-रोधी और झाग-रोधी क्षमता।' },
  { key: 'Minimizes carbon buildup on discharge valves, reducing fuel/energy costs and fire risk.', en: 'Minimizes carbon buildup on discharge valves, reducing fuel/energy costs and fire risk.', hi: 'डिस्चार्ज वाल्व पर कार्बन संचय को कम करता है, जिससे ऊर्जा लागत और आग का खतरा घटता है।' },
  { key: 'Exceptional oxidation resistance and thermal limits prolonging oil life up to 100%.', en: 'Exceptional oxidation resistance and thermal limits prolonging oil life up to 100%.', hi: 'असाधारण ऑक्सीकरण प्रतिरोध और थर्मल सीमाएं तेल के जीवन को 100% तक बढ़ाती हैं।' },
  { key: 'Protects system parts from moisture rusting.', en: 'Protects system parts from moisture rusting.', hi: 'उपकरण के आंतरिक हिस्सों को नमी के जंग से बचाता है।' },
  { key: 'Extremely low viscosity guarantees excellent core/coil cooling velocity.', en: 'Extremely low viscosity guarantees excellent core/coil cooling velocity.', hi: 'अत्यधिक कम चिपचिपापन उत्कृष्ट कोर/कॉइल कूलिंग वेग की गारंटी देता है।' },
  { key: 'Exceptional electric resistance avoids arcs and electrical bypass failures.', en: 'Exceptional electric resistance avoids arcs and electrical bypass failures.', hi: 'असाधारण विद्युत प्रतिरोध विद्युत आर्क्स और बाईपास विफलताओं से बचाता है।' },
  { key: 'Completely free of PCBs (Polychlorinated biphenyls) for clean operation.', en: 'Completely free of PCBs (Polychlorinated biphenyls) for clean operation.', hi: 'स्वच्छ और पर्यावरण अनुकूल संचालन के लिए पीसीबी (PCBs) से पूरी तरह मुक्त।' },
  { key: 'Outstanding high-temperature ceiling with drop point exceeding 260°C.', en: 'Outstanding high-temperature ceiling with drop point exceeding 260°C.', hi: '260 डिग्री सेल्सियस से अधिक ड्रॉप पॉइंट के साथ उत्कृष्ट उच्च तापमान सीमा।' },
  { key: 'Incredible mechanical shear stability preventing grease softening and leaking.', en: 'Incredible mechanical shear stability preventing grease softening and leaking.', hi: 'शानदार यांत्रिक कतरनी स्थिरता ग्रीस को नरम होने और लीक होने से बचाती है।' },
  { key: 'Formidable load carrying with high extreme-pressure score.', en: 'Formidable load carrying with high extreme-pressure score.', hi: 'उच्च चरम-दबाव प्रभाव स्कोर के साथ कठिन भार वहन क्षमता।' },
  { key: 'Superb water washout defense inside damp mill environments.', en: 'Superb water washout defense inside damp mill environments.', hi: 'नम और गीली मिल वाले वातावरण के भीतर पानी के धोने के खिलाफ शानदार सुरक्षा।' },

  // Applications Guidelines
  { key: 'Hydraulic pumps', en: 'Hydraulic pumps', hi: 'हाइड्रोलिक पंप' },
  { key: 'High-pressure vane, piston, and gear pumps operating in heavy industrial environments.', en: 'High-pressure vane, piston, and gear pumps operating in heavy industrial environments.', hi: 'भारी औद्योगिक वातावरण में संचालित होने वाले उच्च दबाव वेन, पिस्टन और गियर पंप।' },
  { key: 'Precision CNC machine tools, injection molding machinery, and press systems.', en: 'Precision CNC machine tools, injection molding machinery, and press systems.', hi: 'सटीक सीएनसी मशीन टूल्स, इंजेक्शन मोल्डिंग मशीनरी और प्रेस सिस्टम।' },
  { key: 'Mobile equipment such as excavators, cranes, loaders, and construction systems.', en: 'Mobile equipment such as excavators, cranes, loaders, and construction systems.', hi: 'मोबाइल उपकरण जैसे खुदाई मशीनें (excavators), क्रेन, लोडर और निर्माण प्रणालियाँ।' },
  { key: 'Enclosed heavy-duty industrial spur, helical, bevel, and herring-bone gearboxes.', en: 'Enclosed heavy-duty industrial spur, helical, bevel, and herring-bone gearboxes.', hi: 'संलग्न भारी-शुल्क औद्योगिक स्पर, हेलिकल, बेवल और हेरिंग-बोन गियरबॉक्स।' },
  { key: 'Heavy-duty machinery in cement mills, paper mills, and mining crushers.', en: 'Heavy-duty machinery in cement mills, paper mills, and mining crushers.', hi: 'सीमेंट मिलों, पेपर मिलों और खनन क्रशरों में भारी-भरकम मशीनरी।' },
  { key: 'Highly loaded low-speed shaft bearings and slide couplings.', en: 'Highly loaded low-speed shaft bearings and slide couplings.', hi: 'अत्यधिक लोडेड कम गति वाले शाफ्ट बेयरिंग और स्लाइड कपलिंग।' },
  { key: 'Rotary screw, vane, and reciprocating piston compressors.', en: 'Rotary screw, vane, and reciprocating piston compressors.', hi: 'रोटरी स्क्रू, वेन और प्रत्यावर्ती पिस्टन कंप्रेसर।' },
  { key: 'Air compressors used in production workshops and chemical processing plants.', en: 'Air compressors used in production workshops and chemical processing plants.', hi: 'उत्पादन कार्यशालाओं और रासायनिक प्रसंस्करण संयंत्रों में उपयोग किए जाने वाले एयर कंप्रेसर।' },
  { key: 'Power, distribution, and instrument transformers.', en: 'Power, distribution, and instrument transformers.', hi: 'पावर, वितरण और उपकरण ट्रांसफार्मर।' },
  { key: 'High-voltage switchgears, circuit breakers, and oil-filled capacitor systems.', en: 'High-voltage switchgears, circuit breakers, and oil-filled capacitor systems.', hi: 'उच्च वोल्टेज स्विचगियर्स, सर्किट ब्रेकर और तेल से भरे कैपेसिटर सिस्टम।' },
  { key: 'Heavy industrial bearings, linkages, and slide tracks in metallurgy, paper mills, and kilns.', en: 'Heavy industrial bearings, linkages, and slide tracks in metallurgy, paper mills, and kilns.', hi: 'धातुकर्म, पेपर मिलों और भट्टियों में भारी औद्योगिक बीयरिंग, लिंकेज और स्लाइड ट्रैक।' },
  { key: 'Chassis lube, ball joints, universal joints, and wheel bearings in commercial transport trucks and excavators.', en: 'Chassis lube, ball joints, universal joints, and wheel bearings in commercial transport trucks and excavators.', hi: 'वाणिज्यिक परिवहन ट्रकों और उत्खननकर्ताओं में चेसिस ल्यूब, बॉल जॉइंट, यूनिवर्सल जॉइंट और व्हील बेयरिंग।' },

  // Industries Direct Values Translations
  { key: 'Steel & Metallurgy', en: 'Steel & Metallurgy', hi: 'इस्पात और धातुकर्म (Steel & Metallurgy)' },
  { key: 'Cement & Mining', en: 'Cement & Mining', hi: 'सीमेंट और खनन (Cement & Mining)' },
  { key: 'Power Generation', en: 'Power Generation', hi: 'बिजली उत्पादन (Power Generation)' },
  { key: 'Automotive & Transport', en: 'Automotive & Transport', hi: 'ऑटोमोटिव और परिवहन (Automotive & Transport)' },
  { key: 'Manufacturing & CNC', en: 'Manufacturing & CNC', hi: 'विनिर्माण और सीएनसी (Manufacturing & CNC)' },

  { key: 'Lubrication solutions engineered to survive extreme shock loads, chemical exposure, and intense heat in blast furnaces and multi-stand rolling rolling mills.', en: 'Lubrication solutions engineered to survive extreme shock loads, chemical exposure, and intense heat in blast furnaces and multi-stand rolling rolling mills.', hi: 'ब्लास्ट भट्टियों और मल्टी-स्टैंड रोलिंग मिलों में अत्यधिक शॉक लोड, रासायनिक संक्षारण और तीव्र गर्मी में टिके रहने के लिए निर्मित स्नेहक समाधान।' },
  { key: 'Extreme pressure micro-pitting resistant gear oils and dust-repellent heavy greases built for heavy crushers, rotary kilns, and ball mills.', en: 'Extreme pressure micro-pitting resistant gear oils and dust-repellent heavy greases built for heavy crushers, rotary kilns, and ball mills.', hi: 'भारी क्रशरों, रोटरी भट्टियों और बॉल मिलों के लिए बनाए गए अत्यधिक दबाव प्रतिरोधी गियर तेल और धूल-विकर्षक भारी ग्रीस।' },
  { key: 'Transformer insulating oils and gas turbine oils providing high oxidative life, low foaming, and robust electric insulation safety.', en: 'Transformer insulating oils and gas turbine oils providing high oxidative life, low foaming, and robust electric insulation safety.', hi: 'ट्रांसफार्मर इंसुलेटिंग तेल और गैस टरबाइन तेल जो उच्च ऑक्सीडेटिव जीवनकाल, कम झाग और मजबूत विद्युत इन्सुलेशन सुरक्षा प्रदान करते हैं।' },
  { key: 'Fully synthetic engine fluids, transmission oils, structural greases, and coolants maximizing heavy truck fuel economy and wear protection.', en: 'Fully synthetic engine fluids, transmission oils, structural greases, and coolants maximizing heavy truck fuel economy and wear protection.', hi: 'भारी ट्रकों की ईंधन अर्थव्यवस्था और घिसाव सुरक्षा को अधिकतम करने वाले पूर्ण सिंथेटिक इंजन तरल पदार्थ, ट्रांसमिशन तेल, ग्रीस और कूलेंट।' },
  { key: 'High speed spindle oils, hydraulic fluids, and synthetic cutting coolants ensuring dimensional precision and excellent CNC tool durability.', en: 'High speed spindle oils, hydraulic fluids, and synthetic cutting coolants ensuring dimensional precision and excellent CNC tool durability.', hi: 'सटीक आयामी परिशुद्धता और उत्कृष्ट सीएनसी उपकरण स्थायित्व सुनिश्चित करने वाले उच्च गति स्पिंडल तेल, हाइड्रोलिक द्रव और सिंथेटिक कटिंग कूलेंट।' },

  // FAQs
  { key: 'What makes PARAMOX lubricants premium as compared to standard market lubricants?', en: 'What makes PARAMOX lubricants premium as compared to standard market lubricants?', hi: 'मानक बाजार स्नेहक की तुलना में पैरामॉक्स स्नेहक को क्या खास बनाता है?' },
  { key: 'PARAMOX uses exclusively high-viscosity-index Group II and Group III paraffinic base oils combined with proprietary premium additive packages sourced from leading international manufacturers. This results in superior thermal limits, longevity, and equipment safety.', en: 'PARAMOX uses exclusively high-viscosity-index Group II and Group III paraffinic base oils combined with proprietary premium additive packages sourced from leading international manufacturers. This results in superior thermal limits, longevity, and equipment safety.', hi: 'पैरामॉक्स विशेष रूप से उच्च-चिपचिपापन-सूचकांक ग्रुप II और ग्रुप III पैराफिनिक बेस ऑयल्स का उपयोग करता है, साथ ही प्रमुख अंतरराष्ट्रीय निर्माताओं से प्राप्त मालिकाना प्रीमियम एडिटिव पैकेजों को मिलाता है। इसके परिणामस्वरूप बेहतर थर्मल सीमाएं, दीर्घायु और उपकरण सुरक्षा प्राप्त होती है।' },
  { key: 'How can I access Technical Datasheets (TDS) and Material Safety Datasheets (MSDS)?', en: 'How can I access Technical Datasheets (TDS) and Material Safety Datasheets (MSDS)?', hi: 'मैं तकनीकी डेटाशीट (TDS) और सामग्री सुरक्षा डेटाशीट (MSDS) कैसे प्राप्त कर सकता हूँ?' },
  { key: 'All datasheets (TDS and MSDS) are readily accessible inside our Download Center page, or directly on the specifications tab of each individual product page. You can download them instantly in PDF format.', en: 'All datasheets (TDS and MSDS) are readily accessible inside our Download Center page, or directly on the specifications tab of each individual product page. You can download them instantly in PDF format.', hi: 'सभी डेटाशीट (TDS और MSDS) हमारे डाउनलोड केंद्र पृष्ठ के अंदर, या सीधे प्रत्येक व्यक्तिगत उत्पाद पृष्ठ के विनिर्देशों (Specifications) टैब पर आसानी से उपलब्ध हैं। आप इन्हें पीडीएफ प्रारूप में तुरंत डाउनलोड कर सकते हैं।' },
  { key: 'Does PARAMOX offer customized lubrication solutions for specialty factory environments?', en: 'Does PARAMOX offer customized lubrication solutions for specialty factory environments?', hi: 'क्या पैरामॉक्स विशिष्ट कारखाने के वातावरण के लिए अनुकूलित स्नेहक समाधान प्रदान करता है?' },
  { key: 'Yes, we have an expert in-house R&D and engineering laboratory. We synthesize specialty lubricants tailor-made for specific food-grade safety parameters, ultra-high-temperature kilns, or heavy sub-zero mining machinery upon bulk request.', en: 'Yes, we have an expert in-house R&D and engineering laboratory. We synthesize specialty lubricants tailor-made for specific food-grade safety parameters, ultra-high-temperature kilns, or heavy sub-zero mining machinery upon bulk request.', hi: 'हाँ, हमारे पास एक विशेषज्ञ इन-हाउस आरएंडडी और इंजीनियरिंग प्रयोगशाला है। हम थोक अनुरोध पर विशिष्ट खाद्य-ग्रेड सुरक्षा मानकों, अल्ट्रा-उच्च-तापमान भट्टियों, या भारी उप-शून्य खनन मशीनरी के लिए विशेष रूप से दर्जी स्नेहक को संश्लेषित करते हैं।' },

  // Testimonials
  { key: 'Rajesh Sharma', en: 'Rajesh Sharma', hi: 'राजेश शर्मा' },
  { key: 'Aswin Kumar', en: 'Aswin Kumar', hi: 'अश्विन कुमार' },
  { key: 'Sanjay Deshmukh', en: 'Sanjay Deshmukh', hi: 'संजय देशमुख' },
  { key: 'Director of Maintenance', en: 'Director of Maintenance', hi: 'रखरखाव निदेशक' },
  { key: 'Plant Engineering Lead', en: 'Plant Engineering Lead', hi: 'संयंत्र इंजीनियरिंग प्रमुख' },
  { key: 'Maintenance Supervisor', en: 'Maintenance Supervisor', hi: 'रखरखाव पर्यवेक्षक' },
  { key: 'Apex Heavy Infrastructure Ltd.', en: 'Apex Heavy Infrastructure Ltd.', hi: 'एपेक्स हेवी इंफ्रास्ट्रक्चर लिमिटेड' },
  { key: 'Dynamic Steel Mills', en: 'Dynamic Steel Mills', hi: 'डायनेमिक स्टील मिल्स' },
  { key: 'Deccan Cement Plant', en: 'Deccan Cement Plant', hi: 'डेक्कन सीमेंट प्लांट' },

  { key: 'Our fleet of 20 high-output hydraulic excavators used to suffer from localized valve sticking in summer temperatures. Ever since we replaced standard fluids with PARAMOX HYDRA H-68, pump failures dropped to zero, and oil drains extended from 2,000 to 4,000 hours.', en: 'Our fleet of 20 high-output hydraulic excavators used to suffer from localized valve sticking in summer temperatures. Ever since we replaced standard fluids with PARAMOX HYDRA H-68, pump failures dropped to zero, and oil drains extended from 2,000 to 4,000 hours.', hi: 'गर्मियों के तापमान में हमारे 20 उच्च-आउटपुट हाइड्रोलिक उत्खननकर्ताओं (excavators) के बेड़े को स्थानीयकृत वाल्व चिपकने की समस्या का सामना करना पड़ता था। जब से हमने मानक तरल पदार्थों को पैरामॉक्स हाइड्रा एच-68 से बदला है, पंप की विफलताएं घटकर शून्य हो गई हैं, और तेल निकासी अंतराल 2,000 से बढ़कर 4,000 घंटे हो गया है।' },
  { key: 'PARAMOX GEARP-320 gear oil solved our gear wear issues on the main hot finishing mill gearbox. The EP additive stability retains viscosity exceptionally well despite heavy shock loads and continuous multi-shift pressure.', en: 'PARAMOX GEARP-320 gear oil solved our gear wear issues on the main hot finishing mill gearbox. The EP additive stability retains viscosity exceptionally well despite heavy shock loads and continuous multi-shift pressure.', hi: 'पैरामॉक्स गियर-पी 320 गियर ऑयल ने मुख्य हॉट फिनिशिंग मिल गियरबॉक्स पर हमारे गियर घिसाव के मुद्दों को हल कर दिया। भारी शॉक लोड और निरंतर मल्टी-शिफ्ट दबाव के बावजूद ईपी एडिटिव स्थिरता चिपचिपाहट (viscosity) को असाधारण रूप से अच्छी तरह से बनाए रखती है।' },
  { key: 'Using PARAMOX GREASE-EP2 across our outdoor conveyor bearings has cut down maintenance intervals by half. It resists heavy rainfall washout and handles dusty cement environments without solidifying.', en: 'Using PARAMOX GREASE-EP2 across our outdoor conveyor bearings has cut down maintenance intervals by half. It resists heavy rainfall washout and handles dusty cement environments without solidifying.', hi: 'हमारे बाहरी कंवेयर बीयरिंगों में पैरामॉक्स ग्रीस-ईपी2 का उपयोग करने से रखरखाव अंतराल आधा हो गया है। यह भारी वर्षा के पानी के धुलेपन का विरोध करता है और बिना जमे धूल भरे सीमेंट के वातावरण को संभालता है।' },

  // Certificates & Downloads
  { key: 'ISO 9001:2015 Quality Management System', en: 'ISO 9001:2015 Quality Management System', hi: 'आईएसओ 9001:2015 गुणवत्ता प्रबंधन प्रणाली' },
  { key: 'ISO 14001:2015 Environmental Management Standard', en: 'ISO 14001:2015 Environmental Management Standard', hi: 'आईएसओ 14001:2015 पर्यावरण प्रबंधन मानक' },
  { key: 'National Level Industrial Safety Award', en: 'National Level Industrial Safety Award', hi: 'राष्ट्रीय स्तर का औद्योगिक सुरक्षा पुरस्कार' },
  { key: 'RDSO Research Designs & Standards Quality Approval', en: 'RDSO Research Designs & Standards Quality Approval', hi: 'आरडीएसओ अनुसंधान डिजाइन और मानक गुणवत्ता स्वीकृति' },
  { key: 'PARAMOX Comprehensive Product Catalogue 2026', en: 'PARAMOX Comprehensive Product Catalogue 2026', hi: 'पैरामॉक्स व्यापक उत्पाद कैटलॉग 2026' },
  { key: 'PARAMOX Company Profile & Factory Overview', en: 'PARAMOX Company Profile & Factory Overview', hi: 'पैरामॉक्स कंपनी प्रोफाइल और फैक्टरी अवलोकन' },
  { key: 'HYDRA H-68 Technical Datasheet (TDS)', en: 'HYDRA H-68 Technical Datasheet (TDS)', hi: 'हायड्रा एच-68 तकनीकी डेटाशीट (TDS)' },
  { key: 'GEARP-320 Material Safety Datasheet (MSDS)', en: 'GEARP-320 Material Safety Datasheet (MSDS)', hi: 'गियर-पी 320 सामग्री सुरक्षा डेटाशीट (MSDS)' },
  { key: 'ISO 9001:2015 Certification Documents', en: 'ISO 9001:2015 Certification Documents', hi: 'आईएसओ 9001:2015 प्रमाणन दस्तावेज' },

  // State maps
  { key: 'Maharashtra', en: 'Maharashtra', hi: 'महाराष्ट्र' },
  { key: 'Gujarat', en: 'Gujarat', hi: 'गुजरात' },
  { key: 'Delhi NCR', en: 'Delhi NCR', hi: 'दिल्ली एनसीआर' },
  { key: 'Rajasthan', en: 'Rajasthan', hi: 'राजस्थान' },
  { key: 'Madhya Pradesh', en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
  { key: 'Karnataka', en: 'Karnataka', hi: 'कर्नाटक' },
  { key: 'Tamil Nadu', en: 'Tamil Nadu', hi: 'तमिलनाडु' },
  { key: 'Uttar Pradesh', en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
  { key: 'West Bengal', en: 'West Bengal', hi: 'पश्चिम बंगाल' },
  { key: 'Andhra Pradesh', en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश' },
  { key: 'Other', en: 'Other', hi: 'अन्य' },

  // Active Vacancies fields
  { key: 'Active Vacancies', en: 'Active Vacancies', hi: 'सक्रिय रिक्तियां (Active Vacancies)' },
  { key: 'Chemical Blending Process Engineer', en: 'Chemical Blending Process Engineer', hi: 'केमिकल ब्लेंडिंग प्रोसेस इंजीनियर' },
  { key: 'Industrial Sales Executive', en: 'Industrial Sales Executive', hi: 'औद्योगिक बिक्री कार्यकारी' },
  { key: 'QC Testing Analyst (Oils)', en: 'QC Testing Analyst (Oils)', hi: 'क्यूसी परीक्षण विश्लेषक (QC Testing Analyst)' },
  { key: 'Supply Chain Operations Manager', en: 'Supply Chain Operations Manager', hi: 'आपूर्ति श्रृंखला संचालन प्रबंधक' },
  { key: 'R&D Laboratory', en: 'R&D Laboratory', hi: 'आरएंडडी प्रयोगशाला' },
  { key: 'Corporate Relations', en: 'Corporate Relations', hi: 'कॉर्पोरेट संबंध' },
  { key: 'Quality Assurance', en: 'Quality Assurance', hi: 'गुणवत्ता आश्वासन' },
  { key: 'Material Distribution', en: 'Material Distribution', hi: 'सामग्री वितरण' },
  { key: 'GIDC Gujarat', en: 'GIDC Gujarat', hi: 'जीआईडीसी गुजरात' },
  { key: 'Mumbai HQ', en: 'Mumbai HQ', hi: 'मुंबई मुख्यालय' },

  // Contact Page translations
  { key: 'Get in Touch', en: 'Get in Touch', hi: 'सम्पर्क करें' },
  { key: 'Contact our laboratory desk or get corporate sales pricing.', en: 'Contact our laboratory desk or get corporate sales pricing.', hi: 'हमारी प्रयोगशाला डेस्क से संपर्क करें या कॉर्पोरेट बिक्री मूल्य निर्धारण प्राप्त करें।' },
  { key: 'Headquarters Directory', en: 'Headquarters Directory', hi: 'मुख्यालय निर्देशिका' },
  { key: 'Manufacturing Blending Plant', en: 'Manufacturing Blending Plant', hi: 'विनिर्माण सम्मिश्रण संयंत्र' },
  { key: 'Direct Toll Desk', en: 'Direct Toll Desk', hi: 'सीधा टोल डेस्क' },
  { key: 'Digital Dispatch Contact', en: 'Digital Dispatch Contact', hi: 'डिजिटल डिस्पैच संपर्क' },
  { key: 'GPS Localization', en: 'GPS Localization', hi: 'जीपीएस स्थानीयकरण (GPS)' },
  { key: 'Plant & Headquarters Location', en: 'Plant & Headquarters Location', hi: 'संयंत्र और मुख्यालय का स्थान' },
  { key: 'Real-time visual map placement of the main blending plant.', en: 'Real-time visual map placement of the main blending plant.', hi: 'मुख्य सम्मिश्रण संयंत्र का वास्तविक समय मानचित्र चित्रण।' },
  { key: 'Get Directions', en: 'Get Directions', hi: 'दिशा-निर्देश प्राप्त करें' },
  { key: 'Premium WebGL Map Active', en: 'Premium WebGL Map Active', hi: 'प्रीमियम WebGL मानचित्र सक्रिय' },
  { key: 'Manufacturing Blending Plant Location Map', en: 'Manufacturing Blending Plant Location Map', hi: 'विनिर्माण सम्मिश्रण संयंत्र का स्थान मानचित्र' },
  { key: 'Standard Interactive Map Active', en: 'Standard Interactive Map Active', hi: 'मानक इंटरैक्टिव मानचित्र सक्रिय' },
  { key: 'Want to unlock Dynamic WebGL Vector Maps & Directions Tracking?', en: 'Want to unlock Dynamic WebGL Vector Maps & Directions Tracking?', hi: 'क्या आप डायनेमिक WebGL वेक्टर मैप्स और दिशा-निर्देश ट्रैकिंग अनलॉक करना चाहते हैं?' },
  { key: 'To add your Google Maps API key and utilize full WebGL markers:', en: 'To add your Google Maps API key and utilize full WebGL markers:', hi: 'अपना Google Maps API कुंजी जोड़ने और पूर्ण WebGL मार्करों का उपयोग करने के लिए:' },
  { key: 'Obtain a valid Platform Key from the', en: 'Obtain a valid Platform Key from the', hi: 'एक वैध प्लेटफॉर्म कुंजी प्राप्त करें' },
  { key: 'Open Settings (gear icon, top-right corner)', en: 'Open Settings (gear icon, top-right corner)', hi: 'सेटिंग्स खोलें (शीर्ष-दाएं कोने में गियर आइकन)' },
  { key: 'Select Secrets tab, click New Secret', en: 'Select Secrets tab, click New Secret', hi: 'सीक्रेट्स टैब चुनें, न्यू सीक्रेट पर क्लिक करें' },
  { key: 'Type name GOOGLE_MAPS_PLATFORM_KEY', en: 'Type name GOOGLE_MAPS_PLATFORM_KEY', hi: 'नाम GOOGLE_MAPS_PLATFORM_KEY टाइप करें' },
  { key: 'Paste your GCP Map API Key as the secret value and save.', en: 'Paste your GCP Map API Key as the secret value and save.', hi: 'अपनी जीसीपी मानचित्र एपीआई कुंजी को गुप्त मूल्य के रूप में चिपकाएं और सहेजें।' },
  { key: 'Plot No. 42, Industrial Area Phase II, GIDC, Gujarat, India', en: 'Plot No. 42, Industrial Area Phase II, GIDC, Gujarat, India', hi: 'प्लॉट नंबर 42, औद्योगिक क्षेत्र चरण II, जीआईडीसी, गुजरात, भारत' },
  { key: 'Sales', en: 'Sales', hi: 'बिक्री' },
  { key: 'Support', en: 'Support', hi: 'सहायता' },
  { key: 'Control Panel', en: 'Control Panel', hi: 'कंट्रोल पैनल' },
  { key: 'Admin Gateway', en: 'Admin Gateway', hi: 'एडमिन गेटवे' },
  { key: 'View Main Website', en: 'View Main Website', hi: 'मुख्य वेबसाइट देखें' },
  { key: 'Premium Lubricants', en: 'Premium Lubricants', hi: 'प्रीमियम स्नेहक (Lubricants)' },
  { key: 'PARAMOX is an ISO 9001:2015 certified manufacturer of performance-grade industrial hydraulic fluids, gear oils, turbine formulations, transformer insulation, and extreme-pressure specialty greases.', en: 'PARAMOX is an ISO 9001:2015 certified manufacturer of performance-grade industrial hydraulic fluids, gear oils, turbine formulations, transformer insulation, and extreme-pressure specialty greases.', hi: 'पैरामॉक्स (PARAMOX) प्रदर्शन-ग्रेड औद्योगिक हाइड्रोलिक तरल पदार्थ, गियर तेल, टरबाइन योगों, ट्रांसफार्मर इन्सुलेशन, और चरम दबाव विशेषता ग्रीस का एक आईएसओ 9001:2015 प्रमाणित निर्माता है।' },
  { key: 'Quick Navigation', en: 'Quick Navigation', hi: 'त्वरित नेविगेशन' },
  { key: 'About PARAMOX', en: 'About PARAMOX', hi: 'पैरामॉक्स (PARAMOX) के बारे में' },
  { key: 'Product Catalogue', en: 'Product Catalogue', hi: 'उत्पाद सूची' },
  { key: 'Industries We Serve', en: 'Industries We Serve', hi: 'उद्योग जिन्हें हम सेवा देते हैं' },
  { key: 'Our Certifications', en: 'Our Certifications', hi: 'हमारे प्रमाणपत्र' },
  { key: 'Download Center (TDS/MSDS)', en: 'Download Center (TDS/MSDS)', hi: 'डाउनलोड केंद्र (TDS/MSDS)' },
  { key: 'Headquarters', en: 'Headquarters', hi: 'मुख्यालय' },
  { key: 'Sales Number', en: 'Sales Number', hi: 'बिक्री नंबर' },
  { key: 'Newsletter Register', en: 'Newsletter Register', hi: 'न्यूज़लेटर रजिस्टर' },
  { key: 'Subscribe to receiving dispatch schedules, technical briefings, and oil filtration optimization advice.', en: 'Subscribe to receiving dispatch schedules, technical briefings, and oil filtration optimization advice.', hi: 'प्रेषण कार्यक्रम, तकनीकी विवरण और तेल निस्पंदन अनुकूलन सलाह प्राप्त करने के लिए सदस्यता लें।' },
  { key: 'name@company.com', en: 'name@company.com', hi: 'name@company.com' },
  { key: 'All Rights Reserved.', en: 'All Rights Reserved.', hi: 'सर्वाधिकार सुरक्षित।' },
  { key: 'Terms of Use', en: 'Terms of Use', hi: 'उपयोग की शर्तें' },
  { key: 'Disclaimer', en: 'Disclaimer', hi: 'अस्वीकरण (Disclaimer)' },
  { key: 'Admin Login', en: 'Admin Login', hi: 'एडमिन लॉगिन' },
  { key: 'WhatsApp', en: 'WhatsApp', hi: 'व्हाट्सएप (WhatsApp)' },
  { key: 'Get Quote', en: 'Get Quote', hi: 'कोटेशन प्राप्त करें' },
  { key: 'Parsing structural articles database...', en: 'Parsing structural articles database...', hi: 'लेख डेटाबेस पार्स किया जा रहा है...' },
  { key: 'Back to Lubricant Blogs', en: 'Back to Lubricant Blogs', hi: 'प्रलेखन ब्लॉग पर वापस जाएं' },
  { key: 'Scientific Knowledge', en: 'Scientific Knowledge', hi: 'वैज्ञानिक ज्ञान' },
  { key: 'Explore articles about petroleum base stocks, friction sciences, and structural lube parameters.', en: 'Explore articles about petroleum base stocks, friction sciences, and sitemap parameters.', hi: 'पेट्रोलियम बेस स्टॉक, घर्षण विज्ञान और संरचनात्मक स्नेहक मापदंडों के बारे में लेखों का पता लगाएं।' },
  { key: 'Read Article', en: 'Read Article', hi: 'लेख पढ़ें' },
  { key: 'Case Parameters', en: 'Case Parameters', hi: 'केस पैरामीटर्स' },
  { key: 'Lubrication systems designed to survive soaring temperatures, high mechanical speeds, and heavy shock loading.', en: 'Lubrication systems designed to survive soaring temperatures, high mechanical speeds, and heavy shock loading.', hi: 'आसमान छूते तापमान, उच्च यांत्रिक गति और भारी शॉक लोडिंग का सामना करने के लिए डिज़ाइन की गई स्नेहन प्रणालियाँ।' },
  { key: 'Standard Solutions', en: 'Standard Solutions', hi: 'मानक समाधान' },
  { key: 'Differential pressure filtration cycles', en: 'Differential pressure filtration cycles', hi: 'विभेदक दबाव निस्पंदन चक्र' },
  { key: 'Water separation (demulsibility) optimization', en: 'Water separation (demulsibility) optimization', hi: 'जल पृथक्करण (डेमल्सीबिलिटी) अनुकूलन' },
  { key: 'High Zn-additive extreme anti-wear film', en: 'High Zn-additive extreme anti-wear film', hi: 'उच्च जस्ता-योजक चरम एंटी-वियर फिल्म' },
  { key: 'Quality Standards', en: 'Quality Standards', hi: 'गुणवत्ता मानक' },
  { key: 'Review our internationally approved certifications, verifying systematic compliance with ISO safety guidelines.', en: 'Review our internationally approved certifications, verifying systematic compliance with ISO safety guidelines.', hi: 'आईएसओ सुरक्षा दिशानिर्देशों के साथ व्यवस्थित अनुपालन की पुष्टि करने वाले हमारे अंतरराष्ट्रीय स्तर पर स्वीकृत प्रमाणपत्रों की समीक्षा करें।' },
  { key: 'Standard', en: 'Standard', hi: 'मानक' },
  { key: 'View Certificate', en: 'View Certificate', hi: 'प्रमाणपत्र देखें' },
  { key: 'Resource Hub', en: 'Resource Hub', hi: 'संसाधन केंद्र' },
  { key: 'Download complete Product Catalogues, company profiles, and safety / technical parameters PDF datasheets.', en: 'Download complete Product Catalogues, company profiles, and safety / technical parameters PDF datasheets.', hi: 'पूर्ण उत्पाद कैटलॉग, कंपनी प्रोफाइल और सुरक्षा / तकनीकी मानकों की पीडीएफ डेटाशीट डाउनलोड करें।' },
  { key: 'Document Title', en: 'Document Title', hi: 'दस्तावेज़ का शीर्षक' },
  { key: 'Resource Category', en: 'Resource Category', hi: 'संसाधन श्रेणी' },
  { key: 'Date Indexed', en: 'Date Indexed', hi: 'इंडेक्स की गई तिथि' },
  { key: 'Action Link', en: 'Action Link', hi: 'एक्शन लिंक' },
  { key: 'Download', en: 'Download', hi: 'डाउनलोड करें' },
  { key: 'Support Library', en: 'Support Library', hi: 'सहायता लाइब्रेरी' },
  { key: 'Find solutions to queries regarding custom blending chemistry, minimum packaging sizes, and dispatch logs.', en: 'Find solutions to queries regarding custom blending chemistry, minimum packaging sizes, and dispatch logs.', hi: 'कस्टम सम्मिश्रण रसायन विज्ञान, न्यूनतम पैकेजिंग आकार और प्रेषण लॉग से संबंधित प्रश्नों के समाधान खोजें।' },
  { key: 'Requested page route is currently off sitemap indices.', en: 'Requested page route is currently off sitemap indices.', hi: 'अनुरोधित पृष्ठ पथ वर्तमान में साइटमैप अनुक्रमणिका से बाहर है।' },
  
  // Categorization FALLBACKS
  { key: 'Hydraulic Oils', en: 'Hydraulic Oils', hi: 'हाइड्रोलिक तेल (Hydraulic Oils)' },
  { key: 'Gear Oils', en: 'Gear Oils', hi: 'गियर तेल (Gear Oils)' },
  { key: 'Compressor Oils', en: 'Compressor Oils', hi: 'कंप्रेसर तेल (Compressor Oils)' },
  { key: 'Transformer Oils', en: 'Transformer Oils', hi: 'ट्रांसफार्मर तेल (Transformer Oils)' },
  { key: 'Greases', en: 'Greases', hi: 'ग्रीस (Greases)' },
  { key: 'Cutting Oils', en: 'Cutting Oils', hi: 'कटिंग तेल (Cutting Oils)' },
  { key: 'Automotive Oils', en: 'Automotive Oils', hi: 'ऑटोमोटिव तेल (Automotive Oils)' },
  { key: 'Specialty Lubricants', en: 'Specialty Lubricants', hi: 'विशेष स्नेहक (Specialty Lubricants)' },

  // Themes Switcher
  { key: 'Formula Grade Themes', en: 'Formula Grade Themes', hi: 'फ़ॉर्मूला ग्रेड थीम्स' },
  { key: 'Customize Lubricant Color Grade Settings', en: 'Customize Lubricant Color Grade Settings', hi: 'स्नेहक रंग ग्रेड सेटिंग्स अनुकूलित करें' },
  { key: 'Amber: Heavy Base Stock', en: 'Amber: Heavy Base Stock', hi: 'एम्बर: भारी बेस स्टॉक' },
  { key: 'Blue: Marine Turbine', en: 'Blue: Marine Turbine', hi: 'नीला: समुद्री टरबाइन' },
  { key: 'Emerald: Bio Synthetic', en: 'Emerald: Bio Synthetic', hi: 'पन्ना: जैव सिंथेटिक' },
  { key: 'Indigo: Aerospace Superfluid', en: 'Indigo: Aerospace Superfluid', hi: 'इंडिगो: एयरोस्पेस सुपरफ्लुइड' },
  { key: 'Rose: Thermal Extreme Warning', en: 'Rose: Thermal Extreme Warning', hi: 'गुलाब: थर्मल चरम चेतावनी' }
];

export const initialSEOPages: SEOPage[] = [
  { path: '/', title: 'PARAMOX | Industrial Lubricants & Hydraulic Oils Manufacturer', description: 'PARAMOX is a leading ISO 9001:2015 premium manufacturer of Industrial Hydraulic Oils, Gear Oils, Compressor Oils, Transformer Oils, and Greases.', keywords: 'hydraulic oil, industrial lubricant, gear oil, compressor oil, grease, premium engine oil' },
  { path: '/about', title: 'About Us | PARAMOX Premium Lubricants Manufacturer', description: 'Learn about PARAMOX cutting-edge research laboratory, automated lubrication blending facility, and our sustainable quality policies.', keywords: 'lubricants factory, industrial oils manufacturer, lubricant research lab' },
  { path: '/products', title: 'Our Premium Industrial Lubrication Range | PARAMOX', description: 'Browse PARAMOX premium category directory including anti-wear hydraulic oil, high drop-point greases, and dielectric transformer insulating oil.', keywords: 'industrial gear oil, lithium complex grease, soluble cutting oil' },
  { path: '/industries', title: 'Industries Served with Excellence | PARAMOX', description: 'See how PARAMOX custom-made lubes improve micro-pitting durability in mining crushers and protect heavy steel mill finishing gearboxes.', keywords: 'steel mill lubricants, mining machinery oil, cnc machine oils' }
];

export const defaultSettings: WebsiteSettings = {
  company_name: 'PARAMOX LUBRICANTS PRIVATE LIMITED',
  whatsapp_number: '919876543210',
  whatsapp_default_message: 'Hello PARAMOX Team, I am interested in your products. Please share pricing and technical details.',
  sales_number: '919876543210',
  support_number: '919876543211',
  contact_email: 'info@paramoxlubricants.com',
  address: 'Plot No. 42, Industrial Area Phase II, GIDC, Gujarat, India',
  facebook_url: 'https://facebook.com/paramoxlubricants',
  linkedin_url: 'https://linkedin.com/company/paramox-lubricants',
  footer_about_text: 'PARAMOX is an ISO 9001:2015 certified manufacturer of performance-grade industrial hydraulic fluids, gear oils, turbine formulations, transformer insulation, and extreme-pressure specialty greases.',
  footer_copyright_text: 'All Rights Reserved.',
  home_about_image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=650',
  about_capabilities_image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=650'
};

export const initialSliders: HeroSlider[] = [
  {
    id: 'slide1',
    title: 'Precision Engineered Industrial Lubricants',
    subtitle: 'ISO 9001:2015 certified manufacturer of high-viscosity anti-wear hydraulic fluids, industrial gear oils, and specialty greases.',
    image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600',
    action_text: 'Explore Range',
    action_link: '/products',
    display_order: 1,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'slide2',
    title: 'Anti-Wear Hydraulic Oils Matrices',
    subtitle: 'Premium standard formulations engineered with high-zinc anti-wear modifiers to resist extreme mechanical pressures.',
    image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600',
    action_text: 'Learn More',
    action_link: '/products/paramox-hydra-h-68',
    display_order: 2,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'slide3',
    title: 'Extreme Pressure Greases & Fluids',
    subtitle: 'Uncompromising friction resistance crafted to protect finishing rollers, kilns, and high-speed CNC gears.',
    image_url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1600',
    action_text: 'Apply for Dealership',
    action_link: '/dealer',
    display_order: 3,
    is_active: true,
    created_at: new Date().toISOString()
  }
];
