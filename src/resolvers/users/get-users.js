import { userModel } from "../../model/users-model.js";

export const getUsers = async (req, res) => {
  const dbUsers = await userModel.find().populate("orderedFoods");
  res.status(200).json(dbUsers);
};
