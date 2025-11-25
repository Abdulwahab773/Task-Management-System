import express from "express";
import { addUserController, loginController, otpVerifyController } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";


const authRoute = express.Router();


authRoute.post("/add-user", addUserController);
authRoute.post("/login", loginController)

authRoute.post("/verify-otp", otpVerifyController)




export default authRoute;