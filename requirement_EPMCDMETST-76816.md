# Requirements – Non-Fiction Book Filters

- Jira Project: **EPMODMETST**
- Jira Issue: **EPMCDMETST-76816**
- Link: https://jiraeu.epam.com/browse/EPMODMETST-76816

## Summary
Extend book search filters to Non-Fiction category to unify filtering experience across all book categories.

## Purpose & User Value
Users currently have robust filter options for **Fiction** books, but **Non-Fiction** books have no filters. This inconsistency causes frustration and makes it difficult to narrow results. This requirement extends the existing filter feature to **Non-Fiction** searches so users can efficiently find books meeting their needs and experience consistent search functionality across categories.

## Preconditions
- User can access the online bookstore search/browse experience.
- User can navigate to **Non-Fiction** book results (via category browse or search results constrained to Non-Fiction).
- Fiction category filters already exist and include the categories/options listed below.

## Filters (parity with Fiction)
- **Book Format**: hardcover, paperback, eBook, audiobook
- **Language**: English, Spanish, French, German
- **Publication Date**: last 30 days, last 6 months, last year
- **Customer Reviews**: 4-stars and above, 3-stars and above

## Scenarios / Steps of Use
1. Navigate to **Non-Fiction** books (category page or a search returning Non-Fiction results).
2. View the filter panel.
3. Select a filter category and one option (e.g., Book Format = eBook).
4. Apply the filter (same interaction pattern as Fiction).
5. Optionally combine multiple filters (e.g., Language + Publication Date + Customer Reviews).
6. Clear all filters to return to the unfiltered results.

## Expected Result
- Non-Fiction results can be narrowed using the same filter categories and options as Fiction.
- Filter behavior and UI are consistent between Fiction and Non-Fiction.

## Affected Areas
- Search/browse results UI (filters panel) for Non-Fiction
- Search filtering/query logic for Non-Fiction
- API/backend filtering support (if category-specific logic exists)
- Analytics/telemetry for filter usage (if present for Fiction)
- QA automation/regression coverage for filters

## Acceptance Criteria
1. **Filter availability parity**: When viewing **Non-Fiction** books, a filter panel is available and includes Book Format, Language, Publication Date, and Customer Reviews with the defined options.
2. **Filter application**: Selecting and applying any single filter updates Non-Fiction results to show only matching books.
3. **Multi-filter combination**: Applying multiple filters narrows results to items matching all selected filters (same logic as Fiction).
0
-4. **Consistency**: The filter UI and interaction behavior for Non-Fiction matches Fiction (same layout, controls, and apply/clear behavior).
5. **Clear/reset**: User can clear all filters and Non-Fiction results return to the unfiltered state.
