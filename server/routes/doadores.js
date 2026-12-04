
import express from "express";
import pool from "../db.js";

const router = express.Router();

// Listar doadores
router.get("/", async (req, res) => {
  try {
    const [doadores] = await pool.query(
      "SELECT * FROM doador ORDER BY nome"
    );
    res.json(doadores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao listar doadores." });
  }
});

// Cadastrar doador
router.post("/", async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    if (!nome || !nome.trim()) {
      return res.status(400).json({ erro: "Informe o nome." });
    }

    const [resultado] = await pool.query(
      "INSERT INTO doador (nome, email, telefone) VALUES (?, ?, ?)",
      [nome.trim(), email || null, telefone || null]
    );

    res.status(201).json({
      mensagem: "Doador cadastrado com sucesso!",
      id_doador: resultado.insertId
    });
  } catch (error) {
    console.error(error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ erro: "Este e-mail já está cadastrado." });
    }

    res.status(500).json({ erro: "Erro ao cadastrar doador." });
  }
});

// Editar doador
router.put("/:id", async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;
    const { id } = req.params;

    if (!nome || !nome.trim()) {
      return res.status(400).json({ erro: "Informe o nome." });
    }

    const [resultado] = await pool.query(
      "UPDATE doador SET nome = ?, email = ?, telefone = ? WHERE id_doador = ?",
      [nome.trim(), email || null, telefone || null, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Doador não encontrado." });
    }

    res.json({ mensagem: "Doador atualizado com sucesso!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao atualizar doador." });
  }
});

// Excluir doador
router.delete("/:id", async (req, res) => {
  try {
    const [resultado] = await pool.query(
      "DELETE FROM doador WHERE id_doador = ?",
      [req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Doador não encontrado." });
    }

    res.json({ mensagem: "Doador excluído com sucesso!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Não foi possível excluir o doador." });
  }
});

export default router;
