
import express from "express";
import pool from "../db.js";

const router = express.Router();

// LISTAR DOAÇÕES COM DOADORES E ITENS
router.get("/", async (req, res) => {
  try {
    const [doacoes] = await pool.query(`
      SELECT
        d.id_doacao,
        d.id_doador,
        do.nome AS nome_doador,
        d.data_doacao,
        d.observacao,
        d.status
      FROM doacao d
      INNER JOIN doador do
        ON d.id_doador = do.id_doador
      ORDER BY d.id_doacao DESC
    `);

    const [itens] = await pool.query(`
      SELECT
        di.id_doacao,
        di.id_item,
        i.nome AS nome_item,
        di.quantidade,
        di.valor_unitario
      FROM doacao_item di
      INNER JOIN item i
        ON di.id_item = i.id_item
      ORDER BY di.id_doacao
    `);

    const resultado = doacoes.map((doacao) => ({
      ...doacao,
      itens: itens.filter(
        (item) => item.id_doacao === doacao.id_doacao
      )
    }));

    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      erro: "Erro ao listar doações."
    });
  }
});

// CADASTRAR DOAÇÃO COM UM OU MAIS ITENS
router.post("/", async (req, res) => {
  const conexao = await pool.getConnection();

  try {
    const {
      id_doador,
      data_doacao,
      observacao,
      status,
      itens
    } = req.body;

    if (!id_doador || !data_doacao) {
      return res.status(400).json({
        erro: "Informe o doador e a data da doação."
      });
    }

    if (!Array.isArray(itens) || itens.length === 0) {
      return res.status(400).json({
        erro: "Adicione pelo menos um item à doação."
      });
    }

    const statusPermitidos = [
      "recebida",
      "em_analise",
      "entregue",
      "cancelada"
    ];

    if (status && !statusPermitidos.includes(status)) {
      return res.status(400).json({
        erro: "Status da doação inválido."
      });
    }

    for (const item of itens) {
      if (
        !Number.isInteger(Number(item.id_item)) ||
        Number(item.id_item) <= 0 ||
        !Number.isInteger(Number(item.quantidade)) ||
        Number(item.quantidade) <= 0
      ) {
        return res.status(400).json({
          erro: "Confira os itens e suas quantidades."
        });
      }

      if (
        item.valor_unitario !== undefined &&
        item.valor_unitario !== null &&
        (
          !Number.isFinite(Number(item.valor_unitario)) ||
          Number(item.valor_unitario) < 0
        )
      ) {
        return res.status(400).json({
          erro: "Valor unitário inválido."
        });
      }
    }

    await conexao.beginTransaction();

    const [resultado] = await conexao.query(
      `INSERT INTO doacao
       (id_doador, data_doacao, observacao, status)
       VALUES (?, ?, ?, ?)`,
      [
        id_doador,
        data_doacao,
        observacao || null,
        status || "recebida"
      ]
    );

    const idDoacao = resultado.insertId;

    for (const item of itens) {
      await conexao.query(
        `INSERT INTO doacao_item
         (id_doacao, id_item, quantidade, valor_unitario)
         VALUES (?, ?, ?, ?)`,
        [
          idDoacao,
          item.id_item,
          item.quantidade,
          item.valor_unitario ?? null
        ]
      );
    }

    await conexao.commit();

    res.status(201).json({
      mensagem: "Doação cadastrada com sucesso!",
      id_doacao: idDoacao
    });

  } catch (error) {
    await conexao.rollback();

    console.error(error);

    res.status(500).json({
      erro: "Erro ao cadastrar doação."
    });

  } finally {
    conexao.release();
  }
});

export default router;