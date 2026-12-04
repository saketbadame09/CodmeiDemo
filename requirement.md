# Advanced Accommodation Search Filters (Amenities + Property Type)

## Context
Travelers often feel overwhelmed by too many accommodation options. Current search filtering supports only destination, travel dates, and number of passengers. Missing advanced filters leads to frustration and poor ability to find accommodations matching preferences.

## Problem
- Missing filters for amenities (Free Wi‑Fi, Breakfast included) cause poor user experience.
- Missing customer review filters make it harder to find trustworthy/high-rated accommodations (not in current scope unless approved separately).

## Scope (This Story)
Add advanced filters so users can refine search results by:
1. Amenities:
   - Free Wi‑Fi
   - Breakfast included
2. Property Type:
   - Hotel
  - Villa

## Preconditions
- User can access accommodation search.
- User performs a search with destination, travel dates, and passengers.
- Search results page is displayed.

## User Scenarios
### Scenario 1: Filter by Amenities
1. Perform search.
2. Open Filters.
3. Select Free Wi‑Fi and/or Breakfast included.
4. Apply filters.
**Expected:** Results show only accommodations matching selected amenities.

### Scenario 2: Filter by Property Type
1. Perform search.
2. Open Filters.
3. Select Hotel or Villa.
4. Apply filters.
**Expected:** Results show only accommodations of selected type.

### Scenario 3: Combine Filters
1. Perform search.
2. Select amenities and property type.
3. Apply filters.
**Expected:** Results match all selected criteria.

## Acceptance Criteria
1. Amenities options (Free Wi‑Fi, Breakfast included) are available on the results filter panel.
2. Applying selected amenities filters results to accommodations containing all selected amenities (AND logic).
3. Property Type options (Hotel, Villa) are available on the results filter panel.
4. Applying a property type filter shows only accommodations of the selected type.
5. Combined filters apply together (amenities + property type).
6. If no results match, show a “No results found” message and allow users to modify/clear filters.
7. Applied filters persist while the user continues interacting with the results page (e.g., sorting/pagination if applicable).
