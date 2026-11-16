import mongoose from "mongoose";

const canalSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    descripcion: {
        type: String
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    },
    fk_id_espacio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "espaciosTrabajo",
        required: true
    }
});

export const CANALES_COLLECTION_NAME = "canales"

const Canal = mongoose.model(CANALES_COLLECTION_NAME, canalSchema);

export default Canal;
