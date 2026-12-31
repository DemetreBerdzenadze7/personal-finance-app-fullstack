import Pot from "../models/potModels.js";
import User from "../models/userModels.js";

const getPots = async (req, res) => {
  const pots = await Pot.find({ userId: req.user.id });

  res.json(pots);
};

const createPot = async (req, res) => {
  const { name, target, theme } = req.body;

  if (!name || !name.trim() || !target || !theme || !theme.trim())
    return res
      .status(400)
      .json({ message: "Name, target and theme are required!" });

  const newPot = await Pot.create({ userId: req.user.id, name, target, theme });

  res.status(201).json(newPot);
};

const updatePot = async (req, res) => {
  const { name, target, theme } = req.body;
  const { id } = req.params;

  if (!name || !name.trim() || !target || !theme || !theme.trim())
    return res
      .status(400)
      .json({ message: "Name, target and theme are required!" });

  const updatedPot = await Pot.findOneAndUpdate(
    {
      _id: id,
      userId: req.user.id,
    },
    {
      name,
      target,
      theme,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!updatedPot) return res.status(404).json({ message: "Pot not found!" });

  res.json(updatedPot);
};

const addMoney = async (req, res) => {
  const { amount } = req.body;

  if (typeof amount !== "number" || amount < 1)
    return res.status(400).json({ message: "Amount must be at least 1!" });

  const pot = await Pot.findOne({ _id: req.params.id, userId: req.user.id });

  if (!pot) return res.status(404).json({ message: "Pot not found!" });

  const user = await User.findById(req.user.id);

  if (!user) return res.status(404).json({ message: "User not found!" });

  if (user.balance.current < amount)
    return res.status(400).json({ message: "Not enough balance!" });

  user.balance.current -= amount;
  pot.total += amount;

  await user.save();
  await pot.save();

  res.json(pot);
};

const withdrawMoney = async (req, res) => {
  const { amount } = req.body;

  if (typeof amount !== "number" || amount < 1)
    return res.status(400).json({ message: "Amount must be at least 1!" });

  const pot = await Pot.findOne({ _id: req.params.id, userId: req.user.id });

  if (!pot) return res.status(404).json({ message: "Pot not found!" });

  if (pot.total < amount)
    return res.status(400).json({ message: "Not enough money in this pot!" });

  const user = await User.findById(req.user.id);

  if (!user) return res.status(404).json({ message: "User not found!" });

  pot.total -= amount;
  user.balance.current += amount;

  await pot.save();
  await user.save();

  res.json(pot);
};

const deletePot = async (req, res) => {
  const { id } = req.params;

  const deletedPot = await Pot.findOneAndDelete({
    _id: id,
    userId: req.user.id,
  });

  if (!deletedPot) return res.status(404).json({ message: "Pot not found!" });

  const user = await User.findById(req.user.id);

  if (!user) return res.status(404).json({ message: "User not found!" });

  user.balance.current += deletedPot.total;

  await user.save();

  res.json({ message: "Pot deleted!" });
};

export { getPots, createPot, updatePot, addMoney, withdrawMoney, deletePot };
