# Step-by-Step Fix for "relation user_profiles does not exist" Error

## ⚠️ THE PROBLEM
You're trying to update `user_profiles` table, but it doesn't exist yet because the main schema hasn't been run.

## ✅ THE SOLUTION (Follow These Steps EXACTLY)

### STEP 1: Verify the Schema File is Ready
1. Open `supabase_schema.sql` in your editor
2. Make sure it's not empty (should be ~460 lines)
3. The file should start with:
   ```sql
   -- Urban Bloom Ceramic Café - Supabase Database Schema
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
   ```

### STEP 2: Run the Schema in Supabase
1. **Open Supabase Dashboard** in your browser
2. **Click on "SQL Editor"** in the left sidebar
3. **Click "New Query"** (or just use the editor)
4. **Open `supabase_schema.sql`** from your file system
5. **Select ALL** the contents (Ctrl+A or Cmd+A)
6. **Copy** it (Ctrl+C or Cmd+C)
7. **Paste** into the Supabase SQL Editor (Ctrl+V or Cmd+V)
8. **Click "RUN"** button (or press Ctrl+Enter / Cmd+Enter)
9. **Wait for success message** - should say "Success. No rows returned" or similar

### STEP 3: Verify Tables Were Created
Run this query in Supabase SQL Editor:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('user_profiles', 'tracked_items', 'feedback', 'newsletter_subscriptions', 'contact_submissions')
ORDER BY table_name;
```

**Expected Result:** Should return 5 rows:
- contact_submissions
- feedback
- newsletter_subscriptions
- tracked_items
- user_profiles

If you get fewer than 5 rows, something went wrong - check the error message in Supabase.

### STEP 4: Check user_profiles Specifically
```sql
SELECT EXISTS (
  SELECT FROM information_schema.tables 
  WHERE table_schema = 'public' 
  AND table_name = 'user_profiles'
) AS user_profiles_exists;
```

**Expected Result:** `TRUE`

If it's `FALSE`, go back to STEP 2.

### STEP 5: Create Admin User (AFTER tables exist)
1. In Supabase Dashboard, go to **Authentication** → **Users**
2. Click **"Add user"** → **"Create new user"**
3. Fill in:
   - Email: `admin@urban-bloom.co.za`
   - Password: `admin123`
   - **Check "Auto Confirm User"** ✅
4. Click **"Create user"**

### STEP 6: Set Admin Role
Now run this query:

```sql
-- Check if profile was auto-created
SELECT id, email, name, surname, role 
FROM user_profiles 
WHERE email = 'admin@urban-bloom.co.za';
```

**If you see a row with role = 'user':**
```sql
UPDATE user_profiles 
SET role = 'admin'
WHERE email = 'admin@urban-bloom.co.za';
```

**If you see NO rows:**
1. First get the UUID:
   ```sql
   SELECT id, email FROM auth.users WHERE email = 'admin@urban-bloom.co.za';
   ```
2. Then create profile manually (replace YOUR_UUID_HERE with the actual UUID):
   ```sql
   INSERT INTO user_profiles (id, email, name, surname, role)
   VALUES (
     'YOUR_UUID_HERE',  -- Replace with actual UUID from above
     'admin@urban-bloom.co.za',
     'Admin',
     'User',
     'admin'
   );
   ```

### STEP 7: Verify Admin Role
```sql
SELECT id, email, role 
FROM user_profiles 
WHERE role = 'admin';
```

**Expected Result:** Should return at least 1 row with `role = 'admin'`

## 🐛 Troubleshooting

### Error: "relation user_profiles does not exist"
**Cause:** You skipped STEP 2 (didn't run the schema)
**Fix:** Go back to STEP 2 and run `supabase_schema.sql`

### Error: "permission denied"
**Cause:** You're running queries from your app code instead of SQL Editor
**Fix:** Always run these queries in Supabase Dashboard → SQL Editor

### Error: "duplicate key value violates unique constraint"
**Cause:** Table or user already exists
**Fix:** That's okay - you can skip creating it, or drop and recreate if needed

### Tables created but trigger doesn't work
**Cause:** The trigger might not have been created
**Fix:** Check if trigger exists:
```sql
SELECT tgname FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```
If empty, re-run just the trigger section from the schema

## ✅ Success Checklist

Before proceeding, make sure:
- [ ] `supabase_schema.sql` has been run successfully
- [ ] At least 5 tables exist in the database
- [ ] `user_profiles` table exists (check query returns TRUE)
- [ ] Admin user created in Supabase Auth
- [ ] Profile exists in `user_profiles` table
- [ ] Profile has `role = 'admin'`

Once ALL checkboxes are checked, you're ready to use the admin account!




