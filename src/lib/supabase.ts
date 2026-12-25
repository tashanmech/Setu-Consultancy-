import { createClient } from '@supabase/supabase-js';
import { SERVICE_OPTIONS } from '../data/siteData';

const DEFAULT_SUPABASE_URL = 'https://aqsruphlundreztriscq.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_dksubqrOUOBvMXK4oADKuA_tVN1Zv5H';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});

export interface InquiryPayload {
  name: string;
  email: string;
  service: string;
  message: string;
  source: 'website-contact-section' | 'website-modal';
}

export interface InquirySaveResult {
  ok: boolean;
  errorMessage?: string;
}

const SERVICE_ALLOWLIST = new Set<string>(SERVICE_OPTIONS);

export async function saveInquiryToSupabase(
  payload: InquiryPayload
): Promise<InquirySaveResult> {
  const cleanName = payload.name.trim().slice(0, 120);
  const cleanEmail = payload.email.trim().toLowerCase().slice(0, 254);
  const cleanService = SERVICE_ALLOWLIST.has(payload.service)
    ? payload.service
    : 'General Consultation';
  const cleanMessage = payload.message.trim().slice(0, 2000);
  const cleanSource =
    payload.source === 'website-modal'
      ? 'website-modal'
      : 'website-contact-section';

  const { error } = await supabase.from('inquiries').insert([
    {
      name: cleanName,
      email: cleanEmail,
      service: cleanService,
      message: cleanMessage,
      source: cleanSource,
    },
  ]);

  if (error) {
    return {
      ok: false,
      errorMessage:
        'We could not save your inquiry right now. Please try again in a moment, or reach out directly via WhatsApp or email.',
    };
  }

  return { ok: true };
}
