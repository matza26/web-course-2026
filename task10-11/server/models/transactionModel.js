const db = require('../db');

const SELECT = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment, c.name AS category_name, c.type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`;

const findAll = ({ category_id, type, from, to }) => {
  const conditions = [];
  const params = [];

  if (category_id) {
    conditions.push('t.category_id = ?');
    params.push(category_id);
  }
  if (type) {
    conditions.push('c.type = ?');
    params.push(type);
  }
  if (from) {
    conditions.push('t.date >= ?');
    params.push(from);
  }
  if (to) {
    conditions.push('t.date <= ?');
    params.push(to);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  return db.prepare(`${SELECT} ${where} ORDER BY t.date DESC, t.id DESC`).all(...params);
};

const findById = (id) => db.prepare(`${SELECT} WHERE t.id = ?`).get(id);

const create = ({ amount, category_id, date, comment }) => {
  const { lastInsertRowid } = db
    .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
    .run(amount, category_id, date, comment || null);
  return findById(lastInsertRowid);
};

const update = (id, { amount, category_id, date, comment }) => {
  db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
    .run(amount, category_id, date, comment || null, id);
  return findById(id);
};

const remove = (id) => db.prepare('DELETE FROM transactions WHERE id = ?').run(id).changes;

module.exports = { findAll, findById, create, update, remove };
