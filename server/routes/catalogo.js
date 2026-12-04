
import express from "express";
import pool from "../db.js";

const router = express.Router();

// Listar categorias
router.get("/categorias", async (req, res) => {
  try {
    const [categorias] = await pool.query(
      "SELECT * FROM categoria ORDER BY nome"
    );

    res.json(categorias);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      erro: "Erro ao listar categorias."
    });
  }
});

// Listar itens com suas categorias
router.get("/itens", async (req, res) => {
  try {
    const [itens] = await pool.query(`
      SELECT
        i.id_item,
        i.id_categoria,
        c.nome AS categoria,
        i.nome,
        i.descricao,
        i.unidade_medida
      FROM item i
      INNER JOIN categoria c
        ON i.id_categoria = c.id_categoria
      ORDER BY i.nome
    `);

    res.json(itens);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      erro: "Erro ao listar itens."
    });
  }
});

export default router;