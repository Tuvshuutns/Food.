import { foodModel } from "../../model/food-model.js";

export const FindIdFoods = async (req, res) => {
  const dbFoodsId = await foodModel.find({ category: req.params.id });
  res.status(200).json(dbFoodsId);
};
