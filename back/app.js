import express from "express";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middlewares/errorHandling.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import budgetRoute from "./routes/budgetRoute.js";

const app = express();

app.use(express.json());

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budget", budgetRoute);

app.use(errorHandling);

export default app;
