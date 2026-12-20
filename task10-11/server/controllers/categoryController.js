const categoryModel = require('../models/categoryModel');

const TYPES = ['income', 'expense'];

const getAll = (req, res) => {
  try {
    res.json(categoryModel.findAll());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const create = (req, res) => {
  try {
    const { name, type } = req.body || {};

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Название категории обязательно' });
    }
    if (!TYPES.includes(type)) {
      return res.status(400).json({ error: 'Тип должен быть income или expense' });
    }

    res.status(201).json(categoryModel.create(name.trim(), type));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, create };
