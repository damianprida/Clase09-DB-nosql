import connectToDatabase from "./config/mongodb.config.js";
import express from "express";
import statusRouter from "./routes/status.router.js";
import productsRouter from "./routes/product.router.js";
import authRouter from "./routes/auth.router.js";
import workspaceRouter from "./routes/workspace.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import meilerTransporter from "./config/meiler.config.js";

await connectToDatabase();

const app = express()

app.use(express.json())


app.use('/api/status', statusRouter)

app.use('/api/products', productsRouter)

app.use('/api/auth', authRouter)

app.use('/api/workspace', workspaceRouter)


// Ruta desconocida -> respuesta JSON (en vez del HTML por defecto de Express)
app.use((request, response) => {
   response.status(404).json({
      ok: false,
      message: `la ruta ${request.method} ${request.originalUrl} no existe`
   })
})


const port = Number(ENVIRONMENT.PORT) || 8080

app.listen(
   port,
   () => {
      console.log(`Servidor escuchando en el puerto ${port}`)
   }
)

/* meilerTransporter.sendMail({
   from: ENVIRONMENT.GMAIL_USERNAME,
   to: "damianprida.dp@gmail.com",
   subject: "Prueba de envio de mail",
   html: "<h1>Hola, este es un mail de prueba</h1>"
}).then(() => {
   console.log("Mail de prueba enviado")
}).catch((error) => {
   console.error("Error al enviar el mail:", error.message)
})
 */