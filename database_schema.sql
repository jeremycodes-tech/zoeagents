-- 1. CLIENTS TABLE (The core CRM data)
CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  policy_type TEXT, -- e.g., 'Auto + Life Bundle'
  status TEXT DEFAULT 'Secure', -- 'Secure', 'At Risk'
  premium DECIMAL(12, 2) DEFAULT 0.00,
  next_action TEXT, -- e.g., 'Urgent Retention Call'
  risk_score INT DEFAULT 0,
  agent_id UUID REFERENCES auth.users(id) -- Multi-tenant support
);

-- 2. SERVICE OPERATIONS (The Active Intelligence Queue)
CREATE TABLE service_operations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  operation_name TEXT NOT NULL, -- e.g., 'Alice Thompson Service'
  operation_type TEXT, -- e.g., 'Auto'
  status TEXT NOT NULL, -- e.g., 'Missing Signature'
  priority TEXT DEFAULT 'Medium', -- 'Critical', 'High', 'Medium', 'Low'
  deadline TEXT, -- e.g., '3h', 'Tomorrow'
  agent_id UUID REFERENCES auth.users(id)
);

-- 3. PORTFOLIO SNAPSHOTS (For the Bar Charts)
CREATE TABLE portfolio_snapshots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month TEXT NOT NULL, -- 'Jan', 'Feb', etc.
  health_score INT NOT NULL, -- 0-100
  growth_rate DECIMAL(5, 2),
  agent_id UUID REFERENCES auth.users(id)
);

-- 4. INTELLIGENCE INSIGHTS (The Feed)
CREATE TABLE intelligence_insights (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  impact_type TEXT NOT NULL, -- 'Positive', 'Urgent', 'Opportunity'
  insight_text TEXT NOT NULL,
  type TEXT DEFAULT 'system', -- 'urgent', 'system', 'success'
  is_read BOOLEAN DEFAULT false,
  agent_id UUID REFERENCES auth.users(id)
);

-- 5. SEED DATA (OPTIONAL: RUN THESE TO POPULATE INITIAL INTELLIGENCE)
-- INSERT INTO clients (full_name, email, policy_type, status, premium, next_action)
-- VALUES ('Alice Thompson', 'alice@example.com', 'Auto + Life Bundle', 'At Risk', 1200, 'Urgent Retention Call');

-- ENABLE RLS (Row Level Security)
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_operations ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligence_insights ENABLE ROW LEVEL SECURITY;

-- SIMPLE POLICIES (Users can see their own data)
CREATE POLICY "Agents can manage their own clients" ON clients FOR ALL USING (auth.uid() = agent_id);
CREATE POLICY "Agents can manage their own operations" ON service_operations FOR ALL USING (auth.uid() = agent_id);
CREATE POLICY "Agents can manage their own snapshots" ON portfolio_snapshots FOR ALL USING (auth.uid() = agent_id);
CREATE POLICY "Agents can manage their own insights" ON intelligence_insights FOR ALL USING (auth.uid() = agent_id);
