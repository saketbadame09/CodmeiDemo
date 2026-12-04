# Advanced Accommodation Search Filters â€” Architecture Documentation

---

## Document Information

- **Document Title:** Advanced Accommodation Search Filters â€“ Architecture
- **Version:** 1.0
- **Date:** 2026-12-04
- **Status:** Draft (for design review)

---

## 1. System Context and Scope

### 1.1 Problem Summary
The accommodation search experience currently supports only basic filters (destination, dates, passengers). Users need to refine search results using advanced filters for specific preferences.

### 1.2 In-Scope Capabilities

- Add two new filter groups to the Search Results Page:
  - **Amenities:** Free Wi-Fi, Breakfast included
  - **Property Type:** Hotel, Villa
- Filters support multi-select with:
  - OR logic **within a group**
  - AND logic **Across groups**

---

## 2. Architecture Overview

This feature can be implemented as a straightforward extension of the existing search architecture:
- **Frontend**, update filter UI and search query state
- **Backend Search API**, extend query parameters and filtering logic
- **Data source/Index**, ensure filterable fields are available and indexed

At high level:

5. User updates filters in the UI
6. Frontend builds search request with new filter parameters
7. Backend receives request, applies filter logic
    - within-group OR
    - across-group AND
8. Backend returns filtered results

---

## 3. Component Design

> *Assumption:* Existing search page/backend exists. This architecture defines incremental changes only.

### 3.1 Frontend Components

- **Filter Panel Component**
  - Add group: Amenities
    - Filter options: [FREE_WIFI, BREAKFAST_INCLUDED]
  - Add group: Property Type
    - Filter options: [HOTEL, VILLA]
  - Clear-All action
  - (Optional) "Apply" button if not live-update

-²ª **Filter State Management**
  - Single source of truth for selected filters
  - Recommended data shape:
    ```js
    filters: {
      amenities: ["FREE_WIFI", "BREAKFAST_INCLUDE"],
      propertyTypes: ["HOTEL", "VILLA"]
    }
    ```
  - Persist in URL query params (recommended) for shareable searches and back/forward navigation

### 3.2 Backend Components

- **Accommodation Search Service**
  - Extend existing search query builder to handle:
    - amenities[] (enum values)
    - propertyTypes[] (enum values)
  - If filter arrays are empty/null, do not filter on that dimension
  - Apply logic:
    - Amenities OR within group
    - Property types OR within group
    - Amenities AND property types across
  - Define behavior for missing metadata:
    - Recommendation: exclude listings with null/unknown values from filtered results when that filter is active


### 3.3 Data Model â€“ Search Index View

As a minimum, the search layer/model must expose:
- `amenities`: either boolean flags or as a collection/array of enums
- `propertyType`': enum string (HOTEL/VILLA)

Resilience/performance considerations:
 - Index fields for filtering (if using a search index like Elasticsearch/OpenSearch)
 - Database indexes for filtering (if direct QL or SQL filtering)

---

## 4. API Contract (Proposed)

> *Assumption:** There is an existing SEARCH endpoint. This section specifies incremental parameters only.

### 4.1 Request

*Option A (REST query params):**

GET `/search/accommodations?destination=...&from=...&to=...&passengers=2...&amenities=FREE_WIFI&amenities=BREAKFAST_INCLUDEDtypes=HOTEL&propertyTypes=VILLA`

**Option B (JSON body, POST):** 

POST `/search/accommodations`
content-type: application/json

{
  "destination": "...",
  "from": "...",
  "to": "...",
  "passengers": 2,
  "filters": {
    "amenities": ["FREE_WIFI", "BREAKFAST_INCLUDE"],
    "propertyTypes": ["HOTEL", "VILLA"]
  }
}

### 4.2 Response

- Return list of accommodations as today
- (Recommended) include echo/metadata of applied filters to support UI state sync
- (Strongly recommended) include facet counts for filter options enable/disable behavior (out of scope of requirements but common)

---

## 5. Security and Privacy Considerations

- Input validation: ensure only allowed enum values are accepted for amenities/property types (avoid injection via unexpected strings)
- Rate limiting/abuse protection on search endpoints (common for search)
- Privacy: no new PII collected by these filters

---

## 6. Performance, Scalability, and Reliability

- Add indexes or search-index field mapping for:
  - amenities
  - propertyType
- Cache common queries (destination+dates+filters) where appropriate
- Bound query complexity (e.g. limit array sizes, although scope is only 2 values each)
- Observability: log applied filters and search latency (metrics, tracing)

---

## 7. Testing Strategy (Architecture-Level)

- Unit tests: filter state reducer/computed filter query builder; backend filter parsing and logic
- Integration tests: API accepts array params and combinators; correct OR/AND behavior
- E2E tests: select/clear/combine filters, no-results scenario
- Performance tests: no significant latency regression with filters

---

## 8. Open Decisions and TODOs

8.1 Apply behavior: live-update vs Apply button
2.2 URL sync: should filters be represented in the URL?
8.3 Backend: confirm existing API endpoint style (GET query params vs POST JSON)
8.4 Data source: confirm how amenities are stored (flags vs list)
