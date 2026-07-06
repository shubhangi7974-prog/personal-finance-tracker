const Transaction = require('../models/Transaction');

// Helper to build a CSV string manually (no extra dependency needed)
const toCSV = (rows) => {
  const header = ['Date', 'Type', 'Category', 'Description', 'Amount'];
  const lines = [header.join(',')];
  rows.forEach((r) => {
    const line = [
      new Date(r.date).toISOString().split('T')[0],
      r.type,
      r.category,
      `"${(r.description || '').replace(/"/g, '""')}"`,
      r.amount,
    ];
    lines.push(line.join(','));
  });
  return lines.join('\n');
};

// @desc    Dashboard summary stats (totals, monthly summary, recent transactions, chart data)
// @route   GET /api/reports/dashboard
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const transactions = await Transaction.find({ user: userId }).sort('-date');

    let totalIncome = 0;
    let totalExpense = 0;
    const categoryMap = {};

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    let monthlyIncome = 0;
    let monthlyExpense = 0;

    // last 6 months income vs expense
    const monthBuckets = {};
    for (let i = 5; i >= 0; i--) {
      const d = new Date(currentYear, currentMonth - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      monthBuckets[key] = { income: 0, expense: 0, label: d.toLocaleString('default', { month: 'short', year: '2-digit' }) };
    }

    transactions.forEach((t) => {
      if (t.type === 'income') {
        totalIncome += t.amount;
      } else {
        totalExpense += t.amount;
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      }

      const tDate = new Date(t.date);
      if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
        if (t.type === 'income') monthlyIncome += t.amount;
        else monthlyExpense += t.amount;
      }

      const key = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
      if (monthBuckets[key]) {
        if (t.type === 'income') monthBuckets[key].income += t.amount;
        else monthBuckets[key].expense += t.amount;
      }
    });

    const expenseDistribution = Object.entries(categoryMap).map(([category, amount]) => ({
      category,
      amount,
    }));

    const monthlyTrend = Object.values(monthBuckets);

    res.status(200).json({
      success: true,
      totalBalance: totalIncome - totalExpense,
      totalIncome,
      totalExpense,
      monthlyIncome,
      monthlyExpense,
      monthlyBalance: monthlyIncome - monthlyExpense,
      recentTransactions: transactions.slice(0, 5),
      expenseDistribution,
      monthlyTrend,
      transactionCount: transactions.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Monthly report (grouped by month)
// @route   GET /api/reports/monthly
// @access  Private
const getMonthlyReport = async (req, res, next) => {
  try {
    const { year } = req.query;
    const targetYear = year ? parseInt(year, 10) : new Date().getFullYear();

    const startDate = new Date(targetYear, 0, 1);
    const endDate = new Date(targetYear + 1, 0, 1);

    const transactions = await Transaction.find({
      user: req.user._id,
      date: { $gte: startDate, $lt: endDate },
    });

    const months = Array.from({ length: 12 }, (_, i) => ({
      month: new Date(targetYear, i, 1).toLocaleString('default', { month: 'long' }),
      income: 0,
      expense: 0,
      balance: 0,
    }));

    transactions.forEach((t) => {
      const idx = new Date(t.date).getMonth();
      if (t.type === 'income') months[idx].income += t.amount;
      else months[idx].expense += t.amount;
    });

    months.forEach((m) => {
      m.balance = m.income - m.expense;
    });

    res.status(200).json({ success: true, year: targetYear, months });
  } catch (error) {
    next(error);
  }
};

// @desc    Category-wise report
// @route   GET /api/reports/category
// @access  Private
const getCategoryReport = async (req, res, next) => {
  try {
    const { type = 'expense', month } = req.query;

    const query = { user: req.user._id, type };

    if (month) {
      const [year, mon] = month.split('-').map(Number);
      const startDate = new Date(year, mon - 1, 1);
      const endDate = new Date(year, mon, 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const transactions = await Transaction.find(query);

    const categoryMap = {};
    let total = 0;

    transactions.forEach((t) => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      total += t.amount;
    });

    const categories = Object.entries(categoryMap)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? Number(((amount / total) * 100).toFixed(1)) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    res.status(200).json({ success: true, total, categories });
  } catch (error) {
    next(error);
  }
};

// @desc    Export all transactions as CSV
// @route   GET /api/reports/export
// @access  Private
const exportTransactionsCSV = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort('-date');
    const csv = toCSV(transactions);

    res.header('Content-Type', 'text/csv');
    res.attachment(`transactions_${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getMonthlyReport,
  getCategoryReport,
  exportTransactionsCSV,
};
