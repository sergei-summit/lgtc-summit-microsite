/**
 * All visible copy for the Summit Estate page. Components render what is here
 * and hard-code no copy. Settings (phone, links, group name) live in
 * content/settings.ts.
 *
 * Outpatient-first version (Nov 2026). The page is hosted by LGTC for people
 * who are already LGTC patients or are referred inside LGTC. Order (Sergei,
 * Nov 5 2026): H1, intro, the four feature lines and the summitestate.com
 * link, then the San Jose common-room photo (from go.summitestate.com/outpatient);
 * the badges; Levels of Care as cards (the San Jose card with the lounge
 * photo, the three San Jose cards, then the Palo Alto row with one combined
 * Detox + Residential card); the care-team and who-can-benefit cards;
 * Getting started (steps and the call button); "Where we are" with the two
 * location cards; the footer note (confidentiality line, note, site link).
 * The earlier full-continuum version is kept on the branch
 * lgtc-summit-microsite-full-continuum.
 *
 * Rules: "Summit Estate Recovery Centers" in the footer note and page title,
 * "Summit Estate" elsewhere; no street addresses, licence numbers or clock
 * times; lengths of stay are "typically". No eyebrow labels and no pill chips,
 * except what came from go.summitestate.com (Sergei, Nov 5 2026): the small
 * labels on the two cards, the tag chips on the level cards, and the labels
 * and chips on the two "Where we are" cards.
 * Detox and residential are call-only; the assessment / registration link
 * no longer appears on the page (Sergei, Nov 5 2026). Dual diagnosis stays the clinical
 * core: "mental health, substance use, or both", never mental health alone.
 * Never promise 24/7 or instant answers. Colour is never the only signal:
 * every in-network or higher-level marker also carries a text label.
 * "Complimentary" no longer appears: the band that carried it was deleted on
 * Nov 5 2026.
 */
import type { StaticImageData } from 'next/image';
import { settings } from './settings';
import type { FeatureIconName } from '@/components/FeatureIcon';

import heroPhoto from './images/hero-san-jose-common-room.avif';
import heroPhotoSmall from './images/hero-san-jose-common-room-720.avif';
import sanJosePhoto from './images/location-san-jose.avif';
import paloAltoPhoto from './images/hero-palo-alto-estate.avif';
import therapyPhoto from './images/therapy-office.avif';
import paloAltoPhotoSmall from './images/hero-palo-alto-estate-720.avif';
import paloAltoLocationPhoto from './images/location-palo-alto.avif';
import paloAltoLocationPhotoSmall from './images/location-palo-alto-720.avif';
import sanJoseLocationPhoto from './images/location-san-jose-iop.avif';
import sanJoseLocationPhotoSmall from './images/location-san-jose-iop-720.avif';
import jointCommissionBadge from './images/badge-joint-commission.png';
import carfBadge from './images/badge-carf.png';
import dhcsBadge from './images/badge-dhcs.png';
import legitScriptBadge from './images/badge-legitscript.png';
import sjGroupRoom from './images/sj-group-room.avif';
import sjGroupRoomSmall from './images/sj-group-room-720.avif';
import sjCoffeeBar from './images/sj-coffee-bar.avif';
import sjCoffeeBarSmall from './images/sj-coffee-bar-720.avif';
import sjDiningRoom from './images/sj-dining-room.avif';
import sjDiningRoomSmall from './images/sj-dining-room-720.avif';
import sjBreakoutRoom from './images/sj-breakout-room.avif';
import sjBreakoutRoomSmall from './images/sj-breakout-room-720.avif';
import paLawn from './images/pa-lawn.avif';
import paLawnSmall from './images/pa-lawn-720.avif';
import paLivingRoom from './images/pa-living-room.avif';
import paLivingRoomSmall from './images/pa-living-room-720.avif';
import paPatio from './images/pa-patio.avif';
import paPatioSmall from './images/pa-patio-720.avif';
import paBalcony from './images/pa-balcony.avif';
import paBalconySmall from './images/pa-balcony-720.avif';
import paSauna from './images/pa-sauna.avif';
import paSaunaSmall from './images/pa-sauna-720.avif';
import newsweekBadge from './images/badge-newsweek.avif';
import carrier0 from './images/carriers/uhc.svg';
import carrier1 from './images/carriers/optum.svg';
import carrier2 from './images/carriers/aetna.svg';
import carrier3 from './images/carriers/blueshield.svg';
import carrier4 from './images/carriers/anthem.svg';
import carrier5 from './images/carriers/kp.svg';
import carrier6 from './images/carriers/compsych.svg';
import carrier7 from './images/carriers/carelon.svg';
import carrier8 from './images/carriers/magellan.svg';
import carrier9 from './images/carriers/healthnet.svg';
import carrier10 from './images/carriers/alliance.png';
import carrier11 from './images/carriers/vhp.png';
import carrier12 from './images/carriers/cigna.svg';
import carrier13 from './images/carriers/scfhp.png';

/** `small`: an optional 720px-wide copy that phones download instead of the full photo. */
export type Photo = { src: StaticImageData; alt: string; small?: StaticImageData };
/** A labelled card: small label (kicker), heading and ticked list. */
export type Card = { eyebrow?: string; title: string; points: string[] };
/** A card in the comparison set copied from the microsite's Levels of Care. */
/** A level card: tag chip, name, clock line and blurb; its "What to expect" rows are a Level's rows. */
export type LevelCard = { tag?: string; name: string; meta: string; blurb: string };
/** A "Where we are" card from go.summitestate.com/outpatient: icon, small label, name, one line and chips. */
/** `more`: further photos of the place, shown in a swipeable gallery after `photo` (Mitch via Sergei, Dec 12 2026). */
export type LocationCard = { title: string; photo: Photo; more?: Photo[]; address: string; mapHref: string; link: { label: string; href: string } };

export type Level = {
  id: string;
  name: string;
  /** Approved alias, shown as "Also called …". */
  alias?: string;
  /** Labelled rows, from LGTC's "Structure Without Isolation" block: time commitment, intensity, treatment, who it suits. */
  rows: [string, string][];
};

export type Badge =
  /** An accreditation image that links to the accreditor's own listing or lookup for Summit Estate. */
  | { kind: 'image'; src: StaticImageData; alt: string; href: string }
  | { kind: 'google'; label: string; rating: number };

export const page = {
  subBar: {
    logoLabel: 'Summit Estate',
    navLabel: 'Summit Estate',
    links: [
      { href: '#programs', label: 'Levels of care' },
    ],
  },

  skipLink: 'Skip to programs',

  hero: {
    /** No punctuation inside or at the end of the H1 (Sergei, Nov 5 2026). */
    /** Sergei, Nov 18 2026; sentence case per his Nov 18 note. */
    /** Lead line removed from the H1 (Sergei, Nov 23 2026); empty hides it. */
    titleLead: '',
    /** Sergei, Nov 23 2026 (round 9), his capitals. */
    /** Mitch's wording, approved by Sergei Dec 13 2026 (drops "Integrated"). */
    title: 'Dual Diagnosis care,',
    titleAccent: 'built around your life',
    /** Shortened (Sergei, Nov 23 2026): the first bullet now carries the in-person / remote point. */
    /** Mitch's wording, approved by Sergei Dec 13 2026. */
    text: 'Address mental health and addiction treatment together with convenient outpatient programs both offered in-person or virtually.',
    /** The team line, then three badges in the style of go.summitestate.com/outpatient
     * (Sergei, Nov 14 2026). The earlier PHP/IOP/OP lines repeated the Levels of Care cards and are gone. */
    features: [
      /** Sergei's six lines, in his order (Nov 18 2026). */
      /** `phone`: the three shown on phones, in that order (Sergei, Nov 23 2026); the rest show from sm up. */
      { icon: 'calendar', title: 'Day, evening & remote hybrid formats', phone: 1 },
      /** phoneTitle: on phones the psychiatric-oversight bullet is hidden, so this line carries it there (Sergei, Nov 23 2026). */
      { icon: 'user', title: 'Individualized treatment programs', phone: 3, phoneTitle: 'Psychiatrically guided, individualized treatment programs' },
      { icon: 'shield', title: 'Psychiatric oversight, board-certified teams' },
      { icon: 'barchart', title: 'Intensity matched to your needs' },
      { icon: 'users', title: 'Curated curriculum with family involvement' },
      { icon: 'idcard', title: 'In-network with most major plans', phone: 2 },
    ] as { icon: FeatureIconName; title: string; proof?: string; phone?: 1 | 2 | 3; phoneTitle?: string }[],
    callCard: { title: 'Confidential', note: 'Obligation-free insurance check' },
    /** Google review on the photo in place of the call card (Mitch via Sergei, Dec 12 2026). Quote as Mitch gave it;
     * OK to quote still to be confirmed by Sergei. */
    review: {
      quote: 'Summit Estate filled a missing part of my life that transformed my future.',
      author: 'Chris',
      rating: 5,
      source: 'Google review',
    },
    photo: {
      src: heroPhoto,
      small: heroPhotoSmall,
      alt: 'An open common area with sofas, a glass side table with a potted bromeliad, and a kitchenette behind',
    } satisfies Photo,
  },

  /**
   * Each accreditation badge links to the accreditor's page for Summit Estate
   * (Sergei, Nov 5 2026); the Google reviews chip does not link. Links open in
   * a new tab. Sources: The Joint Commission provider locator entry for
   * "Summit Estate Recovery Centers LLC"; CARF provider 413635 (the San Jose
   * outpatient programs: PHP, IOP, OP, three-year accreditation); DHCS's
   * GeoHub map of SUD recovery treatment facilities, opened on the San Jose
   * center (link supplied by Sergei, Nov 5 2026; DHCS has no per-provider
   * page); LegitScript's website-certification lookup for summitestate.com.
   */
  trust: {
    label: 'Accreditations and reviews',
    /** Sergei, Nov 14 2026: badges are shown without links for now. The hrefs
     * below are kept for future use; set this to true to link them again. */
    linkBadges: false,
    newTab: 'opens in a new tab',
    /** Same file as go.summitestate.com/images/badges/newsweek-americas-best.webp (Mitch via Sergei, Dec 12 2026). */
    newsweek: { src: newsweekBadge, alt: "Newsweek America's Best Addiction Treatment Centers 2025" },
    badges: [
      {
        kind: 'image',
        src: jointCommissionBadge,
        alt: 'The Joint Commission Gold Seal of Approval',
        href: 'https://www.jointcommission.org/en-us/accreditation/behavioral-health-care-and-human-services/provider-locator/596075/612069',
      },
      { kind: 'image', src: carfBadge, alt: 'CARF Accredited', href: 'https://carf.org/provider/summit-estate-recovery-413635/' },
      {
        kind: 'image',
        src: dhcsBadge,
        alt: 'California Department of Health Care Services (DHCS) Certified',
        href: 'https://geohub-cadhcs.hub.arcgis.com/datasets/CADHCS::sud-recovery-treatment-facilities/explore?location=37.301953%2C-122.023584%2C15',
      },
      {
        kind: 'image',
        src: legitScriptBadge,
        alt: 'LegitScript Certified',
        href: 'https://www.legitscript.com/websites/?checker_keywords=summitestate.com',
      },
      { kind: 'google', label: 'Google reviews', rating: 4.5 },
    ] satisfies Badge[],
  },

  /**
   * Two cards just above Getting started (Sergei, Nov 5 2026): the team
   * behind the programs first, then who they are for. Copied from the
   * Summit Estate microsite (go.summitestate.com/microsite); role titles are
   * capitalized per the copy rule, the lists are otherwise the microsite's.
   */
  cards: {
    label: 'Who can benefit and your care team',
    items: [
      {
        title: 'A team, not a single clinician.',
        /** Sergei's five lines (Nov 5 2026) in place of the microsite's six. */
        points: [
          'Medical supervision by addictionologists and psychiatric mental health practitioners',
          'Clinical director providing clinical guidance',
          'Individual therapist',
          'Group facilitators',
          'Case manager',
        ],
      },
    ] satisfies Card[],
    /** In place of the "Who can benefit" card (Sergei, Nov 18 2026, who asked for a therapist and client 1-on-1 photo).
     * Stand-in until he supplies one: the San Jose therapy office from go.summitestate.com/outpatient-backup. */
    photo: {
      src: therapyPhoto,
      alt: 'A therapy office at the San Jose center: a leather sofa and an armchair facing each other across a rug',
    } satisfies Photo,
  },

  /**
   * Levels of Care: one title and the level cards. `outpatient.items` and
   * `higher.items` hold the Intensity / Treatment / Suitable for rows that
   * open under "What to expect"; `cards` holds the rest. Detox and residential
   * are call-only.
   */
  levels: {
    id: 'programs',
    title: 'Outpatient programs \u2013 Co-Occurring Enhanced',
    outpatient: {
      items: [
        {
          id: 'php',
          name: 'Partial hospitalization (PHP)',
          rows: [
            ['Intensity', 'More intensive than IOP: a structured day similar to residential care, without the overnight stay.'],
            ['Treatment', 'Group and individual therapy, psychiatry-guided medication management, skill-building and psychoeducation.'],
            ['Suitable for', 'People who need more structure than IOP but not 24-hour medical supervision, including the step down from residential care.'],
          ],
        },
        {
          id: 'iop',
          name: 'Intensive outpatient (IOP)',
          rows: [
            ['Intensity', 'Less intensive than PHP, more than weekly therapy. Most people keep working.'],
            ['Treatment', 'Group therapy is the core, with individual therapy and skill-building sessions. In person, or hybrid with telehealth sessions when clinically appropriate.'],
            ['Suitable for', 'People with a stable home and support system who need more structure than weekly therapy.'],
          ],
        },
        {
          id: 'outpatient',
          name: 'Outpatient (OP)',
          rows: [
            ['Intensity', 'The lightest level of care: sessions that fit around a full working week.'],
            ['Treatment', 'Individual therapy and psychiatry-guided medication management.'],
            ['Suitable for', 'People stepping down from IOP, or whose needs are met by regular individual care.'],
          ],
        },
      ] satisfies Level[],
    },
    higher: {
      items: [
        {
          id: 'detox',
          name: 'Medical detox',
          rows: [
            ['Intensity', 'The highest level of care: medically supervised withdrawal when stopping is not yet safe at home.'],
            ['Treatment', 'Withdrawal management with psychiatric evaluation and medication management; mental health and substance use treated together from the first day.'],
            ['Suitable for', 'People who need medical support to stop safely before residential or outpatient treatment can begin.'],
          ],
        },
        {
          id: 'residential',
          name: 'Residential treatment',
          rows: [
            ['Intensity', 'Live-in treatment with structure and support around the clock, when home is not yet the right place to recover.'],
            ['Treatment', 'Individual and group therapy with psychiatry-guided medication management: medically integrated, personalized mental health and substance use disorder care in a private, comfortable setting.'],
            ['Suitable for', 'People stepping down from medical detox, or who need more than a day program can give, before continuing in the San Jose programs with the same team.'],
          ],
        },
      ] satisfies Level[],
      /** Sergei's approved wording (Nov 4 2026); shown under the two tiles. */
      /** Info card over the estate photo, like the hero badge over the San
       * Jose photo (Sergei, Nov 5 2026, his wording). */
      /** Sergei, Nov 18 2026: only the PPO line. */
      badge: {
        value: 'Most major PPO policies accepted',
      },
      photo: {
        src: paloAltoPhoto,
        small: paloAltoPhotoSmall,
        alt: 'A two-storey Mediterranean-style house above a landscaped garden with a stone fountain and patio chairs',
      } satisfies Photo,
    },
    /** First of the two assessment prompts; the second is the closing section. The call comes first. */
    /**
     * The level cards (Sergei's brief of Nov 5 2026, adopted the same night):
     * the microsite's card format with this page's headings and positions.
     * Top row: the three San Jose programs; bottom row: the estate photo with
     * its info card, one combined Detox + Residential card and the "Not sure"
     * card. Time commitment sits right under the name as a clock line;
     * Intensity, Treatment and Suitable for (`outpatient.items` and
     * `higher.items` above) open under "What to expect". Only name, tag, clock
     * line and blurb live here.
     */
    cards: {
      /** Sergei, Dec 13 2026. */
      outpatientTitle: 'Summit Estate Recovery Center Outpatient',
      /** The San Jose card from the live page (go.summitestate.com/lgtc-summit-microsite),
       * placed above the three cards (Sergei, Nov 5 2026): the lounge photo,
       * the heading above as its name, and the live page's description. */
      outpatientCard: {
        /** Sergei's text, Nov 18 2026 (no final period, as he wrote it). */
        /** Mitch's text (typos fixed), approved by Sergei Dec 13 2026. */
        text: 'Choose from any variety of outpatient programs that fit your schedule: partial hospitalization, intensive outpatient, outpatient, family therapy, and multi-therapy groups. Receive psychiatry guided medication management and case management at any level.',
        photo: {
          src: sanJosePhoto,
          alt: 'The San Jose outpatient lounge: leather sofas and armchairs around a wooden coffee table',
        } satisfies Photo,
      },
      /** "We Accept Most Major Insurances" block from go.summitestate.com/outpatient-backup
       * (Sergei, Nov 14 2026, preview comment on the San Jose card): same title,
       * carriers, order and logo files as that page. */
      insurance: {
        title: 'We accept most major insurances',
        /** Sergei, Nov 17 2026 (preview comment): logos removed from the page; the list stays here for later use. */
        showLogos: false,
        carriers: [
          { name: 'UnitedHealthcare', logo: carrier0, width: 564, height: 177 },
          { name: 'Optum', logo: carrier1, width: 708, height: 205 },
          { name: 'Aetna', logo: carrier2, width: 186, height: 36 },
          { name: 'Blue Shield of California', logo: carrier3, width: 600, height: 232 },
          { name: 'Anthem Blue Cross', logo: carrier4, width: 605, height: 216 },
          { name: 'Kaiser Permanente', logo: carrier5, width: 486, height: 55 },
          { name: 'ComPsych', logo: carrier6, width: 1184, height: 208 },
          { name: 'Carelon Behavioral Health', logo: carrier7, width: 597, height: 154 },
          { name: 'Magellan Health', logo: carrier8, width: 600, height: 219 },
          { name: 'Health Net', logo: carrier9, width: 652, height: 311 },
          { name: 'Central California Alliance for Health', logo: carrier10, width: 561, height: 561 },
          { name: 'Valley Health Plan', logo: carrier11, width: 1203, height: 215 },
          { name: 'Cigna', logo: carrier12, width: 750, height: 246 },
          { name: 'Santa Clara Family Health Plan', logo: carrier13, width: 840, height: 215 },
        ] satisfies { name: string; logo: StaticImageData; width: number; height: number }[],
      },
      higherTitle: 'Higher level of care',
      expectLabel: 'What to expect',
      closeLabel: 'Close',
      learnMore: { label: 'Learn more', href: 'https://go.summitestate.com/outpatient' },
      /** Text link beside the Call button inside each outpatient popup (Mitch via Sergei, Dec 4 2026). */
      popupLink: { label: 'Learn more about our outpatient programs', href: 'https://go.summitestate.com/outpatient' },
      /** No tag chips on the three program cards (Sergei, Nov 17 2026: "delete abbreviations here"). */
      cards: {
        php: {
          name: 'Partial hospitalization program (PHP)',
          meta: '5 days / wk \u2022 4\u20136 hrs / day',
          blurb: 'Also called day treatment or high-intensity outpatient. Structured treatment most weekdays, home every evening: the highest level of outpatient care.',
        },
        iop: {
          name: 'Intensive outpatient program (IOP)',
          meta: '3\u20135 days / wk \u2022 3 hrs / day',
          blurb: 'Day, evening or hybrid options. Structured clinical care that fits around work, school and family.',
        },
        outpatient: {
          name: 'Outpatient therapy program (OP)',
          meta: '1+ days / wk \u2022 1+ hr / day \u2022 ongoing',
          blurb: 'Individual therapy, curated groups and medication management for people who are stable and want to stay on track.',
        },
      } as Record<string, LevelCard>,
      combined: {
        /** Sergei, Nov 18 2026: no tag chip; his capitals kept. */
        name: 'Palo Alto \u00b7 Detox & Residential (DTX/RTC)',
        /** Two separate bands (Mitch via Sergei, Dec 12 2026): one line per program. */
        meta: 'Detox \u00b7 typically 7\u201310 days\nResidential \u00b7 typically 3\u20134 weeks',
        blurb: 'Medically supervised Detoxification and Residential treatment on the private Palo Alto estate, for when recovery is not yet safe at home.',
      } satisfies LevelCard,
      /** Not shown since Nov 14 2026 (Sergei removed the card); kept for later use. */
      notSure: {
        title: 'Not sure what you need?',
        text: 'The level of care is set after an assessment with a therapist and a review by our clinical director. One call starts it, and admissions can check what your insurance covers.',
      },
    },
  },

  /**
   * Closing section, on the dark band: the three steps carry the LGTC points
   * (one registration, psychiatry built in, one team across levels), then the
   * primary pair of buttons, one quiet line for detox and residential, and
   * the small print. #verify is where "Get started" jumps.
   */
  /** Rebuilt after lgtcgroup.com/services/psychotherapy ("Process pathway", three
   * numbered steps, then a text + form split), with the callback form from
   * go.summitestate.com/outpatient (Sergei, Nov 23 2026). */
  gettingStarted: {
    id: 'get-started',
    title: 'Getting started is easy',
    /** One block (Sergei, Nov 23 2026: the steps and the "Request a callback" block sat next to each other and
     * repeated): the three steps on the left of the green block, the form on the right. Step 1 carries the phone
     * number, so the separate "Call us at … or complete the short form" sentence is gone. `{phone}` is replaced
     * by the call link. */
    lead: 'We can help you assess if one of these programs is a good option for you.',
    /** LGTC's wording beside their form (lgtcgroup.com/services/mental-health-and-substance-use-recovery-program), in place of
     * the three steps (Sergei, Dec 13 2026). `{phone}` is replaced by the call link. */
    contact: 'Call us at {phone} or complete the contact form for additional information.',
    steps: [
      {
        title: 'Request a callback',
        text: 'Send the short form, or call {phone}. It takes about a minute.',
      },
      {
        title: 'Phone intake',
        text: 'Our admissions coordinator calls you to verify your insurance coverage and schedule your initial consultation.',
      },
      {
        title: 'Initial consultation',
        text: 'Meet our integrated clinical team to plan your treatment together.',
      },
    ],
    /** Every "Request a callback" button lands on the form itself. */
    formId: 'callback',
    /** Only the crisis line since Nov 23 2026 (Sergei): the form has no free-text field, so "don't include sensitive medical details" made no sense. */
    crisis: 'If you are in crisis, call or text 988.',
    form: {
      name: 'Name',
      phone: 'Phone',
      helpForLegend: 'Are you looking for yourself or a loved one?',
      myself: 'Myself',
      lovedOne: 'Loved one',
      myselfNote: 'A few details off your insurance card and we can verify the benefits before we call you back.',
      lovedOneNote: 'If you have their insurance card handy, these help us check their benefits. All three are optional, so skip any you don\u2019t know.',
      dob: 'Your date of birth',
      provider: 'Insurance provider',
      memberId: 'Policy / member ID',
      lovedOneDob: 'Their date of birth',
      lovedOneProvider: 'Their insurance provider',
      lovedOnePolicyId: 'Their policy ID',
      submitVerify: 'Verify my insurance',
      submitCallback: 'Request a callback',
      smallPrint: 'All communication is confidential. Submitting this does not commit you to treatment.',
      successTitle: 'That is all we need.',
      successTextBefore: 'Someone from admissions will call you back shortly. If you would rather not wait, call',
      sending: 'Sending…',
      failTitle: 'Sorry, your request did not go through.',
      failTextBefore: 'Please try again, or call admissions now at',
      again: 'Submit another response',
    },
  },


  actions: {
    /** The visible label; the number follows it. */
    callPrefix: 'Call',
    /** The second contact action; every one of these buttons jumps to the form block (Sergei, Nov 23 2026). */
    callback: 'Request a callback',
    /** Its label in the top bar on very narrow phones. */
    callbackShort: 'Callback',
    /** Its label in the top bar on phones, beside "Call now" (Sergei, Nov 23 2026). */
    callbackBar: 'Request callback',
    /** The sub-bar button's label on phones, as on summitestate.com (Sergei, Nov 17 2026). */
    callNow: 'Call now',
    /** LGTC's online registration form, framed as the assessment request. Not shown since Nov 5 2026 (Sergei removed the button from the closing section); kept for the RegisterButton. */
    register: 'Request a confidential assessment',
    /** Jan's preferred click-through (Nov 5 2026): the quiet text link in the hero. */
    siteLink: 'Learn more about Summit Estate at summitestate.com',
  },

  /** The very bottom of the page, under "Where we are" (Sergei, Nov 5 2026): the confidentiality line, the note and the link. */
  footerNote: {
    text: `Summit Estate Recovery Centers. Dual-diagnosis care for adults, in a collaborative partnership under the guidance and oversight of ${settings.groupName}.`,
    /** A button since Nov 18 2026 (Sergei). */
    fullSiteLink: 'Explore Summit Estate',
  },

  /**
   * "Where we are" from go.summitestate.com/outpatient (Sergei, Nov 5 2026),
   * after Getting started. Copy as on that page, with three changes:
   * capitalization per the house rule, no "Virtual IOP anywhere in
   * California" (this page names telehealth only as part of Hybrid IOP), and
   * no "Adults 28+" (Sergei, Nov 5 2026).
   */
  whereWeAre: {
    eyebrow: 'Where we are',
    title: 'In the heart of Silicon Valley.',
    /** Directory style after lgtcgroup.com/locations (Sergei, Nov 18 2026):
     * photo, name, address, phone, Call now and Learn more. No text line, chips or map. */
    items: [
      {
        /** One line, same style for both (Sergei, Nov 18 2026). */
        /** Mitch's name, approved by Sergei Dec 13 2026. */
        title: 'Outpatient',
        photo: { src: sanJoseLocationPhoto, small: sanJoseLocationPhotoSmall, alt: 'Lounge at the Summit Estate outpatient center in San Jose' },
        /** From go.summitestate.com/outpatient (Summit-Landing-Pages public/images/outpatient). */
        more: [
          { src: sjGroupRoom, small: sjGroupRoomSmall, alt: 'Group room with leather recliners arranged in a circle' },
          { src: sjBreakoutRoom, small: sjBreakoutRoomSmall, alt: 'Breakout room with a sofa, an armchair and a small dining table' },
          { src: sjDiningRoom, small: sjDiningRoomSmall, alt: 'Dining room with a long table and colourful paintings' },
          { src: sjCoffeeBar, small: sjCoffeeBarSmall, alt: 'Coffee bar with an espresso machine and a wine fridge' },
        ],
        address: '7280 Blue Hill Dr, San Jose, CA 95129',
        mapHref: 'https://maps.google.com/?cid=7032103815367785378',
        link: { label: 'Learn more', href: 'https://go.summitestate.com/outpatient' },
      },
      {
        /** Mitch's name, approved by Sergei Dec 13 2026. */
        title: 'Residential Detox',
        photo: { src: paloAltoLocationPhoto, small: paloAltoLocationPhotoSmall, alt: 'Entrance of the Summit Estate residential estate in Palo Alto' },
        /** From go.summitestate.com/landing (Summit-Landing-Pages public/images/palo-alto). */
        more: [
          { src: paLawn, small: paLawnSmall, alt: 'Garden lawn with lounge chairs below the house' },
          { src: paLivingRoom, small: paLivingRoomSmall, alt: 'Living room with orange sofas and a fireplace' },
          { src: paPatio, small: paPatioSmall, alt: 'Patio with blue-cushioned chairs among trees' },
          { src: paBalcony, small: paBalconySmall, alt: 'Covered balcony with armchairs and a view of the hills' },
          { src: paSauna, small: paSaunaSmall, alt: 'Wood-panelled sauna' },
        ],
        address: '4145 Old Adobe Rd, Palo Alto, CA 94306',
        mapHref: 'https://maps.google.com/?cid=12385558053705677330',
        link: { label: 'Learn more', href: 'https://go.summitestate.com/landing' },
      },
    ] satisfies LocationCard[],
  },

  /** Phone bar: Call, plus Get started, which jumps to the closing section. */
  /** "Getting started" was removed (Sergei, Nov 18 2026), so the second button jumps to the programs. */
  mobileBar: { label: 'Call or see programs', secondary: { href: '#programs', label: 'Our programs' } },
} as const;

export type PageContent = typeof page;
