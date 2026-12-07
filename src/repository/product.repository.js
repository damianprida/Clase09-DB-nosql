import Producto from "../model/product.model.js";

function escaparRegex(texto) {
    return String(texto).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export async function crearProducto(title, price){
    return await Producto.create({
        title: title,
        price: price
    })
}

export async function obtenerProductos(filtros = {}) {
    const { min_price, max_price, search_term } = filtros

    const query = {}

    if (min_price !== undefined || max_price !== undefined) {
        query.price = {}
        if (min_price !== undefined) query.price.$gte = min_price
        if (max_price !== undefined) query.price.$lte = max_price
    }

    if (search_term) {
        query.title = { $regex: escaparRegex(search_term), $options: 'i' }
    }

    return await Producto.find(query)
}

export async function obtenerProductoPorId(product_id) {
    const producto = await Producto.findById(product_id);
    return producto;
}

export async function eliminarProductoPorId(product_id) {
    return await Producto.findByIdAndDelete(product_id)
}

export async function actualizarProductoPorId(product_id, updated_product) {
    const productoActualizado = await Producto.findByIdAndUpdate(
        product_id,
        updated_product,
        { returnDocument: 'after' }
    )
    return productoActualizado
}
