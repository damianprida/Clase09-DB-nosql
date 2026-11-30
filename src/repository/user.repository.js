
import Usuario from "../model/user.model.js";


export async function crearUsuario (nombre, email, password){
    return await Usuario.create({
        nombre: nombre,
        email: email,
        password: password
    })
}

export async function buscarUsuarioPorId (usuario_id){
    return await Usuario.findById(usuario_id)
}

export async function buscarUsuarioPorEmail (email){
    return await Usuario.findOne({ email: email })
}

export async function eliminarUsuarioPorId(usuario_id){
    await Usuario.findByIdAndDelete(usuario_id)
}

export async function actualizarUsuarioPorId(usuario_id, nuevosDatos){
    return await Usuario.findByIdAndUpdate(
        usuario_id, 
        nuevosDatos, 
        { returnDocument: 'after' }
    )
}

export async function obtenerUsuarios(){
    return await Usuario.find()
}