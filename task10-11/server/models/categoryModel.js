const db = require('../db');

const findAll = () => db.prepare('SELECT * FROM categories ORDER BY id').all();

const findById = (id) => db.prepare('SELECT * FROM categories WHERE id = ?').get(id);

const create = (name, type) => {
  const { lastInsertRowid } = db
    .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
    .run(name, type);
  return findById(lastInsertRowid);
};

module.exports = { findAll, findById, create };
