import EspacioTrabajo from "../model/espacioTrabajo.model.js";

// devuelve el documento creado para poder usar su _id como FK en otros documentos
export async function crearEspacio (titulo, descripcion){
    return await EspacioTrabajo.create({
        titulo: titulo,
        descripcion: descripcion
    })
}

export async function actualizarEspacioPorId (espacio_id, datos_actualizados){
    return await EspacioTrabajo.findByIdAndUpdate(
        espacio_id,
        datos_actualizados,
        { returnDocument: 'after'})
}

export async function eliminarEspacioPorId (espacio_id){
    await EspacioTrabajo.findByIdAndDelete(espacio_id)
}

export async function buscarEspacioPorId(espacio_id){
    return await EspacioTrabajo.findById(espacio_id)
}

export async function obtenerEspacios(){
    return await EspacioTrabajo.find()
}