
import express from "express";
import db from "../db.js";

const roteador = express.Router();

async function BuscarProdutos(req, res) {
  const { busca, categoria } = req.query;

  try {
    let sql = `
      SELECT
        p.id,
        p.loja_id,
        p.nome,
        p.descricao,
        p.preco,
        p.imagem,
        p.categoria,

        c.nome AS cafeteria_nome,
        c.taxa_entrega,
        c.tempo_entrega

      FROM produtos p

      INNER JOIN cafeterias c
        ON c.id = p.loja_id

      WHERE p.disponivel = TRUE
      AND c.aberta = TRUE
    `;

    const valores = [];

    if (busca?.trim()) {
      sql += `
        AND (
          p.nome LIKE ?
          OR p.descricao LIKE ?
          OR c.nome LIKE ?
        )
      `;

      const termo = `%${busca.trim()}%`;

      valores.push(termo, termo, termo);
    }

    if (categoria) {
      sql += ` AND p.categoria = ?`;
      valores.push(categoria);
    }

    sql += ` ORDER BY p.nome ASC`;

    const [produtos] = await db.query(sql, valores);

    const resultado = produtos.map((produto) => ({
      ...produto,
      preco: Number(produto.preco),
      taxa_entrega: Number(produto.taxa_entrega),
    }));

    return res.status(200).json(resultado);

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro ao buscar produtos",
    });
  }
}


roteador.get("/Bprodutos", BuscarProdutos);

export default roteador;
