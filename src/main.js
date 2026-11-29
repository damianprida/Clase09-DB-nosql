import connectToDatabase from "./config/mongodb.config.js";
import express from "express";
import statusRouter from "./routes/status.router.js";
import productsRouter from "./routes/product.router.js";

await connectToDatabase();

const port = 8080

const app = express()

app.use(express.json())


app.use('/api/status', statusRouter)

app.use('/api/products', productsRouter)




app.listen(
   port,
   () => {
      console.log(`Servidor escuchando en el puerto ${port}`)
   }
)