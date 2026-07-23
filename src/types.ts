export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ProductSpecification {
  param_name: string;
  param_value: string;
}

export interface TypicalProperty {
  parameter: string;
  test_method: string;
  unit: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string; // matches ProductCategory slug/name
  images: string[];
  short_description: string;
  full_description: string;
  technical_specifications: ProductSpecification[];
  applications: string[];
  benefits: string[];
  packaging_sizes: string[];
  brochure_pdf?: string;
  msds_pdf?: string;
  datasheet_pdf?: string;
  seo_title: string;
  seo_description: string;
  
  // Premium Catalog additions
  grade?: string;
  api_standard?: string;
  jaso_standard?: string;
  subcategory?: string;
  specifications_standards?: string[];
  typical_properties?: TypicalProperty[];
  advantages?: string[];
  certifications?: string[];
  safety_information?: string;
  status?: 'published' | 'draft';
  is_featured?: boolean;
  is_new?: boolean;
  display_order?: number;
  publish_schedule?: string;
}

export interface Industry {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  icon: string;
}

export interface Certificate {
  id: string;
  title: string;
  type: 'ISO' | 'Quality' | 'Award' | 'Registration';
  image_url: string;
  file_url: string;
  issue_date: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Brochure' | 'Company Profile' | 'Certificate' | 'Technical Datasheet' | 'Catalogue';
  file_url: string;
  created_at: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: string; // matches BlogCategory slug/name
  image_url: string;
  seo_title: string;
  seo_description: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  position: string;
  content: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  product_name: string;
  quantity: string;
  message: string;
  created_at: string;
}

export interface DealerRequest {
  id: string;
  company_name: string;
  contact_person: string;
  mobile_number: string;
  email: string;
  state: string;
  city: string;
  business_type: string;
  annual_volume: string;
  message: string;
  created_at: string;
}

export interface CareerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  resume_url: string;
  message: string;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribed_at: string;
}

export interface Language {
  code: string;
  name: string;
  is_default: boolean;
}

export interface Translation {
  key: string;
  en: string;
  hi: string;
}

export interface SEOPage {
  path: string;
  title: string;
  description: string;
  keywords: string;
}

export interface WebsiteSettings {
  company_name: string;
  whatsapp_number: string;
  whatsapp_default_message: string;
  sales_number: string;
  support_number: string;
  contact_email: string;
  address: string;
  facebook_url: string;
  linkedin_url: string;
  footer_about_text?: string;
  footer_copyright_text?: string;
  home_about_image?: string;
  about_capabilities_image?: string;
}

export interface ClickMetric {
  id: string;
  metric_name: 'whatsapp_click' | 'call_click' | 'quote_click';
  details: string;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_email: string;
  action: string;
  details: string;
  created_at: string;
}

export interface HeroSlider {
  id: string;
  title: string;
  subtitle: string;
  image_url: string;
  action_text?: string;
  action_link?: string;
  display_order?: number;
  is_active?: boolean;
  created_at?: string;
}

export interface JobVacancy {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  description?: string;
  is_active: boolean;
  display_order?: number;
  created_at?: string;
}

export interface OfficeAddress {
  id: string;
  title: string;
  address_text: string;
  is_primary: boolean;
  created_at?: string;
}
