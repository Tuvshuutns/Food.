import { foodCategoryModel } from "../../model/foodCategory-model.js";

export const updateFoodCategory = async (req, res) => {
  const data = req.body;
  const updatedFoodCategory = await foodCategoryModel.findByIdAndUpdate(
    data.id,
    {
      categoryName: data.categoryName,
      user: data.user,
      totalPrice: data.totalPrice,
      foodCategoryItems: data.foodCategoryItems,
      status: data.status,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    },
    { new: true }
  );
  res.status(200).json(updatedFoodCategory);
};
