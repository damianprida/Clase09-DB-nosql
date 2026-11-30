import mongoose from "mongoose"
import Environment from "./environment.config.js";

async function connectToDatabase() {
    try {
        const { MONGO_DB_URL, MONGO_DB_NAME } = Environment;

        await mongoose.connect(`${MONGO_DB_URL}/${MONGO_DB_NAME}`);
        console.log("conexión exitosa a la base de datos");
    } catch (error) {
        console.error("Error al conectar a MongoDB:", error);
    }
}

export default connectToDatabase;