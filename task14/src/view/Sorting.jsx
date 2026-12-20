import { memo } from 'react';

function Sorting({ options, current, onChange }) {
  return (
    <select
      className="sorting"
      value={current}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Сортировка"
    >
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default memo(Sorting);
