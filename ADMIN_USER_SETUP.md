# Create Admin User - Step by Step Guide

## Your Admin Login Credentials
```
Email: admin@example.com
Password: Admin@123456
```

---

## 📋 Complete Setup Instructions

### STEP 1: Create User in Supabase Authentication

1. Go to **Supabase Dashboard** → https://supabase.com/dashboard
2. Click your project: **zynqoretech-tech's Project**
3. Click **"Authentication"** in left sidebar
4. Click **"Users"** tab
5. Click **"Add user"** button (top right)

6. Fill in the form:
   - **Email:** `admin@example.com`
   - **Password:** `Admin@123456`
   - Check the box: **"Auto confirm user"**
   - Click **"Create user"**

7. The user will be created. You'll see the **User ID** (it looks like: `8a9f3c2e-1d4b-4f2a-8c7e-9a5b6c3d2e1f`)
   - **Copy this User ID** - you need it for next step

---

### STEP 2: Insert Admin Profile in Database

1. Still in Supabase Dashboard
2. Click **"SQL Editor"** in left sidebar
3. Click **"New query"** button
4. Copy and paste this SQL code:

```sql
-- Replace 'YOUR_USER_ID_HERE' with the USER_ID from STEP 1
INSERT INTO admin_profiles (id, role, full_name)
VALUES (
  'YOUR_USER_ID_HERE',
  'admin',
  'Admin User'
);
```

5. Replace `'YOUR_USER_ID_HERE'` with your actual User ID from Step 1
   
   **Example:** If your User ID is `8a9f3c2e-1d4b-4f2a-8c7e-9a5b6c3d2e1f`, it should look like:
   
```sql
INSERT INTO admin_profiles (id, role, full_name)
VALUES (
  '8a9f3c2e-1d4b-4f2a-8c7e-9a5b6c3d2e1f',
  'admin',
  'Admin User'
);
```

6. Click **"Run"** button to execute

---

### STEP 3: Login to Admin Panel

1. Go to your website: **`/admin/login`**
   - Example: `https://yoursite.com/admin/login`

2. Enter credentials:
   - **Email:** `admin@example.com`
   - **Password:** `Admin@123456`

3. Click **"Login"**

4. You'll be redirected to **`/admin/dashboard`** ✅

---

## 📊 What Admin User Can Do

With admin role, you can:
- ✅ Manage all products
- ✅ Create/edit/delete pages
- ✅ Manage users and roles
- ✅ View visitor analytics
- ✅ Upload and manage downloads
- ✅ Configure system settings
- ✅ View activity logs

---

## 🔐 User Roles Explained

| Role | Permissions |
|------|------------|
| **admin** | Full access to everything |
| **editor** | Can edit products, pages, downloads (not users or settings) |
| **viewer** | Can only view data, no editing |

---

## ❓ Troubleshooting

### "Invalid credentials" on login
- Check email is exactly: `admin@example.com`
- Check password is exactly: `Admin@123456`
- Make sure "Auto confirm user" was checked

### "User not found" error
- Make sure the admin_profiles insert was successful
- Verify the User ID is correct (copy-paste from Supabase)
- Check there are no extra spaces in the UUID

### "Permission denied" error
- Make sure role is set to `'admin'` (not 'viewer' or 'editor')
- Verify the insert statement ran successfully

---

## 📝 SQL Scripts Reference

The SQL scripts are in `/scripts/` folder:
- `001_create_admin_schema.sql` - Creates all database tables
- `002_insert_initial_data.sql` - Adds sample products, pages, downloads
- `003_create_visitor_tracking.sql` - Sets up visitor analytics
- `004_insert_admin_user.sql` - Adds admin user (this file)

---

## ✅ Verification Checklist

- [ ] User created in Supabase Authentication
- [ ] User ID copied
- [ ] Admin profile inserted in database
- [ ] Can login at `/admin/login`
- [ ] Dashboard loads successfully
- [ ] All navigation items visible

