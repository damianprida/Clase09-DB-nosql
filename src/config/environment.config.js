/*Leer variables de entorno, guardarlas y exportarlas para todo el proyecto
 */

import dotenv from "dotenv";

//Leer variables de entorno

dotenv.configDotenv();

const ENVIRONMENT = {
    MONGO_DB_URL: process.env.MONGO_DB_URL,
    MONGO_DB_NAME: process.env.MONGO_DB_NAME,
    PORT: process.env.PORT,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    GMAIL_PASSWORD: process.env.GMAIL_PASSWORD,
    GMAIL_USERNAME: process.env.GMAIL_USERNAME,
    URL_BACKEND: process.env.URL_BACKEND
}


export default ENVIRONMENT;