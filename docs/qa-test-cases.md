# QA Test Cases - EPMCDMETST-74034

## Advanced Search Filters (Amenities & Property Type)

Reference: docs/requirements.md

---

## A. Happy path

### TC-001 Apply single amenity (Free Wi-Fi)
Pre: results contain mix of listings with and without Wi-Fi
Steps:
1. Open results page for valid destination/dates/passengers
2. Select Amenities -> Free Wi-Fi
Expected:
- results update
- all visible listings have Wi-Fi
- applied filter visible/selected

### TC-002 Apply multiple amenities (AND)
Steps:
1. Select Free Wi-Fi
2. Select Breakfast included
Expected:
- results contain only listings that have BOTH amenities

### TC-003 Filter by property type (Hotel)
Steps:
1. Select Property Type -> Hotel
Expected:
- results contain only Hotel listings

### TC-004 Filter by property type (Villa)
Steps:
1. Select Property Type -> Villa
Expected:
- results contain only Villa listings

### TC-005 Combined filtering across groups
Steps:
1. Select Property Type -> Hotel
2. Select Amenities -> Free Wi-Fi
Expected:
- results contain only Hotel listings WITH Wi-Fi

### TC-006 Remove individual filter keeps others
Steps:
1. Apply Hotel + Breakfast
2. Remove Breakfast only
Expected:
- Hotel remains applied
- results show Hotels (any amenities)

### TC-007 Clear all resets to base search
Steps:
1. Apply any filters
2. Use Clear all
Expected:
- all advanced filters cleared
- results match base search (destination/dates/passengers)

---

## B. URL persistence and navigation

### TC-008 Refresh persists filters
Steps:
1. Apply Hotel + Wi-Fi
2. Refresh page
Expected:
- filter controls still selected
- results still filtered

### TC-009 Back/forward restores intermediate filter state (history)
Pre: URL updates push a history entry for each committed filter change
Steps:
1. Apply Wi-Fi
2. Apply Breakfast
3. Use browser Back
Expected:
- Breakfast removed, Wi-Fi remains
4. Use browser Forward
Expected:
- Breakfast returns

### TC-010 Open shared URL restores state
Steps:
1. Copy URL with filters applied
2. Open in new tab / incognito
Expected:
- filters restored from URL
- results match

### TC-011 Malformed URL params handled gracefully
Steps:
1. Open URL with unknown values (e.g., propertyType=unknown, amenities=abc)
Expected:
- app ignores invalid values
- no crash
- UI shows no invalid selections

---

## C. Empty state

### TC-012 No results for selected combination
Steps:
1. Choose a combination known to return zero results
Expected:
- empty-state message (not an error)
- selected filters remain visible
- clear filters action available

### TC-013 Empty-state recovery
Steps:
1. From empty state, click Clear filters
Expected:
- results restored

---

## D. Accessibility

### TC-021 Keyboard navigation
Steps:
1. Use Tab/Shift-Tab to reach filter controls
2. Toggle amenity selection using Space/Enter
Expected:
- operable without mouse
- visible focus indicator

### TC-022 Screen reader announces label and state
Steps:
1. Focus each filter control
Expected:
- screen reader announces name and selected/unselected state

### TC-023 Results update announcement
Steps:
1. Toggle a filter
Expected:
- results update is announced (e.g., via aria-live count) OR equivalent accessible feedback
