# Code Review - Advanced Filters (EPMCDMETST-74034)

Branch: feature/advanced-filters-requirements
Implementation commit reviewed: 1c9e20c91fed77958ef546ccafda48ddc60a745a

## Summary
Implementation meets core functional requirements:
- Amenities filter is multi-select AND
- Property Type is single-select
- AND across groups
- URL persistence with CSV amenities + normalization (lower/trim/dedupe/sort; ignore unknown)
- push history entry per committed change
- Empty state with Clear filters recovery (advanced-only)
- Accessibility basics: native controls + aria-live + aria-busy

## Findings (prioritized)

### 1) High - Type safety regression (use of any)
- File: src/pages/ResultsPage/ResultsPage.tsx
- Issue: handlers use (a: any) and (p: any), bypassing Amenity and PropertyType types.
- Risk: invalid values could enter state/URL.
- Recommendation: type handler args as Amenity and PropertyType | null.

### 2) Medium - URL/history sync edge case (string equality guard)
- File: src/pages/ResultsPage/ResultsPage.tsx
- Issue: lastSearchRef compares raw search strings; ordering/encoding differences can cause desync.
- Recommendation: compare parsed filter objects or treat location.search as source of truth.

### 3) Medium - A11y robustness for aria-live
- File: src/pages/ResultsPage/ResultsPage.tsx
- Issue: live region swaps between loading and count; can create noisy/double announcements.
- Recommendation: keep count stable and announce loading separately (role=status) or ensure no duplicate announcements.

### 4) Low - Missing tests for normalization + back/forward traversal
- Add tests to cover:
  - malformed/duplicate/uppercase params normalization
  - Back/Forward restoring intermediate filter states (TC-009)

### 5) Low - Duplicate Clear filters buttons
- Issue: Two buttons with same accessible name; tests use indexing; can be ambiguous.
- Recommendation: scope tests via within() and/or adjust accessible labels.

## Conclusion
Approved with minor follow-ups recommended above.
