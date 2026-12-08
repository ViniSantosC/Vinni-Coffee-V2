import express from "express";
import { supabase } from "../db.js";

const roteador = express.Router();

async function BuscarProdutos(req, res) {
  const { busca, tipo } = req.query;

  if (tipo && !["quente", "gelado", "comida"].includes(tipo)) {
    return res.status(400).json({ message: "Tipo de produto inválido" });
  }

  try {
    let consulta = supabase
      .from("produtos")
      .select("id, nome, descricao, preco, imagem, tipo, categorias(nome)")
      .eq("disponivel", true);

    if (busca) {
      consulta = consulta.or(`nome.ilike.%${busca}%,descricao.ilike.%${busca}%`);
    }

    if (tipo) {
      consulta = consulta.eq("tipo", tipo);
    }

    const { data, error } = await consulta;

    if (error) throw error;

    const produtos = (data ?? []).map((produto) => ({
      id: produto.id,
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      imagem: produto.imagem,
      tipo: produto.tipo,
      categoria: produto.categorias?.nome ?? null,
    }));

    return res.status(200).json(produtos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar produtos" });
  }
}

roteador.get("/produtos", BuscarProdutos);

export default roteador;
