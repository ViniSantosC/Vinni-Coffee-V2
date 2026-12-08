import express from "express";
import { supabaseAdmin } from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

async function atualizar(req, res) {
  const { nome, email, telefone, cpf, cnpj } = req.body;

  if (
    nome === undefined &&
    email === undefined &&
    telefone === undefined &&
    cpf === undefined &&
    cnpj === undefined
  ) {
    return res.status(400).json({
      message: "Nenhuma informação para atualizar",
    });
  }

  try {
    const atualizacao = {};

    if (nome !== undefined) atualizacao.nome = nome;
    if (email !== undefined) atualizacao.email = email;
    if (telefone !== undefined) atualizacao.telefone = telefone;
    if (cpf !== undefined) atualizacao.cpf = cpf;
    if (cnpj !== undefined) atualizacao.cnpj = cnpj;

    const { data, error } = await supabaseAdmin
      .from("usuarios")
      .update(atualizacao)
      .eq("id", req.usuario.id)
      .select("id")
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({ message: "E-mail, CPF ou CNPJ já cadastrado" });
      }
      throw error;
    }

    if (!data) {
      return res.status(404).json({
        message: "Usuário não encontrado ou nenhuma alteração realizada",
      });
    }

    return res.status(200).json({ message: "Perfil atualizado com sucesso!" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro interno" });
  }
}

roteador.put("/perfil", autenticar, atualizar);

export default roteador;
