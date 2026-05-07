const express = require("express");

const app = express()
const fs = require("fs");
const path = require("path");

const PORT = 3000;

app.use(express.json())

//Usuarios=============================
const rutaUsuarios = path.join(__dirname,"usuarios.json")

const usuarios = JSON.parse(fs.readFileSync(rutaUsuarios,"utf-8"))

//Productos
const rutaProductos = path.join(__dirname,"productos.json")

const productos = JSON.parse(fs.readFileSync(rutaProductos,"utf-8"))


//Usuarios
app.get("/api/usuarios",(req,res) => {
    res.json(usuarios)
})

app.get("/api/usuarios/:id", (req, res) => {

     const id = Number(req.params.id)

     const usuario = usuarios.find(p => p.id === id)

     if(!usuario){

        return res.status(404).json({error: "usuario no encontrado"})
     }

    res.json(usuario)
})

app.post("/api/usuarios", (req, res) =>{

    const {nombre , email , contrasena} = req.body

if(!nombre || !email || !contrasena){
        return res.status(400).json({
            error: "Faltan datos. el body debe tener nombre , email y contrasena"
        })
    }

 const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        email,
        contrasena
    }

    usuarios.push(nuevoUsuario)
    fs.writeFileSync(rutaUsuarios, JSON.stringify(usuarios))
    
   
    res.status(201).json(nuevoUsuario)

} )

//Productos========================================

app.get("/api/productos",(req,res) => {
    res.json(productos)
})
app.get("/api/productos/:id", (req, res) => {

     const id = Number(req.params.id)

     const producto = productos.find(p => p.id === id)

     if(!producto){

        return res.status(404).json({error: "producto no encontrado"})
     }

    res.json(producto)
})

app.post("/api/productos", (req, res) =>{

    const {nombre , categoria , precio , stock} = req.body

if(!nombre || !categoria || !precio){
        return res.status(400).json({
            error: "Faltan datos. el body debe tener nombre , categoria y precio"
        })
    }

 const nuevoProducto = {
       id: productos.length + 1, 
        nombre,
        precio,
        categoria,
        stock: stock ? stock : 0
    }

    productos.push(nuevoProducto)
    fs.writeFileSync(rutaProductos, JSON.stringify(productos))
    
   
    res.status(201).json(nuevoProducto)

} )

app.put("/api/productos/:id", (req, res) =>{
   const id = Number(req.params.id)
   const producto = productos.find(p => p.id === id)

    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" })
    }

    const { nombre, categoria, precio, stock } = req.body

    if (!nombre) producto.nombre = nombre
    if (!categoria) producto.categoria = categoria
    if (!precio ) producto.precio = precio
    if (!stock) producto.stock = stock

    fs.writeFileSync(rutaProductos, JSON.stringify(productos, null, 2))

    res.json(producto)


})




app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" })
})





app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})