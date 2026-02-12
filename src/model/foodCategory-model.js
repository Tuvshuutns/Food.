import mongoose from "mongoose";
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const foodCategorySchema = new Schema({
  id: ObjectId,
  categoryName: { type: String, require: true },
  updatedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

export const foodCategoryModel = mongoose.model(
  "foodCategory",
  foodCategorySchema
);
