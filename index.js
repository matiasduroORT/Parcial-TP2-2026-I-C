const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const PORT = 3000;


const leerArchivo = (ruta) => {
  return JSON.parse(fs.readFileSync(ruta, "utf-8"));
};

const escribirArchivo = (ruta, data) => {
  fs.writeFileSync(ruta, JSON.stringify(data, null, 2));
};

//Usuarios

app.get("/api/usuarios", (req, res) => {
  const usuarios = leerArchivo("usuarios.json");
  res.json(usuarios);
});

app.post("/api/usuarios", (req, res) => {
  const { nombre, email, contrasena } = req.body;

  if (!nombre || !email || !contrasena) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  const usuarios = leerArchivo("usuarios.json");

  const nuevoUsuario = {
    id: usuarios.length ? usuarios[usuarios.length - 1].id + 1 : 1,
    nombre,
    email,
    contrasena,
  };

  usuarios.push(nuevoUsuario);
  escribirArchivo("usuarios.json", usuarios);

  res.status(201).json(nuevoUsuario);
});

app.get("/api/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const usuarios = leerArchivo("usuarios.json");

  const usuario = usuarios.find((u) => u.id === id);

  if (!usuario) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.json(usuario);
});

//Productos

app.get("/api/productos", (req, res) => {
  const productos = leerArchivo("productos.json");
  res.json(productos);
});


app.post("/api/productos", (req, res) => {
  const { nombre, categoria, precio, stock } = req.body;

  if (!nombre || !categoria || precio === undefined) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  const productos = leerArchivo("productos.json");

  const nuevoProducto = {
    id: productos.length ? productos[productos.length - 1].id + 1 : 1,
    nombre,
    categoria,
    precio,
    stock: stock !== undefined ? stock : 0,
  };

  productos.push(nuevoProducto);
  escribirArchivo("productos.json", productos);

  res.status(201).json(nuevoProducto);
});

app.get("/api/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const productos = leerArchivo("productos.json");

  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  res.json(producto);
});

app.put("/api/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const productos = leerArchivo("productos.json");

  const index = productos.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  const productoActualizado = {
    ...productos[index],
    ...req.body, 
  };

  productos[index] = productoActualizado;
  escribirArchivo("productos.json", productos);

  res.json(productoActualizado);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});