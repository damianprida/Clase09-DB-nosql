import mongoose from "mongoose";
import { CANALES_COLLECTION_NAME } from "./canal.model.js";
import { MEMBRESIAS_COLLECTION_NAME } from "./membresias.model.js";

const mensajesSchema = new mongoose.Schema({
    // El "id" lo genera mongoose automaticamente como "_id" (ObjectId), no hace falta declararlo
    contenido: {
        type: String,
        required: true
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    },
    fk_id_canal: {
        type: mongoose.Schema.Types.ObjectId,
        ref: CANALES_COLLECTION_NAME,
        required: true
    },
    fk_id_membresias: {
        type: mongoose.Schema.Types.ObjectId,
        ref: MEMBRESIAS_COLLECTION_NAME,
        required: true
    }
})

export const MENSAJES_COLLECTION_NAME = 'mensajes'

const Mensajes = mongoose.model(MENSAJES_COLLECTION_NAME, mensajesSchema)

export default Mensajes
