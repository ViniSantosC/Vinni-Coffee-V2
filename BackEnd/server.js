import "dotenv/config"

import express from 'express'
import cors from 'cors'

import rotaAcesso from './routes/acesso.js'
import rotaPerfil from './routes/perfil.js'
import rotaBusca from './routes/busca.js'

const app = express()

app.use(express.json())
app.use(cors())
app.use(rotaAcesso)
app.use(rotaPerfil)
app.use('/produtos', rotaBusca)


app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
})

export default app;
