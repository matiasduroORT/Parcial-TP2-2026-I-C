import express from 'express'
import {
    getProductos,
    getProductoById,
    crearProducto,
    actualizarProducto
} from '../controllers/productosController.js'

const router = express.Router()

router.get('/api/productos', getProductos)
router.get('/api/productos/:id', getProductoById)
router.post('/api/productos', crearProducto)
router.put('/api/productos/:id', actualizarProducto)

export default router