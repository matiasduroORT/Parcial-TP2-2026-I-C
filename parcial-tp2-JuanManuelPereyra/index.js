import express from 'express'
import usuariosRouter from './routes/usuariosRoutes.js'
import productosRouter from './routes/productosRoutes.js'

const app = express()
const PORT = 3000

app.use(express.json())

app.use('/', usuariosRouter)
app.use('/', productosRouter)

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' })
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})