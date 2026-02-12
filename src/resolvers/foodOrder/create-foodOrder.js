import { foodOrderModel } from "../../model/foodOrder-model.js";

export const createFoodOrder = async (req, res) => {
  const newFoodOrders = req.body;
  const newFoodOrder = await foodOrderModel.create({
    user: newFoodOrders.user,
    totalPrice: newFoodOrders.totalPrice,
    foodOrderItems: newFoodOrders.foodOrderItems,
    status: newFoodOrders.status,
    createdAt: newFoodOrders.createdAt,
    updatedAt: newFoodOrders.updatedAt,
  });
  res.status(200).json(newFoodOrder);
};
