import mongoose from "mongoose";
const Schema = mongoose.Schema;

const foodOrderItem = new Schema({
  food: { type: Schema.ObjectId, require: true, ref: "food" },
  quantity: { type: Number, require: true },
});

const foodOrderSchema = new Schema({
  user: { type: Schema.ObjectId, require: true, ref: "user" },
  foodOrderItems: [foodOrderItem],
  status: {
    type: String,
    enum: ["PENDING", "CANCELED", "DELIVERED"],
  },
  totalPrice: { type: Number, require: true },
  updatedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

export const foodOrderModel = mongoose.model("foodOrder", foodOrderSchema);
