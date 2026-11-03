import type { Destination } from './types';

export const MIDDLE_EAST_AFRICA: Destination[] = [
  {
    id: 'ae',
    name: 'United Arab Emirates',
    sources: [
      {
        label: 'UAE government portal: work permits (MOHRE)',
        url: 'https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/work-permits',
      },
      {
        label: 'ICP: visit visa categories including events and entertainment',
        url: 'https://icp.gov.ae/en/media-center/identity-citizenship-customs-and-port-security-adds-four-new-visit-visa-categories-and-updates-conditions-and-durations-of-existing-visas/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid gigs route through a sponsor-arranged work permit',
      summary:
        'Tourist and visit entry does not cover paid performances in the UAE. A paid show typically needs two layers handled by the local side: a MOHRE work permit (the mission or temporary permit is the usual fit for short engagements) and the emirate\u2019s event or entertainment permit, which in Dubai and Abu Dhabi is arranged by the promoter, venue, or a licensed entertainment entity. ICP\u2019s newer visit categories cover attending events for leisure, not performing for pay.',
      points: [
        'UAE labour law makes it illegal to work, including paid performing, without a valid work permit issued by MOHRE.',
        'The mission work permit is the usual fit for a one-off gig: a UAE establishment brings the artist in for a specific temporary job.',
        'The promoter or venue also secures the event permit from the emirate\u2019s tourism or culture authority, so Dubai and Abu Dhabi dates carry local licensing on top of immigration.',
        'Visit and events visas issued through ICP are for attending festivals and events, not for being the paid act.',
        'GCC nationals work under different rules; for everyone else the paperwork is promoter-led and cannot be self-arranged at the border.',
      ],
      crewNote:
        'Crew and technicians working the show need to be covered by the same sponsor-arranged permits; a tourist or visit entry does not cover production work.',
    },
  },
  {
    id: 'sa',
    name: 'Saudi Arabia',
    sources: [
      {
        label: 'Saudi Ministry of Foreign Affairs: visa services portal',
        url: 'https://visa.mofa.gov.sa/',
      },
      {
        label: 'Saudi eVisa portal (official)',
        url: 'https://visa.visitsaudi.com/',
      },
      {
        label: 'General Entertainment Authority: regulations',
        url: 'https://gea.gov.sa/en/entertainment-sector/regulations/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Performing is licensed work, not covered by the tourist eVisa',
      summary:
        'Saudi Arabia\u2019s tourist eVisa lets eligible nationalities attend concerts and events, but it does not authorize performing for pay. A paid show typically runs through a Saudi-licensed organizer: the General Entertainment Authority licenses the performance itself, and the artist\u2019s stay is tied to a sponsored work or event visa arranged by the local side. Visa-required nationalities follow the same sponsored framework through consular visas.',
      points: [
        'The GEA licenses entertainment events and artist appearances, so commercial performances carry a licensing layer beyond immigration.',
        'Short paid engagements typically use a temporary work visa or event-linked entry sponsored by the Saudi organizer.',
        'Eligible passports (the US, UK, EU and others) can get the tourist eVisa to attend shows; performing needs the sponsored route.',
        'Working on a tourist or business visit visa risks fines and removal; the promoter files the paperwork inside the Kingdom.',
      ],
      crewNote:
        'Production crew should be covered under the organizer\u2019s licensing and sponsored visas alongside the artists, not on tourist eVisas.',
    },
  },
  {
    id: 'qa',
    name: 'Qatar',
    sources: [
      {
        label: 'Ministry of Interior: Expatriates Affairs (visas and permits)',
        url: 'https://portal.moi.gov.qa/wps/portal/MOIInternet/departmentcommittees/expatriatesaffairs',
      },
      {
        label: 'Qatar Tourism: visas and entry',
        url: 'https://visitqatar.com/intl-en/plan-your-trip/visas',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid performances need a sponsor-arranged work permit',
      summary:
        'Qatar requires a work permit under a local sponsor for any remunerated activity, and a paid performance is no exception. The Qatari promoter or venue acts as sponsor and arranges the authorization with the Ministry of Interior and labour authorities before the artist performs. Visa-free or visa-on-arrival entry, which many Western passports get for tourism, covers attending events only.',
      points: [
        'Any paid work requires a valid work permit under a Qatar-registered sponsor.',
        'The sponsor, usually the promoter or venue, files the permit; there is no self-serve artist visa.',
        'Visa-free and visit-visa entry covers meetings, promo and attending events, not paid shows.',
        'Short engagements still follow the sponsor route; Qatar has no permit-free performance exemption.',
      ],
      crewNote:
        'Technical crew working the show should be covered under the same sponsor\u2019s permits as the performers.',
    },
  },
  {
    id: 'il',
    name: 'Israel',
    sources: [
      {
        label: 'Population and Immigration Authority: visa types',
        url: 'https://israel-entry.piba.gov.il/visa-option/',
      },
      {
        label: 'Ministry of Foreign Affairs: work visa application',
        url: 'https://embassies.gov.il/los-angeles/en/services/foreign-citizens/application-work-visa-israel',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Officially a B/1 work visa for paid gigs',
      summary:
        'The official position is that performing for pay is work: tourist status (B/2, or the ETA-IL authorization used by visa-exempt passports) does not permit it. Performing artists invited to Israel are listed under the work-visa route, where the Israeli promoter or host files with the Population and Immigration Authority, approval is sent to a consulate, and the B/1 work visa is issued. Some short artist engagements are processed as a specially authorized visitor visa on a Ministry of Culture recommendation, but that is still advance clearance rather than something to rely on at the border.',
      points: [
        'The Israeli host applies to the Population and Immigration Authority inside Israel; the consular visa follows that approval.',
        'B/2 tourist status and ETA-IL cover tourism and meetings only; a paid gig needs the authorized route.',
        'Very short engagements are sometimes issued an authorized B/2 after a Ministry of Culture and Sports recommendation, handled by the promoter.',
        'Acts have historically entered as tourists, but playing a paid show on that status risks refusal of entry or removal.',
      ],
      crewNote:
        'Crew and technicians should be included in the promoter\u2019s authority application; tourist entry does not cover working the shows.',
    },
  },
  {
    id: 'tr',
    name: 'Turkey',
    sources: [
      {
        label: 'Ministry of Foreign Affairs: visa types',
        url: 'https://www.mfa.gov.tr/general-information-about-turkish-visas.en.mfa',
      },
      {
        label: 'Official Turkish e-Visa portal',
        url: 'https://www.evisa.gov.tr/en/',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Short cultural gigs usually skip the work permit',
      summary:
        'Turkey splits performing by length and route: the visa list includes a cultural-artistic activity category under tourist and business entry, and short artistic engagements, typically up to one month, are exempt from the work-permit requirement. Longer or employed engagements use the working visa for assigned artists, backed by a Ministry of Labour work permit that a Turkish employer obtains. Many touring passports enter visa-free or on the e-Visa, which covers the stay while the cultural-activity category covers the gig.',
      points: [
        'Up to about one month: cultural and artistic activities are generally treated as work-permit exempt, so festival slots and one-off gigs ride the visitor route.',
        'Longer engagements or an employment relationship: the working visa for assigned artists plus a Ministry of Labour work permit applies.',
        'Entry status still matters: visa-exempt passports enter directly, while others use the official e-Visa or a consular visa.',
        'Larger commercial productions may still route through organizer-arranged permits, so confirm with the promoter on borderline engagements.',
      ],
      crewNote:
        'Crew are usually folded into the same cultural-activity treatment on short engagements; technicians on longer or employed runs need the same work permits as the artists.',
    },
  },
  {
    id: 'za',
    name: 'South Africa',
    sources: [
      {
        label: 'Department of Home Affairs ETA FAQ: Section 11(2) authorization',
        url: 'https://eta.dha.gov.za/faq',
      },
      {
        label: 'DIRCO: Section 11(2) visitor visa requirements',
        url: 'https://dirco.gov.za/ottawa/section-11-2-visa/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Performing needs a visitor visa with work authorization',
      summary:
        'South Africa treats a paid performance as work regardless of length: the Department of Home Affairs issues a section 11(2) visitor\u2019s visa, a short-term authorization to work tied to a specific engagement, to people in the entertainment industry travelling through to perform. Visa-exempt nationalities can enter as tourists without applying in advance, but that status does not cover the gig; the 11(2) authorization is applied for at a South African mission before travel.',
      points: [
        'Section 11(2) is a visitor\u2019s visa endorsed with authorization to conduct work, limited to a specific engagement and up to 90 days.',
        'The application relies on invitation letters from both the foreign act and the registered South African host or promoter.',
        'Performing on any stage without the authorization is an offence under the Immigration Act, per Home Affairs.',
        'Tourist or visa-exempt entry, and the new ETA, do not permit work; the endorsement must be in place before performing.',
      ],
      crewNote:
        'Crew working the shows need the same 11(2) authorization; the host letters should name the travelling team, not just the performers.',
    },
  },
  {
    id: 'ma',
    name: 'Morocco',
    sources: [
      {
        label: 'Consular portal of Morocco (Ministry of Foreign Affairs)',
        url: 'https://www.consulat.ma/en',
      },
      {
        label: 'Acc\u00e8s Maroc: official e-visa platform',
        url: 'https://www.acces-maroc.ma/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Any paid activity needs prior work authorization',
      summary:
        'Morocco requires authorization for remunerated work even of short duration, and that covers paid performances. The Moroccan employer or promoter obtains it through the Ministry of Labour\u2019s foreign-contract process or the short-term work authorization for brief engagements, and the artist\u2019s stay then follows the visa or registration steps on the consular portal. Tourist entry, which many passports get visa-free for up to three months, does not cover performing for pay.',
      points: [
        'Remunerated activity requires a work authorization sponsored by a Moroccan entity; there is no performer exemption.',
        'Short engagements use the short-term work authorization, while longer or employed work uses the foreign employment contract validated by the Ministry of Labour.',
        'Visa-exempt nationalities can visit for up to about three months for tourism, but a paid show needs the authorization regardless of entry status.',
        'The sponsor handles the application inside Morocco; nothing can be arranged at the border.',
      ],
      crewNote:
        'Crew and technicians should be covered under the promoter\u2019s authorization; tourist entry does not cover working the production.',
    },
  },
  {
    id: 'ke',
    name: 'Kenya',
    sources: [
      {
        label: 'Directorate of Immigration Services: Special Pass',
        url: 'https://immigration.go.ke/kenya-special-pass/',
      },
      {
        label: 'Official Kenya eTA portal',
        url: 'https://www.etakenya.go.ke/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid performances run on the Special Pass',
      summary:
        'Kenya requires a work pass for performing, whether paid or unpaid: the Special Pass, issued by the Directorate of Immigration Services, covers foreigners temporarily conducting a business, trade or profession, which is the category Kenyan missions point performers to for short engagements. The application runs through the Kenyan host organization, and the eTA that replaced visas for most visitors authorizes the journey only, not work.',
      points: [
        'The Special Pass covers short professional engagements, including performances, for a limited stay.',
        'The application uses Form 32 with a cover letter from the Kenyan organization hosting the engagement.',
        'Kenya now uses an eTA instead of visas for most travellers; it permits travel only and does not allow performing.',
        'Playing a paid show without a pass risks enforcement at the venue or at exit.',
      ],
      crewNote:
        'Crew should be covered under the same Special Pass applications as the artists; an eTA alone does not authorize production work.',
    },
  },
];
