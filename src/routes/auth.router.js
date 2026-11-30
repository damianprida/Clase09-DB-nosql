import express from "express"
import {crearUsuario,buscarUsuarioPorEmail} from "../repository/user.repository.js"
import { validarEmail } from "./utils/validation.utils.js"

const authRouter = express.Router()

authRouter.post(
    '/register',
    async (request, response) => {
        try {
            const { name, email, password } = request.body

            // 1. Validar campos del body
            if (!name || !email || !password) {
                return response.send({
                    ok: false,
                    message: 'email, name y password son valores requeridos'
                })
            }
            if (typeof name !== "string" || name.trim().length < 2) {
                return response.send({
                    ok: false,
                    message: 'name debe ser un string de mas de 2 caracteres'
                })
            }

            if (typeof email !== "string" || !validarEmail(email)) {
                return response.send({
                    ok: false,
                    message: 'email debe ser un email valido'
                })
            }

            if (typeof password !== "string" || password.trim().length < 1) {
                return response.send({
                    ok: false,
                    message: 'password debe ser un string no vacio'
                })
            }

            const email_normalizado = email.trim().toLowerCase()

            // 2. Validar que el usuario no exista (por email)
            const usuario_existente = await buscarUsuarioPorEmail(email_normalizado)

            if (usuario_existente) {
                return response.send({
                    ok: false,
                    message: 'ya existe un usuario registrado con ese email'
                })
            }

            // 3. Crear el usuario en la db
            const usuario_creado = await crearUsuario(
                name.trim(),
                email_normalizado,
                password
            )

            // 4. Finalizar respondiendo que se creo correctamente
            return response.send({
                ok: true,
                message: "usuario creado exitosamente",
                data: {
                    user_details: {
                        _id: usuario_creado._id,
                        nombre: usuario_creado.nombre,
                        email: usuario_creado.email,
                        fecha_creacion: usuario_creado.fecha_creacion
                    }
                }
            })
        } catch (error) {
            // 11000 = duplicate key (email con indice unique)
            if (error?.code === 11000) {
                return response.send({
                    ok: false,
                    message: 'ya existe un usuario registrado con ese email'
                })
            }

            console.error("Error al registrar usuario:", error)
            response.send({
                ok: false,
                message: "error interno al registrar el usuario"
            })
        }
    }
)

export default authRouter
