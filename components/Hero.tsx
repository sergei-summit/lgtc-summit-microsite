import FillPhoto from './FillPhoto';
import { page } from '@/content/page';
import { CallbackButton } from './Actions';
import { FeatureIcon } from './FeatureIcon';
import { GoogleIcon, Stars } from './TrustBadges';

/**
 * Hero: the H1 across the full width, then the intro and the feature points on
 * the left and the San Jose Outpatient Center photo on the right (md screens
 * and up; stacked below them on phones), with the centre's name and insurance
 * badge on its top right and a floating call card on its bottom left (sm
 * screens and up). No button: the call to admissions sits in the sub-bar (and
 * the mobile bar), and the registration link appears only in the closing
 * section.
 */
export default function Hero() {
  const { hero } = page;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-se-cream">
      {/* Two soft glows behind the hero, as on go.summitestate.com/outpatient (Mitch via Sergei, Dec 12 2026). */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#C3D4C7]/50 [filter:blur(64px)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-40 -z-10 h-96 w-96 rounded-full bg-se-sand/60 [filter:blur(64px)]" />
      <div className="mx-auto grid max-w-se-content items-center gap-x-12 gap-y-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-y-6 md:py-10 lg:py-12">
        {/* The headline runs across the top; under it, the description and
            points sit left and the photo right from md up (Sergei, Nov 17
            2026). Stacked on phones: headline, description, photo. */}
        {/* The box carries the headline size so the container query in
            summit-estate.css can compare its width with the longest word. */}
        <div className="se-hero-title-box text-[2.3rem] sm:text-[2.9rem] md:col-span-2 lg:text-[3.5rem] xl:text-[3.1rem]">
          <h1
            id="hero-title"
            className="font-semibold leading-[1.08] text-se-green-900"
          >
            {/* Two tones further apart (Mitch via Sergei, Dec 12 2026): the first part in the darkest green, the accent
                in the mid green with a hand-drawn underline that draws in once (still under reduced motion). */}
            {hero.titleLead && <span className="mb-[0.42em] block">{hero.titleLead}</span>}{keepTogether(hero.title)}{' '}
            <span className="se-underline text-se-accent-700">
              {hero.titleAccent}
              <svg aria-hidden="true" focusable="false" viewBox="0 0 300 14" preserveAspectRatio="none">
                <path d="M3 10.5C60 4 120 3.5 297 6.5" pathLength="1" />
              </svg>
            </span>
          </h1>
        </div>

        <div>
          <p className="max-w-3xl whitespace-pre-line text-lg leading-relaxed text-se-ink lg:text-base lg:leading-relaxed min-[1152px]:text-lg min-[1152px]:leading-relaxed">{hero.text}</p>
          {/* An icon beside each point, in place of the bullet (Mitch via Sergei, Dec 12 2026). */}
          <ul className={hero.features.length > 1 ? 'mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(11rem,calc((100%-2rem)/2))),1fr))] gap-x-8 gap-y-3' : 'mt-7 grid max-w-3xl'}>
            {hero.features.map((feature) => (
              <li key={feature.title} className={`flex items-center gap-3 ${feature.phone ? ['', 'max-sm:order-1', 'max-sm:order-2', 'max-sm:order-3'][feature.phone] : 'max-sm:hidden'}`}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-se-paper text-se-green-700 shadow-[0_0_0_1px_#E8E8E7]">
                  <FeatureIcon name={feature.icon} className="h-[1.15rem] w-[1.15rem]" />
                </span>
                {/* A bulleted list in two columns, smaller type (Sergei, Nov 17 2026:
                    "no emoji", then "use bullets and go back to two columns"). */}
                <span className="text-sm font-semibold leading-snug text-se-ink">
                  {feature.phoneTitle ? (
                    <>
                      <span className="sm:hidden">{feature.phoneTitle}</span>
                      <span className="max-sm:hidden">{keepTogether(feature.title)}</span>
                    </>
                  ) : (
                    keepTogether(feature.title)
                  )}
                </span>
                {feature.proof ? (
                  <span className="mt-0.5 block text-sm leading-snug text-se-ink-muted">{feature.proof}</span>
                ) : null}
              </li>
            ))}
          </ul>
          {/* The way to the form from the first screen (Sergei, Nov 23 2026). */}
          <p className="mt-7">
            {/* data-hero-callback: once this button has scrolled away, the top bar offers the same action. */}
            <span data-hero-callback className="inline-block">
              <CallbackButton />
            </span>
          </p>
        </div>
        {/* Call card at the photo's lower right corner (Sergei, Nov 23 2026; top right before). */}
        <div className="relative">
          <div className="relative h-[16rem] w-full overflow-hidden rounded-[2rem] shadow-se-card sm:h-[22rem] md:h-[19rem] lg:h-[20rem]">
            <FillPhoto photo={hero.photo} sizes="(min-width: 768px) 560px, calc(100vw - 2rem)" priority />
          </div>
          {/* A Google review in place of the "Confidential" call card (Mitch via Sergei, Dec 12 2026): over the photo from sm up, under it on phones. */}
          {/* Review-widget layout (Sergei, Dec 13 2026), made compact and moved to the photo top left (Dec 14 2026: it covered too much of the photo):
              initial, name and stars on one row with the Google G at the right, then the quote. Text 13px, an exception to the 16px page minimum; white at 50% with a strong blur behind and near-black text so it stays legible (checked: 4.5:1 or better) (Sergei, Dec 14 2026). */}
          <figure className="mt-4 rounded-xl bg-white/50 px-3 py-2.5 shadow-se-card [-webkit-backdrop-filter:blur(14px)_saturate(1.2)] [backdrop-filter:blur(14px)_saturate(1.2)] sm:absolute sm:left-4 sm:top-4 sm:mt-0 sm:w-[12.25rem]">
            <figcaption className="flex items-center gap-2">
              <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7B5EA7] text-[0.8125rem] font-semibold text-white">
                {hero.review.author.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.8125rem] font-semibold leading-none text-[#1D1D1B]">{hero.review.author}</span>
                <span className="sr-only">, {hero.review.source}</span>
                <span className="mt-1 block">
                  <Stars rating={hero.review.rating} id="se-review-star" className="h-3 w-3" />
                </span>
              </span>
              <GoogleIcon className="h-4 w-4 shrink-0" />
            </figcaption>
            <blockquote className="m-0 mt-1.5 text-[0.8125rem] font-medium leading-snug text-[#1D1D1B]">{hero.review.quote}</blockquote>
          </figure>
        </div>

      </div>
    </section>
  );
}

/**
 * Keeps hyphenated words ("Dual-Diagnosis", "World-class") and "San Jose" on
 * one line in the headline, so it never breaks as "Dual-" / "Diagnosis" or
 * "San" / "Jose". The `se-keep` class lets them wrap after all when a large
 * text size makes the headline box narrower than its longest word (see
 * summit-estate.css; Modern Web Guidance, respect-os-text-scale).
 */
function keepTogether(text: string) {
  return text.split(/(San Jose|\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="se-keep whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
