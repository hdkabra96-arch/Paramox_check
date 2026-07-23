# PARAMOX Enterprise Website & Admin Management System
## Production Deployment Guide (Hostinger Shared / VPS)

This guide documents the procedures for deploying the PARAMOX application directly on Hostinger Shared Business, Cloud, or VPS hosting.

---

## 1. PROJECT DIRECTORY ARCHITECTURE

```text
/
├── dist/                          <- Compiled SPA Production Build files (HTML, JS, CSS)
├── php-backend/                   <- OOP PHP API and Installation wizard folder
│   ├── api/
│   │   ├── index.php              <- Central Router gateway & CRUD controller
│   │   └── uploads/               <- Target folder for resumes & media assets
│   ├── install.php                <- DB Installer Wizard layout (Hostinger)
│   └── database.sql               <- Production-ready MySQL 8.3 schema
├── package.json                   <- Node.js metadata & scripts
└── DEPLOYMENT.md                  <- This file!
```

---

## 2. HOSTINGER INSTALLATION PROCEDURE

### Step A: Export & Build Frontend Assets
1. Compress and zip the codebase, or run a final production compile on your machine:
   ```bash
   npm run build
   ```
2. Upload the compiled files inside your `./dist` folder to your Hostinger `public_html` folder using hPanel File Manager or FTP.

### Step B: Setup PHP Backend API Gateway
1. Move the contents of `php-backend/` into `public_html/api/` (or create a custom subdirectory, e.g., `/api`).
2. Make sure that the `public_html/api/uploads/` directory has write-permissions (`chmod 755` or `chmod 777`).

### Step C: Run Database & Config Installer (hPanel)
1. Go to your Hostinger hPanel -> **Databases** -> **MySQL Databases** and create a new database. Note down:
   - MySQL Hostname (usually `localhost`)
   - MySQL Database Name
   - MySQL Username
   - MySQL Password
2. Access the interactive installer wizard on your web browser:
   ```text
   http://yourdomain.com/api/install.php
   ```
3. Enter your MySQL database credentials. The installer wizard will automatically:
   - Check connection pathways
   - Import the full structured schema from `database.sql`
   - Register default administrator: `admin` with hashed password `adminpassword123`
   - Generate `config.php` containing your credentials for the secure REST API router

---

## 3. CORE REST API SCHEMAS

The central REST gateway on Hostinger is handled via standard OOP requests matching these endpoints:

| Endpoint route | HTTP Method | Public / Admin | Description |
| :--- | :--- | :--- | :--- |
| `/api/categories` | `GET` | Public | Lists all product categories |
| `/api/products` | `GET` | Public | Returns all active industrial lubricants with search filters |
| `/api/product/{slug}` | `GET` | Public | Fetches complete viscosity parameters and related lubricants |
| `/api/quote-request` | `POST` | Public | Submits bulk purchase quote queries into database |
| `/api/dealer-inquiry`| `POST` | Public | Registers a dealership application form |
| `/api/career-apply` | `POST` | Public | Stores a career applicant profile with Base64 resume attachments |
| `/api/contact` | `POST` | Public | Submits standard contact sitemaps form leads |
| `/api/admin/login` | `POST` | Public | Secure admin login authentication |
| `/api/admin/submissions`| `GET` | Admin | Fetches leads, careers, quotes, and web settings logs |

---

## 4. ADVICE & COMPLIANCE

* **PHP Requirement**: Hostinger Shared Hosting must have PHP 8.1, 8.2, or 8.3 activated via hPanel -> **Advanced** -> **PHP Configuration**.
* **Access Credentials**: Default administrator parameters for dashboard testing is:
  - **Username**: `admin`
  - **Password**: `adminpassword123`
* **Custom Changes**: Remember to change the admin password immediately upon your first login inside the dashboard settings under the configurations column.
