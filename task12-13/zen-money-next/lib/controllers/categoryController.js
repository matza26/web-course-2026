import * as categoryModel from '@/lib/models/categoryModel';

const TYPES = ['income', 'expense'];

export const getAll = () => {
  try {
    return Response.json(categoryModel.findAll());
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};

export const create = async (request) => {
  try {
    const { name, type } = await request.json().catch(() => ({}));

    if (typeof name !== 'string' || !name.trim()) {
      return Response.json({ error: 'Название категории обязательно' }, { status: 400 });
    }
    if (!TYPES.includes(type)) {
      return Response.json({ error: 'Тип должен быть income или expense' }, { status: 400 });
    }

    return Response.json(categoryModel.create(name.trim(), type), { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
};
