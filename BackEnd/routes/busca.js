import express from "express";
import db from "../db.js";

const roteador = express.Router();

async function BuscarProdutos(req, res) {
  const { busca, tipo } = req.query;

  try {
    let sql = `
      SELECT
        p.id,
        p.nome,
        p.descricao,
        p.preco,
        p.imagem,
        p.tipo,
        c.nome AS categoria
      FROM produtos p
      LEFT JOIN categorias c
        ON p.categoria_id = c.id
      WHERE p.disponivel = TRUE
    `;

    const valores = [];

    if (busca) {
      sql += ` AND (p.nome LIKE ? OR p.descricao LIKE ?)`;

      valores.push(`%${busca}%`, `%${busca}%`);
    }

    if (tipo) {
      if (!["quente", "gelado", "comida"].includes(tipo)) {
        return res.status(400).json({
          message: "Tipo de produto inválido",
        });
      }

      sql += ` AND p.tipo = ?`;
      valores.push(tipo);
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

roteador.get("/produtos", BuscarProdutos);

export default roteador;