# Sajda Flooring - Admin Panel Documentation

## Quick Start

### Access the Admin Panel
1. Navigate to `https://your-domain.com/admin/login`
2. Enter your email and password
3. Click "Login"
4. You'll be redirected to the admin dashboard

### First Time Setup

You'll need to create an admin user in your Supabase database:

1. Go to Supabase Console
2. Navigate to SQL Editor
3. Run this query:

```sql
-- Insert first admin user
INSERT INTO public.admin_users (email, role, created_at)
VALUES ('your-email@example.com', 'admin', NOW());

-- Then create auth user with admin metadata
-- This is done through Supabase Auth interface or API
```

4. Set password through Supabase Auth

## Features Overview

### 📊 Dashboard
The main hub showing:
- Total products count
- Total pages count  
- Total admin users
- Total downloads available
- Monthly activity statistics
- Quick access cards to each management module

### 📦 Product Management
**URL**: `/admin/products`

Manage your product catalog:
- **Create**: Add new products with English and Arabic titles
- **Read**: View all products with search and filtering
- **Update**: Edit product details anytime
- **Delete**: Remove products from catalog
- **Fields**:
  - Title (English & Arabic)
  - Category
  - Price
  - Image URL
  - Description (English & Arabic)

### 📄 Page Management
**URL**: `/admin/pages`

Create custom pages:
- **Create**: Add new pages with full content
- **Update**: Edit existing page content
- **Delete**: Remove pages
- **Features**:
  - URL slug customization
  - English and Arabic content
  - Rich text support
  - SEO-friendly URLs

### 👥 User Management
**URL**: `/admin/users`

Manage admin team members:
- **Create**: Add new admin users
- **Assign Roles**:
  - **Admin**: Full system access
  - **Editor**: Can manage products, pages, downloads
  - **Viewer**: Read-only access
- **Update**: Change user roles
- **Delete**: Remove users from system
- **Track**: View creation dates and user history

### 📥 Downloads Management
**URL**: `/admin/downloads`

Manage downloadable resources:
- **Create**: Add new downloads
- **Organize**: Group by category:
  - Product Catalogs
  - Installation Guides
  - Product Specifications
  - Technical Reports
- **Update**: Edit download details
- **Delete**: Remove downloads
- **Fields**:
  - Title (English & Arabic)
  - Description (English & Arabic)
  - File URL
  - Category

### ⚙️ Settings
**URL**: `/admin/settings`

Configure system-wide settings:

**Company Information**
- Company name (English & Arabic)
- Address (English & Arabic)
- Website URL

**Contact Information**
- Main email
- Support email
- Phone number

**System Options**
- Maintenance mode toggle
- Future feature flags

## Language Support

The admin panel is **fully bilingual**:

### Switching Languages
Click the language toggle button (عربية/English) in:
- Top navigation
- Sidebar footer
- Login page

### Interface Directions
- **English**: Left-to-right layout
- **Arabic**: Right-to-left layout

### Content Management
When creating content:
1. Fill English version first
2. Fill Arabic version
3. Content appears correctly on both website versions

## Database Tables

### products
```sql
- id (UUID, Primary Key)
- title_en (Text)
- title_ar (Text)
- description_en (Text)
- description_ar (Text)
- category (Text)
- price (Decimal)
- image_url (Text)
- created_at (Timestamp)
- updated_at (Timestamp)
```

### pages
```sql
- id (UUID, Primary Key)
- title_en (Text)
- title_ar (Text)
- slug (Text)
- content_en (Text)
- content_ar (Text)
- created_at (Timestamp)
- updated_at (Timestamp)
```

### admin_users
```sql
- id (UUID, Primary Key)
- email (Text)
- role (Text: admin|editor|viewer)
- created_at (Timestamp)
```

### downloads
```sql
- id (UUID, Primary Key)
- title_en (Text)
- title_ar (Text)
- description_en (Text)
- description_ar (Text)
- file_url (Text)
- category (Text)
- created_at (Timestamp)
```

## Security Features

### Authentication
- Supabase Auth with email/password
- Session management via HTTP-only cookies
- Automatic logout on invalid session
- Role-based access control

### Data Protection
- Row Level Security (RLS) on all tables
- User-scoped data access
- Audit logging for all actions
- Encrypted password storage

### Best Practices
1. Never share login credentials
2. Create individual accounts for team members
3. Assign minimal required roles
4. Review activity logs regularly
5. Enable 2FA in Supabase (when available)

## Common Tasks

### Add a New Product
1. Go to Products → Add Product
2. Fill in English title
3. Fill in Arabic title
4. Select category
5. Enter price
6. Add image URL
7. Fill description (both languages)
8. Click Save

### Create a New Page
1. Go to Pages → Add Page
2. Enter title (English & Arabic)
3. Create URL slug
4. Write content (English version)
5. Write content (Arabic version)
6. Click Save
7. Access at `/pages/{slug}`

### Add Admin User
1. Go to Users → Add User
2. Enter email address
3. Select role
4. User receives invitation to set password
5. Click Save

### Upload a Download Resource
1. Go to Downloads → Add Download
2. Enter title (English & Arabic)
3. Enter description (both languages)
4. Paste file URL
5. Select category
6. Click Save

## Troubleshooting

### Can't Login
**Issue**: Login fails with "Invalid email or password"

**Solutions**:
- Verify email matches Supabase user
- Reset password through Supabase
- Check user has admin role in admin_users table
- Clear browser cache and cookies

### Can't See Data
**Issue**: Dashboard shows 0 items or tables are empty

**Solutions**:
- Verify Supabase connection is active
- Check RLS policies aren't blocking access
- Refresh page or clear cache
- Check browser console for errors

### Bilingual Content Not Displaying
**Issue**: Arabic or English content not showing on website

**Solutions**:
- Ensure both language fields are filled
- Check for special characters in text
- Verify website language selector works
- Test on both English and Arabic versions

### Session Expired
**Issue**: Redirected to login unexpectedly

**Solutions**:
- Your session may have expired
- Log in again with your credentials
- Check if you've been inactive for long
- Verify cookies are enabled in browser

## Performance Tips

1. **Images**: Use compressed images and CDN URLs
2. **Content**: Keep descriptions concise and clear
3. **Categories**: Use consistent category naming
4. **URLs**: Create readable, SEO-friendly slugs
5. **Backups**: Regular database backups via Supabase

## API Integration (Future)

The admin panel data is stored in Supabase tables and can be accessed via:

```javascript
import { createClient } from '@/lib/supabase/client';

const supabase = createClient();

// Fetch products
const { data: products } = await supabase
  .from('products')
  .select('*');
```

## Support & Updates

- Check documentation updates regularly
- Monitor Supabase status page
- Review environment variable configuration
- Test thoroughly before publishing changes

---

**Last Updated**: February 2026
**Admin Panel Version**: 1.0
**Status**: Production Ready
