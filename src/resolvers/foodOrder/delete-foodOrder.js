import { foodOrderModel } from "../../model/foodOrder-model.js";

export const deleteFoodOrder = async (req, res) => {
  const { id } = req.body;
  const deleted = await foodOrderModel.findByIdAndDelete(id);
  if (!deleted) return res.status(404).send("Хэрэглэгч олдсонгүй");
  res.status(200).json(deleted);
};
