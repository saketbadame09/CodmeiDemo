# Wireframes & UX Flow - EPMCDMETST-76146

**Story**: Add advanced accommodation search filters
**Jira Key:** EPMCDMETST-M76146

## User Flow

```
1. User arrives at Search Results page
   (destination, dates, passengers already entered)
   ↓
2. User sees initial unfiltered results
   Filter panel/button is visible
   ↓
3. User opens Filter panel (click/tap "Filter" button)
   Amenities: Free Wi-Fi, Breakfast included
   Property Type: Hotel, Villa
   ↓
4. User selects desired filter(s)
   (e.g., checks "Free Wi-Fi" and selects "Villa")
    ↓
5. User clicks "Apply Filters" button
   ↓
6. Results update to show only matching accommodations
   Applied filters shown as chips/tags
   Each chip has an "X" to remove
   ↓
7a. If results exist: User browses filtered results
    ↓
7b. If no results: Empty state displayed
    Message: "No accommodations match your filters"
    "Clear filters" button shown
   ↓
8. User clicks "Clear filters" (if no results)
   All filters removed, full result set restored
```

## Layout (Desktop)

```
-----------------------------------------------------------
|  Header / Navigation                                      |
------------------------------------------------------------
|  Search Summary: "Paris | Jun 1-5 | 2 guests"            |
------------------------------------------------------------
|  Filter Panel    |  Search Results                       |
|  +-------------+  |  **Applied Filters:**                |
|  | Amenities    |  |  [Free Wi-Fi ✕]  [Villa ✕]  [Clear all] |
|  | ☑ Free Wi-Fi |  |  -------------------------------------- |
|  | ☐ Breakfast |  |  Accommodation Card 1                  |
|  |             |  |  -------------------------------------- |
|  | Property Type|  |  Accommodation Card 2                  |
|  | ○ Hotel     |  |  ------------------------------------- |
|  | ●▷ Villa    |  |  Accommodation Card 3                  |
|  |             |  |  -------------------------------------- |
|  | [Apply]     |  |                                          |
|  +-------------+  |                                          |
------------------------------------------------------------
```

## Layout (Mobile)

```
----------------------------------------------
|  Header / Navigation                 |
----------------------------------------------
|  [Filter]  <-- Tapping opens modal |
----------------------------------------------
|  Applied Filters:                   |
|  [Free Wi-Fi ✕]  [Villa ✕]         |
----------------------------------------------
|  Accommodation Card 1              |
|  Accommodation Card 2              |
----------------------------------------------
```

## Empty State

```
No accommodations match your selected filters.

Try adjusting your filters or search criteria.

[Clear Filters]
```

## Accessibility

- Filter controls are keyboard-navigable
- Screen reader support for filter state changes
- ARIA attributes for filter panel and chips