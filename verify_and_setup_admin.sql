-- Step 1: Verify Tables Were Created
-- Run this query to confirm all tables exist

SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN (
    'user_profiles', 
    'tracked_items', 
    'feedback', 
    'newsletter_subscriptions', 
    'contact_submissions',
    'admin_users'
  )
ORDER BY table_name;

-- Expected: Should return 6 rows with all table names
-- If you see all tables listed, continue to Step 2

-- ============================================================================
-- Step 2: Verify user_profiles Table Structure
-- ============================================================================

SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'user_profiles'
ORDER BY ordinal_position;

-- Should show: id, email, name, surname, address, telephone, role, created_at, updated_at, last_login

-- ============================================================================
-- Step 3: Check if Admin User Exists in Auth
-- ============================================================================

SELECT id, email, created_at 
FROM auth.users 
WHERE email = 'admin@urban-bloom.co.za';

-- If this returns a row, the admin user exists in Supabase Auth
-- If it returns no rows, you need to create the admin user first (Step 4)

-- ============================================================================
-- Step 4: Create Admin User in Supabase Auth (via Dashboard)
-- ============================================================================
-- GO TO: Authentication → Users → Add user → Create new user
-- Email: admin@urban-bloom.co.za
-- Password: admin123
-- Check "Auto Confirm User" ✅
-- Click "Create user"
-- THEN come back and run Step 5

-- ============================================================================
-- Step 5: Check if Profile Was Auto-Created
-- ============================================================================

SELECT id, email, name, surname, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';

-- If you see a row with role = 'user', run Step 6 to update to 'admin'
-- If you see no rows, run Step 7 to create manually
-- If you see role = 'admin', you're done! ✅

-- ============================================================================
-- Step 6: Update Role to Admin (if profile exists)
-- ============================================================================

UPDATE user_profiles 
SET role = 'admin'
WHERE email = 'admin@urban-bloom.co.za';

-- Verify it worked:
SELECT id, email, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';
-- Should show role = 'admin'

-- ============================================================================
-- Step 7: Manual Profile Creation (if profile doesn't exist)
-- ============================================================================
-- First, get the UUID from auth.users:
-- SELECT id FROM auth.users WHERE email = 'admin@urban-bloom.co.za';
-- Then replace 'YOUR_UUID_HERE' with that UUID:

INSERT INTO user_profiles (id, email, name, surname, role)
VALUES (
  'YOUR_UUID_HERE',  -- Replace with actual UUID from auth.users
  'admin@urban-bloom.co.za',
  'Admin',
  'User',
  'admin'
);

-- Verify:
SELECT id, email, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';

-- ============================================================================
-- Step 8: Final Verification - Test Admin Query
-- ============================================================================

SELECT id, email, name, surname, role, created_at
FROM user_profiles
WHERE role = 'admin';

-- Should return at least 1 row with role = 'admin'
-- If this works, you're all set! ✅




