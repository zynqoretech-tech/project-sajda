# Admin Panel - Database & Credentials Guide

## Database Connection Information

Your Supabase database is now connected and configured. Here's where to find the information:

### Environment Variables Location

Your database connection details are stored as **Environment Variables** in your Vercel project:

**Location in v0 UI:**
1. Click the **Sidebar** (left side of chat)
2. Go to **"Vars"** section
3. You'll see these variables already set:

```
NEXT_PUBLIC_SUPABASE_URL        = [Your Supabase Project URL]
NEXT_PUBLIC_SUPABASE_ANON_KEY   = [Your Public Anon Key]
SUPABASE_URL                    = [Your Supabase Project URL]
SUPABASE_SERVICE_ROLE_KEY       = [Your Service Role Key]
POSTGRES_URL                    = [Your Database Connection String]
POSTGRES_USER                   = postgres
POSTGRES_PASSWORD               = [Your Database Password]
POSTGRES_HOST                   = [Your Database Host]
POSTGRES_DATABASE               = postgres
```

**These are automatically managed by Supabase integration and should NOT be modified.**

---

## Database Tables Created

Your Supabase PostgreSQL database now contains these tables:

| Table Name | Purpose | Records |
|-----------|---------|---------|
| `products` | Product catalog | Store all product information in English & Arabic |
| `pages` | Custom pages | Create custom website pages with bilingual content |
| `admin_profiles` | User accounts | Store admin user information and roles |
| `downloads` | Resources | Manage downloadable files (catalogs, guides, specs) |
| `analytics` | Tracking | Track page views and visitor information |
| `site_settings` | Configuration | Store system settings and company info |
| `activity_logs` | Audit trail | Log all admin actions for security |

---

## How to Create Your First Admin User

You have **TWO OPTIONS** to create your first admin account:

### Option 1: Using Supabase Dashboard (Easiest)

**Step 1:** Go to your Supabase Dashboard
- Visit https://supabase.com/dashboard
- Select your project (project-sajda)

**Step 2:** Create Authentication User
- Go to **Authentication → Users** tab
- Click **"Add user"** button
- Fill in:
  - **Email**: your-email@example.com
  - **Password**: Create a strong password
  - Check **"Auto confirm user"** (important!)
- Click **"Create user"**

**Step 3:** Add Admin Profile
- Go to **SQL Editor**
- Paste this query:
```sql
INSERT INTO admin_profiles (id, email, role, created_at, updated_at)
SELECT id, email, 'super_admin', NOW(), NOW()
FROM auth.users
WHERE email = 'your-email@example.com'
ON CONFLICT (id) DO NOTHING;
```
- Click **"RUN"**

**Step 4:** Login to Admin Panel
- Go to: `https://your-website.com/admin/login`
- Enter your email and password
- Click **"Login"**

---

### Option 2: Using SQL Script

**Step 1:** Go to Supabase SQL Editor
- Open https://supabase.com/dashboard
- Select your project
- Click **"SQL Editor"** → **"New query"**

**Step 2:** Run This Query
```sql
-- Create authentication user
DO $$ 
DECLARE
  new_user_id UUID;
BEGIN
  -- Create auth user (this requires special handling)
  -- Use Supabase dashboard "Add user" button instead
  INSERT INTO admin_profiles (id, email, role, created_at, updated_at)
  VALUES (
    gen_random_uuid(),
    'your-email@example.com',
    'super_admin',
    NOW(),
    NOW()
  );
  RAISE NOTICE 'Admin profile created. Create auth user in Supabase dashboard.';
END $$;
```

**Step 3:** Create Auth User via Dashboard
- Still need to go to Authentication → Users
- Add the user manually (auth.users can't be created via SQL for security reasons)

---

## Admin User Roles & Permissions

Once logged in, you can add more team members with different access levels:

### Super Admin
- Full access to everything
- Can manage users
- Can modify settings
- Can delete content

### Admin
- Full access to all content
- Can manage products, pages, downloads
- Cannot modify settings or delete users

### Editor
- Can create and edit products, pages, downloads
- Cannot delete content
- Cannot manage users

### Viewer
- Read-only access
- Can view all content and analytics
- Cannot make any changes

---

## Login Credentials

### Where to Enter Credentials
**Admin Panel Login Page:** `/admin/login`

### Format
- **Email**: The email you created in Supabase Auth
- **Password**: The password you set in Supabase Auth

### Example
```
Email:    admin@sajda.com
Password: YourStrongPassword123!
```

---

## How to Change Your Password

### Method 1: Using Admin Panel
1. Login to admin panel
2. Click your profile icon (top right)
3. Click "Account Settings"
4. Click "Change Password"
5. Enter old password and new password
6. Click "Update"

### Method 2: Using Supabase Dashboard
1. Go to Supabase Dashboard
2. Navigate to Authentication → Users
3. Find your user
4. Click the three dots menu
5. Click "Reset password"
6. Supabase will send you a reset email

---

## Database Connection URLs

If you need to connect externally (e.g., database tools):

### PostgreSQL Connection String
```
postgresql://postgres:[password]@[host]:5432/postgres?sslmode=require
```

Find these values in:
1. Supabase Dashboard
2. Settings → Database
3. Connection string tab

### Supabase API URLs
```
API URL:           https://[project-id].supabase.co
Anon Key:          (in Settings → API)
Service Role Key:  (in Settings → API)
```

---

## Security Best Practices

1. **Never share your admin password** - Create separate accounts for team members
2. **Use strong passwords** - Include uppercase, lowercase, numbers, and symbols
3. **Enable 2FA** - (Available in Supabase Auth settings)
4. **Monitor activity logs** - Check Admin → Activity Logs regularly
5. **Backup your data** - Regular backups in Supabase settings
6. **Update passwords regularly** - Change every 90 days
7. **Log out after use** - Always logout when done

---

## Troubleshooting

### "Invalid credentials" on login
- Verify email spelling exactly
- Check password is correct
- Ensure user was confirmed in Supabase Auth
- Try resetting password via Supabase dashboard

### Can't access admin panel
- Make sure Supabase integration is connected (check Vars section)
- Verify environment variables have values
- Try clearing browser cookies
- Use different browser or incognito mode

### Database tables don't exist
- Run the migration script again: `scripts/001_create_admin_schema.sql`
- Check SQL Editor output for errors
- Verify Supabase project is selected

### Forgot password
1. Go to Supabase Dashboard
2. Authentication → Users
3. Find your account
4. Click menu → "Reset password"
5. Check your email for reset link

---

## Quick Reference

| What | Where |
|------|-------|
| Login | `/admin/login` |
| Dashboard | `/admin/dashboard` |
| Supabase DB | https://supabase.com/dashboard |
| Environment Vars | v0 Sidebar → "Vars" |
| Create First User | Supabase Auth → Users → Add user |
| Change Password | Supabase → Auth → Users → Menu |
| View Activity Logs | Admin Panel → Activity Logs |
| Database Tables | Supabase → Table Editor |

---

## Next Steps

1. **Create your admin account** (follow Option 1 or 2 above)
2. **Login to admin panel** at `/admin/login`
3. **Start managing content**:
   - Add products
   - Create pages
   - Configure settings
   - Invite team members
4. **Review activity logs** regularly for security

---

**Your Supabase database is fully set up and ready to use!**

For more details, see:
- `ADMIN_SETUP.md` - Complete setup guide
- `ADMIN_PANEL_FEATURES.md` - Feature documentation
- `ADMIN_QUICKSTART.txt` - Quick 5-step setup
