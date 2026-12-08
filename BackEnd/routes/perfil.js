import express from "express";
import db from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

async function atualizar(req, res) {
  const { nome, email, telefone, cpf } = req.body;

  if (
    nome === undefined &&
    email === undefined &&
    telefone === undefined &&
    cpf === undefined
  ) {
    return res.status(400).json({
      message: "Nenhuma informação para atualizar",
    });
  }

  try {
    const id = req.usuario.id;

    const [update] = await db.query(
      `UPDATE usuarios
             SET nome = COALESCE(?, nome),
                 email = COALESCE(?, email),
                 telefone = COALESCE(?, telefone),
                 cpf = COALESCE(?, cpf)
             WHERE id = ?`,
      [nome ?? null, email ?? null, telefone ?? null, cpf ?? null, id],
    );

    if (update.affectedRows === 0) {
      return res.status(404).json({
        message: "Usuário não encontrado ou nenhuma alteração realizada",
      });
    }

    return res.status(200).json({
      message: "Perfil atualizado com sucesso!",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro interno",
    });
  }
}

roteador.put("/perfil", autenticar, atualizar);

export default roteador;
