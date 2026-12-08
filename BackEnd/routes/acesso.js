import express from "express";
import jwt from "jsonwebtoken";
import { supabase, supabaseAdmin } from "../db.js";

const roteador = express.Router();

function criarTokenAplicacao(usuario) {
  return jwt.sign(
    {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipoConta: usuario.tipo_conta,
      telefone: usuario.telefone ?? null,
      cpf: usuario.cpf ?? null,
      cnpj: usuario.cnpj ?? null,
      authId: usuario.auth_id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );
}

async function buscarPerfil(authId) {
  const { data, error } = await supabaseAdmin
    .from("usuarios")
    .select("id, auth_id, nome, email, tipo_conta, telefone, cpf, cnpj")
    .eq("auth_id", authId)
    .single();

  if (error) throw error;
  return data;
}

async function Login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ message: "Preencha todos os campos" });
  }

  try {
    const { data: autenticacao, error: erroLogin } =
      await supabase.auth.signInWithPassword({ email, password: senha });

    if (erroLogin || !autenticacao.user) {
      return res.status(401).json({ message: "Email ou senha inválidos" });
    }

    const usuario = await buscarPerfil(autenticacao.user.id);
    const token = criarTokenAplicacao(usuario);

    return res.status(200).json({
      message: "Login realizado com sucesso",
      token,
      tipoConta: usuario.tipo_conta,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro interno" });
  }
}

async function Cadastro(req, res) {
  const { tipoConta, nome, senha, email, cnpj } = req.body;

  if (!tipoConta || !nome || !senha || !email) {
    return res.status(400).json({ message: "Faltam informações" });
  }

  if (!["cliente", "loja"].includes(tipoConta)) {
    return res.status(400).json({ message: "Tipo de conta inválido" });
  }

  if (tipoConta === "loja" && !cnpj) {
    return res.status(400).json({ message: "CNPJ obrigatório para lojas" });
  }

  try {
    // A chave service_role fica apenas no backend. Ela permite confirmar o e-mail
    // automaticamente para facilitar os testes do TCC.
    const { data: criado, error: erroCriacao } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password: senha,
        email_confirm: true,
        user_metadata: { nome },
      });

    if (erroCriacao || !criado.user) {
      if (erroCriacao?.message?.toLowerCase().includes("already")) {
        return res.status(409).json({ message: "Usuário ou CNPJ já cadastrado" });
      }
      throw erroCriacao ?? new Error("Não foi possível criar o usuário");
    }

    const { data: perfil, error: erroPerfil } = await supabaseAdmin
      .from("usuarios")
      .update({
        nome,
        email,
        tipo_conta: tipoConta,
        cnpj: tipoConta === "loja" ? cnpj : null,
      })
      .eq("auth_id", criado.user.id)
      .select("id, auth_id, nome, email, tipo_conta, telefone, cpf, cnpj")
      .single();

    if (erroPerfil) throw erroPerfil;

    const token = criarTokenAplicacao(perfil);

    return res.status(201).json({
      message: "Usuário criado com sucesso",
      token,
      tipoConta: perfil.tipo_conta,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro interno" });
  }
}

roteador.post("/cadastro", Cadastro);
roteador.post("/login", Login);

export default roteador;
