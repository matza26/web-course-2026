import db from '@/lib/db';

export const findAll = () => db.prepare('SELECT * FROM categories ORDER BY id').all();

export const findById = (id) => db.prepare('SELECT * FROM categories WHERE id = ?').get(id);

export const create = (name, type) => {
  const { lastInsertRowid } = db
    .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
    .run(name, type);
  return findById(lastInsertRowid);
};
