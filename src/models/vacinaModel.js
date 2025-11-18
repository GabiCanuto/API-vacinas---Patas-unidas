const pool = require('../config/db');

async function criarVacina(nome, observacao = null) {
  const sql = 'INSERT INTO vacinas (nome, observacao) VALUES (?, ?)';
  const [result] = await pool.execute(sql, [nome, observacao]);
  return result.insertId;
}

async function buscarVacinaPorNome(nome) {
  const sql = 'SELECT * FROM vacinas WHERE nome = ?';
  const [rows] = await pool.execute(sql, [nome]);
  return rows[0] || null;
}

async function listarVacinas() {
  const sql = 'SELECT * FROM vacinas ORDER BY nome';
  const [rows] = await pool.execute(sql);
  return rows;
}

module.exports = {
  criarVacina,
  buscarVacinaPorNome,
  listarVacinas,
};
