import { supabase } from './supabase';

export const dataService = {
  getDashboardStats: async () => {
    try {
      const [
        { count: activePortfolio },
        { data: clientsData },
        { count: churnRisk },
        { data: snapshots },
        { data: queue },
        { data: insights }
      ] = await Promise.all([
        supabase.from('clients').select('*', { count: 'exact', head: true }),
        supabase.from('clients').select('premium'),
        supabase.from('clients').select('*', { count: 'exact', head: true }).eq('status', 'At Risk'),
        supabase.from('portfolio_snapshots').select('*').order('month', { ascending: true }),
        supabase.from('service_operations').select('*').limit(5),
        supabase.from('intelligence_insights').select('*').limit(3)
      ]);

      const protectedValue = (clientsData || []).reduce((acc, c) => acc + (Number(c.premium) || 0), 0);

      return {
        activePortfolio: activePortfolio || 0,
        protectedValue: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(protectedValue),
        churnRisk: churnRisk || 0,
        retentionRate: "98.2%", 
        newBusiness: "$420k", 
        productionGoal: "$1.2M",
        portfolioHealth: snapshots && snapshots.length > 0 ? snapshots.map(s => ({
          month: s.month,
          health: s.health_score,
          growth: s.growth_rate
        })) : [
          { month: 'Jan', health: 90, growth: 0 },
          { month: 'Feb', health: 90, growth: 0 }
        ],
        serviceQueue: (queue || []).map(q => ({
          id: q.id,
          client: q.operation_name,
          type: q.operation_type,
          status: q.status,
          priority: q.priority,
          deadline: q.deadline
        })),
        intelligenceBrief: (insights || []).map(i => ({
          id: i.id,
          impact: i.impact_type,
          text: i.insight_text
        }))
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return null;
    }
  },

  listClients: async (params?: { search?: string; status?: string; userId?: string }) => {
    try {
      let finalId = params?.userId;
      if (!finalId) {
        const { data: { user } } = await supabase.auth.getUser();
        finalId = user?.id;
      }

      let query = supabase.from('clients').select('*');
      
      if (finalId) {
        query = query.eq('agent_id', finalId);
      }

      if (params?.search) {
        query = query.ilike('full_name', `%${params.search}%`);
      }

      if (params?.status && params.status !== 'all') {
        query = query.eq('status', params.status);
      }

      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;

      return (data || []).map(c => ({
        id: c.id,
        name: c.full_name,
        email: c.email,
        policy: c.policy_type,
        status: c.status,
        premium: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(c.premium),
        phone: c.phone,
        nextAction: c.next_action,
        created_at: c.created_at
      }));
    } catch (error) {
      console.error('Error listing clients:', error);
      return [];
    }
  },

  getClient: async (id: string) => {
    const { data, error } = await supabase.from('clients').select('*').eq('id', id).single();
    if (error) return null;
    return {
      ...data,
      name: data.full_name,
      policy: data.policy_type,
      premium: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(data.premium)
    };
  },

  createClient: async (data: { fullName: string; email: string; phone: string; insuranceType: string; premium: string | number; status?: string; agent_id?: string }) => {
    const { data: result, error } = await supabase.from('clients').insert([{
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      policy_type: data.insuranceType,
      premium: parseFloat(String(data.premium)) || 0,
      status: data.status || 'Secure',
      next_action: 'Initial Record Setup',
      agent_id: data.agent_id
    }]).select();
    if (error) throw error;
    return result[0];
  },

  updateClient: async (id: string, data: { fullName: string; email: string; phone: string; insuranceType: string; premium: string | number; status: string }) => {
    const { error } = await supabase.from('clients').update({
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      policy_type: data.insuranceType,
      premium: parseFloat(String(data.premium)) || 0,
      status: data.status
    }).eq('id', id);
    if (error) throw error;
    return true;
  },

  deleteClient: async (id: string) => {
    const { error } = await supabase.from('clients').delete().eq('id', id);
    if (error) throw error;
    return true;
  },

  renewClient: async (id: string) => {
    const { error } = await supabase.from('clients').update({
      status: 'Secure',
      next_action: 'Renewal Secured'
    }).eq('id', id);
    if (error) throw error;
    return true;
  },

  listReminders: async (options?: { userId?: string }) => {
    let query = supabase.from('service_operations').select('*').limit(10);
    if (options?.userId) {
      query = query.eq('agent_id', options.userId);
    }
    const { data } = await query;
    return (data || []).map(r => ({
      id: r.id,
      title: r.operation_name,
      type: r.operation_type,
      status: r.status,
      target: r.priority,
      time: r.deadline
    }));
  },

  listNotifications: async (options?: { userId?: string }) => {
    try {
      // Try 'notifications' first; fall back to 'intelligence_insights' if table missing
      let query = supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(20);
      if (options?.userId) query = query.eq('agent_id', options.userId);
      const { data, error } = await query;
      
      if (error) {
        // Table might not exist (404) — try intelligence_insights instead
        const { data: fallback } = await supabase
          .from('intelligence_insights').select('*').order('created_at', { ascending: false }).limit(20);
        return (fallback || []).map(n => ({
          id: n.id,
          title: n.impact_type ? `${n.impact_type} Insight` : 'Insight',
          message: n.insight_text || '',
          type: n.type || 'system'
        }));
      }
      
      return (data || []).map(n => ({
        id: n.id,
        title: n.title,
        message: n.message,
        type: n.type || 'system'
      }));
    } catch (err) {
      console.error('listNotifications error:', err);
      return [];
    }
  },

  async listServiceOperations(options?: { userId?: string }) {
    try {
      let finalId = options?.userId;
      if (!finalId) {
        const { data: { user } } = await supabase.auth.getUser();
        finalId = user?.id;
      }
      if (!finalId) return [];

      const { data, error } = await supabase
        .from('service_operations')
        .select('*') // REMOVED clients(full_name) which might cause PGRST200
        .eq('agent_id', finalId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(op => ({
        id: op.id,
        client: op.operation_name || 'Unknown', // Fallback to operation_name
        type: op.operation_type,
        status: op.status,
        priority: op.priority,
        deadline: op.deadline
      }));
    } catch (err) {
      console.error('listServiceOperations error:', err);
      return [];
    }
  },

  async listIntelligenceInsights(_options?: { userId?: string }) {
    try {
      // intelligence_insights may not have agent_id column — fetch all and return
      const { data, error } = await supabase
        .from('intelligence_insights')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('listIntelligenceInsights error:', err);
      return [];
    }
  },

  async listPortfolioSnapshots(_options?: { userId?: string }) {
    try {
      // portfolio_snapshots may not have agent_id column — fetch all
      const { data, error } = await supabase
        .from('portfolio_snapshots')
        .select('*')
        .order('month', { ascending: true })
        .limit(12);

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('listPortfolioSnapshots error:', err);
      return [];
    }
  },

  // --- PROFILES & AGENT SETTINGS ---
  async getProfile(userId?: string) {
    let finalId = userId;
    
    if (!finalId) {
      const { data: { user } } = await supabase.auth.getUser();
      finalId = user?.id;
    }

    if (!finalId) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', finalId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async updateProfile(updates: Record<string, unknown>, userId?: string) {
    let finalId = userId;
    
    if (!finalId) {
      const { data: { user } } = await supabase.auth.getUser();
      finalId = user?.id;
    }

    if (!finalId) throw new Error("Not authenticated");

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: finalId,
        ...updates,
        updated_at: new Date().toISOString(),
      });

    if (error) throw error;
  },

  // --- SEEDING ---
  seedDatabase: async (agentId: string) => {
    // 0. Clear existing data for a clean test
    await supabase.from('clients').delete().eq('agent_id', agentId);
    await supabase.from('service_operations').delete().eq('agent_id', agentId);

    const now = new Date();
    // 1. Clients with different timelines
    const { data: clients } = await supabase.from('clients').insert([
      { 
        full_name: 'Alice Thompson', 
        email: 'alice@example.com', 
        phone: '254799711634',
        policy_type: 'Auto + Life Bundle', 
        status: 'At Risk', 
        premium: 1200, 
        expiry_date: new Date(now.getTime() + 6 * 60 * 60 * 1000).toISOString(), // 6 hours
        agent_id: agentId 
      },
      { 
        full_name: 'Michael Chen', 
        email: 'michael@example.com', 
        phone: '254799711634',
        policy_type: 'Cyber Defense', 
        status: 'At Risk', 
        premium: 4500, 
        expiry_date: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days
        agent_id: agentId 
      },
      { 
        full_name: 'Sarah Jenkins', 
        email: 'sarah@example.com', 
        phone: '254799711634',
        policy_type: 'Homeowners', 
        status: 'At Risk', 
        premium: 2400, 
        expiry_date: new Date(now.getTime() + 25 * 24 * 60 * 60 * 1000).toISOString(), // 25 days
        agent_id: agentId 
      },
    ]).select();

    if (!clients) return;

    // 2. Service Operations (Active Intelligence Queue)
    await supabase.from('service_operations').insert([
      { client_id: clients[0].id, operation_name: 'Alice Thompson Service', operation_type: 'Auto', status: 'Missing Signature', priority: 'Critical', deadline: '3h', agent_id: agentId },
      { client_id: clients[1].id, operation_name: 'Robert Wilson Review', operation_type: 'Home', status: 'Renewal Pending', priority: 'High', deadline: 'Tomorrow', agent_id: agentId },
    ]);

    // 3. Notifications (Shadow Briefings)
    await supabase.from('notifications').insert([
      { title: 'Critical Expiration Alert', message: 'Alice Thompson Auto policy expires in 48h. Send the retention script now.', type: 'urgent', agent_id: agentId },
      { title: 'Cross-Sell Opportunity', message: 'Samantha Reed is eligible for a 15% bundle discount.', type: 'opportunity', agent_id: agentId },
    ]);

    await supabase.from('portfolio_snapshots').insert([
      { month: 'Jan', health_score: 96, growth_rate: 2.1, agent_id: agentId },
      { month: 'Feb', health_score: 97, growth_rate: 1.8, agent_id: agentId },
      { month: 'Mar', health_score: 95, growth_rate: -0.5, agent_id: agentId },
      { month: 'Apr', health_score: 98, growth_rate: 3.2, agent_id: agentId }
    ]);

    await supabase.from('intelligence_insights').insert([
      { impact_type: 'Urgent', insight_text: 'Revenue Risk: Alice Thompson is showing 85% churn probability.', type: 'urgent', agent_id: agentId },
      { impact_type: 'Opportunity', insight_text: 'Cross-Sell: 12 Auto clients are eligible for Life bundles.', type: 'system', agent_id: agentId }
    ]);

    return true;
  },

  getClients: async (params?: { search?: string; status?: string; userId?: string }) => {
    return dataService.listClients(params);
  }
};
