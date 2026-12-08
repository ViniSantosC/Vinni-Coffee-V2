
import express from "express";
import db from "../db.js";

const roteador = express.Router();

async function BuscarProdutos(req, res) {
  const { busca, categoria } = req.query;

  try {
    let sql = `
      SELECT
        p.id,
        p.nome,
        p.descricao,
        p.preco,
        p.imagem,
        p.categoria
      FROM produtos p
      WHERE p.disponivel = TRUE
    `;

    const valores = [];

    if (busca) {
      sql += ` AND (p.nome LIKE ? OR p.descricao LIKE ?)`;

      valores.push(`%${busca}%`, `%${busca}%`);
    }

    if (categoria) {
      sql += ` AND p.categoria = ?`;
      valores.push(categoria);
    }

    const [produtos] = await db.query(sql, valores);

    return res.status(200).json(produtos);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro ao buscar produtos",
    });
  }
}

roteador.get("/Bprodutos", BuscarProdutos);

export default roteador;
