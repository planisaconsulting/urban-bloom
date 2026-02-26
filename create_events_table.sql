-- Create events table for Urban Bloom Ceramic Café
-- Run this in your Supabase SQL editor

CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  event_time TIME,
  end_date TIMESTAMPTZ,
  location TEXT DEFAULT 'Urban Bloom Ceramic Café',
  capacity INTEGER,
  price DECIMAL(10, 2),
  image_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id)
);

-- Create event_inquiries table for user inquiries
CREATE TABLE IF NOT EXISTS event_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  number_of_guests INTEGER,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_inquiries ENABLE ROW LEVEL SECURITY;

-- Policies for events (public read, admin write)
CREATE POLICY "Events are viewable by everyone" ON events
  FOR SELECT USING (is_active = true);

CREATE POLICY "Events can be created by authenticated users" ON events
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Events can be updated by authenticated users" ON events
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Policies for event_inquiries (public insert, admin read)
CREATE POLICY "Event inquiries can be created by everyone" ON event_inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Event inquiries are viewable by authenticated users" ON event_inquiries
  FOR SELECT USING (auth.role() = 'authenticated');

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE INDEX IF NOT EXISTS idx_events_active ON events(is_active);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(is_featured);
CREATE INDEX IF NOT EXISTS idx_event_inquiries_event_id ON event_inquiries(event_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to update updated_at
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_event_inquiries_updated_at BEFORE UPDATE ON event_inquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();



