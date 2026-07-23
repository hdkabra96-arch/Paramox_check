-- PARAMOX Industrial Lubricants Database SQL Dump
-- Engineered for MySQL 8.0+

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Table structure for table `roles`
--
CREATE TABLE IF NOT EXISTS `roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `permissions` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping sample roles
--
INSERT INTO `roles` (`id`, `name`, `permissions`) VALUES
(1, 'Super Admin', '*'),
(2, 'Sales Manager', 'view_leads,manage_products'),
(3, 'HR representative', 'view_careers');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `u_username` (`username`),
  UNIQUE KEY `u_email` (`email`),
  KEY `fk_users_roles` (`role_id`),
  CONSTRAINT `fk_users_roles` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping sample administrator (Password is hashed: 'adminpassword123' via PHP password_hash)
--
INSERT INTO `users` (`id`, `username`, `email`, `password`, `role_id`) VALUES
(1, 'admin', 'admin@paramox.com', '$2y$10$f6B0vXHeC1NIsSgQy19.YueC1M8T4WvR808NWe49pOnE/OHeAAt7e', 1);

-- --------------------------------------------------------

--
-- Table structure for table `product_categories`
--
CREATE TABLE IF NOT EXISTS `product_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `slug` varchar(150) NOT NULL,
  `description` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping sample categories
--
INSERT INTO `product_categories` (`id`, `name`, `slug`, `description`) VALUES
(1, 'Hydraulic Oils', 'hydraulic-oils', 'High-performance anti-wear hydraulic fluids engineered for extreme pressure systems.'),
(2, 'Gear Oils', 'gear-oils', 'Heavy-duty industrial gear lubricants offering supreme load-carrying capacity.'),
(3, 'Compressor Oils', 'compressor-oils', 'Synthetic and premium mineral compressor fluids designed for rotary screw, vane, and reciprocating compressors.'),
(4, 'Transformer Oils', 'transformer-oils', 'Highly refined uninhibited insulating oils with superior dielectric properties.'),
(5, 'Greases', 'greases', 'Multipurpose extreme-pressure calcium and lithium complex greases for automotive and industrial appliances.'),
(6, 'Cutting Oils', 'cutting-oils', 'Soluble and neat metalworking fluids providing excellent surface finish and tool life.'),
(7, 'Automotive Oils', 'automotive-oils', 'Fully synthetic and premium heavy-duty engine and gear lubricants for passenger cars and commercial fleets.'),
(8, 'Specialty Lubricants', 'specialty-lubricants', 'High-temperature, synthetic, and food-grade specialty lubricating fluids.');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--
CREATE TABLE IF NOT EXISTS `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `slug` varchar(150) NOT NULL,
  `category_id` int NOT NULL,
  `short_description` text,
  `full_description` text,
  `applications` text,
  `benefits` text,
  `packaging_sizes` varchar(255) DEFAULT NULL,
  `brochure_pdf` varchar(255) DEFAULT NULL,
  `msds_pdf` varchar(255) DEFAULT NULL,
  `datasheet_pdf` varchar(255) DEFAULT NULL,
  `seo_title` varchar(150) DEFAULT NULL,
  `seo_description` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `fk_products_categories` (`category_id`),
  CONSTRAINT `fk_products_categories` FOREIGN KEY (`category_id`) REFERENCES `product_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping product samples
--
INSERT INTO `products` (`id`, `name`, `slug`, `category_id`, `short_description`, `full_description`, `applications`, `benefits`, `packaging_sizes`, `brochure_pdf`, `msds_pdf`, `datasheet_pdf`, `seo_title`, `seo_description`) VALUES
(1, 'PARAMOX HYDRA H-68', 'paramox-hydra-h-68', 1, 'Premium anti-wear hydraulic oil optimized for high-pressure industrial systems.', 'PARAMOX HYDRA H-68 is a flagship anti-wear hydraulic fluid formulated using highly refined paraffinic base oils combined with a state-of-the-art zinc-based additive system. It delivers exceptional thermal and oxidative stability, superior hydrolytic resistance, and outstanding rust prevention, keeping equipment operational under extreme demanding pressures.', '["High-pressure vane, piston, and gear pumps operating in heavy industrial environments.", "Precision CNC machine tools, injection molding machinery, and press systems.", "Mobile equipment such as excavators, cranes, loaders, and construction systems."]', '["Outstanding anti-wear performance extending hydraulic pump and component lifespan.", "Excellent thermal and oxidative stability preventing varnish and sludge formation.", "Superior water separation (demulsibility) properties enabling quick moisture removal.", "Rapid air-release characteristics minimizing cavitation risk and pressure drops."]', '20 Litres, 210 Litres Barrel, Bulk Tankers', '/downloads/paramox_hydra_h68_brochure.pdf', '/downloads/paramox_hydra_h68_msds.pdf', '/downloads/paramox_hydra_h68_tds.pdf', 'PARAMOX HYDRA H-68 | Premium Anti-Wear Hydraulic Fluid', 'Buy online PARAMOX HYDRA H-68 anti-wear hydraulic oil. Highly refined zinc-additive formula offering outstanding thermal stability for industrial systems.'),
(2, 'PARAMOX GEARP-320', 'paramox-gearp-320', 2, 'Heavily loaded industrial gear lubricant with Extreme Pressure (EP) additives.', 'PARAMOX GEARP-320 is an ultra-premium, heavy-duty industrial gear lubricant featuring superb load-carrying performance. Utilizing specialized sulfur-phosphorus EP additives, it delivers exceptional micro-pitting resistance, wear protection, and surface integrity under heavy shocks and severe industrial planetary gear workloads.', '["Enclosed heavy-duty industrial spur, helical, bevel, and herring-bone gearboxes.", "Heavy-duty machinery in cement mills, paper mills, and mining crushers.", "Highly loaded low-speed shaft bearings and slide couplings."]', '["Superior Extreme Pressure (EP) resistance against sliding wear and heavy shock loading.", "Excellent resistance to thermally induced sludge, protecting gearbox internals.", "Strong compatibility with widely-used industrial seal elastomers.", "Superior anti-rust and anti-foaming capability ensuring seamless operation."]', '20 Litres, 210 Litres Barrel', '/downloads/paramox_gearp320_brochure.pdf', '/downloads/paramox_gearp320_msds.pdf', '/downloads/paramox_gearp320_tds.pdf', 'PARAMOX GEARP-320 | Heavy Duty Extreme Pressure Gear Oil', 'Explore PARAMOX GEARP-320, a premium grade micro-pitting resistant gear oil. Formulated for heavy dust mining and gearbox operations.'),
(3, 'PARAMOX COMPRESS-100', 'paramox-compress-100', 3, 'Premium rotary screw and reciprocating air compressor oil.', 'PARAMOX COMPRESS-100 is engineered to withstand extreme high temperatures up to 220°C in rotary air compressors. Formulated from premium paraffinic fluids with non-detergent heat-stabilizing additives, it minimizes varnishing on screw rotors and reciprocating valves, offering an extended drain interval up to 4,000 hours.', '["Rotary screw, vane, and reciprocating piston compressors.", "Air compressors used in production workshops and chemical processing plants."]', '["Minimizes carbon buildup on discharge valves, reducing fuel/energy costs and fire risk.", "Exceptional oxidation resistance and thermal limits prolonging oil life up to 100%.", "Protects system parts from moisture rusting."]', '20 Litres, 210 Litres Barrel', '/downloads/paramox_compress_brochure.pdf', NULL, NULL, 'PARAMOX COMPRESS-100 | Rotary Air Compressor Lubricant', 'Buy premium air compressor oil PARAMOX COMPRESS-100. Best for screw and vane air compressors with high thermal resistance and 4000h filter life.');

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--
CREATE TABLE IF NOT EXISTS `product_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `product_id` int NOT NULL,
  `image_url` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_images_products` (`product_id`),
  CONSTRAINT `fk_images_products` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `product_images` (`product_id`, `image_url`) VALUES
(1, 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800'),
(1, 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=800'),
(2, 'https://images.unsplash.com/photo-1530138210355-6345e02239d9?q=80&w=800'),
(2, 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800'),
(3, 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800');

-- --------------------------------------------------------

--
-- Table structure for table `product_specifications`
--
CREATE TABLE IF NOT EXISTS `product_specifications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `product_id` int NOT NULL,
  `param_name` varchar(150) NOT NULL,
  `param_value` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_specs_products` (`product_id`),
  CONSTRAINT `fk_specs_products` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `product_specifications` (`product_id`, `param_name`, `param_value`) VALUES
(1, 'ISO Viscosity Grade', '68'),
(1, 'Kinematic Viscosity @ 40°C', '67.8 cSt'),
(1, 'Kinematic Viscosity @ 100°C', '8.8 cSt'),
(1, 'Viscosity Index', '102'),
(2, 'ISO Viscosity Grade', '320'),
(2, 'Kinematic Viscosity @ 40°C', '318.5 cSt'),
(2, 'FZG Gear Scuffing Stage', '>12 (Excellent)'),
(3, 'ISO Viscosity Grade', '100'),
(3, 'Carbon Residue %', '0.04%');

-- --------------------------------------------------------

--
-- Table structure for table `industries`
--
CREATE TABLE IF NOT EXISTS `industries` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `slug` varchar(150) NOT NULL,
  `description` text,
  `image_url` varchar(255) DEFAULT NULL,
  `icon` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `industries` (`name`, `slug`, `description`, `image_url`, `icon`) VALUES
('Steel & Metallurgy', 'steel-metallurgy', 'Lubrication solutions engineered to survive extreme shock loads, chemical exposure, and intense heat in blast furnaces and multi-stand rolling mills.', 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600', 'Flame'),
('Cement & Mining', 'cement-mining', 'Extreme pressure micro-pitting resistant gear oils and dust-repellent heavy greases built for heavy crushers, rotary kilns, and ball mills.', 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=600', 'Mountain'),
('Power Generation', 'power-generation', 'Transformer insulating oils and gas turbine oils providing high oxidative life, low foaming, and robust electric insulation safety.', 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600', 'Zap');

-- --------------------------------------------------------

--
-- Table structure for table `certificates`
--
CREATE TABLE IF NOT EXISTS `certificates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `type` varchar(50) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `file_url` varchar(255) DEFAULT NULL,
  `issue_date` date DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `certificates` (`title`, `type`, `image_url`, `file_url`, `issue_date`) VALUES
('ISO 9001:2015 Quality Management System', 'ISO', 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400', '#', '2022-04-12'),
('ISO 14001:2015 Environmental Management Standard', 'ISO', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=400', '#', '2023-08-19');

-- --------------------------------------------------------

--
-- Table structure for table `downloads`
--
CREATE TABLE IF NOT EXISTS `downloads` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `file_url` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `downloads` (`title`, `category`, `file_url`) VALUES
('PARAMOX Comprehensive Product Catalogue 2026', 'Catalogue', '/downloads/paramox_catalogue_2026.pdf'),
('PARAMOX Company Profile & Factory Overview', 'Company Profile', '/downloads/paramox_company_profile.pdf');

-- --------------------------------------------------------

--
-- Table structure for table `blog_categories`
--
CREATE TABLE IF NOT EXISTS `blog_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `blog_categories` (`id`, `name`, `slug`) VALUES
(1, 'Industrial Maintenance', 'industrial-maintenance'),
(2, 'Lubricant Science', 'lubricant-science');

-- --------------------------------------------------------

--
-- Table structure for table `blogs`
--
CREATE TABLE IF NOT EXISTS `blogs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `category_id` int NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `seo_title` varchar(150) DEFAULT NULL,
  `seo_description` varchar(255) DEFAULT NULL,
  `created_at` date NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `fk_blogs_categories` (`category_id`),
  CONSTRAINT `fk_blogs_categories` FOREIGN KEY (`category_id`) REFERENCES `blog_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `blogs` (`id`, `title`, `slug`, `content`, `category_id`, `image_url`, `seo_title`, `seo_description`, `created_at`) VALUES
(1, 'Optimizing Hydraulic System Longevity in Dust-Intense Environments', 'optimizing-hydraulic-system-longevity', '## Introduction\n\nHydraulic systems operating in cement and mining... (Refer to code for full detail)', 1, 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800', 'Optimizing Hydraulic System Longevity in Mining | PARAMOX', 'Practical guide to protecting high-pressure industrial hydraulic pumps in dusty mining and cement yards.', '2026-04-15');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `company` varchar(150) NOT NULL,
  `position` varchar(100) NOT NULL,
  `content` text NOT NULL,
  `rating` int DEFAULT '5',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `testimonials` (`name`, `company`, `position`, `content`, `rating`) VALUES
('Rajesh Sharma', 'Apex Heavy Infrastructure Ltd.', 'Director of Maintenance', 'Our fleet of 20 high-output hydraulic excavators used to suffer from localized valve sticking in summer temperatures. Ever since we replaced standard fluids with PARAMOX HYDRA H-68, pump failures dropped to zero, and oil drains extended from 2,000 to 4,000 hours.', 5),
('Aswin Kumar', 'Dynamic Steel Mills', 'Plant Engineering Lead', 'PARAMOX GEARP-320 gear oil solved our gear wear issues on the main hot finishing mill gearbox. The EP additive stability retains viscosity exceptionally well despite heavy shock loads.', 5);

-- --------------------------------------------------------

--
-- Table structure for table `faq`
--
CREATE TABLE IF NOT EXISTS `faq` (
  `id` int NOT NULL AUTO_INCREMENT,
  `question` varchar(255) NOT NULL,
  `answer` text NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `faq` (`question`, `answer`, `category`) VALUES
('What makes PARAMOX lubricants premium as compared to standard market lubricants?', 'PARAMOX uses exclusively high-viscosity-index Group II and Group III paraffinic base oils combined with proprietary premium additive packages sourced from leading international manufacturers.', 'Quality'),
('How can I access Technical Datasheets (TDS) and Material Safety Datasheets (MSDS)?', 'All datasheets (TDS and MSDS) are readily accessible inside our Download Center page, or directly on the specifications tab of each individual product page.', 'Support');

-- --------------------------------------------------------

--
-- Table structures for Leads Management
--
CREATE TABLE IF NOT EXISTS `contact_leads` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `subject` varchar(150) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `quote_requests` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `product_name` varchar(150) NOT NULL,
  `quantity` varchar(100) DEFAULT NULL,
  `message` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `dealer_requests` (
  `id` int NOT NULL AUTO_INCREMENT,
  `company_name` varchar(150) NOT NULL,
  `contact_person` varchar(150) NOT NULL,
  `mobile_number` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `state` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `business_type` varchar(100) DEFAULT NULL,
  `annual_volume` varchar(100) DEFAULT NULL,
  `message` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `career_applications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `position` varchar(150) NOT NULL,
  `resume_url` varchar(255) NOT NULL,
  `message` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) NOT NULL,
  `subscribed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structures for System Configurations
--
CREATE TABLE IF NOT EXISTS `languages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(10) NOT NULL,
  `name` varchar(50) NOT NULL,
  `is_default` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `languages` (`code`, `name`, `is_default`) VALUES
('en', 'English', 1),
('hi', 'हिन्दी', 0);

CREATE TABLE IF NOT EXISTS `translations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `item_key` varchar(150) NOT NULL,
  `en` text NOT NULL,
  `hi` text NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `item_key` (`item_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `translations` (`item_key`, `en`, `hi`) VALUES
('nav_home', 'Home', 'मुख्य पृष्ठ'),
('nav_about', 'About Us', 'हमारे बारे में'),
('nav_products', 'Products', 'हमारे उत्पाद'),
('nav_industries', 'Industries We Serve', 'उद्योग'),
('nav_certificates', 'Certificates', 'प्रमाणपत्र'),
('nav_downloads', 'Downloads', 'डाउनलोड्स'),
('nav_blog', 'Blog', 'ब्लॉग'),
('nav_faq', 'FAQ', 'सामान्य प्रश्न'),
('nav_dealer', 'Become Dealer', 'डीलर बनें'),
('nav_careers', 'Careers', 'करियर'),
('nav_contact', 'Contact Us', 'संपर्क करें'),
('hero_title', 'Precision Engineered Industrial Lubricants', 'परिशुद्धता से निर्मित औद्योगिक स्नेहक'),
('hero_subtitle', 'Enterprise lubrication formulated for peak thermal efficiency and maximum machinery lifespan.', 'पीक थर्मल दक्षता और अधिकतम मशीनरी जीवनकाल के लिए तैयार लुब्रिकेंट्स.');

CREATE TABLE IF NOT EXISTS `seo_pages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `page_path` varchar(100) NOT NULL,
  `title` varchar(150) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `keywords` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `page_path` (`page_path`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `seo_pages` (`page_path`, `title`, `description`, `keywords`) VALUES
('/', 'PARAMOX | Industrial Lubricants & Hydraulic Oils Manufacturer', 'PARAMOX is a leading ISO 9001:2015 premium manufacturer of Industrial Hydraulic Oils, Gear Oils, Compressor Oils, Transformer Oils, and Greases.', 'hydraulic oil, industrial lubricant, gear oil, compressor oil'),
('/about', 'About Us | PARAMOX Premium Lubricants Manufacturer', 'Learn about PARAMOX cutting-edge research laboratory, automated lubrication blending facility, and our sustainable quality policies.', 'lubricants factory, industrial oils manufacturer');

CREATE TABLE IF NOT EXISTS `settings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `setting_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `settings` (`setting_key`, `setting_value`) VALUES
('company_name', 'PARAMOX LUBRICANTS PRIVATE LIMITED'),
('whatsapp_number', '919876543210'),
('whatsapp_default_message', 'Hello PARAMOX Team, I am interested in your products. Please share pricing and technical details.'),
('sales_number', '919876543210'),
('support_number', '919876543211'),
('contact_email', 'info@paramoxlubricants.com'),
('address', 'Plot No. 42, Industrial Area Phase II, GIDC, Gujarat, India'),
('facebook_url', 'https://facebook.com/paramoxlubricants'),
('linkedin_url', 'https://linkedin.com/company/paramox-lubricants');

CREATE TABLE IF NOT EXISTS `analytics` (
  `id` int NOT NULL AUTO_INCREMENT,
  `metric_name` varchar(100) NOT NULL,
  `details` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `activity_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_email` varchar(150) NOT NULL,
  `action` varchar(155) NOT NULL,
  `details` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `activity_logs` (`user_email`, `action`, `details`) VALUES 
('system', 'Database setup', 'Initial database schema imported with complete index checks.');

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
