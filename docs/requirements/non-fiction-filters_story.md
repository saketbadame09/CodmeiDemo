# Story: Add Non-Fiction filters to unify book search experience across categories

## Problem
Fiction books provide robust filtering, while Non-Fiction provides no filters. Users experience inconsistency and difficulty finding relevant Non-Fiction books.

## Goal
Extend the existing filter feature to Non-Fiction book searches so users can narrow results and experience consistent search behavior across categories.

## In Scope
- Provide a Filters panel on Non-Fiction search/listing pages.
- Support applying selected filter criteria to Non-Fiction results.
- Support clearing/resetting filters for Non-Fiction.
- Ensure UX consistency with Fiction filters.
- Ensure no regression to Fiction filtering.


## Out of Scope (needs confirmation)
- Introducing entirely new filter dimensions unique to Non-Fiction (beyond those already used for Fiction).
- Personalization/recommendations based on filter usage.
- Changes to inventory/catalog data quality.


## Assumptions
- Fiction filtering already exists and can be reused/extended.
- Non-Fiction catalog/search supports querying by filterable fields (or will be extended to do so).


## Open Questions (to confirm)
1. Which specific filters must be available for Non-Fiction (same as Fiction, or a defined subset)?
2. Are filters shown on both:
   - Category browse listing page (Non-Fiction landing)
   - Search results page when searching within Non-Fiction?
3. Should filters persist when navigating between pages (pagination, sorting, opening a book detail and coming back)?
4 . Any analytics/tracking requirements for Non-Fiction filter usage?
5. Any performance constraints (e.g., results must update within X seconds)?
