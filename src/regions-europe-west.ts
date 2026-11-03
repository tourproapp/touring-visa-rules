import { FREE_MOVEMENT_EU } from './shared';
import type { Destination } from './types';

export const EUROPE_WEST: Destination[] = [
  {
    id: 'fr',
    name: 'France',
    sources: [
      {
        label: 'Service-Public.fr: work authorization rules for foreign workers',
        url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F35602?lang=en',
      },
      {
        label: 'Code du travail, article L.5221-2-1 (official Labour Code portal)',
        url: 'https://code.travail.gouv.fr/code-du-travail/l5221-2-1',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Gigs of three months or less are work-permit exempt',
      summary:
        'France waives the work authorization for foreign artists on salaried engagements of three months or less in listed fields, which include cultural and artistic events and live, audiovisual and music productions. The same exemption covers the technical staff working on the production. Visa-exempt passports enter on the Schengen short stay and perform under the exemption; longer engagements or a local hire outside the exempt fields need a standard work authorization.',
      points: [
        'The exemption applies to engagements of three months or less in cultural, artistic and live-performance production, including the technical crew on the show.',
        'For posted (salaried) workers, the employer on the French side files a posting declaration online through the SIPSI service before work starts.',
        'Visa-exempt nationalities use the normal Schengen short stay; visa-required nationalities need a short-stay visa but keep the work-permit exemption.',
        'Runs beyond three months, or work outside the exempt categories, need a work authorization obtained before starting.',
      ],
      crewNote:
        'The exemption expressly covers technical staff on the production, so touring crew ride the same status as the performers; posted crew should be named in the employer\u2019s pre-work declaration.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'de',
    name: 'Germany',
    sources: [
      {
        label: 'Employment Ordinance (BeschV), section 22: guest performances',
        url: 'https://www.gesetze-im-internet.de/beschv_2013/__22.html',
      },
      {
        label: 'Make it in Germany: special regulations for artists',
        url: 'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/artists',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Guest performances up to 90 days need no work permit',
      summary:
        'Germany\u2019s Employment Ordinance waives the work-authorization approval for foreign artists engaged on guest performances, festivals, and music and cultural events, provided the activity totals no more than 90 days within twelve months. Performances of special artistic value fit the same frame and their support staff are expressly included, and a separate rule covers one-off day engagements. Visa-exempt passports combine the exemption with the Schengen visa-free short stay.',
      points: [
        'Guest performances (Gastspiele) and engagements at festivals or music and culture days are exempt for up to 90 days within twelve months.',
        'Performances of special artistic value are exempt under the same 90-day limit, with the act\u2019s support staff included.',
        'A further exemption covers standalone day engagements totalling up to 15 days a year.',
        'The 90-day ceiling counts all exempt work in Germany across the twelve months, however many tours are involved.',
        'Longer engagements or local employment need a visa approved by the Federal Employment Agency, arranged through the German mission.',
      ],
      crewNote:
        'Support staff accompanying a qualifying performance are covered by the exemption; keep crew inside the posted production so the same guest-performance frame applies to them.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'es',
    name: 'Spain',
    sources: [
      {
        label: 'BOE: immigration regulation (RD 1155/2024), consolidated text',
        url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2024-24099',
      },
      {
        label: 'Ministry of Foreign Affairs: consular services and visas',
        url: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Live gigs now need a Spanish work authorization',
      summary:
        'Spain removed its short-gig artist exemption when the rewritten immigration regulation took effect in 2025, so a paid live performance generally needs a work authorization arranged in advance, even for visa-exempt passports. The remaining permit-free lane covers audiovisual-sector work for stays under 90 days. The Spanish promoter or employer drives the paperwork, so build the authorization into the tour timeline.',
      points: [
        'A paid concert or festival set now typically needs a work authorization whatever the passport; the old short-gig exemption is gone.',
        'Audiovisual productions (recording, broadcast, film) still have a permit-free route for stays under 90 days.',
        'Visa-exempt status covers entry only; it does not authorize a paid performance.',
        'The Spanish promoter, venue or employer initiates the authorization; do not treat the show as a tourist trip.',
      ],
      crewNote:
        'The audiovisual exception covers technicians and artists working in that sector; for live shows, expect crew to need the same advance authorization as the performers.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'it',
    name: 'Italy',
    sources: [
      {
        label: 'Ministry of Labour: special entry cases for foreign workers',
        url: 'https://cliclavoro.gov.it/focus-on/stranieri-in-italia/lavoratori-extra-ue/casi-particolari-di-ingresso?language_content_entity=en',
      },
      {
        label: 'Ministry of Foreign Affairs: Il visto per l\u2019Italia portal',
        url: 'https://vistoperitalia.esteri.it/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid shows need a nulla osta work clearance',
      summary:
        'Italy does not give touring acts a short-gig exemption: performing for pay needs an employer-side work clearance (nulla osta) under the entertainment special cases of immigration law, issued outside the annual entry quota, or a self-employment work visa for independent artists on engagements under 90 days. A visa-exempt short stay covers tourism, meetings and promo only.',
      points: [
        'Artists and technical staff for concerts, opera, theatre and ballet are hired through the dedicated entertainment route: the Italian employer obtains the nulla osta, then the worker applies for the work visa.',
        'Self-employed artists on engagements under 90 days use a self-employment work visa tied to the specific Italian producer or client.',
        'The entertainment categories sit outside Italy\u2019s annual entry quotas, but the clearance itself is still mandatory.',
        'A visa-exempt short stay covers meetings and promo, not a paid performance.',
      ],
      crewNote:
        'Technical staff share the same entertainment categories as the performers, so fold crew into the Italian employer\u2019s nulla osta application rather than travelling on visitor status.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'nl',
    name: 'Netherlands',
    sources: [
      {
        label: 'UWV: when no work permit is needed (artists and short stays)',
        url: 'https://www.uwv.nl/nl/werkvergunning/wanneer-geen-werkvergunning',
      },
      {
        label: 'IND: work and residence permits',
        url: 'https://ind.nl/en/work',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Gigs up to six weeks need no work permit',
      summary:
        'The Netherlands exempts foreign artists coming to perform from the work permit (TWV) when the engagement runs no more than six consecutive weeks within a thirteen-week period, and the act\u2019s regular companions are covered too. Past that window the inviting Dutch organization applies for a TWV up to 90 days, or a combined single permit for longer stays.',
      points: [
        'The exemption covers performing artists for a maximum of six consecutive weeks inside any thirteen-week period.',
        'Regular companions travelling with the production can ride the same exemption.',
        'Engagements beyond the exempt window up to 90 days need a TWV applied for by the Dutch organizer.',
        'Visa-exempt passports still enter on the Schengen short stay; visa-required nationalities need a Schengen visa but keep the work-permit exemption.',
      ],
      crewNote:
        'Regular touring companions of the artist are covered by the same six-week exemption; locally hired or longer-engagement crew can fall under the permit rules instead.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'be',
    name: 'Belgium',
    sources: [
      {
        label: 'Brussels Economy and Employment: artist work authorisation',
        url: 'https://economy-employment.brussels/authorisation-work-artist',
      },
      {
        label: 'Flanders: employing a foreign performing artist',
        url: 'https://www.vlaanderen.be/en/working-enterprise-and-investment/working/employing-a-foreigner-in-flanders/categories/performing-artist',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Work permit is the rule; top-tier acts exempt',
      summary:
        'Belgium exempts only internationally renowned performing artists and the professionals their show requires, for a Belgian stay of up to 21 days per quarter. Everyone else needs a work authorization for a paid show: for up to 90 days it is granted by the region where the work happens, and beyond 90 days a single permit applies. Employment permits are regionalized across Flanders, Brussels and Wallonia, so check the authority for the venue\u2019s region.',
      points: [
        'Internationally renowned artists: exempt from the work authorization and the Limosa posting declaration for up to 21 days per quarter.',
        'Other paid performances of up to 90 days need a work authorization granted by the competent region.',
        'Over 90 days, or back-to-back engagements that add up past it, the single-permit route applies.',
        'Visa-required nationalities also need the matching Schengen or national visa on top of the authorization.',
      ],
      crewNote:
        'The renowned-artist exemption extends to the professionals the performance requires; otherwise technical crew should be covered by the same regional work authorization as the artists.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'at',
    name: 'Austria',
    sources: [
      {
        label: 'Austrian migration portal: artists',
        url: 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/artists/',
      },
      {
        label: 'WKO (Austrian Economic Chamber): employing foreign artists',
        url: 'https://www.wko.at/arbeitsrecht/beschaeftigung-auslaendischer-kuenstler',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Short artistic engagements are exempt with a filing',
      summary:
        'Austria waives the employment permit (Besch\u00e4ftigungsbewilligung) for musicians, concert and stage artists and other listed show-business professions engaged by an Austrian organizer for a one-day appearance or for up to eight weeks inside a single artistic production. The organizer simply notifies the regional AMS office by the day work starts. Longer engagements, or employment outside those frames, need the full permit.',
      points: [
        'The exemption covers musicians and concert, stage, circus, film, radio and TV professionals.',
        'It applies to a one-day engagement, or up to eight weeks within one continuous artistic production.',
        'The Austrian organizer files a notification with the regional AMS office no later than the first day of work; no permit decision is needed first.',
        'Self-employed artists sit outside the employment-permit system, though entry and visa rules still apply.',
        'Engagements beyond the exempt frames need a Besch\u00e4ftigungsbewilligung, and stays over six months a residence title for artists.',
      ],
      crewNote:
        'The exemption is defined by profession and covers the listed artistic and production roles; tour staff outside those categories should be confirmed with the Austrian organizer before travel.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
  {
    id: 'pt',
    name: 'Portugal',
    sources: [
      {
        label: 'gov.pt: visas for artistic activity and show workers',
        url: 'https://www.gov.pt/pt/servicos/pedir-um-visto-de-residencia-ou-estada-temporaria-para-o-exercicio-de-atividade-profissional-de-espetaculos',
      },
      {
        label: 'Ministry of Foreign Affairs: visas portal',
        url: 'https://vistos.mne.gov.pt/en/',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Paid gigs under 90 days ride the visa-free short stay',
      summary:
        'Portugal treats a short paid performance as covered by the Schengen short stay for visa-exempt passports, provided the artist is not employed by a Portuguese entity or paid through a Portuguese account. Longer engagements use the temporary-stay visa for artistic activity, which covers performers and show-company workers for up to a year. Confirm the setup with the promoter, because a local employment relationship flips the answer.',
      points: [
        'Visa-exempt passports typically perform for up to 90 days without a work visa when engaged by a foreign promoter or entity.',
        'Being employed by a Portuguese company and paid locally changes the route to a work-linked visa.',
        'Beyond 90 days, the temporary-stay visa for artistic activity covers performers and their show\u2019s workers for up to a year.',
        'Keep the contract and itinerary handy at the border; the entry stamp does the work the permit would elsewhere.',
      ],
      crewNote:
        'Show-company workers are named in the same artistic-activity visa framework as performers, so for longer engagements fold crew into the promoter\u2019s paperwork rather than relying on the short stay.',
    },
    overrides: { eu: FREE_MOVEMENT_EU },
  },
];
