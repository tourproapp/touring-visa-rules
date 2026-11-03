import { FREE_MOVEMENT_EU } from './shared';
import type { Destination } from './types';

export const EUROPE_NORTH: Destination[] = [
  {
    id: 'se',
    name: 'Sweden',
    sources: [
      {
        label: 'Migrationsverket: work permits for artists',
        url: 'https://www.migrationsverket.se/en/you-want-to-apply/work/employee-or-self-employed/artists.html',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Guest performances up to 14 days are permit-free',
      summary:
        'Sweden exempts visiting artists, their technicians, and tour personnel from the work permit requirement when they are invited by an organiser on the Migration Agency\u2019s list of established organisers, for a maximum of 14 days in a twelve-month period. Longer stays, or engagements booked through an organiser that is not on the list, need a work permit applied for before travel.',
      points: [
        'The exemption covers up to 14 days of work in a twelve-month period when the inviting organiser is on Migrationsverket\u2019s list of established organisers.',
        'Most major Swedish promoters, festivals, and institutions are on the list; the Swedish booker can confirm their status.',
        'Artists performing on their own account, with a business registered abroad and no Swedish employer, generally do not need a work permit either.',
        'Engagements longer than 14 days, or those with an unlisted organiser, need a work permit approved before the artist travels.',
        'Visa-required nationalities still need a Schengen entry visa; the exemption removes the work permit, not the visa requirement.',
      ],
      crewNote:
        'Technicians and other tour personnel travelling with the act are inside the same 14-day exemption when the organiser is established, so crew do not need their own permits for covered dates.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'dk',
    name: 'Denmark',
    sources: [
      {
        label: 'SIRI: exemption from the work permit requirement',
        url: 'https://nyidanmark.dk/en-GB/Words-and-concepts/SIRI/Exemption-from-the-requirement-of-a-work-permit',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Short appearances at significant public events are exempt',
      summary:
        'Denmark exempts artists, musicians, and performers who are of major significance to a significant artistic event, normally one lasting less than 14 days, including a stop on a tour. The event must be open to the public, so a ticketed concert or festival slot typically qualifies while a private function does not, and SIRI assesses the significance test case by case. Necessary accompanying staff are covered by the same exemption; engagements beyond a short guest appearance need a residence and work permit from SIRI.',
      points: [
        'The artist must be the focal point or a major significance of the event, and the event must be open to the public.',
        'The exemption normally covers events of less than 14 days; a one-off concert or a festival date is the typical case.',
        'Events that are not open to the public, such as private or closed functions, fall outside the exemption.',
        'Anything longer or recurring needs a residence and work permit applied for through SIRI before the work starts.',
        'Visa-required nationalities may also need a short-stay visa; being exempt from the work permit does not remove the visa requirement.',
      ],
      crewNote:
        'Staff who normally travel with the artist, such as tour managers and sound and light crew, are covered by the same exemption. Staff the organiser would normally supply, like security or local stagehands, are not.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'fi',
    name: 'Finland',
    sources: [
      {
        label: 'Finnish Immigration Service: working without a residence permit',
        url: 'https://migri.fi/en/work-without-residence-permit',
      },
      {
        label: 'Enter Finland: work and residence permits portal',
        url: 'https://enterfinland.fi/eServices/info/workpermit',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Invited artists can work up to 90 days permit-free',
      summary:
        'Finland lets a professional artist work for up to 90 days without a residence permit, as long as the stay itself is legal (visa-free or on a visa) and the artist has been invited or has signed a contract for the work. Members of an assistance or support team for such a person are covered too. Anything beyond 90 days needs a residence permit for work in culture or the arts.',
      points: [
        'Up to 90 days of work is permit-free for professional artists who have an invitation or a signed contract in Finland.',
        'The stay must still be legal, meaning visa-free entry or a valid visa; the exemption only covers the right to work.',
        'Work beyond 90 days needs a residence permit for work in the field of culture or arts, applied for before arrival.',
        'Supporting roles such as interpreters, experts, and support team members are covered under the same 90-day rule.',
      ],
      crewNote:
        'Members of an assistance or support team travelling with a professional artist are covered by the same 90-day exemption, so core crew do not need their own permits for short Finnish dates.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'no',
    name: 'Norway',
    sources: [
      {
        label: 'UDI: working in Norway for 14 days without a residence permit',
        url: 'https://www.udi.no/en/word-definitions/people-who-can-work-in-norway-for-14-days-without-a-residence-permit/',
      },
      {
        label: 'UDI: artists, musicians and performers',
        url: 'https://www.udi.no/en/want-to-apply/work-immigration/exchange-programmes-culture-and-organisational-work',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Up to 14 performance days a year, no permit needed',
      summary:
        'Norway exempts performers, artists, musicians, and their necessary support staff from the residence permit requirement for concerts and performances totalling a maximum of 14 days per calendar year. The artist or the client must notify the police in writing before entering Norway. Engagements beyond 14 days a year need a residence permit as an artist or performer, applied for in advance.',
      points: [
        'The exemption covers a total of 14 days of performances in a calendar year; days spent rehearsing do not count toward the limit.',
        'Written notification to the Norwegian police is required before entry; the promoter or the artist files it.',
        'The main purpose of the stay must be presenting culture, such as music, dance, or theatre.',
        'More than 14 performance days in a year needs a residence permit; applications are filed with UDI before travel.',
        'Visa-required nationalities should also check whether a visitor visa is needed for entry itself.',
      ],
      crewNote:
        'Necessary support staff such as technicians and tour managers are covered by the same 14-day exemption and should be named in the written notification to the police.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
      uk: {
        verdict: 'permit_free_gigs',
        headline: 'UK acts get 90 days when not locally employed',
        summary:
          'British musicians, artists and their support staff who do not have an employer in Norway do not need a residence permit to perform for up to 90 days in a 180-day period, still with written notification to the police before entry. An act employed by a Norwegian client falls back to the 14-day rule and the usual permit route.',
        points: [
          'The 90-day window covers performances, competitions and rehearsals when there is no Norwegian employer.',
          'Written notification to the police is still required before entry.',
          'A Norwegian employer or client hiring the act directly means the 14-day exemption and residence permit rules apply instead.',
        ],
      },
    },
  },
  {
    id: 'is',
    name: 'Iceland',
    sources: [
      {
        label: 'Iceland: short-term stay rights and work exemptions',
        url: 'https://island.is/en/short-term-residence-permit/rights-and-obligations',
      },
      {
        label: 'Iceland: apply for a work permit',
        url: 'https://island.is/en/apply-for-a-work-permit',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Permit-free up to 90 days a year, with a catch',
      summary:
        'Iceland exempts foreign artists from the work permit requirement for up to 90 days of work per calendar year, but a notification must be filed with the Directorate of Labour (Vinnum\u00e1lastofnun) no later than the day the work starts, for each engagement. The exemption does not cover musicians employed to perform in restaurants, and anything beyond the exempt categories needs a work permit the employer applies for alongside a residence permit.',
      points: [
        'Artists are exempt from the work permit requirement for up to 90 days of work per calendar year.',
        'A notification must be submitted to the Directorate of Labour no later than the day work begins, and a separate one for each engagement; without it the exemption does not apply.',
        'Musicians employed to perform in restaurants are excluded from the exemption.',
        'Work outside the exempt categories needs a temporary work permit, applied for with the employer before starting.',
        'Visa-required nationalities still need a Schengen visa for entry; the exemption concerns only the permit.',
      ],
      crewNote:
        'The Icelandic exemption names artists rather than production staff, so it is not clearly established that technicians and tour crew are covered; check with the Directorate of Immigration before relying on it for crew.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'ch',
    name: 'Switzerland',
    sources: [
      {
        label: 'SEM: notification procedure for short-term work',
        url: 'https://www.sem.admin.ch/sem/en/home/themen/fza_schweiz-eu-efta/meldeverfahren.html',
      },
      {
        label: 'SEM: working in Switzerland (non-EU/EFTA factsheet)',
        url: 'https://www.sem.admin.ch/dam/sem/en/data/arbeit/drittstaaten/arbeiten-in-ch-e.pdf',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Eight days a year permit-free; more needs authorization',
      summary:
        'Switzerland allows a foreign-based act to provide a service in the country for up to 8 days per calendar year with no permit and no notification, which typically covers a one-off gig or a short festival run-in. Beyond eight days, or where a Swiss employer hires the artist directly, a cantonal work permit is required and non-EU/EFTA applications are quota-limited and discretionary. A visa for entry may still be needed depending on citizenship.',
      points: [
        'Up to 8 days of service provision per calendar year is free of both permit and notification requirements.',
        'The 8-day allowance counts per worker per year, so each member of the act uses up the same window.',
        'The rule covers a foreign-based act performing in Switzerland; a Swiss employer hiring a non-EU/EFTA artist directly needs a cantonal permit from day one.',
        'Engagements beyond 8 days require a cantonal work permit, which is admission-based and limited for third countries.',
        'Visa-required nationalities may still need an entry visa even within the permit-free window.',
      ],
      crewNote:
        'Crew count toward the same 8-day annual allowance as the performers, so touring production staff should keep their Swiss working days inside that window or be covered by a cantonal permit.',
    },
    overrides: {
      eu: {
        verdict: 'free_movement',
        headline: 'Free movement, with notification for short gigs',
        summary:
          'EU and EFTA citizens can live and work in Switzerland under the free-movement agreement, so paid performances are allowed without a visa or permit. For short engagements the notification procedure applies: an online notification is required once service provision exceeds 8 days in a calendar year, and stays under 90 working days per year are covered by it. Longer engagements or employment with a Swiss employer require registration or a permit from the canton.',
        points: [
          'Service provision of up to 8 days per calendar year needs neither a permit nor notification.',
          'Between 8 days and 90 working days per year, the employer or self-employed service provider files an online notification at least 8 days before work starts.',
          'Work beyond the notification thresholds, or a local Swiss employment contract, requires a cantonal permit or registration.',
        ],
      },
    },
  },
  {
    id: 'pl',
    name: 'Poland',
    sources: [
      {
        label: 'EU Immigration Portal: working in Poland',
        url: 'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/international-service-provider-poland_en',
      },
      {
        label: 'Office for Foreigners: work in Poland',
        url: 'https://www.gov.pl/web/udsc-en/work',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Artistic services up to 30 days a year are exempt',
      summary:
        'Poland exempts foreigners who provide artistic services, individually or in groups, from the work permit requirement for up to 30 days in a calendar year, which typically covers concerts, festival slots, and short cultural engagements. Beyond 30 days, or for an employment relationship with a Polish entity, a work authorization must be arranged by the engaging party before the work starts.',
      points: [
        'Providing artistic services for up to 30 days in a calendar year does not require a work permit.',
        'The exemption covers solo artists and groups alike, so a band performing on the same engagement shares it.',
        'Work beyond the 30-day annual limit, or an employment contract with a Polish entity, requires authorization arranged by the Polish engaging party.',
        'Visa-required nationalities still need an entry visa; the exemption covers the right to work, not the stay itself.',
      ],
      crewNote:
        'The exemption is written around the artistic service rather than a named crew list, so technical staff should be confirmed with the Polish engaging party or the Office for Foreigners for anything beyond the performance itself.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'cz',
    name: 'Czechia',
    sources: [
      {
        label: 'Ministry of the Interior: free access to the labour market',
        url: 'https://ipc.gov.cz/en/life-in-the-czech-republic/free-access-to-the-labour-market/',
      },
      {
        label: 'Ministry of Foreign Affairs: employment of foreigners',
        url: 'https://www.mzv.gov.cz/jnp/en/information_for_aliens/employment_of_foreigners.html',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Seven days at a stretch, 30 a year, permit-free',
      summary:
        'Czechia\u2019s Employment Act exempts performing artists from work permits, employee cards, and Blue Cards when the work does not exceed 7 consecutive calendar days or 30 days in total per calendar year. A typical tour date or festival slot sits comfortably inside that. Longer engagements need an employee card or the relevant residence permit arranged through the Ministry of the Interior.',
      points: [
        'No work permit is needed for a performing artist working up to 7 consecutive days, or 30 days in total per calendar year.',
        'The engaging party generally notifies the Labour Office in writing on the first day of the exempt work.',
        'Work beyond the exempt limits requires an employee card or long-stay permit applied for before the engagement.',
        'Visa-required nationalities may also need a Schengen visa for the stay; the exemption covers the work itself.',
      ],
      crewNote:
        'The exemption is framed around the performing artist, so it is less clear whether technical crew are covered; for anything past a short guest slot, confirm the crew position with the Czech Labour Office.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'hu',
    name: 'Hungary',
    sources: [
      {
        label: 'OIF: short-term employment of third-country nationals',
        url: 'https://oif.gov.hu/factsheets/information-for-employers-regarding-the-short-term-employment-of-third-country-nationals-in-hungary',
      },
      {
        label: 'Government Decree 445/2013 on employment authorization',
        url: 'https://net.jogtar.hu/jogszabaly?docid=a1300445.kor',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Ten working days a year, permit-free',
      summary:
        'Hungary exempts artistic activities lasting no more than 10 working days per calendar year from the employment authorization requirement, which typically covers a guest performance, concert, or festival appearance. Longer artistic engagements, or ordinary employment, require a work permit obtained through the competent government office, and stays over 90 days follow the residence permit route.',
      points: [
        'Artistic activities of up to 10 working days in a calendar year do not require an employment authorization.',
        'The exemption is per calendar year, so a short tour stop usually fits; recurring or longer engagements need a permit.',
        'Work beyond the exemption requires a work permit applied for through the competent county or Budapest government office.',
        'Where the arrangement is a borderline case, the Hungarian partner should confirm with the competent authority whether a permit is needed.',
        'Visa-required nationalities still need a Schengen visa for entry; the exemption concerns only the work authorization.',
      ],
      crewNote:
        'The exemption speaks of artistic activities rather than naming support staff, so technical crew accompanying the act should be confirmed with the Hungarian engaging party or government office.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'gr',
    name: 'Greece',
    sources: [
      {
        label: 'Ministry of Foreign Affairs: visas and work entry rules',
        url: 'https://www.mfa.gr/uk/en/services/visas/',
      },
      {
        label: 'Ministry of Migration and Asylum',
        url: 'https://migration.gov.gr/en/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid performances need a visa issued for work',
      summary:
        'Greece treats short paid artistic work as an activity that needs a visa even for nationalities that visit visa-free: creators such as musicians, singers, and performers are issued a uniform Schengen visa endorsed for work, valid for stays up to 90 days. Members of artistic groups on longer engagements can apply for a national long-stay visa. Applications run through the consular route before travel.',
      points: [
        'A uniform Schengen visa for work covers creators such as musicians, singers, actors, and production members for engagements up to 90 days.',
        'The application includes an employment or independent services contract, and dependent employment requires notification to the labour inspectorate.',
        'Longer engagements and members of artistic groups use the national long-stay visa route.',
        'Visa-free entry covers tourism and business meetings, not paid performances.',
      ],
      crewNote:
        'Accompanying production and audiovisual staff are treated the same way as the performers in Greece, so crew should be included in the same visa-for-work applications.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
      uk: {
        verdict: 'conditional_entry',
        headline: 'One performance is visa-free under a UK exemption',
        summary:
          'Under a bilateral arrangement Greece has renewed year to year, UK passport holders who are intellectual or artistic creators, together with the artists and audiovisual production members accompanying them, can enter for one performance, concert, or TV appearance without the work visa. Conditions apply: no dependent employment in Greece, the pay must not be provided in Greece, and work accident insurance must be held. The arrangement is time-limited and reviewed annually, so confirm with the Greek consular office that it still covers your dates; anything beyond a single performance needs the work visa.',
        points: [
          'The exemption covers one performance, concert, or TV appearance per visit, not a run of shows.',
          'Payment must not be provided in Greece, there must be no dependent employment in Greece, and the artist must be insured for work accidents in Greece.',
          'It has been renewed on a reciprocity basis each year; check the current status with the Greek consulate before relying on it.',
          'Tours, multiple dates, or locally paid engagements need the uniform Schengen visa for work like everyone else.',
        ],
        crewNote:
          'The artists and audiovisual production members accompanying a UK performer are inside the same single-performance exemption, subject to the same conditions.',
      },
    },
  },
  {
    id: 'hr',
    name: 'Croatia',
    sources: [
      {
        label: 'MUP: work of third-country nationals',
        url: 'https://mup.gov.hr/aliens-281621/stay-and-work/work-of-third-country-nationals/281663',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Gigs run on a work registration certificate, not a visa',
      summary:
        'Croatia lets artists and technical staff participating in opera, ballet, theatre, concert, and other cultural events work for up to 90 days in a calendar year on a work registration certificate, a lighter document issued through a police administration rather than a full stay-and-work permit. The certificate must be obtained before the work starts, and anything outside the listed categories or beyond the annual limit needs a stay-and-work permit.',
      points: [
        'The work registration certificate covers artists and technical staff for cultural events for up to 90 days in a calendar year.',
        'The certificate is issued through a police administration or police station; the Croatian host or the artist applies before work begins.',
        'Activities outside the certificate categories, or work beyond the annual limit, require a stay-and-work permit.',
        'Visa-required nationalities still need the appropriate visa for entry; the certificate covers the work side.',
      ],
      crewNote:
        'Technical staff for concerts and other cultural events are expressly covered by the same certificate, so fold crew into the same application rather than treating them separately.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'ee',
    name: 'Estonia',
    sources: [
      {
        label: 'Police and Border Guard Board: working in Estonia',
        url: 'https://www.politsei.ee/en/instructions/working-in-estonia',
      },
      {
        label: 'Police and Border Guard Board: short-term employment registration',
        url: 'https://www.politsei.ee/en/instructions/working-in-estonia/registration-of-short-term-employment',
      },
    ],
    defaultRule: {
      verdict: 'conditional_entry',
      headline: 'Five days unregistered; more needs employer registration',
      summary:
        'A legally staying foreigner can work in Estonia for up to 5 days within a 30-day period with no paperwork, which covers a typical one-off gig. Beyond that, work is allowed on the basis of short-term employment registration: an Estonian-registered employer, such as the promoter, registers the employment with the Police and Border Guard Board before the work starts, and visa-free nationals can then work on that basis for up to 365 days in a 455-day period.',
      points: [
        'Work lasting up to 5 days within a 30-day period needs no registration at all, provided the stay is legal.',
        'For anything longer, the Estonian engaging party registers short-term employment with the Police and Border Guard Board before work begins.',
        'Creative workers are a recognised ground for short-term registration, and registration can cover up to 365 days in a 455-day period.',
        'The artist cannot self-register; the Estonian employer or promoter files it.',
        'Longer engagements or employment need a residence permit for employment.',
      ],
      crewNote:
        'Registration is per worker, so once a gig is beyond the 5-day window every member of the touring party who is working needs their own short-term employment registration filed by the engaging party.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'lv',
    name: 'Latvia',
    sources: [
      {
        label: 'OCMA: visa with the right to employment',
        url: 'https://www.pmlp.gov.lv/en/visa-right-employment',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Guest performances up to 14 days need no work right',
      summary:
        'Latvia does not require confirmation of the right to employment for creative or performing artists arriving for guest performances or guest concerts when the stay does not exceed 14 days, and the same covers administrative and technical staff involved in the performances. Work beyond a guest appearance of that length requires an employer-arranged invitation and a visa endorsed with the right to employment.',
      points: [
        'Performers, musicians, singers, dancers, actors, and circus artists on guest performances are exempt when the stay is up to 14 days.',
        'Administrative and technical staff involved in organising the performances are covered by the same exemption.',
        'Beyond the exemption, the Latvian employer obtains an employment agency opinion and arranges an invitation, after which the artist applies for a visa endorsed with the right to work.',
        'Visa-required nationalities still need the entry visa itself even for exempt guest performances.',
      ],
      crewNote:
        'Administrative and technical staff involved in the performances are inside the same 14-day exemption, so the touring party is covered together for short guest dates.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
  {
    id: 'lt',
    name: 'Lithuania',
    sources: [
      {
        label: 'Migration Department: work and residence permit rules',
        url: 'https://www.migracija.lt/-/foreigners-who-wish-to-work-in-lithuania-will-have-to-obtain-lithuanian-residence-permits.-exceptions-will-only-apply-in-certain-cases',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Performers are exempt from the work permit entirely',
      summary:
        'Lithuania exempts performers, meaning actors, singers, musicians, dancers, conductors, and similar, from the obligation to obtain a work permit when they come to engage in performers\u2019 activities. Performers are also on the list of exceptions to the residence permit requirement that applies to short-term work, so a legally staying visiting artist can typically play engagements in Lithuania without a permit. Longer or continuing work uses a temporary residence permit issued on the basis of performer status.',
      points: [
        'Performers arriving to carry out performers\u2019 activities do not need a work permit.',
        'Performers are also exempt from the temporary residence permit requirement for short-term work that otherwise applies to foreigners.',
        'The exemption covers the performer role itself: actors, singers, musicians, dancers, conductors, and equivalent performers.',
        'Continuing or longer-term work in Lithuania is arranged through a temporary residence permit issued on the basis of performer status.',
        'Visa-required nationalities still need an entry visa; the exemption covers the work authorization side.',
      ],
      crewNote:
        'The exemption is defined around the performer, so whether accompanying technical crew qualify is not clearly established; confirm their position with the Migration Department before relying on it.',
    },
    overrides: {
      eu: FREE_MOVEMENT_EU,
    },
  },
];
