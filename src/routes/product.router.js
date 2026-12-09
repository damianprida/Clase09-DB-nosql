import express from "express"
import authMiddleware from "../config/middlewares/auth.middleware.js"
import productController from "../controllers/product.controller.js"

const productsRouter = express.Router()

productsRouter.get(
    '/',
    productController.listarProductos
)

// Requiere estar autenticado: el controller usa request.user.nombre
productsRouter.post(
    '/',
    authMiddleware,
    productController.crearProducto
)

productsRouter.get(
    "/:product_id",
    productController.obtenerProducto
)

productsRouter.put(
    "/:product_id",
    productController.actualizarProducto
)

productsRouter.delete(
    "/:product_id",
    productController.eliminarProducto
)

export default productsRouter
