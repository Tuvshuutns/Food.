import express from "express";
import { getUsers } from "../resolvers/users/get-users.js";
import { createUsers } from "../resolvers/users/create-users.js";
import { updateUsers } from "../resolvers/users/update-users.js";
import { deleteUsers } from "../resolvers/users/delete-users.js";
import { logIn } from "../resolvers/users/logIn.js";
import { me } from "../resolvers/users/me.js";

export const usersRouter = express.Router();

usersRouter.post("/logIn", logIn);
usersRouter.get("/me", me);
usersRouter.get("/", getUsers);
usersRouter.post("/", createUsers);
usersRouter.put("/", updateUsers);
usersRouter.delete("/", deleteUsers);
