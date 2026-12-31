import Transaction from "../models/transactionModels.js";

const sumAmounts = (bills) => {
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0);
  return Number(total.toFixed(2));
};

const getBillsWithSummary = async (userId) => {
  const transactions = await Transaction.find({
    userId,
    recurring: true,
  }).sort("-date");

  const now = new Date();
  const today = now.getDate();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const latest = transactions.filter(
    (transaction, index) =>
      transactions.findIndex((el) => el.name === transaction.name) === index,
  );

  const bills = latest.map((transaction) => {
    const day = transaction.date.getDate();

    let status = "upcoming";
    if (transaction.date >= monthStart) status = "paid";
    else if (day >= today && day <= today + 5) status = "dueSoon";

    return {
      _id: transaction._id,
      name: transaction.name,
      avatar: transaction.avatar,
      amount: Math.abs(transaction.amount),
      day,
      status,
    };
  });

  const paid = bills.filter((bill) => bill.status === "paid");
  const upcoming = bills.filter((bill) => bill.status !== "paid");
  const dueSoon = bills.filter((bill) => bill.status === "dueSoon");

  const summary = {
    total: sumAmounts(bills),
    paid: { count: paid.length, total: sumAmounts(paid) },
    upcoming: { count: upcoming.length, total: sumAmounts(upcoming) },
    dueSoon: { count: dueSoon.length, total: sumAmounts(dueSoon) },
  };

  return { bills, summary };
};

export default getBillsWithSummary;
