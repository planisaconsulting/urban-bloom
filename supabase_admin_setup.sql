-- Urban Bloom - Admin User Setup Script
-- ⚠️ CRITICAL: Run supabase_schema.sql FIRST to create all tables!
-- If you get "relation user_profiles does not exist", STOP and run supabase_schema.sql first!

-- QUICK CHECK: Run this first to verify tables exist:
-- SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'user_profiles');
-- If it returns FALSE, you MUST run supabase_schema.sql first!

-- ============================================================================
-- PROPER SETUP ORDER:
-- ============================================================================
-- 1. ✅ Run supabase_schema.sql (creates all tables including user_profiles)
-- 2. ✅ Verify tables exist using check_schema.sql
-- 3. ✅ Create admin user in Supabase Auth (Authentication → Users)
-- 4. ✅ THEN run this script to set admin role
-- ============================================================================

-- Step 1: Make sure you've run supabase_schema.sql first!
-- If you get "relation user_profiles does not exist", STOP and run supabase_schema.sql first.

-- Step 2: Create admin user in Supabase Auth (via Dashboard or API)
-- Email: admin@urban-bloom.co.za
-- Password: admin123
-- Dashboard: Authentication → Users → Add user → Create new user

-- Step 3: After user is created, the trigger should automatically create a profile
-- But if it doesn't, or if you need to set the role manually, continue below

-- Step 4: Verify the profile was created (should be automatic)
SELECT id, email, name, surname, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';

-- Step 5: If profile exists but role is 'user', update it to 'admin'
-- If the profile doesn't exist, see Step 6

-- Option A: If profile already exists (created by trigger)
UPDATE user_profiles 
SET role = 'admin'
WHERE email = 'admin@urban-bloom.co.za';

-- Option B: If profile doesn't exist yet, create it manually
-- Replace 'USER_UUID_HERE' with the UUID from auth.users
INSERT INTO user_profiles (id, email, name, surname, role)
VALUES (
  'USER_UUID_HERE',  -- Replace with actual UUID from auth.users
  'admin@urban-bloom.co.za',
  'Admin',
  'User',
  'admin'
)
ON CONFLICT (id) DO UPDATE 
SET role = 'admin';

-- Step 4: Verify admin role was set
SELECT id, email, name, surname, role, created_at
FROM user_profiles
WHERE email = 'admin@urban-bloom.co.za';

-- Step 5: Test admin access (this query should return the admin user)
SELECT * FROM user_profiles
WHERE role = 'admin';

-- Alternative: Set role via Supabase Auth user metadata
-- This approach stores role in auth.users metadata
UPDATE auth.users
SET raw_user_meta_data = jsonb_build_object('role', 'admin')
WHERE email = 'admin@urban-bloom.co.za';

-- Then sync it to user_profiles
UPDATE user_profiles
SET role = (SELECT raw_user_meta_data->>'role' FROM auth.users WHERE id = user_profiles.id)::user_role
WHERE id = (SELECT id FROM auth.users WHERE email = 'admin@urban-bloom.co.za');

