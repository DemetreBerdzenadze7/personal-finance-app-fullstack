import Budget from "../models/budgetModels.js";
import Transaction from "../models/transactionModels.js";

const getBudget = async (req, res) => {
  const budgets = await Budget.find({ userId: req.user.id }).lean();
  const transactions = await Transaction.find({ userId: req.user.id }).sort(
    "-date",
  );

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

  res.json(budgetsWithSpent);
};

const createBudget = async (req, res) => {
  const { category, maximum, theme } = req.body;

  if (!category || !category.trim() || !maximum || !theme || !theme.trim())
    return res
      .status(400)
      .json({ message: "Category, maximum and theme are required!" });

  const existingBudget = await Budget.findOne({
    userId: req.user.id,
    category,
  });

  if (existingBudget)
    return res
      .status(409)
      .json({ message: "You already have a budget for this category!" });

  const newBudget = await Budget.create({
    userId: req.user.id,
    category,
    maximum,
    theme,
  });

  res.status(201).json(newBudget);
};

const updateBudget = async (req, res) => {
  const { category, maximum, theme } = req.body;

  if (!category || !category.trim() || !maximum || !theme || !theme.trim())
    return res
      .status(400)
      .json({ message: "Category, maximum and theme are required!" });

  const existingBudget = await Budget.findOne({
    _id: { $ne: req.params.id },
    userId: req.user.id,
    category,
  });

  if (existingBudget)
    return res
      .status(409)
      .json({ message: "You already have a budget for this category!" });

  const updatedBudget = await Budget.findOneAndUpdate(
    {
      _id: req.params.id,
      userId: req.user.id,
    },
    {
      category,
      maximum,
      theme,
    },
    { returnDocument: "after", runValidators: true },
  );

  if (!updatedBudget)
    return res.status(404).json({ message: "Budget not found!" });

  res.json(updatedBudget);
};

const deleteBudget = async (req, res) => {
  const deletedBudget = await Budget.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!deletedBudget)
    return res.status(404).json({ message: "Budget not found!" });

  res.json({ message: "Budget deleted!" });
};

export { getBudget, createBudget, updateBudget, deleteBudget };
