import User from "../models/userModels.js";
import Pot from "../models/potModels.js";
import Transaction from "../models/transactionModels.js";
import getBudgetsWithSpent from "../utils/budgetsWithSpent.js";
import getBillsWithSummary from "../utils/recurringBills.js";

const getOverview = async (req, res) => {
  const userId = req.user.id;

  const [user, pots, transactions, budgets, recurringBills] = await Promise.all([
    User.findById(userId),
    Pot.find({ userId }),
    Transaction.find({ userId }).sort("-date").limit(5),
    getBudgetsWithSpent(userId),
    getBillsWithSummary(userId),
  ]);

  if (!user) return res.status(404).json({ message: "User not found!" });

  const totalSaved = pots.reduce((sum, pot) => sum + pot.total, 0);

  res.json({
    balance: user.balance,
    pots: { totalSaved, items: pots.slice(0, 4) },
    transactions,
    budgets,
    recurringBills: recurringBills.summary,
  });
};

export { getOverview };
