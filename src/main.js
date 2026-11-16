import mongoose from "mongoose";
import Usuario from "./model/user.model.js";
import connectToDatabase from "./config/mongodb.config.js";
import { crearUsuario, actualizarUsuarioPorId, buscarUsuarioPorId, eliminarUsuarioPorId, obtenerUsuarios } from "./repository/user.repository.js";
import { actualizarEspacioPorId, buscarEspacioPorId, crearEspacio, eliminarEspacioPorId, obtenerEspacios } from "./repository/espacioTrabajo.repository.js";




await connectToDatabase();




// async function probar (){

   //actualizarEspacioPorId('6afb015915f3242d2218086d', {titulo: 'test 2'})

   //const result = await obtenerEspacios()

    //const result = await buscarEspacioPorId('6afb015915f3242d2218086d')

   //eliminarEspacioPorId('6afb015915f3242d2218086d')

   //console.log(result)}

//probar()

