# Suggested Implementation Tasks (for planning)

## UI
- Add/enable Filters panel on Non-Fiction listing/search pages.
- Reuse Fiction filter component where possible; ensure category-specific configuration supported.
- Show active filter indicators (chips/selected states).
- Implement Clear/Reset behavior.


## Backend/API (if applicable)
- Extend Non-Fiction search query to accept filter params.
- Ensure filter params map to catalog fields for Non-Fiction.
- Add/adjust tests for search/filter endpoints.


## QA
- Add test coverage:
  - Apply filters on Non-Fiction
  - Clear filters on Non-Fiction
  - Regression: Fiction filters unchanged
- Cross-browser/basic responsiveness checks for filter UI.


## Analytics (if applicable)
- Add events for filter applied/cleared in Non-Fiction.