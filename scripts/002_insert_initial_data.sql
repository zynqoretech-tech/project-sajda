-- ============================================
-- SAJDA FLOORING - INITIAL DATA INSERTION
-- Run this script in Supabase SQL Editor
-- ============================================

-- 1. INSERT SAMPLE PRODUCTS
INSERT INTO products (title_en, title_ar, description_en, description_ar, category, price, image_url) VALUES
('Premium Linoleum', 'مشمع فاخر', 'High-quality linoleum flooring for residential and commercial use', 'أرضيات مشمع عالية الجودة للاستخدام السكني والتجاري', 'Linoleum', 450.00, '/images/product-linoleum.jpg'),
('Luxury Vinyl Plank', 'بلاط الفينيل الفاخر', 'Waterproof vinyl plank flooring with realistic wood grain', 'أرضيات بلاط الفينيل مقاومة للماء بحبيبات خشب واقعية', 'Vinyl', 550.00, '/images/product-lvp.jpg'),
('Carpet Tiles', 'بلاط السجاد', 'Modular carpet tiles for easy installation and replacement', 'بلاطات السجاد المعيارية للتركيب والاستبدال السهل', 'Carpet Tiles', 320.00, '/images/product-carpet.jpg'),
('Entrance Matting', 'أرضيات مداخل', 'Professional entrance matting systems for high traffic areas', 'أنظمة أرضيات مداخل احترافية للمناطق عالية الحركة', 'Entrance', 280.00, '/images/product-entrance.jpg'),
('Ribbed Texture Carpet', 'سجاد بملمس محبب', 'Durable ribbed texture carpet for commercial spaces', 'سجاد بملمس محبب متين للمساحات التجارية', 'Carpet Tiles', 380.00, '/images/product-ribbed.jpg'),
('Herringbone Pattern', 'نمط متعرج', 'Elegant herringbone pattern flooring for luxury spaces', 'أرضيات بنمط متعرج أنيق للمساحات الفاخرة', 'Carpet Tiles', 420.00, '/images/product-herringbone.jpg');

-- 2. INSERT SAMPLE PAGES
INSERT INTO pages (slug, title_en, title_ar, content_en, content_ar, status) VALUES
('about-us', 'About Us', 'عن الشركة', 'Sajda Flooring is a leading provider of high-quality flooring solutions. We offer a wide range of products for residential, commercial, and industrial applications. Our commitment to excellence ensures that every customer receives the best quality products and services.', 'شركة سجدة للأرضيات هي موفر رائد لحلول الأرضيات عالية الجودة. نقدم مجموعة واسعة من المنتجات للتطبيقات السكنية والتجارية والصناعية. التزامنا بالتميز يضمن أن كل عميل يتلقى أفضل المنتجات والخدمات.', 'published'),
('contact-us', 'Contact Us', 'اتصل بنا', 'You can reach us through our offices or by calling our customer service team. We are available 24/7 to assist you with any questions or inquiries.', 'يمكنك التواصل معنا من خلال مكاتبنا أو بالاتصال بفريق خدمة العملاء. نحن متاحون على مدار الساعة لمساعدتك.', 'published'),
('privacy-policy', 'Privacy Policy', 'سياسة الخصوصية', 'Your privacy is important to us. This policy explains how we collect, use, and protect your personal information when using our website and services.', 'خصوصيتك مهمة لنا. تشرح هذه السياسة كيف نجمع ونستخدم ونحمي معلوماتك الشخصية عند استخدام موقعنا وخدماتنا.', 'published');

-- 3. INSERT SAMPLE DOWNLOADS
INSERT INTO downloads (title_en, title_ar, category, file_url, file_size) VALUES
('Product Catalog 2024', 'كتالوج المنتجات 2024', 'Catalog', '/downloads/product-catalog-2024.pdf', 5242880),
('Color Guide', 'دليل الألوان', 'Guide', '/downloads/color-guide.pdf', 2097152),
('Installation Manual', 'دليل التركيب', 'Manual', '/downloads/installation-manual.pdf', 3145728),
('Care & Maintenance', 'العناية والصيانة', 'Guide', '/downloads/care-maintenance.pdf', 1572864),
('Technical Specifications', 'المواصفات التقنية', 'Specs', '/downloads/technical-specs.pdf', 2097152),
('Warranty Information', 'معلومات الضمان', 'Warranty', '/downloads/warranty-info.pdf', 1048576);

-- 4. INSERT SITE SETTINGS
INSERT INTO site_settings (setting_key, setting_value) VALUES
('company_name', 'Sajda Flooring'),
('company_name_ar', 'شركة سجدة للأرضيات'),
('phone_number', '+966 50 000 0000'),
('email_support', 'support@sadjaflooring.com'),
('address_en', '123 Business District, Riyadh, Saudi Arabia'),
('address_ar', '123 حي الأعمال، الرياض، المملكة العربية السعودية'),
('working_hours', 'Monday - Friday: 9:00 AM - 5:00 PM'),
('working_hours_ar', 'الاثنين - الجمعة: 9:00 صباحًا - 5:00 مساءً'),
('currency', 'SAR'),
('social_facebook', 'https://facebook.com/sadjaflooring'),
('social_instagram', 'https://instagram.com/sadjaflooring'),
('social_twitter', 'https://twitter.com/sadjaflooring'),
('website_url', 'https://sadjaflooring.com'),
('maintenance_mode', 'false'),
('primary_color', '#0077b6'),
('secondary_color', '#005f92');

-- 5. INSERT INITIAL ANALYTICS DATA
INSERT INTO analytics (page_name, visit_count) VALUES
('/', 0),
('/products', 0),
('/sectors', 0),
('/inspiration', 0),
('/sustainability', 0),
('/installation', 0),
('/downloads', 0),
('/finder', 0),
('/admin/dashboard', 0);

-- ============================================
-- DATA INSERTION COMPLETE
-- ============================================
-- All sample data has been inserted.
-- Now create an admin user (see separate instructions below)
