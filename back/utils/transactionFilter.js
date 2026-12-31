import Transaction from "../models/transactionModels.js";

const transactionFilter = async (req) => {
  const includedQuery = ["category", "search"];

  const filter = { userId: req.user.id };

  includedQuery.forEach((el) => {
    if (!req.query[el]) return;

    if (el === "search") {
      // Put a backslash before special characters, so "(" is searched as plain text
      const search = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = { $regex: search, $options: "i" };
    } else {
      filter[el] = req.query[el];
    }
  });

  let query = Transaction.find(filter);

  query = query.sort(req.query.sort || "-date");

  const page = req.query.page * 1 || 1;
  const limit = req.query.limit * 1 || 10;
  const skip = (page - 1) * limit;
  query = query.skip(skip).limit(limit);

  const [transactions, count] = await Promise.all([
    query,
    Transaction.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(count / limit);

  return { transactions, totalPages };
};

export default transactionFilter;
