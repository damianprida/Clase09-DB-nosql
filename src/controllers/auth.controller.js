import ENVIRONMENT from "../config/environment.config.js"
import mailerTransport from "../config/mailer.config.js"
import { buscarUsuarioPorEmail, crearUsuario, actualizarUsuarioPorId } from "../repository/user.repository.js"
import ServerError from "../routes/utils/serverError.utils.js"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { validarEmail, validarStringRequerido } from "../routes/utils/validation.utils.js"

class AuthController {
    constructor() {
        this.register = this.register.bind(this)
        this.login = this.login.bind(this)
        this.verifyEmail = this.verifyEmail.bind(this)
    }

    async register(request, response) {
        const {name, email, password} = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }
        if (!validarStringRequerido(name)) {
            throw new ServerError("El campo name es requerido", 400)
        }
        if (!validarStringRequerido(password)) {
            throw new ServerError("El campo password es requerido", 400)
        }

        const emailNormalizado = email.trim().toLowerCase()
        const nombreNormalizado = name.trim()

        const usuarioExistente = await buscarUsuarioPorEmail(emailNormalizado)
        if (usuarioExistente) {
            throw new ServerError("Ya existe un usuario con ese email", 409)
        }

        const contraseniaEncriptada = await bcrypt.hash(password, 12)
        const usuarioCreado = await crearUsuario(nombreNormalizado, emailNormalizado, contraseniaEncriptada)

        const token_de_verificacion = jwt.sign(
            {
                email: emailNormalizado,
                id: usuarioCreado._id
            },
            ENVIRONMENT.JWT_SECRET_KEY
        )

        mailerTransport.sendMail({
            to: email,
            from: ENVIRONMENT.GMAIL_USERNAME,
            subject: 'Verifica tu correo electronico',
            html: `
                <h1>Verifica tu correo electronico</h1>
                <a href='${ENVIRONMENT.URL_BACKEND}/api/auth/verify-email/${token_de_verificacion}'>Click aqui</a>
            `
        }).catch(error => {
            console.log("ERROR AL ENVIAR EL MAIL DE VERIFICACION", error.message)
        })

        return response.status(201).json({
            ok: true,
            message: "Usuario creado correctamente",
            data: {
                user_created: {
                    id: usuarioCreado._id,
                    nombre: usuarioCreado.nombre,
                    email: usuarioCreado.email
                },
                id_created: usuarioCreado._id
            }
        })
    }

    async login(request, response) {
        const {email, password} = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }
        if (!validarStringRequerido(password)) {
            throw new ServerError("El campo password es requerido", 400)
        }

        const emailNormalizadoLogin = email.trim().toLowerCase()
        const usuario = await buscarUsuarioPorEmail(emailNormalizadoLogin)
        if (!usuario) {
            throw new ServerError("Mail o contraseña incorrecta", 401)
        }

        const esLaContraseniaCorrecta = await bcrypt.compare(password, usuario.password)
        if (!esLaContraseniaCorrecta) {
            throw new ServerError("Mail o contraseña incorrecta", 401)
        }

        const datos_sesion = {
            email: usuario.email,
            nombre: usuario.nombre,
            fecha_creacion: usuario.fecha_creacion,
            id: usuario._id
        }

        const access_token = jwt.sign(
            datos_sesion,
            ENVIRONMENT.JWT_SECRET_KEY
        )

        return response.status(200).json({
            ok: true,
            message: "Sesion iniciada con exito",
            data: {
                access_token
            }
        })
    }

    async verifyEmail(request, response) {
        const { token } = request.params

        let datos_verificacion
        try {
            datos_verificacion = jwt.verify(token, ENVIRONMENT.JWT_SECRET_KEY)
        } catch {
            throw new ServerError("Token de verificacion invalido o expirado", 400)
        }

        const usuario_actualizado = await actualizarUsuarioPorId(
            datos_verificacion.id,
            { email_verificado: true }
        )

        if (!usuario_actualizado) {
            throw new ServerError("Usuario no encontrado", 404)
        }

        return response.status(200).json({
            ok: true,
            message: "Email verificado correctamente"
        })
    }
}

const authController = new AuthController()
export default authController
