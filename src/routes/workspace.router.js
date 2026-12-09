import express from "express"
import authMiddleware from "../config/middlewares/auth.middleware.js"
import workspaceController from "../controllers/workspace.controller.js"

const workspaceRouter = express.Router()

// POST /api/workspace
// Requiere estar autenticado: el controller usa request.user.id
workspaceRouter.post(
    '/',
    authMiddleware,
    workspaceController.crearEspacio
)

export default workspaceRouter
