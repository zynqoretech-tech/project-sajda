# Admin Panel Setup Guide

## Overview
The Sajda Flooring website now includes a comprehensive bilingual admin panel for managing products, pages, users, downloads, and more.

## Access the Admin Panel

### URL
- **Admin Dashboard**: `/admin/dashboard`
- **Admin Login**: `/admin/login`

## Default Admin Account Setup

To create your first admin user, you'll need to:

1. Go to your Supabase dashboard
2. Navigate to the `admin_users` table
3. Insert a new record with:
   - `email`: Your admin email
   - `role`: `admin`
   - `created_at`: Current timestamp

Alternatively, use Supabase Auth to create a user, then run:

```sql
INSERT INTO admin_users (email, role) 
VALUES ('your-email@example.com', 'admin');
```

## Admin Panel Features

### 1. Dashboard
- **Overview of key metrics**: Total products, pages, users, downloads
- **Activity tracking**: Recent views, downloads, and user activity
- **Quick access links**: Navigate directly to management modules

### 2. Product Management
- Add, edit, and delete products
- Support for English and Arabic titles and descriptions
- Category organization
- Bilingual interface

### 3. Page/Content Management
- Create and manage custom pages
- Edit content in English and Arabic
- URL slug customization
- WYSIWYG content editing support

### 4. User Management
- Manage admin users
- Set user roles: Admin, Editor, Viewer
- Add and remove team members
- Track user creation dates

### 5. Downloads Management
- Add product downloads and resources
- Organize by category (Catalog, Guides, Specifications)
- Support for multiple file formats
- Bilingual titles and descriptions

### 6. Settings
- Company information (English and Arabic)
- Contact details
- Support email and phone
- System maintenance mode toggle

## User Roles and Permissions

### Admin
- Full access to all features
- Can manage users
- Can access settings
- Can create, edit, and delete all content

### Editor
- Can manage products, pages, and downloads
- Cannot manage users or settings
- Can view analytics

### Viewer
- Read-only access
- Can view all content and analytics
- Cannot make changes

## Authentication

The admin panel uses Supabase Auth with:
- Email and password authentication
- Session management via HTTP-only cookies
- Role-based access control
- Automatic logout on invalid authentication

### Login Flow
1. Navigate to `/admin/login`
2. Enter your email and password
3. System verifies admin role
4. Redirected to dashboard on success

## Database Schema

### Tables Created
- `products`: Store product information with bilingual content
- `pages`: Custom pages with English and Arabic content
- `admin_users`: Admin user accounts with role assignments
- `downloads`: Downloadable resources organized by category
- `analytics`: Track page views and user interactions
- `settings`: System configuration and company information
- `activity_logs`: Audit trail for admin actions

All tables have Row Level Security (RLS) enabled for data protection.

## Bilingual Support

The admin panel fully supports:
- **English (EN)**: Left-to-right interface
- **Arabic (AR)**: Right-to-left interface

Toggle language using the language button in:
- Admin header
- Sidebar footer
- Login page

## Best Practices

1. **Regular Backups**: Regularly back up your Supabase database
2. **User Management**: Don't share admin credentials; create individual accounts instead
3. **Content Review**: Always review content in both languages before publishing
4. **File Management**: Use CDN-hosted file URLs for downloads to ensure reliability
5. **Activity Logs**: Monitor activity logs for security and audit purposes

## Troubleshooting

### Login Issues
- Verify email and password are correct
- Ensure your user has admin role in `admin_users` table
- Check browser cookies are enabled

### Data Not Appearing
- Verify Supabase integration is connected
- Check Row Level Security policies allow your user access
- Refresh the page or clear browser cache

### Bilingual Content Issues
- Ensure both English and Arabic fields are filled
- Check for special characters that might need encoding
- Test content rendering on both website versions

## Support

For issues or questions:
1. Check the Supabase dashboard for database issues
2. Review browser console for error messages
3. Verify environment variables are set correctly
4. Contact your development team for assistance

## Future Enhancements

Planned features:
- Email notification system for admin actions
- Advanced analytics dashboard with charts
- File upload functionality instead of URL links
- Content scheduling and publishing workflows
- Multi-language page builder
- Advanced search and filtering
- Data export functionality
