import { foodCategoryModel } from "../../model/foodCategory-model.js";

export const deleteFoodCategory = async (req, res) => {
  const { id } = req.body;
  const deleted = await foodCategoryModel.findByIdAndDelete(id);
  if (!deleted) return res.status(404).send("Хэрэглэгч олдсонгүй");
  res.status(200).json(deleted);
};
