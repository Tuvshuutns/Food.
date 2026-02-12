import { foodModel } from "../../model/food-model.js";

export const createFoods = async (req, res) => {
  const newFoods = req.body;
  const newFood = await foodModel.create({
    foodName: newFoods.foodName,
    price: newFoods.price,
    Image: newFoods.Image,
    ingredients: newFoods.ingredients,
    category: newFoods.category,
    createdAt: newFoods.createdAt,
    updatedAt: newFoods.updatedAt,
  });

  res.status(200).json(newFood);
};
