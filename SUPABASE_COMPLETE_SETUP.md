# Supabase Complete Setup Guide for Sajda Flooring Admin Panel

## Your Supabase Project Details

**Project URL:** https://dgztyqwhzdzpwmfksgyo.supabase.co
**Publishable Key:** sb_publishable_5eaeJKtYSHVIVG1CudXp5w_Ae8Stgv2
**Secret Key:** sb_secret_sTi_svveRq9cPBjusXpoMCg_KJY1-Pcz

---

## Step 1: Create Database Tables

### Go to Supabase SQL Editor
1. Open: https://supabase.com/dashboard
2. Click your project: **"zynqoretech-tech's Project"**
3. In left sidebar, click **"SQL Editor"**
4. Click **"+ New Query"**

### Copy and Paste This SQL (Create Tables):

```sql
-- Admin Users Table
CREATE TABLE IF NOT EXISTS admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor', 'viewer')),
  full_name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  category TEXT,
  price DECIMAL(10, 2),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Pages Table
CREATE TABLE IF NOT EXISTS pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  content_en TEXT,
  content_ar TEXT,
  status TEXT DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Downloads Table
CREATE TABLE IF NOT EXISTS downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  category TEXT,
  file_url TEXT,
  file_size INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Analytics Table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_name TEXT,
  visit_count INT DEFAULT 0,
  last_updated TIMESTAMP DEFAULT NOW()
);

-- Site Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT UNIQUE NOT NULL,
  setting_value TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Activity Logs Table
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES admin_profiles(id),
  action TEXT,
  details TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Admin Profiles
CREATE POLICY "admin_profiles_read" ON admin_profiles FOR SELECT USING (true);
CREATE POLICY "admin_profiles_insert" ON admin_profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for Products
CREATE POLICY "products_read" ON products FOR SELECT USING (true);
CREATE POLICY "products_write" ON products FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "products_update" ON products FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND role IN ('admin', 'editor'))
);

-- RLS Policies for Pages
CREATE POLICY "pages_read" ON pages FOR SELECT USING (true);
CREATE POLICY "pages_write" ON pages FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- RLS Policies for Downloads
CREATE POLICY "downloads_read" ON downloads FOR SELECT USING (true);
CREATE POLICY "downloads_write" ON downloads FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND role IN ('admin', 'editor'))
);

-- RLS Policies for Analytics
CREATE POLICY "analytics_read" ON analytics FOR SELECT USING (true);
CREATE POLICY "analytics_insert" ON analytics FOR INSERT WITH CHECK (true);

-- RLS Policies for Settings
CREATE POLICY "settings_read" ON site_settings FOR SELECT USING (true);
CREATE POLICY "settings_update" ON site_settings FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- RLS Policies for Activity Logs
CREATE POLICY "activity_logs_read" ON activity_logs FOR SELECT USING (true);
CREATE POLICY "activity_logs_insert" ON activity_logs FOR INSERT WITH CHECK (true);
```

Click **"RUN"** button. Wait for completion (green checkmark).

---

## Step 2: Insert Initial Data (Products, Pages, Downloads, Settings)

### Still in SQL Editor
1. Click **"+ New Query"** again
2. Copy and paste this SQL:

```sql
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
```

Click **"RUN"** button. 

---

## Step 3: Create Your Admin User Account

### Go to Authentication
1. In Supabase Dashboard, click **"Authentication"** (left sidebar)
2. Click **"Users"** tab
3. Click **"Add user"** button

### Fill in the form:
- **Email:** admin@sadjaflooring.com (you can change this)
- **Password:** Admin@123456 (use a strong password)
- Check **"Auto confirm user"** checkbox
- Click **"Create user"**

### Copy the User ID
After user is created, you'll see a **User ID**. Copy it - you'll need it next.

**Example User ID:** `550e8400-e29b-41d4-a716-446655440000`

---

## Step 4: Assign Admin Role to User

### Back to SQL Editor
1. Click **"+ New Query"**
2. Replace `YOUR_USER_ID_HERE` with the actual User ID from Step 3
3. Copy and paste:

```sql
INSERT INTO admin_profiles (id, role, full_name)
VALUES (
  'YOUR_USER_ID_HERE',
  'admin',
  'Admin User'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

**Example (with real ID):**
```sql
INSERT INTO admin_profiles (id, role, full_name)
VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  'admin',
  'Admin User'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

Click **"RUN"** button.

---

## Step 5: Login to Admin Panel

### Open Your Website
Go to: `http://localhost:3000/admin/login` (or your deployed URL)

### Login with:
- **Email:** admin@sadjaflooring.com
- **Password:** Admin@123456

### You should see:
- Admin Dashboard with analytics
- Products Management
- Pages Management
- Users Management
- Downloads Management
- Settings Panel

---

## Step 6: Update Environment Variables (if needed)

Click **Vars** section in v0 sidebar and verify these are set:

```
NEXT_PUBLIC_SUPABASE_URL=https://dgztyqwhzdzpwmfksgyo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_5eaeJKtYSHVIVG1CudXp5w_Ae8Stgv2
SUPABASE_SERVICE_ROLE_KEY=sb_secret_sTi_svveRq9cPBjusXpoMCg_KJY1-Pcz
```

---

## Troubleshooting

### User cannot login
- Make sure **"Auto confirm user"** was checked when creating user
- Verify email and password are correct
- Check that admin_profiles row was created with the correct user ID

### Tables not showing in Supabase
- Refresh the page
- Go to: https://supabase.com/dashboard → Your Project → Table Editor
- You should see all 7 tables

### Data not appearing
- Run the insert script again
- Check for error messages in SQL Editor
- Make sure you're looking at correct database

---

## Database Tables Created

1. **admin_profiles** - Admin users with roles
2. **products** - Product catalog (6 sample products)
3. **pages** - Website pages (3 sample pages)
4. **downloads** - Downloadable resources (6 sample files)
5. **analytics** - Page visit tracking (9 pages initialized)
6. **site_settings** - System settings (16 settings configured)
7. **activity_logs** - Admin action logs

---

## Next Steps

1. Login to admin panel
2. Edit products, pages, and settings
3. Manage users and their roles
4. Monitor analytics and activity logs
5. Download and manage files

You're all set! Your Sajda Flooring admin panel is now fully operational.
