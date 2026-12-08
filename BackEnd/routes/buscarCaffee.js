
import express from "express";
import db from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

async function Dashboard(req, res) {
  try {
    const usuarioId = req.usuario.id;

    // 1. Buscar cafeteria do usuário
    const [cafeterias] = await db.query(
      `SELECT id, nome
       FROM cafeterias
       WHERE usuario_id = ?`,
      [usuarioId]
    );

    if (cafeterias.length === 0) {
      return res.status(404).json({
        message: "Cafeteria não encontrada"
      });
    }

    const cafeteriaId = cafeterias[0].id;

    // 2. Métricas gerais
    const [metricas] = await db.query(
      `SELECT
        COUNT(*) AS pedidosHoje,
        COALESCE(SUM(valor_total), 0) AS faturamentoHoje,
        COALESCE(AVG(valor_total), 0) AS ticketMedio
      FROM pedidos
      WHERE cafeteria_id = ?
        AND DATE(criado_em) = CURDATE()
        AND status != 'cancelado'`,
      [cafeteriaId]
    );

    // 3. Pedidos aguardando ação
    const [aguardando] = await db.query(
      `SELECT COUNT(*) AS pedidosAguardando
       FROM pedidos
       WHERE cafeteria_id = ?
         AND status IN ('pendente', 'recebido')`,
      [cafeteriaId]
    );

    // 4. Pedidos dos últimos 7 dias
    const [semana] = await db.query(
      `SELECT
        DATE_FORMAT(criado_em, '%Y-%m-%d') AS data,
        COUNT(*) AS valor
       FROM pedidos
       WHERE cafeteria_id = ?
         AND criado_em >= CURDATE() - INTERVAL 6 DAY
         AND status != 'cancelado'
       GROUP BY DATE(criado_em)
       ORDER BY DATE(criado_em)`,
      [cafeteriaId]
    );

    // 5. Pedidos recentes
    const [recentes] = await db.query(
      `SELECT
        p.id,
        u.nome AS cliente,
        SUM(ip.quantidade) AS itens,
        p.valor_total AS total,
        p.status,
        p.criado_em
       FROM pedidos p
       INNER JOIN usuarios u
         ON p.cliente_id = u.id
       LEFT JOIN itens_pedido ip
         ON p.id = ip.pedido_id
       WHERE p.cafeteria_id = ?
       GROUP BY
         p.id,
         u.nome,
         p.valor_total,
         p.status,
         p.criado_em
       ORDER BY p.criado_em DESC
       LIMIT 5`,
      [cafeteriaId]
    );

    return res.status(200).json({
      nome: cafeterias[0].nome,
      ...metricas[0],
      ...aguardando[0],
      dadosSemana: semana,
      pedidosRecentes: recentes
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao carregar dashboard"
    });
  }
}

roteador.get("/dashboard", autenticar, Dashboard);

export default roteador;
