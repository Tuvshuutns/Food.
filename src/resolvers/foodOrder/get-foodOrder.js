import { foodOrderModel } from "../../model/foodOrder-model.js";

export const getFoodOrder = async (req, res) => {
  const dbFoodOrders = await foodOrderModel
    .find()
    .populate("user")
    .populate("foodOrderItems.food");
  res.status(200).json(dbFoodOrders);
};
