import Budget from "../models/budgetModels.js";
import Transaction from "../models/transactionModels.js";

const getBudgetsWithSpent = async (userId) => {
  const [budgets, transactions] = await Promise.all([
    Budget.find({ userId }).lean(),
    Transaction.find({ userId }).sort("-date"),
  ]);

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const budgetsWithSpent = budgets.map((budget) => {
    const categoryTransactions = transactions.filter(
      (transaction) => transaction.category === budget.category,
    );

    const monthExpenses = categoryTransactions.filter(
      (transaction) =>
        transaction.date >= monthStart &&
        transaction.date < nextMonthStart &&
        transaction.amount < 0,
    );

    const total = monthExpenses.reduce(
      (sum, transaction) => sum + transaction.amount,
      0,
    );

    return {
      ...budget,
      spent: Math.abs(total),
      latestTransactions: categoryTransactions.slice(0, 3),
    };
  });

  return budgetsWithSpent;
};

export default getBudgetsWithSpent;
