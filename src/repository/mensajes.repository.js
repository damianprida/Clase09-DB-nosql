import Mensajes from "../model/mensajes.model.js";

export async function crearMensaje(contenido, id_canal, id_membresia) {
    await Mensajes.create({
        contenido: contenido,
        fk_id_canal: id_canal,
        fk_id_membresias: id_membresia
    })
}

export async function obtenerMensajePorId(mensaje_id) {
    // populate anidado: trae el canal, y de la membresia trae el usuario que escribio el mensaje
    return await Mensajes.findById(mensaje_id)
        .populate("fk_id_canal", "titulo")
        .populate({
            path: "fk_id_membresias",
            select: "rol fk_id_usuario",
            populate: { path: "fk_id_usuario", select: "nombre email" }
        })
}

export async function obtenerMensajesPorCanal(id_canal) {
    return await Mensajes.find({ fk_id_canal: id_canal })
        .populate("fk_id_canal", "titulo")
        .populate({
            path: "fk_id_membresias",
            select: "rol fk_id_usuario",
            populate: { path: "fk_id_usuario", select: "nombre email" }
        })
        .sort({ fecha_creacion: 1 }) // orden cronologico
}

export async function actualizarMensajePorId(mensaje_id, nuevosDatos) {
    return await Mensajes.findByIdAndUpdate(
        mensaje_id,
        nuevosDatos,
        { returnDocument: 'after' } //Devuelve el dato actualizado
    )
}

export async function eliminarMensajePorId(mensaje_id) {
    await Mensajes.findByIdAndDelete(mensaje_id)
}
