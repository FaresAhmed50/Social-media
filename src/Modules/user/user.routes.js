import {Router} from "express";
import {userController} from "./user.controller.js";

const userRoutes = Router();


userRoutes.get("/" , userController.getAllUsers);
userRoutes.post("/" , userController.addUser);


export default userRoutes;
