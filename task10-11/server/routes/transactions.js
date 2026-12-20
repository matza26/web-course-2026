const { Router } = require('express');
const transactionController = require('../controllers/transactionController');

const router = Router();

router.get('/', transactionController.getAll);
router.post('/', transactionController.create);
router.put('/:id', transactionController.update);
router.delete('/:id', transactionController.remove);

module.exports = router;
