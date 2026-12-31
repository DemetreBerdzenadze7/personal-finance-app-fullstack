import Budget from "../models/budgetModels.js";
import getBudgetsWithSpent from "../utils/budgetsWithSpent.js";

const getBudget = async (req, res) => {
  const budgets = await getBudgetsWithSpent(req.user.id);

  res.json(budgets);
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
