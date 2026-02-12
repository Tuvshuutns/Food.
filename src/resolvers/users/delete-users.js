import { userModel } from "../../model/users-model.js";
import jwt from "jsonwebtoken";

export const deleteUsers = async (req, res) => {
  const token = req.headers.authorization;
  try {
    jwt.verify(token, "secret-key");
    const id = req.params.id;
    res.send("User deleted successfully!");
  } catch (err) {
    console.log(err);
    res.status(401).send("Unauthorized");
  }
  const { id } = req.body;
  const deleted = await userModel.findByIdAndDelete(id);
  if (!deleted) return res.status(404).send("Хэрэглэгч олдсонгүй");
  res.status(200).json(deleted);
};
