# CAPS Private-Market RFX

Consultadd Public Services (CAPS) go-to-market research for the US private market, December 2026. **One artifact holds everything: `index.html`.**

## What is in index.html (8 tabs)
1. **US map** – 272 large private organizations by HQ state; click a state to filter.
2. **Company analysis** – the register. Each company opens into three sub-tabs: (1) company information and entry process; (2) IT decision makers – named CIO/CTO/CISO/VP IT from public sources with title, start date, source link and the official procurement channel; (3) IT infrastructure today, needs in the next 24 months, IT-spend estimate with the CAPS-addressable slice, and the CAPS play.
3. **Competitors** – 28 competitors in three tiers with a service-line positioning table.
4. **Approach & segmentation** – open/gated × fit matrix, entry playbook, team sequencing.
5. **Start here (30 days)** – week-1 unlocks, first 20 companies, first 5 Indian-American conversations, weekly rhythm, channel spend.
6. **Indian-American decision makers** – 33 named executives with public association roles (IACCGH, USICOC, AAHOA, TiE).
7. **Mid-market targets (76)** – scored and filterable.
8. **Market sizing** – TAM $38.9B / SAM $9.6B / SOM $38M by segment plus the where-to-win scorecard.

## Data files
| File | What it is |
|---|---|
| `index.html` | The full interactive artifact (self-contained) |
| `companies.csv` | 272 organizations: platform, access model, registration URL, scores, tier |
| `deep_dive.csv` | Per-company IT leaders, procurement channel, IT estate, 24-month needs, spend estimate, CAPS play, sources |
| `competitors.csv` | 28 competitors in three tiers |
| `indian_american_decision_makers.csv` | 33 named executives with public association roles |
| `START_HERE.md` | 30-day execution order |

## Method and limits
Inclusion rule: private-sector organization, revenue >= $500M or >= 1,000 employees, with a public supplier registration page, procurement portal or supplier-diversity program. Verification level is stated per row. IT-leader names come only from public sources (press releases, leadership pages, SEC filings, conference bios); no LinkedIn scraping and no personal contact details are stored. 196 of 272 companies have a named IT leader; the rest are flagged "not found in public sources yet". IT-spend figures are revenue × industry benchmark (utilities 2–4%, healthcare 4–7%, financial 6–10%, retail/manufacturing/logistics 2–3%, education 4–6%) with 15–20% treated as externally addressable; the assumption is stated in each row.

Known corporate changes to apply: Comerica absorbed into Fifth Third (Sept 2026); Steelcase into HNI; Webster Bank being acquired by Santander.
