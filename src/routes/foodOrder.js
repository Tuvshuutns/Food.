import express from "express";
import { getFoodOrder } from "../resolvers/foodOrder/get-foodOrder.js";
import { createFoodOrder } from "../resolvers/foodOrder/create-foodOrder.js";
import { updateFoodOrder } from "../resolvers/foodOrder/update-foodOrder.js";
import { deleteFoodOrder } from "../resolvers/foodOrder/delete-foodOrder.js";

export const foodOrderRouter = express.Router();

foodOrderRouter.get("/", getFoodOrder);
foodOrderRouter.post("/", createFoodOrder);
foodOrderRouter.put("/", updateFoodOrder);
foodOrderRouter.delete("/", deleteFoodOrder);
