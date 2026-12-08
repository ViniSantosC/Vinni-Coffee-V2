import "dotenv/config"

import express from 'express'
import cors from 'cors'

import rotaAcesso from './routes/acesso.js'
import rotaPerfil from './routes/perfil.js'

const app = express()

app.use(express.json())
app.use(cors())
app.use(rotaAcesso)
app.use(rotaPerfil)


app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
})

export default app;