import { crearMembresia } from "../repository/membresia.repository.js"
import { crearEspacio as crearEspacioRepository } from "../repository/espacioTrabajo.repository.js"
import ServerError from "../routes/utils/serverError.utils.js"
import { validarStringRequerido } from "../routes/utils/validation.utils.js"

class WorkspaceController {
    constructor() {
        // Se ata al objeto para que el router pueda pasarlo como callback
        this.crearEspacio = this.crearEspacio.bind(this)
    }

    async crearEspacio(request, response) {
        const { title, description } = request.body || {};

        if (!validarStringRequerido(title)) {
            throw new ServerError("El campo title es requerido", 400)
        }

        const espacioCreado = await crearEspacioRepository(
            title.trim(),
            description
        );

        await crearMembresia(
            "dueño",
            request.user.id,
            espacioCreado._id
        );

        return response.status(201).json({
            ok: true,
            message: "Espacio de trabajo creado correctamente",
            data: {
                espacio: espacioCreado
            }
        });
    }
}

const workspaceController = new WorkspaceController()
export default workspaceController