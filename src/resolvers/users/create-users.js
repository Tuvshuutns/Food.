import jwt from "jsonwebtoken";
import { userModel } from "../../model/users-model.js";
import bcrypt from "bcrypt";

export const createUsers = async (req, res) => {
  const newUsers = req.body;
  const password = newUsers.password;
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await userModel.create({
    email: newUsers.email,
    password: hashedPassword,
    phoneNumber: newUsers.phoneNumber,
    address: newUsers.address,
    role: newUsers.role,
    orderedFoods: newUsers.orderedFoods,
    ttl: newUsers.ttl,
    isVerified: newUsers.isVerified,
    createdAt: newUsers.createdAt,
    updatedAt: newUsers.updatedAt,
  });
  const token = jwt.sign(
    { email: newUser.email, id: newUser._id },
    "secret-key"
  );
  res.status(200).json({
    message: `User ${newUser.email} created!`,
    token: token,
    user: newUser,
  });
};
