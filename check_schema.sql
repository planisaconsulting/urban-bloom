-- Quick Check Script - Run this FIRST to verify tables exist
-- If any of these queries fail, you need to run supabase_schema.sql first!

-- Check 1: Verify user_profiles table exists
SELECT EXISTS (
  SELECT FROM information_schema.tables 
  WHERE table_schema = 'public' 
  AND table_name = 'user_profiles'
) AS user_profiles_exists;

-- Check 2: List all tables (should show: user_profiles, tracked_items, feedback, etc.)
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check 3: Verify enum types exist
SELECT typname 
FROM pg_type 
WHERE typtype = 'e'
  AND typname IN ('item_status', 'user_role', 'recommendation_status');

-- Check 4: Check if trigger exists
SELECT tgname AS trigger_name, tgrelid::regclass AS table_name
FROM pg_trigger 
WHERE tgname = 'on_auth_user_created';

-- ============================================================================
-- INTERPRETATION:
-- ============================================================================
-- If user_profiles_exists = FALSE, run supabase_schema.sql first!
-- If you see fewer than 5 tables, run supabase_schema.sql first!
-- If enums are missing, run supabase_schema.sql first!
-- If trigger is missing, run supabase_schema.sql first!




