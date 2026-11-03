import type { Destination } from './types';

export const LATIN_AMERICA: Destination[] = [
  {
    id: 'br',
    name: 'Brazil',
    sources: [
      {
        label: 'Brazilian consular service: artists and sportspersons visa (VITEM)',
        url: 'https://www.gov.br/mre/pt-br/consulado-londres/visa-section/types-of-visa/temporary-visa-vitem/artists-and-sportspersons-vitem-xii',
      },
      {
        label: 'Minist\u00e9rio da Justi\u00e7a: artistic or sports activity work authorization',
        url: 'https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/portal-de-imigracao-laboral/navegacao-guiada-1/possui-autorizacao-de-residencia/o-que-deseja/qual-a-finalidade-desejada-1/atividades-artisticas-ou-desportivas-com-contrato-por-prazo-determinado',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Paid shows need a temporary artist visa',
      summary:
        'Tourist entry does not cover paid performances in Brazil. Performing artists and sportspersons paid from a Brazilian source need the temporary visa for artists and sportspersons (VITEM), and the Brazilian sponsor or promoter must first get the work authorization approved inside Brazil before the consulate can issue the visa.',
      points: [
        'The Brazilian sponsor, promoter, or employer secures the prior work authorization for the artistic activity before the visa application is lodged.',
        'The artist visa category expressly covers assistants and technicians travelling with the act.',
        'The visa is typically granted for short engagements and can be extended inside Brazil.',
        'US, Canadian, and Australian passports now also need a visitor eVisa just for tourist entry; the artist visa is a separate layer for paid work.',
        'Unpaid promo and meetings can ride a visitor entry, but a paid performance cannot.',
      ],
      crewNote:
        'The official guidance names assistants and technicians inside the artist visa category itself, so crew should be included in the sponsor\u2019s authorization and the same visa applications.',
    },
  },
  {
    id: 'ar',
    name: 'Argentina',
    sources: [
      {
        label: 'Direcci\u00f3n Nacional de Migraciones: transitory paid-activity entry permit',
        url: 'https://www.argentina.gob.ar/servicio/obtener-un-permiso-de-ingreso-transitorio-para-realizar-tareas-remuneradas-o-no-en',
      },
      {
        label: 'Direcci\u00f3n Nacional de Migraciones: transitory entry categories',
        url: 'https://www.argentina.gob.ar/migraciones/permiso-de-ingreso-transitorio',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'The promoter files a transitory work authorization first',
      summary:
        'Tourist entry does not cover paid artistic work in Argentina. The standard route for a foreign artist is a transitory entry authorization for remunerated artistic tasks, filed electronically with the Direcci\u00f3n Nacional de Migraciones by an Argentine sponsor registered in the RENURE sponsor registry. The authorization is issued before travel and shown on arrival; longer contracts use temporary residence as an artist or sportsperson.',
      points: [
        'The Argentine promoter or producer must be registered in the RENURE sponsor registry to file the request.',
        'The application goes through the TIE 24H online system before you travel.',
        'The authorization covers remunerated artistic, technical, and professional tasks tied to the engagement.',
        'Visa-required nationalities must also sort their entry visa; the work authorization does not replace it.',
      ],
      crewNote:
        'Technicians and touring staff should be named in the same RENURE filing as the performers; a plain tourist entry does not cover them either.',
    },
  },
  {
    id: 'cl',
    name: 'Chile',
    sources: [
      {
        label: 'Servicio Nacional de Migraciones: work authorization for transitory stays',
        url: 'https://serviciomigraciones.cl/permanencia-transitoria/autorizacion-de-trabajo/',
      },
      {
        label: 'Servicio Nacional de Migraciones: tourist entry rules',
        url: 'https://serviciomigraciones.cl/permanencia-transitoria/subcategorias/turistas/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Visa-free entry, but paid shows need SERMIG approval',
      summary:
        'Most passports on a touring routing enter Chile visa-free as tourists, but tourist status expressly bars paid work. The exception built for artists is an online work authorization from the Servicio Nacional de Migraciones for members and staff of public shows, filed against a notarized contract or letter from the Chilean presenter. It can be requested before or after arrival, but it must be in place before the paid activity starts.',
      points: [
        'The SERMIG work authorization is an online filing backed by a Chilean contract or notarized letter from the presenter.',
        'It is designed for sporadic engagements: public show performers and staff, athletes, lecturers, and expert technicians.',
        'SERMIG asks that it be filed no later than the business day before the paid activity; for a routed tour, file it well ahead.',
        'The plain tourist Permanencia Transitoria covers promo and sightseeing, never a paid performance.',
      ],
      crewNote:
        'The authorization category is written for integrantes y personal de espect\u00e1culos p\u00fablicos, so technicians and tour staff file their own SERMIG authorization rather than riding on the artist\u2019s.',
    },
  },
  {
    id: 'co',
    name: 'Colombia',
    sources: [
      {
        label: 'Canciller\u00eda: visitor visa categories including events',
        url: 'https://www.cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/visa/necesito-un-visa',
      },
      {
        label: 'Migraci\u00f3n Colombia',
        url: 'https://www.migracioncolombia.gov.co/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'A paid show needs the visitor visa for events',
      summary:
        'Visa-exempt passports can take part in Colombian events without any visa only while no payment is received in the country. Once a local promoter is paying for the performance, the artist needs a Visitante (V) visa applied for in advance, with the events category being the usual fit for a performer. The Colombian organizer backs the application with a letter describing the event, the artist, and who covers costs.',
      points: [
        'The V events visa covers artists, athletes, organizers, and logistics staff for a named event.',
        'Any work permission on a V visa is limited to the event, project, or entity it was granted for.',
        'The visa-free event entry for exempt passports applies only when no salary or fee is paid in Colombia; a paid booking falls outside it.',
        'Unpaid promo, showcases, and meetings can ride the visa-free entry; the paid show cannot.',
      ],
      crewNote:
        'Event logistics staff are named in the V events category, so crew belong in the organizer\u2019s visa paperwork rather than entering as tourists.',
    },
  },
  {
    id: 'pe',
    name: 'Peru',
    sources: [
      {
        label: 'Superintendencia Nacional de Migraciones: temporary artist visa',
        url: 'https://www.gob.pe/12916-solicitud-de-visa-temporal-segun-calidad-migratoria-solicitar-visa-temporal-para-artistas',
      },
      {
        label: 'Superintendencia Nacional de Migraciones: temporary visa categories',
        url: 'https://www.gob.pe/12830-solicitud-de-visa-temporal-segun-calidad-migratoria',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Promoters file for the artistic migratory status in advance',
      summary:
        'Peru runs paid foreign performances through a dedicated temporary artist status (calidad migratoria art\u00edstica). The Peruvian promoter files the paperwork with Migraciones online before the artist travels, including the show contract registered with the labour ministry and a union pass from the relevant Peruvian performers\u2019 union. Once approved, the temporary artist visa covers the act and its listed entourage for the run of shows.',
      points: [
        'The Peruvian contracting company files with Migraciones before entry; artists cannot sort this at the border.',
        'The file includes the artistic contract registered with the labour ministry and a union pass (pase intersindical) from the corresponding artists\u2019 union.',
        'The artistic status is granted for a defined short period and can cover multiple shows on the same filing.',
        'Performing for pay on a plain tourist entry risks refusal; the status must be issued first.',
      ],
      crewNote:
        'The application asks for the promoter\u2019s list of artists and entourage, so make sure every technician and touring staff member is named on it.',
    },
  },
  {
    id: 'uy',
    name: 'Uruguay',
    sources: [
      {
        label: 'IMPO: Ley 18.250, non-resident admission categories',
        url: 'https://www.impo.com.uy/bases/leyes/18250-2008/36',
      },
      {
        label: 'IMPO: migration categories and work rights',
        url: 'https://www.impo.com.uy/migracion/',
      },
    ],
    defaultRule: {
      verdict: 'permit_free_gigs',
      headline: 'Show members enter under a named visitor category',
      summary:
        'Uruguay\u2019s migration law admits members of public artistic and cultural shows as non-residents, so a touring artist on a visa-exempt passport can enter for the engagement without a work visa or advance permit. The compliance work sits with the promoter: withholding Uruguay\u2019s non-resident income tax on the fee and handling venue and union paperwork. Seasonal engagements or an actual move use temporary residence under the artist category instead.',
      points: [
        'Ley 18.250 lists integrantes de espect\u00e1culos p\u00fablicos, art\u00edsticos o culturales as a non-resident admission category.',
        'Carry the contract and the promoter\u2019s invitation; the admission category is granted at the border.',
        'The promoter withholds Uruguay\u2019s non-resident tax (IRNR) on the performance fee.',
        'Season-long runs or ongoing local work need temporary residence under the artist category.',
      ],
      crewNote:
        'Touring crew fall under the same non-resident show-member category; name technicians and tour staff in the promoter\u2019s paperwork alongside the performers.',
    },
  },
  {
    id: 'cr',
    name: 'Costa Rica',
    sources: [
      {
        label: 'Reglamento de Extranjer\u00eda: special category for artists and show members',
        url: 'https://pgrweb.go.cr/scij/Busqueda/Normativa/Normas/nrm_articulo.aspx?nValor1=1&nValor2=72489&nValor3=140878&nValor5=130&param1=NRA',
      },
      {
        label: 'Direcci\u00f3n General de Migraci\u00f3n y Extranjer\u00eda',
        url: 'https://www.migracion.go.cr/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'Get the artist permit approved before you fly',
      summary:
        'Costa Rica requires a foreign artist to hold an authorization under the special migration category for artists, athletes, and public show members before performing, and the border actively enforces it: artists have been refused entry at the airport for arriving as tourists without the permit. The Costa Rican event organizer files the application with the Direcci\u00f3n General de Migraci\u00f3n y Extranjer\u00eda, backed by the event contract.',
      points: [
        'The artist permit is a special-category authorization under the migration law, requested through DGME.',
        'The event organizer or their legal representative sponsors the filing with the contract and event details.',
        'Migration police verify the authorization on arrival; entering as a tourist to play a paid show gets you turned back.',
        'Visa-required nationalities must also hold the entry visa; the artist permit does not replace it.',
      ],
      crewNote:
        'The special category covers integrantes de espect\u00e1culos p\u00fablicos, so crew and tour staff need to be covered by the same DGME filing as the performers.',
    },
  },
  {
    id: 'pa',
    name: 'Panama',
    sources: [
      {
        label: 'MITRADEL: temporary work permit for foreign artists',
        url: 'https://www.mitradel.gob.pa/migracion-laboral2/permiso-de-trabajo-temporales/',
      },
      {
        label: 'Servicio Nacional de Migraci\u00f3n',
        url: 'https://www.migracion.gob.pa/',
      },
    ],
    defaultRule: {
      verdict: 'work_authorization',
      headline: 'The promoter files for a temporary artist work permit',
      summary:
        'A paid performance in Panama needs a temporary work permit for foreign artists issued by the Ministry of Labour (MITRADEL), filed through a Panamanian lawyer by the hiring company ahead of the event. Panamanian rules also require national artists to be engaged to alternate with the foreign act, which the promoter handles inside the same paperwork. Entering as a tourist does not cover the performance.',
      points: [
        'The employer or promoter files the MITRADEL artist work permit through a licensed Panamanian attorney.',
        'Panamanian law requires local artists to be contracted to alternate with the foreign performers.',
        'The permit must be lodged ahead of the show date; last-minute filings put the performance at risk.',
        'Technicians and support staff use their own temporary work permit categories rather than tourist entry.',
      ],
      crewNote:
        'Crew are not folded into the artist permit; the promoter\u2019s attorney should file technicians under their own temporary work permit category.',
    },
  },
];
