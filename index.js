import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { usersRouter } from "./src/routes/users.js";
import { foodRouter } from "./src/routes/food.js";
import { foodOrderRouter } from "./src/routes/foodOrder.js";
import { foodCategoryRouter } from "./src/routes/foodCategory.js";

const app = express();
const PORT = 8000;

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/users", usersRouter);
app.use("/food", foodRouter);
app.use("/foodOrder", foodOrderRouter);
app.use("/foodCategory", foodCategoryRouter);

mongoose
  .connect("mongodb+srv://tuvsh:89339198@foodtukki.ni5t0wx.mongodb.net/")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
