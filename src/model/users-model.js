import mongoose from "mongoose";
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const UserSchema = new Schema({
  id: ObjectId,
  email: String,
  password: { type: String, require: true },
  phoneNumber: Number,
  address: String,
  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER",
  },
  orderedFoods: { type: ObjectId, ref: "foodOrder" },
  ttl: { type: Date, default: Date.now },
  isVerified: Boolean,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const userModel = mongoose.model("user", UserSchema);
