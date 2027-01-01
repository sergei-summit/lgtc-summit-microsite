/**
 * Callback form delivery: straight from the visitor's browser to
 * CallTrackingMetrics (CTM).
 *
 * What a visitor types here is health information. It may only go to CTM: no
 * server route, relay, email or analytics event (Summit's CTM rules). This
 * posts to the same address as CTM's own browser script (ctm-form-api.js), so
 * it needs no key.
 */

const ATTRIBUTION_KEY = 'summit_attribution';

/** Ad parameters that have a field of the same name on the CTM form. */
const ATTRIBUTION_PARAMS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign'] as const;

export type HelpFor = 'Myself' | 'Loved one';

export type Lead = {
  name: string;
  phone: string;
  helpFor: HelpFor;
  dob?: string;
  provider?: string;
  memberid?: string;
  lovedOneDob?: string;
  lovedOneProvider?: string;
  lovedOnePolicyId?: string;
};

export type LeadResult = { delivered: boolean; reason?: string };

/** Lead fields and the CTM form's names for them. They must match the CTM form exactly. */
const CTM_FIELDS = {
  helpFor: 'help_for',
  dob: 'date_of_birth',
  provider: 'insurance_provider',
  memberid: 'member_id',
  lovedOneDob: 'loved_ones_date_of_birth',
  lovedOneProvider: 'loved_ones_insurance_provider',
  lovedOnePolicyId: 'loved_ones_policy_id',
} as const;

/** Digits of a US number without the country code, which CTM takes separately. */
export function usPhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
}

/** Snapshot ad params from the landing URL on first view (first write wins). */
export function captureLandingAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.sessionStorage.getItem(ATTRIBUTION_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const key of ATTRIBUTION_PARAMS) {
      const value = params.get(key);
      if (value) found[key] = value;
    }
    if (Object.keys(found).length === 0) return;
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(found));
  } catch {
    // Private browsing can throw on sessionStorage. Attribution is optional.
  }
}

function getAttribution(): Record<string, string> {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

declare global {
  interface Window {
    __ctm?: { config?: { sid?: string } };
  }
}

/** CTM's visitor session id, set by CTM's t.js when the host page loads it. */
function getVisitorSid(): string {
  try {
    const fromTracker = window.__ctm?.config?.sid;
    if (fromTracker) return fromTracker;
    const cookie = document.cookie.split(';').map((c) => c.trim()).find((c) => c.startsWith('__ctmid='));
    return cookie ? decodeURIComponent(cookie.slice('__ctmid='.length)) : '';
  } catch {
    return '';
  }
}

/**
 * Resolves with the outcome rather than throwing. CTM can answer 200 and still
 * refuse, so only its "success" counts; otherwise the form asks the visitor to call.
 */
export async function submitLead(ctmFormUrl: string, lead: Lead): Promise<LeadResult> {
  const form = new URLSearchParams({
    _method: 'put',
    visitor_sid: getVisitorSid(),
    'form_reactor[caller_name]': lead.name.trim(),
    'form_reactor[country_code]': '1',
    'form_reactor[phone_number]': usPhoneDigits(lead.phone),
  });
  for (const [key, field] of Object.entries(CTM_FIELDS)) {
    const value = lead[key as keyof typeof CTM_FIELDS]?.trim();
    if (value) form.set(`field[${field}]`, value);
  }
  for (const [key, value] of Object.entries(getAttribution())) form.set(`field[${key}]`, value);

  try {
    const res = await fetch(ctmFormUrl, {
      method: 'POST',
      body: form,
      credentials: 'omit',
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return { delivered: false, reason: `http_${res.status}` };
    const { status } = (await res.json()) as { status?: string };
    return status === 'success' ? { delivered: true } : { delivered: false, reason: `ctm_${status}` };
  } catch {
    return { delivered: false, reason: 'network' };
  }
}
