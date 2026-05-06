const express = require("express")
const fs = require("fs")
const path = require("path")

const PORT = 3000
const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Bienvenido a la Api del parcial THP2")
})

const rutaUsuarios = path.join(__dirname, "usuarios.json")
const rutaProductos = path.join(__dirname, "productos.json")

const usuarios = JSON.parse(fs.readFileSync(rutaUsuarios, "utf-8"))
const productos = JSON.parse(fs.readFileSync(rutaProductos, "utf-8"))

//MODULO DE USUARIOS

// | GET | `/api/usuarios` | Retorna todos los usuarios |
app.get("/api/usuarios", (req, res) => {
    res.json(usuarios)
    // console.log("Usuarios enviados", usuarios)
})

// | POST | `/api/usuarios` | Crea un nuevo usuario |
app.post("/api/usuarios", (req, res) => {
    const { nombre, email, contrasena } = req.body
    // console.log("Datos recibidos", req.body)

    if(!nombre || !email || !contrasena){
        return res.status(400).json({error: "Faltan datos requeridos"})
    }

    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        email,
        contrasena
    }
    // console.log("Nuevo usuario creado", nuevoUsuario)

    usuarios.push(nuevoUsuario)
    // console.log("Usuarios actualizados", usuarios)

    fs.writeFileSync(rutaUsuarios, JSON.stringify(usuarios, null, 2))
    res.status(201).json(nuevoUsuario)
})

// | GET | `/api/usuarios/:id` | Retorna un usuario por su ID |
app.get("/api/usuarios/:id", (req, res) => {
    const usuarioID = Number(req.params.id)
    const usuario = usuarios.find(u => u.id === usuarioID)

    if(!usuario){
        return res.status(404).json({error: "usuario no encontrado"})
    }
    res.json(usuario)
})

//MODULO DE PRODUCTOS

// | GET | `/api/productos` | Retorna todos los productos |
app.get("/api/productos", (req, res) => {
    res.json(productos)
})

// | POST | `/api/productos` | Crea un nuevo producto |
app.post("/api/productos", (req, res) => {
    const { nombre, categoria, precio, stock } = req.body
    console.log("Datos recibidos", req.body)

    if (!nombre || !categoria || !precio) {
        return res.status(400).json({
            error: "Faltan datos. El body debe tener nombre, categoria y precio"
        })
    }

    const nuevoProducto = {
        id: productos.length + 1,
        nombre,
        categoria,
        precio,
        stock: stock || 0
    }

    productos.push(nuevoProducto)
    console.log("Productos actualizados", productos)

    fs.writeFileSync(rutaProductos, JSON.stringify(productos, null, 2))
    res.status(201).json(nuevoProducto)
})

// | GET | `/api/productos/:id` | Retorna un producto por su ID |
app.get("/api/productos/:id", (req, res) => {
    const productoID = Number(req.params.id)
    const producto = productos.find(p => p.id === productoID)

    if(!producto){
        return res.status(404).json({error: "producto no encontrado"})
    }
    res.json(producto)
})

// | PUT | `/api/productos/:id` | Modifica un producto existente por su ID |
app.put("/api/productos/:id", (req, res) => {
    const productoID = Number(req.params.id)
    const productoIndex = productos.findIndex(p => p.id === productoID)

    if(productoIndex === -1){
        return res.status(404).json({error: "producto no encontrado"})
    }

    const { nombre, categoria, precio, stock } = req.body
    // console.log("Datos recibidos para actualización", req.body)

    if(nombre) productos[productoIndex].nombre = nombre
    if(categoria) productos[productoIndex].categoria = categoria
    if(precio) productos[productoIndex].precio = precio
    if(stock) productos[productoIndex].stock = stock

    fs.writeFileSync(rutaProductos, JSON.stringify(productos, null, 2))
    res.json(productos[productoIndex])
})
    

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en el puerto: ${PORT}`)
})
