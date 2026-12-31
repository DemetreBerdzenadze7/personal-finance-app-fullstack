import getBillsWithSummary from "../utils/recurringBills.js";

const getRecurringBills = async (req, res) => {
  const { bills, summary } = await getBillsWithSummary(req.user.id);

  res.json({ bills, summary });
};

export { getRecurringBills };
