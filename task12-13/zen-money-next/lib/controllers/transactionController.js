import * as transactionModel from '@/lib/models/transactionModel';
import * as categoryModel from '@/lib/models/categoryModel';

const NOT_FOUND = 'Операция не найдена';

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

export const getAll = (request) => {
  try {
    const filters = Object.fromEntries(request.nextUrl.searchParams);
    return Response.json(transactionModel.findAll(filters));
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};

export const getOne = (id) => {
  try {
    const transaction = transactionModel.findById(id);
    if (!transaction) {
      return Response.json({ error: NOT_FOUND }, { status: 404 });
    }
    return Response.json(transaction);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};

export const create = async (request) => {
  try {
    const body = await request.json().catch(() => ({}));
    const error = validate(body);
    if (error) {
      return Response.json({ error }, { status: 400 });
    }
    return Response.json(transactionModel.create(body), { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};

export const update = async (request, id) => {
  try {
    if (!transactionModel.findById(id)) {
      return Response.json({ error: NOT_FOUND }, { status: 404 });
    }
    const body = await request.json().catch(() => ({}));
    const error = validate(body);
    if (error) {
      return Response.json({ error }, { status: 400 });
    }
    return Response.json(transactionModel.update(id, body));
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};

export const remove = (id) => {
  try {
    if (!transactionModel.remove(id)) {
      return Response.json({ error: NOT_FOUND }, { status: 404 });
    }
    return Response.json({ id: Number(id) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};
