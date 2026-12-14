/**
 * Pure mapping from the lead the callback form posts to CTM FormReactor fields.
 * Copied from Summit-Landing-Pages Astro/src/lib/ctm-form.ts, which feeds the
 * same FormReactor fields for go.summitestate.com/outpatient.
 */

export const CTM_COUNTRY_CODE = '1';

/** Params CTM accepts under paid_attribution[...]. */
const PAID_ATTRIBUTION_KEYS = new Set([
  'gclid',
  'gbraid',
  'wbraid',
  'msclkid',
  'fbclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'campaign_id',
  'adgroup_id',
  'creative_id',
  'landing_page',
  'referrer',
]);

/**
 * Click IDs and UTMs are mirrored into plain custom fields as well as
 * paid_attribution. The custom-field copy is the one that survives when cookies
 * are blocked and CTM has no session to stitch the lead onto, and gclid/gbraid/
 * wbraid are what Google needs to reconcile an offline conversion.
 *
 * These match the custom fields on the "Google Ads Microsite" FormReactor.
 * msclkid has no custom field there, so it travels in paid_attribution only.
 */
const MIRRORED_AS_CUSTOM = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign'];

/**
 * Lead fields -> CTM custom field names.
 *
 * The first four are the visitor's own details ('Myself'). The loved_ones_*
 * fields are the optional details someone can give about the person they are
 * enquiring for ('Loved one'); they are labelled separately so admissions never
 * mistakes a loved one's policy for the caller's.
 *
 * The CTM names are the keys CTM generated for the "Google Ads Microsite"
 * FormReactor's custom fields (note the plural "loved_ones_"); they must match
 * exactly or CTM files the value under a new, unlabelled field.
 */
const CUSTOM_FIELD_MAP: [bodyKey: string, ctmField: string][] = [
  ['helpFor', 'help_for'],
  ['dob', 'date_of_birth'],
  ['provider', 'insurance_provider'],
  ['memberid', 'member_id'],
  ['lovedOneDob', 'loved_ones_date_of_birth'],
  ['lovedOneProvider', 'loved_ones_insurance_provider'],
  ['lovedOnePolicyId', 'loved_ones_policy_id'],
];

/**
 * CTM wants the national number without the country code. Strip formatting, then
 * drop a leading US country-code digit from an 11-digit number.
 */
export function normalizePhone(raw: unknown): string {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith(CTM_COUNTRY_CODE)) return digits.slice(1);
  return digits;
}

/** Returns null when there is no usable phone number (CTM requires one). */
export function buildCtmForm(body: Record<string, unknown>): URLSearchParams | null {
  const phone = normalizePhone(body.phone);
  if (!phone) return null;

  const form = new URLSearchParams();
  form.set('phone_number', phone);
  form.set('country_code', CTM_COUNTRY_CODE);
  if (body.name) form.set('caller_name', String(body.name).trim());

  for (const [bodyKey, ctmField] of CUSTOM_FIELD_MAP) {
    const value = body[bodyKey];
    if (typeof value === 'string' ? value.trim() : value) {
      form.set(`custom_fields[${ctmField}]`, String(value).trim());
    }
  }

  if (body.visitor_sid) form.set('visitor_sid', String(body.visitor_sid));

  const attribution = (body.attribution ?? {}) as Record<string, unknown>;
  for (const [k, v] of Object.entries(attribution)) {
    if (!v) continue;
    if (PAID_ATTRIBUTION_KEYS.has(k)) form.set(`paid_attribution[${k}]`, String(v));
    if (MIRRORED_AS_CUSTOM.includes(k)) form.set(`custom_fields[${k}]`, String(v));
  }

  return form;
}
