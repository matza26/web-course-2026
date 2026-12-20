'use client';

import { useState } from 'react';

const EMPTY_FORM = { amount: '', type: 'expense', category_id: '', date: '', comment: '' };

const toFormValues = (transaction) =>
  transaction
    ? {
        amount: String(transaction.amount),
        type: transaction.type,
        category_id: String(transaction.category_id),
        date: transaction.date,
        comment: transaction.comment || '',
      }
    : EMPTY_FORM;

export default function TransactionForm({ categories, initialTransaction, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => toFormValues(initialTransaction));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) =>
      name === 'type' ? { ...current, type: value, category_id: '' } : { ...current, [name]: value }
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      amount: Number(values.amount),
      category_id: Number(values.category_id),
      date: values.date,
      comment: values.comment.trim(),
    });
  };

  return (
    <form className="row" onSubmit={handleSubmit} noValidate>
      <input
        type="number"
        name="amount"
        placeholder="Сумма"
        step="0.01"
        min="0"
        value={values.amount}
        onChange={handleChange}
      />
      <select name="type" value={values.type} onChange={handleChange}>
        <option value="expense">Расход</option>
        <option value="income">Доход</option>
      </select>
      <select name="category_id" value={values.category_id} onChange={handleChange}>
        <option value="">Категория</option>
        {categories
          .filter((category) => category.type === values.type)
          .map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
      </select>
      <input type="date" name="date" value={values.date} onChange={handleChange} />
      <input
        type="text"
        name="comment"
        placeholder="Комментарий"
        value={values.comment}
        onChange={handleChange}
      />
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
