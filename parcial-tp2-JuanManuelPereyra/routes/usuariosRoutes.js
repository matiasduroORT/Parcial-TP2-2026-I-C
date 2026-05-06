import express from 'express'
import {
    getUsuarios,
    getUsuarioById,
    crearUsuario
} from '../controllers/usuariosController.js'

const router = express.Router()

router.get('/api/usuarios', getUsuarios)
router.get('/api/usuarios/:id', getUsuarioById)
router.post('/api/usuarios', crearUsuario)

export default router