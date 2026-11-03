import type { Destination } from './types';

export const ASIA_PACIFIC: Destination[] = [
  {
    id: 'kr',
    name: 'South Korea',
    sources: [
      {
        label: 'Korea Visa Portal: visa categories and applications',
        url: 'https://www.visa.go.kr/',
      },
      {
        label: 'Korea Immigration Service: status of stay overview',
        url: 'https://www.immigration.go.kr/bbs/immigration_eng/230/454085/download.do',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid shows need a sponsored entertainment status',
      summary:
        'Korea\u2019s visa-waiver entry and K-ETA cover tourism only, never a paid performance. Short engagements use the C-4-5 short-term employee visa, which covers profit-making arts and entertainment work up to 90 days, while longer engagements use the E-6 entertainer status. A Korean inviting organization fronts the paperwork, and staged commercial performances typically also need a performance recommendation arranged for the show itself.',
      points: [
        'C-4-5 covers profit-making arts, entertainment, and performance activities of 90 days or less.',
        'E-6 is the entertainer status used for longer or repeated engagements.',
        'Commercial stage performances usually require a performance recommendation obtained through the Korean organizer.',
        'An inviting Korean entity is required; an individual artist cannot self-sponsor.',
        'Visa-free entry and K-ETA never cover paid shows, regardless of passport.',
      ],
      crewNote:
        'Accompanying crew count as working in Korea too, so they travel on the same sponsored short-term or entertainer status rather than a tourist entry.',
    },
  },
  {
    id: 'cn',
    name: 'China',
    note: 'mainland China; Hong Kong and Macau run separate immigration rules',
    sources: [
      {
        label: 'Beijing municipal government: short-term work tasks for foreigners',
        url: 'https://english.beijing.gov.cn/mostrequested/residencepermit/employment/202005/t20200521_1904763.html',
      },
      {
        label: 'Chinese Visa Application Service Center: work visa documents',
        url: 'https://www.visaforchina.cn/PRG4_EN/qianzhengyewu/jichuzhishi/banliliucheng/552384423442649110.html',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Every paid gig needs prior government approval',
      summary:
        'China treats commercial performances as regulated work: the show itself must be approved in advance by the Chinese cultural authority through a licensed local organizer, and each performer then enters on a short-term work (Z) visa. For engagements of 90 days or less the organizer obtains the commercial performance approval plus a short-term employment approval, and those documents back the visa application. Tourist and business visitor visas do not cover paid performances.',
      points: [
        'A licensed Chinese performance agency or organizer files the commercial performance approval first.',
        'Short engagements ride a Z visa backed by the cultural approval and a short-term employment approval.',
        'Stays running past 30 days in-country typically add a residence permit step after arrival.',
        'Group members are usually named in the approval documents, so the lineup should be settled before filing.',
        'There is no visa-free or visitor route that covers a paid show.',
      ],
      crewNote:
        'Crew are normally named in the performance approval paperwork and travel on the same work-class visas as the artists.',
    },
  },
  {
    id: 'hk',
    name: 'Hong Kong',
    note: 'separate immigration system from mainland China',
    sources: [
      {
        label: 'Immigration Department: STV scheme for short-term activities',
        url: 'https://www.immd.gov.hk/eng/services/visas/stv.html',
      },
      {
        label: 'Immigration Department: General Employment Policy',
        url: 'https://www.immd.gov.hk/eng/services/visas/GEP.html',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Authorized hosts can cover paid gigs up to 14 days',
      summary:
        'Hong Kong bars visitors from any paid or unpaid work, but its facilitation scheme lets invited performers join designated arts, cultural, and creative-industry activities for up to 14 consecutive days per visit without an employment visa. The catch is the host: the event must run through an organization authorized under the scheme, so a typical commercial club date usually still needs an employment visa under the General Employment Policy. Confirm the route with the venue or promoter before counting on the exemption.',
      points: [
        'The STV scheme covers designated short-term arts and creative-sector activities for up to 14 consecutive days per entry.',
        'Remuneration is allowed under the scheme when an authorized host organization invites or sponsors you.',
        'Performances outside the scheme need a locally sponsored employment visa under the General Employment Policy.',
        'Plain visitor entry covers promo and meetings only; working a show on it is an offence.',
      ],
      crewNote:
        'Whether crew can use the scheme depends on the designated activity and the host; when in doubt, they belong on the same visa application as the artists.',
    },
  },
  {
    id: 'tw',
    name: 'Taiwan',
    sources: [
      {
        label: 'Workforce Development Agency: arts and performing arts permits',
        url: 'https://ezworktaiwan.wda.gov.tw/cp.aspx?n=51E9B7281BC95077&s=154FC97F1986E13D',
      },
      {
        label: 'EZ Work Taiwan: foreign professionals portal (English)',
        url: 'https://ezworktaiwan.wda.gov.tw/en/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'A work permit is needed before any performance',
      summary:
        'Taiwan counts almost any service as work, paid or not, so a foreign artist cannot legally play even an unpaid show on a visa-free or visitor entry. The standard route is a work permit under the Employment Service Act, which the Taiwanese employer or organizer files with the Workforce Development Agency before the performance. Established artists can alternatively apply to the Ministry of Labor for their own arts work permit under the foreign professionals law.',
      points: [
        'The employer or organizer files the permit application, and approval must arrive before the performance.',
        'Concerts and venue shows fall under public performance work in the permit rules.',
        'Even unpaid or improvised performances count as work under the Employment Service Act.',
        'Qualified foreign artists can self-apply for an arts work permit without a local employer.',
        'Visa-free entry covers tourism only; the permit is a separate labour approval.',
      ],
      crewNote:
        'Tour managers and technicians fall under the same broad definition of work, so they need their own permits or coverage in the organizer\u2019s filing.',
    },
  },
  {
    id: 'sg',
    name: 'Singapore',
    sources: [
      {
        label: 'Ministry of Manpower: work pass exempt activities',
        url: 'https://www.mom.gov.sg/passes-and-permits/work-pass-exempt-activities/eligible-activities',
      },
      {
        label: 'Ministry of Manpower: notify MOM for an exemption',
        url: 'https://www.mom.gov.sg/passes-and-permits/work-pass-exempt-activities/notify-mom-for-an-exemption',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Venue gigs can be work-pass exempt; clubs are not',
      summary:
        'Singapore\u2019s Work Pass Exempt framework lets a visiting artist perform for pay without a work pass when the event is supported by the government or held at a public performance venue, which covers most theatres, concert halls, and festivals. You must be engaged before arrival, enter on the usual Short-Term Visit Pass, and notify the Ministry of Manpower online before performing; exempt work is capped at 90 days in a calendar year. Gigs in bars, clubs, lounges, and similar nightlife venues are excluded and need an actual work pass.',
      points: [
        'Exempt performances are events supported by the government or a statutory board, or events at a public performance venue.',
        'You must notify MOM after arrival and before the first performance; skipping it is an offence.',
        'The exemption names key support staff alongside the artists.',
        'Exempt activity is capped at 90 days of work in a calendar year.',
        'Category 1 nightlife venues (bars, clubs, pubs, lounges) sit outside the exemption and need a work pass.',
      ],
      crewNote:
        'Key support staff are named in the exemption, so a sound engineer or tour manager working the show files the same MOM notification as the artists.',
    },
  },
  {
    id: 'th',
    name: 'Thailand',
    sources: [
      {
        label: 'Ministry of Labour: work permits for foreign workers',
        url: 'https://www.mol.go.th/en/employee/work-permit',
      },
      {
        label: 'Ministry of Foreign Affairs: official Thai e-Visa portal',
        url: 'https://www.thaievisa.go.th/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'A work permit is the default for any show',
      summary:
        'Thailand requires a work permit for performing, and even a single unpaid-looking gig counts as work under the labour law. A Thai employer or organizer files the permit with the Department of Employment, usually while you enter on a non-immigrant or other visa. A 15-day urgent-work notification route exists, but it is written for specific tasks such as government-supported festivals and concerts, so a standard commercial tour date should plan on a full work permit.',
      points: [
        'The work permit is a labour approval filed by the Thai employer or organizer, separate from the visa used to enter.',
        'Short urgent-work notifications cover listed activities only, including certain government-backed music festivals and concerts.',
        'Entering visa-free or on a tourist visa does not change the requirement to hold a permit.',
        'Performing without a permit risks fines and penalties for both the artist and the promoter.',
      ],
      crewNote:
        'Crew setting up, mixing, or backlining the show are working in Thailand too and belong in the same permit filing as the artists.',
    },
  },
  {
    id: 'vn',
    name: 'Vietnam',
    sources: [
      {
        label: 'Vietnam Immigration Department: official e-visa portal',
        url: 'https://evisa.xuatnhapcanh.gov.vn/',
      },
      {
        label: 'Ministry of Culture, Sports and Tourism: public service portal',
        url: 'https://dichvucong.bvhttdl.gov.vn/',
      },
      {
        label: 'Government of Vietnam: foreign artist performance approvals',
        url: 'https://baochinhphu.vn/thu-tuc-cap-phep-to-chuc-bieu-dien-cho-nghe-si-nuoc-ngoai-102250923140746162.htm',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid shows need a work permit plus a show approval',
      summary:
        'Vietnam layers two approvals on top of the entry visa. The organizer needs a performance approval from the culture authorities covering the event and its foreign acts, and performing artists generally need a work permit or an official exemption confirmation through the labour authority; the common under-90-days exemption is aimed at managers, experts, and technical staff, not performers. The entry visa should match the working purpose, so a tourist e-visa is the wrong vehicle for a paid gig.',
      points: [
        'The Vietnamese organizer files the performance approval with the culture authority for the show.',
        'Performing artists typically need a work permit or a formal exemption confirmation before working.',
        'The entry visa should match the working purpose; a tourist visa does not cover performing.',
        'Paperwork runs through the local organizer, so responsibilities should be settled in the contract.',
      ],
      crewNote:
        'Technical crew and tour staff working the show need the same working-status paperwork as the artists, not tourist visas.',
    },
  },
  {
    id: 'id',
    name: 'Indonesia',
    sources: [
      {
        label: 'Directorate General of Immigration: eVisa portal, performer category',
        url: 'https://evisa.imigrasi.go.id/front/faq/269e6ae8-8a27-4271-b45b-8091b420e489',
      },
      {
        label: 'Directorate General of Immigration: music and art visa announcement',
        url: 'https://www.imigrasi.go.id/siaran_pers/2023/11/14/siaran-pers-music-and-art-visa-visa-jenis-baru-yang-permudah-coldplay-konser-di-indonesia?lang=en-US',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'A dedicated performer e-visa covers paid gigs',
      summary:
        'Indonesia built a purpose-made visit visa for foreign performers: the C7 category, with C7A for artists and C7B for supporting crew. It lets you receive payment for performances without a full labour permit, and the Indonesian event organizer applies online with a guarantee letter and your contract. Ordinary visa-free or visa-on-arrival entry does not cover performing, so the C7 should be in hand before travel.',
      points: [
        'C7A is the performer index and C7B covers the act\u2019s supporting crew.',
        'The event organizer or impresariat applies on the eVisa portal with a guarantee letter and the performance contract.',
        'Remuneration for the performance is allowed, but no employment relationship with an Indonesian entity.',
        'Visa-free entry and visa on arrival cover tourism only, not paid shows.',
      ],
      crewNote:
        'Crew travel on the C7B crew index, filed by the same event organizer in the same round of applications.',
    },
  },
  {
    id: 'my',
    name: 'Malaysia',
    sources: [
      {
        label: 'PUSPAL: foreign artiste performance guidelines',
        url: 'https://portalpuspal.komunikasi.gov.my/garis-panduan-2/',
      },
      {
        label: 'Immigration Department of Malaysia: Professional Visit Pass',
        url: 'https://www.imi.gov.my/index.php/en/main-services/pass/professional-visitor-pass/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Shows run through PUSPAL and a sponsored pass',
      summary:
        'Any performance by a foreign artist in Malaysia needs advance clearance through PUSPAL, the one-stop agency under the Ministry of Communications that vets foreign artiste performances. A registered Malaysian organizer files the PUSPAL application, and approved artists then travel on a Professional Visit Pass, with a Visa with Reference where their nationality requires one. Applications must be filed while the artist is still outside Malaysia, and performing on a tourist entry is not permitted.',
      points: [
        'PUSPAL approval for the performance comes first, and only registered Malaysian organizers can apply.',
        'The artist then enters on a Professional Visit Pass, plus a Visa with Reference where required.',
        'Applications must be filed before the artist enters Malaysia.',
        'Foreign crew are declared in the same PUSPAL application as the artists.',
      ],
      crewNote:
        'PUSPAL guidelines treat foreign crew as part of the performance application, so technicians and tour staff are listed and approved together with the act.',
    },
  },
  {
    id: 'ph',
    name: 'Philippines',
    sources: [
      {
        label: 'Bureau of Immigration: Special Work Permit, artists and athletes',
        url: 'https://immigration.gov.ph/services/special-work-permit-artists-and-athletes/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'The promoter files a Special Work Permit for the act',
      summary:
        'Foreign artists performing in concerts, musicals, or public performances need a Special Work Permit from the Bureau of Immigration, filed by the Philippine promoter or organizer as petitioner. The permit is built for short engagements and expressly covers the production staff and crew travelling with the act. It must be lodged before the event date, so the paperwork is worth pushing as soon as contracts are signed.',
      points: [
        'The Special Work Permit covers paid performances for an initial period, extendable to a defined maximum.',
        'The Philippine promoter or organizer files as petitioner; the artist does not self-apply.',
        'The permit expressly includes members of the production staff and crew.',
        'Concert filings typically need endorsements from local musicians\u2019 and composers\u2019 organizations.',
        'Performing without the permit risks removal and a Bureau of Immigration blacklist for everyone involved.',
      ],
      crewNote:
        'The permit order names production staff and crew explicitly, so sound engineers and tour managers go on the same petition rather than a tourist entry.',
    },
  },
  {
    id: 'in',
    name: 'India',
    sources: [
      {
        label: 'Ministry of Home Affairs: visa regime',
        url: 'https://www.mha.gov.in/en/foreigndivision/visa',
      },
      {
        label: 'Consulate General of India: Business visa for short-term paid performances',
        url: 'https://cgimilan.gov.in/page/business-visa/',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Short paid gigs ride a Business visa',
      summary:
        'India routes short-term paid performances through a Business visa rather than an employment visa; the visa regime includes a category specifically for foreign nationals taking part in cultural or commercial performances and concerts. An invitation letter and registration details from the Indian partner or organization support the application. Regular or contract engagements, such as a hotel residency, step up to an Employment visa instead.',
      points: [
        'A Business visa in the performance category covers short-term remunerated shows and concerts.',
        'The Indian organizer supplies the invitation letter and its registration details for the visa file.',
        'Tourist visas do not cover remunerated performances.',
        'Long-term or contract-based engagements, such as a residency, need an Employment visa.',
        'Charitable or unpaid performances use a different visa class, so the stated purpose matters.',
      ],
      crewNote:
        'Crew travelling with the act are typically documented on the same business-visa route under the Indian partner\u2019s invitation.',
    },
  },
];
