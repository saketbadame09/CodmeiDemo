# Story: Advanced Accommodation Search Filters (Amenities + Property Type)

- Jira: https://jiraeu.epam.com/browse/EPMCDMETST-76146

## Background / Context
Travelers are overwhelmed by a large set of accommodation options (hotels, vacation rentals, etc.). The current search supports only:
- destination
- travel dates
- number of passengers

Users cannot refine results by preferences such as amenities or property type, which leads to frustration and longer time-to-find.

## Problem Statement
The lack of advanced filtering prevents users from quickly finding accommodations that match their needs (e.g., free Wi-Fi, breakfast included, hotel vs villa).

## Goals
Provide advanced filters to refine accommodation search results by:
- Amenities: Free Wi-Fi, Breakfast included
- Property Type: Hotel, Villa

## In Scope (MVP)
- Add filter UI controls for the listed amenities and property types
- Apply filters to search results
- Allow combining filters across categories
- Show active filters and allow removing them
- Show an empty state when no results match with a clear-filters action

## Out of Scope (for this story)
- Customer review score filters
- Additional amenities or property types beyond those listed
- Personalization / recommendations

## Assumptions
- Each accommodation item returned by the search has metadata:
  - amenities (including free Wi-Fi, breakfast included)
  - property type (including hotel, villa)

## Preconditions
- User is on the accommodation search results page.
- A destination, travel dates, and number of passengers have been entered to generate initial results.
- Search results contain accommodations with metadata for amenities and property type.

## Scenarios / Steps
### Scenario 1: Filter by amenities
1. Open advanced filters panel/section.
2. Select Free Wi-Fi.
3. Apply filters.
4. (Optional) Add Breakfast included and re-apply.

### Scenario 2: Filter by property type
1. Open advanced filters panel/section.
2. Select property type = Hotel.
3. Apply filters.
4. Change property type to Villa and apply filters.

### Scenario 3: Combine filters
1. Select Breakfast included.
2. Select property type = Villa.
3. Apply filters.

## Expected Result
- Search results update to show only accommodations matching selected amenity(ies) and/or property type.
- Active filters are clearly displayed (e.g., as chips/tags) and can be removed.
- If no accommodations match, an empty state is shown with an option to clear filters.

## Acceptance Criteria
- AC1: Users can filter accommodations by amenities: Free Wi-Fi and Breakfast included.
- AC2: Users can filter accommodations by property type: Hotel and Villa.
- AC3: Applying a filter updates the results to include only matching accommodations.
- AC4: Users can combine amenities and property type filters; results reflect the combined criteria.
- AC5: Applied filters are visible and removable; removing a filter updates results accordingly.
- AC6: When filters yield zero results, an informative empty state is displayed with a Clear filters action.
