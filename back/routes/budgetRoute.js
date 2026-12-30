import express from "express";
import auth from "../middlewares/auth.js";
import {
  createBudget,
  deleteBudget,
  getBudget,
  updateBudget,
} from "../controllers/budgetControllers.js";

const budgetRoute = express.Router();

budgetRoute.use(auth);

budgetRoute.route("/").get(getBudget).post(createBudget);
budgetRoute.route("/:id").patch(updateBudget).delete(deleteBudget);

export default budgetRoute;
