import { memo } from 'react';

function Filters({ options, current, onChange }) {
  return (
    <div className="filters">
      {options.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={value === current ? 'button filters__item filters__item--active' : 'button filters__item'}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default memo(Filters);
