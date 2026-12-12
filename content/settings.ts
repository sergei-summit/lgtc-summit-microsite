/**
 * Every setting for the Summit Estate page in one place. Copy lives in
 * content/page.ts; components read both and hard-code neither.
 *
 * Items marked TODO are still open and must be settled before launch.
 */

const env = (key: string): string | undefined => {
  const value = process.env[key];
  return value && value.trim() !== '' ? value.trim() : undefined;
};

export const settings = {
  /**
   * Intake phone number for LGTC clients. `phoneHref` must be the same number
   * in tel: form. (408) 900-6665 is the CTM tracking number repurposed from the
   * closed Wellness Retreat to "LGTC Microsite" in Summit's CTM account 42117
   * (Sergei, Dec 12 2026). Update both together.
   */
  phone: '(408) 900-6665',
  phoneHref: 'tel:+14089006665',

  /** LGTC's EHR registration link ("Register online, we call you back"). */
  registrationUrl:
    'https://ncrv2.ehryourway.com/?eyJSb3drZXkiOiI1NzBjNjFjOS0wOTU1LTQzNTEtYmQzNy0yMTU1YzFiY2Y2YmUiLCJOQ1JrZXl0eXBlIjoxLCJOQ1JfUGF0aWVudFJlZmVycmVyRG9tYWluSW5mb0lEIjoxMDAxNH0=#!/ClientRegFormat2FromPortal',

  /** TODO (open): the group name used in the footer note's partnership line. */
  groupName: 'LGTC Psychiatric Group',

  /**
   * The link out to Summit's full site: Jan's preferred click-through (Nov 5
   * 2026), shown as a text line under the hero and closing buttons and in the
   * footer note. Set showFullSiteLink to false to remove all three.
   */
  fullSiteUrl: 'https://summitestate.com/',
  showFullSiteLink: true,

  /**
   * Where the callback form ("Getting started is easy") posts its lead as JSON.
   * A server route relays it to CallTrackingMetrics (FormReactor); the key stays
   * server-side. Default: go.summitestate.com's own route, which serves Summit's
   * staging copy (same origin). LGTC is on CTM too, under a BAA (Sergei, Nov 23
   * 2026): for lgtcgroup.com, set NEXT_PUBLIC_LEAD_ENDPOINT to LGTC's route for
   * its own CTM account, 561831 (under the Summit Estate agency account 6102;
   * README, "Callback form").
   */
  leadEndpoint: env('NEXT_PUBLIC_LEAD_ENDPOINT') ?? '/api/ctm-lead',

  /**
   * TODO (open): the final URL path. Empty when the page is mounted as a route
   * inside LGTC's app or hosted at a domain root. Summit's staging build sets
   * NEXT_PUBLIC_BASE_PATH=/lgtc-summit-microsite. No trailing slash.
   */
  basePath: env('NEXT_PUBLIC_BASE_PATH') ?? '',

  /**
   * Robots meta. LGTC decides indexing for its own URL. Summit's staging build
   * sets NEXT_PUBLIC_ROBOTS="noindex, nofollow".
   */
  robots: env('NEXT_PUBLIC_ROBOTS') ?? 'index, follow',

  /** Page title and meta description. */
  metaTitle: 'Outpatient mental health and substance use treatment in San Jose | Summit Estate Recovery Centers',
  metaDescription:
    'PHP, IOP (in person or hybrid) and outpatient therapy for mental health and substance use in San Jose, in-network with all major plans. Medical detox and residential care in Palo Alto when a higher level of care is needed.',
} as const;

export type Settings = typeof settings;
