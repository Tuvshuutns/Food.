import { userModel } from "../../model/users-model.js";
import jwt from "jsonwebtoken";

export const me = async (req, res) => {
  const token = req.headers.authorization;
  try {
    const { id } = jwt.verify(token, "secret-key");
    const user = await userModel.findById(id);
    res.status(200).json({ user });
  } catch (err) {
    console.log(err);
    res.status(401).send("Undefind");
  }
};
