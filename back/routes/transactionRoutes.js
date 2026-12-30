import express from "express";
import { getTransactions } from "../controllers/transactionControllers.js";
import auth from "../middlewares/auth.js";

const transactionRoutes = express.Router();

transactionRoutes.use(auth);

transactionRoutes.route("/").get(getTransactions);

export default transactionRoutes;
