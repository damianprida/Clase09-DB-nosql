import connectToDatabase from "./config/mongodb.config.js";
import express from "express";
import statusRouter from "./routes/status.router.js";
import productsRouter from "./routes/product.router.js";
import authRouter from "./routes/auth.router.js";
import ENVIRONMENT from "./config/environment.config.js";

await connectToDatabase();

const app = express()

app.use(express.json())


app.use('/api/status', statusRouter)

app.use('/api/products', productsRouter)

app.use('/api/auth', authRouter)




const port = Number(ENVIRONMENT.PORT) || 8080

app.listen(
   port,
   () => {
      console.log(`Servidor escuchando en el puerto ${port}`)
   }
)