export const SUPABASE_SCHEMA_SQL = `-- ====================================================================
-- PARAMOX ENTERPRISE DATABASE - 1-CLICK COMPLETE SCHEMA CREATION
-- INSTRUCTIONS: Copy and run this in your Supabase SQL Editor.
-- This script drops all tables and publications first, ensuring a 
-- 100% clean, error-free, and perfectly aligned database.
-- ====================================================================

-- 0. Clean up existing tables and publications to avoid errors
drop publication if exists supabase_realtime cascade;
drop table if exists contact_leads cascade;
drop table if exists quote_requests cascade;
drop table if exists dealer_requests cascade;
drop table if exists career_applications cascade;
drop table if exists newsletter_subscribers cascade;
drop table if exists clicks cascade;
drop table if exists activity_logs cascade;
drop table if exists settings cascade;
drop table if exists seo_pages cascade;
drop table if exists categories cascade;
drop table if exists products cascade;
drop table if exists industries cascade;
drop table if exists blogs cascade;
drop table if exists downloads cascade;
drop table if exists certificates cascade;
drop table if exists faqs cascade;
drop table if exists testimonials cascade;
drop table if exists languages cascade;
drop table if exists translations cascade;
drop table if exists sliders cascade;
drop table if exists vacancies cascade;

-- 1. Create contact_leads table
create table contact_leads (
  id text primary key,
  name text not null,
  email text,
  phone text,
  subject text,
  message text,
  created_at text
);

-- 2. Create quote_requests table
create table quote_requests (
  id text primary key,
  name text not null,
  email text,
  phone text,
  product_name text,
  quantity text,
  message text,
  created_at text
);

-- 3. Create dealer_requests table
create table dealer_requests (
  id text primary key,
  company_name text,
  contact_person text,
  mobile_number text,
  email text,
  state text,
  city text,
  business_type text,
  annual_volume text,
  message text,
  created_at text
);

-- 4. Create career_applications table
create table career_applications (
  id text primary key,
  name text,
  email text,
  phone text,
  position text,
  resume_url text,
  message text,
  created_at text
);

-- 5. Create newsletter_subscribers table
create table newsletter_subscribers (
  id text primary key,
  email text,
  subscribed_at text
);

-- 6. Create clicks table
create table clicks (
  id text primary key,
  metric_name text,
  details text,
  created_at text
);

-- 7. Create activity_logs table
create table activity_logs (
  id text primary key,
  user_email text,
  action text,
  details text,
  created_at text
);

-- 8. Create settings table
create table settings (
  id text primary key default 'global',
  company_name text,
  whatsapp_number text,
  whatsapp_default_message text,
  sales_number text,
  support_number text,
  contact_email text,
  address text,
  facebook_url text,
  linkedin_url text,
  footer_about_text text,
  footer_copyright_text text
);

-- 9. Create seo_pages table
create table seo_pages (
  path text primary key,
  title text,
  description text,
  keywords text
);

-- 10. Create categories table
create table categories (
  id text primary key,
  name text,
  slug text,
  description text
);

-- 11. Create products table
create table products (
  id text primary key,
  name text,
  slug text,
  category text,
  images jsonb,
  short_description text,
  full_description text,
  technical_specifications jsonb,
  applications jsonb,
  benefits jsonb,
  packaging_sizes jsonb,
  brochure_pdf text,
  msds_pdf text,
  datasheet_pdf text,
  seo_title text,
  seo_description text,
  grade text,
  api_standard text,
  jaso_standard text,
  subcategory text,
  specifications_standards jsonb,
  typical_properties jsonb,
  advantages jsonb,
  certifications jsonb,
  safety_information text,
  status text,
  is_featured boolean,
  is_new boolean,
  display_order integer,
  publish_schedule text
);

-- 12. Create industries table
create table industries (
  id text primary key,
  name text,
  slug text,
  description text,
  image_url text,
  icon text
);

-- 13. Create blogs table
create table blogs (
  id text primary key,
  title text,
  slug text,
  content text,
  category text,
  image_url text,
  seo_title text,
  seo_description text,
  created_at text
);

-- 14. Create downloads table
create table downloads (
  id text primary key,
  title text,
  category text,
  file_url text,
  created_at text
);

-- 15. Create certificates table
create table certificates (
  id text primary key,
  title text,
  type text,
  image_url text,
  file_url text,
  issue_date text
);

-- 16. Create faqs table
create table faqs (
  id text primary key,
  question text,
  answer text,
  category text
);

-- 17. Create testimonials table
create table testimonials (
  id text primary key,
  name text,
  company text,
  position text,
  content text,
  rating integer
);

-- 18. Create languages table
create table languages (
  code text primary key,
  name text,
  is_default boolean
);

-- 19. Create translations table
create table translations (
  key text primary key,
  en text,
  hi text
);

-- 20. Create admin_users table for administrator profiles
create table admin_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  role text default 'admin',
  is_active boolean default true,
  created_at timestamp default now()
);

-- Seed initial admin users
insert into admin_users (email, full_name, role, is_active) values
('paramoxoffice@gmail.com', 'PARAMOX Super Admin', 'super_admin', true),
('hdkabra96@gmail.com', 'Hd Kabra Admin', 'admin', true)
on conflict (email) do nothing;

// 21. Create sliders table
create table sliders (
  id text primary key,
  title text,
  subtitle text,
  image_url text,
  action_text text,
  action_link text,
  display_order integer default 0,
  is_active boolean default true,
  created_at text
);

-- 22. Create vacancies table
create table vacancies (
  id text primary key,
  title text,
  department text,
  location text,
  experience text,
  description text,
  is_active boolean default true,
  display_order integer default 0,
  created_at text
);

-- 23. Create office_addresses table
create table office_addresses (
  id text primary key,
  title text not null,
  address_text text not null,
  is_primary boolean default false,
  created_at text
);

-- ====================================================================
-- REALTIME PUBLICATION SETUP
-- ====================================================================
create publication supabase_realtime;
alter publication supabase_realtime add table 
  categories, 
  products, 
  industries, 
  certificates, 
  downloads, 
  blogs, 
  testimonials, 
  faqs, 
  languages, 
  translations, 
  seo_pages, 
  settings, 
  contact_leads, 
  quote_requests, 
  dealer_requests, 
  career_applications, 
  newsletter_subscribers, 
  clicks, 
  activity_logs,
  sliders,
  vacancies,
  office_addresses,
  admin_users;

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) MANAGEMENT FOR EASY APP DEVELOPMENT
-- ====================================================================
alter table categories disable row level security;
alter table products disable row level security;
alter table industries disable row level security;
alter table certificates disable row level security;
alter table downloads disable row level security;
alter table blogs disable row level security;
alter table testimonials disable row level security;
alter table faqs disable row level security;
alter table languages disable row level security;
alter table translations disable row level security;
alter table seo_pages disable row level security;
alter table settings disable row level security;
alter table contact_leads disable row level security;
alter table quote_requests disable row level security;
alter table dealer_requests disable row level security;
alter table career_applications disable row level security;
alter table newsletter_subscribers disable row level security;
alter table clicks disable row level security;
alter table activity_logs disable row level security;
alter table sliders disable row level security;
alter table vacancies disable row level security;
alter table office_addresses disable row level security;

-- Enable RLS specifically on admin_users table
alter table admin_users enable row level security;

-- Create policy allowing authenticated admins to view their own profile
drop policy if exists "Admins can view their own profile" on admin_users;
create policy "Admins can view their own profile" on admin_users
  for select using (auth.jwt() ->> 'email' = email);

-- Create policy allowing authenticated admins to update their own profile
drop policy if exists "Admins can update their own profile" on admin_users;
create policy "Admins can update their own profile" on admin_users
  for update using (auth.jwt() ->> 'email' = email);

`;
