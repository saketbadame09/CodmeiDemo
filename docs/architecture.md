# Architecture - Advanced Filters for Accommodations Search

Scope: Add advanced filters on accommodations search results page:
- Amenities: Free Wi-Fi, Breakfast included (multi-select, AND)
- Property Type: Hotel, Villa (single-select)
- Combine across groups (AND)
- Persist state via URL query params
- Accessible UI and perceivable results updates

References:
- Requirements: docs/requirements.md
- QA Plan: docs/qa-plan.md, docs/qa-test-cases.md

---

## 1. Architecture overview

### 1.1 Frontend modules/components

1) FilterPanel (presentational UI)
- Amenities control: checkbox group
- Property Type control: radio group
- Clear individual and Clear all

2) Filter State Manager (hook/store local to results page)
- Holds normalized advanced filter state
- Provides actions to mutate state

3) Query Param Sync Adapter (URL <-> state)
- Parses query params on initial load and on popstate (back/forward)
- Serializes state to URL on changes
- Sanitizes invalid values (ignore unknown values, do not crash)

4) Search Query Builder
- Translates UI state into backend request payload
- Encodes AND semantics for amenities (match ALL)

5) Search API Client
- Calls backend search endpoint with filters included
- Supports cancellation / latest-wins to avoid race conditions while toggling quickly

6) Results Renderer
- Renders loading, error, empty, success
- Empty state includes a recovery action: Clear filters

7) Accessibility helpers
- ARIA live announcer to announce results count changes
- Use native checkbox/radio semantics (or correct ARIA roles if custom)

### 1.2 Backend/API expectations
- Each listing should expose:
  - propertyType (e.g., hotel, villa)
  - amenities[] (e.g., wifi, breakfast)
- Search endpoint supports filtering by:
  - propertyType equality
  - amenities contains ALL selected

---

## 2. Data contract proposal

### 2.1 Canonical values
- amenities: wifi, breakfast
- propertyType: hotel, villa

### 2.2 UI state

```ts
type Amenity = 'wifi' | 'breakfast';
type PropertyType = 'hotel' | 'villa';

type AdvancedFiltersState = {
  amenities: Amenity[];               // multi-select
  propertyType: PropertyType | null;  // single-select
};
```

### 2.3 URL query params (approved)
- propertyType=hotel|villa
- amenities=wifi,breakfast (CSV)

Normalization rules:
- Lowercase
- Trim whitespace
- Dedupe
- Stable sort (deterministic URLs)
- Ignore unknown values

History behavior (approved):
- Each committed filter change should push a history entry (pushState / router navigation), so Back/Forward traverses filter changes.

Example:
- ?destination=Paris&checkIn=...&checkOut=...&passengers=2&propertyType=hotel&amenities=wifi,breakfast

### 2.4 API request payload

Recommend a structure that preserves semantics explicitly:

```json
{
  "destination": "Paris",
  "checkIn": "2026-12-10",
  "checkOut": "2026-12-15",
  "passengers": 2,
  "filters": {
    "propertyType": "hotel",
    "amenities": {
      "match": "ALL",
      "values": ["wifi", "breakfast"]
    }
  }
}
```

Semantics:
- Amenities: match ALL selected values (AND)
- Across groups: propertyType AND amenities

---

## 3. Sequence / data flow

1) Page load
- Parse base search params (destination/dates/passengers)
- Parse advanced filters from URL
- Initialize filter state
- Issue initial search request

2) User changes filter
- Update filter state
- Update URL query params (push history entry per committed change)
- Optional debounce (150-300ms) to avoid burst requests
- Send search request; cancel in-flight requests

3) Response handling
- Render results
- Announce result count change in an aria-live region (polite)
- If 0 results: show empty state with Clear filters (advanced only)

4) Back/forward navigation
- Listen to router changes
- Re-parse URL into state
- Re-run search

---

## 4. Non-functional considerations

### 4.1 Performance
- Debounce rapid toggles
- Cancel in-flight requests (AbortController) or ignore stale responses (requestId latest-wins)

### 4.2 Accessibility
- Controls are keyboard operable
- Correct labels and state announcements
- Results update is perceivable (aria-live polite)
- Focus management: avoid disruptive focus jumps; ensure empty-state actions are reachable

### 4.3 Resilience
- Ignore malformed URL values
- Handle API errors with retry guidance
- Keep UI consistent while loading (aria-busy)

### 4.4 Observability
- Track filter interactions (selected values)
- Track search latency and error rate
- Track empty-state frequency

---

## 5. Risks and mitigations

- Backend does not support AND amenities filtering
  - Mitigation: confirm contract early; add contract tests/mocks

- Data mismatch (labels vs canonical values)
  - Mitigation: single mapping table; unit tests

- Race conditions during rapid toggling
  - Mitigation: cancellation or requestId latest-wins

- URL sync loops
  - Mitigation: single adapter responsible for URL <-> state; unit tests around parse/serialize
