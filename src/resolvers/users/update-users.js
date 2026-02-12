import { userModel } from "../../model/users-model.js";

export const updateUsers = async (req, res) => {
  const updateUser = req.body;
  const updatedUser = await userModel.findByIdAndUpdate(updateUser.id, {
    name: updateUser.name,
    email: updateUser.email,
    password: updateUser.password,
    phone: updateUser.phone,
    address: updateUser.address,
    role: updateUser.role,
    orderedFoods: updateUser.orderedFoods,
    ttl: updateUser.ttl,
    isVerified: updateUser.isVerified,
    createdAt: updateUser.createdAt,
    updatedAt: updateUser.updatedAt,
  });
  res.status(200).json(updatedUser);
};
