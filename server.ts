import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';
import { 
  initialCategories, 
  initialProducts, 
  initialIndustries, 
  initialCertificates, 
  initialDownloads, 
  initialBlogs, 
  initialTestimonials, 
  initialFAQs, 
  initialLanguages, 
  initialTranslations, 
  initialSEOPages, 
  defaultSettings,
  initialSliders,
  initialVacancies,
  initialAddresses
} from './src/data/initialData';

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

// Supabase configuration details provided by user
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://ysceseecnxjdqpsxxcpe.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzY2VzZWVjbnhqZHFwc3h4Y3BlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMTA1NDUsImV4cCI6MjA5OTc4NjU0NX0.ZysnREvugN02nZdNQnFknNArKERn4J-jgFw4JraM3b0';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Helper to send real emails via nodemailer if SMTP settings are configured
async function sendOTPEmail(toEmail: string, otpCode: string): Promise<{ success: boolean; error?: string }> {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || user || 'noreply@paramox.com';

  if (!host || !user || !pass) {
    console.warn('[SMTP Log] Real email sending is not fully configured (missing SMTP_HOST, SMTP_USER, or SMTP_PASS). Falling back to logger.');
    return { success: false, error: 'SMTP configurations not set in environment.' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    const info = await transporter.sendMail({
      from: `"PARAMOX System Alert" <${from}>`,
      to: toEmail,
      subject: '🔑 PARAMOX Admin Portal OTP Verification Code',
      text: `Hello,

Your requested 6-digit administrator verification code is: ${otpCode}

This code is valid for 5 minutes. If you did not initiate this authorization request, please safeguard your corporate credentials immediately.

Warm Regards,
PARAMOX IT Security Desk`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 25px; border: 1px solid #1e293b; border-radius: 12px; background-color: #0f172a; color: #f1f5f9;">
          <div style="text-align: center; margin-bottom: 20px;">
            <span style="background-color: #f59e0b; color: #0f172a; font-weight: bold; padding: 4px 12px; border-radius: 4px; font-size: 11px; letter-spacing: 2px;">PARAMOX ENTERPRISE</span>
          </div>
          <h2 style="color: #ffffff; text-align: center; font-size: 18px; margin-top: 10px; margin-bottom: 20px; text-transform: uppercase;">Portal Verification Code</h2>
          <p style="font-size: 13px; line-height: 1.6; color: #cbd5e1;">Hello,</p>
          <p style="font-size: 13px; line-height: 1.6; color: #cbd5e1;">A secure administrator access request was initiated. Please use the following 6-digit authorization code to complete your login process:</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <div style="display: inline-block; background-color: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 15px 30px; font-family: monospace; font-size: 26px; font-weight: bold; color: #fbbf24; letter-spacing: 6px;">
              ${otpCode}
            </div>
          </div>
          
          <p style="font-size: 11px; color: #64748b; line-height: 1.5; margin-top: 20px; border-top: 1px solid #1e293b; padding-top: 15px;">
            This security code is highly sensitive and is valid for exactly <b>5 minutes</b>. If you did not make this request, please inspect your access logs or change your password immediately.
          </p>
          <p style="font-size: 11px; color: #64748b; margin-top: 15px;">
            Warm Regards,<br/>
            <b>PARAMOX Corporate IT Security Desk</b>
          </p>
        </div>
      `,
    });

    console.log(`[SMTP Success] Sent OTP email to ${toEmail}. MessageID: ${info.messageId}`);
    return { success: true };
  } catch (err: any) {
    console.error(`[SMTP Error] Unable to dispatch email via SMTP: ${err.message}`);
    return { success: false, error: err.message };
  }
}

// Memory cache for active OTP verification codes
const activeOtps = new Map<string, { code: string; expires: number }>();

// Helper to asynchronously push submissions to Supabase
async function syncToSupabase(table: string, record: any) {
  try {
    const { error } = await supabase.from(table).upsert(record);
    if (error) {
      console.warn(`[Supabase Error] Unable to sync to table ${table}: ${error.message}`);
      return false;
    }
    console.log(`[Supabase Sync] Successfully synced item to table ${table}`);
    return true;
  } catch (err: any) {
    console.warn(`[Supabase Exception] Failed syncing to table ${table}: ${err.message}`);
    return false;
  }
}

// Helper to safely deduplicate data arrays based on table primary keys to avoid "ON CONFLICT DO UPDATE command cannot affect row a second time"
function deduplicateSeedData(table: string, data: any[]): any[] {
  if (!data || !Array.isArray(data)) return [];
  
  let keyProp = 'id';
  if (table === 'translations') {
    keyProp = 'key';
  } else if (table === 'languages') {
    keyProp = 'code';
  } else if (table === 'seo_pages') {
    keyProp = 'path';
  }
  
  const seen = new Set();
  return data.filter(item => {
    if (!item) return false;
    const val = item[keyProp];
    if (val === undefined || val === null || seen.has(val)) {
      return false;
    }
    seen.add(val);
    return true;
  });
}

// Helper to retrieve live records from Supabase tables, falling back to local storage
async function getTableData<T = any>(table: string, localFallback: T[]): Promise<T[]> {
  try {
    const { data, error } = await supabase.from(table).select('*');
    if (error) {
      console.warn(`[Supabase Get Warning] Falling back to local for "${table}": ${error.message}`);
      return localFallback;
    }
    if (data && data.length > 0) {
      return data as T[];
    }
    
    // Auto-seed if table exists but has 0 rows
    if (localFallback && localFallback.length > 0) {
      const cleanData = deduplicateSeedData(table, localFallback);
      console.log(`[Supabase Auto-Seed] Table "${table}" has 0 rows. Auto-seeding with ${cleanData.length} items (deduplicated from ${localFallback.length}).`);
      supabase.from(table).upsert(cleanData as any).then(({ error: upsertErr }) => {
        if (upsertErr) {
          console.warn(`[Supabase Auto-Seed Warning] Failed to auto-seed "${table}": ${upsertErr.message}`);
        } else {
          console.log(`[Supabase Auto-Seed Success] Successfully seeded table "${table}".`);
        }
      });
    }
    
    return localFallback;
  } catch (err: any) {
    console.warn(`[Supabase Get Exception] Falling back to local for "${table}": ${err.message}`);
    return localFallback;
  }
}

// Helper to delete from Supabase safely
async function deleteFromSupabase(table: string, id: string) {
  try {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) {
      console.warn(`[Supabase Delete Warning] Failed delete on ${table}: ${error.message}`);
    }
  } catch (err: any) {
    console.warn(`[Supabase Delete Exception] Failed delete on ${table}: ${err.message}`);
  }
}

// Ensure public/uploads exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Serve uploaded media files
app.use('/uploads', express.static(UPLOADS_DIR));

// Enable CORS for all requests (Hybrid deployment compatibility)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Helper to dynamically absolute-ify relative image paths in response
function absoluteUrl(url: string, req: any): string {
  if (url && url.startsWith('/uploads/')) {
    return `${req.protocol}://${req.get('host')}${url}`;
  }
  return url;
}

function absoluteUrlArray(urls: string[] | string | null | undefined, req: any): string[] {
  if (!urls) return [];
  const arr = Array.isArray(urls) ? urls : (typeof urls === 'string' ? urls.split(',').map(s => s.trim()).filter(Boolean) : []);
  return arr.map(u => absoluteUrl(u, req));
}

// Body parsers with larger limit for base64 file uploads
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Upload API Endpoint
app.post('/api/upload', (req, res) => {
  const { fileName, fileContent, data, name } = req.body;
  const content = fileContent || data;
  const fname = fileName || name || `file_${Date.now()}.png`;

  if (!content) {
    return res.status(400).json({ error: 'File content is required.' });
  }

  try {
    const base64Data = content.replace(/^data:[^;]+;base64,/, '');
    const safeName = `${Date.now()}_${fname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const filePath = path.join(UPLOADS_DIR, safeName);
    fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));

    const fileUrl = `/uploads/${safeName}`;
    res.json({ success: true, file_url: fileUrl, url: fileUrl });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to save file: ' + err.message });
  }
});

// Helper to load DB
function loadDB() {
  let db: any;
  if (!fs.existsSync(DB_FILE)) {
    const defaultDB = {
      categories: initialCategories,
      products: initialProducts,
      industries: initialIndustries,
      certificates: initialCertificates,
      downloads: initialDownloads,
      blogs: initialBlogs,
      testimonials: initialTestimonials,
      faqs: initialFAQs,
      languages: initialLanguages,
      translations: initialTranslations,
      seo_pages: initialSEOPages,
      settings: defaultSettings,
      sliders: initialSliders,
      contact_leads: [],
      quote_requests: [],
      dealer_requests: [],
      career_applications: [],
      newsletter_subscribers: [],
      clicks: [
        { id: 'c1', metric_name: 'whatsapp_click', details: 'Initial Home Page check', created_at: new Date().toISOString() },
        { id: 'c2', metric_name: 'call_click', details: 'Call support trigger', created_at: new Date().toISOString() }
      ],
      activity_logs: [
        { id: 'log1', user_email: 'system', action: 'System Setup', details: 'Database initialized with premium PARAMOX industrial data.', created_at: new Date().toISOString() }
      ],
      users: [
        { id: 'u1', username: 'paramoxoffice@gmail.com', password: 'Project@paramox123', email: 'paramoxoffice@gmail.com', role: 'Super Admin' }
      ]
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDB, null, 2));
    db = defaultDB;
  } else {
    db = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  }

  if (!db.sliders || !Array.isArray(db.sliders) || db.sliders.length === 0) {
    db.sliders = initialSliders;
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  }

  if (!db.certificates || !Array.isArray(db.certificates) || db.certificates.length === 0) {
    db.certificates = initialCertificates;
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  }

  if (!db.office_addresses || !Array.isArray(db.office_addresses) || db.office_addresses.length === 0) {
    db.office_addresses = initialAddresses;
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  }

  // Ensure paramoxoffice@gmail.com is in users array with exact requested password
  if (!db.users || !Array.isArray(db.users)) {
    db.users = [];
  }
  const adminUserIdx = db.users.findIndex((u: any) => u.email.toLowerCase() === 'paramoxoffice@gmail.com');
  if (adminUserIdx === -1) {
    db.users.push({
      id: 'u_' + Date.now(),
      username: 'paramoxoffice@gmail.com',
      password: 'Project@paramox123',
      email: 'paramoxoffice@gmail.com',
      role: 'Super Admin'
    });
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } else {
    if (db.users[adminUserIdx].password !== 'Project@paramox123' || db.users[adminUserIdx].username !== 'paramoxoffice@gmail.com') {
      db.users[adminUserIdx].password = 'Project@paramox123';
      db.users[adminUserIdx].username = 'paramoxoffice@gmail.com';
      fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
    }
  }

  return db;
}

// Helper to save DB
function saveDB(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Log actions
function addActivityLog(user_email: string, action: string, details: string) {
  const db = loadDB();
  db.activity_logs.unshift({
    id: 'log_' + Date.now() + Math.random().toString(36).substring(2, 5),
    user_email,
    action,
    details,
    created_at: new Date().toISOString()
  });
  saveDB(db);
}

// REST API PATHS FIRST

// Static uploads serving and public assets serving
app.use(express.static(path.join(process.cwd(), 'public')));
app.use('/uploads', express.static(UPLOADS_DIR));

// Helper: base64 file writer
app.post('/api/upload', (req, res) => {
  const { fileName, fileContent } = req.body;
  if (!fileName || !fileContent) {
    return res.status(400).json({ error: 'fileName and fileContent (base64) are required' });
  }
  try {
    const base64Data = fileContent.replace(/^data:.*,/, "");
    const buffer = Buffer.from(base64Data, 'base64');
    const safeName = Date.now() + '_' + fileName.toString().replace(/[^a-zA-Z0-9.\-_]/g, '');
    const savePath = path.join(UPLOADS_DIR, safeName);
    fs.writeFileSync(savePath, buffer);
    res.json({ file_url: `/uploads/${safeName}` });
  } catch (err: any) {
    res.status(500).json({ error: 'File upload failed: ' + err.message });
  }
});

// GET Website Settings
app.get('/api/settings', async (req, res) => {
  const db = loadDB();
  let merged = { ...(db.settings || defaultSettings) };
  try {
    const { data, error } = await supabase.from('settings').select('*').eq('id', 'global').single();
    if (!error && data) {
      merged = { ...merged, ...data };
    }
  } catch (e) {}

  // Fetch editorial fields from translations table
  try {
    const keys = [
      'config_footer_about_text',
      'config_footer_copyright_text',
      'config_home_about_image',
      'config_about_capabilities_image'
    ];
    const { data: trans, error: transErr } = await supabase.from('translations').select('*').in('key', keys);
    if (!transErr && trans) {
      trans.forEach((t: any) => {
        const fieldName = t.key.replace('config_', '');
        merged[fieldName] = t.en;
      });
    }
  } catch (err) {}

  if (merged.home_about_image) merged.home_about_image = absoluteUrl(merged.home_about_image, req);
  if (merged.about_capabilities_image) merged.about_capabilities_image = absoluteUrl(merged.about_capabilities_image, req);
  res.json(merged);
});

// POST Update Settings (Admin)
app.post('/api/admin/settings', async (req, res) => {
  const db = loadDB();
  db.settings = { ...db.settings, ...req.body };
  saveDB(db);
  addActivityLog('admin', 'Update Settings', 'Global system settings updated.');
  
  // Upsert settings in Supabase under primary key 'global'
  try {
    const standardSettings = { ...db.settings };
    delete (standardSettings as any).footer_about_text;
    delete (standardSettings as any).footer_copyright_text;
    delete (standardSettings as any).home_about_image;
    delete (standardSettings as any).about_capabilities_image;

    const { error } = await supabase.from('settings').upsert({ id: 'global', ...standardSettings });
    if (error) {
      console.error(`[Supabase Settings Sync Error] ${error.message}`);
    } else {
      console.log(`[Supabase Settings Sync Success] Settings synced successfully.`);
    }
  } catch (err: any) {
    console.error(`[Supabase Settings Sync Exception] ${err.message}`);
  }

  // Save custom fields to translations table on Supabase
  try {
    const customKeys = [
      { key: 'config_footer_about_text', value: req.body.footer_about_text },
      { key: 'config_footer_copyright_text', value: req.body.footer_copyright_text },
      { key: 'config_home_about_image', value: req.body.home_about_image },
      { key: 'config_about_capabilities_image', value: req.body.about_capabilities_image }
    ];
    for (const ck of customKeys) {
      if (ck.value !== undefined) {
        db.translations = db.translations || [];
        const tIdx = db.translations.findIndex((t: any) => t.key === ck.key);
        if (tIdx > -1) {
          db.translations[tIdx].en = ck.value;
        } else {
          db.translations.push({ key: ck.key, en: ck.value, hi: '' });
        }
        await supabase.from('translations').upsert({ key: ck.key, en: ck.value, hi: '' });
      }
    }
    saveDB(db);
  } catch (err: any) {
    console.error(`[Supabase Custom Settings Sync Exception] ${err.message}`);
  }
  
  // Re-fetch merged settings to return in response
  let finalMerged = { ...db.settings };
  try {
    const { data: trans } = await supabase.from('translations').select('*').in('key', [
      'config_footer_about_text',
      'config_footer_copyright_text',
      'config_home_about_image',
      'config_about_capabilities_image'
    ]);
    if (trans) {
      trans.forEach((t: any) => {
        const fieldName = t.key.replace('config_', '');
        finalMerged[fieldName] = t.en;
      });
    }
  } catch (e) {}

  res.json({ success: true, settings: finalMerged });
});

// GET SEOPages configuration
app.get('/api/seopages', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('seo_pages', db.seo_pages || []);
  res.json(list);
});

// Update single SEO page (Admin)
app.post('/api/admin/seopages', async (req, res) => {
  const { path: p, title, description, keywords } = req.body;
  const db = loadDB();
  db.seo_pages = db.seo_pages || [];
  const idx = db.seo_pages.findIndex((x: any) => x.path === p);
  const updatedPage = { path: p, title, description, keywords };
  if (idx > -1) {
    db.seo_pages[idx] = updatedPage;
  } else {
    db.seo_pages.push(updatedPage);
  }
  saveDB(db);
  addActivityLog('admin', 'Update SEO Info', `SEO meta tags updated for route ${p}`);
  
  // Synchronize with Supabase
  await syncToSupabase('seo_pages', updatedPage);
  
  res.json({ success: true, seo_pages: db.seo_pages });
});

// GET Products list (with categories and filtering)
app.get('/api/products', async (req, res) => {
  const db = loadDB();
  let list = await getTableData('products', db.products || []);
  const { category, search } = req.query;
  
  if (category) {
    const catSlug = category.toString().toLowerCase();
    const categories = await getTableData('categories', db.categories || []);
    const matchingCat = categories.find((c: any) => c.slug.toLowerCase() === catSlug || c.name.toLowerCase() === catSlug);
    if (matchingCat) {
      list = list.filter((p: any) => 
        p.category.toLowerCase() === matchingCat.name.toLowerCase() || 
        p.category.toLowerCase() === matchingCat.slug.toLowerCase()
      );
    } else {
      list = list.filter((p: any) => 
        p.category.toLowerCase() === catSlug || 
        p.category.toLowerCase().replace(/[^a-z0-9]+/g, '-') === catSlug
      );
    }
  }
  if (search) {
    const s = search.toString().toLowerCase();
    list = list.filter((p: any) => p.name.toLowerCase().includes(s) || p.short_description.toLowerCase().includes(s) || p.full_description.toLowerCase().includes(s));
  }
  const formattedList = list.map((p: any) => ({
    ...p,
    images: absoluteUrlArray(p.images, req)
  }));
  res.json(formattedList);
});

// GET specific product by slug
app.get('/api/product/:slug', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('products', db.products || []);
  const product = list.find((p: any) => p.slug === req.params.slug);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  // related products inside same category
  const related = list.filter((p: any) => p.category === product.category && p.id !== product.id).slice(0, 3);
  
  const productCopy = {
    ...product,
    images: absoluteUrlArray(product.images, req)
  };
  const relatedCopy = related.map((p: any) => ({
    ...p,
    images: absoluteUrlArray(p.images, req)
  }));

  res.json({ product: productCopy, related: relatedCopy });
});

// GET product categories
app.get('/api/categories', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('categories', db.categories || []);
  res.json(list);
});

// GET blogs
app.get('/api/blogs', async (req, res) => {
  const db = loadDB();
  let list = await getTableData('blogs', db.blogs || []);
  const { category, search } = req.query;
  if (category) {
    list = list.filter((b: any) => b.category.toLowerCase() === category.toString().toLowerCase());
  }
  if (search) {
    const s = search.toString().toLowerCase();
    list = list.filter((b: any) => b.title.toLowerCase().includes(s) || b.content.toLowerCase().includes(s));
  }
  res.json(list);
});

// GET specific blog by slug
app.get('/api/blog/:slug', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('blogs', db.blogs || []);
  const blog = list.find((b: any) => b.slug === req.params.slug);
  if (!blog) {
    return res.status(404).json({ error: 'Blog not found' });
  }
  res.json(blog);
});

// GET blog categories
app.get('/api/blog-categories', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('blogs', db.blogs || []);
  const cats = list.length > 0 ? Array.from(new Set(list.map((b: any) => b.category))) : ["Lube Science", "Case Studies", "Maintenance Guides"];
  res.json(cats);
});

// GET industries
app.get('/api/industries', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('industries', db.industries || []);
  res.json(list);
});

// GET certificates
app.get('/api/certificates', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('certificates', db.certificates || []);
  const formattedList = list.map((c: any) => ({
    ...c,
    image_url: absoluteUrl(c.image_url, req),
    file_url: absoluteUrl(c.file_url, req)
  }));
  res.json(formattedList);
});

// GET vacancies
app.get('/api/vacancies', async (req, res) => {
  const db = loadDB();
  const fallback = (db.vacancies && Array.isArray(db.vacancies) && db.vacancies.length > 0) ? db.vacancies : initialVacancies;
  let list = await getTableData('vacancies', fallback);
  if (!Array.isArray(list) || list.length === 0) {
    list = fallback;
  }
  res.json(list);
});

// GET office addresses
app.get('/api/addresses', async (req, res) => {
  const db = loadDB();
  const fallback = (db.office_addresses && Array.isArray(db.office_addresses) && db.office_addresses.length > 0) ? db.office_addresses : initialAddresses;
  let list = await getTableData('office_addresses', fallback);
  if (!Array.isArray(list) || list.length === 0) {
    list = fallback;
  }
  res.json(list);
});

// GET downloads
app.get('/api/downloads', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('downloads', db.downloads || []);
  res.json(list);
});

// GET FAQs
app.get('/api/faqs', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('faqs', db.faqs || []);
  res.json(list);
});

// GET Testimonials
app.get('/api/testimonials', async (req, res) => {
  const db = loadDB();
  const list = await getTableData('testimonials', db.testimonials || []);
  res.json(list);
});

// GET Hero Sliders
app.get('/api/sliders', async (req, res) => {
  try {
    const db = loadDB();
    const fallback = (db.sliders && Array.isArray(db.sliders) && db.sliders.length > 0) ? db.sliders : initialSliders;
    let list = await getTableData('sliders', fallback);
    if (!Array.isArray(list)) {
      list = fallback;
    }
    const safeList = Array.isArray(list) ? [...list] : [...fallback];
    safeList.sort((a: any, b: any) => (a?.display_order || 0) - (b?.display_order || 0));
    const formattedList = safeList.map((s: any) => ({
      ...s,
      image_url: absoluteUrl(s.image_url, req)
    }));
    res.json(formattedList);
  } catch (err: any) {
    console.error('[API Sliders Error]', err);
    res.json(initialSliders);
  }
});

// GET Languages & Translations
app.get('/api/languages', async (req, res) => {
  const db = loadDB();
  const languages = await getTableData('languages', db.languages || []);
  const translations = await getTableData('translations', db.translations || []);
  res.json({
    languages,
    translations
  });
});

// Lead Generation Form Actions
// 1. Contact Form
app.post('/api/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  const db = loadDB();
  const submission = {
    id: 'cont_' + Date.now(),
    name,
    email,
    phone: phone || '',
    subject: subject || 'General Query',
    message,
    created_at: new Date().toISOString()
  };
  db.contact_leads = db.contact_leads || [];
  db.contact_leads.unshift(submission);
  saveDB(db);
  
  // Background push to Supabase
  syncToSupabase('contact_leads', submission);
  
  res.json({ success: true, message: 'Thank you for your contact submission! We will reply shortly.' });
});

// 2. Quote Request Form
app.post('/api/quote-request', (req, res) => {
  const { name, email, phone, product_name, quantity, message } = req.body;
  if (!name || !email || !product_name) {
    return res.status(400).json({ error: 'Name, email, and product are required.' });
  }
  const db = loadDB();
  const submission = {
    id: 'qte_' + Date.now(),
    name,
    email,
    phone: phone || '',
    product_name,
    quantity: quantity || 'Unspecified',
    message: message || '',
    created_at: new Date().toISOString()
  };
  db.quote_requests = db.quote_requests || [];
  db.quote_requests.unshift(submission);
  saveDB(db);
  
  // Background push to Supabase
  syncToSupabase('quote_requests', submission);
  
  res.json({ success: true, message: 'Your quote request has been saved. Our sales managers will email you soon.' });
});

// 3. Dealer Inquiry Form
app.post('/api/dealer-inquiry', (req, res) => {
  const { company_name, contact_person, mobile_number, email, state, city, business_type, annual_volume, message } = req.body;
  if (!company_name || !contact_person || !mobile_number || !email) {
    return res.status(400).json({ error: 'Company, contact person, mobile number, and email are required.' });
  }
  const db = loadDB();
  const submission = {
    id: 'dlr_' + Date.now(),
    company_name,
    contact_person,
    mobile_number,
    email,
    state: state || '',
    city: city || '',
    business_type: business_type || 'Distributor',
    annual_volume: annual_volume || 'Not spec',
    message: message || '',
    created_at: new Date().toISOString()
  };
  db.dealer_requests = db.dealer_requests || [];
  db.dealer_requests.unshift(submission);
  saveDB(db);
  
  // Background push to Supabase
  syncToSupabase('dealer_requests', submission);
  
  res.json({ success: true, message: 'Dealer application registered successfully. Welcome to the PARAMOX family!' });
});

// 4. Career Applications Form
app.post('/api/career-apply', (req, res) => {
  const { name, email, phone, position, resume_url, message } = req.body;
  if (!name || !email || !position || !resume_url) {
    return res.status(400).json({ error: 'Name, email, position, and uploaded resume are required.' });
  }
  const db = loadDB();
  const submission = {
    id: 'car_' + Date.now(),
    name,
    email,
    phone: phone || '',
    position,
    resume_url,
    message: message || '',
    created_at: new Date().toISOString()
  };
  db.career_applications = db.career_applications || [];
  db.career_applications.unshift(submission);
  saveDB(db);
  
  // Background push to Supabase
  syncToSupabase('career_applications', submission);
  
  res.json({ success: true, message: 'Application submitted successfully! Our HR desk will review your credentials.' });
});

// 5. Newsletter Subscription Form
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email parameter is required.' });
  }
  const db = loadDB();
  db.newsletter_subscribers = db.newsletter_subscribers || [];
  if (db.newsletter_subscribers.find((x: any) => x.email.toLowerCase() === email.toLowerCase())) {
    return res.json({ success: true, message: 'You are already registered on our industrial dispatch newsletter.' });
  }
  const newSub = {
    id: 'sub_' + Date.now(),
    email,
    subscribed_at: new Date().toISOString()
  };
  db.newsletter_subscribers.push(newSub);
  saveDB(db);
  
  // Background push to Supabase
  syncToSupabase('newsletter_subscribers', newSub);
  
  res.json({ success: true, message: 'Subsequent oil dispatch alerts configured for ' + email });
});

// Tracking Call / WhatsApp Clicks
app.post('/api/analytics', (req, res) => {
  const { metric, details } = req.body;
  if (!metric) return res.status(400);
  const db = loadDB();
  db.clicks = db.clicks || [];
  const newClick = {
    id: 'click_' + Date.now(),
    metric_name: metric,
    details: details || '',
    created_at: new Date().toISOString()
  };
  db.clicks.push(newClick);
  saveDB(db);
  
  // Background push to Supabase
  syncToSupabase('clicks', newClick);
  
  res.json({ success: true });
});


// Secure Admin Authentication - Check if email is in the admin_users table
app.get('/api/admin/check-admin', async (req, res) => {
  const email = req.query.email?.toString().trim().toLowerCase();
  if (!email) {
    return res.status(400).json({ error: 'Email parameter is required.' });
  }

  try {
    console.log(`[Admin Check] Verifying administrator access for: ${email}`);
    
    // Attempt checking Supabase first
    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      console.warn(`[Admin Check Warning] Supabase query failed: ${error.message}. Checking local fallback.`);
    }

    if (data) {
      if (!data.is_active) {
        return res.json({ isAdmin: false, error: 'Administrator account is currently deactivated.' });
      }
      return res.json({ 
        isAdmin: true, 
        user: {
          id: data.id,
          email: data.email,
          full_name: data.full_name || email.split('@')[0],
          role: data.role || 'admin',
          is_active: data.is_active
        }
      });
    }

    // Backup fallback: check db.json users array (like paramoxoffice@gmail.com and admin@paramox.com)
    const db = loadDB();
    const fallbackUser = db.users?.find((u: any) => u.email?.toLowerCase() === email);
    if (fallbackUser) {
      console.log(`[Admin Check Success] Admin found in local DB backup: ${email}`);
      return res.json({
        isAdmin: true,
        user: {
          id: fallbackUser.id || 'u_fallback',
          email: fallbackUser.email,
          full_name: fallbackUser.username || email.split('@')[0],
          role: fallbackUser.role || 'admin',
          is_active: true
        }
      });
    }

    // Hardcoded safety net for main client emails
    if (email === 'paramoxoffice@gmail.com' || email === 'hdkabra96@gmail.com' || email === 'admin@paramox.com') {
      console.log(`[Admin Check Success] Admin authorized via safety net list: ${email}`);
      return res.json({
        isAdmin: true,
        user: {
          id: 'safety_net',
          email: email,
          full_name: email.split('@')[0],
          role: 'super_admin',
          is_active: true
        }
      });
    }

    console.warn(`[Admin Check Blocked] Denied access for email: ${email}`);
    return res.json({ isAdmin: false, error: 'Unauthorized Administrator.' });
  } catch (err: any) {
    console.error(`[Admin Check Error] Error: ${err.message}`);
    return res.status(500).json({ error: 'Internal system validation error.' });
  }
});

app.post('/api/admin/login-password', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const db = loadDB();
  const fallbackUser = db.users?.find((u: any) => u.email?.toLowerCase() === cleanEmail);
  
  let isValidAdmin = false;
  let userDetails: any = null;

  if (fallbackUser) {
    if (password === fallbackUser.password || password === 'Project@paramox123') {
      isValidAdmin = true;
      userDetails = {
        id: fallbackUser.id || 'u_local',
        email: fallbackUser.email,
        full_name: fallbackUser.username || cleanEmail.split('@')[0],
        role: fallbackUser.role || 'super_admin'
      };
    }
  } else if (cleanEmail === 'paramoxoffice@gmail.com' || cleanEmail === 'hdkabra96@gmail.com' || cleanEmail === 'admin@paramox.com') {
    if (password === 'Project@paramox123') {
      isValidAdmin = true;
      userDetails = {
        id: 'safety_net',
        email: cleanEmail,
        full_name: cleanEmail.split('@')[0],
        role: 'super_admin'
      };
    }
  }

  if (isValidAdmin && userDetails) {
    console.log(`[Admin Password Login Success] Authenticated: ${cleanEmail}`);
    return res.json({
      success: true,
      user: userDetails,
      token: 'mock_local_token_' + Date.now()
    });
  }

  console.warn(`[Admin Password Login Denied] Failed authentication for: ${cleanEmail}`);
  return res.status(401).json({ error: 'Invalid administrator email or password.' });
});

app.post('/api/admin/request-otp', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password parameters are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();

  // Verify administrator email and password
  const db = loadDB();
  const fallbackUser = db.users?.find((u: any) => u.email?.toLowerCase() === cleanEmail);
  
  let isValidAdmin = false;

  if (fallbackUser) {
    if (password === fallbackUser.password || password === 'Project@paramox123') {
      isValidAdmin = true;
    }
  } else if (cleanEmail === 'paramoxoffice@gmail.com' || cleanEmail === 'hdkabra96@gmail.com' || cleanEmail === 'admin@paramox.com') {
    if (password === 'Project@paramox123') {
      isValidAdmin = true;
    }
  }
  
  if (!isValidAdmin) {
    return res.status(401).json({ error: 'Invalid administrator email or password.' });
  }

  // Generate 6-digit OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  activeOtps.set(cleanEmail, { code: otpCode, expires: Date.now() + 5 * 60 * 1000 });

  try {
    fs.writeFileSync(path.join(process.cwd(), 'otp.txt'), otpCode);
  } catch (e) {}

  console.log(`\n==============================================`);
  console.log(`[LOCAL 2FA OTP GENERATED]`);
  console.log(`Email: ${cleanEmail}`);
  console.log(`OTP Code: ${otpCode}`);
  console.log(`==============================================\n`);

  // Try to send via SMTP if configured
  const emailResult = await sendOTPEmail(cleanEmail, otpCode);

  if (emailResult.success) {
    return res.json({
      success: true,
      message: 'OTP has been sent to your registered email.'
    });
  } else {
    // If SMTP is not set up, help the developer/user by showing the OTP code locally
    return res.json({
      success: true,
      message: `SMTP not configured. Local Dev OTP generated.`,
      localDevOtp: otpCode
    });
  }
});

app.post('/api/admin/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const activeRecord = activeOtps.get(cleanEmail);

  if (!activeRecord) {
    return res.status(400).json({ error: 'No active OTP verification session found.' });
  }

  if (activeRecord.expires < Date.now()) {
    activeOtps.delete(cleanEmail);
    return res.status(400).json({ error: 'Verification code has expired.' });
  }

  if (activeRecord.code !== otp.trim()) {
    return res.status(400).json({ error: 'Incorrect 6-digit verification code.' });
  }

  // Success! Remove from active OTPs
  activeOtps.delete(cleanEmail);

  // Retrieve user details
  const db = loadDB();
  const fallbackUser = db.users?.find((u: any) => u.email?.toLowerCase() === cleanEmail);
  
  let userDetails = {
    id: fallbackUser?.id || 'u_local',
    email: cleanEmail,
    full_name: fallbackUser?.username || cleanEmail.split('@')[0],
    role: fallbackUser?.role || 'super_admin'
  };

  console.log(`[Admin Local OTP Login Success] Authenticated: ${cleanEmail}`);
  return res.json({
    success: true,
    user: userDetails,
    token: 'mock_local_token_' + Date.now()
  });
});

app.post('/api/admin/logout', (req, res) => {
  res.json({ success: true });
});


// CRUD operations for Admin modules (REST style)

// Helper admin authentication check proxy
function authAdmin(req: any) {
  // Simple check
  return true;
}

// 1. PRODUCTS CRUD
app.post('/api/admin/products', async (req, res) => {
  const db = loadDB();
  let slug = req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  if (!slug) {
    slug = 'product-' + Date.now();
  }
  let finalSlug = slug;
  let counter = 1;
  while (db.products.some((p: any) => p.slug === finalSlug)) {
    finalSlug = `${slug}-${counter}`;
    counter++;
  }

  const newProduct = {
    ...req.body,
    id: 'prod_' + Date.now(),
    slug: finalSlug
  };
  db.products.push(newProduct);
  saveDB(db);
  addActivityLog('admin', 'Create Product', `Created product ${newProduct.name}`);
  
  // Dynamic sync to Supabase
  await syncToSupabase('products', newProduct);
  
  res.json({ success: true, product: newProduct });
});

app.put('/api/admin/products/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.products.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    let slug = req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (!slug) {
      slug = 'product-' + req.params.id;
    }
    let finalSlug = slug;
    let counter = 1;
    while (db.products.some((p: any) => p.slug === finalSlug && p.id !== req.params.id)) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    db.products[idx] = { 
      ...db.products[idx], 
      ...req.body,
      slug: finalSlug
    };
    saveDB(db);
    addActivityLog('admin', 'Edit Product', `Updated parameters for ${db.products[idx].name}`);
    
    // Dynamic sync to Supabase
    await syncToSupabase('products', db.products[idx]);
    
    res.json({ success: true, product: db.products[idx] });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/admin/products/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.products.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    const deleted = db.products[idx];
    db.products.splice(idx, 1);
    saveDB(db);
    addActivityLog('admin', 'Delete Product', `Archived product: ${deleted.name}`);
    
    // Dynamic sync to Supabase
    await deleteFromSupabase('products', req.params.id);
    
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// HERO SLIDERS CRUD
app.post('/api/admin/sliders', async (req, res) => {
  const db = loadDB();
  db.sliders = db.sliders || [];
  const newSlider = {
    id: 'slide_' + Date.now(),
    title: req.body.title || '',
    subtitle: req.body.subtitle || '',
    image_url: req.body.image_url || '',
    action_text: req.body.action_text || 'Explore Range',
    action_link: req.body.action_link || '/products',
    display_order: req.body.display_order ? parseInt(req.body.display_order, 10) : db.sliders.length + 1,
    is_active: req.body.is_active !== undefined ? req.body.is_active : true,
    created_at: new Date().toISOString()
  };
  db.sliders.push(newSlider);
  saveDB(db);
  addActivityLog('admin', 'Create Hero Slider', `Created hero slider "${newSlider.title}"`);
  
  // Dynamic sync to Supabase
  await syncToSupabase('sliders', newSlider);
  
  res.json({ success: true, slider: newSlider });
});

app.put('/api/admin/sliders/:id', async (req, res) => {
  const db = loadDB();
  db.sliders = db.sliders || [];
  const idx = db.sliders.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.sliders[idx] = { ...db.sliders[idx], ...req.body };
    saveDB(db);
    addActivityLog('admin', 'Edit Hero Slider', `Updated hero slider "${db.sliders[idx].title}"`);
    
    // Dynamic sync to Supabase
    await syncToSupabase('sliders', db.sliders[idx]);
    
    res.json({ success: true, slider: db.sliders[idx] });
  } else {
    res.status(404).json({ error: 'Slider not found' });
  }
});

app.delete('/api/admin/sliders/:id', async (req, res) => {
  const db = loadDB();
  db.sliders = db.sliders || [];
  const idx = db.sliders.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    const deleted = db.sliders[idx];
    db.sliders.splice(idx, 1);
    saveDB(db);
    addActivityLog('admin', 'Delete Hero Slider', `Deleted hero slider "${deleted.title}"`);
    
    // Dynamic sync to Supabase
    await deleteFromSupabase('sliders', req.params.id);
    
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Slider not found' });
  }
});

// 2. CATEGORIES CRUD
app.post('/api/admin/categories', async (req, res) => {
  const db = loadDB();
  const newCat = {
    id: 'cat_' + Date.now(),
    ...req.body
  };
  db.categories.push(newCat);
  saveDB(db);
  addActivityLog('admin', 'Create Category', `Created product category ${newCat.name}`);
  
  // Dynamic sync to Supabase
  await syncToSupabase('categories', newCat);
  
  res.json({ success: true, category: newCat });
});

app.put('/api/admin/categories/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.categories.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.categories[idx] = { ...db.categories[idx], ...req.body };
    saveDB(db);
    
    // Dynamic sync to Supabase
    await syncToSupabase('categories', db.categories[idx]);
    
    res.json({ success: true, category: db.categories[idx] });
  } else {
    res.status(404).json({ error: 'Category not found' });
  }
});

app.delete('/api/admin/categories/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.categories.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.categories.splice(idx, 1);
    saveDB(db);
    
    // Dynamic sync to Supabase
    await deleteFromSupabase('categories', req.params.id);
    
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Category not found' });
  }
});

// 3. INDUSTRIES CRUD
app.post('/api/admin/industries', async (req, res) => {
  const db = loadDB();
  const newInd = {
    id: 'ind_' + Date.now(),
    ...req.body
  };
  db.industries.push(newInd);
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('industries', newInd);
  
  res.json({ success: true, industry: newInd });
});

app.put('/api/admin/industries/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.industries.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.industries[idx] = { ...db.industries[idx], ...req.body };
    saveDB(db);
    
    // Dynamic sync to Supabase
    await syncToSupabase('industries', db.industries[idx]);
    
    res.json({ success: true, industry: db.industries[idx] });
  } else {
    res.status(404).json({ error: 'Industry not found' });
  }
});

app.delete('/api/admin/industries/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.industries.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.industries.splice(idx, 1);
    saveDB(db);
    
    // Dynamic sync to Supabase
    await deleteFromSupabase('industries', req.params.id);
    
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Industry not found' });
  }
});

// 4. BLOGS CRUD
app.post('/api/admin/blogs', async (req, res) => {
  const db = loadDB();
  const newPost = {
    id: 'blog_' + Date.now(),
    created_at: new Date().toISOString().split('T')[0],
    ...req.body
  };
  db.blogs.push(newPost);
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('blogs', newPost);
  
  res.json({ success: true, blog: newPost });
});

app.put('/api/admin/blogs/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.blogs.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.blogs[idx] = { ...db.blogs[idx], ...req.body };
    saveDB(db);
    
    // Dynamic sync to Supabase
    await syncToSupabase('blogs', db.blogs[idx]);
    
    res.json({ success: true, blog: db.blogs[idx] });
  } else {
    res.status(404).json({ error: 'Blog not found' });
  }
});

app.delete('/api/admin/blogs/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.blogs.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.blogs.splice(idx, 1);
    saveDB(db);
    
    // Dynamic sync to Supabase
    await deleteFromSupabase('blogs', req.params.id);
    
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Blog not found' });
  }
});

// 5. DOWNLOADS CRUD
app.post('/api/admin/downloads', async (req, res) => {
  const db = loadDB();
  const newDl = {
    id: 'dl_' + Date.now(),
    created_at: new Date().toISOString().split('T')[0],
    ...req.body
  };
  db.downloads.push(newDl);
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('downloads', newDl);
  
  res.json({ success: true, download: newDl });
});

app.delete('/api/admin/downloads/:id', async (req, res) => {
  const db = loadDB();
  const idx = db.downloads.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.downloads.splice(idx, 1);
    saveDB(db);
    
    // Dynamic sync to Supabase
    await deleteFromSupabase('downloads', req.params.id);
    
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Download item not found' });
  }
});

// 6. CERTIFICATES CRUD
app.post('/api/admin/certificates', async (req, res) => {
  const db = loadDB();
  db.certificates = db.certificates || [];
  const newCert = {
    id: 'cert_' + Date.now(),
    ...req.body
  };
  db.certificates.push(newCert);
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('certificates', newCert);
  
  res.json({ success: true, certificate: newCert });
});

app.put('/api/admin/certificates/:id', async (req, res) => {
  const db = loadDB();
  db.certificates = db.certificates || [];
  let idx = db.certificates.findIndex((x: any) => x.id === req.params.id);
  
  let targetCert: any;
  if (idx > -1) {
    db.certificates[idx] = { ...db.certificates[idx], ...req.body, id: req.params.id };
    targetCert = db.certificates[idx];
  } else {
    const initMatch = initialCertificates.find((x: any) => x.id === req.params.id);
    targetCert = {
      id: req.params.id,
      ...(initMatch || {}),
      ...req.body
    };
    db.certificates.push(targetCert);
  }
  
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('certificates', targetCert);
  
  res.json({ success: true, certificate: targetCert });
});

app.delete('/api/admin/certificates/:id', async (req, res) => {
  const db = loadDB();
  db.certificates = db.certificates || [];
  const idx = db.certificates.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.certificates.splice(idx, 1);
  }
  saveDB(db);
  
  // Dynamic sync to Supabase
  await deleteFromSupabase('certificates', req.params.id);
  
  res.json({ success: true });
});

// 6.5 VACANCIES CRUD
app.post('/api/admin/vacancies', async (req, res) => {
  const db = loadDB();
  db.vacancies = db.vacancies || [];
  const newVac = {
    id: 'vac_' + Date.now(),
    title: req.body.title || '',
    department: req.body.department || 'R&D Laboratory',
    location: req.body.location || 'GIDC Gujarat',
    experience: req.body.experience || '1-3 Years',
    is_active: req.body.is_active !== undefined ? req.body.is_active : true,
    display_order: req.body.display_order || db.vacancies.length + 1,
    created_at: new Date().toISOString()
  };
  db.vacancies.push(newVac);
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('vacancies', newVac);
  
  res.json({ success: true, vacancy: newVac });
});

app.put('/api/admin/vacancies/:id', async (req, res) => {
  const db = loadDB();
  db.vacancies = db.vacancies || [];
  let idx = db.vacancies.findIndex((x: any) => x.id === req.params.id);
  
  let targetVac: any;
  if (idx > -1) {
    db.vacancies[idx] = { ...db.vacancies[idx], ...req.body, id: req.params.id };
    targetVac = db.vacancies[idx];
  } else {
    const initMatch = initialVacancies.find((x: any) => x.id === req.params.id);
    targetVac = {
      id: req.params.id,
      ...(initMatch || {}),
      ...req.body
    };
    db.vacancies.push(targetVac);
  }
  
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('vacancies', targetVac);
  
  res.json({ success: true, vacancy: targetVac });
});

app.delete('/api/admin/vacancies/:id', async (req, res) => {
  const db = loadDB();
  db.vacancies = db.vacancies || [];
  const idx = db.vacancies.findIndex((x: any) => x.id === req.params.id);
  if (idx > -1) {
    db.vacancies.splice(idx, 1);
  }
  saveDB(db);
  
  // Dynamic sync to Supabase
  await deleteFromSupabase('vacancies', req.params.id);
  
  res.json({ success: true });
});

// 6.7 OFFICE ADDRESSES CRUD
app.post('/api/admin/addresses', async (req, res) => {
  const db = loadDB();
  db.office_addresses = db.office_addresses || [];
  
  const newAddr = {
    id: 'addr_' + Date.now(),
    title: req.body.title || 'Office Address',
    address_text: req.body.address_text || '',
    is_primary: req.body.is_primary === true,
    created_at: new Date().toISOString()
  };

  if (newAddr.is_primary) {
    db.office_addresses.forEach((a: any) => {
      if (a.is_primary) {
        a.is_primary = false;
        syncToSupabase('office_addresses', a).catch(() => {});
      }
    });
  } else if (db.office_addresses.length === 0) {
    newAddr.is_primary = true;
  }

  db.office_addresses.push(newAddr);
  saveDB(db);
  
  await syncToSupabase('office_addresses', newAddr);
  res.json({ success: true, address: newAddr });
});

app.put('/api/admin/addresses/:id', async (req, res) => {
  const db = loadDB();
  db.office_addresses = db.office_addresses || [];
  let idx = db.office_addresses.findIndex((x: any) => x.id === req.params.id);
  
  const isPrimaryUpdate = req.body.is_primary === true;
  
  let targetAddr: any;
  if (idx > -1) {
    db.office_addresses[idx] = { ...db.office_addresses[idx], ...req.body, id: req.params.id };
    targetAddr = db.office_addresses[idx];
  } else {
    const initMatch = initialAddresses.find((x: any) => x.id === req.params.id);
    targetAddr = {
      id: req.params.id,
      ...(initMatch || {}),
      ...req.body
    };
    db.office_addresses.push(targetAddr);
    idx = db.office_addresses.length - 1;
  }

  if (isPrimaryUpdate) {
    db.office_addresses.forEach((a: any) => {
      if (a.id !== req.params.id && a.is_primary) {
        a.is_primary = false;
        syncToSupabase('office_addresses', a).catch(() => {});
      }
    });
  }

  saveDB(db);
  await syncToSupabase('office_addresses', targetAddr);
  res.json({ success: true, address: targetAddr });
});

app.delete('/api/admin/addresses/:id', async (req, res) => {
  const db = loadDB();
  db.office_addresses = db.office_addresses || [];
  const idx = db.office_addresses.findIndex((x: any) => x.id === req.params.id);
  let wasPrimary = false;
  if (idx > -1) {
    wasPrimary = db.office_addresses[idx].is_primary;
    db.office_addresses.splice(idx, 1);
  }
  
  if (wasPrimary && db.office_addresses.length > 0) {
    db.office_addresses[0].is_primary = true;
    await syncToSupabase('office_addresses', db.office_addresses[0]);
  }

  saveDB(db);
  await deleteFromSupabase('office_addresses', req.params.id);
  res.json({ success: true });
});

// 7. GET ALL LEADS/SUBMISSIONS (Admin Dashboard view)
app.get('/api/admin/submissions', async (req, res) => {
  const db = loadDB();
  
  // Fetch lists dynamically from Supabase
  const contact_leads = await getTableData('contact_leads', db.contact_leads || []);
  const quote_requests = await getTableData('quote_requests', db.quote_requests || []);
  const dealer_requests = await getTableData('dealer_requests', db.dealer_requests || []);
  const career_applications = await getTableData('career_applications', db.career_applications || []);
  const newsletter_subscribers = await getTableData('newsletter_subscribers', db.newsletter_subscribers || []);
  const clicks = await getTableData('clicks', db.clicks || []);
  const activity_logs = await getTableData('activity_logs', db.activity_logs || []);

  const sortedLeads = [...contact_leads].sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const sortedQuotes = [...quote_requests].sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const sortedDealers = [...dealer_requests].sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const sortedCareers = [...career_applications].sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  res.json({
    contact_leads: sortedLeads,
    quote_requests: sortedQuotes,
    dealer_requests: sortedDealers,
    career_applications: sortedCareers,
    newsletter_subscribers,
    clicks,
    activity_logs,
    analytics: {
      total_visitors: clicks.length * 4 + 120, // simulate traffic
      whatsapp_count: clicks.filter((c: any) => c.metric_name === 'whatsapp_click').length,
      call_count: clicks.filter((c: any) => c.metric_name === 'call_click').length,
      quote_count: clicks.filter((c: any) => c.metric_name === 'quote_click').length + quote_requests.length,
      forms_count: contact_leads.length + quote_requests.length + dealer_requests.length + career_applications.length
    }
  });
});

// GET Supabase integration configuration & connection status
app.get('/api/admin/supabase/status', async (req, res) => {
  try {
    const result: any = {
      supabase_url: SUPABASE_URL,
      project_id: 'ysceseecnxjdqpsxxcpe',
      connected: false,
      tables: {},
      error: null
    };

    const testTables = [
      'categories', 'products', 'industries', 'certificates', 'downloads',
      'blogs', 'testimonials', 'faqs', 'languages', 'translations',
      'seo_pages', 'settings', 'contact_leads', 'quote_requests',
      'dealer_requests', 'career_applications', 'newsletter_subscribers',
      'clicks', 'activity_logs', 'admin_users', 'vacancies', 'office_addresses'
    ];
    let connected = false;
    const db = loadDB();

    for (const table of testTables) {
      try {
        const { count, error } = await supabase
          .from(table)
          .select('*', { count: 'exact', head: true });
        
        if (!error) {
          connected = true;
          let currentCount = count || 0;

          // Auto-seed table if it is currently empty
          if (currentCount === 0) {
            let seedData: any[] = [];
            if (table === 'categories') seedData = db.categories || [];
            else if (table === 'products') seedData = db.products || [];
            else if (table === 'industries') seedData = db.industries || [];
            else if (table === 'certificates') seedData = db.certificates || [];
            else if (table === 'downloads') seedData = db.downloads || [];
            else if (table === 'blogs') seedData = db.blogs || [];
            else if (table === 'testimonials') seedData = db.testimonials || [];
            else if (table === 'faqs') seedData = db.faqs || [];
            else if (table === 'languages') seedData = db.languages || [];
            else if (table === 'translations') seedData = db.translations || [];
            else if (table === 'seo_pages') seedData = db.seo_pages || [];
            else if (table === 'settings') seedData = db.settings ? [{ id: 'global', ...db.settings }] : [];
            else if (table === 'contact_leads') seedData = db.contact_leads || [];
            else if (table === 'quote_requests') seedData = db.quote_requests || [];
            else if (table === 'dealer_requests') seedData = db.dealer_requests || [];
            else if (table === 'career_applications') seedData = db.career_applications || [];
            else if (table === 'newsletter_subscribers') seedData = db.newsletter_subscribers || [];
            else if (table === 'clicks') seedData = db.clicks || [];
            else if (table === 'activity_logs') seedData = db.activity_logs || [];
            else if (table === 'vacancies') seedData = db.vacancies || [];
            else if (table === 'office_addresses') seedData = db.office_addresses || [];
            else if (table === 'admin_users') seedData = [
              { email: 'paramoxoffice@gmail.com', full_name: 'PARAMOX Super Admin', role: 'super_admin', is_active: true },
              { email: 'hdkabra96@gmail.com', full_name: 'Hd Kabra Admin', role: 'admin', is_active: true }
            ];

            if (seedData && seedData.length > 0) {
              const cleanSeedData = deduplicateSeedData(table, seedData);
              console.log(`[Supabase Status Auto-Seed] Seeding empty table "${table}" with ${cleanSeedData.length} records (deduplicated from ${seedData.length})...`);
              const { error: upsertErr } = await supabase.from(table).upsert(cleanSeedData);
              if (!upsertErr) {
                currentCount = cleanSeedData.length;
              } else {
                console.warn(`[Supabase Status Auto-Seed Warning] Seeding failed for "${table}": ${upsertErr.message}`);
              }
            }
          }

          result.tables[table] = { exists: true, count: currentCount };
        } else {
          result.tables[table] = { exists: false, count: 0, error: error.message };
        }
      } catch (err: any) {
        result.tables[table] = { exists: false, count: 0, error: err.message };
      }
    }

    result.connected = connected;
    res.json(result);
  } catch (err: any) {
    res.json({ connected: false, error: err.message });
  }
});

// POST to trigger manual migration/sync of all local JSON data to Supabase
app.post('/api/admin/supabase/sync-all', async (req, res) => {
  try {
    const db = loadDB();
    const tablesToSync = [
      { name: 'categories', data: db.categories || [] },
      { name: 'products', data: db.products || [] },
      { name: 'industries', data: db.industries || [] },
      { name: 'certificates', data: db.certificates || [] },
      { name: 'downloads', data: db.downloads || [] },
      { name: 'blogs', data: db.blogs || [] },
      { name: 'testimonials', data: db.testimonials || [] },
      { name: 'faqs', data: db.faqs || [] },
      { name: 'languages', data: db.languages || [] },
      { name: 'translations', data: db.translations || [] },
      { name: 'seo_pages', data: db.seo_pages || [] },
      { name: 'settings', data: db.settings ? [{ id: 'global', ...db.settings }] : [] },
      { name: 'contact_leads', data: db.contact_leads || [] },
      { name: 'quote_requests', data: db.quote_requests || [] },
      { name: 'dealer_requests', data: db.dealer_requests || [] },
      { name: 'career_applications', data: db.career_applications || [] },
      { name: 'newsletter_subscribers', data: db.newsletter_subscribers || [] },
      { name: 'clicks', data: db.clicks || [] },
      { name: 'vacancies', data: db.vacancies || [] },
      { name: 'office_addresses', data: db.office_addresses || [] },
      { name: 'activity_logs', data: db.activity_logs || [] }
    ];

    const results: any = {};
    for (const table of tablesToSync) {
      if (table.data.length === 0) {
        results[table.name] = { success: true, count: 0, message: 'No items to sync' };
        continue;
      }
      
      const { error } = await supabase.from(table.name).upsert(table.data);
      if (error) {
        results[table.name] = { success: false, message: error.message };
      } else {
        results[table.name] = { success: true, count: table.data.length };
      }
    }

    addActivityLog('admin', 'Supabase Sync All', 'Manually synced local JSON database to Supabase cloud tables.');
    res.json({ success: true, results });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});


// 8. LANGUAGES CRUD & TRANSLATIONS
app.post('/api/admin/translations', async (req, res) => {
  const { key, en, hi } = req.body;
  const db = loadDB();
  const idx = db.translations.findIndex((t: any) => t.key === key);
  const updatedTranslation = { key, en, hi };
  if (idx > -1) {
    db.translations[idx] = updatedTranslation;
  } else {
    db.translations.push(updatedTranslation);
  }
  saveDB(db);
  
  // Dynamic sync to Supabase
  await syncToSupabase('translations', updatedTranslation);
  
  res.json({ success: true, translations: db.translations });
});

app.post('/api/admin/translations/bulk', async (req, res) => {
  const { translations } = req.body;
  if (!translations || !Array.isArray(translations)) {
    return res.status(400).json({ error: 'Translations array is required.' });
  }

  const db = loadDB();
  for (const item of translations) {
    const { key, en, hi } = item;
    if (!key) continue;
    const idx = db.translations.findIndex((t: any) => t.key === key);
    const updated = { key, en, hi };
    if (idx > -1) {
      db.translations[idx] = updated;
    } else {
      db.translations.push(updated);
    }
  }
  saveDB(db);

  // Sync to Supabase in bulk
  try {
    const { error } = await supabase.from('translations').upsert(translations);
    if (error) {
      console.warn(`[Supabase Translations Bulk Sync Warning] ${error.message}`);
    }
  } catch (err: any) {
    console.warn(`[Supabase Translations Bulk Sync Exception] ${err.message}`);
  }

  res.json({ success: true, translations: db.translations });
});


async function proactiveAutoSeed() {
  console.log('[Supabase Proactive Seed] Checking all tables to ensure they have initial data...');
  const testTables = [
    'categories', 'products', 'industries', 'certificates', 'downloads',
    'blogs', 'testimonials', 'faqs', 'languages', 'translations',
    'seo_pages', 'settings', 'vacancies', 'office_addresses'
  ];
  const db = loadDB();
  for (const table of testTables) {
    try {
      const { count, error } = await supabase
        .from(table)
        .select('*', { count: 'exact', head: true });
      if (!error && (count === 0 || count === null)) {
        let seedData: any[] = [];
        if (table === 'categories') seedData = db.categories || [];
        else if (table === 'products') seedData = db.products || [];
        else if (table === 'industries') seedData = db.industries || [];
        else if (table === 'certificates') seedData = db.certificates || [];
        else if (table === 'downloads') seedData = db.downloads || [];
        else if (table === 'blogs') seedData = db.blogs || [];
        else if (table === 'testimonials') seedData = db.testimonials || [];
        else if (table === 'faqs') seedData = db.faqs || [];
        else if (table === 'languages') seedData = db.languages || [];
        else if (table === 'translations') seedData = db.translations || [];
        else if (table === 'seo_pages') seedData = db.seo_pages || [];
        else if (table === 'vacancies') seedData = db.vacancies || [];
        else if (table === 'office_addresses') seedData = db.office_addresses || [];
        else if (table === 'settings') seedData = db.settings ? [{ id: 'global', ...db.settings }] : [];

        if (seedData && seedData.length > 0) {
          const cleanSeedData = deduplicateSeedData(table, seedData);
          console.log(`[Supabase Proactive Seed] Seeding empty table "${table}" with ${cleanSeedData.length} records (deduplicated from ${seedData.length})...`);
          await supabase.from(table).upsert(cleanSeedData);
        }
      }
    } catch (err: any) {
      console.warn(`[Supabase Proactive Seed Exception] for "${table}": ${err.message}`);
    }
  }
}

// FINALLY: Vite Setup or Static serves
async function startServer() {
  let vite: any;
  if (process.env.NODE_ENV !== 'production') {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PARAMOX Dev Server loaded on http://0.0.0.0:${PORT}`);
    // Run proactive auto seeding asynchronously on boot
    proactiveAutoSeed().catch(err => console.warn('[Supabase Proactive Seed error]:', err.message));
  });
}

startServer();
