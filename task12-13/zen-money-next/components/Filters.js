import { TYPE_LABELS } from '@/lib/client/model';

export default function Filters({ filters, categories, onChange }) {
  const handleChange = (event) => {
    onChange({ ...filters, [event.target.name]: event.target.value });
  };

  return (
    <section>
      <h2>Фильтры</h2>
      <div className="row">
        <select name="category_id" value={filters.category_id} onChange={handleChange}>
          <option value="">Все категории</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name} ({TYPE_LABELS[category.type]})
            </option>
          ))}
        </select>
        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="">Все типы</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
        <label>
          с <input type="date" name="from" value={filters.from} onChange={handleChange} />
        </label>
        <label>
          по <input type="date" name="to" value={filters.to} onChange={handleChange} />
        </label>
      </div>
    </section>
  );
}
