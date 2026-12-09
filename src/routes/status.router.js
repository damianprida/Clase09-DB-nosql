import express from "express"
import statusController from "../controllers/status.controller.js"

const statusRouter = express.Router()

statusRouter.get(
    "/ping",
    statusController.ping
)

statusRouter.get(
    '/',
    statusController.getStatus
)

export default statusRouter
