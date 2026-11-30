import { describe, expect, it } from 'vitest';

import {
  normalizeAmenityList,
  normalizePropertyType,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
} from './filters';

describe('filters', () => {
  it('normalizes amenities: lower/trim/dedupe/sort and ignores unknown', () => {
    expect(normalizeAmenityList([' WIFI ', 'breakfast', 'wifi', 'unknown'])).toEqual([
      'breakfast',
      'wifi',
    ]);
  });

  it('normalizes propertyType and ignores unknown', () => {
    expect(normalizePropertyType(' HOTEL ')).toBe('hotel');
    expect(normalizePropertyType('unknown')).toBeNull();
  });

  it('parses filters from URL search', () => {
    expect(parseFiltersFromSearch('?propertyType=villa&amenities=wifi,breakfast')).toEqual({
      propertyType: 'villa',
      amenities: ['breakfast', 'wifi'],
    });
  });

  it('serializes filters into URL search and keeps other params', () => {
    const next = serializeFiltersToSearch('?destination=Paris', {
      propertyType: 'hotel',
      amenities: ['wifi'],
    });

    // order of params is not guaranteed
    expect(next.includes('destination=Paris')).toBe(true);
    expect(next.includes('propertyType=hotel')).toBe(true);
    expect(next.includes('amenities=wifi')).toBe(true);
  });
});
