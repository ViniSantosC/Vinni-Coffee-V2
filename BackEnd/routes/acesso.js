import express from "express";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import db from "../db.js";

const roteador = express.Router();

async function Login(req, res) {
  const { tipoConta, email, senha } = req.body;

  if (!tipoConta || !senha || !email) {
    res.status(400).json({ message: "Falta informações" });
  }

  try {
    
    const [buscar] = await db.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
    )
    
    if (buscar.length === 0) {
        return res.status(400).json({ message: "Email ou senha invalidos"})
    }
    const usuario = buscar[0];
    const senhaIgual = await bcrypt.compare(senha, usuario.senha)

    if(!senhaIgual) {
        return res.status(400).json({ message: "Email ou senha invalidos"})
    }
    const token = jwt.sign(
        {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            tipoConta: usuario.tipoConta
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h",
        },
    )
    return res.status(200).json({ message: "Logado com sucesso", token: token})
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Erro interno"})    
  }
}
async function Cadastro(req, res) {
  const { tipoConta, nome, senha, email } = req.body;

  if (!tipoConta || !nome || !senha || !email) {
    return res.status(400).json({ message: "Falta informações" });
  }

  try {
    const senhaCriptografada = await bcrypt.hash(senha, 10);
    const [criar] = await db.query(
      "INSERT INTO usuarios(nome,senha,email,tipoConta) VALUES(?,?,?,?)",
      [nome, senhaCriptografada, email, tipoConta],
    );
    if (criar.affectedRows > 0) {
      return res.status(201).json({ message: "Usuario criado com sucesso" });
    }
  } catch (error) {
    if (error.code == "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Usuario ja cadastrado" });
    }
    console.log(error);
    return res.status(500).json({ message: "Erro insterno" });
  }
}

roteador.post("/cadastro", Cadastro);
roteador.post("/login", Login)

export default roteador;
