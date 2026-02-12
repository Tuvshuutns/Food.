import { foodModel } from "../../model/food-model.js";

export const updateFoods = async (req, res) => {
  const updateFood = req.body;
  const updatedFood = await foodModel.findByIdAndUpdate(
    updateFood.id,
    {
      foodName: updateFood.foodName,
      price: updateFood.price,
      Image: updateFood.Image,
      ingredients: updateFood.ingredients,
      category: updateFood.category,
      createdAt: updateFood.createdAt,
      updatedAt: updateFood.updatedAt,
    },
    { new: true }
  );

  res.status(200).json(updatedFood);
};
