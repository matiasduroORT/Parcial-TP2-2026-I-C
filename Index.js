
const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 3000;
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Servidor funcionando");
});


app.get(`/api/usuarios`, (req, res) => {

    const usuariosJson = fs.readFileSync('usuarios.json', 'utf-8');

    const usuarios = JSON.parse(usuariosJson);

    res.json(usuarios);
});

app.post(`/api/usuarios`, (req, res) => {

    const { nombre, email, contrasena } = req.body;


    if (!nombre || !email || !contrasena) {

        return res.status(400).json({
            mensaje: 'nombre, email y contrasena son obligatorios'
        });
    }

    const usuariosJson = fs.readFileSync('usuarios.json', 'utf-8');

    const usuarios = JSON.parse(usuariosJson);


    let nuevoId = 1;

    if (usuarios.length > 0) {
        nuevoId = usuarios[usuarios.length - 1].id + 1;
    }


    const nuevoUsuario = {
        id: nuevoId,
        nombre,
        email,
        contrasena
    };


    usuarios.push(nuevoUsuario);

    fs.writeFileSync(
        'usuarios.json',
        JSON.stringify(usuarios, null, 2)
    );

    res.status(201).json(nuevoUsuario);
});

app.get(`/api/usuarios/:id`, (req, res) => {

    const id = Number(req.params.id);

    const usuariosJson = fs.readFileSync('usuarios.json', 'utf-8');

    const usuarios = JSON.parse(usuariosJson);

    const usuarioEncontrado = usuarios.find(
        usuario => usuario.id === id
    );

    if (!usuarioEncontrado) {

        return res.status(404).json({
            mensaje: 'Usuario no encontrado'
        });
    }

    res.json(usuarioEncontrado);
});


app.listen(PORT, () => {

    console.log(`Servidor corriendo en ${PORT}`)
})

/*TAREA 2 */


app.get(`/api/productos`, (req, res) => {

    const productosJson = fs.readFileSync('productos.json', 'utf-8');

    const prodcutos = JSON.parse(productosJson);

    res.json(productos);
});

app.post(`/api/productos`, (req, res) => {

    const { nombre, categoria, precio, stock } = req.body;


    if (!nombre || !categoria || !precio) {

        return res.status(400).json({
            mensaje: 'nombre, categoria y precio son obligatorios'
        });
    }

    const productosJson = fs.readFileSync('productos.json', 'utf-8');

    const prodcutos = JSON.parse(productosJson);

    let nuevoIdProducto = 1;

    if (productos.length > 0) {
        nuevoIdProducto = productos[usuarios.length - 1].id + 1;
    }


    const nuevoProducto = {
        id: nuevoIdProducto,
        nombre,
        categoria,
        precio,
        stock
    };


    productos.push(nuevoProducto);

    fs.writeFileSync(
        'productos.json',
        JSON.stringify(productos, null, 2)
    );

    res.status(201).json(nuevoProducto);
});

app.get(`/api/productos/:id`, (req, res) => {

    const idProductos = Number(req.params.id);

    const productosJson = fs.readFileSync('productos.json', 'utf-8');

    const prodcutos = JSON.parse(productosJson);

    const productoEncontrado = productos.find(
        producto => producto.id === id
    );

    if (!productoEncontrado) {

        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        });
    }

    res.json(productoEncontrado);
});

//| 🟢 Bonus | PUT | `/api/productos/:id` | 
// //Modifica un producto existente por su ID |

//Para el PUT, solo se deben actualizar los campos 
// que el cliente mande (no pisar campos que no vienen)

