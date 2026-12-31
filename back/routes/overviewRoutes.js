import express from "express";
import auth from "../middlewares/auth.js";
import { getOverview } from "../controllers/overviewControllers.js";

const overviewRoutes = express.Router();

overviewRoutes.use(auth);

overviewRoutes.route("/").get(getOverview);

export default overviewRoutes;
