# touring-visa-rules

Visa and work-permit rules for **touring artists and crew**, across 58 destinations, structured as data with official government sources.

This dataset powers the free interactive [TourPro Visa Checker](https://www.tourpro.app/tools/visa-checker) - pick a passport and a destination and get a plain-English answer. The canonical, always-current version lives there; this repo is the same data in reusable form.

Scope: short international performances (a tour leg, festival run, or one-off gig) for musicians and their crew. Residency, long tours, and employed work are intentionally out of scope.

**This is directional guidance, not legal advice.** Rules change; every entry links the official source so you can verify before you book.

## Install

```bash
npm install @tourproapp/touring-visa-rules
```

```ts
import { getRule, DESTINATIONS, DESTINATION_GROUPS, CITIZENSHIPS, LAST_REVIEWED } from '@tourproapp/touring-visa-rules';

const { destination, rule } = getRule('uk', 'no');   // UK passport -> Norway
rule.verdict;   // 'permit_free_gigs' | 'conditional_entry' | 'work_authorization' | 'free_movement' | 'domestic'
rule.headline;  // one-line answer
rule.summary;   // 2-4 sentence explanation
rule.points;    // scannable detail bullets
rule.crewNote;  // extra note for crew, when present
destination.sources; // official government/immigration links
```

No JS? The same data ships as plain JSON under `data/`:

- `data/destinations.json` - flat list of all 58 destinations
- `data/groups.json` - destinations grouped by region (North America / Europe / Latin America / Asia-Pacific / Middle East & Africa)
- `data/citizenships.json` - the passport options the rules distinguish (us, uk, eu, ca, au, nz, jp, other)

Each JSON file carries a `lastReviewed` date.

## Data model

| Field | Meaning |
| --- | --- |
| `defaultRule` | Rule for foreign nationals, used unless an override exists |
| `overrides` | Per-citizenship rules where the outcome genuinely differs (e.g. UK passports in Norway) |
| `rule.verdict` | `permit_free_gigs`, `conditional_entry`, `work_authorization`, `free_movement`, or `domestic` |
| `rule.crewNote` | Extra guidance shown for crew members |
| `sources` | Official government/immigration links - always verify there before acting |

## Updating the data

This data is re-verified against the official sources quarterly.

- Edit the per-region files under `src/` (`regions-americas.ts`, `regions-asia.ts`, `regions-europe-*.ts`, `regions-mea.ts`, `core.ts`).
- Every destination must link an official government or immigration source.
- Do not hardcode fees, exact processing times, or quota numbers - they go stale fast. Point at the official source instead.
- Keep summaries directional ("typically", "usually") and bump `LAST_REVIEWED` in `src/index.ts` whenever rules are checked.
- `npm test` regenerates `data/*.json`, typechecks, and validates structure.

Corrections and new destinations are welcome as PRs - include the official source link that backs the change.

## Releasing

Releases publish through `.github/workflows/publish.yml` when a GitHub release is published. The release tag must be `vX.Y.Z` and match `package.json`.

npm trusted publishing can only be configured after the package exists on npm. Publish the first version manually with an account in the `@tourproapp` npm org, then configure the GitHub Actions trusted publisher for this repository and workflow in the npm package settings.

## Source

Maintained by [TourPro](https://tourpro.app), tour management software for live music. The upstream copy lives in the TourPro monorepo and is synced here on release.

## License

MIT
