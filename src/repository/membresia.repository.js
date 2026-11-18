import Membresia from "../model/membresias.model.js";



// devuelve el documento creado para poder usar su _id como FK en otros documentos
export async function crearMembresia (rol, id_usuario, id_espacio){
    return await Membresia.create({
        rol: rol,
        fk_id_usuario: id_usuario,
        fk_id_espacio_trabajo: id_espacio
    })
}

export async function obtenerMembresiasPorEspacioTrabajo(id_espacio){


    const result = await Membresia
    .find({fk_id_espacio_trabajo: id_espacio})
    .populate('fk_id_usuario', 'nombre email')
    
    return result
}