
import express from "express";
import db from "../db.js";
import autenticar from "../middleware/autenticar.js";

const roteador = express.Router();

roteador.use(autenticar);

roteador.use((req, res, next) => {
  if (req.usuario.tipoConta !== "loja") {
    return res.status(403).json({
      message: "Apenas lojas podem gerenciar produtos.",
    });
  }

  next();
});

async function buscarCafeteria(usuarioId) {
  const [cafeterias] = await db.query(
    "SELECT id FROM cafeterias WHERE usuario_id = ?",
    [usuarioId]
  );

  return cafeterias[0]?.id ?? null;
}

roteador.get("/", async (req, res) => {
  try {
    const cafeteriaId = await buscarCafeteria(req.usuario.id);

    if (!cafeteriaId) {
      return res.status(404).json({
        message: "Nenhuma cafeteria encontrada para esta conta.",
      });
    }

    const [produtos] = await db.query(
      `SELECT
        id,
        nome,
        descricao,
        preco,
        categoria,
        imagem,
        estoque,
        disponivel,
        destaque
       FROM produtos
       WHERE loja_id = ?
       ORDER BY criado_em DESC`,
      [cafeteriaId]
    );

    const resultado = produtos.map((produto) => ({
      ...produto,
      preco: Number(produto.preco),
      status: produto.disponivel ? "Ativo" : "Rascunho",
    }));

    return res.json(resultado);
  } catch (error) {
    console.error("Erro ao listar produtos:", error);

    return res.status(500).json({
      message: "Erro interno ao buscar produtos.",
    });
  }
});

// ADICIONAR PRODUTO
roteador.post("/", async (req, res) => {
  try {
    const {
      nome,
      descricao,
      preco,
      categoria,
      imagem,
      estoque,
      status,
    } = req.body;

    if (!nome?.trim() || preco === undefined || preco === "") {
      return res.status(400).json({
        message: "Nome e preço são obrigatórios.",
      });
    }

    const precoNumerico = Number(
      String(preco).replace("R$", "").trim().replace(",", ".")
    );

    const estoqueNumerico = Number(estoque ?? 0);

    if (!Number.isFinite(precoNumerico) || precoNumerico < 0) {
      return res.status(400).json({
        message: "Informe um preço válido.",
      });
    }

    if (
      !Number.isInteger(estoqueNumerico) ||
      estoqueNumerico < 0
    ) {
      return res.status(400).json({
        message: "Informe um estoque válido.",
      });
    }

    const cafeteriaId = await buscarCafeteria(req.usuario.id);

    if (!cafeteriaId) {
      return res.status(404).json({
        message: "Nenhuma cafeteria encontrada para esta conta.",
      });
    }

    const disponivel = status === "Rascunho" ? 0 : 1;

    const [resultado] = await db.query(
      `INSERT INTO produtos
        (loja_id, nome, descricao, preco, categoria, imagem, estoque, disponivel)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cafeteriaId,
        nome.trim(),
        descricao || null,
        precoNumerico,
        categoria || null,
        imagem || null,
        estoqueNumerico,
        disponivel,
      ]
    );

    return res.status(201).json({
      message: "Produto cadastrado com sucesso!",
      id: resultado.insertId,
    });
  } catch (error) {
    console.error("Erro ao cadastrar produto:", error);

    return res.status(500).json({
      message: "Erro interno ao cadastrar produto.",
    });
  }
});

roteador.put("/:id", async (req, res) => {
  try {
    const cafeteriaId = await buscarCafeteria(req.usuario.id);

    if (!cafeteriaId) {
      return res.status(404).json({
        message: "Cafeteria não encontrada.",
      });
    }

    const { id } = req.params;
    const {
      nome,
      descricao,
      preco,
      categoria,
      imagem,
      estoque,
      status,
    } = req.body;

    const precoNumerico = Number(
      String(preco).replace("R$", "").trim().replace(",", ".")
    );

    const estoqueNumerico = Number(estoque ?? 0);

    if (
      !nome?.trim() ||
      !Number.isFinite(precoNumerico) ||
      precoNumerico < 0 ||
      !Number.isInteger(estoqueNumerico) ||
      estoqueNumerico < 0
    ) {
      return res.status(400).json({
        message: "Confira o nome, preço e estoque do produto.",
      });
    }

    // Confirma que o produto pertence à cafeteria.
    const [existentes] = await db.query(
      "SELECT id FROM produtos WHERE id = ? AND loja_id = ?",
      [id, cafeteriaId]
    );

    if (existentes.length === 0) {
      return res.status(404).json({
        message: "Produto não encontrado.",
      });
    }

    const disponivel = status === "Rascunho" ? 0 : 1;

    await db.query(
      `UPDATE produtos
       SET nome = ?,
           descricao = ?,
           preco = ?,
           categoria = ?,
           imagem = ?,
           estoque = ?,
           disponivel = ?
       WHERE id = ? AND loja_id = ?`,
      [
        nome.trim(),
        descricao || null,
        precoNumerico,
        categoria || null,
        imagem || null,
        estoqueNumerico,
        disponivel,
        id,
        cafeteriaId,
      ]
    );

    return res.json({
      message: "Produto atualizado com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao editar produto:", error);

    return res.status(500).json({
      message: "Erro interno ao editar produto.",
    });
  }
});

roteador.patch("/:id/status", async (req, res) => {
  try {
    const cafeteriaId = await buscarCafeteria(req.usuario.id);
    const { id } = req.params;
    const { status } = req.body;

    if (!cafeteriaId) {
      return res.status(404).json({
        message: "Cafeteria não encontrada.",
      });
    }

    if (!["Ativo", "Rascunho"].includes(status)) {
      return res.status(400).json({
        message: "Status inválido.",
      });
    }

    const [resultado] = await db.query(
      `UPDATE produtos
       SET disponivel = ?
       WHERE id = ? AND loja_id = ?`,
      [status === "Ativo" ? 1 : 0, id, cafeteriaId]
    );

    if (resultado.affectedRows === 0) {
      const [existentes] = await db.query(
        "SELECT id FROM produtos WHERE id = ? AND loja_id = ?",
        [id, cafeteriaId]
      );

      if (existentes.length === 0) {
        return res.status(404).json({
          message: "Produto não encontrado.",
        });
      }
    }

    return res.json({
      message: "Status atualizado com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao alterar status:", error);

    return res.status(500).json({
      message: "Erro interno ao alterar status.",
    });
  }
});

roteador.delete("/:id", async (req, res) => {
  try {
    const cafeteriaId = await buscarCafeteria(req.usuario.id);

    if (!cafeteriaId) {
      return res.status(404).json({
        message: "Cafeteria não encontrada.",
      });
    }

    const [resultado] = await db.query(
      "DELETE FROM produtos WHERE id = ? AND loja_id = ?",
      [req.params.id, cafeteriaId]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        message: "Produto não encontrado.",
      });
    }

    return res.json({
      message: "Produto excluído com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao excluir produto:", error);

    return res.status(500).json({
      message: "Erro interno ao excluir produto.",
    });
  }
});

export default roteador;
