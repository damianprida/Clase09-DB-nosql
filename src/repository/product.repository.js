import Producto from "../model/product.model.js";

export async function crearProducto(title, price){
    return await Producto.create({
        title: title,
        price: price
    })
}

export async function obtenerProductos() {
    return await Producto.find()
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