import { buildCtmForm } from '@/lib/ctm-form';

/**
 * The callback form's server step: receives the lead from the browser (same
 * site, so no cross-site permission is needed) and passes it to Summit's
 * "LGTC Microsite" FormReactor in CallTrackingMetrics.
 *
 * Needs a server (Node.js or edge runtime); it cannot run from a static export.
 * Set these environment variables on the server that runs it (never in the
 * browser, never in the repo):
 *   CTM_FORMREACTOR_KEY  the "LGTC Microsite" FormReactor's key (from Sergei)
 *   CTM_FORMREACTOR_ID   optional; defaults to the "LGTC Microsite" FormReactor
 *
 * Same logic as go.summitestate.com/api/ctm-lead (Summit-Landing-Pages
 * Astro/src/pages/api/ctm-lead.ts).
 */

/** The "LGTC Microsite" FormReactor in Summit's CTM. Public id, not a secret. */
const LGTC_MICROSITE_FORMREACTOR_ID = 'FRT472ABB2C5B9B141ABE4936DE7D70794DB115E103777CFA7D727B54B875812931';

const CTM_ENDPOINT = 'https://api.calltrackingmetrics.com/api/v1/formreactor';

const json = (body: Record<string, unknown>, status = 200) => Response.json(body, { status });

async function postToCtm(id: string, key: string, form: URLSearchParams) {
  const res = await fetch(`${CTM_ENDPOINT}/${id}?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });
  const text = await res.text().catch(() => '');
  let body: Record<string, unknown> = {};
  try {
    body = JSON.parse(text) as Record<string, unknown>;
  } catch {
    // An unparseable response counts as a failure below.
  }
  return { status: res.status, body, text };
}

export async function POST(request: Request) {
  const key = process.env.CTM_FORMREACTOR_KEY;
  const id = process.env.CTM_FORMREACTOR_ID || LGTC_MICROSITE_FORMREACTOR_ID;
  if (!key) {
    console.error('[ctm-lead] CTM_FORMREACTOR_KEY is not set; lead NOT delivered');
    return json({ delivered: false, reason: 'not_configured' });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const form = buildCtmForm(body);
    if (!form) return json({ delivered: false, reason: 'missing_phone' });

    let result = await postToCtm(id, key, form);
    // Retry once, only for failures a retry can fix.
    if (result.status >= 500 || result.status === 429) {
      await new Promise((r) => setTimeout(r, 400));
      result = await postToCtm(id, key, form);
    }

    // CTM can answer HTTP 200 with a rejection; status + ref_id confirm delivery.
    const ok = result.body.status === 'success' && Boolean(result.body.ref_id);
    if (!ok) {
      console.error('[ctm-lead] CTM did not accept the lead', result.status, result.text.slice(0, 400));
      return json({ delivered: false, reason: 'ctm_rejected' });
    }
    return json({ delivered: true, ctmRefId: result.body.ref_id });
  } catch (error) {
    console.error('[ctm-lead] delivery failed', error);
    return json({ delivered: false, reason: 'exception' });
  }
}
