import type { Amenity, PropertyType } from '../../domain/types';
import { AMENITIES, PROPERTY_TYPES } from '../../domain/types';

type Props = {
  selectedAmenities: Amenity[];
  selectedPropertyType: PropertyType | null;
  onToggleAmenity: (a: Amenity) => void;
  onSetPropertyType: (p: PropertyType | null) => void;
  onClearAll: () => void;
};

export function FilterPanel(props: Props) {
  const { selectedAmenities, selectedPropertyType, onToggleAmenity, onSetPropertyType, onClearAll } = props;

  return (
    <aside aria-label="Advanced filters" style={{ border: '1px solid #ddd', padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>Filters</h2>
        <button type="button" onClick={onClearAll}>
          Clear filters
        </button>
      </div>

      <fieldset style={{ marginTop: 12 }}>
        <legend>Amenities</legend>
        {AMENITIES.map((a) => (
          <label key={a.value} style={{ display: 'block', marginTop: 6 }}>
            <input
              type="checkbox"
              checked={selectedAmenities.includes(a.value)}
              onChange={() => onToggleAmenity(a.value)}
            />{' '}
            {a.label}
          </label>
        ))}
      </fieldset>

      <fieldset style={{ marginTop: 12 }}>
        <legend>Property type</legend>
        <label style={{ display: 'block', marginTop: 6 }}>
          <input
            type="radio"
            name="propertyType"
            checked={selectedPropertyType === null}
            onChange={() => onSetPropertyType(null)}
          />{' '}
          Any
        </label>
        {PROPERTY_TYPES.map((p) => (
          <label key={p.value} style={{ display: 'block', marginTop: 6 }}>
            <input
              type="radio"
              name="propertyType"
              checked={selectedPropertyType === p.value}
              onChange={() => onSetPropertyType(p.value)}
            />{' '}
            {p.label}
          </label>
        ))}
      </fieldset>
    </aside>
  );
}
