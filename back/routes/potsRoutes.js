import express from "express";
import {
  addMoney,
  createPot,
  deletePot,
  getPots,
  updatePot,
  withdrawMoney,
} from "../controllers/potsControllers.js";
import auth from "../middlewares/auth.js";

const potsRoute = express.Router();

potsRoute.use(auth);

potsRoute.route("/").get(getPots).post(createPot);
potsRoute.route("/:id").patch(updatePot).delete(deletePot);
potsRoute.route("/:id/add").patch(addMoney);
potsRoute.route("/:id/withdraw").patch(withdrawMoney);

export default potsRoute;
