const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "ecommerce_db"
});

function aguardar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function initDatabase() {
  let tentativas = 10;

  while (tentativas > 0) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS produtos (
          id SERIAL PRIMARY KEY,
          nome VARCHAR(100) NOT NULL,
          descricao TEXT,
          preco NUMERIC(10, 2) NOT NULL,
          quantidade INTEGER NOT NULL,
          criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log("Conexão com o banco realizada com sucesso.");
      console.log("Tabela produtos verificada/criada com sucesso.");
      return;
    } catch (error) {
      tentativas--;

      console.log("Banco ainda não está pronto. Tentando novamente...");
      console.log(`Tentativas restantes: ${tentativas}`);

      if (tentativas === 0) {
        throw error;
      }

      await aguardar(3000);
    }
  }
}

module.exports = {
  pool,
  initDatabase
};