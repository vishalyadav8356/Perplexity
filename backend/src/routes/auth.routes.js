import { Router } from "express";
import { registerValidator, loginValidator } from "../validators/auth.validator.js";
import { register, login , verifyEmail, getMe} from "../controllers/auth.controller.js";
import {authUser} from "../middlewares/auth.middleware.js";

const authRouter = Router();

//@route POST /api/auth/register
//@desc Register a new user
//@access Public
//body {username, email, password}
authRouter.post("/register", registerValidator, register);

//@route POST /api/auth/login
//@desc Login a user
//@access Public
//body {email, password}
authRouter.post("/login", loginValidator, login);

//@route GET /api/auth/get-me
//@desc Get the currently logged-in user's information
//@access Private
//query {token}
authRouter.get("/get-me", authUser, getMe);

//@route GET /api/auth/verify-email
//@desc Verify email address
//@access Public
//query {token}
authRouter.get("/verify-email", verifyEmail);

export default authRouter;
