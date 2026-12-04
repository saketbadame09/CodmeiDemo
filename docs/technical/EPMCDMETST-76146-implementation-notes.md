# Technical Implementation Notes - EPMCDMETST-M76146

**Story:** Add advanced accommodation search filters
**Jira Key:** EPMCDMETST-76146

## High-Level Architecture

### Components Affected

1. **Frontend (UI)**
   - Search results page
   - Filter panel/sidebar component
   - Applied filters display (chips/tags)
   - Empty state component

2. **API / Backend**
   - Accommodation search endpoint
   - Query parameter parsing for filter values
   - Filtering logic

3. **Data Layer**
   - Accommodation data schema (amenities, propertyType fields)

## Filter Design

### Amenities Filter
- **Type:** Multi-select (checkboxes)
- **Values:** free_wifi, breakfast_included
- **Logic:** AND (both must be present if selected)

### Property Type Filter
- **Type:** Single-select (radio) or Multi-select (checkboxes)
- **Values:** hotel, villa
- **Logic:** OR (if multi-select) or exclusive (if radio)

## API Contract (Draft)

### Request

**Endpoint:** `GET /api/accommodations/search`

**Query Parameters:**
| Parameter          | Type   | Example                    | Description                                    |
|--------------------|--------|---------------------------|-----------------------------------------------------|
| `destination`      | string | `Paris`                   | Destination city/location                      |
| `checkIn`          | date   | `2025-06-01`              | Check-in date                                 |
| `checkOut`         | date   | `2025-06-05`              | Check-out date                               |
| `passengers`       | int    | `2`                       | Number of guests                             |
| `amenities`        | array  | `["free_wifi","breakfast"]` | Amenity filters                              |
| `propertyType`     | string | `villa`                   | Property type filter (hotel, villa, etc.)|