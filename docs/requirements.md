# Accommodations Search - Advanced Filters (Requirements)

Scenario:
Travelers often feel overwhelmed by too many options when choosing places to stay (hotels, vacation rentals, etc.). Currently, the search feature allows filtering only by destination, travel dates, and the number of passengers. More detailed filters, such as amenities and customer review scores, are missing. This creates frustration and makes it difficult for users to find accommodations matching specific preferences.

Scope in this document:
- Add advanced filters for (1) Amenities and (2) Property Type.

## Assumed defaults (approved)
- Amenities are multi-select and combine with AND logic (e.g., Wi-Fi + Breakfast).
- Property Type is single-select to start (Hotel or Villa).
- Filters are available on the results page (after initial search).
- Selections are persisted via URL query parameters (refresh/back/share).
- URL history behavior: pushState per committed change (so Back/Forward navigates through filter changes).
- Clear filters clears advanced filters only (keeps destination/dates/passengers).

## Epic
Summary: Add Advanced Filters (Amenities, Property Type) to Accommodations Search

Business value:
Reduce choice overwhelm and improve conversion by enabling preference-based refinement.

Success metrics (placeholder targets):
- +5% click-through rate (results -> details)
- -10% time to first detail click
- +2% booking initiation rate

Epic Acceptance Criteria (high-level):
- Amenities and Property Type filters are available on the results page
- Filters can be combined and cleared
- Empty state is shown when no matches, with a clear recovery action
- Accessible operation (keyboard + screen reader)
- Filter state persists via URL

## User Stories

### Story 1 - Amenities filter (Free Wi-Fi, Breakfast included)
Acceptance Criteria:
```gherkin
Scenario: Apply single amenity filter (Free Wi-Fi)
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select the "Free Wi-Fi" amenity filter
  Then the results list shows only accommodations that include "Free Wi-Fi"
  And the selected filter is visibly applied

Scenario: Apply multiple amenities (AND behavior)
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select the "Free Wi-Fi" and "Breakfast included" amenity filters
  Then the results list shows only accommodations that include "Free Wi-Fi" and "Breakfast included"

Scenario: Clear amenity filters returns to base search results
  Given I have accommodation search results with "Free Wi-Fi" filter applied
  When I clear the "Free Wi-Fi" filter
  Then the results list returns to the unfiltered results for the same destination, dates, and passengers

Scenario: No results for selected amenities
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select amenity filters that match no accommodations
  Then I see an empty-state message indicating no matching results
  And I can clear filters from the empty-state to view results again
```

### Story 2 - Property Type filter (Hotel, Villa)
Acceptance Criteria:
```gherkin
Scenario: Filter by Hotel
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select "Hotel" as the property type
  Then the results list shows only accommodations with property type "Hotel"

Scenario: Filter by Villa
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select "Villa" as the property type
  Then the results list shows only accommodations with property type "Villa"

Scenario: Default behavior with no property type selected
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I do not select any property type filter
  Then the results list includes all property types returned by the base search
```

### Story 3 - Combined filtering
Acceptance Criteria:
```gherkin
Scenario: Combine property type and amenities (AND across groups)
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select property type "Hotel"
  And I select the amenity "Free Wi-Fi"
  Then the results list shows only accommodations that are "Hotel" and include "Free Wi-Fi"

Scenario: Combination yields no results
  Given I have accommodation search results for a valid destination, dates, and passengers
  When I select property type "Villa"
  And I select amenities that no villas in the results have
  Then I see an empty-state message indicating no matching results
  And the UI still displays the selected filters as applied

Scenario: Applied filters are visible and removable individually
  Given I have accommodation search results with property type "Hotel" and amenity "Breakfast included" applied
  When I remove only the "Breakfast included" filter
  Then the results list updates to show accommodations matching property type "Hotel" only
  And the "Hotel" filter remains applied
```

### Story 4 - Persist filters in URL
Acceptance Criteria:
```gherkin
Scenario: Filters persist on page refresh
  Given I have accommodation search results with "Hotel" and "Free Wi-Fi" filters applied
  When I refresh the page
  Then the same filters are still applied
  And the results list matches the applied filters

Scenario: Filters restore from shared URL
  Given I have a URL that contains filters for property type "Villa" and amenity "Breakfast included"
  When I open the URL
  Then the filter controls show "Villa" and "Breakfast included" as selected
  And the results list matches those filters
```

### Story 5 - Accessibility and usable empty state
Acceptance Criteria:
```gherkin
Scenario: Keyboard navigation and operation
  Given I am on the accommodation results page
  When I use the keyboard to navigate to the filter controls
  And I toggle "Free Wi-Fi" and select "Hotel" without using a mouse
  Then the selected state is visually indicated
  And the results update accordingly

Scenario: Screen reader announces filter labels and state
  Given I am on the accommodation results page using a screen reader
  When I focus on the "Breakfast included" filter control
  Then the screen reader announces the control name and whether it is selected

Scenario: Results update is perceivable
  Given I am on the accommodation results page
  When I apply or clear a filter
  Then the UI provides an accessible indication that results were updated (e.g., via aria-live announcing result count)

Scenario: Empty state is accessible and provides recovery
  Given I applied filters that yield no results
  When I reach the empty-state section
  Then the empty-state message is perceivable to assistive technologies
  And a clear action to "Clear filters" is available and operable via keyboard
```

## Canonical filter values (for URL and API)
- propertyType: hotel | villa
- amenities: wifi | breakfast

## URL schema (approved)
- propertyType=hotel|villa
- amenities=wifi,breakfast (CSV)

Rules:
- Unknown values are ignored.
- Amenities are de-duplicated and sorted in a stable order for deterministic URLs.
- Each committed filter change should push a history entry (so Back/Forward traverses filter changes).

## Dependencies
- Search API returns amenities[] and propertyType per listing
- UI filter controls and applied-state chips
- Router/query parameter support
