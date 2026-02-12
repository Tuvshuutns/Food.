import { foodCategoryModel } from "../../model/foodCategory-model.js";

export const createFoodCategory = async (req, res) => {
  const data = req.body;
  const newFoodCategory = await foodCategoryModel.create({
    categoryName: data.categoryName,
  });
  res.status(200).json(newFoodCategory);
};
