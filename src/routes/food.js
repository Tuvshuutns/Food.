import express from "express";
import { getFoods } from "../resolvers/food/get-food.js";
import { createFoods } from "../resolvers/food/create-food.js";
import { updateFoods } from "../resolvers/food/update-food.js";
import { deleteFoods } from "../resolvers/food/delete-food.js";
import { FindIdFoods } from "../resolvers/food/find-id.js";

export const foodRouter = express.Router();

foodRouter.get("/", getFoods);
foodRouter.get("/:id", FindIdFoods);
foodRouter.post("/", createFoods);
foodRouter.put("/", updateFoods);
foodRouter.delete("/", deleteFoods);
