import express from "express"
import authMiddleware from "../config/middlewares/auth.middleware.js"
import { crearEspacio } from "../repository/espacioTrabajo.repository.js"
import { crearMembresia } from "../repository/membresia.repository.js"
import { validarStringRequerido } from "./utils/validation.utils.js"

const workspaceRouter = express.Router()

workspaceRouter.post(
    '/',
    authMiddleware,
    async function (request, response) {
        try {
            const { title, description } = request.body || {}

            if (!validarStringRequerido(title)) {
                return response.status(400).json({
                    ok: false,
                    message: "El campo title es requerido"
                })
            }

            console.log("SESION:", request.user)

            const id_usuario = request.user.id

            const espacio_creado = await crearEspacio(
                title.trim(),
                description ? String(description).trim() : undefined
            )

            const membresia_creada = await crearMembresia(
                'dueño',
                id_usuario,
                espacio_creado._id
            )

            return response.status(201).json({
                ok: true,
                message: "Espacio de trabajo creado correctamente",
                data: {
                    workspace_details: espacio_creado,
                    membership_details: membresia_creada
                }
            })
        } catch (error) {
            console.log("ERROR AL CREAR ESPACIO DE TRABAJO", error)
            return response.status(500).json({
                ok: false,
                message: "Error interno del servidor",
                error: error.message
            })
        }
    }
)

export default workspaceRouter
