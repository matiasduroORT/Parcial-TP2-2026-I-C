import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const productosPath = path.join(__dirname, '../data/productos.json')

const leerProductos = () => {
    const data = fs.readFileSync(productosPath, 'utf8')
    return JSON.parse(data)
}

const escribirProductos = (productos) => {
    fs.writeFileSync(productosPath, JSON.stringify(productos, null, 2), 'utf8')
}

export const getProductos = (req, res) => {
    const productos = leerProductos()
    res.json(productos)
}

export const getProductoById = (req, res) => {
    const productos = leerProductos()
    const producto = productos.find((p) => p.id == req.params.id)

    if (producto) {
        res.json(producto)
    } else {
        res.status(404).json({ error: 'Producto no encontrado' })
    }
}

export const crearProducto = (req, res) => {
    const { nombre, categoria, precio, stock } = req.body

    if (!nombre || !categoria || !precio) {
        res.status(400).json({ error: 'nombre, categoria y precio son obligatorios' })
    } else {
        const productos = leerProductos()
        const nuevoProducto = {
            id: productos.length + 1,
            nombre,
            categoria,
            precio,
            stock: stock ?? 0
        }
        productos.push(nuevoProducto)
        escribirProductos(productos)
        res.status(201).json(nuevoProducto)
    }
}

export const actualizarProducto = (req, res) => {
    const productos = leerProductos()
    const index = productos.findIndex((p) => p.id == req.params.id)

    if (index === -1) {
        res.status(404).json({ error: 'Producto no encontrado' })
    } else {
        productos[index] = { ...productos[index], ...req.body }
        escribirProductos(productos)
        res.json(productos[index])
    }
}