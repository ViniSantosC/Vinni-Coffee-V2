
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

async function BuscarCafeteria(req, res) {
  try {
    const cafeteriaId = Number(req.params.id);

    if (!Number.isInteger(cafeteriaId) || cafeteriaId <= 0) {
      return res.status(400).json({
        message: "ID da cafeteria inválido",
      });
    }

    const [cafeterias] = await db.query(
      `SELECT
        id,
        nome,
        descricao,
        bairro,
        cidade,
        imagem,
        aberta,
        tempo_entrega,
        taxa_entrega
      FROM cafeterias
      WHERE id = ? AND aberta = TRUE`,
      [cafeteriaId]
    );

    if (cafeterias.length === 0) {
      return res.status(404).json({
        message: "Cafeteria não encontrada",
      });
    }

    const [produtos] = await db.query(
      `SELECT
        id,
        nome,
        descricao,
        preco,
        imagem,
        categoria
      FROM produtos
      WHERE loja_id = ?
      AND disponivel = TRUE`,
      [cafeteriaId]
    );

    return res.status(200).json({
      cafeteria: cafeterias[0],
      produtos,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro ao buscar cafeteria",
    });
  }
}


roteador.get("/Bcafeterias", BuscarCafeterias);
roteador.get("/Bcafeterias/:id", BuscarCafeteria);

export default roteador;
