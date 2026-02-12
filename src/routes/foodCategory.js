import express from "express";
import { getFoodCategory } from "../resolvers/foodCategory/get-foodCategory.js";
import { createFoodCategory } from "../resolvers/foodCategory/create-foodCategory.js";
import { updateFoodCategory } from "../resolvers/foodCategory/update-foodCategory.js";
import { deleteFoodCategory } from "../resolvers/foodCategory/delete-foodCategory.js";

export const foodCategoryRouter = express.Router();

foodCategoryRouter.get("/", getFoodCategory);
foodCategoryRouter.post("/", createFoodCategory);
foodCategoryRouter.put("/", updateFoodCategory);
foodCategoryRouter.delete("/", deleteFoodCategory);
