import { mkdirSync, writeFileSync } from 'node:fs';
import {
  CITIZENSHIPS,
  DESTINATION_GROUPS,
  DESTINATIONS,
  LAST_REVIEWED,
} from '../dist/index.js';

mkdirSync(new URL('../data/', import.meta.url), { recursive: true });

const write = (name, value) =>
  writeFileSync(
    new URL(`../data/${name}`, import.meta.url),
    JSON.stringify({ lastReviewed: LAST_REVIEWED, data: value }, null, 2) + '\n',
  );

write('destinations.json', DESTINATIONS);
write('groups.json', DESTINATION_GROUPS);
write('citizenships.json', CITIZENSHIPS);

console.log(`Wrote ${DESTINATIONS.length} destinations (reviewed ${LAST_REVIEWED})`);
