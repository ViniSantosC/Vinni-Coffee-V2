import express from "express";
import db from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

async function Dashboard(req, res) {
  try {
    const usuarioId = req.usuario.id;

    const [cafeterias] = await db.query(
      "SELECT id, nome FROM cafeterias WHERE usuario_id = ?",
      [usuarioId],
    );

    if (cafeterias.length === 0) {
      return res.status(404).json({
        message: "Cafeteria não encontrada",
      });
    }

    const cafeteriaId = cafeterias[0].id;

    const [metricas] = await db.query(
      `SELECT
        COUNT(*) AS pedidosHoje,
        COALESCE(SUM(valor_total), 0) AS faturamentoHoje,
        COALESCE(AVG(valor_total), 0) AS ticketMedio
      FROM pedidos
      WHERE cafeteria_id = ?
      AND DATE(criado_em) = CURDATE()
      AND status != 'cancelado'`,
      [cafeteriaId],
    );

    return res.status(200).json({
      nome: cafeterias[0].nome,
      ...metricas[0],
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao carregar dashboard",
    });
  }
}

roteador.get("/dashboard", autenticar, Dashboard);

export default roteador;
