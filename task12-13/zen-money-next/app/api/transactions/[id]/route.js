import * as transactionController from '@/lib/controllers/transactionController';

export const GET = async (request, { params }) => {
  const { id } = await params;
  return transactionController.getOne(id);
};

export const PUT = async (request, { params }) => {
  const { id } = await params;
  return transactionController.update(request, id);
};

export const DELETE = async (request, { params }) => {
  const { id } = await params;
  return transactionController.remove(id);
};
