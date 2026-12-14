import { page } from '@/content/page';
import { settings } from '@/content/settings';
import CallbackForm from './CallbackForm';
import { PhoneIcon } from './Actions';

/**
 * "Getting started is easy" and the callback form as one block (Sergei, Nov 23
 * 2026: the step cards and the "Request a callback" block sat next to each
 * other and said the same thing twice). The brand-green block holds the
 * heading, one lead sentence and the three numbered steps on the left, and the
 * callback form from go.summitestate.com/outpatient on the right. Step 1 names
 * the phone number, so there is no second "call us or use the form" sentence.
 * On phones the green runs edge to edge, as on /outpatient, and the steps come
 * before the form; "Request a callback" buttons land on the form itself.
 */
export default function GettingStarted() {
  const { gettingStarted: start } = page;
  return (
    <section id={start.id} aria-labelledby="start-title" className="scroll-mt-20 border-t border-se-line bg-se-paper">
      <div className="mx-auto max-w-se-content px-4 py-0 sm:px-6 sm:py-10 md:py-14">
        <div
          data-verify-actions
          className="relative isolate -mx-4 grid items-start gap-10 overflow-hidden bg-se-green-800 bg-gradient-to-br from-[#4F665E] via-se-green-800 to-se-green-900 px-5 py-12 sm:mx-0 sm:rounded-3xl sm:p-10 lg:grid-cols-2 lg:gap-14"
        >
          {/* Gradient and two soft glows, as in the landing pages' call-to-action band (Mitch via Sergei, Dec 12 2026). */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full bg-[#769887]/30 [filter:blur(40px)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-se-sand/15 [filter:blur(40px)]" />
          <div>
            <h2 id="start-title" className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {start.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white">{start.lead}</p>

            {/* LGTC's line beside their form in place of the three steps (Sergei, Dec 13 2026). */}
            {(() => {
              const [before, after] = start.contact.split('{phone}');
              return (
                <p className="mt-4 text-lg leading-relaxed text-white">
                  {before}
                  <a href={settings.phoneHref} className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-se-sand">
                    <PhoneIcon className="h-4 w-4 shrink-0" />
                    {settings.phone}
                  </a>
                  {after}
                </p>
              );
            })()}

            <p className="mt-8 leading-relaxed text-se-sand">{start.crisis}</p>
          </div>
          <div id={start.formId} className="scroll-mt-24">
            <CallbackForm copy={start.form} endpoint={settings.leadEndpoint} phone={settings.phone} phoneHref={settings.phoneHref} />
          </div>
        </div>
      </div>
    </section>
  );
}
