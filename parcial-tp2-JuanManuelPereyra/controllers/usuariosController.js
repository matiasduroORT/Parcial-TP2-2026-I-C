import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const usuariosPath = path.join(__dirname, '../data/usuarios.json')

const leerUsuarios = () => {
    const data = fs.readFileSync(usuariosPath, 'utf8')
    return JSON.parse(data)
}

const escribirUsuarios = (usuarios) => {
    fs.writeFileSync(usuariosPath, JSON.stringify(usuarios, null, 2), 'utf8')
}

export const getUsuarios = (req, res) => {
    const usuarios = leerUsuarios()
    res.json(usuarios)
}

export const getUsuarioById = (req, res) => {
    const usuarios = leerUsuarios()
    const usuario = usuarios.find((u) => u.id == req.params.id)

    if (usuario) {
        res.json(usuario)
    } else {
        res.status(404).json({ error: 'Usuario no encontrado' })
    }
}

export const crearUsuario = (req, res) => {
    const { nombre, email, contrasena } = req.body

    if (!nombre || !email || !contrasena) {
        res.status(400).json({ error: 'nombre, email y contrasena son obligatorios' })
    } else {
        const usuarios = leerUsuarios()
        const nuevoUsuario = {
            id: usuarios.length + 1,
            nombre,
            email,
            contrasena
        }
        usuarios.push(nuevoUsuario)
        escribirUsuarios(usuarios)
        res.status(201).json(nuevoUsuario)
    }
}