import express from "express"
import { isValidObjectId } from "mongoose"
import {crearProducto,obtenerProductos,obtenerProductoPorId,actualizarProductoPorId,eliminarProductoPorId} from '../repository/product.repository.js'

const productsRouter = express.Router()

productsRouter.get(
    '/',
    async (request, response) => {
        try {
            const { search_term, min_price, max_price } = request.query

            if (min_price && (isNaN(min_price) || Number(min_price) < 0)) {
                return response.status(400).json({
                    ok: false,
                    message: 'min_price debe ser un numero positivo'
                })
            }

            if (max_price && (isNaN(max_price) || Number(max_price) < 0)) {
                return response.status(400).json({
                    ok: false,
                    message: 'max_price debe ser un numero positivo'
                })
            }

            if (min_price && max_price && Number(min_price) > Number(max_price)) {
                return response.status(400).json({
                    ok: false,
                    message: 'min_price debe ser un numero menor o igual a max_price'
                })
            }

            const filtros = {}
            if (min_price) filtros.min_price = Number(min_price)
            if (max_price) filtros.max_price = Number(max_price)
            if (search_term) filtros.search_term = String(search_term).trim()

            const products = await obtenerProductos(filtros)

            response.status(200).json({
                ok: true,
                message: "Lista de productos obtenida",
                data: {
                    products: products
                }
            })
        } catch (error) {
            console.error("Error al obtener productos:", error)
            response.status(500).json({
                ok: false,
                message: "error interno al obtener los productos"
            })
        }
    }
)

productsRouter.post(
    '/',
    async (request, response) => {
        try {
            const { title, price } = request.body

            if (!title || price === undefined || price === null || price === '') {
                return response.status(400).json({
                    ok: false,
                    message: 'title y price son valores requeridos'
                })
            }

            if (typeof title !== "string" || title.trim().length < 2) {
                return response.status(400).json({
                    ok: false,
                    message: "title debe ser un string de al menos 2 caracteres"
                })
            }

            if (isNaN(price) || Number(price) <= 0) {
                return response.status(400).json({
                    ok: false,
                    message: "price debe ser un numero, positivo"
                })
            }

            const producto_creado = await crearProducto(title.trim(), Number(price))

            return response.status(201).json({
                ok: true,
                message: "producto creado exitosamente",
                data: {
                    product_details: producto_creado
                }
            })
        } catch (error) {
            console.error("Error al crear producto:", error)
            response.status(500).json({
                ok: false,
                message: "error interno al crear el producto"
            })
        }
    }
)

productsRouter.get(
    "/:product_id",
    async (request, response) => {
        try {
            const { product_id } = request.params

            if (!isValidObjectId(product_id)) {
                return response.status(400).json({
                    ok: false,
                    message: "el id del producto no es un id valido"
                })
            }

            const product = await obtenerProductoPorId(product_id)

            if (!product) {
                return response.status(404).json({
                    ok: false,
                    message: "producto por id no encontrado"
                })
            }

            return response.status(200).json({
                ok: true,
                message: "producto encontrado",
                data: {
                    product_details: product
                }
            })
        } catch (error) {
            console.error("Error al buscar producto:", error)
            response.status(500).json({
                ok: false,
                message: "error interno al buscar el producto"
            })
        }
    }
)

productsRouter.put(
    "/:product_id",
    async (request, response) => {
        try {
            const { product_id } = request.params
            const { title, price } = request.body

            if (!isValidObjectId(product_id)) {
                return response.status(400).json({
                    ok: false,
                    message: "el id del producto no es un id valido"
                })
            }

            if (title === undefined && price === undefined) {
                return response.status(400).json({
                    ok: false,
                    message: "debe enviar title o price para actualizar"
                })
            }

            if (title !== undefined && (typeof title !== "string" || title.trim().length < 2)) {
                return response.status(400).json({
                    ok: false,
                    message: 'El titulo debe ser un texto de al menos 2 caracteres'
                })
            }

            if (price !== undefined && (isNaN(price) || Number(price) <= 0)) {
                return response.status(400).json({
                    ok: false,
                    message: 'El precio debe ser un numero positivo'
                })
            }

            const datos_actualizados = {}
            if (title !== undefined) datos_actualizados.title = title.trim()
            if (price !== undefined) datos_actualizados.price = Number(price)

            const producto_actualizado = await actualizarProductoPorId(product_id, datos_actualizados)

            if (!producto_actualizado) {
                return response.status(404).json({
                    ok: false,
                    message: 'Producto no encontrado'
                })
            }

            return response.status(200).json({
                ok: true,
                message: "Producto actualizado exitosamente",
                data: {
                    product_details: producto_actualizado
                }
            })
        } catch (error) {
            console.error("Error al actualizar producto:", error)
            response.status(500).json({
                ok: false,
                message: "error interno al actualizar el producto"
            })
        }
    }
)

productsRouter.delete(
    "/:product_id",
    async (request, response) => {
        try {
            const { product_id } = request.params

            if (!isValidObjectId(product_id)) {
                return response.status(400).json({
                    ok: false,
                    message: "el id del producto no es un id valido"
                })
            }

            const producto_eliminado = await eliminarProductoPorId(product_id)

            if (!producto_eliminado) {
                return response.status(404).json({
                    ok: false,
                    message: "producto por id no encontrado"
                })
            }

            return response.status(200).json({
                ok: true,
                message: "producto eliminado exitosamente"
            })
        } catch (error) {
            console.error("Error al eliminar producto:", error)
            response.status(500).json({
                ok: false,
                message: "error interno al eliminar el producto"
            })
        }
    }
)

export default productsRouter