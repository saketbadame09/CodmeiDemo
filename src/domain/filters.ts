import type { Amenity, PropertyType } from './types';

const AMENITY_SET = new Set<Amenity>(['wifi', 'breakfast']);
const PROPERTY_TYPE_SET = new Set<PropertyType>(['hotel', 'villa']);

export type AdvancedFiltersState = {
  amenities: Amenity[];
  propertyType: PropertyType | null;
};

export const EMPTY_FILTERS: AdvancedFiltersState = {
  amenities: [],
  propertyType: null,
};

export function normalizeAmenityList(values: string[]): Amenity[] {
  const out = new Set<Amenity>();
  for (const raw of values) {
    const v = raw.trim().toLowerCase();
    if (AMENITY_SET.has(v as Amenity)) out.add(v as Amenity);
  }
  // stable sort
  return Array.from(out).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

export function normalizePropertyType(value: string | null): PropertyType | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  return PROPERTY_TYPE_SET.has(v as PropertyType) ? (v as PropertyType) : null;
}

export function parseFiltersFromSearch(search: string): AdvancedFiltersState {
  const params = new URLSearchParams(search);

  const propertyType = normalizePropertyType(params.get('propertyType'));

  const amenitiesParam = params.get('amenities');
  const amenitiesRaw = amenitiesParam ? amenitiesParam.split(',') : [];
  const amenities = normalizeAmenityList(amenitiesRaw);

  return { amenities, propertyType };
}

export function serializeFiltersToSearch(
  currentSearch: string,
  filters: AdvancedFiltersState
): string {
  const params = new URLSearchParams(currentSearch);

  if (filters.propertyType) params.set('propertyType', filters.propertyType);
  else params.delete('propertyType');

  if (filters.amenities.length > 0) params.set('amenities', filters.amenities.join(','));
  else params.delete('amenities');

  const s = params.toString();
  return s ? `?${s}` : '';
}

export function toggleAmenity(filters: AdvancedFiltersState, amenity: Amenity): AdvancedFiltersState {
  const has = filters.amenities.includes(amenity);
  const nextAmenities = has
    ? filters.amenities.filter((a) => a !== amenity)
    : [...filters.amenities, amenity];

  return { ...filters, amenities: normalizeAmenityList(nextAmenities) };
}

export function setPropertyType(
  filters: AdvancedFiltersState,
  propertyType: PropertyType | null
): AdvancedFiltersState {
  return { ...filters, propertyType };
}

export function clearAdvancedFilters(filters: AdvancedFiltersState): AdvancedFiltersState {
  // keep base search params; caller controls URL; this just clears advanced values
  return { ...filters, amenities: [], propertyType: null };
}
