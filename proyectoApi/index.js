const express = require ("express")

const fs = require("fs")
const path = require("path") 

const app = express()
const PORT = 3000


app.use(express.json())

const rutaUsu = path.join(__dirname, "usuarios.json")

const usuarios = JSON.parse(fs.readFileSync(rutaUsu, "utf-8"))

app.get("/api/usuarios", (req, res) => {
    res.json(usuarios)
})


app.get("/api/usuarios/:id", (req, res) => {
   
   const id = Number(req.params.id)

   const usu = usuarios.find(u => u.id === id)
   
   if(!usu){
        return res.status(404).json({error: "Usuario on encontrado"})
   }
      
   
    res.json(usuarios)
})


app.post("/api/usuarios", (req,res) => {

    const {nombre, email, contraseña  } = req.body

    if(!nombre || !email || !contraseña){

        return res.status(400).json({
                error: "Falta completar algun dato (nombre, email, contraseña)."
        })
    }

    const nuevoUsuario = {
        id : usuarios.length + 1,
        nombre,
        email,
        contraseña
    }

    usuarios.push(nuevoUsuario)
    fs.writeFileSync(rutaUsu, JSON.stringify(usuarios))


    res.status(201).json(nuevoUsuario)

})

/*modulo 2*/

const rutaProd = path.join(__dirname, "productos.json")

const productos = JSON.parse(fs.readFileSync(rutaProd, "utf-8"))




app.get("/api/productos", (req, res) => {
    res.json(productos)
})


app.get("/api/productos/:id", (req, res) => {
   
   const id = Number(req.params.id)

   const prod = productos.find(u => u.id === id)
   
   if(!prod){
        return res.status(404).json({error: "Producto no encontrado"})
   }
      
   
    res.json(prod)
})


app.post("/api/productos", (req,res) => {

    const {nombre, categoria, precio, stock  } = req.body

    if(!nombre || !categoria || !precio){

        return res.status(400).json({
                error: "Falta completar algun dato (nombre, categoria, precio)."
        })
    }

    const nuevoProducto = {
        id : productos.length + 1,
        nombre,
        categoria,
        precio,
        stock: stock ? stock : 0
    }

    productos.push(nuevoProducto)
    fs.writeFileSync(rutaProd, JSON.stringify(productos))


    res.status(201).json(nuevoProducto)

})


/*
app.put("/api/productos/:id", (req,res) => {

    const id = Number(req.params.id)

   const prod = productos.find(u => u.id === id)

    if (prod === -1){
        return res.status(404).json({error: "No se encontreo el producto"})
    }

    const productoA = productos[prod]

    const actualizado = {
        ...productoA,
        ...req.body
    }

    productos[prod] = actualizado

    fs.writeFileSync(rutaProd, JSON.stringify(productos))


   res.status(201).json(productos)

})

*/






app.listen(PORT, () => {
    console.log(`Servidor Express corriendo en http://localhost:${PORT}`)


})