import express from "express";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middlewares/errorHandling.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import budgetRoute from "./routes/budgetRoute.js";
import potsRoute from "./routes/potsRoutes.js";
import recurringBillsRoutes from "./routes/recurringBillsRoutes.js";
import overviewRoutes from "./routes/overviewRoutes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budget", budgetRoute);
app.use("/api/pots", potsRoute);
app.use("/api/recurring-bills", recurringBillsRoutes);
app.use("/api/overview", overviewRoutes);

app.use(errorHandling);

export default app;
