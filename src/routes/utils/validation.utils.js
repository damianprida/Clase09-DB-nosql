export function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
}
export function validarStringRequerido(string){
    const condicion = string && typeof string === "string" && string.trim() !== ""
    return condicion
}

/* Un ObjectId valido de Mongo tiene 24 caracteres hexadecimales.
   Si llega algo raro (undefined, null, texto cualquiera) devolvemos false
   y el controller responde 400 en vez de que Mongo lance un CastError */
export function validarObjectId(id){
    return typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id)
}