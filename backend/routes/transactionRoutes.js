const express = require('express');
const { body } = require('express-validator');
const {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { CATEGORIES } = require('../models/Transaction');

const router = express.Router();

router.use(protect);

const transactionValidators = [
  body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
  body('category').isIn(CATEGORIES).withMessage('Invalid category'),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be greater than 0'),
  body('description').optional().isLength({ max: 200 }).withMessage('Description too long'),
];

router.route('/').get(getTransactions).post(transactionValidators, validate, createTransaction);

router
  .route('/:id')
  .get(getTransaction)
  .put(transactionValidators, validate, updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
