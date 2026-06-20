import express from "express";
import { signup } from "../controller/controller.js";

const userrouter = express.Router();

userrouter.route("/signup").post(signup);

export default userrouter;