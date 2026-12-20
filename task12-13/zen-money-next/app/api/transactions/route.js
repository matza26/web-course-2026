import * as transactionController from '@/lib/controllers/transactionController';

export const GET = (request) => transactionController.getAll(request);

export const POST = (request) => transactionController.create(request);
