import connectToDatabase from "./config/mongodb.config.js";
import express from "express";
import statusRouter from "./routes/status.router.js";
import productsRouter from "./routes/product.router.js";
import authRouter from "./routes/auth.router.js";
import workspaceRouter from "./routes/workspace.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import errorMiddleware from "./config/middlewares/error.middleware.js";

await connectToDatabase();

const app = express()

app.use(express.json())


app.use('/api/status', statusRouter)

app.use('/api/products', productsRouter)

app.use('/api/auth', authRouter)

app.use('/api/workspace', workspaceRouter)


app.use((request, response) => {
   response.status(404).json({
      ok: false,
      message: `la ruta ${request.method} ${request.originalUrl} no existe`
   })
})


// Manejador global de errores: SIEMPRE el ultimo, despues de todas las rutas
app.use(errorMiddleware)


const port = Number(ENVIRONMENT.PORT) || 8080

app.listen(
   port,
   () => {
      console.log(`Servidor escuchando en el puerto ${port}`)
   }
)