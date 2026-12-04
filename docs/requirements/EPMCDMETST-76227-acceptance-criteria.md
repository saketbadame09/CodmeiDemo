# Acceptance Criteria — EPMCDMETST-76227

1. Amenities: Free Wi‑Fi
- Given a user is on the accommodation search results page
- When the user selects the amenity filter "Free Wi―Fi" and applies filters
- Then only properties that include free Wi‑Fi are shown

2. Amenities: Breakfast included
- Given a user is on the accommodation search results page
- When the user selects the amenity filter "Breakfast included" and applies filters
- Then only properties that include breakfast are shown

3. Property type: Hotel
- Given a user is on the accommodation search results page
- When the user selects property type "Hotel" and applies filters
- Then only hotels are shown

4. Property type: Villa
- Given a user is on the accommodation search results page
- When the user selects property type "Villa" and applies filters
- Then only villas are shown

5. Combined filtering
- Given a user selects multiple filters (any combination of amenities and property types)
- When filters are applied
- Then results match all selected filter criteria

6. Clear filters
- Given filters are applied
- When the user clears filters
- Then results revert to the unfiltered result set for the same destination/dates/passengers
