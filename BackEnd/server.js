import "dotenv/config"

import express from 'express'
import cors from 'cors'

import rotaAcesso from './routes/acesso.js'
import rotaPerfil from './routes/perfil.js'
import rotaBuscar from './routes/busca.js'
import rotaBuscarCafeteria from './routes/buscarCaffee.js'
import BC from './routes/buscarCafeterias.js'
import rotaProduto from './routes/produtos.js'
import rotaConfig from './routes/configuracoes.js'
import rotaEnderecos from "./routes/endereco.js";

const app = express()

app.use(express.json())
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);

app.use(rotaAcesso)
app.use(rotaPerfil)
app.use(rotaBuscar)
app.use(rotaBuscarCafeteria)
app.use(BC)
app.use("/produtos", rotaProduto)
app.use(rotaConfig)
app.use(rotaEnderecos);




const porta = Number(process.env.PORT) || 3001;

app.listen(porta, () => {
  console.log("Servidor rodando em http://localhost:3001");
});

export default app;
