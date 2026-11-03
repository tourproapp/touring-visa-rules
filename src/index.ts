/**
 * Rule data for the touring visa & work permit checker.
 *
 * Scope: short international performances (a tour leg, festival run, or one-off
 * gig) for musicians and their crew. Residency, long tours, and employed work
 * are intentionally out of scope.
 *
 * Accuracy rules for editors:
 * - Do not hardcode fees, exact processing times, or quota numbers. They go
 *   stale fast. Point readers at the official source instead.
 * - Every destination must link an official government/immigration source.
 * - Keep summaries directional ("typically", "usually") and update
 *   LAST_REVIEWED whenever the rules are checked against the sources.
 */

import { ASIA_PACIFIC } from './regions-asia';
import { CORE_DESTINATIONS } from './core';
import { EUROPE_NORTH } from './regions-europe-north';
import { EUROPE_WEST } from './regions-europe-west';
import { LATIN_AMERICA } from './regions-americas';
import { MIDDLE_EAST_AFRICA } from './regions-mea';
import type {
  Citizenship,
  CitizenshipId,
  Destination,
  DestinationId,
  RuleResult,
} from './types';

export type {
  Citizenship,
  CitizenshipId,
  Destination,
  DestinationId,
  Rule,
  RuleResult,
  SourceLink,
  Verdict,
} from './types';
export { DOMESTIC_RULE, FREE_MOVEMENT_EU } from './shared';

export const LAST_REVIEWED = '2026-11-02';

export const CITIZENSHIPS: Citizenship[] = [
  { id: 'us', label: 'United States' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'eu', label: 'EU / Schengen country' },
  { id: 'ca', label: 'Canada' },
  { id: 'au', label: 'Australia' },
  { id: 'nz', label: 'New Zealand' },
  { id: 'jp', label: 'Japan' },
  { id: 'other', label: 'Another passport' },
];

const coreById = new Map(CORE_DESTINATIONS.map((d) => [d.id, d]));

function core(id: DestinationId): Destination {
  const destination = coreById.get(id);
  if (!destination) throw new Error(`Missing core destination: ${id}`);
  return destination;
}

/** Picker order: destinations grouped by region for the select UI. */
export const DESTINATION_GROUPS: {
  label: string;
  destinations: Destination[];
}[] = [
  { label: 'North America', destinations: [core('us'), core('ca')] },
  {
    label: 'Europe',
    destinations: [
      core('uk'),
      core('ie'),
      ...EUROPE_WEST,
      ...EUROPE_NORTH,
      core('schengen'),
    ],
  },
  { label: 'Latin America', destinations: [core('mx'), ...LATIN_AMERICA] },
  {
    label: 'Asia-Pacific',
    destinations: [core('jp'), core('au'), core('nz'), ...ASIA_PACIFIC],
  },
  { label: 'Middle East & Africa', destinations: [...MIDDLE_EAST_AFRICA] },
];

export const DESTINATIONS: Destination[] = DESTINATION_GROUPS.flatMap(
  (group) => group.destinations,
);

export function getRule(
  citizenship: CitizenshipId,
  destinationId: DestinationId,
): RuleResult {
  const destination = DESTINATIONS.find((d) => d.id === destinationId);
  if (!destination) {
    throw new Error(`Unknown destination: ${destinationId}`);
  }
  const rule = destination.overrides?.[citizenship] ?? destination.defaultRule;
  return {
    destination,
    rule,
    isGenericPassport: citizenship === 'other',
  };
}
