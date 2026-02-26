# Quick Setup Guide - Urban Bloom Supabase

## ⚠️ IMPORTANT: Follow These Steps in Order!

### Step 1: Run the Main Schema FIRST
1. Open Supabase Dashboard
2. Go to **SQL Editor**
3. Open the file `supabase_schema.sql`
4. Copy ALL the contents
5. Paste into SQL Editor
6. Click **Run** (or press Ctrl+Enter)
7. ✅ Wait for "Success" message

**This creates all tables including `user_profiles`**

### Step 2: Verify Tables Were Created
Run this query in SQL Editor:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('user_profiles', 'tracked_items', 'feedback', 'newsletter_subscriptions', 'contact_submissions')
ORDER BY table_name;
```

**Should return 5 rows with the table names**

### Step 3: Create Admin User in Supabase Auth
1. Go to **Authentication** → **Users** in Supabase Dashboard
2. Click **Add user** → **Create new user**
3. Fill in:
   - Email: `admin@urban-bloom.co.za`
   - Password: `admin123`
   - **Check "Auto Confirm User"** ✅
4. Click **Create user**

### Step 4: Check if Profile Was Auto-Created
Run this query:

```sql
SELECT id, email, name, surname, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';
```

**If you see a row with role = 'user'**, continue to Step 5.
**If you see NO rows**, go to Step 6 (Manual Profile Creation).
**If you see a row with role = 'admin'**, you're done! ✅

### Step 5: Update Role to Admin (If profile exists)
```sql
UPDATE user_profiles 
SET role = 'admin'
WHERE email = 'admin@urban-bloom.co.za';
```

Then verify:
```sql
SELECT id, email, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';
-- Should show role = 'admin'
```

### Step 6: Manual Profile Creation (If profile doesn't exist)

First, get the UUID from auth.users:
```sql
SELECT id, email 
FROM auth.users 
WHERE email = 'admin@urban-bloom.co.za';
```

Copy the UUID (it's a long string), then run:
```sql
-- Replace 'YOUR_UUID_HERE' with the actual UUID from above
INSERT INTO user_profiles (id, email, name, surname, role)
VALUES (
  'YOUR_UUID_HERE',  -- Paste the UUID here
  'admin@urban-bloom.co.za',
  'Admin',
  'User',
  'admin'
);
```

Verify it worked:
```sql
SELECT id, email, name, surname, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';
-- Should show role = 'admin'
```

### Step 7: Test Admin Query
```sql
SELECT id, email, role 
FROM user_profiles 
WHERE role = 'admin';
```

**This should return at least one row with the admin user.**

## Troubleshooting

### Error: "relation user_profiles does not exist"
**Solution:** You haven't run `supabase_schema.sql` yet. Go back to Step 1.

### Error: "permission denied for schema auth"
**Solution:** Make sure you're running queries in the Supabase SQL Editor, not from your application code.

### Profile exists but role is still 'user'
**Solution:** Run the UPDATE query from Step 5.

### No profile created after user signup
**Solution:** 
1. Check if the trigger exists:
   ```sql
   SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
   ```
2. If trigger doesn't exist, re-run the schema creation section that creates the trigger
3. Or manually create the profile using Step 6

## Final Verification Checklist

- [ ] Schema `supabase_schema.sql` has been run successfully
- [ ] All tables exist (verified with query in Step 2)
- [ ] Admin user created in Supabase Auth
- [ ] Profile exists in `user_profiles` table
- [ ] Profile has `role = 'admin'`
- [ ] Test query returns admin user

Once all checks are complete, you're ready to use the admin account!




