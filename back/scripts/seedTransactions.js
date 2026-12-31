// Usage: npm run seed -- your@email.com
import mongoose from "mongoose";
import User from "../models/userModels.js";
import Transaction from "../models/transactionModels.js";
import data from "../data/data.json" with { type: "json" };

// Move a date forward so that August 2024 (the last month in data.json)
// becomes the current month. Days 29-31 become 28, because February has 28.
const moveToCurrentMonth = (oldDate) => {
  const date = new Date(oldDate);
  const now = new Date();
  const months = (now.getFullYear() - 2024) * 12 + (now.getMonth() - 7);

  date.setUTCDate(Math.min(date.getUTCDate(), 28));
  date.setUTCMonth(date.getUTCMonth() + months);
  return date;
};

const seedTransactions = async () => {
  // 1. Take the email from the terminal
  const email = process.argv[2];
  if (!email) return console.log("Please write your email!");

  await mongoose.connect(process.env.DB_URL);

  // 2. Find the user
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return console.log("User not found!");

  // 3. Delete this user's old transactions, so running it again refreshes them
  await Transaction.deleteMany({ userId: user._id });

  // 4. Add userId and the new date to every transaction and save them
  const transactions = data.transactions.map((transaction) => ({
    ...transaction,
    userId: user._id,
    date: moveToCurrentMonth(transaction.date),
  }));
  await Transaction.insertMany(transactions);

  // 5. Set the starting balance
  user.balance = data.balance;
  await user.save();

  console.log(
    `${transactions.length} transactions added, balance is ${user.balance.current}!`,
  );
};

try {
  await seedTransactions();
} catch (error) {
  console.log(error.message);
} finally {
  await mongoose.disconnect();
}
