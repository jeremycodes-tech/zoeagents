// @ts-expect-error: Deno modules
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// @ts-expect-error: Deno modules
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// @ts-expect-error: Deno global
const TWILIO_ACCOUNT_SID = Deno.env.get('TWILIO_ACCOUNT_SID')
// @ts-expect-error: Deno global
const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN')
// @ts-expect-error: Deno global
const TWILIO_WHATSAPP_FROM = Deno.env.get('TWILIO_WHATSAPP_FROM')

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  // Use service role for all DB access
  const supabase = createClient(
    // @ts-expect-error: Deno global
    Deno.env.get('SUPABASE_URL') ?? '',
    // @ts-expect-error: Deno global
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  )

  // Extract the calling user's JWT to identify the agent
  const authHeader = req.headers.get('Authorization')
  let callingUserId: string | null = null

  if (authHeader) {
    const userClient = createClient(
      // @ts-expect-error: Deno global
      Deno.env.get('SUPABASE_URL') ?? '',
      // @ts-expect-error: Deno global
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    )
    const { data: { user } } = await userClient.auth.getUser(authHeader.replace('Bearer ', ''))
    callingUserId = user?.id ?? null
  }

  try {
    let specificClientId: string | null = null;
    let agentPhoneFromBody: string | null = null;
    if (req.method === 'POST') {
      try {
        const body = await req.json();
        specificClientId = body.client_id ?? null;
        agentPhoneFromBody = body.agent_phone ?? null;
      } catch {
        // Ignore JSON parse errors
      }
    }

    // 1. Fetch the target client(s)
    let clientQuery = supabase.from('clients').select('*');
    if (specificClientId) {
      clientQuery = clientQuery.eq('id', specificClientId);
    } else if (callingUserId) {
      clientQuery = clientQuery.eq('agent_id', callingUserId).eq('status', 'At Risk');
    } else {
      return new Response(JSON.stringify({ error: 'No agent context. Provide a client_id or authenticate.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { data: clients, error: clientsError } = await clientQuery;
    if (clientsError) throw new Error(`DB Error (clients): ${clientsError.message}`);

    if (!clients || clients.length === 0) {
      return new Response(JSON.stringify({ success: true, results: [], message: 'No clients to brief' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // 3. Resolve agent phone number
    // Priority: 1) passed directly in body, 2) look up from profiles table
    let agentWhatsapp = agentPhoneFromBody;
    
    if (!agentWhatsapp) {
      const agentId = clients[0]?.agent_id ?? callingUserId;

      if (!agentId) {
        return new Response(JSON.stringify({ error: 'Client has no agent_id. Re-save the client, or pass agent_phone in the request.' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
      }

      const { data: profile } = await supabase
        .from('profiles').select('whatsapp_number').eq('id', agentId).single();

      agentWhatsapp = profile?.whatsapp_number ?? null;
    }
    
    if (!agentWhatsapp) {
      return new Response(JSON.stringify({ error: 'Agent WhatsApp number not set. Go to Settings and save your number.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // 4. Format the message
    const rawPhone = agentWhatsapp.replace(/\D/g, '');
    const toPhone = `whatsapp:+${rawPhone}`;
    const rawFrom = (TWILIO_WHATSAPP_FROM ?? '').replace('whatsapp:', '');
    const fromPhone = `whatsapp:${rawFrom}`;

    const clientLines = clients.map((c: { expiry_date?: string; full_name: string; policy_type?: string; phone?: string }) => {
      const now = new Date();
      const expiry = c.expiry_date ? new Date(c.expiry_date) : null;
      const diffHours = expiry ? Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60)) : null;
      const diffDays = diffHours ? Math.ceil(diffHours / 24) : null;

      let urgency = '📅 Reminder';
      if (diffHours !== null && diffHours <= 12) urgency = '🚨 CRITICAL (12h)';
      else if (diffDays !== null && diffDays <= 14) urgency = '⚠️ URGENT (2 weeks)';

      return `• ${urgency}: ${c.full_name} — ${c.policy_type || 'Policy'} ${c.phone ? `(${c.phone})` : ''}`;
    }).join('\n');

    const briefing = `🤖 *Zoe Shadow Brief*\n\nYou have ${clients.length} client(s) requiring attention:\n\n${clientLines}\n\n_Powered by Zoe Intelligence_`;

    console.log(`Sending from ${fromPhone} to ${toPhone}`);

    // 4. Fire Twilio
    const twilioRes = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`),
        },
        body: new URLSearchParams({ From: fromPhone, To: toPhone, Body: briefing }),
      }
    );

    const twilioData = await twilioRes.json();

    if (!twilioRes.ok) {
      console.error('Twilio API Error:', JSON.stringify(twilioData));
      return new Response(JSON.stringify({ error: `Twilio: ${twilioData.message || twilioData.detail || JSON.stringify(twilioData)}` }), {
        status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ success: true, sid: twilioData.sid, to: toPhone }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })

  } catch (error: unknown) {
    console.error('Critical Function Error:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
