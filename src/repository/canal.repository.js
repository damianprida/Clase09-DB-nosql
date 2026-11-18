import Canal from "../model/canal.model.js";

// devuelve el documento creado para poder usar su _id como FK en otros documentos
export async function crearCanal(titulo, descripcion, id_espacio) {
    return await Canal.create({
        titulo: titulo,
        descripcion: descripcion,
        fk_id_espacio: id_espacio
    })
}

export async function obtenerCanalPorId(canal_id) {
    return await Canal
    .findById(canal_id)
    .populate("fk_id_espacio","titulo");
}
