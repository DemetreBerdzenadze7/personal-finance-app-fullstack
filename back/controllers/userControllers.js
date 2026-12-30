import User from "../models/userModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

  await User.create({
    name,
    email,
    password: hashedPassword,
  });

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

export { signUp, signIn };
