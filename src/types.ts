export type CitizenshipId =
  | 'us'
  | 'uk'
  | 'eu'
  | 'ca'
  | 'au'
  | 'nz'
  | 'jp'
  | 'other';

export type DestinationId =
  | 'us'
  | 'uk'
  | 'schengen'
  | 'ie'
  | 'ca'
  | 'jp'
  | 'au'
  | 'nz'
  | 'mx'
  | 'fr'
  | 'de'
  | 'es'
  | 'it'
  | 'nl'
  | 'be'
  | 'at'
  | 'pt'
  | 'se'
  | 'dk'
  | 'fi'
  | 'no'
  | 'is'
  | 'ch'
  | 'pl'
  | 'cz'
  | 'hu'
  | 'gr'
  | 'hr'
  | 'ee'
  | 'lv'
  | 'lt'
  | 'kr'
  | 'cn'
  | 'hk'
  | 'tw'
  | 'sg'
  | 'th'
  | 'vn'
  | 'id'
  | 'my'
  | 'ph'
  | 'in'
  | 'br'
  | 'ar'
  | 'cl'
  | 'co'
  | 'pe'
  | 'uy'
  | 'cr'
  | 'pa'
  | 'ae'
  | 'sa'
  | 'qa'
  | 'il'
  | 'tr'
  | 'za'
  | 'ma'
  | 'ke';

/**
 * How easy it is to legally play a paid show:
 * - `domestic`: citizen of the destination, no immigration question at all
 * - `free_movement`: treaty right to live and work (EU free movement, CTA)
 * - `permit_free_gigs`: a named exemption or on-arrival status covers paid
 *   performances without a work visa
 * - `conditional_entry`: short paid work is possible on a visitor/entry route
 *   but only inside stated limits
 * - `work_authorization`: a work visa, sponsored status, or government
 *   authorization is needed before performing
 */
export type Verdict =
  | 'domestic'
  | 'free_movement'
  | 'permit_free_gigs'
  | 'conditional_entry'
  | 'work_authorization';

export interface SourceLink {
  label: string;
  url: string;
}

export interface Rule {
  verdict: Verdict;
  /** One-line answer shown under the verdict badge. */
  headline: string;
  /** 2-4 sentence plain-English explanation. */
  summary: string;
  /** Scannable detail bullets, each a single sentence. */
  points: string[];
  /** Extra note shown only when the user picks the "crew" role. */
  crewNote?: string;
}

export interface Citizenship {
  id: CitizenshipId;
  label: string;
}

export interface Destination {
  id: DestinationId;
  /** Short label used in the picker and result card. */
  name: string;
  /** Optional clarifier shown next to the name (e.g. that it is a zone). */
  note?: string;
  sources: SourceLink[];
  /** Rule for foreign nationals; used unless a citizenship override exists. */
  defaultRule: Rule;
  /** Per-citizenship rules where the outcome genuinely differs. */
  overrides?: Partial<Record<CitizenshipId, Rule>>;
}

export interface RuleResult {
  destination: Destination;
  rule: Rule;
  /** True when the "other passport" fallback message should be shown. */
  isGenericPassport: boolean;
}
