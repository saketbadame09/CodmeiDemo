import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { FilterPanel } from './FilterPanel';
import { MOCK_LISTINGS } from '../../domain/mockListings';
import type { AdvancedFiltersState } from '../../domain/filters';
import {
  clearAdvancedFilters,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
  setPropertyType,
  toggleAmenity,
} from '../../domain/filters';
import { applyFilters } from '../../domain/applyFilters';

export function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<AdvancedFiltersState>(() =>
    parseFiltersFromSearch(location.search)
  );

  // Keep state in sync with URL on back/forward
  const lastSearchRef = useRef(location.search);
  useEffect(() => {
    if (location.search !== lastSearchRef.current) {
      lastSearchRef.current = location.search;
      setFilters(parseFiltersFromSearch(location.search));
    }
  }, [location.search]);

  const [isLoading, setIsLoading] = useState(false);

  // Simulate async search request + show loading state
  const results = useMemo(() => applyFilters(MOCK_LISTINGS, filters), [filters]);
  useEffect(() => {
    setIsLoading(true);
    const t = window.setTimeout(() => setIsLoading(false), 150);
    return () => window.clearTimeout(t);
  }, [filters]);

  const updateUrl = (nextFilters: AdvancedFiltersState) => {
    const nextSearch = serializeFiltersToSearch(location.search, nextFilters);
    lastSearchRef.current = nextSearch;
    // push history entry (approved)
    navigate({ pathname: location.pathname, search: nextSearch }, { replace: false });
  };

  const onToggleAmenity = (a: any) => {
    const next = toggleAmenity(filters, a);
    setFilters(next);
    updateUrl(next);
  };

  const onSetPropertyType = (p: any) => {
    const next = setPropertyType(filters, p);
    setFilters(next);
    updateUrl(next);
  };

  const onClearAll = () => {
    const next = clearAdvancedFilters(filters);
    setFilters(next);
    updateUrl(next);
  };

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Accommodations results</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          gap: 16,
          alignItems: 'start',
        }}
      >
        <FilterPanel
          selectedAmenities={filters.amenities}
          selectedPropertyType={filters.propertyType}
          onToggleAmenity={onToggleAmenity}
          onSetPropertyType={onSetPropertyType}
          onClearAll={onClearAll}
        />

        <section aria-label="Search results" aria-busy={isLoading}>
          <div aria-live="polite" aria-atomic="true" style={{ marginBottom: 12 }}>
            {isLoading ? 'Updating results...' : `${results.length} results`}
          </div>

          {results.length === 0 && !isLoading ? (
            <EmptyState onClearFilters={onClearAll} />
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {results.map((r) => (
                <li key={r.id} style={{ border: '1px solid #eee', padding: 12, marginBottom: 10 }}>
                  <strong>{r.name}</strong>
                  <div>Type: {r.propertyType}</div>
                  <div>Amenities: {r.amenities.length ? r.amenities.join(', ') : 'none'}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function EmptyState(props: { onClearFilters: () => void }) {
  return (
    <div role="status" style={{ border: '1px dashed #999', padding: 12 }}>
      <p style={{ marginTop: 0 }}>No matching results for the selected filters.</p>
      <button type="button" onClick={props.onClearFilters}>
        Clear filters
      </button>
    </div>
  );
}
