import express from "express";
import auth from "../middlewares/auth.js";
import { getRecurringBills } from "../controllers/recurringBillsControllers.js";

const recurringBillsRoutes = express.Router();

recurringBillsRoutes.use(auth);

recurringBillsRoutes.route("/").get(getRecurringBills);

export default recurringBillsRoutes;
