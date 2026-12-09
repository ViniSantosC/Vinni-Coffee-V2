import express from "express";
import db from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

roteador.use(autenticar);

roteador.get("/enderecos", async (req, res) => {
  try {
    const usuarioId = req.usuario.id;

    const [enderecos] = await db.query(
      `SELECT
        id, apelido, cep, rua, numero, complemento,
        bairro, cidade, estado, principal
       FROM enderecos
       WHERE cliente_id = ?
       ORDER BY principal DESC, id DESC`,
      [usuarioId],
    );

    return res.json({ enderecos });
  } catch (error) {
    console.error("Erro ao buscar endereços:", error);
    return res.status(500).json({
      message: "Erro ao buscar endereços.",
    });
  }
});

roteador.post("/enderecos", async (req, res) => {
  const { apelido, cep, rua, numero, complemento, bairro, cidade, estado } =
    req.body;

  const camposObrigatorios = {
    apelido,
    cep,
    rua,
    numero,
    bairro,
    cidade,
    estado,
  };

  if (
    Object.values(camposObrigatorios).some(
      (valor) => typeof valor !== "string" || !valor.trim(),
    )
  ) {
    return res.status(400).json({
      message: "Preencha todos os campos obrigatórios.",
    });
  }

  let conexao;

  try {
    const usuarioId = req.usuario.id;
    conexao = await db.getConnection();
    await conexao.beginTransaction();

    const [existentes] = await conexao.query(
      "SELECT id FROM enderecos WHERE cliente_id = ?",
      [usuarioId],
    );

    const principal = existentes.length === 0;

    const [resultado] = await conexao.query(
      `INSERT INTO enderecos
        (cliente_id, apelido, cep, rua, numero, complemento,
         bairro, cidade, estado, principal)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        usuarioId,
        apelido.trim(),
        cep.trim(),
        rua.trim(),
        numero.trim(),
        complemento?.trim() || null,
        bairro.trim(),
        cidade.trim(),
        estado.trim().toUpperCase(),
        principal,
      ],
    );

    const [enderecos] = await conexao.query(
      `SELECT id, apelido, cep, rua, numero, complemento,
              bairro, cidade, estado, principal
       FROM enderecos
       WHERE id = ? AND cliente_id = ?`,
      [resultado.insertId, usuarioId],
    );

    await conexao.commit();

    return res.status(201).json({
      message: "Endereço cadastrado com sucesso!",
      endereco: enderecos[0],
    });
  } catch (error) {
    if (conexao) await conexao.rollback();

    console.error("Erro ao cadastrar endereço:", error);
    return res.status(500).json({
      message: "Erro ao cadastrar endereço.",
    });
  } finally {
    if (conexao) conexao.release();
  }
});

roteador.put("/enderecos/:id", async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const enderecoId = req.params.id;

    const { apelido, cep, rua, numero, complemento, bairro, cidade, estado } =
      req.body;

    const camposObrigatorios = [
      apelido,
      cep,
      rua,
      numero,
      bairro,
      cidade,
      estado,
    ];

    if (
      camposObrigatorios.some(
        (valor) => typeof valor !== "string" || !valor.trim(),
      )
    ) {
      return res.status(400).json({
        message: "Preencha todos os campos obrigatórios.",
      });
    }

    const [resultado] = await db.query(
      `UPDATE enderecos
       SET apelido = ?, cep = ?, rua = ?, numero = ?,
           complemento = ?, bairro = ?, cidade = ?, estado = ?
       WHERE id = ? AND cliente_id = ?`,
      [
        apelido.trim(),
        cep.trim(),
        rua.trim(),
        numero.trim(),
        complemento?.trim() || null,
        bairro.trim(),
        cidade.trim(),
        estado.trim().toUpperCase(),
        enderecoId,
        usuarioId,
      ],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        message: "Endereço não encontrado.",
      });
    }

    const [enderecos] = await db.query(
      `SELECT id, apelido, cep, rua, numero, complemento,
              bairro, cidade, estado, principal
       FROM enderecos
       WHERE id = ? AND cliente_id = ?`,
      [enderecoId, usuarioId],
    );

    return res.json({
      message: "Endereço atualizado!",
      endereco: enderecos[0],
    });
  } catch (error) {
    console.error("Erro ao editar endereço:", error);
    return res.status(500).json({
      message: "Erro ao atualizar endereço.",
    });
  }
});

roteador.patch("/enderecos/:id/principal", async (req, res) => {
  let conexao;

  try {
    const usuarioId = req.usuario.id;
    const enderecoId = req.params.id;

    conexao = await db.getConnection();
    await conexao.beginTransaction();

    const [enderecos] = await conexao.query(
      "SELECT id FROM enderecos WHERE id = ? AND cliente_id = ?",
      [enderecoId, usuarioId],
    );

    if (enderecos.length === 0) {
      await conexao.rollback();
      return res.status(404).json({
        message: "Endereço não encontrado.",
      });
    }

    await conexao.query(
      "UPDATE enderecos SET principal = FALSE WHERE cliente_id = ?",
      [usuarioId],
    );

    await conexao.query(
      "UPDATE enderecos SET principal = TRUE WHERE id = ? AND cliente_id = ?",
      [enderecoId, usuarioId],
    );

    await conexao.commit();

    return res.json({
      message: "Endereço principal atualizado!",
    });
  } catch (error) {
    if (conexao) await conexao.rollback();

    console.error("Erro ao definir endereço principal:", error);
    return res.status(500).json({
      message: "Erro ao definir endereço principal.",
    });
  } finally {
    if (conexao) conexao.release();
  }
});

roteador.delete("/enderecos/:id", async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const enderecoId = req.params.id;

    const [pedidos] = await db.query(
      "SELECT id FROM pedidos WHERE endereco_id = ? LIMIT 1",
      [enderecoId],
    );

    if (pedidos.length > 0) {
      return res.status(409).json({
        message:
          "Esse endereço está vinculado a um pedido e não pode ser excluído.",
      });
    }

    const [resultado] = await db.query(
      "DELETE FROM enderecos WHERE id = ? AND cliente_id = ?",
      [enderecoId, usuarioId],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        message: "Endereço não encontrado.",
      });
    }

    return res.json({
      message: "Endereço excluído com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao excluir endereço:", error);
    return res.status(500).json({
      message: "Erro ao excluir endereço.",
    });
  }
});

export default roteador;
