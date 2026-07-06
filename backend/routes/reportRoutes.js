const express = require('express');
const {
  getDashboardStats,
  getMonthlyReport,
  getCategoryReport,
  exportTransactionsCSV,
} = require('../controllers/reportController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/monthly', getMonthlyReport);
router.get('/category', getCategoryReport);
router.get('/export', exportTransactionsCSV);

module.exports = router;
