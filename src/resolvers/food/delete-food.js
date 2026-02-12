import { foodModel } from "../../model/food-model.js";

export const deleteFoods = async (req, res) => {
  const { id } = req.body;
  const deleted = await foodModel.findByIdAndDelete(id);
  if (!deleted) return res.status(404).send("Хэрэглэгч олдсонгүй");
  res.status(200).json(deleted);
};
