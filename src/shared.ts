import type { Rule } from './types';

export const DOMESTIC_RULE: Rule = {
  verdict: 'domestic',
  headline: 'Home turf, no visa needed',
  summary:
    'A citizen performing at home has no immigration question to solve. This checker is for international legs: pick a different destination country to see what applies there.',
  points: [],
};

export const FREE_MOVEMENT_EU: Rule = {
  verdict: 'free_movement',
  headline: 'Free movement: live and work freely',
  summary:
    'EU free-movement rights cover paid work, so a citizen of an EU member state can tour and perform here without a visa or work permit.',
  points: [],
};
