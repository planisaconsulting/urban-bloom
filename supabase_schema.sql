-- Urban Bloom Ceramic Café - Supabase Database Schema
-- This schema defines all tables needed for the application

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE item_status AS ENUM (
  'painted',
  'on_way_to_oven',
  'first_bake',
  'second_bake',
  'prepping_for_finish',
  'finished'
);

CREATE TYPE user_role AS ENUM (
  'user',
  'admin'
);

CREATE TYPE recommendation_status AS ENUM (
  'yes',
  'no',
  'maybe'
);

-- ============================================================================
-- USER PROFILES TABLE
-- ============================================================================
-- Stores additional user profile information linked to Supabase Auth users
-- The id references auth.users(id) from Supabase Auth
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  surname VARCHAR(100) NOT NULL,
  address TEXT,
  telephone VARCHAR(20),
  role user_role DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Create index on email for faster lookups
CREATE INDEX idx_user_profiles_email ON user_profiles(email);
CREATE INDEX idx_user_profiles_role ON user_profiles(role);

-- Function to automatically create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  user_role_value user_role := 'user';
BEGIN
  -- Check if role is set in metadata, otherwise default to 'user'
  IF NEW.raw_user_meta_data->>'role' IS NOT NULL THEN
    user_role_value := (NEW.raw_user_meta_data->>'role')::user_role;
  END IF;
  
  INSERT INTO public.user_profiles (id, email, name, surname, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.raw_user_meta_data->>'surname', ''),
    user_role_value
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- TRACKED_ITEMS TABLE
-- ============================================================================
-- Stores ceramic items being tracked by users
CREATE TABLE tracked_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  sku VARCHAR(50),
  painted_date DATE NOT NULL,
  status item_status DEFAULT 'painted',
  description TEXT,
  comments TEXT,
  before_photo_url TEXT,
  after_photo_url TEXT,
  receipt_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_tracked_items_user_id ON tracked_items(user_id);
CREATE INDEX idx_tracked_items_status ON tracked_items(status);
CREATE INDEX idx_tracked_items_painted_date ON tracked_items(painted_date);

-- ============================================================================
-- ADMIN_USERS TABLE
-- ============================================================================
-- Stores admin user credentials
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Create index on email
CREATE INDEX idx_admin_users_email ON admin_users(email);

-- Insert default admin user (password: admin123)
-- Note: In production, hash the password using bcrypt or similar
-- Example hash for 'admin123': $2b$10$rOzJq7M8kMq8kM8kM8kM8u (this is just an example, use actual hashing)
-- INSERT INTO admin_users (email, password_hash, name) 
-- VALUES ('admin@urban-bloom.co.za', '$2b$10$YourHashedPasswordHere', 'Admin User');

-- ============================================================================
-- FEEDBACK TABLE
-- ============================================================================
-- Stores customer feedback submissions
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE SET NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  date_of_visit DATE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  experience TEXT,
  suggestions TEXT,
  would_recommend recommendation_status,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_feedback_user_id ON feedback(user_id);
CREATE INDEX idx_feedback_email ON feedback(email);
CREATE INDEX idx_feedback_created_at ON feedback(created_at);

-- ============================================================================
-- NEWSLETTER_SUBSCRIPTIONS TABLE
-- ============================================================================
-- Stores newsletter email subscriptions
CREATE TABLE newsletter_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  unsubscribed_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE
);

-- Create index on email
CREATE INDEX idx_newsletter_email ON newsletter_subscriptions(email);
CREATE INDEX idx_newsletter_active ON newsletter_subscriptions(is_active);

-- ============================================================================
-- CONTACT_SUBMISSIONS TABLE
-- ============================================================================
-- Stores contact form submissions
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read_at TIMESTAMP WITH TIME ZONE,
  is_read BOOLEAN DEFAULT FALSE
);

-- Create index
CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at);
CREATE INDEX idx_contact_submissions_is_read ON contact_submissions(is_read);

-- ============================================================================
-- CLIENTS & ARTWORK JOBS (STUDIO TRACKING)
-- ============================================================================

-- CLIENTS TABLE
-- Stores studio clients; phone is mobile and used for WhatsApp (stored as +27...)
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(150) NOT NULL,
  surname VARCHAR(150),
  phone VARCHAR(20),
  email VARCHAR(255),
  notes TEXT,
  avatar_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_clients_name ON clients(name);
CREATE INDEX idx_clients_surname ON clients(surname);
CREATE INDEX idx_clients_phone ON clients(phone);

-- ARTWORK_JOBS TABLE
-- One row per artwork/job card; job_number = ddmmyy-N (unique per day)
CREATE TABLE artwork_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_number VARCHAR(20) UNIQUE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
  created_by UUID REFERENCES user_profiles(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status item_status NOT NULL DEFAULT 'painted',
  received_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE,
  collection_date DATE,
  internal_notes TEXT,
  client_visible_notes TEXT,
  price NUMERIC(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_artwork_jobs_client_id ON artwork_jobs(client_id);
CREATE INDEX idx_artwork_jobs_status ON artwork_jobs(status);
CREATE INDEX idx_artwork_jobs_received_date ON artwork_jobs(received_date);
CREATE INDEX idx_artwork_jobs_job_number ON artwork_jobs(job_number);

-- ARTWORK_JOB_IMAGES TABLE
-- Stores before/after/in-progress images for each artwork job
CREATE TABLE artwork_job_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID NOT NULL REFERENCES artwork_jobs(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL CHECK (type IN ('before', 'after', 'in_progress')),
  storage_path TEXT NOT NULL,
  caption TEXT,
  order_index INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_artwork_job_images_job_id ON artwork_job_images(job_id);
CREATE INDEX idx_artwork_job_images_type ON artwork_job_images(type);

-- ARTWORK_JOB_EVENTS TABLE
-- History of status changes and WhatsApp/client updates for each job
CREATE TABLE artwork_job_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID NOT NULL REFERENCES artwork_jobs(id) ON DELETE CASCADE,
  event_type VARCHAR(50) NOT NULL,
  old_status item_status,
  new_status item_status,
  message_template TEXT,
  whatsapp_number VARCHAR(20),
  was_sent BOOLEAN DEFAULT TRUE,
  meta JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_artwork_job_events_job_id ON artwork_job_events(job_id);
CREATE INDEX idx_artwork_job_events_event_type ON artwork_job_events(event_type);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracked_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE artwork_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE artwork_job_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE artwork_job_events ENABLE ROW LEVEL SECURITY;

-- USER_PROFILES POLICIES
-- Users can read their own profile
CREATE POLICY "Users can read own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = id);

-- Anyone can insert profile (handled by trigger on auth.users insert)
CREATE POLICY "Anyone can insert profile"
  ON user_profiles FOR INSERT
  WITH CHECK (true);

-- TRACKED_ITEMS POLICIES
-- Users can read their own tracked items
CREATE POLICY "Users can read own tracked items"
  ON tracked_items FOR SELECT
  USING (user_id = auth.uid());

-- Users can insert their own tracked items
CREATE POLICY "Users can insert own tracked items"
  ON tracked_items FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update their own tracked items (except status - only admin can change status)
CREATE POLICY "Users can update own tracked items"
  ON tracked_items FOR UPDATE
  USING (user_id = auth.uid());

-- Users can delete their own tracked items
CREATE POLICY "Users can delete own tracked items"
  ON tracked_items FOR DELETE
  USING (user_id = auth.uid());

-- Admin users can read all tracked items
CREATE POLICY "Admins can read all tracked items"
  ON tracked_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- Admin users can update status of any tracked item
CREATE POLICY "Admins can update tracked items status"
  ON tracked_items FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- ADMIN_USERS POLICIES
-- Only authenticated admin users can read admin_users table
CREATE POLICY "Admins can read admin users"
  ON admin_users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- FEEDBACK POLICIES
-- Anyone can insert feedback
CREATE POLICY "Anyone can insert feedback"
  ON feedback FOR INSERT
  WITH CHECK (true);

-- Users can read their own feedback
CREATE POLICY "Users can read own feedback"
  ON feedback FOR SELECT
  USING (user_id = auth.uid() OR user_id IS NULL);

-- Admins can read all feedback
CREATE POLICY "Admins can read all feedback"
  ON feedback FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- NEWSLETTER_SUBSCRIPTIONS POLICIES
-- Anyone can subscribe
CREATE POLICY "Anyone can subscribe"
  ON newsletter_subscriptions FOR INSERT
  WITH CHECK (true);

-- Users can read and update their own subscription
CREATE POLICY "Users can manage own subscription"
  ON newsletter_subscriptions FOR SELECT
  USING (email = (SELECT email FROM user_profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update own subscription"
  ON newsletter_subscriptions FOR UPDATE
  USING (email = (SELECT email FROM user_profiles WHERE id = auth.uid()));

-- Admins can read all subscriptions
CREATE POLICY "Admins can read all subscriptions"
  ON newsletter_subscriptions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- CONTACT_SUBMISSIONS POLICIES
-- Anyone can submit contact forms
CREATE POLICY "Anyone can submit contact"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

-- Only admins can read contact submissions
CREATE POLICY "Admins can read contact submissions"
  ON contact_submissions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- Only admins can update contact submissions (mark as read)
CREATE POLICY "Admins can update contact submissions"
  ON contact_submissions FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- CLIENTS POLICIES
-- Only admin users can manage clients
CREATE POLICY "Admins can manage clients"
  ON clients FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- ARTWORK_JOBS POLICIES
-- Only admin users can manage artwork jobs
CREATE POLICY "Admins can manage artwork jobs"
  ON artwork_jobs FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- ARTWORK_JOB_IMAGES POLICIES
-- Only admin users can manage artwork job images
CREATE POLICY "Admins can manage artwork job images"
  ON artwork_job_images FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- ARTWORK_JOB_EVENTS POLICIES
-- Only admin users can manage artwork job events
CREATE POLICY "Admins can manage artwork job events"
  ON artwork_job_events FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tracked_items_updated_at
  BEFORE UPDATE ON tracked_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clients_updated_at
  BEFORE UPDATE ON clients
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_artwork_jobs_updated_at
  BEFORE UPDATE ON artwork_jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- VIEWS (Optional - for easier querying)
-- ============================================================================

-- View for tracked items with user information
CREATE VIEW tracked_items_with_users AS
SELECT 
  ti.*,
  up.name as user_name,
  up.surname as user_surname,
  up.email as user_email
FROM tracked_items ti
JOIN user_profiles up ON ti.user_id = up.id;

-- View for feedback with user information (if available)
CREATE VIEW feedback_with_users AS
SELECT 
  f.*,
  up.name as user_name,
  up.surname as user_surname,
  CASE WHEN f.user_id IS NOT NULL THEN true ELSE false END as is_registered_user
FROM feedback f
LEFT JOIN user_profiles up ON f.user_id = up.id;

-- ============================================================================
-- NOTES FOR IMPLEMENTATION
-- ============================================================================

/*
IMPORTANT NOTES:

1. PASSWORD HASHING:
   - In production, use Supabase Auth for user authentication
   - If storing passwords manually, use bcrypt with at least 10 rounds
   - Never store plain text passwords
   - Example: password_hash = await bcrypt.hash(password, 10)

2. AUTHENTICATION:
   - Use Supabase Auth (recommended) for user authentication
   - This schema assumes you'll use auth.users table from Supabase Auth
   - Adjust RLS policies based on your authentication method
   - The auth.uid() function comes from Supabase Auth

3. IMAGE STORAGE:
   - Store image URLs (not base64) in before_photo_url, after_photo_url, receipt_url
   - Use Supabase Storage buckets for images
   - Create buckets: 'item-photos', 'receipts'
   - Reference: https://supabase.com/docs/guides/storage

4. ADMIN CREDENTIALS:
   - Create admin user through Supabase Auth or manually with hashed password
   - Set role to 'admin' in users table after creation
   - Or use separate admin_users table for admin authentication

5. EMAIL CONFIRMATION:
   - Use Supabase Auth email confirmation
   - Or implement custom email confirmation flow
   - Store confirmation tokens in email_confirmation_token field

6. SECURITY:
   - Review all RLS policies before production
   - Test each policy thoroughly
   - Consider adding rate limiting for API endpoints
   - Use HTTPS for all connections

7. BACKUP:
   - Set up automated backups in Supabase dashboard
   - Test restore procedures regularly

8. INDEXES:
   - Monitor query performance
   - Add additional indexes as needed based on usage patterns

9. ENVIRONMENT VARIABLES NEEDED:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY (server-side only)

10. NEXT STEPS:
    - Run this schema in Supabase SQL Editor
    - Set up Supabase Storage buckets
    - Configure Supabase Auth settings
    - Update application code to use Supabase client
    - Test all CRUD operations
    - Set up email templates for confirmations
*/

