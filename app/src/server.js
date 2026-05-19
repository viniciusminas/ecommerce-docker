require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { pool, initDatabase } = require("./db");

const app = express();
const PORT = process.env.APP_PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/produtos", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM produtos ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Erro ao consultar produtos:", error);
    res.status(500).json({ erro: "Erro ao consultar produtos." });
  }
});

app.post("/api/produtos", async (req, res) => {
  const { nome, descricao, preco, quantidade } = req.body;

  if (!nome || !preco || quantidade === undefined) {
    return res.status(400).json({
      erro: "Nome, preço e quantidade são obrigatórios."
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO produtos (nome, descricao, preco, quantidade)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [nome, descricao, preco, quantidade]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Erro ao cadastrar produto:", error);
    res.status(500).json({ erro: "Erro ao cadastrar produto." });
  }
});

async function startServer() {
  try {
    await initDatabase();

    app.listen(PORT, () => {
      console.log(`Aplicação rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao iniciar aplicação:", error);
    process.exit(1);
  }
}

startServer();