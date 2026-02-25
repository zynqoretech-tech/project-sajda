-- STEP 1: First create the user in Supabase Authentication
-- Go to Supabase Dashboard → Authentication → Users → Add user
-- Email: admin@example.com
-- Password: Admin@123456
-- Check "Auto confirm user"
-- Then copy the USER_ID and paste it below

-- STEP 2: Insert the admin profile
-- Replace 'YOUR_USER_ID_HERE' with the actual UUID from Step 1
INSERT INTO admin_profiles (id, role, full_name)
VALUES (
  'YOUR_USER_ID_HERE',
  'admin',
  'Admin User'
);

-- Example (if your user ID is: 8a9f3c2e-1d4b-4f2a-8c7e-9a5b6c3d2e1f):
-- INSERT INTO admin_profiles (id, role, full_name)
-- VALUES (
--   '8a9f3c2e-1d4b-4f2a-8c7e-9a5b6c3d2e1f',
--   'admin',
--   'Admin User'
-- );
