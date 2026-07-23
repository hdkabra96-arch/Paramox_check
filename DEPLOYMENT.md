# Hostinger Deployment Guide - PHP & MySQL Migration

This guide details the steps to deploy the migrated PARAMOX Website and Admin Management System to Hostinger Shared Hosting.

---

## 1. Directory Structure on Hostinger

Your `public_html` folder on Hostinger should have the following layout:

```text
public_html/ (Root Directory)
├── assets/                     <- Static frontend compiled assets (JS, CSS, images)
├── index.html                  <- Frontend entrance point
├── vite.svg                    <- Icons / static site favicon
└── api/                        <- PHP API and Database Gateway
    ├── .htaccess               <- Routing redirects for clean REST URLs
    ├── database.php            <- Central PDO connection helper
    ├── database.sql            <- MySQL database structure dump
    ├── login.php               <- Session authentication / Verify OTP
    ├── logout.php              <- Ends administrator session
    ├── send_otp.php            <- OTP generator and SMTP dispatcher
    ├── products.php            <- GET products listing / product details
    ├── product_add.php         <- POST register a new product
    ├── product_update.php      <- PUT/POST update product details
    ├── product_delete.php      <- DELETE product catalog entry
    ├── categories.php          <- Product categories listing & admin CRUD
    ├── inquiries.php           <- Form lead capture and submissions aggregates
    ├── careers.php             <- Job application handler and resume receiver
    ├── certificates.php        <- Certifications management CRUD
    ├── pages.php               <- SEO Pages CMS CRUD
    ├── settings.php            <- Global company configuration settings
    ├── upload_image.php        <- Local base64 image downscale & save helper
    ├── upload_pdf.php          <- Local document brochures/resumes upload helper
    └── uploads/                <- Filesystem storage for uploaded media files
        ├── products/           <- Product showcase images
        ├── pdf/                <- Datasheets and brochures (TDS, MSDS)
        ├── certificates/       <- Quality ISO certifications
        ├── slider/             <- Hero slide background banners
        └── career/             <- Career candidate resume PDFs
```

---

## 2. Hostinger Installation & Deployment Steps

### Step A: Export & Build Frontend Assets
1. Open your terminal in the local project directory and compile your React app:
   ```bash
   npm run build
   ```
2. Compress the contents of your local `dist` folder into a single `.zip` archive.
3. In your Hostinger hPanel -> **File Manager**, navigate to your domain's `public_html` directory and upload the `.zip` archive.
4. Extract the archive. The compiled assets (`index.html`, `assets/`, etc.) should now reside directly at the root of `public_html`.

### Step B: Upload the PHP API Gateway
1. Compress the contents of your local `api/` directory (excluding the `uploads/` contents, if any) into a `.zip` archive.
2. In Hostinger **File Manager**, upload and extract this archive into `public_html/api/`.
3. Set write permissions (`chmod 755` or `chmod 777`) for the `api/uploads/` directory and its subdirectories (`products`, `pdf`, `certificates`, `slider`, `career`). This allows the file upload handlers to save base64 and PDF files securely to disk.

### Step C: Create and Import the MySQL Database
1. Go to your Hostinger hPanel -> **Databases** -> **MySQL Databases**.
2. Create a new database and note down:
   - **MySQL Host** (usually `localhost`)
   - **MySQL Database Name**
   - **MySQL Username**
   - **MySQL Password**
3. Navigate to **phpMyAdmin** for your new database.
4. Click the **Import** tab, select the `api/database.sql` file, and click **Go** to load the complete database structure.

### Step D: Update Database Credentials in PHP
1. In Hostinger **File Manager**, open `public_html/api/database.php` for editing.
2. Update the credentials on lines 4–7:
   ```php
   define('DB_HOST', 'localhost'); // Host name
   define('DB_USER', 'your_hostinger_db_user'); // Database User
   define('DB_PASS', 'your_hostinger_db_password'); // Database Password
   define('DB_NAME', 'your_hostinger_db_name'); // Database Name
   ```
3. Save changes.

---

## 3. Administrator Panel Credentials

The default administrator login parameters are pre-seeded in the database:
- **Default Username**: `admin`
- **Default Email**: `admin@paramox.com`
- **Default Password**: `adminpassword123`

You can change these parameters directly in phpMyAdmin under the `users` table or using the settings console inside the admin panel.
