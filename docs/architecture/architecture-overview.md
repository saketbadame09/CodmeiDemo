# Architecture Overview — Advanced Accommodation Search Filters

**Jira:** EPMCDMETST0-76257  
**Scope:** Add advanced filters for amenities (Free Wi‑Fi, Breakfast included) and property type (Hotel, Villa) to accommodation search results.


---

## 1. Facts (from approved ticket & BA output)
- Current search supports: destination, travel dates, number of passengers.
- Add advanced filters:
  - Amenities: Free Wi‑Fi, Breakfast included
  - Property type: Hotel, Villa
- Filters can be combined; results must satisfy all selected criteria (AND).
- User can clear filters and return to unfiltered results for the same baseline search.
- Customer review score filtering is explicitly out of scope.


---

## 2. Assumptions (explicit)
These are not in the ticket, but required to define a concrete design:
1. The product has a backend Search API used by the Search Results UI.
2. The system either:
   - (A) already queries a datastore / search index for results, or
   - (B) calls a third-party provider and then normalizes results.
3. Each accommodation in the result set has:
   - `propertyType` and amenity flags (or equivalent) available to filter on.
4. Results are paginated or potentially large (common for travel search).

If any assumption is wrong, the design should be adapted (see “Risks & Options”).

---

## 3. Architectural requirements
### Functional
- Provide advanced filter controls in Search Results UI.
- Apply filters:
  - Amenities multi-select with AND logic.
   - Property type single-select.
  - Combined AND across filter groups.
- Clearing filters returns to baseline results for current search params.

### Quality Attributes
- **Performance:** filter apply should feel responsive; backend responses should remain within typical search latency budgets.
- **Maintainability:** filtering logic should be centralized (not duplicated across UI and backend).
- **Correctness:** filters must be deterministic, consistent across pages, and compatible with pagination.
- **Backward compatibility:** existing clients without filters must continue to work.


---

## 4. Recommended architecture pattern
**Modular Monolith / Layered architecture** (within an existing web app):
- Presentation (UI)
- API layer (HTTP controllers)
- Application/service layer (search orchestration + validation)
- Domain layer (filter semantics)
- Infrastructure layer (repository / index adapter)

Rationale:
- This feature is a cross-sutting enhancement to an existing search flow.
- Microservices are not justified by requirements (no independent scaling or team boundaries stated).

---

## 5. Key design choice: Server-side vs Client-side filtering

### Option A — Server-side filtering (Recommended)
- UI sends filters as query params; backend applies filters at query time in DB/search index.
- Pros: consistent with pagination, scalable, minimal client memory, single source of truth.
- Cons: more backend work , network round-trip on each change.

### Option B — Client-side filtering
- Fetch a page/all results; filter locally.
- Pros: instant feedback, less backend change.
- Cons: breaks with pagination (unless all results are fetched), inconsistent across pages, heavy on client.

**Recommendation:** Server-side filtering, optionally with UI debouncing and/or an “Apply” button to reduce call frequency.

---

## 6. High-level component view
See `dcomponent-diagram.md for Mermaid diagrams.

---

## 7. Traceability to acceptance criteria
- AC1/AC2: Implement UI filter controls bound to filter state.
- AC3/AC4/AC5: Backend query applies amenity AND + property type filter.
- AC6: “Clear filters” resets filter state and refetches baseline results.

---

## 8. Non-goals
- Review score filters, additional amenities/types, sorting changes beyond what exists.

---
