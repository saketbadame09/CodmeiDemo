import type { Listing } from './types';
import type { AdvancedFiltersState } from './filters';

export function applyFilters(listings: Listing[], filters: AdvancedFiltersState): Listing[] {
  return listings.filter((l) => {
    if (filters.propertyType && l.propertyType !== filters.propertyType) return false;

    // amenities AND: listing must contain all selected amenities
    for (const a of filters.amenities) {
      if (!l.amenities.includes(a)) return false;
    }

    return true;
  });
}
