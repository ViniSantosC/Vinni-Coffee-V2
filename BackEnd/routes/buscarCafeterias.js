
import express from "express";
import db from "../db.js";

const roteador = express.Router();

async function BuscarCafeterias(req, res) {
  try {
    const { especialidade } = req.query;

    let sql = `
      SELECT
        c.id,
        c.nome,
        c.descricao,
        c.bairro,
        c.cidade,
        c.imagem,
        c.tempo_entrega,
        c.taxa_entrega
      FROM cafeterias c
      WHERE c.aberta = TRUE
    `;

    const valores = [];

    if (especialidade) {
      sql += `
        AND EXISTS (
          SELECT 1
          FROM cafeterias_especialidades ce
          INNER JOIN especialidades e
            ON e.id = ce.especialidade_id
          WHERE ce.cafeteria_id = c.id
          AND e.nome = ?
        )
      `;

      valores.push(especialidade);
    }

    sql += " ORDER BY c.nome ASC";

    const [cafeterias] = await db.query(sql, valores);

    return res.status(200).json(cafeterias);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro ao buscar cafeterias",
    });
  }
}

roteador.get("/Bcafeterias", BuscarCafeterias);

export default roteador;
