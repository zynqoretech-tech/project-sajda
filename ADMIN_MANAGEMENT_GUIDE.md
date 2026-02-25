# Admin Management System Documentation

## Overview

The Admin Management System allows Super Administrators to create, read, update, and delete admin users with full control over their roles and passwords.

## Features

### 1. **Create Admin Users**
- Add new admin users with email and password
- Set admin roles: Administrator, Editor, or Viewer
- Automatic user creation in Supabase Auth

### 2. **Manage Admin Users**
- View all admin users in a table
- Edit admin names and roles
- Delete admin accounts
- Reset admin passwords

### 3. **Role-Based Access Control**
- **Administrator**: Full access to all features
- **Editor**: Can manage content (products, pages, downloads)
- **Viewer**: Read-only access to analytics and reports

### 4. **Security Features**
- Password reset functionality
- Admin-only access control
- Encrypted password storage in Supabase

---

## How to Use

### Access Admin Management

1. Login to Admin Panel: `/admin/login`
2. Navigate to **"Admin Users"** in the sidebar
3. You'll see all current admin users listed

### Add a New Admin

1. Click **"Add New Admin"** button
2. Fill in the form:
   - **Full Name**: Name of the admin
   - **Email**: Email for login
   - **Password**: Initial password
   - **Role**: Select admin role
3. Click **"Save"**
4. New admin can login with their email and password

### Edit an Admin

1. Click the **Edit** (pencil) icon on any admin row
2. Update the name or role
3. Click **"Save"**

### Reset Admin Password

1. Click the **Key** icon on any admin row
2. Enter new password
3. Click **Confirm** (✓)
4. Password is updated immediately

### Delete an Admin

1. Click the **Delete** (trash) icon
2. Confirm the deletion
3. Admin account is removed

---

## API Endpoints

### GET /api/admin/users
Fetch all admin users

**Headers**: Requires authentication

**Response**:
```json
[
  {
    "id": "uuid",
    "full_name": "John Doe",
    "role": "admin",
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

### POST /api/admin/users
Create new admin user

**Headers**: Requires authentication & admin role

**Body**:
```json
{
  "email": "admin@example.com",
  "password": "SecurePassword123",
  "fullName": "John Doe",
  "role": "admin"
}
```

### PUT /api/admin/users
Update admin user

**Headers**: Requires authentication & admin role

**Body**:
```json
{
  "userId": "uuid",
  "fullName": "Jane Doe",
  "role": "editor"
}
```

### DELETE /api/admin/users
Delete admin user

**Headers**: Requires authentication & admin role

**Body**:
```json
{
  "userId": "uuid"
}
```

### POST /api/admin/reset-password
Reset admin password

**Headers**: Requires authentication & admin role

**Body**:
```json
{
  "userId": "uuid",
  "newPassword": "NewSecurePassword123"
}
```

---

## Database Schema

### admin_profiles table

```sql
CREATE TABLE admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  role TEXT NOT NULL CHECK (role IN ('admin', 'editor', 'viewer')),
  full_name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Columns**:
- `id`: User ID from Supabase Auth
- `role`: User role (admin/editor/viewer)
- `full_name`: Display name
- `created_at`: Creation timestamp

---

## Default Admin Account

The first admin user is created during setup:

- **Email**: `admin@example.com`
- **Password**: `Admin@123456`
- **Role**: Administrator

Change this password immediately after first login.

---

## Security Best Practices

1. **Change Default Password**: Update the default admin password immediately
2. **Strong Passwords**: Use complex passwords with uppercase, numbers, and symbols
3. **Limited Admins**: Keep the number of admin accounts minimal
4. **Regular Audits**: Review admin users regularly
5. **Activity Logging**: Check activity logs for suspicious actions

---

## Troubleshooting

### Cannot Create Admin
- Ensure you're logged in as an Administrator
- Check if email already exists
- Verify all required fields are filled

### Cannot Delete Admin
- Cannot delete your own account
- Verify admin exists in the system
- Check authentication status

### Password Reset Not Working
- Ensure new password meets requirements
- Check admin account still exists
- Verify you have administrator role

---

## Languages Supported

The Admin Management interface is available in:
- **English** 🇺🇸
- **Arabic** 🇸🇦

Switch languages using the button in the top-right corner.
