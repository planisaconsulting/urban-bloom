-- Check Admin User Setup - Run these queries to diagnose

-- Step 1: Check if admin user exists in Supabase Auth
SELECT id, email, email_confirmed_at, created_at
FROM auth.users 
WHERE email = 'admin@urban-bloom.co.za';

-- If this returns NO rows: Admin user doesn't exist in Auth yet - CREATE IT FIRST
-- If this returns a row: Admin user exists, continue to Step 2

-- Step 2: Check if profile exists in user_profiles
SELECT id, email, name, surname, role, created_at
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';

-- If NO rows: Profile doesn't exist - needs to be created manually
-- If role = 'user': Need to update to 'admin'
-- If role = 'admin': Setup is correct, but login might be using wrong method

-- Step 3: Verify admin role query works
SELECT id, email, role 
FROM user_profiles 
WHERE role = 'admin';

-- Should return at least 1 row with role = 'admin'

-- Step 4: If admin user doesn't exist in auth.users, you need to create it:
-- GO TO: Supabase Dashboard → Authentication → Users → Add user
-- Email: admin@urban-bloom.co.za
-- Password: admin123
-- Check "Auto Confirm User" ✅
-- Click "Create user"

-- Step 5: After creating admin user in Auth, check if profile was auto-created
SELECT id, email, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';

-- If profile exists but role = 'user', run:
-- UPDATE user_profiles SET role = 'admin' WHERE email = 'admin@urban-bloom.co.za';

-- If profile doesn't exist, get UUID and create it:
-- SELECT id FROM auth.users WHERE email = 'admin@urban-bloom.co.za';
-- Then INSERT INTO user_profiles (id, email, name, surname, role) VALUES ('UUID', 'admin@urban-bloom.co.za', 'Admin', 'User', 'admin');




