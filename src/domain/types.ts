export type Amenity = 'wifi' | 'breakfast';
export type PropertyType = 'hotel' | 'villa';

export type Listing = {
  id: string;
  name: string;
  propertyType: PropertyType;
  amenities: Amenity[];
};

export const AMENITIES: ReadonlyArray<{ value: Amenity; label: string }> = [
  { value: 'wifi', label: 'Free Wi-Fi' },
  { value: 'breakfast', label: 'Breakfast included' },
];

export const PROPERTY_TYPES: ReadonlyArray<{ value: PropertyType; label: string }> = [
  { value: 'hotel', label: 'Hotel' },
  { value: 'villa', label: 'Villa' },
];
