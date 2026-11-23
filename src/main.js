import connectToDatabase from "./config/mongodb.config.js";
import express from "express";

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

const products = []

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

app.get(
   '/products',
   (request, response) => {

      /* 
      filtros: max_price, min_price, search_term
      */

      const { search_term, min_price, max_price } = request.query


      /* Si hay precio minimo, debe ser un numero positivo */
      if (min_price && (isNaN(min_price) || Number(min_price) < 0)) {
         return response.send({
            ok: false,
            message: 'min_price debe ser un numero positivo'
         })
      }

      if (max_price && (isNaN(max_price) || Number(max_price) < 0)) {
         return response.send({
            ok: false,
            message: 'max_price debe ser un numero positivo'
         })
      }

      if (min_price && max_price && Number(min_price) > Number(max_price)) {
         return response.send({
            ok: false,
            message: 'min_price debe ser un numero menor o igual a max_price'
         })
      }

      let filtered_products = [...products]

      //Si hay precio minimo aplico el filtro
      if (min_price) {
         filtered_products = filtered_products.filter(product => product.price >= min_price)
      }

      if (max_price) {
         filtered_products = filtered_products.filter(product => product.price <= max_price)
      }

      if (search_term) {
         filtered_products = filtered_products.filter(product => product.title.toLowerCase().includes(search_term.trim().toLowerCase()))
      }



      response.send({
         ok: true,
         message: "Lista de productos obtenida",
         data: {
            products: filtered_products
         }
      })
   }
)


app.post(
   '/products',
   (request, response) => {
      const { title, price } = request.body
      if (!title || price === undefined || price === null || price === '') {
         return response.send({
            ok: false,
            message: 'title y price son valores requeridos'
         })
      }

      if (typeof title !== "string" || title.trim().length < 2) {
         return response.send({
            ok: false,
            message: "title debe ser un string de mas de 2 caracteres"
         })
      }

      if (isNaN(price) || Number(price) <= 0) {
         return response.send({
            ok: false,
            message: "price debe ser un numero, positivo"
         })
      }

      //Agrego el producto a la lista interna
      products.push({
         title: title.trim(),
         price: Number(price),
         id: products.length + 1
      })

      return response.send({
         ok: true,
         message: "producto creado exitosamente"
      })
   }
)

app.get(
   "/products/:id",
   (request, response) => {
      const { id } = request.params

      if (!id || Number(id) <= 0) {
         return response.send({
            ok: false,
            message: "el id del producto es requerido y debe ser mayor a 0"
         })
      }

      for (const product of products) {
         if (Number(product.id) === Number(id)) {
            return response.send({
               ok: true,
               message: "producto encontrado",
               data: {
                  product_details: product
               }
            }
            )
         }
      }
      return response.send({
         ok: false,
         message: "producto por id no encontrado"
      })
   }
)

app.delete(
   "/products/:product_id",
   (request, response) => {
      const { product_id } = request.params

      if (!product_id || Number(product_id) <= 0) {
         return response.send({
            ok: false,
            message: "el id del producto es requerido y debe ser mayor a 0"
         })
      }

      for (let product of products) {
         if (Number(product.id) === Number(product_id)) {
            const product_index = products.indexOf(product)
            products.splice(product_index, 1)

            return response.send({
               ok: true,
               message: "producto eliminado exitosamente"
            })
         }
      }
      return response.send({
         ok: false,
         message: "producto por id no encontrado"
      })
   }
)
