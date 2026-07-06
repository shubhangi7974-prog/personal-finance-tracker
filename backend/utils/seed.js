/**
 * Sample data seeder.
 * Run with: npm run seed
 * Creates a demo user and sample transactions for the current & previous months.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

const CATEGORIES_EXPENSE = ['Food', 'Shopping', 'Rent', 'Transport', 'Entertainment', 'Bills', 'Others'];
const CATEGORIES_INCOME = ['Salary', 'Investment', 'Freelance'];

const randomAmount = (min, max) => Math.round((Math.random() * (max - min) + min) * 100) / 100;

const seed = async () => {
  await connectDB();

  console.log('Clearing existing demo data...');
  await User.deleteOne({ email: 'demo@financetracker.com' });

  console.log('Creating demo user...');
  const user = await User.create({
    name: 'Demo User',
    email: 'demo@financetracker.com',
    password: 'demo1234',
  });

  const transactions = [];
  const now = new Date();

  for (let m = 0; m < 3; m++) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - m, 1);

    // Salary - once a month
    transactions.push({
      user: user._id,
      type: 'income',
      category: 'Salary',
      amount: 4500,
      description: 'Monthly salary',
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1),
    });

    // Random extra income
    if (Math.random() > 0.5) {
      const cat = CATEGORIES_INCOME[Math.floor(Math.random() * CATEGORIES_INCOME.length)];
      transactions.push({
        user: user._id,
        type: 'income',
        category: cat,
        amount: randomAmount(100, 800),
        description: `${cat} payment`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.floor(Math.random() * 27) + 1),
      });
    }

    // Random expenses throughout the month
    const numExpenses = Math.floor(Math.random() * 8) + 8;
    for (let i = 0; i < numExpenses; i++) {
      const cat = CATEGORIES_EXPENSE[Math.floor(Math.random() * CATEGORIES_EXPENSE.length)];
      transactions.push({
        user: user._id,
        type: 'expense',
        category: cat,
        amount: randomAmount(10, cat === 'Rent' ? 1200 : 250),
        description: `${cat} expense`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.floor(Math.random() * 27) + 1),
      });
    }
  }

  console.log(`Inserting ${transactions.length} transactions...`);
  await Transaction.insertMany(transactions);

  console.log('\nSeed complete!');
  console.log('Demo login credentials:');
  console.log('  Email:    demo@financetracker.com');
  console.log('  Password: demo1234');

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
