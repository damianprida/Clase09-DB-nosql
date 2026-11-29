import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
})

export const PRODUCTOS_COLLECTION_NAME = 'productos'

const Producto = mongoose.model(PRODUCTOS_COLLECTION_NAME, productSchema)

export default Producto