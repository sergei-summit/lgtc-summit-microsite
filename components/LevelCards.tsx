import Image from 'next/image';
import { page, type Level, type LevelCard } from '@/content/page';
import { ArrowIcon, CallButton, CallbackButton, SecondaryLink } from './Actions';
import ExpectDialog from './ExpectDialog';
import FillPhoto from './FillPhoto';

/**
 * The level cards (Sergei's brief, Nov 5 2026): the microsite's card format
 * with this page's headings and positions. First the San Jose card from the
 * live page (lounge photo, heading, description), then PHP, IOP, OP. Next row, under "Higher Level of Care": one
 * combined Detox + Residential card, then the estate photo with its info card. The "Not
 * sure" card was removed (Sergei, Nov 14 2026); its copy stays in page.ts. Each card: tag chip, name, clock line,
 * blurb and a "What to expect" disclosure holding the Intensity / Treatment /
 * Suitable for rows. No number circles: the order is by setting, not a path
 * through care.
 */
export default function LevelCards() {
  const { cards, outpatient, higher } = page.levels;
  return (
    <div>
      {/* The San Jose card from the live page, above the three program cards:
          photo left, the row's heading and the centre's description right. */}
      <article
        aria-labelledby="san-jose-title"
        className="mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-se-line bg-se-cream shadow-se-card md:grid-cols-[1fr_1.2fr]"
      >
        <Image
          src={cards.outpatientCard.photo.src}
          alt={cards.outpatientCard.photo.alt}
          width={560}
          height={373}
          sizes="(min-width: 768px) 480px, 100vw"
          className="aspect-[3/2] h-full w-full object-cover"
        />
        <div className="p-6 md:p-8">
          <h3 id="san-jose-title" className="text-2xl font-semibold leading-snug text-se-green-700">
            {cards.outpatientTitle}
          </h3>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-se-ink">{cards.outpatientCard.text}</p>
          {/* Request a callback + Learn more (Sergei, Nov 23 2026): the call itself is always in the top bar. */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CallbackButton />
            <SecondaryLink href={cards.learnMore.href}>
              {cards.learnMore.label}
              <span className="sr-only">: {cards.outpatientTitle}</span>
            </SecondaryLink>
          </div>
        </div>
      </article>
      <ul className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {outpatient.items.map((level) => (
          <Card
            key={level.id}
            card={cards.cards[level.id]}
            groups={[{ rows: level.rows }]}
            expectLabel={cards.expectLabel}
            popup={{ id: level.id, closeLabel: cards.closeLabel, cta: cards.popupLink }}
            alignTitles
          />
        ))}
      </ul>

      <h3 className="mt-12 text-2xl font-semibold text-se-green-700">{cards.higherTitle}</h3>
      <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card
          card={cards.combined}
          groups={higher.items.map((level) => ({ name: level.name, rows: level.rows }))}
          expectLabel={cards.expectLabel}
          popup={{ id: 'detox-residential', closeLabel: cards.closeLabel }}
          oneLineTitle
        />
        <li className="relative min-h-[16rem] overflow-hidden rounded-3xl shadow-se-card">
          <FillPhoto photo={higher.photo} sizes="(min-width: 768px) 600px, calc(100vw - 2rem)" />
          <div className="absolute right-4 top-4 max-w-[16rem] rounded-2xl bg-se-green-800 px-4 py-3 shadow-se-card">
            <p className="text-lg font-semibold leading-tight text-white">{higher.badge.value}</p>
          </div>
        </li>
      </ul>

    </div>
  );
}

type RowGroup = { name?: string; rows: Level['rows'] };

/** `popup`: the San Jose program cards (Sergei, Nov 18 2026). "What to expect"
 * opens as a popup. Call now / Learn more sit once in a bar under the three
 * cards (Sergei, Nov 18 2026), not on each card. Detox & residential uses the popup too since Nov 23 2026
 * (Sergei: one pattern for every card); without `popup` it folds open in place. */
/** `cta`: Call button + "Learn more" text link inside the popup (Mitch via Sergei, Dec 4 2026: dual call to action on the outpatient popups). */
type Popup = { id: string; closeLabel: string; cta?: { label: string; href: string } };

function Card({ card, groups, expectLabel, popup, alignTitles = false, oneLineTitle = false }: { card: LevelCard; groups: RowGroup[]; expectLabel: string; popup?: Popup; alignTitles?: boolean; oneLineTitle?: boolean }) {
  const rows = <Rows groups={groups} />;
  return (
    /* Title row aligned across the cards in a row (Sergei, Nov 23 2026): on wide screens each outpatient card is
       a two-row subgrid (title, then the rest), so a 2-line title takes the same space as a 3-line one. */
    <li className={`flex flex-col rounded-3xl border border-se-line bg-se-cream p-7 shadow-se-card ${alignTitles ? 'lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0' : ''}`}>
      <div>
      {card.tag && (
        <span className="mb-4 self-start rounded-full bg-se-paper px-2.5 py-1 text-base font-semibold uppercase tracking-[0.14em] text-se-ink">
          {card.tag}
        </span>
      )}
      {/* oneLineTitle: the long Palo Alto title is set a touch smaller on desktop so it fits one line (Sergei, Nov 23 2026). */}
      <h4 className={`text-2xl font-semibold leading-snug text-se-green-700 ${oneLineTitle ? 'lg:text-xl lg:leading-snug min-[1152px]:text-[1.4375rem] min-[1152px]:leading-snug' : ''}`}>{card.name}</h4>
      </div>
      <div className="flex flex-1 flex-col">
      {/* Hours line: shaded band instead of the clock icon, to set it apart from the name and blurb (Sergei, Nov 23 2026). */}
      {/* Program length in Fira Sans capitals with even figures (Mitch via Sergei, Dec 12 2026); one band per line, so
          detox and residential get a band each. */}
      <div className="mt-3 flex flex-wrap gap-2">
        {card.meta.split('\n').map((line) => (
          <p key={line} className="rounded-xl bg-se-green-100 px-3 py-2 font-se-display text-[1rem] font-medium uppercase leading-snug tracking-[0.05em] text-se-green-900 [font-variant-numeric:tabular-nums]">
            {line}
          </p>
        ))}
      </div>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-se-ink-muted">{card.blurb}</p>
      <div className="mt-5 grow" aria-hidden="true" />
      {popup ? (
        <>
          <div className="mt-auto border-t border-se-line pt-3">
            <ExpectDialog
              id={popup.id}
              label={expectLabel}
              title={card.name}
              closeLabel={popup.closeLabel}
              footer={
                popup.cta && (
                  <>
                    <CallButton />
                    <a href={popup.cta.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-se-green-700 underline underline-offset-4 hover:text-se-green-800">
                      {popup.cta.label}
                      <span className="sr-only">: {card.name}</span>
                      <ArrowIcon />
                    </a>
                  </>
                )
              }
            >
              {rows}
            </ExpectDialog>
          </div>
        </>
      ) : (
        <details className="group mt-auto border-t border-se-line pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-se-green-800 [&::-webkit-details-marker]:hidden">
            {expectLabel}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-se-line text-se-green-700 transition-transform group-open:rotate-90">
              <ArrowIcon />
            </span>
          </summary>
          <div className="mt-4">{rows}</div>
        </details>
      )}
      </div>
    </li>
  );
}

function Rows({ groups }: { groups: RowGroup[] }) {
  return (
    <div className="grid gap-5">
      {groups.map((group, i) => (
        <div key={group.name ?? i}>
          {group.name && <h5 className="mb-2 font-semibold text-se-green-700">{group.name}</h5>}
          <dl className="grid gap-2.5 text-sm leading-relaxed text-se-ink">
            {group.rows.map(([label, text]) => (
              <div key={label}>
                <dt className="inline font-semibold text-se-green-800">{label}: </dt>
                <dd className="ml-0 inline">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
