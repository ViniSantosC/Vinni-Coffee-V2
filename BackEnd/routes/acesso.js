import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../db.js";

const roteador = express.Router();

async function Login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({
      message: "Preencha todos os campos",
    });
  }

  try {
    const [buscar] = await db.query("SELECT * FROM usuarios WHERE email = ?", [
      email,
    ]);

    if (buscar.length === 0) {
      return res.status(401).json({
        message: "Email ou senha inválidos",
      });
    }

    const usuario = buscar[0];

    const senhaIgual = await bcrypt.compare(senha, usuario.senha);

    if (!senhaIgual) {
      return res.status(401).json({
        message: "Email ou senha inválidos",
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        tipoConta: usuario.tipoConta,
        telefone: usuario.telefone,
        cpf: usuario.cpf,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    return res.status(200).json({
      message: "Login realizado com sucesso",
      token,
      tipoConta: usuario.tipoConta,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro interno",
    });
  }
}

async function Cadastro(req, res) {
  const { tipoConta, nome, senha, email, cnpj, nomeCafeteria } = req.body;

  if (!tipoConta || !nome || !senha || !email) {
    return res.status(400).json({
      message: "Faltam informações",
    });
  }

  if (!["cliente", "loja"].includes(tipoConta)) {
    return res.status(400).json({
      message: "Tipo de conta inválido",
    });
  }

  if (tipoConta === "loja" && (!cnpj || !nomeCafeteria)) {
    return res.status(400).json({
      message: "CNPJ e nome da cafeteria são obrigatórios",
    });
  }


let conexao;

try {
  const senhaCriptografada = await bcrypt.hash(senha, 10);

  conexao = await db.getConnection();

  await conexao.beginTransaction();

  const [criar] = await conexao.query(
    `INSERT INTO usuarios
    (nome, senha, email, tipoConta, cnpj)
    VALUES (?, ?, ?, ?, ?)`,
    [
      nome,
      senhaCriptografada,
      email,
      tipoConta,
      tipoConta === "loja" ? cnpj : null,
    ],
  );

  const usuarioId = criar.insertId;

  if (tipoConta === "loja") {
    await conexao.query(
      `INSERT INTO cafeterias
      (usuario_id, nome)
      VALUES (?, ?)`,
      [usuarioId, nomeCafeteria],
    );
  }

  await conexao.commit();

  const token = jwt.sign(
    {
      id: usuarioId,
      nome,
      email,
      tipoConta,
      telefone: null,
      cpf: null,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );

  return res.status(201).json({
    message: "Usuário criado com sucesso",
    token,
    tipoConta,
  });

} catch (error) {

  if (conexao) {
    await conexao.rollback();
  }

  if (error.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      message: "Usuário ou CNPJ já cadastrado",
    });
  }

  console.log(error);

  return res.status(500).json({
    message: "Erro interno",
  });

} finally {

  if (conexao) {
    conexao.release();
  }

}

}

roteador.post("/cadastro", Cadastro);
roteador.post("/login", Login);

export default roteador;
