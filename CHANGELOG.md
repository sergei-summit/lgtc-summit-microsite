# Changelog

Changes to the Summit Estate page for lgtcgroup.com, newest first. Details on
how to mount the page are in README.md.

## January 1, 2027

### Callback form: sends straight to CTM, no server step (action needed by LGTC)

The live form on lgtcgroup.com/summit-estate has no sending address, so it
tells visitors that online requests are not available. This version fixes that
and replaces the December 14 server step below.

- The visitor's browser now sends the form straight to the "LGTC Microsite"
  form in Summit's CallTrackingMetrics (CTM). No key and no environment
  variable are needed.
- Removed: `app/api/ctm-lead/route.ts`, `lib/ctm-form.ts` and
  `settings.leadEndpoint`. Form details are health information and must not
  pass through LGTC's or Summit's servers.
- The phone field now asks for a 10-digit number before sending.
- Under "Loved one", "Their insurance provider" now reads "Insurance provider"
  (`lovedOneProvider` in `content/page.ts`).
- Only the ad parameters that have a field on the CTM form are sent (`gclid`,
  `gbraid`, `wbraid`, `utm_source`, `utm_medium`, `utm_campaign`).

**What LGTC needs to do:**

1. Copy the new `lib/lead.ts` and `components/CallbackForm.tsx`, and take
   `ctmFormUrl` from `content/settings.ts`. `components/GettingStarted.tsx`
   passes it to the form.
2. Delete the `/api/ctm-lead` route, and remove `CTM_FORMREACTOR_KEY` and any
   lead endpoint variable if they were set.
3. Keep `/summit-estate` on the list of pages where Google, Facebook and
   CallRail tags stay off.
4. After launch, submit the form once with a made-up name and ask Summit to
   confirm it arrived in CTM.

## December 14, 2026

### Callback form: now has its own server step (action needed by LGTC)

The "Getting started is easy" callback form now includes the server step that
sends each lead to CallTrackingMetrics (CTM), so it works on lgtcgroup.com
without depending on any other website.

- New: `app/api/ctm-lead/route.ts` (the server route) and `lib/ctm-form.ts`
  (maps the form fields to CTM). It is the same logic Summit runs for its own
  landing pages. Leads go to the "LGTC Microsite" FormReactor in Summit's CTM.
- The form posts to `/api/ctm-lead` on the same site as the page.

**What LGTC needs to do:**

1. Copy `app/api/ctm-lead/` into your app's `app/api/`, and `lib/` next to
   `components/` (same `@/*` path alias as the page).
2. Serve the page from your Next.js server. The route needs a server (Node.js
   or edge runtime); it does not run from a static export.
3. Set the environment variable `CTM_FORMREACTOR_KEY` on that server. Sergei
   sends the key separately. Keep it out of the repo and out of any
   `NEXT_PUBLIC_` variable, so it never reaches the browser.
4. If the route ends up at a path other than `/api/ctm-lead`, set
   `NEXT_PUBLIC_LEAD_ENDPOINT` to that path.
5. After launch, submit the form once with a test name and check that it
   appears in CTM under the "LGTC Microsite" FormReactor.

### Callback form: no more silent failures

- The visitor sees the thank-you only after CTM confirms it received the lead.
- If delivery fails (route missing, key not set, CTM down), the visitor sees
  "Sorry, your request did not go through. Please try again, or call
  admissions now at (408) 300-9845." instead.
- The submit button reads "Sending…" while it waits.

### Meta description

The insurance wording now reads "in-network with Most Major Insurances" (was
"in-network with all major plans").

### README

Removed the statements about the page collecting no data. Privacy, cookie and
data policies are LGTC's, since the page is hosted on lgtcgroup.com inside
LGTC's own layout. The callback form section now describes the server route
and the steps above. The settings table no longer counts the page's
outbound links.

### Staging leads

Code comments now say where staging leads go: Summit's staging copy on
go.summitestate.com files them under go.summitestate.com's own FormReactor,
not "LGTC Microsite". Leads from lgtcgroup.com are unchanged.
