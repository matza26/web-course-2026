'use client';

import { useState } from 'react';

export default function CategoryForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (await onSubmit({ name: name.trim(), type })) {
      setName('');
    }
  };

  return (
    <form className="row" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        placeholder="Название"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <select value={type} onChange={(event) => setType(event.target.value)}>
        <option value="expense">Расход</option>
        <option value="income">Доход</option>
      </select>
      <button type="submit">Создать</button>
    </form>
  );
}
