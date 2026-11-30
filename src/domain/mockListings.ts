import type { Listing } from './types';

export const MOCK_LISTINGS: Listing[] = [
  { id: '1', name: 'Central Hotel', propertyType: 'hotel', amenities: ['wifi', 'breakfast'] },
  { id: '2', name: 'Budget Hotel', propertyType: 'hotel', amenities: ['wifi'] },
  { id: '3', name: 'Breakfast Hotel', propertyType: 'hotel', amenities: ['breakfast'] },
  { id: '4', name: 'Simple Villa', propertyType: 'villa', amenities: [] },
  { id: '5', name: 'Wi-Fi Villa', propertyType: 'villa', amenities: ['wifi'] },
  { id: '6', name: 'Full Villa', propertyType: 'villa', amenities: ['wifi', 'breakfast'] },
];
