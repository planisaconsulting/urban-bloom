-- Diagnostic Queries - Run these to see what's happening

-- Check 1: See ALL tables in the public schema
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check 2: Check if user_profiles specifically exists
SELECT EXISTS (
  SELECT FROM information_schema.tables 
  WHERE table_schema = 'public' 
  AND table_name = 'user_profiles'
) AS user_profiles_exists;

-- Check 3: Check if enum types were created
SELECT typname 
FROM pg_type 
WHERE typtype = 'e'
ORDER BY typname;

-- Check 4: Check for any errors in recent queries
-- (This won't show errors, but check the Supabase SQL Editor history)

-- Check 5: Verify you're in the right database
SELECT current_database();

-- ============================================================================
-- INTERPRETATION:
-- ============================================================================
-- If Check 1 shows NO tables or very few tables, the schema didn't run properly
-- If Check 2 returns FALSE, user_profiles table doesn't exist
-- If Check 3 shows no enums, the schema didn't run properly
-- 
-- SOLUTION: Re-run supabase_schema.sql, but this time:
-- 1. Check for any error messages (red text)
-- 2. Run it section by section if needed
-- 3. Make sure you're in the correct Supabase project




