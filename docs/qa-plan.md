# QA Delivery Plan - EPMCDMETST-74034

## Advanced Search Filters (Amenities & Property Type)

This doc describes a QA-focused delivery plan for the feature that adds advanced filters to the accommodations search results page:
- Amenities: Free Wi-Fi, Breakfast included
- Property Type: Hotel, Villa

Reference requirements: docs/requirements.md

---

## 1. Test Strategy

### 1.1 Test levels

- Unit testing (key behaviors)
  - Filter state management
  - URL parameter parsing/serialization
  - Combination logic (AND behavior)
  - Clear individual / clear all

- Integration/component testing
  - Filter UI controls -> API request payload
  - API response -> results rendering
  - URL sync between state and query params

- E2E testing (end to end)
  - Search -> apply filters -> verify results
  - Refresh, back/forward, share links
  - Cross-browser behavior

- Accessibility testing (WCAG 2.1 AA oriented)
  - Keyboard navigation
  - Screen readers
  - ARIA roles/labels and live region for results updates

- Performance (baseline)
  - Filter application latency target: < 500ms typical
  - Large result sets (e.g., 1000+)

---

## 2. QA Tasks (Checklist for Jira sub-tasks)

### 2.1 Prep alignment and blockers
- [ ] Validate requirements against docs/requirements.md
- [ ] Confirm amenity logic is AND (multi-select)
- [ ] Confirm property type selection is single-select
- [ ] Confirm URL param schema (e.g. ?propertyType=hotel&amenities=wifi,breakfast)
- [ ] Verify API contract (request/response fields)
- [ ] Ensure test data supports all combinations (matrix)

### 2.2 Functional execution
- [ ] Execute happy path cases (see docs/qa-test-cases.md)
- [ ] Execute edge/negative cases (see docs/qa-test-cases.md)
- [ ] Smoke regression of existing search (destination/dates/passengers)
- [ ] Verify empty-state usability and recovery

### 2.3 Accessibility verification
- [ ] Keyboard-only navigation, no traps
- [ ] Labels and state announced by screen reader
- [ ] Results update announced via live region (count)
- [ ] Axe scan (no critical/serious)

---

## 3. Risks and mitigations

- Risk: API does not support filters yet.
  - Mitigation: early API contract validation and data seeding request.

- Risk: Insufficient test data for combinations.
  - Mitigation: request a data matrix early (Wi-Fi, Breakfast, both, neither; Hotel, Villa).

- Risk: A11y defects (focus, keyboard, aria).
  - Mitigation: early a11y testing on DEV, automated axe scans, screen reader spot checks.
