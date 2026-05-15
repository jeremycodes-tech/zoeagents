import { supabase } from './supabase';

const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const whatsappService = {
  /**
   * For the AGENT: Generates a WhatsApp briefing about a specific task.
   * This is the "Shadow Assistant" mode.
   */
  getAgentBriefLink: (agentPhone: string, clientName: string, urgency: string, task: string) => {
    const cleanPhone = agentPhone.replace(/\D/g, '');
    
    const message = `🚨 ZOE SHADOW ALERT: 
    
Client: ${clientName}
Priority: ${urgency}
Action Required: ${task}

Prompt: "Hey ${clientName}, I was just reviewing your file and noticed your renewal is coming up. Want to jump on a quick call to ensure you're getting the best rate?"`;

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  },

  sendAgentBriefing: async (_agentPhone: string, _clientName: string, _urgency: string, _task: string, clientId?: string) => {
    const body: Record<string, string> = {};
    if (clientId) body.client_id = clientId;
    if (_agentPhone) body.agent_phone = _agentPhone;
    
    console.log('[ZOE] Calling shadow-briefing with body:', body);
    
    // Use raw fetch so we fully control Authorization header
    // (supabase.functions.invoke uses Supabase Auth session which doesn't exist in Clerk apps)
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
    
    const res = await fetch(`${supabaseUrl}/functions/v1/shadow-briefing`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${anonKey}`,
        'Content-Type': 'application/json',
        'apikey': anonKey,
      },
      body: JSON.stringify(body),
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || `Function error ${res.status}`);
    return data;
  },

  /**
   * For the CUSTOMER: Direct renewal message.
   */
  getRenewalLink: (phone: string, clientName: string, policyType: string, expiryDate: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const message = `Hello ${clientName}, this is a reminder regarding your ${policyType} renewal on ${expiryDate}.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  },

  /**
   * For the AGENT: Generates a batch briefing for multiple clients.
   * Solves the high-volume problem by condensing alerts.
   */
  getBatchBriefLink: (agentPhone: string, clients: { client: string; type: string; status: string }[]) => {
    const cleanPhone = agentPhone.replace(/\D/g, '');
    
    let message = `🚀 ZOE BATCH INTELLIGENCE BRIEF: 
    
You have ${clients.length} high-priority actions for today.

`;

    clients.forEach((c, i) => {
      message += `${i+1}. ${c.client} (${c.type}) - ${c.status}\n   Script: "Hey ${c.client.split(' ')[0]}, I was just reviewing your ${c.type} file..."\n\n`;
    });

    message += `Stay devoted. Zoe is watching.`;

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  },

  sendBatchBriefing: async (_agentPhone: string, _clients: { client: string; type: string; status: string }[]) => {
    // Call the Twilio integrated Supabase Edge Function for batch
    const { data, error } = await supabase.functions.invoke('shadow-briefing', {
      body: {},
      headers: { Authorization: `Bearer ${SUPABASE_ANON_KEY}` }
    });
    
    if (error) {
      let message = error.message;
      try {
        // @ts-ignore
        const body = await error.context?.json?.();
        if (body?.error) message = body.error;
      } catch { /* ignore */ }
      throw new Error(message);
    }
    if (data?.error) throw new Error(data.error);
    return data;
  }
};
