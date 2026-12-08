import "dotenv/config"

import express from 'express'
import cors from 'cors'

import rotaAcesso from './routes/acesso.js'
import rotaPerfil from './routes/perfil.js'
import rotaBuscaP from './routes/busca.js'
import rotaCafeteriasB from './routes/buscarCaffee.js'

const app = express()

app.use(express.json())
app.use(cors())
app.use(rotaAcesso)
app.use(rotaPerfil)
app.use(rotaBuscaP)
app.use(rotaCafeteriasB)


app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
})

export default app;