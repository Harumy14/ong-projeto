import doacoesRouter from "./routes/doacoes.js";
import catalogoRouter from "./routes/catalogo.js";
import doadoresRouter from "./routes/doadores.js";
import express from "express";
import pool from "./db.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/doadores", doadoresRouter);
app.use("/api", catalogoRouter);
app.use("/api/doacoes", doacoesRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/db-health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", banco: "ok" });
  } catch (error) {
    console.error("Erro na conexão com o banco:", error.message);
    res.status(500).json({ status: "erro", banco: "indisponível" });
  }
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
