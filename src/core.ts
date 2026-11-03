import { DOMESTIC_RULE, FREE_MOVEMENT_EU } from './shared';
import type { Destination } from './types';

export const CORE_DESTINATIONS: Destination[] = [
  {
    id: 'us',
    name: 'United States',
    sources: [
      {
        label: 'U.S. Department of State: temporary worker visas',
        url: 'https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html',
      },
      {
        label: 'USCIS: O and P categories for artists and entertainers',
        url: 'https://www.uscis.gov/working-in-the-united-states/temporary-workers',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid shows need a work visa, full stop',
      summary:
        'The US does not allow visitor entry (ESTA or a B-1/B-2 visa) to cover paid performances. Touring artists use petition-based categories: O-1B for individuals with extraordinary ability, P-1B for internationally recognized groups, P-2 for reciprocal exchange programs, or P-3 for culturally unique acts. A US employer, agent, or promoter files the USCIS petition first, and the visa or admission follows that approval.',
      points: [
        'O-1B is for solo artists and band leaders with evidence of extraordinary ability (press, chart history, notable credits).',
        'P-1B is for members of an internationally recognized group performing together.',
        'P-2 covers reciprocal exchange programs, the common one being the AFM/CFM exchange for Canadian musicians.',
        'P-3 covers performers in culturally unique programs.',
        'B-1/B-2 or ESTA covers meetings, promo, and conferences, not paid shows; even unpaid showcases at ticketed events are a known border flashpoint.',
        'The USCIS petition comes before the consular visa or border admission, so start months ahead of the first date.',
      ],
      crewNote:
        'Essential support staff travel on the companion categories: O-2 for O-1 support personnel and P-1S/P-2S/P-3S for essential P-visa crew. File them in the same petition cycle; crew cannot enter as visitors to work the shows.',
    },
    overrides: {
      us: DOMESTIC_RULE,
      ca: {
        verdict: 'work_authorization',
        headline: 'Petition still required, but no consular visa step',
        summary:
          'Canadian citizens still need an approved USCIS petition to perform paid shows in the US, but skip the consular visa appointment: the approval is presented at the border or airport. The P-2 reciprocal exchange run by the American Federation of Musicians and the Canadian Federation of Musicians is the standard route for working Canadian bands.',
        points: [
          'P-2 via the AFM/CFM reciprocal exchange is the usual classification for Canadian musicians on tour.',
          'No consular visa is needed: the approved petition is shown to CBP at entry.',
          'O-1B and P-1B work the same way for Canadians as for other nationalities.',
          'B-1 entry covers meetings and promo only, never a paid performance.',
        ],
        crewNote:
          'Canadian crew need the matching support classification (O-2 or a P-support category) filed with the petition; they cannot cross as visitors to work a paid show.',
      },
    },
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    sources: [
      {
        label: 'GOV.UK: permitted paid engagements as a Standard Visitor',
        url: 'https://www.gov.uk/standard-visitor/paid-engagement-event',
      },
      {
        label: 'GOV.UK: Temporary Work, Creative Worker visa',
        url: 'https://www.gov.uk/creative-worker-visa',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Short paid gigs can ride the visitor route; tours need sponsorship',
      summary:
        'The UK lets a visiting professional do one permitted paid engagement (PPE) inside Standard Visitor rules: a pre-arranged paid performance for a UK organization, completed within one month of arrival. Visa-exempt nationalities do not apply for a visa in advance but do need a written invitation, and most now need a UK ETA before travel. Tours and longer engagements use the Temporary Work, Creative Worker route with a certificate of sponsorship from a licensed UK sponsor; eligible non-visa nationals working under three months can use the Creative Worker concession with just the certificate.',
      points: [
        'PPE: invited by a UK organization, agreed in writing before travel, and finished within one month of arrival.',
        'Creative Worker visa: certificate of sponsorship from a licensed UK sponsor, covering tours and longer runs.',
        'Creative Worker concession: non-visa nationals working under three months may enter on the sponsorship certificate without applying for the visa itself.',
        'A plain Standard Visitor entry covers promo, meetings, and unpaid showcases, not paid shows.',
        'Most visa-exempt visitors now need a UK ETA (a low-cost online authorization) before boarding, including when entering for a PPE.',
      ],
      crewNote:
        'Crew generally cannot use the PPE route for technical work. Touring crew are normally treated as creative workers, so they belong on the sponsor\u2019s certificate of sponsorship for the engagement.',
    },
    overrides: {
      uk: DOMESTIC_RULE,
    },
  },
  {
    id: 'schengen',
    name: 'Schengen area',
    note: 'one entry covering the border-free European zone; Ireland is separate',
    sources: [
      {
        label: 'European Union: short-stay rules and ETIAS status',
        url: 'https://travel-europe.europa.eu/etias_en',
      },
      {
        label: 'EU Immigration Portal: national work rules',
        url: 'https://immigration-portal.ec.europa.eu/',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Visa-free short stays, but work rules are set per country',
      summary:
        'Visa-exempt passports can move around the Schengen area for up to 90 days in any 180 for tourism and business. There is no Schengen-wide work permit: whether a paid gig is allowed without a national permit is decided country by country. Several states exempt short guest performances by visiting artists, others expect authorization, and a single routing can cross both kinds on the same day.',
      points: [
        'The 90/180 clock counts the whole zone, not each country: days in France and Germany add together.',
        'Work authorization is national law, so check every country on the routing, not just the port of entry.',
        'Some members (Germany and France among them) allow certain short guest performances without a permit, each with its own conditions and day limits.',
        'Longer engagements or local employment need a national work visa or permit from that specific country.',
        'ETIAS, a low-cost online travel authorization rather than a visa, is launching for visa-exempt nationals; check the official ETIAS site for whether it applies to your dates.',
      ],
      crewNote:
        'Crew ride on the same national rules as the artists, but some countries\u2019 exemptions cover only the performers. Check whether technicians and tour managers are included in each country on the routing.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'ie',
    name: 'Ireland',
    note: 'EU member, but not in the Schengen zone',
    sources: [
      {
        label: 'Irish Immigration: performance or tournament permission',
        url: 'https://www.irishimmigration.ie/coming-to-work-in-ireland/what-are-my-options-for-working-in-ireland/coming-to-work-for-less-than-90-days/performance-tournament-visa/',
      },
      {
        label: 'Irish Immigration: Atypical Working Scheme',
        url: 'https://www.irishimmigration.ie/coming-to-work-in-ireland/what-are-my-work-visa-options/applying-for-a-long-stay-employment-visa/atypical-working-scheme/',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Paid gigs up to 14 days use a performance permission',
      summary:
        'Ireland is in the EU but outside Schengen. Visa-exempt nationals (the US, Canada, Australia, New Zealand, Japan and others) can visit for up to 90 days, and a paid performance or event lasting 14 days or less is covered by the performance or tournament route: visa-required nationalities apply for the short-stay visa in advance, while visa-exempt travellers request the equivalent permission at the border with the contract and invitation in hand. Longer runs or repeat paid visits go through the Atypical Working Scheme.',
      points: [
        'Up to 14 days: the performance/tournament permission covers a paid show or event; carry the contract and invitation.',
        'Over 14 days, or a second paid engagement inside 90 days: apply under the Atypical Working Scheme before travel.',
        'Visa-required nationalities apply for the short-stay Performance or Tournament visa; visa-exempt travellers get the same permission assessed at the border.',
        'Ireland is not Schengen: Dublin dates do not spend your 90/180 Schengen allowance, and vice versa.',
      ],
      crewNote:
        'Cover essential crew in the same paperwork as the performers: named in the contract presented at the border, or included in the Atypical Working Scheme applications for longer engagements.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
      uk: {
        verdict: 'free_movement',
        headline: 'Common Travel Area: live and work freely',
        summary:
          'The Common Travel Area predates the EU and survives Brexit: UK citizens can live and work in Ireland without a visa or permit, including paid performances.',
        points: [],
      },
    },
  },
  {
    id: 'ca',
    name: 'Canada',
    sources: [
      {
        label: 'IRCC: working without a permit, performing artists',
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/work-without-permit/arts.html',
      },
      {
        label: 'Justice Laws: Immigration and Refugee Protection Regulations, s.186',
        url: 'https://www.laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-186.html',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Most gigs are work-permit exempt, bars and clubs included',
      summary:
        'Under Canada\u2019s International Mobility Program (Immigration and Refugee Protection Regulations s.186(g)), foreign performing artists and their essential crew can play time-limited engagements without a work permit. Since 2014 that covers bars, restaurants, and similar venues too. The main carve-outs are film, TV, and broadcast work, Canadian-based productions, and gigs where you are an employee of the contracting organization.',
      points: [
        'The exemption covers the act and its essential crew on a foreign-based production, for a time-limited engagement.',
        'It does not cover film, TV, or radio production work, or being employed by the Canadian promoter or venue.',
        'Work-permit exempt is not entry exempt: you may still need an eTA or visitor visa to get in, depending on citizenship.',
        'Carry contracts and the itinerary; the border officer makes the call on entry.',
      ],
    },
    overrides: {
      ca: DOMESTIC_RULE,
      us: {
        verdict: 'permit_free_gigs',
        headline: 'Most gigs are work-permit exempt, and no eTA for Americans',
        summary:
          'US citizens get the friendliest version of Canada\u2019s rules: the s.186(g) exemption covers foreign performing artists and essential crew for time-limited engagements (bars and restaurants included), and Americans need only a valid passport at the border, no eTA or visa. The carve-outs still apply: no film/TV/radio production work and no employment relationship with the contracting venue or promoter.',
        points: [
          'US citizens need only a passport; no eTA or visitor visa applies.',
          'The exemption covers the act and its essential crew for a time-limited engagement.',
          'Film, TV, and broadcast work, Canadian-based productions, and employed relationships still need permits.',
          'Carry contracts and the itinerary; the border officer makes the call on entry.',
        ],
      },
    },
  },
  {
    id: 'jp',
    name: 'Japan',
    sources: [
      {
        label: 'Ministry of Foreign Affairs of Japan: Entertainer working visa',
        url: 'https://www.mofa.go.jp/j_info/visit/visa/long/visa3.html',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid performances need Entertainer status',
      summary:
        'Temporary visitor status, which is what visa-waiver nationalities get for short stays, does not permit paid performances. Touring artists need Entertainer (\u8208\u884c) status of residence, which is built on a Certificate of Eligibility arranged by the Japanese promoter or inviting organization before the visa is issued. The same requirement covers accompanying tour staff; only properly documented unpaid promo can sometimes ride the visitor route.',
      points: [
        'Entertainer status: the Japanese sponsor or promoter obtains a Certificate of Eligibility, then the visa is applied for at a consulate.',
        'Non-performing members travelling with the act (tour managers, sound technicians) also need a CoE-based status; they are not covered as tourists.',
        'Issued stay periods run from 15 days up to 3 years depending on the engagement.',
        'Internationally well-known entertainers may have a streamlined application without a prior CoE; ask the consulate handling the case.',
      ],
      crewNote:
        'Per the Japanese consulates, accompanying staff such as tour managers and sound technicians must obtain the same CoE-based Entertainer visa as the performers; there is no crew exception.',
    },
    overrides: {
      jp: DOMESTIC_RULE,
    },
  },
  {
    id: 'au',
    name: 'Australia',
    sources: [
      {
        label: 'Home Affairs: Temporary Activity visa (subclass 408), entertainment',
        url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-activity-408/entertainment-activities',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Performers need a 408 Entertainment visa',
      summary:
        'Australia\u2019s visitor options (Visitor visa, ETA, eVisitor) expressly exclude entertainment work, so the Temporary Activity visa (subclass 408) in the Entertainment stream is the standard door for touring artists and production staff. An Australian sponsor or supporting organization, usually the promoter, is part of the application.',
      points: [
        'Subclass 408 (Entertainment) covers performers, production, and support staff for the engagement period.',
        'The application relies on an approved Australian temporary activities sponsor or a supporting organization.',
        'Visitor visas, ETA, and eVisitor all exclude paid performance.',
        'Apply before travel; assessment times vary, so check the official page when planning.',
      ],
      crewNote:
        'Production and support staff are covered by the same 408 Entertainment stream, so crew should be folded into the same sponsored application as the artists where possible.',
    },
    overrides: {
      au: DOMESTIC_RULE,
      nz: {
        verdict: 'permit_free_gigs',
        headline: 'Work rights on arrival for New Zealand citizens',
        summary:
          'New Zealand passport holders are granted a Special Category Visa (subclass 444) when they land in Australia, which permits living and working there, including paid performances, with no advance application. Character and health conditions apply, so check eligibility if there is history that could complicate entry.',
        points: [
          'No advance application: the subclass 444 is issued on arrival.',
          'It covers paid performances and work generally, not just the shows.',
        ],
      },
    },
  },
  {
    id: 'nz',
    name: 'New Zealand',
    sources: [
      {
        label: 'Immigration New Zealand: Entertainers Work Visa',
        url: 'https://www.immigration.govt.nz/work/requirements-for-work-visas/how-long-you-can-work-on-work-visas/how-long-you-can-stay-on-a-specific-purpose-work-visa/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Entertainers need a work visa, even for short tours',
      summary:
        'New Zealand requires performing artists, entertainers, and entertainment-industry crew to hold an Entertainers Work Visa (a Specific Purpose or Event work visa) for public or private performances. The NZ promoter, employer, or production company co-completes the application, and short engagements or accredited productions have streamlined paperwork.',
      points: [
        'The Entertainers Work Visa covers performers, production crew, and support personnel for the engagement.',
        'The promoter or employer completes the employer sections of the INZ application.',
        'Engagements of 14 days or less, or work for accredited entertainment employers, skip the industry-referral step.',
        'A visitor visa or NZeTA permits tourism only, not performing.',
      ],
      crewNote:
        'Crew are expressly covered by the Entertainers Work Visa, so include technicians and tour staff in the same round of applications rather than relying on visitor status.',
    },
    overrides: {
      nz: DOMESTIC_RULE,
      au: {
        verdict: 'permit_free_gigs',
        headline: 'Residence-class entry for Australian citizens',
        summary:
          'Australian citizens (and eligible Australian permanent residents) are generally granted a resident visa on arrival in New Zealand and can live and work there, including paid performances, without applying in advance.',
        points: [
          'No advance application: residence is granted on arrival, subject to character requirements.',
          'Covers work generally, so touring performances are included.',
        ],
      },
    },
  },
  {
    id: 'mx',
    name: 'Mexico',
    sources: [
      {
        label: 'Instituto Nacional de Migraci\u00f3n (INM)',
        url: 'https://www.gob.mx/inm',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Visitor entry does not cover paid shows; get an artist permit',
      summary:
        'Many nationalities (the US, Canada, UK, EU, Japan, Australia, New Zealand and others) can enter Mexico as visitors for up to 180 days, but paid performances need advance authorization. The standard route is the Visitante Artista o Deportista (artist or sportsperson visitor) entry permit, or a visitor visa with permission for paid activities, applied for by the Mexican promoter or employer at the INM before travel.',
      points: [
        'The promoter or Mexican employer files the application with INM inside Mexico; you cannot self-apply at the border.',
        'Once INM authorizes it, the visa or entry step is completed per the authorization instructions.',
        'Playing a paid show on a plain FMM tourist entry risks refusal of entry or removal.',
      ],
      crewNote:
        'Crew should be named in the promoter\u2019s INM application too; a tourist entry does not cover technicians working the shows.',
    },
  },
];
