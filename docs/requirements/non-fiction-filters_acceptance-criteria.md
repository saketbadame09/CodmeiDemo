# Acceptance Criteria (detailed)

1. Filters Availability
- GIVEN a user is viewing Non-Fiction search/listing results
- THEN a Filters panel is available
- AND it is consistend in layout/interaction with Fiction filtering.

2. Apply Filters
- GIVEN a user selects one or more filter values
- WHEN the user applies the filters
- THEN the Non-Fiction results update to display only books matching the selected criteria.

3. Visibility and Persistence (within Non-Fiction context)
- GIVEN filters are applied
- THEN the UI indicates which filters are active (selected state and/or chips)
- AND the active filters remain applied while the user stays in the Non-Fiction context (e.g., sorting/pagination within the results).

4. Clear/Reset
- GIVEN one or more filters are applied
- WHEN the user clicks Clear/Reset
- THEN all filters are removed
- AND the results return to the unfiltered Non-Fiction set.

5. No Regression
- Fiction filtering continues to behave as before (apply/clear/visibility) after deploying this change.
