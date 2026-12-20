import * as categoryController from '@/lib/controllers/categoryController';

export const GET = () => categoryController.getAll();

export const POST = (request) => categoryController.create(request);
