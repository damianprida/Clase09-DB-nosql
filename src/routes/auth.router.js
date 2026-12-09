import express from "express"
import authController from "../controllers/auth.controllers.js"

const authRouter = express.Router()

authRouter.post(
    "/register",
    authController.register
)

authRouter.post(
    '/login',
    authController.login
)

authRouter.get(
    '/verify-email/:token',
    authController.verifyEmail
)

export default authRouter
