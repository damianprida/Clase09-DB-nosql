/*
Middleware global de errores
- Va DESPUES de todas las rutas
- Se reconoce porque recibe 4 parametros: (error, request, response, next)
- Si un handler lanza un error (o devuelve una promesa rechazada),
  Express lo manda aca en vez de responder con el HTML por defecto
*/
function errorMiddleware(error, request, response, next) {
    console.log("ERROR NO MANEJADO:", error)

    // Los errores que lanzamos con ServerError traen su propio status
    const status = error.status || 500
    const message = status >= 500 ? "Error interno del servidor" : error.message

    return response.status(status).json({
        ok: false,
        message,
        error: error.message
    })
}

export default errorMiddleware
