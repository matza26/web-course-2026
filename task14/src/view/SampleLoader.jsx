import { memo } from 'react';

function SampleLoader({ onLoad }) {
  return (
    <button className="button sample-loader" type="button" onClick={onLoad}>
      Загрузить 3 примера
    </button>
  );
}

export default memo(SampleLoader);
