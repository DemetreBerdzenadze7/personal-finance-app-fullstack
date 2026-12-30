import transactionFilter from "../utils/transactionFilter.js";

const getTransactions = async (req, res) => {
  const { transactions, totalPages } = await transactionFilter(req);

  res.json({ transactions, totalPages });
};

export { getTransactions };
