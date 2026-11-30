# Implementation Plan - Advanced Filters for Accommodations Search

Jira: EPMCDMETST-74034
Branch: feature/advanced-filters-requirements

Scope:
- Add advanced filters on results page:
  - Amenities: Free Wi-Fi, Breakfast included (multi-select AND)
  - Property Type: Hotel, Villa (single-select)
  - AND across groups
- Persist state via URL query params:
  - propertyType=hotel|villa
  - amenities=wifi,breakfast (CSV)
  - Unknown ignored; normalize lower/trim/dedupe/stable sort
  - Each committed filter change pushes browser history entry (Back/Forward traverses changes)
- Empty state with recovery: Clear filters (advanced only)
- Accessibility: keyboard operable controls; results update announced via aria-live count

References:
- docs/requirements.md
- docs/architecture.md
- docs/qa-plan.md
- docs/qa-test-cases.md

---

## 0. Discovery / prerequisites

### P0-01 Validate codebase structure
Goal: locate results page, router, API client, listing model, existing filter patterns, and test tooling.
Estimate: 2-4h

### P0-02 Confirm API contract for filters
Goal: confirm exact request format and field names for:
- propertyType equality
- amenities match ALL
Estimate: 2-6h

---

## 1. Foundation (types + URL adapter)

### P1-01 Canonical filter constants and mapping
Deliverables:
- Types: Amenity (wifi|breakfast), PropertyType (hotel|villa)
- Label mapping for UI
Estimate: 2-3h

### P1-02 Normalization utilities + unit tests
Rules:
- lowercase, trim, dedupe, stable sort, ignore unknown
Estimate: 3-5h

### P1-03 URL adapter + unit tests
Implement parse/serialize for:
- propertyType
- amenities CSV
Also support popstate/router changes.
Estimate: 6-10h

### P1-04 Advanced filters state manager (hook/store) + unit tests
Actions:
- toggle amenity
- set property type
- clear amenities
- clear property type
- clear advanced (advanced only)
Estimate: 5-8h

---

## 2. UI

### P2-01 FilterPanel UI (checkboxes + radios) + component tests
A11y:
- use fieldset/legend + native inputs
- clear buttons are real buttons
Estimate: 6-12h

### P2-02 Wire FilterPanel into Results Page
- init from URL on load
- keep base search params intact
Estimate: 4-8h

---

## 3. Search integration

### P3-01 Search request builder + unit tests
- include filters
- amenities match ALL
- omit empty filter fields
Estimate: 3-6h

### P3-02 Search API client update (filters + cancellation/latest-wins)
- AbortController or requestId
Estimate: 4-8h

### P3-03 URL push per committed change + Back/Forward restore
- push history entry per filter change
- on popstate: parse URL and update state without re-pushing
- guard against sync loops
Estimate: 6-12h

### P3-04 Rendering states: loading/error/empty/success
- empty state with Clear filters (advanced only)
Estimate: 4-10h

---

## 4. Accessibility and polish

### P4-01 aria-live results count announcer
- aria-live polite, aria-atomic true
- aria-busy on results region while loading
Estimate: 3-6h

### P4-02 A11y pass
- keyboard flow
- screen reader spot checks
- axe scan (no critical/serious)
Estimate: 4-8h

---

## 5. Automated testing + rollout

### P5-01 Unit + integration coverage expansion
Include malformed URL handling and determinism.
Estimate: 6-14h

### P5-02 E2E tests mapped to docs/qa-test-cases.md
Cover:
- filter behavior
- refresh
- back/forward
- shared URL
- empty state
Estimate: 8-16h

### P5-03 Feature flag (optional, recommended)
Flag: advancedFiltersEnabled
Estimate: 2-5h

---

## Risks / assumptions
- Backend must support amenities match ALL; confirm early.
- Avoid URL sync loops; keep one adapter responsible for URL<->state.
- Ensure latest-wins request handling.
- Ensure test data covers combinations (hotel/villa x wifi/breakfast/both/neither).

---

## Definition of Done
- Meets all acceptance criteria in docs/requirements.md
- URL persistence + history traversal works as approved
- Empty state + recovery works
- Accessibility: keyboard + SR labels/state + aria-live updates
- Unit/integration/e2e tests passing
