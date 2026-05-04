CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create competitors table
CREATE TABLE competitors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  url TEXT NOT NULL,
  name TEXT NOT NULL,
  last_scraped_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create snapshots table
CREATE TABLE snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create changes table
CREATE TABLE changes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
  summary TEXT NOT NULL,
  detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE competitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE changes ENABLE ROW LEVEL SECURITY;

-- Competitors: Users can only see and manage their own competitors
CREATE POLICY "Users can manage their own competitors"
  ON competitors
  FOR ALL
  USING (auth.uid() = user_id);

-- Snapshots: Users can only see snapshots for their own competitors
CREATE POLICY "Users can view snapshots for their own competitors"
  ON snapshots
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM competitors
      WHERE competitors.id = snapshots.competitor_id
      AND competitors.user_id = auth.uid()
    )
  );

-- Changes: Users can only see changes for their own competitors
CREATE POLICY "Users can view changes for their own competitors"
  ON changes
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM competitors
      WHERE competitors.id = changes.competitor_id
      AND competitors.user_id = auth.uid()
    )
  );
