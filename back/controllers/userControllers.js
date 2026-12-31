import User from "../models/userModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendEmail from "../utils/emailService.js";
import otpEmailTemplate from "../utils/otpEmailTemplate.js";
import OtpCode from "../models/otpCodeModel.js";
import Transaction from "../models/transactionModels.js";
import {
  createSampleTransactions,
  sampleBalance,
} from "../utils/sampleTransactions.js";

const signUp = async (req, res) => {
  const { name, email, password } = req.body;

  if (
    !name ||
    !name.trim() ||
    !email ||
    !email.trim() ||
    !password ||
    !password.trim()
  )
    return res
      .status(400)
      .json({ message: "Name, email and password are required!" });

  if (password.length < 8)
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters!" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    balance: sampleBalance,
  });

  await Transaction.insertMany(createSampleTransactions(user._id));

  res.status(201).json({ message: "Account created successfully!" });
};

const signIn = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !email.trim() || !password || !password.trim())
    return res
      .status(400)
      .json({ message: "Email and password are required!" });

  const user = await User.findOne({ email }).select("+password");

  if (!user)
    return res.status(401).json({ message: "Email or password is incorrect!" });

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid)
    return res.status(401).json({ message: "Email or password is incorrect!" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  const userObj = user.toObject();

  delete userObj.password;

  res
    .status(200)
    .json({ message: "Signed in successfully!", token, user: userObj });
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email || !email.trim())
    return res.status(400).json({ message: "Email is required!" });

  const user = await User.findOne({ email });

  if (!user)
    return res
      .status(404)
      .json({ message: "No account found with this email!" });

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

  await OtpCode.deleteMany({ userId: user._id });
  await OtpCode.create({ userId: user._id, otpCode, otpExpiry });

  await sendEmail(email, "Your password reset code", otpEmailTemplate(otpCode));

  res.json({ message: "Code sent to your email!" });
};

const resetPassword = async (req, res) => {
  const { email, otpCode, newPassword } = req.body;

  if (!email || !email.trim())
    return res.status(400).json({ message: "Email is required!" });

  if (!newPassword || newPassword.length < 8)
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters!" });

  const user = await User.findOne({ email });

  if (!user)
    return res
      .status(404)
      .json({ message: "No account found with this email!" });

  const code = await OtpCode.findOneAndUpdate(
    { userId: user._id, attempts: { $lt: 5 } },
    { $inc: { attempts: 1 } },
  );

  if (!code || code.otpCode !== otpCode || code.otpExpiry < new Date())
    return res.status(400).json({ message: "Code is invalid or expired!" });

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await User.findOneAndUpdate({ email }, { password: hashedPassword });

  await OtpCode.deleteMany({ userId: user._id });

  res.json({ message: "Password updated successfully!" });
};

export { signUp, signIn, forgotPassword, resetPassword };
