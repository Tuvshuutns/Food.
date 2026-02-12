import { foodOrderModel } from "../../model/foodOrder-model.js";

export const updateFoodOrder = async (req, res) => {
  const data = req.body;
  const updatedFoodOrder = await foodOrderModel.findByIdAndUpdate(
    data.id,
    {
      user: data.user,
      totalPrice: data.totalPrice,
      foodOrderItems: data.foodOrderItems,
      status: data.status,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    },
    { new: true }
  );
  res.status(200).json(updatedFoodOrder);
};
