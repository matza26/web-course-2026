const transactionModel = require('../models/transactionModel');
const categoryModel = require('../models/categoryModel');

const validate = ({ amount, category_id, date, comment }) => {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
    return 'Сумма должна быть числом больше 0';
  }
  if (!Number.isInteger(category_id) || !categoryModel.findById(category_id)) {
    return 'Категория не существует';
  }
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return 'Дата должна быть в формате YYYY-MM-DD';
  }
  if (comment !== undefined && comment !== null && typeof comment !== 'string') {
    return 'Комментарий должен быть строкой';
  }
  return null;
};

const getAll = (req, res) => {
  try {
    res.json(transactionModel.findAll(req.query));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const create = (req, res) => {
  try {
    const body = req.body || {};
    const error = validate(body);
    if (error) {
      return res.status(400).json({ error });
    }
    res.status(201).json(transactionModel.create(body));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const update = (req, res) => {
  try {
    const { id } = req.params;
    if (!transactionModel.findById(id)) {
      return res.status(404).json({ error: 'Операция не найдена' });
    }
    const body = req.body || {};
    const error = validate(body);
    if (error) {
      return res.status(400).json({ error });
    }
    res.json(transactionModel.update(id, body));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const remove = (req, res) => {
  try {
    const { id } = req.params;
    if (!transactionModel.remove(id)) {
      return res.status(404).json({ error: 'Операция не найдена' });
    }
    res.json({ id: Number(id) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, create, update, remove };
