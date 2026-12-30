import express from "express";
import {
  forgotPassword,
  resetPassword,
  signIn,
  signUp,
} from "../controllers/userControllers.js";

const userRoutes = express.Router();

userRoutes.route("/sign-up").post(signUp);
userRoutes.route("/sign-in").post(signIn);
userRoutes.route("/forgot-password").post(forgotPassword);
userRoutes.route("/reset-password").patch(resetPassword);

export default userRoutes;
