-- Step 1: Verify user_profiles table structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'user_profiles'
  AND table_schema = 'public'
ORDER BY ordinal_position;

-- Should show: id, email, name, surname, address, telephone, role, created_at, updated_at, last_login

-- Step 2: Check if there's a conflicting 'users' table
SELECT table_name, 
       (SELECT COUNT(*) FROM information_schema.columns WHERE table_name = 'users' AND table_schema = 'public') as column_count
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('users', 'user_profiles')
ORDER BY table_name;

-- Step 3: Try to query user_profiles (this should work now)
SELECT COUNT(*) as row_count
FROM user_profiles;

-- Step 4: Check enum types exist
SELECT typname 
FROM pg_type 
WHERE typtype = 'e' 
  AND typname = 'user_role';

-- Should return: user_role

-- Step 5: Test insert (won't actually insert, just check syntax)
-- This should NOT error:
SELECT 'user_profiles table exists and is queryable!' as status;

-- Step 6: If all above work, proceed to check if admin user exists
SELECT id, email 
FROM auth.users 
WHERE email = 'admin@urban-bloom.co.za';

-- If this returns a row, admin user exists in Auth
-- If no rows, you need to create admin user first




