import express from "express";
import { signIn, signUp } from "../controllers/userControllers.js";

const userRoutes = express.Router();

userRoutes.route("/sign-up").post(signUp);
userRoutes.route("/sign-in").post(signIn);

export default userRoutes;
