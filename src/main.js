import mongoose from "mongoose";
import express from "express";
import Usuario from "./model/user.model.js";
import connectToDatabase from "./config/mongodb.config.js";
import { crearUsuario, actualizarUsuarioPorId, buscarUsuarioPorId, eliminarUsuarioPorId, obtenerUsuarios } from "./repository/user.repository.js";
import { actualizarEspacioPorId, buscarEspacioPorId, crearEspacio, eliminarEspacioPorId, obtenerEspacios } from "./repository/espacioTrabajo.repository.js";
import { crearMembresia, obtenerMembresiasPorEspacioTrabajo } from "./repository/membresia.repository.js";
import { crearMensaje, obtenerMensajePorId, obtenerMensajesPorCanal, actualizarMensajePorId, eliminarMensajePorId } from "./repository/mensajes.repository.js";
import { crearCanal, obtenerCanalPorId } from "./repository/canal.repository.js";




await connectToDatabase();

/* --- flujo de prueba: usa los _id de los documentos recién creados --- */
/* const espacio = await crearEspacio("trabajo", "turno mañana")
const canal = await crearCanal("canal 1", "testeo", espacio._id)
const membresia = await crearMembresia("administrador", "6af480f26b3ff6b0708d00ef", espacio._id)

async function probar (){
   const result = await crearMensaje("hola", canal._id, membresia._id)
   console.log(result)
}

await probar() */
const port = 8080

const app = express()

app.use(express.json())

app.listen(
   port,
   () => {
      console.log(`Servidor escuchando en el puerto ${port}`)
   }
)

/* app.get("/", (req, res) => {
   res.send("Hola mundo")
})
 */

app.get(
   '/',
   (request, response) => {
      console.log('hola mundo?')
      response.send({
         ok: true,
         message: "Hola desde la API!"
      })
   }
)

app.post(
   "/test",
   (request, response) => {
      console.log("datos recibidos:", request.body)
      response.send({
         ok: true,
         message: "datos recibidos correctamente"
      })
   }
)
