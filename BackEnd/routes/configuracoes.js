
import express from "express";
import db from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

async function buscar(req, res) {
  try {
    const usuarioId = req.usuario.id;

    if (req.usuario.tipoConta !== "loja") {
      return res.status(403).json({
        message: "Acesso permitido apenas para lojas",
      });
    }

    const [cafeterias] = await db.query(
      `SELECT
        id,
        nome,
        descricao,
        imagem,
        telefone,
        endereco,
        bairro,
        cidade,
        estado,
        aberta,
        tempo_entrega,
        taxa_entrega
      FROM cafeterias
      WHERE usuario_id = ?`,
      [usuarioId]
    );

    if (cafeterias.length === 0) {
      return res.status(404).json({
        message: "Cafeteria não encontrada",
      });
    }

    const cafeteria = cafeterias[0];

    const [especialidades] = await db.query(
      `SELECT e.nome
       FROM cafeterias_especialidades ce
       INNER JOIN especialidades e
         ON e.id = ce.especialidade_id
       WHERE ce.cafeteria_id = ?`,
      [cafeteria.id]
    );

    return res.status(200).json({
      ...cafeteria,
      especialidades: especialidades.map((item) => item.nome),
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Erro ao buscar configurações",
    });
  }
}

async function atualizar(req, res) {
  let conexao;

  try {
    const usuarioId = req.usuario.id;

    if (req.usuario.tipoConta !== "loja") {
      return res.status(403).json({
        message: "Acesso permitido apenas para lojas",
      });
    }

    const {
      nome,
      descricao,
      aberta,
      tempo_entrega,
      taxa_entrega,
      especialidades,
    } = req.body;

    if (
      especialidades !== undefined &&
      (
        !Array.isArray(especialidades) ||
        !especialidades.every((item) => typeof item === "string")
      )
    ) {
      return res.status(400).json({
        message: "Especialidades inválidas",
      });
    }

    conexao = await db.getConnection();

    await conexao.beginTransaction();

    const [cafeterias] = await conexao.query(
      "SELECT id FROM cafeterias WHERE usuario_id = ?",
      [usuarioId]
    );

    if (cafeterias.length === 0) {
      await conexao.rollback();

      return res.status(404).json({
        message: "Cafeteria não encontrada",
      });
    }

    const cafeteriaId = cafeterias[0].id;

    // Atualiza os dados principais da cafeteria
    const campos = [];
    const valores = [];

    const dados = {
      nome,
      descricao,
      aberta,
      tempo_entrega,
      taxa_entrega,
    };

    for (const [campo, valor] of Object.entries(dados)) {
      if (valor !== undefined) {
        campos.push(`${campo} = ?`);
        valores.push(valor);
      }
    }

    if (campos.length > 0) {
      valores.push(cafeteriaId);

      await conexao.query(
        `UPDATE cafeterias
         SET ${campos.join(", ")}
         WHERE id = ?`,
        valores
      );
    }

    // Atualiza as especialidades
    if (especialidades !== undefined) {
      const nomesUnicos = [...new Set(especialidades)];

      let opcoes = [];

      if (nomesUnicos.length > 0) {
        const [resultado] = await conexao.query(
          "SELECT id, nome FROM especialidades WHERE nome IN (?)",
          [nomesUnicos]
        );

        opcoes = resultado;
      }

      if (opcoes.length !== nomesUnicos.length) {
        await conexao.rollback();

        return res.status(400).json({
          message: "Uma ou mais especialidades são inválidas",
        });
      }

      await conexao.query(
        "DELETE FROM cafeterias_especialidades WHERE cafeteria_id = ?",
        [cafeteriaId]
      );

      for (const opcao of opcoes) {
        await conexao.query(
          `INSERT INTO cafeterias_especialidades
           (cafeteria_id, especialidade_id)
           VALUES (?, ?)`,
          [cafeteriaId, opcao.id]
        );
      }
    }

    await conexao.commit();

    return res.status(200).json({
      message: "Configurações atualizadas com sucesso",
    });

  } catch (error) {
    if (conexao) {
      await conexao.rollback();
    }

    console.log(error);

    return res.status(500).json({
      message: "Erro ao atualizar configurações",
    });

  } finally {
    if (conexao) {
      conexao.release();
    }
  }
}

roteador.use(autenticar);

roteador.get("/minhaCafeteria", buscar);
roteador.patch("/minhaCafeteria", atualizar);

export default roteador;
